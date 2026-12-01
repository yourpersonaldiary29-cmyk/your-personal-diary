/**
 * Calendar-event reminders on the computer apps and in the browser (the phone plans real notifications
 * instead: mobile/platform/notifications.ts). There is no push and no background process: the minute
 * tick of useReminders (src/hooks/useReminders.ts) reads the coming events through the offline-aware api
 * and asks this module which reminders are due now. The rule is the same everywhere:
 *
 *  - a reminder is shown ONCE, at its moment (`calendarEventReminderMoment`, shared/calendar-events.ts);
 *  - only when that moment was still in the future when the event was last saved (moment > updatedAt) -
 *    a "week before" chosen three days ahead is never shown, as the form says;
 *  - never at or after the event's start; a moment that passed while the diary was closed is shown at
 *    the next opening as long as the event has not started (the catch-up).
 *
 * "Once" is kept by the FIRED SET: one key per shown reminder, `<id>:<date>T<start>:<choice>`, kept in the
 * browser's storage under one key per account (`mpd.eventReminders.<userId>`) plus a copy in memory (so a
 * remount of the hook, a reload, a second tab and a browser that refuses its storage all stay at once).
 * The key holds the date, the start and the choice, so an edit of the time or of the choice may fire
 * again and an unchanged event cannot. Keys of days older than CAL_EVENT_FIRED_KEEP_DAYS are pruned, and
 * the whole set goes at sign-out (forgetCalEventFired).
 *
 * An event written on this device has a negative local id until the device knows the server's id; the
 * id then moves (-1 becomes N) without any action of the person (ENGINE-HANDOVER.md section 4). A key
 * kept under L therefore also counts for N when `offline.serverIdOf(L) === N` - never by likeness of
 * name and time. The rare way BACK (N becomes L again, only after a restore of a backup on the server)
 * may show one reminder a second time: accepted. Two tabs of the browser: `serverIdOf` reads the id map
 * of THIS tab, and that map follows the other tabs - the offline engine's cross-tab message makes it take
 * what another tab's upload or read taught (`IdMap.follow`) BEFORE the data version moves - so the tab
 * that re-reads the event as N already knows L -> N and finds the key another tab kept under L.
 */
import { calendarEventReminderMoment } from '@shared/calendar-events';
import type { CalendarEvent } from '@shared/types';
import { addDaysIso } from '@shared/calendars/civil';

/** The list of the coming events is read again when it is older than this. */
export const CAL_EVENT_REMINDERS_REREAD_MS = 5 * 60_000;
/** Fired keys of days older than this many days are dropped. */
export const CAL_EVENT_FIRED_KEEP_DAYS = 8;

/** The project's own prefix for what the browser keeps (`mpd.search.recent.<id>`, `mpd.language.user.<id>`). */
const STORAGE_PREFIX = 'mpd.eventReminders.';

export type CalEventReminderFields = Pick<CalendarEvent, 'id' | 'date' | 'startTime' | 'reminder' | 'updatedAt'>;

/** The browser storage key of an account's fired set. */
export function calEventFiredStorageKey(userId: string): string {
  return `${STORAGE_PREFIX}${userId}`;
}

/** The fired key of one reminder: the id, the date, the start and the choice. */
export function calEventFiredKey(ev: Pick<CalendarEvent, 'id' | 'date' | 'startTime' | 'reminder'>): string {
  return `${ev.id}:${ev.date}T${ev.startTime}:${ev.reminder}`;
}

/** Splits a fired key into its id and the rest (`<date>T<start>:<choice>`); null when it is not one. */
function splitFiredKey(key: string): { id: number; rest: string } | null {
  const at = key.indexOf(':');
  if (at <= 0) return null;
  const id = Number(key.slice(0, at));
  return Number.isInteger(id) ? { id, rest: key.slice(at + 1) } : null;
}

/** The start of the event as an instant of the device's zone, or null when the date or time is not valid. */
function startOf(ev: Pick<CalendarEvent, 'date' | 'startTime'>): number | null {
  const at = calendarEventReminderMoment({ date: ev.date, startTime: ev.startTime, reminder: '1h' });
  return at === null ? null : at.getTime() + 3_600_000;
}

/**
 * Whether the reminder of `ev` may be shown at `now` (ms): a choice other than "none", its moment has
 * come and the start has not, and the moment was later than the last save (`updatedAt`).
 */
export function calEventReminderIsDue(ev: CalEventReminderFields, now: number): boolean {
  const moment = calendarEventReminderMoment(ev);
  if (moment === null) return false;
  const at = moment.getTime();
  const start = startOf(ev);
  const savedAt = Date.parse(ev.updatedAt);
  return start !== null && at <= now && now < start && Number.isFinite(savedAt) && at > savedAt;
}

/**
 * Whether the reminder of `ev` is in the fired set - under its own id, or (for a server id N) under a
 * negative local id L of which the device knows `serverIdOf(L) === N`.
 */
export function calEventAlreadyFired(ev: Pick<CalendarEvent, 'id' | 'date' | 'startTime' | 'reminder'>, fired: ReadonlySet<string>, serverIdOf: (id: number) => number | null): boolean {
  const key = calEventFiredKey(ev);
  if (fired.has(key)) return true;
  if (ev.id <= 0) return false;
  const rest = key.slice(key.indexOf(':') + 1);
  for (const other of fired) {
    const parts = splitFiredKey(other);
    if (parts && parts.id < 0 && parts.rest === rest && serverIdOf(parts.id) === ev.id) return true;
  }
  return false;
}

/** The events whose reminder is to be shown now, in the order of their moments (then ids). */
export function dueCalendarEventReminders<E extends CalEventReminderFields>(events: readonly E[], now: number, fired: ReadonlySet<string>, serverIdOf: (id: number) => number | null): E[] {
  return events
    .filter((ev) => calEventReminderIsDue(ev, now) && !calEventAlreadyFired(ev, fired, serverIdOf))
    .sort((a, b) => calendarEventReminderMoment(a)!.getTime() - calendarEventReminderMoment(b)!.getTime() || a.id - b.id);
}

// ---------------------------------------------------------------------------------------------
// The fired set: the browser's storage (one key per account) plus a copy in memory.
// ---------------------------------------------------------------------------------------------

const memory = new Map<string, Set<string>>();

/** Forgets the copies in memory (tests: "a reload"). */
export function __resetCalEventFiredMemoryForTests(): void {
  memory.clear();
}

/** The keys whose date is not older than the kept days (and that are keys at all). */
function pruned(keys: Iterable<string>, today: string): Set<string> {
  const oldest = addDaysIso(today, -CAL_EVENT_FIRED_KEEP_DAYS);
  const out = new Set<string>();
  for (const key of keys) {
    const parts = typeof key === 'string' ? splitFiredKey(key) : null;
    const date = parts?.rest.slice(0, 10) ?? '';
    if (parts && /^\d{4}-\d{2}-\d{2}$/.test(date) && date >= oldest) out.add(key);
  }
  return out;
}

function readStorage(userId: string): string[] {
  try {
    const raw = window.localStorage.getItem(calEventFiredStorageKey(userId));
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((k): k is string => typeof k === 'string') : [];
  } catch {
    return []; // a private window, blocked site data, a broken value: the copy in memory stands
  }
}

function writeStorage(userId: string, keys: ReadonlySet<string>): void {
  try {
    if (keys.size === 0) window.localStorage.removeItem(calEventFiredStorageKey(userId));
    else window.localStorage.setItem(calEventFiredStorageKey(userId), JSON.stringify([...keys]));
  } catch {
    /* the copy in memory stands */
  }
}

/**
 * The account's fired set as it is now: the browser's storage (another tab may have added to it) joined
 * with the copy in memory, without the old keys. Never throws.
 */
export function readCalEventFired(userId: string, today: string): Set<string> {
  const keys = pruned([...(memory.get(userId) ?? []), ...readStorage(userId)], today);
  memory.set(userId, keys);
  return keys;
}

/**
 * Sign-out (src/utils/deviceData.ts): the account's fired set goes - from the storage and from memory.
 * It holds the dates and times of the account's events, and per-account data outside the encrypted
 * diary leaves the device at sign-out. The price: after signing in again, a reminder whose moment has
 * passed and whose event has not started yet is shown once more. Never throws.
 */
export function forgetCalEventFired(userId: string): void {
  memory.delete(userId);
  try {
    window.localStorage.removeItem(calEventFiredStorageKey(userId));
  } catch {
    /* storage unavailable */
  }
}

/** Adds one key to the account's fired set (memory at once; the storage when it can). Never throws. */
export function rememberCalEventFired(userId: string, key: string, today: string): void {
  const keys = readCalEventFired(userId, today);
  keys.add(key);
  memory.set(userId, keys);
  writeStorage(userId, keys);
}
