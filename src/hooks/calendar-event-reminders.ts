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
 * "Once" is kept by the SHOWN SET, kept in the browser's storage under one key per account
 * (`mpd.eventReminders.<userId>`). It holds, for every shown reminder, one key per IDENTITY of the event
 * the device knew - `<identity>:<date>T<start>:<choice>` - and never a name:
 *
 *  - `i:<id>` for a server id (positive);
 *  - `c:<clientId>` (lower case) for the client id of the create that made the event - the event's own
 *    `clientId` (every server answer carries it; null for an event made by the plain REST call, absent
 *    from a change still waiting on this device) or the one the offline engine's id map holds for the id
 *    (`offline.clientIdOf`; null without an engine);
 *  - `l:<id>` for a local (negative) id whose client id is not known (not expected with a running engine).
 *
 * A reminder counts as shown when ANY of the event's current keys is in the set, and the missing ones are
 * then added (the set converges). So an event recognised once stays recognised when its id moves from the
 * local -1 to the server's N (`c:` carries it, also on a start before the engine is ready, when the server
 * already lists it as N with its client id), when a waiting change of a server event is shown (`i:`), and
 * after a restore of a backup on the server gives it another id (`c:` again). Never by likeness of name
 * and time. The key holds the date, the start and the choice, so an edit of the time or of the choice may
 * show again and an unchanged event cannot. Keys of days older than CAL_EVENT_FIRED_KEEP_DAYS are pruned
 * (the date is read from the RIGHT end of a key; a key of any other shape is dropped), and the whole set
 * goes at sign-out (forgetCalEventFired).
 *
 * Two tabs: a tab shows a reminder only after it CLAIMED it (`claimDueCalendarEventReminders`): under the
 * Web Lock `mpd.eventReminders.<userId>` it reads the set again, writes the keys of what is still not in
 * it and holds the lock CAL_EVENT_CLAIM_SETTLE_MS longer, so the next holder reads after the browser told
 * its tab about the write (a tab's copy of the storage learns another tab's write a moment later). Taking
 * keys OUT again (a message nobody closed, withdrawn by the hook) goes under the same lock; only when the
 * page goes away (`pagehide`) is it written at once, without it.
 *
 * The tab's memory holds only the keys THIS tab wrote and still stands by (what it showed): it keeps a
 * reminder from coming twice when the browser refuses its storage, and it never brings back a key another
 * tab took out.
 */
import { calendarEventReminderMoment } from '@shared/calendar-events';
import type { CalendarEvent } from '@shared/types';
import { addDaysIso } from '@shared/calendars/civil';

/** The list of the coming events is read again when it is older than this. */
export const CAL_EVENT_REMINDERS_REREAD_MS = 5 * 60_000;
/** Shown keys of days older than this many days are dropped. */
export const CAL_EVENT_FIRED_KEEP_DAYS = 8;
/** How long a claim that wrote keeps the Web Lock, so the next tab reads after the write reached it. */
export const CAL_EVENT_CLAIM_SETTLE_MS = 500;
/** A Web Lock that does not come within this time (its holder is in a frozen tab) is given up. */
export const CAL_EVENT_CLAIM_WAIT_MS = 5_000;

/** The project's own prefix for what the browser keeps (`mpd.search.recent.<id>`, `mpd.language.user.<id>`). */
const STORAGE_PREFIX = 'mpd.eventReminders.';

/** What a key is made of: the id, the date, the start, the choice, and the client id when the event carries one. */
export type CalEventKeyFields = Pick<CalendarEvent, 'id' | 'date' | 'startTime' | 'reminder'> & { clientId?: string | null };
export type CalEventReminderFields = CalEventKeyFields & Pick<CalendarEvent, 'updatedAt'>;
/** The client id the device knows for an event id (`offline.clientIdOf`), or null. */
export type ClientIdOf = (id: number) => string | null;

/** The browser storage key of an account's shown set (also the name of its Web Lock). */
export function calEventFiredStorageKey(userId: string): string {
  return `${STORAGE_PREFIX}${userId}`;
}

/** Every identity of the event the device knows now: `i:<id>`, `c:<clientId>`, or `l:<id>` (see above). */
export function calEventIdentities(ev: CalEventKeyFields, clientIdOf: ClientIdOf): string[] {
  const out: string[] = [];
  if (ev.id > 0) out.push(`i:${ev.id}`);
  const clientIds = new Set<string>();
  if (typeof ev.clientId === 'string' && ev.clientId) clientIds.add(ev.clientId.toLowerCase());
  const known = clientIdOf(ev.id);
  if (typeof known === 'string' && known) clientIds.add(known.toLowerCase());
  for (const clientId of clientIds) out.push(`c:${clientId}`);
  if (ev.id <= 0 && clientIds.size === 0) out.push(`l:${ev.id}`);
  return out;
}

/** The keys of one reminder: one per identity, each followed by the date, the start and the choice. */
export function calEventFiredKeys(ev: CalEventKeyFields, clientIdOf: ClientIdOf): string[] {
  const rest = `${ev.date}T${ev.startTime}:${ev.reminder}`;
  return calEventIdentities(ev, clientIdOf).map((identity) => `${identity}:${rest}`);
}

/** `<identity>:<YYYY-MM-DD>T<HH:MM>:<choice>`, read from the right; the identity is one of the three kinds. */
const KEY_SHAPE = /^(?:i:\d+|c:[^:]+|l:-?\d+):(\d{4}-\d{2}-\d{2})T\d{2}:\d{2}:[^:]+$/;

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

/** Whether the reminder of `ev` is in the shown set under ANY of the event's current identities. */
export function calEventAlreadyFired(ev: CalEventKeyFields, fired: ReadonlySet<string>, clientIdOf: ClientIdOf): boolean {
  return calEventFiredKeys(ev, clientIdOf).some((key) => fired.has(key));
}

/** The events whose reminder is to be shown now, in the order of their moments (then ids). */
export function dueCalendarEventReminders<E extends CalEventReminderFields>(events: readonly E[], now: number, fired: ReadonlySet<string>, clientIdOf: ClientIdOf): E[] {
  return events
    .filter((ev) => calEventReminderIsDue(ev, now) && !calEventAlreadyFired(ev, fired, clientIdOf))
    .sort((a, b) => calendarEventReminderMoment(a)!.getTime() - calendarEventReminderMoment(b)!.getTime() || a.id - b.id);
}

/** The keys to add so the set converges: for every event that counts as shown, its current keys not in the set yet. */
export function missingCalEventFiredKeys(events: readonly CalEventKeyFields[], fired: ReadonlySet<string>, clientIdOf: ClientIdOf): string[] {
  const out = new Set<string>();
  for (const ev of events) {
    const keys = calEventFiredKeys(ev, clientIdOf);
    if (keys.some((key) => fired.has(key))) for (const key of keys) if (!fired.has(key)) out.add(key);
  }
  return [...out];
}

// ---------------------------------------------------------------------------------------------
// The shown set: the browser's storage (one key per account) plus the keys this tab stands by.
// ---------------------------------------------------------------------------------------------

/** Per account: the keys this tab wrote for what it showed and still stands by. */
const mine = new Map<string, Set<string>>();
/** Per account: keys this tab took out of its memory whose removal from the storage is still to be written. */
const pendingRemovals = new Map<string, Set<string>>();

type KeyStorage = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
let storageForTests: KeyStorage | null = null;

/** Forgets this tab's memory (tests: "a reload", "another tab"). */
export function __resetCalEventFiredMemoryForTests(): void {
  mine.clear();
  pendingRemovals.clear();
}

/** Tests: this "tab" reads and writes `storage` instead of `window.localStorage` (null: the real one again). */
export function __setCalEventStorageForTests(storage: KeyStorage | null): void {
  storageForTests = storage;
}

function storage(): KeyStorage {
  return storageForTests ?? window.localStorage;
}

/** The keys whose date is not older than the kept days, in the shape of a key. */
function pruned(keys: Iterable<unknown>, today: string): Set<string> {
  const oldest = addDaysIso(today, -CAL_EVENT_FIRED_KEEP_DAYS);
  const out = new Set<string>();
  for (const key of keys) {
    if (typeof key !== 'string') continue;
    const date = KEY_SHAPE.exec(key)?.[1];
    if (date !== undefined && date >= oldest) out.add(key);
  }
  return out;
}

/** The keys in the storage, or null when the storage cannot be read (a private window, blocked site data). */
function readStorage(userId: string): string[] | null {
  try {
    const raw = storage().getItem(calEventFiredStorageKey(userId));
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
    if (keys.size === 0) storage().removeItem(calEventFiredStorageKey(userId));
    else storage().setItem(calEventFiredStorageKey(userId), JSON.stringify([...keys]));
    return true;
  } catch {
    return false;
  }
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
 * The account's shown set as it is now: the browser's storage (another tab may have added to it) joined
 * with the keys this tab stands by, without the old keys and the keys of another shape. Never throws.
 */
export function readCalEventFired(userId: string, today: string): Set<string> {
  return pruned([...(readStorage(userId) ?? []), ...(mine.get(userId) ?? [])], today);
}

/**
 * Sign-out (src/utils/deviceData.ts): the account's shown set goes - from the storage and from memory.
 * It holds the dates and times of the account's events, and per-account data outside the encrypted
 * diary leaves the device at sign-out. The price: after signing in again, a reminder whose moment has
 * passed and whose event has not started yet is shown once more. Never throws.
 */
export function forgetCalEventFired(userId: string): void {
  mine.delete(userId);
  pendingRemovals.delete(userId);
  try {
    storage().removeItem(calEventFiredStorageKey(userId));
  } catch {
    /* storage unavailable */
  }
}

/**
 * Adds the keys of one shown reminder to the account's set (this tab's memory at once; the storage when
 * it can), WITHOUT the Web Lock - the claim below is the way of the tick. Never throws.
 */
export function rememberCalEventFired(userId: string, keys: readonly string[], today: string): void {
  const own = mineOf(userId);
  for (const key of keys) {
    own.add(key);
    pendingRemovals.get(userId)?.delete(key);
  }
  const next = readCalEventFired(userId, today);
  writeStorage(userId, next);
}

// ---------------------------------------------------------------------------------------------
// The Web Lock: one tab claims a reminder.
// ---------------------------------------------------------------------------------------------

interface WebLocks {
  request(name: string, options: { mode?: 'exclusive' | 'shared'; signal?: AbortSignal }, callback: (lock: unknown) => Promise<unknown>): Promise<unknown>;
}

function webLocks(): WebLocks | null {
  const locks = typeof navigator !== 'undefined' ? (navigator as Navigator & { locks?: WebLocks }).locks : undefined;
  return locks && typeof locks.request === 'function' ? locks : null;
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/**
 * Runs `decide` (synchronous: read, check, write) under the Web Lock `lockName` - the storage key of the
 * set it guards: `calEventFiredStorageKey(userId)` here, the habits' set in ./habit-reminders.ts. When it
 * wrote, the lock is held CAL_EVENT_CLAIM_SETTLE_MS longer. Resolves with `decide`'s answer as soon as it is
 * decided (not after the hold), or null when the lock did not come within CAL_EVENT_CLAIM_WAIT_MS or
 * `signal` ended the wait. Without `navigator.locks` `decide` runs at once (no lock).
 */
export function underReminderLock<T>(lockName: string, decide: () => { value: T; wrote: boolean }, signal?: AbortSignal): Promise<T | null> {
  const locks = webLocks();
  if (!locks) return Promise.resolve(decide().value);
  if (signal?.aborted) return Promise.resolve(null);
  return new Promise<T | null>((resolve) => {
    const giveUp = new AbortController();
    const timer = setTimeout(() => giveUp.abort(), CAL_EVENT_CLAIM_WAIT_MS);
    const onAbort = () => giveUp.abort();
    signal?.addEventListener('abort', onAbort, { once: true });
    const done = () => {
      clearTimeout(timer);
      signal?.removeEventListener('abort', onAbort);
    };
    locks
      .request(lockName, { mode: 'exclusive', signal: giveUp.signal }, async () => {
        done();
        let wrote = false;
        try {
          const out = decide();
          wrote = out.wrote;
          resolve(out.value);
        } catch {
          resolve(null);
        }
        if (wrote) await wait(CAL_EVENT_CLAIM_SETTLE_MS);
      })
      .catch(() => {
        done();
        resolve(null); // given up or ended: nothing was decided, nothing written
      });
  });
}

/** One claimed reminder: the event and the keys written for it. */
export interface CalEventClaim<E> {
  event: E;
  keys: string[];
}

export interface CalEventClaimOptions {
  /** Ends the wait for the lock (the hook unmounted). */
  signal?: AbortSignal;
  /** Asked under the lock right before anything is written: false = claim nothing (signed out, locked, switched off). */
  stillWanted?: () => boolean;
}

/**
 * The reminders of `events` that THIS tab is to show now, claimed. The quick look (no lock): nothing due
 * and nothing to add - nothing happens. Otherwise, under the Web Lock: the set is read again from the
 * storage, the reminders still not in it are claimed (their keys written - this tab's to show; the
 * others are not), and the missing keys of what was already shown are added. Resolves null when the lock
 * did not come (nothing shown, nothing written; the next tick tries again). Never rejects.
 */
export async function claimDueCalendarEventReminders<E extends CalEventReminderFields>(
  userId: string,
  events: readonly E[],
  now: number,
  today: string,
  clientIdOf: ClientIdOf,
  options: CalEventClaimOptions = {},
): Promise<CalEventClaim<E>[] | null> {
  const seen = readCalEventFired(userId, today);
  // A key this tab took out whose removal still waits for the lock is on its way out: not shown.
  for (const key of pendingRemovals.get(userId) ?? []) seen.delete(key);
  if (dueCalendarEventReminders(events, now, seen, clientIdOf).length === 0 && missingCalEventFiredKeys(events, seen, clientIdOf).length === 0) return [];
  return underReminderLock<CalEventClaim<E>[]>(
    calEventFiredStorageKey(userId),
    () => {
      if (options.signal?.aborted || (options.stillWanted && !options.stillWanted())) return { value: [], wrote: false };
      const stored = readStorage(userId);
      const own = mineOf(userId);
      const removals = pendingRemovals.get(userId);
      pendingRemovals.delete(userId);
      const fired = pruned([...(stored ?? []), ...own], today);
      if (removals) for (const key of removals) if (!own.has(key)) fired.delete(key);
      const claims = dueCalendarEventReminders(events, now, fired, clientIdOf).map((event) => ({ event, keys: calEventFiredKeys(event, clientIdOf) }));
      const added = missingCalEventFiredKeys(events, fired, clientIdOf);
      if (claims.length === 0 && added.length === 0 && !removals) return { value: [], wrote: false };
      for (const claim of claims) for (const key of claim.keys) {
        fired.add(key);
        own.add(key);
      }
      for (const key of added) fired.add(key);
      const wrote = stored !== null && writeStorage(userId, fired);
      // Without a storage the added keys are kept in memory, or a moved id would show again in this tab.
      if (!wrote) for (const key of added) own.add(key);
      return { value: claims, wrote };
    },
    options.signal,
  );
}

/** Writes the waiting removals of `userId` into the storage at once (no lock). Returns whether something was written. */
function writeRemovalsNow(userId: string, today: string): boolean {
  const removals = pendingRemovals.get(userId);
  pendingRemovals.delete(userId);
  if (!removals || removals.size === 0) return false;
  const stored = readStorage(userId);
  if (stored === null) return false;
  const own = mine.get(userId) ?? new Set<string>();
  const next = pruned([...stored, ...own], today);
  for (const key of removals) if (!own.has(key)) next.delete(key);
  return writeStorage(userId, next);
}

/**
 * Takes the keys of a reminder this tab claimed OUT of the shown set again (its message was withdrawn
 * before the person closed it), so it is shown again later while the event has not started: from this
 * tab's memory at once, from the storage under the Web Lock (without `navigator.locks`, or when the lock
 * does not come, at once). Never throws.
 */
export function releaseCalEventFired(userId: string, keys: readonly string[], today: string): void {
  const own = mine.get(userId);
  let removals = pendingRemovals.get(userId);
  if (!removals) {
    removals = new Set();
    pendingRemovals.set(userId, removals);
  }
  for (const key of keys) {
    own?.delete(key);
    removals.add(key);
  }
  if (!webLocks()) {
    writeRemovalsNow(userId, today);
    return;
  }
  void underReminderLock(calEventFiredStorageKey(userId), () => ({ value: true, wrote: writeRemovalsNow(userId, today) })).then((took) => {
    if (took === null) writeRemovalsNow(userId, today); // the lock did not come: better at once than never
  });
}

/** The page goes away (`pagehide`): every removal still waiting for the lock is written at once. Never throws. */
export function flushCalEventReleases(today: string): void {
  for (const userId of [...pendingRemovals.keys()]) writeRemovalsNow(userId, today);
}
