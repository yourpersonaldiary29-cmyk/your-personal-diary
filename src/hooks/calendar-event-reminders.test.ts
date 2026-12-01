/**
 * The pure parts of the calendar-event reminders of the computer and the browser: the rule, the shown
 * keys and the identities of an event, the shown set in the browser's storage, and the claim of one tab
 * under the Web Lock. (The minute tick that uses them: useReminders.test.tsx.)
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { CalendarEvent } from '@shared/types';
import {
  __resetCalEventFiredMemoryForTests,
  CAL_EVENT_CLAIM_SETTLE_MS,
  CAL_EVENT_CLAIM_WAIT_MS,
  calEventAlreadyFired,
  calEventFiredKeys,
  calEventFiredStorageKey,
  calEventIdentities,
  calEventReminderIsDue,
  dueCalendarEventReminders,
  missingCalEventFiredKeys,
  readCalEventFired,
  rememberCalEventFired,
} from './calendar-event-reminders';

const ev = (id: number, o: Partial<CalendarEvent> = {}): CalendarEvent => ({
  id,
  date: '2026-12-03',
  name: 'n',
  description: '',
  startTime: '10:00',
  endTime: null,
  reminder: '1h',
  createdAt: '2026-12-01T08:00:00.000Z',
  updatedAt: '2026-12-01T08:00:00.000Z',
  ...o,
});
const t = (h: number, m = 0) => new Date(2026, 11, 3, h, m).getTime();
const noIds = () => null;
const X = '00000000-0000-4000-8000-0000000000aa';
const Y = '00000000-0000-4000-8000-0000000000bb';

describe('the rule', () => {
  it('from the moment (included) to the start (excluded); later than the last save; never for "none" or a broken event', () => {
    expect(calEventReminderIsDue(ev(1), t(8, 59))).toBe(false);
    expect(calEventReminderIsDue(ev(1), t(9))).toBe(true);
    expect(calEventReminderIsDue(ev(1), t(9, 59))).toBe(true);
    expect(calEventReminderIsDue(ev(1), t(10))).toBe(false);
    expect(calEventReminderIsDue(ev(1, { updatedAt: new Date(t(9)).toISOString() }), t(9, 30))).toBe(false); // moment == save
    expect(calEventReminderIsDue(ev(1, { updatedAt: new Date(t(9) - 1).toISOString() }), t(9, 30))).toBe(true);
    expect(calEventReminderIsDue(ev(1, { updatedAt: 'not a time' }), t(9, 30))).toBe(false);
    expect(calEventReminderIsDue(ev(1, { reminder: 'none' }), t(9, 30))).toBe(false);
    expect(calEventReminderIsDue(ev(1, { startTime: '25:00' }), t(9, 30))).toBe(false);
    // "A day before" across the end of a month: 1 January 09:00 -> 31 December 09:00.
    const newYear = ev(2, { date: '2027-01-01', startTime: '09:00', reminder: '1d' });
    expect(calEventReminderIsDue(newYear, new Date(2026, 11, 31, 8, 59).getTime())).toBe(false);
    expect(calEventReminderIsDue(newYear, new Date(2026, 11, 31, 9, 0).getTime())).toBe(true);
  });

  it('the due list is ordered by moment, then id, without what was shown', () => {
    const list = [ev(3, { startTime: '10:30' }), ev(2), ev(1)];
    const fired = new Set(calEventFiredKeys(ev(1), noIds));
    expect(dueCalendarEventReminders(list, t(9, 45), fired, noIds).map((e) => e.id)).toEqual([2, 3]);
  });
});

describe('the shown keys: every identity of the event (round 3, item A)', () => {
  it('a server id, the client id (lower case, the event\'s own or the id map\'s), a local id only without a client id', () => {
    expect(calEventFiredKeys(ev(7), noIds)).toEqual(['i:7:2026-12-03T10:00:1h']);
    expect(calEventFiredKeys(ev(7, { clientId: X.toUpperCase() }), noIds)).toEqual(['i:7:2026-12-03T10:00:1h', `c:${X}:2026-12-03T10:00:1h`]);
    expect(calEventFiredKeys(ev(-2, { reminder: '1w' }), (id) => (id === -2 ? X : null))).toEqual([`c:${X}:2026-12-03T10:00:1w`]);
    expect(calEventFiredKeys(ev(-2, { reminder: '1w' }), noIds)).toEqual(['l:-2:2026-12-03T10:00:1w']);
    expect(calEventFiredKeys(ev(12, { clientId: null }), (id) => (id === 12 ? X : null))).toEqual(['i:12:2026-12-03T10:00:1h', `c:${X}:2026-12-03T10:00:1h`]);
    // Two client ids (the record's and the map's disagree - not expected): both are identities.
    expect(calEventIdentities(ev(12, { clientId: Y }), () => X)).toEqual(['i:12', `c:${Y}`, `c:${X}`]);
    // A local id never collides with a server id: -12 is `l:-12`, 12 is `i:12`.
    expect(calEventIdentities(ev(-12), noIds)).toEqual(['l:-12']);
    // Never a name.
    expect(calEventFiredKeys(ev(7, { name: 'Dentist', description: 'secret' }), noIds).join()).not.toMatch(/Dentist|secret/);
  });

  it('shown under a local id whose client id is X: the server\'s copy (N, client id X) counts as shown with NO engine', () => {
    const fired = new Set(calEventFiredKeys(ev(-1), (id) => (id === -1 ? X : null)));
    expect(calEventAlreadyFired(ev(12, { clientId: X }), fired, noIds)).toBe(true);
    expect(dueCalendarEventReminders([ev(12, { clientId: X })], t(9, 30), fired, noIds)).toEqual([]);
    // Another event of the server is not hidden by it.
    expect(calEventAlreadyFired(ev(13, { clientId: Y }), fired, noIds)).toBe(false);
    expect(calEventAlreadyFired(ev(13, { clientId: null }), fired, noIds)).toBe(false);
    // An edit of the time or of the choice may show again.
    expect(calEventAlreadyFired(ev(12, { clientId: X, startTime: '10:30' }), fired, noIds)).toBe(false);
    expect(calEventAlreadyFired(ev(12, { clientId: X, reminder: '1d' }), fired, noIds)).toBe(false);
  });

  it('shown as a waiting change of a server event made elsewhere (12, no client id anywhere): the server\'s copy counts, the set converges, the id may move', () => {
    const fired = new Set(calEventFiredKeys(ev(12), noIds)); // the waiting record: `i:12` only
    const listed = ev(12, { clientId: Y });
    expect(calEventAlreadyFired(listed, fired, noIds)).toBe(true);
    const missing = missingCalEventFiredKeys([listed], fired, noIds);
    expect(missing).toEqual([`c:${Y}:2026-12-03T10:00:1h`]);
    for (const key of missing) fired.add(key);
    // A restore of a backup on the server gives it the id 40, with the same client id.
    expect(calEventAlreadyFired(ev(40, { clientId: Y }), fired, noIds)).toBe(true);
    expect(missingCalEventFiredKeys([ev(40, { clientId: Y })], fired, noIds)).toEqual(['i:40:2026-12-03T10:00:1h']);
    // Nothing to add for an event that was never shown.
    expect(missingCalEventFiredKeys([ev(41, { clientId: X })], fired, noIds)).toEqual([]);
  });

  it('an event made by the plain REST call (client id null) is recognised by its id', () => {
    const fired = new Set(calEventFiredKeys(ev(5, { clientId: null }), noIds));
    expect(calEventAlreadyFired(ev(5, { clientId: null }), fired, noIds)).toBe(true);
    expect(calEventAlreadyFired(ev(6, { clientId: null }), fired, noIds)).toBe(false);
  });

  it('two different events with the same date, start and choice are two reminders', () => {
    const fired = new Set(calEventFiredKeys(ev(5, { clientId: X }), noIds));
    expect(dueCalendarEventReminders([ev(5, { clientId: X }), ev(6, { clientId: Y })], t(9, 30), fired, noIds).map((e) => e.id)).toEqual([6]);
    const local = new Set(calEventFiredKeys(ev(-1), (id) => (id === -1 ? X : null)));
    expect(dueCalendarEventReminders([ev(-2)], t(9, 30), local, (id) => (id === -2 ? Y : null)).map((e) => e.id)).toEqual([-2]);
  });
});

describe('the shown set in the browser storage', () => {
  beforeEach(() => {
    __resetCalEventFiredMemoryForTests();
    localStorage.clear();
  });
  afterEach(() => localStorage.clear());

  it('one key per account; keys of days older than 8 days are pruned, the date read from the right end', () => {
    localStorage.setItem(
      calEventFiredStorageKey('u1'),
      JSON.stringify(['i:1:2026-11-24T10:00:1h', 'i:2:2026-11-25T10:00:1h', `c:${X}:2026-12-03T10:00:1d`, 'l:-4:2026-12-03T10:00:1w', 'junk', 5, 'i:4:not-a-dateT10:00:1h']),
    );
    expect([...readCalEventFired('u1', '2026-12-03')]).toEqual(['i:2:2026-11-25T10:00:1h', `c:${X}:2026-12-03T10:00:1d`, 'l:-4:2026-12-03T10:00:1w']);
    expect([...readCalEventFired('u2', '2026-12-03')]).toEqual([]);
    rememberCalEventFired('u1', ['i:9:2026-12-04T08:00:1w', `c:${Y}:2026-12-04T08:00:1w`], '2026-12-03');
    expect(JSON.parse(localStorage.getItem(calEventFiredStorageKey('u1'))!)).toEqual([
      'i:2:2026-11-25T10:00:1h',
      `c:${X}:2026-12-03T10:00:1d`,
      'l:-4:2026-12-03T10:00:1w',
      'i:9:2026-12-04T08:00:1w',
      `c:${Y}:2026-12-04T08:00:1w`,
    ]);
    expect(localStorage.getItem(calEventFiredStorageKey('u2'))).toBeNull();
  });

  it('keys of the old shape (`<number>:...`, unreleased builds) and of any other shape are dropped and never break a read', () => {
    localStorage.setItem(
      calEventFiredStorageKey('u1'),
      JSON.stringify(['7:2026-12-03T10:00:1h', '-1:2026-12-03T10:00:1h', 'x:7:2026-12-03T10:00:1h', 'i:7:2026-12-03T10:00', 'i:7:2026-12-03T10:00:1h:extra', 'c::2026-12-03T10:00:1h', 'i:7:2026-12-03T10:00:1h']),
    );
    expect([...readCalEventFired('u1', '2026-12-03')]).toEqual(['i:7:2026-12-03T10:00:1h']);
    expect(calEventAlreadyFired(ev(7), readCalEventFired('u1', '2026-12-03'), noIds)).toBe(true);
    expect(calEventAlreadyFired(ev(-1), readCalEventFired('u1', '2026-12-03'), noIds)).toBe(false);
  });

  it('a broken value is an empty set; another tab\'s key is seen at the next read', () => {
    localStorage.setItem(calEventFiredStorageKey('u1'), '{not json');
    expect(readCalEventFired('u1', '2026-12-03').size).toBe(0);
    localStorage.setItem(calEventFiredStorageKey('u1'), JSON.stringify({ a: 1 }));
    expect(readCalEventFired('u1', '2026-12-03').size).toBe(0);
    localStorage.setItem(calEventFiredStorageKey('u1'), JSON.stringify(['i:5:2026-12-03T10:00:1h']));
    expect(readCalEventFired('u1', '2026-12-03').has('i:5:2026-12-03T10:00:1h')).toBe(true);
  });
});

// ---------------------------------------------------------------------------------------------------
// Round 3, item B: one tab claims a reminder. Two "tabs" in one process: two instances of the module
// (each with its own memory), ONE shared storage, a storage VIEW per tab that learns the other tab's
// write only after some milliseconds (Chromium keeps a copy of the storage per tab), and a stand-in for
// `navigator.locks`.
// ---------------------------------------------------------------------------------------------------

type Module = typeof import('./calendar-event-reminders');

/** Exclusive named locks granted in order (the pattern of src/offline/replayer.test.ts), with `signal`. */
function stubWebLocks() {
  const holders = new Map<string, Promise<void>>();
  let granted = 0;
  const locks = {
    async request(name: string, options: { signal?: AbortSignal }, cb: (lock: { name: string }) => Promise<unknown>) {
      const signal = options.signal;
      const aborted = () => new DOMException('aborted', 'AbortError');
      if (signal?.aborted) throw aborted();
      const onAbort = signal ? new Promise<never>((_, reject) => signal.addEventListener('abort', () => reject(aborted()), { once: true })) : null;
      onAbort?.catch(() => undefined);
      await Promise.resolve();
      while (holders.has(name)) await (onAbort ? Promise.race([holders.get(name)!, onAbort]) : holders.get(name));
      if (signal?.aborted) throw aborted();
      let release!: () => void;
      holders.set(name, new Promise<void>((r) => (release = r)));
      granted++;
      try {
        return await cb({ name });
      } finally {
        holders.delete(name);
        release();
      }
    },
  };
  return {
    install: () => Object.defineProperty(navigator, 'locks', { value: locks, configurable: true }),
    uninstall: () => delete (navigator as unknown as Record<string, unknown>).locks,
    get granted() {
      return granted;
    },
    /** Another tab takes the lock and never lets it go until the returned function is called. */
    async holdElsewhere(name: string): Promise<() => void> {
      let release!: () => void;
      const done = new Promise<void>((r) => (release = r));
      let got!: () => void;
      const held = new Promise<void>((r) => (got = r));
      void locks.request(name, {}, async () => {
        got();
        await done;
      });
      await held;
      return release;
    },
  };
}

/** One shared storage and a view of it per tab; a write reaches the OTHER views after `delayMs`. */
function sharedStorage(delayMs: number) {
  const views: Map<string, string>[] = [];
  const view = () => {
    const mine = new Map<string, string>();
    views.push(mine);
    const spread = (apply: (m: Map<string, string>) => void) => {
      apply(mine);
      for (const other of views) if (other !== mine) setTimeout(() => apply(other), delayMs);
    };
    return {
      getItem: (k: string) => mine.get(k) ?? null,
      setItem: (k: string, v: string) => spread((m) => m.set(k, v)),
      removeItem: (k: string) => spread((m) => m.delete(k)),
    };
  };
  return { view };
}

async function twoTabs(delayMs = 50): Promise<{ a: Module; b: Module; views: { a: ReturnType<ReturnType<typeof sharedStorage>['view']>; b: ReturnType<ReturnType<typeof sharedStorage>['view']> } }> {
  const shared = sharedStorage(delayMs);
  vi.resetModules();
  const a = await import('./calendar-event-reminders');
  vi.resetModules();
  const b = await import('./calendar-event-reminders');
  const views = { a: shared.view(), b: shared.view() };
  a.__setCalEventStorageForTests(views.a);
  b.__setCalEventStorageForTests(views.b);
  return { a, b, views };
}

describe('one tab claims a reminder (round 3, item B)', () => {
  const U = 'u1';
  const today = '2026-12-03';
  const list = [ev(7)];
  let locks = stubWebLocks();

  beforeEach(() => {
    locks = stubWebLocks(); // a lock still held by a test's last hold never reaches the next test
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] });
    vi.setSystemTime(new Date(2026, 11, 3, 9, 30));
  });
  afterEach(() => {
    locks.uninstall();
    vi.useRealTimers();
  });

  it('two tabs claim at the same instant: exactly one wins, and it holds the lock a moment after its write', async () => {
    locks.install();
    const { a, b } = await twoTabs(50);
    const claims = Promise.all([a, b].map((tab) => tab.claimDueCalendarEventReminders(U, list, Date.now(), today, noIds)));
    await vi.advanceTimersByTimeAsync(CAL_EVENT_CLAIM_SETTLE_MS * 3);
    const [byA, byB] = await claims;
    expect([byA!.length, byB!.length].sort()).toEqual([0, 1]);
    expect((byA!.length ? byA! : byB!)[0].keys).toEqual(['i:7:2026-12-03T10:00:1h']);
  });

  it('the same race without the lock (no navigator.locks, today\'s behaviour): both win', async () => {
    const { a, b } = await twoTabs(50);
    const [byA, byB] = await Promise.all([a, b].map((tab) => tab.claimDueCalendarEventReminders(U, list, Date.now(), today, noIds)));
    expect([byA!.length, byB!.length]).toEqual([1, 1]);
    // Without a lock a later tick of the other tab sees the key once the write has reached it.
    await vi.advanceTimersByTimeAsync(100);
    expect(await b.claimDueCalendarEventReminders(U, list, Date.now(), today, noIds)).toEqual([]);
  });

  it('a lock that never comes: given up after 5 seconds - no claim, no write, no hang; the next tick claims', async () => {
    locks.install();
    const { a, views } = await twoTabs(50);
    const release = await locks.holdElsewhere(calEventFiredStorageKey(U));
    let answer: unknown = 'pending';
    void a.claimDueCalendarEventReminders(U, list, Date.now(), today, noIds).then((v) => (answer = v));
    await vi.advanceTimersByTimeAsync(CAL_EVENT_CLAIM_WAIT_MS - 1);
    expect(answer).toBe('pending');
    await vi.advanceTimersByTimeAsync(1);
    expect(answer).toBeNull();
    expect(views.a.getItem(calEventFiredStorageKey(U))).toBeNull();
    release();
    const next = a.claimDueCalendarEventReminders(U, list, Date.now(), today, noIds);
    await vi.advanceTimersByTimeAsync(1);
    expect((await next)!.map((c) => c.event.id)).toEqual([7]);
  });

  it('nothing due and nothing to add: no lock is asked for at all (the quick look)', async () => {
    locks.install();
    const { a } = await twoTabs(50);
    const before = locks.granted;
    expect(await a.claimDueCalendarEventReminders(U, [ev(7, { reminder: 'none' })], Date.now(), today, noIds)).toEqual([]);
    expect(locks.granted).toBe(before);
  });

  it('a claim that waits while its hook goes away (the signal) or stops wanting it claims and writes nothing', async () => {
    locks.install();
    const { a, views } = await twoTabs(50);
    const release = await locks.holdElsewhere(calEventFiredStorageKey(U));
    const ended = new AbortController();
    const waiting = a.claimDueCalendarEventReminders(U, list, Date.now(), today, noIds, { signal: ended.signal });
    ended.abort();
    await vi.advanceTimersByTimeAsync(1);
    expect(await waiting).toBeNull();
    const unwanted = a.claimDueCalendarEventReminders(U, list, Date.now(), today, noIds, { stillWanted: () => false });
    release();
    await vi.advanceTimersByTimeAsync(1);
    expect(await unwanted).toEqual([]);
    expect(views.a.getItem(calEventFiredStorageKey(U))).toBeNull();
  });

  it('a released reminder is taken out under the lock and claimed again; a key another tab took out never comes back from this tab\'s memory', async () => {
    locks.install();
    const { a, b, views } = await twoTabs(50);
    const first = a.claimDueCalendarEventReminders(U, list, Date.now(), today, noIds);
    await vi.advanceTimersByTimeAsync(CAL_EVENT_CLAIM_SETTLE_MS + 100);
    expect((await first)!.length).toBe(1);
    // Tab B saw the key...
    expect(b.readCalEventFired(U, today).has('i:7:2026-12-03T10:00:1h')).toBe(true);
    // ...tab A withdraws its message (not closed by the person): the key goes out.
    a.releaseCalEventFired(U, ['i:7:2026-12-03T10:00:1h'], today);
    await vi.advanceTimersByTimeAsync(CAL_EVENT_CLAIM_SETTLE_MS + 100);
    expect(views.a.getItem(calEventFiredStorageKey(U))).toBeNull();
    expect(views.b.getItem(calEventFiredStorageKey(U))).toBeNull();
    // Tab B claims it now (its memory never held tab A's key).
    const again = b.claimDueCalendarEventReminders(U, list, Date.now(), today, noIds);
    await vi.advanceTimersByTimeAsync(1);
    expect((await again)!.map((c) => c.event.id)).toEqual([7]);
  });

  it('a release waiting behind a claim\'s lock request: the claim decides first and writes the removal too', async () => {
    locks.install();
    const { a, views } = await twoTabs(50);
    const K7 = 'i:7:2026-12-03T10:00:1h';
    const K8 = 'i:8:2026-12-03T10:05:1h';
    const first = a.claimDueCalendarEventReminders(U, list, Date.now(), today, noIds);
    await vi.advanceTimersByTimeAsync(CAL_EVENT_CLAIM_SETTLE_MS + 100);
    expect((await first)!.length).toBe(1);
    const release = await locks.holdElsewhere(calEventFiredStorageKey(U));
    // A claim of another reminder asks for the lock first, then this tab withdraws event 7's message.
    const claim = a.claimDueCalendarEventReminders(U, [ev(8, { startTime: '10:05' })], Date.now(), today, noIds);
    await vi.advanceTimersByTimeAsync(1);
    a.releaseCalEventFired(U, [K7], today);
    release();
    await vi.advanceTimersByTimeAsync(1);
    expect((await claim)!.map((c) => c.event.id)).toEqual([8]);
    expect(JSON.parse(views.a.getItem(calEventFiredStorageKey(U))!)).toEqual([K8]);
    await vi.advanceTimersByTimeAsync(CAL_EVENT_CLAIM_SETTLE_MS * 3);
    expect(JSON.parse(views.a.getItem(calEventFiredStorageKey(U))!)).toEqual([K8]);
  });

  it('a released key still waiting for the lock does not count as shown in the quick look: the same tab claims it again, and it stays', async () => {
    locks.install();
    const { a, views } = await twoTabs(50);
    const K7 = 'i:7:2026-12-03T10:00:1h';
    const first = a.claimDueCalendarEventReminders(U, list, Date.now(), today, noIds);
    await vi.advanceTimersByTimeAsync(CAL_EVENT_CLAIM_SETTLE_MS + 100);
    expect((await first)!.length).toBe(1);
    const release = await locks.holdElsewhere(calEventFiredStorageKey(U));
    a.releaseCalEventFired(U, [K7], today);
    let answer: unknown = 'pending';
    void a.claimDueCalendarEventReminders(U, list, Date.now(), today, noIds).then((v) => (answer = v));
    await vi.advanceTimersByTimeAsync(1);
    expect(answer).toBe('pending'); // it waits for the lock: the key is on its way out
    release();
    await vi.advanceTimersByTimeAsync(CAL_EVENT_CLAIM_SETTLE_MS * 3);
    expect((answer as { event: { id: number } }[]).map((c) => c.event.id)).toEqual([7]);
    expect(JSON.parse(views.a.getItem(calEventFiredStorageKey(U))!)).toEqual([K7]);
  });

  it('the page goes away: a removal still waiting for the lock is written at once', async () => {
    locks.install();
    const { a, views } = await twoTabs(50);
    views.a.setItem(calEventFiredStorageKey(U), JSON.stringify(['i:7:2026-12-03T10:00:1h', 'i:8:2026-12-03T10:00:1h']));
    const release = await locks.holdElsewhere(calEventFiredStorageKey(U));
    a.releaseCalEventFired(U, ['i:7:2026-12-03T10:00:1h'], today);
    expect(JSON.parse(views.a.getItem(calEventFiredStorageKey(U))!)).toHaveLength(2); // waits for the lock
    a.flushCalEventReleases(today);
    expect(JSON.parse(views.a.getItem(calEventFiredStorageKey(U))!)).toEqual(['i:8:2026-12-03T10:00:1h']);
    release();
  });
});
