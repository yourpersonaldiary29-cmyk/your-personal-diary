/**
 * A missed habit reminder on the computer apps and in the browser (decision 3, H3): shown LATE, ONCE, on the
 * same local day. (The habit counterpart of ./calendar-event-reminders.ts; the phone that allows the app's
 * notifications plans them ahead instead: mobile/platform/notifications.ts.)
 *
 * The server answers a habit's reminder on time only - from its minute to 9 minutes after it
 * (`REMINDER_GRACE_MINUTES`, server/src/routes/habits.ts). A diary opened later, a computer that slept, a
 * server that could not be reached: the reminder was lost for the day. The minute tick of useReminders now
 * reads today's progress of the habits once per opening and local day and asks this module which reminders
 * were missed:
 *
 *  - from minute LATE_HABIT_REMINDER_AFTER_MINUTES after the reminder time until the end of the device's
 *    local day (a reminder missed yesterday is never shown today);
 *  - only for an active habit with a server id (a local id changes at the upload), whose reminder is on and
 *    has a valid time, and that has no log today (the same rule as the server and the phone);
 *  - only a reminder that really was missed: the habit existed at that moment (`createdAt` earlier), and
 *    its reminder is the same as in the first whole progress answer of the day this run of the poll read
 *    (the "baseline") - a reminder turned on, or moved to a time that has passed, while the diary is open
 *    is not missed;
 *  - never from a partial (synthesised) progress answer: it knows no logs.
 *
 * "Once" is kept by the SHOWN SET, per account, in the browser's storage (`mpd.habitReminders.<userId>`):
 * `<habitId>:<YYYY-MM-DD>` - never a name. The on-time path of the tick writes the same key, so a reminder
 * shown on time is never shown late, and a key already there stops the on-time path too. A late reminder is
 * shown only after this tab CLAIMED it under the Web Lock of the same name (another tab of this storage then
 * finds the key). Only the keys of yesterday and later are kept; the whole set goes at sign-out
 * (forgetHabitRemindersShown, src/utils/deviceData.ts). The tab's memory holds the keys it wrote, so a
 * refused storage still shows a reminder once per tab session.
 */
import type { Habit, HabitWithProgress } from '@shared/types';
import { addDaysIso } from '@shared/calendars/civil';
import { todayIso } from '@/utils/dates';
import { underReminderLock } from './calendar-event-reminders';

/**
 * A habit reminder is shown late from this many minutes after its time. Equal to `REMINDER_GRACE_MINUTES`
 * of server/src/routes/habits.ts: the server answers minutes 0..9, this module from minute 10 on - change
 * both together.
 */
export const LATE_HABIT_REMINDER_AFTER_MINUTES = 10;

/** The project's own prefix for what the browser keeps (`mpd.eventReminders.<id>`, `mpd.search.recent.<id>`). */
const STORAGE_PREFIX = 'mpd.habitReminders.';

/** `<habit id>:<YYYY-MM-DD>`: a server id (positive) and a date. */
const KEY_SHAPE = /^\d+:(\d{4}-\d{2}-\d{2})$/;
/** A reminder time `HH:MM` (00:00 .. 23:59). */
const TIME_SHAPE = /^([01]\d|2[0-3]):([0-5]\d)$/;

/** The browser storage key of an account's shown habit reminders (also the name of its Web Lock). */
export function habitReminderStorageKey(userId: string): string {
  return `${STORAGE_PREFIX}${userId}`;
}

/** The key of one habit's reminder of one day: its id and the date - never a name. */
export function habitReminderKey(habitId: number, date: string): string {
  return `${habitId}:${date}`;
}

function reminderFields(habit: Pick<Habit, 'reminderEnabled' | 'reminderTime'>): string {
  return `${habit.reminderEnabled ? 1 : 0}|${habit.reminderTime ?? ''}`;
}

/** Habit id -> its reminder as this answer shows it (on or off, and the time): the baseline of a run of the poll. */
export function habitReminderBaseline(progress: readonly HabitWithProgress[]): Map<number, string> {
  const out = new Map<number, string>();
  for (const item of progress) if (item?.habit) out.set(item.habit.id, reminderFields(item.habit));
  return out;
}

/**
 * The habits whose reminder of today was missed and is to be shown late at `now`, in the order of their
 * reminder times (then ids). Pure; the rule is in the module comment.
 */
export function lateHabitReminders(
  progress: readonly HabitWithProgress[],
  now: Date,
  shown: ReadonlySet<string>,
  baseline: ReadonlyMap<number, string>,
): Habit[] {
  const today = todayIso(now);
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const out: { habit: Habit; minutes: number }[] = [];
  for (const item of progress) {
    const habit = item?.habit;
    if (!habit || !Number.isInteger(habit.id) || habit.id <= 0) continue;
    if (item.today !== null) continue; // logged today (or an answer without the field): no reminder
    if (habit.isArchived || !habit.reminderEnabled || typeof habit.reminderTime !== 'string') continue;
    const time = TIME_SHAPE.exec(habit.reminderTime);
    if (!time) continue;
    const hours = Number(time[1]);
    const mins = Number(time[2]);
    const minutes = hours * 60 + mins;
    if (nowMinutes - minutes < LATE_HABIT_REMINDER_AFTER_MINUTES) continue;
    // The habit existed at today's moment of its reminder (device local time).
    const moment = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hours, mins).getTime();
    const createdAt = Date.parse(habit.createdAt);
    if (Number.isFinite(createdAt) && createdAt >= moment) continue;
    // Its reminder was not set or changed during this run of the poll.
    if (baseline.get(habit.id) !== reminderFields(habit)) continue;
    if (shown.has(habitReminderKey(habit.id, today))) continue;
    out.push({ habit, minutes });
  }
  return out.sort((a, b) => a.minutes - b.minutes || a.habit.id - b.habit.id).map((x) => x.habit);
}

// ---------------------------------------------------------------------------------------------
// The shown set: the browser's storage (one key per account) plus the keys this tab wrote.
// ---------------------------------------------------------------------------------------------

/** Per account: the keys this tab wrote (what it showed or is showing). */
const mine = new Map<string, Set<string>>();

/** Forgets this tab's memory (tests: "a reload", "another tab"). */
export function __resetHabitReminderMemoryForTests(): void {
  mine.clear();
}

function mineOf(userId: string): Set<string> {
  let set = mine.get(userId);
  if (!set) {
    set = new Set();
    mine.set(userId, set);
  }
  return set;
}

/**
 * Only keys of the shape whose date is yesterday or later. A key of a day after `today` is kept too: a clock
 * set back by hand must not drop the real day's keys (that day's reminders would come again).
 */
function pruned(keys: Iterable<unknown>, today: string): Set<string> {
  const yesterday = addDaysIso(today, -1);
  const out = new Set<string>();
  for (const key of keys) {
    if (typeof key !== 'string') continue;
    const date = KEY_SHAPE.exec(key)?.[1];
    if (date !== undefined && date >= yesterday) out.add(key);
  }
  return out;
}

/** The keys in the storage, or null when the storage cannot be read (a private window, blocked site data). */
function readStorage(userId: string): string[] | null {
  try {
    const raw = window.localStorage.getItem(habitReminderStorageKey(userId));
    if (!raw) return [];
    try {
      const parsed: unknown = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((k): k is string => typeof k === 'string') : [];
    } catch {
      return []; // a broken value: an empty set
    }
  } catch {
    return null;
  }
}

/** Writes the set; false when the storage refused. */
function writeStorage(userId: string, keys: ReadonlySet<string>): boolean {
  try {
    if (keys.size === 0) window.localStorage.removeItem(habitReminderStorageKey(userId));
    else window.localStorage.setItem(habitReminderStorageKey(userId), JSON.stringify([...keys]));
    return true;
  } catch {
    return false;
  }
}

/** Under the lock (or without one): the storage joined with this tab's keys, written back. */
function writeMineNow(userId: string, today: string): boolean {
  const stored = readStorage(userId);
  if (stored === null) return false;
  return writeStorage(userId, pruned([...stored, ...(mine.get(userId) ?? [])], today));
}

/**
 * The account's shown habit reminders as they are now: the browser's storage (another tab may have added to
 * it) joined with this tab's memory, only keys of the shape `<id>:<date>` of yesterday or later. Never throws.
 */
export function readHabitRemindersShown(userId: string, today: string): Set<string> {
  return pruned([...(readStorage(userId) ?? []), ...(mine.get(userId) ?? [])], today);
}

/**
 * Adds the keys of reminders this tab decided to show (the on-time path): this tab's memory at once, the
 * storage under the Web Lock (without `navigator.locks`, or when the lock does not come, at once). Never throws.
 */
export function rememberHabitReminderShown(userId: string, keys: readonly string[], today: string): void {
  const own = mineOf(userId);
  for (const key of keys) own.add(key);
  try {
    void underReminderLock(habitReminderStorageKey(userId), () => ({ value: true, wrote: writeMineNow(userId, today) })).then((took) => {
      if (took === null) writeMineNow(userId, today); // the lock did not come: better at once than never
    });
  } catch {
    /* never throws */
  }
}

export interface LateHabitClaimOptions {
  /** Ends the wait for the lock (the poll ended). */
  signal?: AbortSignal;
  /** Asked under the lock right before anything is written: false = claim nothing (signed out, locked, switched off). */
  stillWanted?: () => boolean;
}

/**
 * The late reminders of `habits` that THIS tab is to show now, claimed: under the Web Lock the set is read
 * again from the storage, the habits whose key is still missing are claimed and their keys written (memory
 * too); the lock is held CAL_EVENT_CLAIM_SETTLE_MS after a write (./calendar-event-reminders.ts,
 * `underReminderLock`). Resolves null when the lock did not come (the next tick tries again). Never rejects.
 */
export async function claimLateHabitReminders(userId: string, habits: readonly Habit[], today: string, options: LateHabitClaimOptions = {}): Promise<Habit[] | null> {
  if (habits.length === 0) return [];
  return underReminderLock<Habit[]>(
    habitReminderStorageKey(userId),
    () => {
      if (options.signal?.aborted || (options.stillWanted && !options.stillWanted())) return { value: [], wrote: false };
      const stored = readStorage(userId);
      const own = mineOf(userId);
      const shown = pruned([...(stored ?? []), ...own], today);
      const claims = habits.filter((habit) => !shown.has(habitReminderKey(habit.id, today)));
      if (claims.length === 0) return { value: [], wrote: false };
      for (const habit of claims) {
        const key = habitReminderKey(habit.id, today);
        shown.add(key);
        own.add(key);
      }
      const wrote = stored !== null && writeStorage(userId, shown);
      return { value: claims, wrote };
    },
    options.signal,
  );
}

/**
 * Sign-out (src/utils/deviceData.ts): the account's shown habit reminders go - from the storage and from
 * memory. Never throws.
 */
export function forgetHabitRemindersShown(userId: string): void {
  mine.delete(userId);
  try {
    window.localStorage.removeItem(habitReminderStorageKey(userId));
  } catch {
    /* storage unavailable */
  }
}
