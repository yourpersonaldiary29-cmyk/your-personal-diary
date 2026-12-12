/**
 * The pure parts of the late habit reminder of the computer and the browser (decision 3, H3): the rule,
 * the shown set in the browser's storage, and the claim of one tab under the Web Lock. (The minute tick
 * that uses them: useReminders.test.tsx.)
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Habit, HabitLog, HabitWithProgress } from '@shared/types';
import {
  __resetHabitReminderMemoryForTests,
  claimLateHabitReminders,
  forgetHabitRemindersShown,
  habitReminderBaseline,
  habitReminderKey,
  habitReminderStorageKey,
  LATE_HABIT_REMINDER_AFTER_MINUTES,
  lateHabitReminders,
  readHabitRemindersShown,
  rememberHabitReminderShown,
} from './habit-reminders';

const habit = (id: number, o: Partial<Habit> = {}): Habit => ({
  id,
  name: `habit ${id}`,
  description: '',
  target: 1,
  unit: '',
  frequency: 'daily',
  reminderTime: '08:00',
  reminderEnabled: true,
  isArchived: false,
  sortOrder: 0,
  createdAt: '2026-11-01T08:00:00.000Z',
  ...o,
});
const item = (h: Habit, today: HabitLog | null = null): HabitWithProgress =>
  ({ habit: h, today, currentStreak: 0, bestStreak: 0, weekTotal: 0, completedLast30: 0, completionRate30: 0, targetMet: false }) as HabitWithProgress;
const at = (h: number, m = 0) => new Date(2026, 11, 3, h, m);
const none = new Set<string>();
/** The rule with the list as its own baseline (nothing changed during the run). */
const late = (list: HabitWithProgress[], now: Date, shown: ReadonlySet<string> = none) => lateHabitReminders(list, now, shown, habitReminderBaseline(list)).map((h) => h.id);
const log: HabitLog = { id: 1, habitId: 3, date: '2026-12-03', value: 1, completed: true, note: '' };

describe('the rule', () => {
  it('late from minute 10 of the reminder, not at minute 9 (the server\'s minutes)', () => {
    // Equal to REMINDER_GRACE_MINUTES of server/src/routes/habits.ts: the server answers minutes 0..9.
    expect(LATE_HABIT_REMINDER_AFTER_MINUTES).toBe(10);
    const list = [item(habit(3))];
    expect(late(list, at(8, 9))).toEqual([]);
    expect(late(list, at(8, 10))).toEqual([3]);
    expect(late(list, at(23, 59))).toEqual([3]);
  });

  it('never for a logged habit, a disabled or missing reminder, an archived habit, a bad time, a key already shown, a local (negative) id, a habit created after today\'s moment, a habit missing from the baseline or whose reminder differs from it', () => {
    const now = at(8, 30);
    expect(late([item(habit(3), log)], now)).toEqual([]);
    expect(late([item(habit(3, { reminderEnabled: false }))], now)).toEqual([]);
    expect(late([item(habit(3, { reminderTime: null }))], now)).toEqual([]);
    expect(late([item(habit(3, { isArchived: true }))], now)).toEqual([]);
    expect(late([item(habit(3, { reminderTime: '8:00' }))], now)).toEqual([]);
    expect(late([item(habit(3, { reminderTime: '24:00' }))], now)).toEqual([]);
    expect(late([item(habit(3))], now, new Set([habitReminderKey(3, '2026-12-03')]))).toEqual([]);
    expect(late([item(habit(-2))], now)).toEqual([]);
    expect(late([item(habit(3, { createdAt: at(8, 0).toISOString() }))], now)).toEqual([]);
    expect(late([item(habit(3, { createdAt: at(8, 1).toISOString() }))], now)).toEqual([]);
    // Created a moment before the reminder's time, or an unreadable creation time: it existed.
    expect(late([item(habit(3, { createdAt: new Date(at(8, 0).getTime() - 1).toISOString() }))], now)).toEqual([3]);
    expect(late([item(habit(3, { createdAt: 'unknown' }))], now)).toEqual([3]);
    // The baseline: missing, or the reminder turned on / moved during the run.
    const list = [item(habit(3))];
    expect(lateHabitReminders(list, now, none, new Map())).toEqual([]);
    expect(lateHabitReminders(list, now, none, habitReminderBaseline([item(habit(3, { reminderTime: '09:00' }))]))).toEqual([]);
    expect(lateHabitReminders(list, now, none, habitReminderBaseline([item(habit(3, { reminderEnabled: false }))]))).toEqual([]);
    expect(lateHabitReminders(list, now, none, habitReminderBaseline(list)).map((h) => h.id)).toEqual([3]);
    // A key of another habit or of another day does not stop it.
    expect(late(list, now, new Set([habitReminderKey(4, '2026-12-03'), habitReminderKey(3, '2026-12-02')]))).toEqual([3]);
  });

  it('several: in the order of their times, then ids', () => {
    const list = [item(habit(9, { reminderTime: '08:00' })), item(habit(5, { reminderTime: '07:30' })), item(habit(2, { reminderTime: '08:00' })), item(habit(7, { reminderTime: '06:15' }))];
    expect(late(list, at(9))).toEqual([7, 5, 2, 9]);
  });
});

describe('the shown set in the browser storage', () => {
  beforeEach(() => {
    __resetHabitReminderMemoryForTests();
    localStorage.clear();
  });
  afterEach(() => localStorage.clear());

  it('only today\'s keys count; yesterday\'s missed reminder is not shown today; keys of another shape and older days are dropped', () => {
    localStorage.setItem(
      habitReminderStorageKey('u1'),
      JSON.stringify(['3:2026-12-03', '4:2026-12-02', '5:2026-12-01', '-2:2026-12-03', 'x:2026-12-03', '3:2026-12-03T08:00', 7, 'junk']),
    );
    expect([...readHabitRemindersShown('u1', '2026-12-03')]).toEqual(['3:2026-12-03', '4:2026-12-02']);
    expect(readHabitRemindersShown('u2', '2026-12-03').size).toBe(0);
    // Yesterday's key does not count for today, and a reminder of yesterday is never shown today.
    const list = [item(habit(4, { reminderTime: '23:55' }))];
    expect(late(list, at(0, 30), readHabitRemindersShown('u1', '2026-12-03'))).toEqual([]);
    expect(late([item(habit(4))], at(8, 30), readHabitRemindersShown('u1', '2026-12-03'))).toEqual([4]);
    // A broken value is an empty set.
    localStorage.setItem(habitReminderStorageKey('u1'), '{not json');
    expect(readHabitRemindersShown('u1', '2026-12-03').size).toBe(0);
  });

  it('rememberHabitReminderShown writes the key (never a name) and keeps it in memory when the storage refuses', () => {
    rememberHabitReminderShown('u1', [habitReminderKey(3, '2026-12-03')], '2026-12-03');
    expect(JSON.parse(localStorage.getItem(habitReminderStorageKey('u1'))!)).toEqual(['3:2026-12-03']);
    const getItem = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    try {
      rememberHabitReminderShown('u1', [habitReminderKey(4, '2026-12-03')], '2026-12-03');
      expect([...readHabitRemindersShown('u1', '2026-12-03')].sort()).toEqual(['3:2026-12-03', '4:2026-12-03']);
    } finally {
      getItem.mockRestore();
    }
  });

  it('a clock set back by hand: a write never drops the keys of a later day', () => {
    localStorage.setItem(habitReminderStorageKey('u1'), JSON.stringify(['3:2026-12-04', '6:2026-12-01']));
    rememberHabitReminderShown('u1', [habitReminderKey(5, '2026-12-03')], '2026-12-03'); // the clock says 3 December
    expect(JSON.parse(localStorage.getItem(habitReminderStorageKey('u1'))!)).toEqual(['3:2026-12-04', '5:2026-12-03']);
    // The clock set right again: the 4th's reminder of habit 3 is still known as shown.
    expect(readHabitRemindersShown('u1', '2026-12-04').has('3:2026-12-04')).toBe(true);
  });

  it('forgetHabitRemindersShown removes the storage key and the memory', () => {
    rememberHabitReminderShown('u1', ['3:2026-12-03'], '2026-12-03');
    rememberHabitReminderShown('u2', ['8:2026-12-03'], '2026-12-03');
    forgetHabitRemindersShown('u1');
    expect(localStorage.getItem(habitReminderStorageKey('u1'))).toBeNull();
    expect(readHabitRemindersShown('u1', '2026-12-03').size).toBe(0);
    expect(readHabitRemindersShown('u2', '2026-12-03').has('8:2026-12-03')).toBe(true);
  });
});

// ---------------------------------------------------------------------------------------------------
// One tab claims a late reminder, under the Web Lock `mpd.habitReminders.<userId>`.
// ---------------------------------------------------------------------------------------------------

/** Exclusive named locks granted in order (the pattern of useReminders.test.tsx). */
function stubWebLocks() {
  const holders = new Map<string, Promise<void>>();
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
    /** Another tab takes the lock and keeps it until the returned function is called. */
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

describe('one tab claims a late habit reminder', () => {
  const U = 'u1';
  const today = '2026-12-03';
  let locks = stubWebLocks();

  beforeEach(() => {
    __resetHabitReminderMemoryForTests();
    localStorage.clear();
    locks = stubWebLocks();
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] });
    vi.setSystemTime(at(8, 30));
  });
  afterEach(() => {
    locks.uninstall();
    vi.useRealTimers();
    localStorage.clear();
  });

  it('the claim under the Web Lock: a key another tab wrote while this one waited is not claimed', async () => {
    locks.install();
    const release = await locks.holdElsewhere(habitReminderStorageKey(U));
    let answer: Habit[] | null | 'pending' = 'pending';
    void claimLateHabitReminders(U, [habit(3), habit(4)], today).then((v) => (answer = v));
    await vi.advanceTimersByTimeAsync(1);
    expect(answer).toBe('pending'); // waiting for the lock
    // The other tab claims habit 3 and writes its key, then lets the lock go.
    localStorage.setItem(habitReminderStorageKey(U), JSON.stringify(['3:2026-12-03']));
    release();
    await vi.advanceTimersByTimeAsync(1);
    expect((answer as unknown as Habit[]).map((h) => h.id)).toEqual([4]);
    expect(JSON.parse(localStorage.getItem(habitReminderStorageKey(U))!)).toEqual(['3:2026-12-03', '4:2026-12-03']);
    // Claimed once: never again, from this tab or another.
    const again = claimLateHabitReminders(U, [habit(3), habit(4)], today);
    await vi.advanceTimersByTimeAsync(1000);
    expect(await again).toEqual([]);
  });

  it('without navigator.locks it claims at once', async () => {
    const claimed = await claimLateHabitReminders(U, [habit(3)], today);
    expect(claimed!.map((h) => h.id)).toEqual([3]);
    expect(JSON.parse(localStorage.getItem(habitReminderStorageKey(U))!)).toEqual(['3:2026-12-03']);
    expect(await claimLateHabitReminders(U, [habit(3)], today)).toEqual([]);
  });

  it('a claim that is no longer wanted under the lock claims and writes nothing; a lock that never comes is given up', async () => {
    expect(await claimLateHabitReminders(U, [habit(3)], today, { stillWanted: () => false })).toEqual([]);
    expect(localStorage.getItem(habitReminderStorageKey(U))).toBeNull();
    locks.install();
    const release = await locks.holdElsewhere(habitReminderStorageKey(U));
    let answer: unknown = 'pending';
    void claimLateHabitReminders(U, [habit(3)], today).then((v) => (answer = v));
    await vi.advanceTimersByTimeAsync(5_000);
    expect(answer).toBeNull();
    expect(localStorage.getItem(habitReminderStorageKey(U))).toBeNull();
    release();
  });
});
