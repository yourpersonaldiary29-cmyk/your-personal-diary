/**
 * Habit reminders as system notifications (WP-8): the plan, the scheduler against a fake plugin,
 * the permission flow and the transport watcher for habit logs.
 */
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { CapacitorException, ExceptionCode } from '@capacitor/core';
import type { LocalNotificationSchema } from '@capacitor/local-notifications';
import { calendarEventReminderMoment } from '@shared/calendar-events';
import type { CalendarEvent, CalendarEventReminder, Habit, HabitWithProgress } from '@shared/types';
import type { ApiTransport } from '@/api/client';
import { resolveView } from '@/utils/calendar-years';
import { changesHabits as coreChangesHabits } from '../core/boot';
import {
  CAL_EVENT_ID_BASE,
  CAL_EVENT_LOCAL_ID_BASE,
  CAL_EVENT_REMINDER_HORIZON_DAYS,
  calEventMonthPath,
  calEventNotificationId,
  calEventReminderReserve,
  changesHabits,
  createReminderScheduler,
  EVENT_REMINDER_CHANNEL_ID,
  ID_STRIDE,
  IOS_CAL_EVENT_RESERVED_REMINDERS,
  isCalEventNotificationId,
  CAL_EVENT_RESERVED_REMINDERS,
  mergeReminderPlans,
  planCalendarEventReminders,
  type CalEventReminderTexts,
  type CalendarEventsAnswer,
  IOS_MAX_SCHEDULED_REMINDERS,
  loggedTodayOf,
  MAX_SCHEDULED_REMINDERS,
  maxScheduledReminders,
  observeHabitChanges,
  observeHabitLogs,
  overdueCalendarEventReminders,
  planReminders,
  REMINDER_CHANNEL_ID,
  REMINDER_HORIZON_DAYS,
  reminderMoment,
  reminderNotificationId,
  toLocalNotification,
  toNotificationPermission,
  type LocalNotificationsLike,
  type ReminderTexts,
} from './notifications';

function habit(id: number, overrides: Partial<Habit> = {}): Habit {
  return {
    id,
    name: `Habit ${id}`,
    description: '',
    target: 1,
    unit: 'x',
    frequency: 'daily',
    reminderTime: '08:30',
    reminderEnabled: true,
    isArchived: false,
    sortOrder: id,
    createdAt: '2026-10-01T00:00:00.000Z',
    ...overrides,
  };
}

function progress(h: Habit, loggedToday: boolean): HabitWithProgress {
  return {
    habit: h,
    today: loggedToday ? { id: 1, habitId: h.id, date: '2026-10-17', value: 1, completed: true, note: '' } : null,
    currentStreak: 0,
    bestStreak: 0,
    weekTotal: 0,
    completedLast30: 0,
    completionRate30: 0,
    targetMet: loggedToday,
  };
}

const texts: ReminderTexts = {
  title: 'Reminder',
  genericBody: 'Time for one of your habits.',
  namedBody: (name) => `Time for: ${name}`,
  channelName: 'Habit reminders',
  channelDescription: 'desc',
};

/** Friday 2026-10-17, 07:00 local time. */
const NOW = new Date(2026, 9, 17, 7, 0, 0, 0);

describe('planReminders', () => {
  it('plans one notification per habit and day over the horizon, from the next occurrence on', () => {
    const plans = planReminders({ habits: [habit(1)], loggedToday: new Set(), now: NOW, showNames: false, texts });
    expect(plans).toHaveLength(REMINDER_HORIZON_DAYS);
    expect(plans[0].at).toEqual(new Date(2026, 9, 17, 8, 30));
    expect(plans[1].at).toEqual(new Date(2026, 9, 18, 8, 30));
    expect(plans[0].id).toBe(reminderNotificationId(1, 0));
    expect(plans[1].id).toBe(1 * ID_STRIDE + 1);
    expect(plans.every((p) => p.body === texts.genericBody && p.title === 'Reminder')).toBe(true);
  });

  it("skips today's reminder when its time has passed and when the habit was logged today", () => {
    const late = new Date(2026, 9, 17, 9, 0);
    const passed = planReminders({ habits: [habit(1)], loggedToday: new Set(), now: late, showNames: false, texts });
    expect(passed[0].at).toEqual(new Date(2026, 9, 18, 8, 30));
    expect(passed).toHaveLength(REMINDER_HORIZON_DAYS - 1);

    const logged = planReminders({ habits: [habit(1)], loggedToday: new Set([1]), now: NOW, showNames: false, texts });
    expect(logged[0].at).toEqual(new Date(2026, 9, 18, 8, 30));
    expect(logged).toHaveLength(REMINDER_HORIZON_DAYS - 1);
  });

  it('ignores archived habits, habits without a reminder and invalid times; weekly habits remind like daily ones', () => {
    const habits = [
      habit(1, { isArchived: true }),
      habit(2, { reminderEnabled: false }),
      habit(3, { reminderTime: null }),
      habit(4, { reminderTime: '25:99' }),
      habit(5, { frequency: 'weekly', reminderTime: '21:15' }),
    ];
    const plans = planReminders({ habits, loggedToday: new Set(), now: NOW, showNames: false, texts });
    expect(new Set(plans.map((p) => p.habitId))).toEqual(new Set([5]));
    expect(plans[0].at).toEqual(new Date(2026, 9, 17, 21, 15));
  });

  it('names the habit only when "show habit names" is on', () => {
    const named = planReminders({ habits: [habit(7, { name: 'Water' })], loggedToday: new Set(), now: NOW, showNames: true, texts });
    expect(named[0].body).toBe('Time for: Water');
  });

  it('keeps the nearest notifications when there are too many', () => {
    const many = Array.from({ length: 30 }, (_, i) => habit(i + 1));
    const plans = planReminders({ habits: many, loggedToday: new Set(), now: NOW, showNames: false, texts });
    expect(plans).toHaveLength(MAX_SCHEDULED_REMINDERS);
    const times = plans.map((p) => p.at.getTime());
    expect([...times].sort((a, b) => a - b)).toEqual(times);
    // 30 habits x 14 days = 420 > 200: the first days are complete, the far ones dropped.
    expect(plans.filter((p) => p.at.getDate() === 17)).toHaveLength(30);
  });

  it('reminderMoment handles local dates and rejects bad times', () => {
    expect(reminderMoment(NOW, 0, '08:30')).toEqual(new Date(2026, 9, 17, 8, 30));
    expect(reminderMoment(new Date(2026, 9, 31, 7, 0), 1, '00:05')).toEqual(new Date(2026, 10, 1, 0, 5));
    expect(reminderMoment(NOW, 0, '8:30')).toBeNull();
  });

  it('toLocalNotification asks for inexact alarms, the reminder channel and the habit in `extra`', () => {
    const [plan] = planReminders({ habits: [habit(3)], loggedToday: new Set(), now: NOW, showNames: false, texts });
    const schema = toLocalNotification(plan);
    expect(schema).toMatchObject({ id: 300, channelId: REMINDER_CHANNEL_ID, isExactNotification: false, extra: { habitId: 3 } });
    expect(schema.schedule?.at).toEqual(plan.at);
    expect(schema.schedule?.allowWhileIdle).toBe(true);
  });

  it('helpers: permission mapping and logged-today set', () => {
    expect(toNotificationPermission('granted')).toBe('granted');
    expect(toNotificationPermission('denied')).toBe('denied');
    expect(toNotificationPermission('prompt')).toBe('prompt');
    expect(toNotificationPermission('prompt-with-rationale')).toBe('prompt');
    expect(loggedTodayOf([progress(habit(1), true), progress(habit(2), false)])).toEqual(new Set([1]));
  });
});

/**
 * A fake @capacitor/local-notifications that keeps the pending list.
 *
 * Default: `cancel` deletes every record. `android: true` follows the Android plugin's own rule instead,
 * as read in @capacitor/local-notifications 8.3.1 (android/src/main/kotlin/com/capacitorjs/plugins/
 * localnotifications): `LocalNotificationManager.cancel` keeps the stored record of a notification that
 * `isCurrentlyTriggered` - for a one-shot, `LocalNotification.isTriggered()`: `schedule.at <= now` by the
 * CLOCK, whether or not it was shown - and only marks it cancelled (`storage.setCancelled`); any other record
 * is deleted. `LocalNotificationsPlugin.getPending` returns every stored record, the cancelled ones too, so
 * such a "ghost" stays in `getPending`. (A perpetual schedule - `every`, `on` or `repeats: true`, even with an
 * `at` - counts as triggered only while it is visible in the shade; the scheduler never plans one, and the fake
 * knows no shade, so the fake deletes it.) `schedule` of an
 * id writes a new record. An upgrade of the plugin must re-check this rule against its source.
 */
function fakePlugin(permission: 'granted' | 'denied' | 'prompt' = 'granted', options: { android?: boolean } = {}) {
  const pending = new Map<number, unknown>();
  /** Android: the ids of the records kept by `cancel` and marked cancelled (still returned by `getPending`). */
  const cancelled = new Set<number>();
  const channels: unknown[] = [];
  let listener: ((action: { actionId: string; notification: { extra?: unknown } }) => void) | null = null;
  /**
   * `LocalNotification.isTriggered()`: a one-shot whose `at` has passed by the clock. A perpetual schedule
   * (`LocalNotificationSchedule.isPerpetual()`: `every`, `on` or `repeats: true`, even next to an `at`) is
   * never "triggered" this way.
   */
  const isTriggered = (record: unknown): boolean => {
    const s = (record as { schedule?: { at?: Date | string; every?: unknown; on?: unknown; repeats?: boolean } } | undefined)?.schedule;
    if (!s || s.every != null || s.on != null || s.repeats === true) return false;
    return s.at !== undefined && new Date(s.at).getTime() <= Date.now();
  };
  const plugin: LocalNotificationsLike & {
    pending: typeof pending;
    cancelled: typeof cancelled;
    channels: typeof channels;
    tap(extra: unknown): void;
    state: string;
  } = {
    pending,
    cancelled,
    channels,
    state: permission,
    tap(extra) {
      listener?.({ actionId: 'tap', notification: { extra } });
    },
    schedule: vi.fn(async ({ notifications }: { notifications: LocalNotificationSchema[] }) => {
      for (const n of notifications) {
        pending.set(n.id, n);
        cancelled.delete(n.id);
      }
      return { notifications: notifications.map((n) => ({ id: n.id })) };
    }),
    cancel: vi.fn(async ({ notifications }: { notifications: { id: number }[] }) => {
      for (const n of notifications) {
        if (options.android && pending.has(n.id) && isTriggered(pending.get(n.id))) cancelled.add(n.id);
        else pending.delete(n.id);
      }
    }),
    getPending: vi.fn(async () => ({ notifications: [...pending.values()] as never })),
    createChannel: vi.fn(async (channel) => {
      channels.push(channel);
    }),
    checkPermissions: vi.fn(async () => ({ display: plugin.state as never })),
    requestPermissions: vi.fn(async () => {
      if (plugin.state === 'prompt') plugin.state = 'granted';
      return { display: plugin.state as never };
    }),
    addListener: vi.fn(async (_name: string, fn: never) => {
      listener = fn;
      return { remove: async () => undefined };
    }) as never,
  };
  return plugin;
}

describe('createReminderScheduler', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  function scheduler(plugin: ReturnType<typeof fakePlugin>, habits: Habit[], logged: number[] = []) {
    const loadHabits = vi.fn(async () => habits);
    const loadProgress = vi.fn(async () => habits.map((h) => progress(h, logged.includes(h.id))));
    const onTap = vi.fn();
    const s = createReminderScheduler({ plugin, loadHabits, loadProgress, texts: () => texts, onTap, resyncDebounceMs: 0, log: () => undefined });
    return { s, loadHabits, loadProgress, onTap };
  }

  it('schedules the plan, creates the channel and replaces everything on the next sync', async () => {
    const plugin = fakePlugin();
    const { s } = scheduler(plugin, [habit(1), habit(2)]);
    const first = await s.sync({ enabled: true, showNames: false });
    expect(first).toEqual({ scheduled: 2 * REMINDER_HORIZON_DAYS, reason: 'scheduled' });
    expect(plugin.pending.size).toBe(2 * REMINDER_HORIZON_DAYS);
    expect(plugin.channels[0]).toMatchObject({ id: REMINDER_CHANNEL_ID, name: 'Habit reminders', importance: 4 });

    // The second sync (habit 2 gone) leaves none of habit 2's notifications behind.
    const { s: again } = scheduler(plugin, [habit(1)]);
    await again.sync({ enabled: true, showNames: false });
    expect([...plugin.pending.keys()].every((id) => Math.floor(id / ID_STRIDE) === 1)).toBe(true);
    expect(plugin.pending.size).toBe(REMINDER_HORIZON_DAYS);
  });

  it('cancels everything when reminders are disabled or the permission is missing', async () => {
    const plugin = fakePlugin();
    const { s } = scheduler(plugin, [habit(1)]);
    await s.sync({ enabled: true, showNames: false });
    expect(plugin.pending.size).toBeGreaterThan(0);

    expect(await s.sync({ enabled: false, showNames: false })).toEqual({ scheduled: 0, reason: 'disabled' });
    expect(plugin.pending.size).toBe(0);

    await s.sync({ enabled: true, showNames: false });
    plugin.state = 'denied';
    expect(await s.sync({ enabled: true, showNames: false })).toEqual({ scheduled: 0, reason: 'no-permission' });
    expect(plugin.pending.size).toBe(0);
  });

  /** A failing loader with the shape of the API client's error (status) and the host's 401 test. */
  function failingScheduler(plugin: ReturnType<typeof fakePlugin>, status: number) {
    return createReminderScheduler({
      plugin,
      loadHabits: async () => {
        throw Object.assign(new Error(String(status)), { status });
      },
      loadProgress: async () => [],
      texts: () => texts,
      isSessionGone: (e) => (e as { status?: number }).status === 401,
      resyncDebounceMs: 0,
      log: () => undefined,
    });
  }

  it('keeps the plan when the session is LOCKED (423): the app comes back locked with "lock when I leave" on', async () => {
    const plugin = fakePlugin();
    const { s } = scheduler(plugin, [habit(1), habit(2)]);
    await s.sync({ enabled: true, showNames: false });
    const before = [...plugin.pending.keys()];
    expect(before.length).toBe(2 * REMINDER_HORIZON_DAYS);
    vi.mocked(plugin.cancel).mockClear();

    const locked = failingScheduler(plugin, 423);
    expect(await locked.sync({ enabled: true, showNames: false })).toEqual({ scheduled: before.length, reason: 'kept' });
    expect([...plugin.pending.keys()]).toEqual(before);
    expect(plugin.cancel).not.toHaveBeenCalled();
    // Resumes while locked (resync) keep it too.
    locked.resync();
    await vi.advanceTimersByTimeAsync(1);
    expect(plugin.pending.size).toBe(before.length);
  });

  it('keeps the plan on any other load failure (the core busy) - and without isSessionGone always', async () => {
    const plugin = fakePlugin();
    const { s } = scheduler(plugin, [habit(1)]);
    await s.sync({ enabled: true, showNames: false });
    expect(await failingScheduler(plugin, 503).sync({ enabled: true, showNames: false })).toMatchObject({ reason: 'kept' });
    expect(plugin.pending.size).toBe(REMINDER_HORIZON_DAYS);

    const noTest = createReminderScheduler({
      plugin,
      loadHabits: async () => {
        throw new Error('401');
      },
      loadProgress: async () => [],
      texts: () => texts,
      log: () => undefined,
    });
    expect(await noTest.sync({ enabled: true, showNames: false })).toMatchObject({ reason: 'kept' });
    expect(plugin.pending.size).toBe(REMINDER_HORIZON_DAYS);
  });

  it('cancels the stale plan only when the session is gone (401)', async () => {
    const plugin = fakePlugin();
    const { s } = scheduler(plugin, [habit(1)]);
    await s.sync({ enabled: true, showNames: false });
    expect(await failingScheduler(plugin, 401).sync({ enabled: true, showNames: false })).toEqual({ scheduled: 0, reason: 'failed' });
    expect(plugin.pending.size).toBe(0);
  });

  it("drops today's notification of a habit logged today on resync, and brings it back when un-logged", async () => {
    const plugin = fakePlugin();
    const habits = [habit(1)];
    const logged: number[] = [];
    const loadProgress = vi.fn(async () => habits.map((h) => progress(h, logged.includes(h.id))));
    const s = createReminderScheduler({ plugin, loadHabits: async () => habits, loadProgress, texts: () => texts, resyncDebounceMs: 0, log: () => undefined });
    await s.sync({ enabled: true, showNames: false });
    expect(plugin.pending.has(reminderNotificationId(1, 0))).toBe(true);

    logged.push(1);
    s.resync();
    await vi.advanceTimersByTimeAsync(1);
    expect(plugin.pending.has(reminderNotificationId(1, 0))).toBe(false);
    expect(plugin.pending.has(reminderNotificationId(1, 1))).toBe(true);

    logged.length = 0;
    s.resync();
    await vi.advanceTimersByTimeAsync(1);
    expect(plugin.pending.has(reminderNotificationId(1, 0))).toBe(true);
  });

  it('resync before the first sync does nothing; bursts are coalesced', async () => {
    const plugin = fakePlugin();
    const { s, loadHabits } = scheduler(plugin, [habit(1)]);
    s.resync();
    await vi.advanceTimersByTimeAsync(10);
    expect(loadHabits).not.toHaveBeenCalled();

    const debounced = createReminderScheduler({ plugin, loadHabits, loadProgress: async () => [], texts: () => texts, resyncDebounceMs: 50, log: () => undefined });
    await debounced.sync({ enabled: true, showNames: false });
    loadHabits.mockClear();
    debounced.resync();
    debounced.resync();
    debounced.resync();
    await vi.advanceTimersByTimeAsync(60);
    expect(loadHabits).toHaveBeenCalledTimes(1);
  });

  it('serialises syncs: the last options win', async () => {
    const plugin = fakePlugin();
    const { s } = scheduler(plugin, [habit(1)]);
    const a = s.sync({ enabled: true, showNames: false });
    const b = s.sync({ enabled: false, showNames: false });
    await Promise.all([a, b]);
    expect(plugin.pending.size).toBe(0);
  });

  it('permission: reports the state and re-plans once granted', async () => {
    const plugin = fakePlugin('prompt');
    const { s } = scheduler(plugin, [habit(1)]);
    expect(await s.permission()).toBe('prompt');
    expect(await s.sync({ enabled: true, showNames: false })).toMatchObject({ reason: 'no-permission' });
    expect(await s.requestPermission()).toBe('granted');
    await vi.advanceTimersByTimeAsync(1);
    expect(plugin.pending.size).toBe(REMINDER_HORIZON_DAYS);
  });

  it('a tapped notification calls onTap with the habit and re-plans', async () => {
    const plugin = fakePlugin();
    const { s, onTap, loadHabits } = scheduler(plugin, [habit(4)]);
    const stop = s.start();
    await s.sync({ enabled: true, showNames: false });
    loadHabits.mockClear();
    plugin.tap({ habitId: 4 });
    expect(onTap).toHaveBeenCalledWith(4);
    await vi.advanceTimersByTimeAsync(1);
    expect(loadHabits).toHaveBeenCalledTimes(1);
    plugin.tap(undefined);
    expect(onTap).toHaveBeenLastCalledWith(null);
    stop();
  });
});

/**
 * iOS (docs/APPLE-PLAN.md WP-A2): the plugin has no notification channels there - `createChannel`
 * is unimplemented and rejects - and the system keeps 64 pending notifications at most.
 */
describe('reminders on iOS (os: "ios")', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  /** The fake plugin with iOS's `createChannel`: `call.unimplemented()` rejects the promise. */
  function iosPlugin(permission: 'granted' | 'denied' | 'prompt' = 'granted') {
    const plugin = fakePlugin(permission);
    vi.mocked(plugin.createChannel).mockImplementation(async () => {
      throw Object.assign(new Error('not implemented'), { code: 'UNIMPLEMENTED' });
    });
    return plugin;
  }

  function iosScheduler(plugin: ReturnType<typeof fakePlugin>, habits: Habit[]) {
    return createReminderScheduler({
      plugin,
      loadHabits: async () => habits,
      loadProgress: async () => habits.map((h) => progress(h, false)),
      texts: () => texts,
      resyncDebounceMs: 0,
      log: () => undefined,
      os: 'ios',
    });
  }

  it('the bound is 60 on iOS and 200 everywhere else', () => {
    expect(IOS_MAX_SCHEDULED_REMINDERS).toBe(60);
    expect(IOS_MAX_SCHEDULED_REMINDERS).toBeLessThan(64);
    expect(maxScheduledReminders('ios')).toBe(IOS_MAX_SCHEDULED_REMINDERS);
    expect(maxScheduledReminders('android')).toBe(MAX_SCHEDULED_REMINDERS);
    expect(maxScheduledReminders()).toBe(MAX_SCHEDULED_REMINDERS);
  });

  it('toLocalNotification leaves the Android-only fields out: id, texts, the moment and the habit only', () => {
    const [plan] = planReminders({ habits: [habit(3)], loggedToday: new Set(), now: NOW, showNames: false, texts });
    expect(toLocalNotification(plan, 'ios')).toEqual({ id: 300, title: 'Reminder', body: texts.genericBody, schedule: { at: plan.at }, extra: { habitId: 3 } });
    // Android (and no `os` at all) is what it was.
    expect(toLocalNotification(plan, 'android')).toEqual(toLocalNotification(plan));
    expect(toLocalNotification(plan)).toMatchObject({ channelId: REMINDER_CHANNEL_ID, isExactNotification: false });
  });

  it('schedules without ever creating a channel - the call that rejects on iOS', async () => {
    const plugin = iosPlugin();
    expect(await iosScheduler(plugin, [habit(1), habit(2)]).sync({ enabled: true, showNames: false })).toEqual({ scheduled: 2 * REMINDER_HORIZON_DAYS, reason: 'scheduled' });
    expect(plugin.createChannel).not.toHaveBeenCalled();
    expect(plugin.pending.size).toBe(2 * REMINDER_HORIZON_DAYS);
    for (const scheduled of plugin.pending.values()) {
      expect(Object.keys(scheduled as object).sort()).toEqual(['body', 'extra', 'id', 'schedule', 'title']);
      expect(Object.keys((scheduled as LocalNotificationSchema).schedule ?? {})).toEqual(['at']);
    }
  });

  it('why the switch exists: the Android sequence against such a plugin schedules nothing', async () => {
    const plugin = iosPlugin();
    const android = createReminderScheduler({
      plugin,
      loadHabits: async () => [habit(1)],
      loadProgress: async () => [],
      texts: () => texts,
      resyncDebounceMs: 0,
      log: () => undefined,
    });
    expect(await android.sync({ enabled: true, showNames: false })).toEqual({ scheduled: 0, reason: 'failed' });
    expect(plugin.pending.size).toBe(0);
  });

  it('never holds more than 60 pending: the nearest days are complete, the far ones dropped', async () => {
    const plugin = iosPlugin();
    const many = Array.from({ length: 30 }, (_, i) => habit(i + 1));
    expect(await iosScheduler(plugin, many).sync({ enabled: true, showNames: false })).toEqual({ scheduled: IOS_MAX_SCHEDULED_REMINDERS, reason: 'scheduled' });
    expect(plugin.pending.size).toBe(IOS_MAX_SCHEDULED_REMINDERS);
    const moments = [...plugin.pending.values()].map((n) => ((n as LocalNotificationSchema).schedule?.at as Date).getTime());
    // 30 habits a day: today's 30 and tomorrow's 30, nothing later.
    expect(moments.filter((t) => new Date(t).getDate() === 17)).toHaveLength(30);
    expect(moments.filter((t) => new Date(t).getDate() === 18)).toHaveLength(30);

    // Four habits fit the whole two-week horizon (4 x 14 = 56 <= 60).
    const few = iosPlugin();
    expect(await iosScheduler(few, many.slice(0, 4)).sync({ enabled: true, showNames: false })).toMatchObject({ scheduled: 4 * REMINDER_HORIZON_DAYS });
  });

  it('the permission flow is the same: nothing is scheduled before the user said yes', async () => {
    const plugin = iosPlugin('prompt');
    const s = iosScheduler(plugin, [habit(1)]);
    expect(await s.sync({ enabled: true, showNames: false })).toMatchObject({ reason: 'no-permission' });
    expect(plugin.schedule).not.toHaveBeenCalled();
    expect(await s.requestPermission()).toBe('granted');
    await vi.advanceTimersByTimeAsync(1);
    expect(plugin.pending.size).toBe(REMINDER_HORIZON_DAYS);
    expect(plugin.createChannel).not.toHaveBeenCalled();
  });
});

describe('observeHabitLogs', () => {
  function transport(status = 200): ApiTransport {
    return async () => new Response(null, { status });
  }

  it('fires for a successful habit log and un-log, not for other calls or failures', async () => {
    const onLogged = vi.fn();
    const wrapped = observeHabitLogs(transport(), onLogged);
    await wrapped('/api/habits/logs', { method: 'PUT' });
    await wrapped('/api/habits/12/logs/2026-10-17', { method: 'DELETE' });
    expect(onLogged).toHaveBeenCalledTimes(2);

    await wrapped('/api/habits', { method: 'POST' });
    await wrapped('/api/habits/12/logs?from=a&to=b', { method: 'GET' });
    await wrapped('/api/entries', { method: 'PUT' });
    expect(onLogged).toHaveBeenCalledTimes(2);

    const failing = observeHabitLogs(transport(423), onLogged);
    await failing('/api/habits/logs', { method: 'PUT' });
    expect(onLogged).toHaveBeenCalledTimes(2);
  });

  it('returns the original response untouched', async () => {
    const wrapped = observeHabitLogs(async () => new Response('{"ok":true}', { status: 201 }), () => undefined);
    const response = await wrapped('/api/habits/logs', { method: 'PUT' });
    expect(response.status).toBe(201);
    expect(await response.json()).toEqual({ ok: true });
  });
});

describe('changesHabits and the offline replay (OFFLINE-DESIGN E13)', () => {
  it('a successful POST /api/sync/op re-plans the reminders; the key fetch, other methods and failures do not', () => {
    expect(changesHabits('POST', '/api/sync/op', 200)).toBe(true);
    expect(changesHabits('post', '/api/sync/op/', 200)).toBe(true);
    expect(changesHabits('POST', '/api/sync/op?x=1', 200)).toBe(true);
    for (const status of [0, 400, 401, 409, 413, 423, 429, 500, 503, 507]) {
      expect(changesHabits('POST', '/api/sync/op', status), String(status)).toBe(false);
    }
    expect(changesHabits('GET', '/api/sync/key', 200)).toBe(false);
    expect(changesHabits('POST', '/api/sync/key', 200)).toBe(false);
    expect(changesHabits('GET', '/api/sync/op', 200)).toBe(false);
    expect(changesHabits('PUT', '/api/sync/op', 200)).toBe(false);
    expect(changesHabits('POST', '/api/sync/opx', 200)).toBe(false);
    expect(changesHabits('POST', '/api/sync', 200)).toBe(false);
    // The rules from before are unchanged.
    expect(changesHabits('POST', '/api/habits', 201)).toBe(true);
    expect(changesHabits('PUT', '/api/settings', 200)).toBe(true);
    expect(changesHabits('POST', '/api/entries', 201)).toBe(false);
  });

  it('observeHabitChanges fires once per acknowledged replay, absolute server URLs included', async () => {
    const onChanged = vi.fn();
    const answers = [200, 503, 200];
    const wrapped = observeHabitChanges(async () => new Response('{}', { status: answers.shift() ?? 200 }), onChanged);
    await wrapped('https://diary.example/api/sync/op', { method: 'POST', body: '{"v":1}' });
    await wrapped('https://diary.example/api/sync/op', { method: 'POST', body: '{"v":1}' });
    expect(onChanged).toHaveBeenCalledTimes(1);
    await wrapped('https://diary.example/api/sync/key', { method: 'GET' });
    expect(onChanged).toHaveBeenCalledTimes(1);
    await wrapped('/api/sync/op', { method: 'POST', body: '{"v":1}' });
    expect(onChanged).toHaveBeenCalledTimes(2);
  });
});

// --- Calendar events (package 4 of the calendar events; docs: PLAN.md section 5) ------------------

const DAY_MS = 86_400_000;

/** A calendar event saved long ago (its moment is later than `updatedAt` unless a test says otherwise). */
function calEvent(id: number, overrides: Partial<CalendarEvent> = {}): CalendarEvent {
  return {
    id,
    date: '2026-10-30',
    name: `Event ${id}`,
    description: 'The secret description',
    startTime: '10:00',
    endTime: '11:00',
    reminder: '1d',
    createdAt: '2026-10-01T00:00:00.000Z',
    updatedAt: '2026-10-01T00:00:00.000Z',
    ...overrides,
  };
}

const pad = (n: number) => String(n).padStart(2, '0');
/** The civil date and the HH:MM of a local moment (whatever the zone of the machine). */
function localParts(d: Date): { date: string; startTime: string } {
  return { date: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`, startTime: `${pad(d.getHours())}:${pad(d.getMinutes())}` };
}
/** An event that starts at the local moment `start`. */
function eventStartingAt(id: number, start: Date, reminder: CalendarEventReminder, overrides: Partial<CalendarEvent> = {}): CalendarEvent {
  return calEvent(id, { ...localParts(start), endTime: null, reminder, ...overrides });
}

const eventTexts: CalEventReminderTexts = {
  title: 'Event reminder',
  genericBody: (date, time) => `An event in your calendar starts on ${date} at ${time}.`,
  namedBody: (name, date, time) => `The event "${name}" starts on ${date} at ${time}.`,
  channelName: 'Event reminders',
  channelDescription: 'Reminders before the events in your calendar.',
};

describe('planCalendarEventReminders', () => {
  const plan = (events: CalendarEvent[], options: { now?: Date; showNames?: boolean; horizonDays?: number } = {}) =>
    planCalendarEventReminders({ events, now: options.now ?? NOW, showNames: options.showNames ?? false, texts: eventTexts, horizonDays: options.horizonDays });

  it('the four choices: a week, 3 days and a day before at the same wall-clock time, an hour before 3,600,000 ms earlier; "none" never', () => {
    const choices: CalendarEventReminder[] = ['1w', '3d', '1d', '1h', 'none'];
    const plans = plan(choices.map((reminder, i) => calEvent(i + 1, { reminder })));
    expect(plans.map((p) => [p.calEventId, p.at])).toEqual([
      [1, new Date(2026, 9, 23, 10, 0)],
      [2, new Date(2026, 9, 27, 10, 0)],
      [3, new Date(2026, 9, 29, 10, 0)],
      [4, new Date(new Date(2026, 9, 30, 10, 0).getTime() - 3_600_000)],
    ]);
    for (const p of plans) {
      expect(p.kind).toBe('calEvent');
      expect(p.id).toBe(CAL_EVENT_ID_BASE + p.calEventId);
      expect(p.date).toBe('2026-10-30');
      // The plan's moment is the shared rule's moment.
      expect(p.at).toEqual(calendarEventReminderMoment(calEvent(p.calEventId, { reminder: choices[p.calEventId - 1] })));
      // Never at or after the start.
      expect(p.at.getTime()).toBeLessThan(new Date(2026, 9, 30, 10, 0).getTime());
    }
  });

  it('a moment that has passed is not planned (a week before an event in 3 days, an hour before an event that starts now)', () => {
    expect(plan([calEvent(1, { date: '2026-10-20', reminder: '1w' })])).toEqual([]);
    expect(plan([calEvent(2, { date: '2026-10-17', startTime: '07:30', reminder: '1h' })])).toEqual([]);
    // The moment exactly now: not in the future any more.
    expect(plan([calEvent(3, { date: '2026-10-17', startTime: '08:00', reminder: '1h' })])).toEqual([]);
    expect(plan([calEvent(4, { date: '2026-10-17', startTime: '08:01', reminder: '1h' })])).toHaveLength(1);
  });

  it('only a moment LATER than the last save (updatedAt) is planned - the form said "already passed" otherwise', () => {
    const moment = new Date(2026, 9, 29, 10, 0);
    expect(plan([calEvent(1, { updatedAt: moment.toISOString() })])).toEqual([]);
    expect(plan([calEvent(1, { updatedAt: new Date(moment.getTime() + 60_000).toISOString() })])).toEqual([]);
    expect(plan([calEvent(1, { updatedAt: new Date(moment.getTime() - 1).toISOString() })])).toHaveLength(1);
    // An updatedAt that cannot be read is not "earlier": nothing is planned rather than a wrong reminder.
    expect(plan([calEvent(1, { updatedAt: 'not a date' })])).toEqual([]);
  });

  it(`plans only moments within ${CAL_EVENT_REMINDER_HORIZON_DAYS} days (the edge included)`, () => {
    expect(CAL_EVENT_REMINDER_HORIZON_DAYS).toBe(28);
    const edge = new Date(NOW.getTime() + CAL_EVENT_REMINDER_HORIZON_DAYS * DAY_MS);
    const atEdge = eventStartingAt(1, new Date(edge.getTime() + 3_600_000), '1h');
    const beyond = eventStartingAt(2, new Date(edge.getTime() + 3_600_000 + 60_000), '1h');
    expect(plan([atEdge, beyond]).map((p) => p.calEventId)).toEqual([1]);
    // A shorter horizon when asked.
    expect(plan([atEdge], { horizonDays: 7 })).toEqual([]);
  });

  it('skips an invalid date or time instead of failing', () => {
    expect(plan([calEvent(1, { date: '2026-02-30' }), calEvent(2, { startTime: '25:00' }), calEvent(3)]).map((p) => p.calEventId)).toEqual([3]);
  });

  it('a local negative id (written on this device, not uploaded yet) gets its own range', () => {
    const [p] = plan([calEvent(-3)]);
    expect(p.id).toBe(CAL_EVENT_LOCAL_ID_BASE + 3);
    expect(p.calEventId).toBe(-3);
  });

  it('the text: the event title and a generic body with the date and the time; the name only with "show names"; the description never', () => {
    const [generic] = plan([calEvent(1, { name: 'Dentist' })]);
    expect(generic.title).toBe('Event reminder');
    expect(generic.body).toBe('An event in your calendar starts on 2026-10-30 at 10:00.');
    expect(generic.body).not.toContain('Dentist');
    const [named] = plan([calEvent(1, { name: 'Dentist' })], { showNames: true });
    expect(named.body).toBe('The event "Dentist" starts on 2026-10-30 at 10:00.');
    for (const os of ['android', 'ios'] as const) {
      for (const p of [generic, named]) {
        const shown = JSON.stringify(toLocalNotification(p, os));
        expect(shown).not.toContain('secret description');
        expect(toLocalNotification(p, os).extra).toEqual({ calEventId: 1, date: '2026-10-30', at: p.at.getTime() });
      }
    }
  });
});

describe('notification ids of calendar events', () => {
  it('a server id starts at 1,000,000,000, a local negative id at 1,100,000,000; both stay below 2^31', () => {
    expect(CAL_EVENT_ID_BASE).toBe(1_000_000_000);
    expect(CAL_EVENT_LOCAL_ID_BASE).toBe(1_100_000_000);
    expect(calEventNotificationId(1)).toBe(1_000_000_001);
    expect(calEventNotificationId(-1)).toBe(1_100_000_001);
    expect(calEventNotificationId(99_999_999)).toBe(1_099_999_999);
    expect(calEventNotificationId(-(2 ** 31 - 1 - CAL_EVENT_LOCAL_ID_BASE))).toBe(2 ** 31 - 1);
    // Out of every range (or not an id): no notification rather than a collision or an overflow.
    for (const id of [0, 100_000_000, -(2 ** 31 - CAL_EVENT_LOCAL_ID_BASE), 1.5, Number.NaN]) expect(calEventNotificationId(id), String(id)).toBeNull();
  });

  it('cannot overlap a habit id for any realistic habit (fewer than 10,000,000 habits) or the other kind of event id', () => {
    const highestHabit = reminderNotificationId(9_999_999, ID_STRIDE - 1);
    expect(highestHabit).toBeLessThan(CAL_EVENT_ID_BASE);
    expect(isCalEventNotificationId(highestHabit)).toBe(false);
    expect(isCalEventNotificationId(reminderNotificationId(1, 0))).toBe(false);
    expect(calEventNotificationId(99_999_999)!).toBeLessThan(calEventNotificationId(-1)!);
    expect(isCalEventNotificationId(calEventNotificationId(1)!)).toBe(true);
    expect(isCalEventNotificationId(calEventNotificationId(-1)!)).toBe(true);
  });
});

describe('mergeReminderPlans: the phone limit shared by habits and events', () => {
  /** 10 daily habits at 08:30: 14 days x 10 = 140 plans from NOW (07:00). */
  const tenHabits = Array.from({ length: 10 }, (_, i) => habit(i + 1));
  /** `count` events, each an hour before 12:00 on one of the next 27 days. */
  function events(count: number): CalendarEvent[] {
    return Array.from({ length: count }, (_, i) => eventStartingAt(i + 1, new Date(2026, 9, 18 + (i % 27), 12, 0), '1h'));
  }
  function merged(eventCount: number, os: 'android' | 'ios') {
    const cap = maxScheduledReminders(os);
    const habitPlans = planReminders({ habits: tenHabits, loggedToday: new Set(), now: NOW, showNames: false, texts, maxScheduled: cap });
    const eventPlans = planCalendarEventReminders({ events: events(eventCount), now: NOW, showNames: false, texts: eventTexts });
    const result = mergeReminderPlans(habitPlans, eventPlans, cap, calEventReminderReserve(os));
    return {
      result,
      habits: result.filter((p) => p.kind === 'habit').length,
      events: result.filter((p) => p.kind === 'calEvent').length,
      habitPlans,
    };
  }

  it('the reserve: 50 of 200 on Android, 20 of 60 on the iPhone', () => {
    expect(CAL_EVENT_RESERVED_REMINDERS).toBe(50);
    expect(IOS_CAL_EVENT_RESERVED_REMINDERS).toBe(20);
    expect(calEventReminderReserve('android')).toBe(50);
    expect(calEventReminderReserve()).toBe(50);
    expect(calEventReminderReserve('ios')).toBe(20);
  });

  it('10 daily habits with 0, 5, 30 and 100 events on Android (cap 200, reserve 50)', () => {
    const counts = [0, 5, 30, 100].map((n) => {
      const m = merged(n, 'android');
      return [n, m.habits, m.events];
    });
    expect(counts).toEqual([
      [0, 140, 0],
      [5, 140, 5],
      [30, 140, 30],
      // 50 reserved, all 140 habits, the 10 slots left go to the next events.
      [100, 140, 60],
    ]);
  });

  it('10 daily habits with 0, 5, 30 and 100 events on the iPhone (cap 60, reserve 20)', () => {
    const counts = [0, 5, 30, 100].map((n) => {
      const m = merged(n, 'ios');
      return [n, m.habits, m.events];
    });
    expect(counts).toEqual([
      [0, 60, 0],
      // The unused reserve goes back to the habits.
      [5, 55, 5],
      [30, 40, 20],
      [100, 40, 20],
    ]);
  });

  it('without events the plan is exactly the habit plan of before; the habits pushed out are always the farthest', () => {
    for (const os of ['android', 'ios'] as const) {
      const none = merged(0, os);
      expect(none.result).toEqual(none.habitPlans);
      const some = merged(30, os);
      const keptHabits = some.result.filter((p) => p.kind === 'habit');
      expect(keptHabits).toEqual(none.habitPlans.slice(0, keptHabits.length));
      const times = some.result.map((p) => p.at.getTime());
      expect([...times].sort((a, b) => a - b)).toEqual(times);
      expect(some.result.length).toBeLessThanOrEqual(maxScheduledReminders(os));
    }
  });

  it('the nearest events are the ones that get the reserve', () => {
    const m = merged(100, 'ios');
    const eventTimes = m.result.filter((p) => p.kind === 'calEvent').map((p) => p.at.getTime());
    const allEventTimes = planCalendarEventReminders({ events: events(100), now: NOW, showNames: false, texts: eventTexts })
      .map((p) => p.at.getTime())
      .sort((a, b) => a - b);
    expect(eventTimes).toEqual(allEventTimes.slice(0, 20));
  });
});

describe('the scheduler with calendar events', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  type Load = () => Promise<CalendarEventsAnswer>;
  function eventScheduler(plugin: ReturnType<typeof fakePlugin>, habits: Habit[], loadCalendarEvents: Load, os?: 'ios' | 'android') {
    const onTap = vi.fn();
    const onCalEventTap = vi.fn();
    const s = createReminderScheduler({
      plugin,
      loadHabits: async () => habits,
      loadProgress: async () => [],
      loadCalendarEvents,
      isSessionGone: (e) => (e as { status?: number }).status === 401,
      texts: () => texts,
      calEventTexts: () => eventTexts,
      onTap,
      onCalEventTap,
      resyncDebounceMs: 0,
      log: () => undefined,
      os,
    });
    return { s, onTap, onCalEventTap };
  }
  const eventIds = (plugin: ReturnType<typeof fakePlugin>) => [...plugin.pending.keys()].filter(isCalEventNotificationId).sort((a, b) => a - b);
  const habitIds = (plugin: ReturnType<typeof fakePlugin>) => [...plugin.pending.keys()].filter((id) => !isCalEventNotificationId(id));
  const fail = (status: number) => () => Promise.reject(Object.assign(new Error(String(status)), { status }));

  it('Android: an event reminder on the second channel "event-reminders", created next to the first (which stays as it was)', async () => {
    const plugin = fakePlugin();
    const { s } = eventScheduler(plugin, [habit(1)], async () => [calEvent(5)]);
    expect(await s.sync({ enabled: true, showNames: false })).toEqual({ scheduled: REMINDER_HORIZON_DAYS + 1, reason: 'scheduled' });
    expect(plugin.channels).toEqual([
      { id: REMINDER_CHANNEL_ID, name: 'Habit reminders', description: 'desc', importance: 4, visibility: 1, vibration: true },
      { id: EVENT_REMINDER_CHANNEL_ID, name: 'Event reminders', description: 'Reminders before the events in your calendar.', importance: 4, visibility: 1, vibration: true },
    ]);
    expect(plugin.pending.get(CAL_EVENT_ID_BASE + 5)).toEqual({
      id: CAL_EVENT_ID_BASE + 5,
      title: 'Event reminder',
      body: 'An event in your calendar starts on 2026-10-30 at 10:00.',
      schedule: { at: new Date(2026, 9, 29, 10, 0), allowWhileIdle: true },
      channelId: EVENT_REMINDER_CHANNEL_ID,
      smallIcon: 'ic_launcher_monochrome',
      extra: { calEventId: 5, date: '2026-10-30', at: new Date(2026, 9, 29, 10, 0).getTime() },
      isExactNotification: false,
    });
    // The habit notifications are exactly what they were.
    expect(plugin.pending.get(reminderNotificationId(1, 0))).toEqual(
      toLocalNotification(planReminders({ habits: [habit(1)], loggedToday: new Set(), now: NOW, showNames: false, texts })[0]),
    );
  });

  it('the second channel is created even without events; when it cannot be created the habits are planned and the events use the first channel', async () => {
    const plugin = fakePlugin();
    await eventScheduler(plugin, [habit(1)], async () => []).s.sync({ enabled: true, showNames: false });
    expect(plugin.channels.map((c) => (c as { id: string }).id)).toEqual([REMINDER_CHANNEL_ID, EVENT_REMINDER_CHANNEL_ID]);

    const refusing = fakePlugin();
    vi.mocked(refusing.createChannel).mockImplementation(async (channel) => {
      if (channel.id === EVENT_REMINDER_CHANNEL_ID) throw new Error('refused');
      refusing.channels.push(channel);
    });
    expect(await eventScheduler(refusing, [habit(1)], async () => [calEvent(5)]).s.sync({ enabled: true, showNames: false })).toEqual({
      reason: 'scheduled',
      scheduled: REMINDER_HORIZON_DAYS + 1,
    });
    expect((refusing.pending.get(CAL_EVENT_ID_BASE + 5) as LocalNotificationSchema).channelId).toBe(REMINDER_CHANNEL_ID);
  });

  it('Android 7.0 / 7.1: the plugin\'s "not available" answer to createChannel does not fail the sync - habits and events are scheduled exactly as on a phone with channels', async () => {
    // NotificationChannelManager.kt answers `call.unavailable()` below Android 8; the bridge
    // (native-bridge.js) rejects with a Capacitor.Exception carrying the native error's message and code.
    const normal = fakePlugin();
    const normalResult = await eventScheduler(normal, [habit(1)], async () => [calEvent(5)]).s.sync({ enabled: true, showNames: false });
    const android7 = fakePlugin();
    vi.mocked(android7.createChannel).mockImplementation(async () => {
      throw new CapacitorException('not available', ExceptionCode.Unavailable);
    });
    expect(await eventScheduler(android7, [habit(1)], async () => [calEvent(5)]).s.sync({ enabled: true, showNames: false })).toEqual(normalResult);
    expect(normalResult).toEqual({ scheduled: REMINDER_HORIZON_DAYS + 1, reason: 'scheduled' });
    expect(android7.createChannel).toHaveBeenCalledTimes(2);
    expect([...android7.pending.entries()]).toEqual([...normal.pending.entries()]);
  });

  it('any other failure of the habits\' channel fails the sync as before: nothing cancelled, nothing scheduled', async () => {
    for (const error of [new Error('boom'), new CapacitorException('not implemented', ExceptionCode.Unimplemented), Object.assign(new Error('not available'), { code: 'OTHER' })]) {
      const plugin = fakePlugin();
      const { s } = eventScheduler(plugin, [habit(1)], async () => [calEvent(5)]);
      await s.sync({ enabled: true, showNames: false });
      const before = new Map(plugin.pending);
      vi.mocked(plugin.cancel).mockClear();
      vi.mocked(plugin.schedule).mockClear();
      vi.mocked(plugin.createChannel).mockImplementation(async () => {
        throw error;
      });
      expect(await s.sync({ enabled: true, showNames: false }), error.message).toEqual({ scheduled: 0, reason: 'failed' });
      expect(plugin.cancel).not.toHaveBeenCalled();
      expect(plugin.schedule).not.toHaveBeenCalled();
      expect(plugin.pending).toEqual(before);
    }
  });

  it('iPhone: no channel at all, no Android fields; the event in `extra` by id, date and planned moment only', async () => {
    const plugin = fakePlugin();
    vi.mocked(plugin.createChannel).mockImplementation(async () => {
      throw new Error('not implemented');
    });
    const { s } = eventScheduler(plugin, [habit(1)], async () => [calEvent(5, { name: 'Dentist' })], 'ios');
    expect(await s.sync({ enabled: true, showNames: true })).toEqual({ reason: 'scheduled', scheduled: REMINDER_HORIZON_DAYS + 1 });
    expect(plugin.createChannel).not.toHaveBeenCalled();
    expect(plugin.pending.get(CAL_EVENT_ID_BASE + 5)).toEqual({
      id: CAL_EVENT_ID_BASE + 5,
      title: 'Event reminder',
      body: 'The event "Dentist" starts on 2026-10-30 at 10:00.',
      schedule: { at: new Date(2026, 9, 29, 10, 0) },
      extra: { calEventId: 5, date: '2026-10-30', at: new Date(2026, 9, 29, 10, 0).getTime() },
    });
  });

  it('never more than the phone limit: 10 daily habits and 100 events give 200 on Android (60 events) and 60 on the iPhone (20 events)', async () => {
    const tenHabits = Array.from({ length: 10 }, (_, i) => habit(i + 1));
    const hundred = Array.from({ length: 100 }, (_, i) => eventStartingAt(i + 1, new Date(2026, 9, 18 + (i % 27), 12, 0), '1h'));
    const android = fakePlugin();
    expect(await eventScheduler(android, tenHabits, async () => hundred).s.sync({ enabled: true, showNames: false })).toEqual({ scheduled: 200, reason: 'scheduled' });
    expect(eventIds(android)).toHaveLength(60);
    const ios = fakePlugin();
    expect(await eventScheduler(ios, tenHabits, async () => hundred, 'ios').s.sync({ enabled: true, showNames: false })).toEqual({ scheduled: 60, reason: 'scheduled' });
    expect(eventIds(ios)).toHaveLength(20);
    expect(habitIds(ios)).toHaveLength(40);
  });

  it('an edit, a delete and an id that moved (-1 -> 7, the upload) re-plan without a stale notification left beside the new one', async () => {
    const plugin = fakePlugin();
    let current: CalendarEvent[] = [calEvent(-1)];
    const { s } = eventScheduler(plugin, [habit(1)], async () => current);
    await s.sync({ enabled: true, showNames: false });
    expect(eventIds(plugin)).toEqual([CAL_EVENT_LOCAL_ID_BASE + 1]);

    current = [calEvent(7)];
    s.resync();
    await vi.advanceTimersByTimeAsync(1);
    expect(eventIds(plugin)).toEqual([CAL_EVENT_ID_BASE + 7]);

    current = [calEvent(7, { startTime: '15:00', reminder: '1h', updatedAt: NOW.toISOString() })];
    s.resync();
    await vi.advanceTimersByTimeAsync(1);
    expect((plugin.pending.get(CAL_EVENT_ID_BASE + 7) as LocalNotificationSchema).schedule?.at).toEqual(new Date(2026, 9, 30, 14, 0));

    current = [calEvent(7, { reminder: 'none' })];
    s.resync();
    await vi.advanceTimersByTimeAsync(1);
    expect(eventIds(plugin)).toEqual([]);

    current = [calEvent(7)];
    s.resync();
    await vi.advanceTimersByTimeAsync(1);
    expect(eventIds(plugin)).toEqual([CAL_EVENT_ID_BASE + 7]);
    current = [];
    s.resync();
    await vi.advanceTimersByTimeAsync(1);
    expect(eventIds(plugin)).toEqual([]);
    expect(habitIds(plugin)).toHaveLength(REMINDER_HORIZON_DAYS);
  });

  it('"not known yet" is not "no": the server info not arrived (null) or a failed read (423, 500) KEEPS the planned events and re-plans the habits', async () => {
    const plugin = fakePlugin();
    let load: Load = async () => [calEvent(5), calEvent(6, { reminder: '1w' })];
    const { s } = eventScheduler(plugin, [habit(1), habit(2)], () => load());
    await s.sync({ enabled: true, showNames: false });
    const planned = eventIds(plugin);
    expect(planned).toEqual([CAL_EVENT_ID_BASE + 5, CAL_EVENT_ID_BASE + 6]);
    const before = plugin.pending.get(CAL_EVENT_ID_BASE + 5);

    for (const next of [async () => null, fail(423), fail(500), fail(404)] as Load[]) {
      load = next;
      expect(await s.sync({ enabled: true, showNames: false })).toEqual({ scheduled: 2 * REMINDER_HORIZON_DAYS + 2, reason: 'scheduled' });
      expect(eventIds(plugin)).toEqual(planned);
      expect(plugin.pending.get(CAL_EVENT_ID_BASE + 5)).toBe(before);
      expect(habitIds(plugin)).toHaveLength(2 * REMINDER_HORIZON_DAYS);
    }
    // The habits really were planned again in that state (habit 2 gone).
    const { s: fewer } = eventScheduler(plugin, [habit(1)], async () => null);
    await fewer.sync({ enabled: true, showNames: false });
    expect(habitIds(plugin)).toHaveLength(REMINDER_HORIZON_DAYS);
    expect(eventIds(plugin)).toEqual(planned);

    // A successful read (also an empty one: a server known to lack the capability) takes them away.
    load = async () => [];
    await s.sync({ enabled: true, showNames: false });
    expect(eventIds(plugin)).toEqual([]);
  });

  it('an answer that holds only the events written on this device (offline, no recent cached answer) keeps the server events\' reminders and plans the device\'s own', async () => {
    const plugin = fakePlugin();
    let load: Load = async () => [calEvent(5), calEvent(6, { reminder: '1w' }), calEvent(-1)];
    const { s } = eventScheduler(plugin, [habit(1)], () => load());
    await s.sync({ enabled: true, showNames: false });
    expect(eventIds(plugin)).toEqual([CAL_EVENT_ID_BASE + 5, CAL_EVENT_ID_BASE + 6, CAL_EVENT_LOCAL_ID_BASE + 1]);
    const before = plugin.pending.get(CAL_EVENT_ID_BASE + 6);

    // Without a connection for more than a week: the server's events are not known, the device's own are.
    // Event 5 was edited on this device (to "none"), -1 was deleted (gone from the list), -2 is new.
    load = async () => ({ deviceOnly: true, events: [calEvent(5, { reminder: 'none' }), calEvent(-2, { reminder: '1h' })] });
    expect(await s.sync({ enabled: true, showNames: false })).toEqual({ scheduled: REMINDER_HORIZON_DAYS + 2, reason: 'scheduled' });
    expect(eventIds(plugin)).toEqual([CAL_EVENT_ID_BASE + 6, CAL_EVENT_LOCAL_ID_BASE + 2]);
    expect(plugin.pending.get(CAL_EVENT_ID_BASE + 6)).toBe(before);
    expect(habitIds(plugin)).toHaveLength(REMINDER_HORIZON_DAYS);

    // A whole answer again replaces them.
    load = async () => [calEvent(-2, { reminder: '1h' })];
    await s.sync({ enabled: true, showNames: false });
    expect(eventIds(plugin)).toEqual([CAL_EVENT_LOCAL_ID_BASE + 2]);
  });

  it('device-only: a server event this device deleted or moved out of the window (a waiting change here, not listed) loses its reminder; the others stay', async () => {
    const plugin = fakePlugin();
    let load: Load = async () => [calEvent(5), calEvent(6, { reminder: '1w' })];
    const { s } = eventScheduler(plugin, [habit(1), habit(2)], () => load());
    await s.sync({ enabled: true, showNames: false });
    expect(eventIds(plugin)).toEqual([CAL_EVENT_ID_BASE + 5, CAL_EVENT_ID_BASE + 6]);
    const six = plugin.pending.get(CAL_EVENT_ID_BASE + 6);
    vi.mocked(plugin.cancel).mockClear();
    vi.mocked(plugin.schedule).mockClear();

    // Offline from the second day on: the cached answer no longer lists anything of the server, so the
    // answer is device-only (empty). Event 5 was deleted here (its delete waits in this device's outbox);
    // event 6 has no waiting change here.
    const asked: number[] = [];
    const changedHere = (calEventId: number) => {
      asked.push(calEventId);
      return calEventId === 5;
    };
    load = async () => ({ deviceOnly: true, events: [], changedHere });
    expect(await s.sync({ enabled: true, showNames: false })).toEqual({ scheduled: 2 * REMINDER_HORIZON_DAYS + 1, reason: 'scheduled' });
    expect(eventIds(plugin)).toEqual([CAL_EVENT_ID_BASE + 6]);
    expect(plugin.pending.get(CAL_EVENT_ID_BASE + 6)).toBe(six);
    expect(vi.mocked(plugin.cancel).mock.calls.flatMap(([arg]) => arg.notifications.map((n) => n.id))).toContain(CAL_EVENT_ID_BASE + 5);
    // The scheduler asks with the EVENT's id (never the notification's).
    expect(asked.sort((a, b) => a - b)).toEqual([5, 6]);
    // The habits are planned as before.
    expect(habitIds(plugin)).toHaveLength(2 * REMINDER_HORIZON_DAYS);
  });

  it('the kept events count against the limit: the habits get the rest', async () => {
    const plugin = fakePlugin();
    const thirty = Array.from({ length: 30 }, (_, i) => eventStartingAt(i + 1, new Date(2026, 9, 18 + (i % 27), 12, 0), '1h'));
    const tenHabits = Array.from({ length: 10 }, (_, i) => habit(i + 1));
    let load: Load = async () => thirty;
    const { s } = eventScheduler(plugin, tenHabits, () => load(), 'ios');
    await s.sync({ enabled: true, showNames: false });
    expect(eventIds(plugin)).toHaveLength(20);
    load = async () => null;
    expect(await s.sync({ enabled: true, showNames: false })).toEqual({ scheduled: 60, reason: 'scheduled' });
    expect(eventIds(plugin)).toHaveLength(20);
    expect(habitIds(plugin)).toHaveLength(40);
  });

  it('an event read that fails never breaks the habit plan - even when it throws at once', async () => {
    const plugin = fakePlugin();
    const { s } = eventScheduler(plugin, [habit(1)], () => {
      throw new Error('synchronous failure');
    });
    expect(await s.sync({ enabled: true, showNames: false })).toEqual({ scheduled: REMINDER_HORIZON_DAYS, reason: 'scheduled' });
  });

  it('a LOCKED session (423 on the habits) keeps everything, events included; a lost session (401) on the events read cancels everything', async () => {
    const plugin = fakePlugin();
    const { s } = eventScheduler(plugin, [habit(1)], async () => [calEvent(5)]);
    await s.sync({ enabled: true, showNames: false });
    const all = [...plugin.pending.keys()];
    const locked = createReminderScheduler({
      plugin,
      loadHabits: fail(423),
      loadProgress: async () => [],
      loadCalendarEvents: fail(423),
      isSessionGone: (e) => (e as { status?: number }).status === 401,
      texts: () => texts,
      calEventTexts: () => eventTexts,
      log: () => undefined,
    });
    expect(await locked.sync({ enabled: true, showNames: false })).toEqual({ scheduled: all.length, reason: 'kept' });
    expect([...plugin.pending.keys()]).toEqual(all);

    expect(await eventScheduler(plugin, [habit(1)], fail(401)).s.sync({ enabled: true, showNames: false })).toEqual({ scheduled: 0, reason: 'failed' });
    expect(plugin.pending.size).toBe(0);
  });

  it('reminders switched off (or signed out) and a missing permission cancel the event notifications too', async () => {
    const plugin = fakePlugin();
    const { s } = eventScheduler(plugin, [], async () => [calEvent(5)]);
    await s.sync({ enabled: true, showNames: false });
    expect(eventIds(plugin)).toHaveLength(1);
    expect(await s.sync({ enabled: false, showNames: false })).toEqual({ scheduled: 0, reason: 'disabled' });
    expect(plugin.pending.size).toBe(0);
    await s.sync({ enabled: true, showNames: false });
    plugin.state = 'denied';
    expect(await s.sync({ enabled: true, showNames: false })).toEqual({ scheduled: 0, reason: 'no-permission' });
    expect(plugin.pending.size).toBe(0);
  });

  it('a tap on an event notification calls onCalEventTap with the id and the date; a habit tap is what it was', async () => {
    const plugin = fakePlugin();
    const { s, onTap, onCalEventTap } = eventScheduler(plugin, [habit(4)], async () => []);
    const stop = s.start();
    await s.sync({ enabled: true, showNames: false });
    plugin.tap({ calEventId: 5, date: '2026-10-30' });
    expect(onCalEventTap).toHaveBeenCalledWith({ calEventId: 5, date: '2026-10-30' });
    expect(onTap).not.toHaveBeenCalled();
    plugin.tap({ calEventId: -2, date: '2026-12-31' });
    expect(onCalEventTap).toHaveBeenLastCalledWith({ calEventId: -2, date: '2026-12-31' });
    plugin.tap({ habitId: 4 });
    expect(onTap).toHaveBeenCalledWith(4);
    // An event payload that is not whole is a plain tap (the habits' fallback).
    plugin.tap({ calEventId: 5 });
    expect(onTap).toHaveBeenLastCalledWith(null);
    expect(onCalEventTap).toHaveBeenCalledTimes(2);
    stop();
  });

  it('without the events loader nothing about events happens except the second channel', async () => {
    const plugin = fakePlugin();
    const s = createReminderScheduler({ plugin, loadHabits: async () => [habit(1)], loadProgress: async () => [], texts: () => texts, resyncDebounceMs: 0, log: () => undefined });
    expect(await s.sync({ enabled: true, showNames: false })).toEqual({ scheduled: REMINDER_HORIZON_DAYS, reason: 'scheduled' });
    // Without event texts there is no second channel either: the habit channel alone, as before.
    expect(plugin.channels.map((c) => (c as { id: string }).id)).toEqual([REMINDER_CHANNEL_ID]);
  });
});

describe('calEventMonthPath: the month of the event in the calendar the person reads', () => {
  it('Gregorian: exactly the address of before (?year&month of the civil date)', () => {
    expect(calEventMonthPath('2026-10-05')).toBe('/calendar?year=2026&month=10');
    expect(calEventMonthPath('2026-12-24', '/calendar', 'gregorian')).toBe('/calendar?year=2026&month=12');
    expect(calEventMonthPath('2027-01-03', '/cal')).toBe('/cal?year=2027&month=1');
  });

  it('Hebrew: the Hebrew month that CONTAINS the date, written as the page writes it - also when it spans two Gregorian months', () => {
    // Tishri 5787 runs from 12 September to 11 October 2026.
    expect(calEventMonthPath('2026-09-12', '/calendar', 'hebrew')).toBe('/calendar?system=hebrew&year=5787&month=1');
    expect(calEventMonthPath('2026-10-05', '/calendar', 'hebrew')).toBe('/calendar?system=hebrew&year=5787&month=1');
    // The page reads that address back (resolveView, as CalendarPage does) as the month containing the date.
    for (const [system, date] of [['hebrew', '2026-10-05'], ['hijri', '2026-03-10']] as const) {
      const params = new URLSearchParams(calEventMonthPath(date, '/calendar', system).split('?')[1]);
      expect(params.get('system')).toBe(system);
      const view = resolveView(system, params.get('year'), params.get('month'), '2026-01-01', 'en');
      expect(view.firstDay <= date && date <= view.lastDay, `${system} ${view.firstDay}..${view.lastDay}`).toBe(true);
    }
  });

  it('Hijri: the Hijri month that contains the date', () => {
    expect(calEventMonthPath('2026-02-18', '/calendar', 'hijri')).toBe('/calendar?system=hijri&year=1447&month=9');
    expect(calEventMonthPath('2026-03-10', '/calendar', 'hijri')).toBe('/calendar?system=hijri&year=1447&month=9');
  });

  it('a date the calendars cannot read gives the Gregorian address of before', () => {
    expect(calEventMonthPath('2026-13-40', '/calendar', 'hebrew')).toBe('/calendar?year=2026&month=13');
  });

  it('a Hebrew or Hijri month the page cannot show (it begins before 1970) gives the Gregorian address of before', () => {
    // 1 January 1970 lies in Tevet 5730 and in Shawwal 1389; both months begin in December 1969.
    expect(calEventMonthPath('1970-01-01', '/calendar', 'hebrew')).toBe('/calendar?year=1970&month=1');
    expect(calEventMonthPath('1970-01-01', '/calendar', 'hijri')).toBe('/calendar?year=1970&month=1');
  });
});

describe('overdueCalendarEventReminders: the reminders whose moment has passed while the event has not started', () => {
  /** Friday 2026-10-17 15:00: "an hour before" is 14:00. */
  const fifteen = (overrides: Partial<CalendarEvent> = {}) => calEvent(5, { date: '2026-10-17', startTime: '15:00', reminder: '1h', ...overrides });
  const at = (h: number, m = 0) => new Date(2026, 9, 17, h, m);
  const overdue = (events: CalendarEvent[], now: Date, showNames = false) => overdueCalendarEventReminders({ events, now, showNames, texts: eventTexts });

  it('the plan the scheduler would have made, for updatedAt < moment <= now < start (the moment itself included)', () => {
    for (const now of [at(14), at(14, 1), at(14, 59)]) {
      expect(overdue([fifteen()], now), String(now)).toEqual([
        { kind: 'calEvent', id: CAL_EVENT_ID_BASE + 5, calEventId: 5, date: '2026-10-17', at: at(14), title: 'Event reminder', body: 'An event in your calendar starts on 2026-10-17 at 15:00.' },
      ]);
    }
    // Exactly the plan planCalendarEventReminders made before the moment.
    expect(overdue([fifteen()], at(14, 1))).toEqual(planCalendarEventReminders({ events: [fifteen()], now: at(13), showNames: false, texts: eventTexts }));
    expect(overdue([fifteen({ name: 'Dentist' })], at(14, 1), true)[0].body).toBe('The event "Dentist" starts on 2026-10-17 at 15:00.');
    expect(overdue([calEvent(-2, { date: '2026-10-17', startTime: '15:00', reminder: '1h' })], at(14, 1))[0].id).toBe(CAL_EVENT_LOCAL_ID_BASE + 2);
  });

  it('nothing before the moment, at or after the start, for a save at or after the moment, for "none", an invalid event or an id outside the ranges', () => {
    expect(overdue([fifteen()], at(13, 59))).toEqual([]);
    expect(overdue([fifteen()], at(15))).toEqual([]);
    expect(overdue([fifteen()], at(16))).toEqual([]);
    expect(overdue([fifteen({ updatedAt: at(14).toISOString() })], at(14, 1))).toEqual([]);
    expect(overdue([fifteen({ updatedAt: new Date(2026, 9, 17, 14, 0, 30).toISOString() })], at(14, 1))).toEqual([]);
    expect(overdue([fifteen({ updatedAt: 'not a date' })], at(14, 1))).toEqual([]);
    expect(overdue([fifteen({ reminder: 'none' })], at(14, 1))).toEqual([]);
    expect(overdue([fifteen({ startTime: '25:00' }), fifteen({ date: '2026-02-30' })], at(14, 1))).toEqual([]);
    expect(overdue([calEvent(100_000_000, { date: '2026-10-17', startTime: '15:00', reminder: '1h' })], at(14, 1))).toEqual([]);
  });
});

describe('a reminder that Android delivers late survives a re-plan (events only)', () => {
  /** The scheduler plans at 07:00 (NOW) for an event at 15:00 with "an hour before": the moment is 14:00. */
  const MOMENT = new Date(2026, 9, 17, 14, 0);
  const ID = CAL_EVENT_ID_BASE + 5;
  const event = (overrides: Partial<CalendarEvent> = {}) => calEvent(5, { date: '2026-10-17', startTime: '15:00', reminder: '1h', ...overrides });
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  function setup(options: { habits?: Habit[]; os?: 'ios' | 'android'; showNames?: boolean } = {}) {
    const plugin = fakePlugin();
    let answer: CalendarEventsAnswer = [event()];
    let showNames = options.showNames ?? false;
    const s = createReminderScheduler({
      plugin,
      loadHabits: async () => options.habits ?? [habit(1)],
      loadProgress: async () => [],
      loadCalendarEvents: async () => answer,
      texts: () => texts,
      calEventTexts: () => eventTexts,
      resyncDebounceMs: 0,
      log: () => undefined,
      os: options.os,
    });
    return {
      plugin,
      sync: () => s.sync({ enabled: true, showNames }),
      setAnswer: (next: CalendarEventsAnswer) => (answer = next),
      setShowNames: (next: boolean) => (showNames = next),
      /** Calls of the plugin after the first plan. */
      reset: () => {
        vi.mocked(plugin.cancel).mockClear();
        vi.mocked(plugin.schedule).mockClear();
      },
      cancelled: () => vi.mocked(plugin.cancel).mock.calls.flatMap(([arg]) => arg.notifications.map((n) => n.id)),
      scheduled: () => vi.mocked(plugin.schedule).mock.calls.flatMap(([arg]) => arg.notifications.map((n) => n.id)),
    };
  }
  /** The first plan at 07:00, then the clock at 14:01 (Android has not delivered it: its record waits). */
  async function plannedThenLate(t: ReturnType<typeof setup>) {
    expect((await t.sync()).reason).toBe('scheduled');
    const record = t.plugin.pending.get(ID) as LocalNotificationSchema;
    expect(record.extra).toEqual({ calEventId: 5, date: '2026-10-17', at: MOMENT.getTime() });
    t.reset();
    vi.setSystemTime(new Date(2026, 9, 17, 14, 1));
    return record;
  }

  it('the pending record IS the reminder the list would have planned: untouched - not cancelled, not scheduled again; the habits are planned', async () => {
    const t = setup();
    const record = await plannedThenLate(t);
    // 13 habit reminders (today's 08:30 has passed) and the kept one.
    expect(await t.sync()).toEqual({ scheduled: REMINDER_HORIZON_DAYS - 1 + 1, reason: 'scheduled' });
    expect(t.plugin.pending.get(ID)).toBe(record);
    expect(t.cancelled()).not.toContain(ID);
    expect(t.scheduled()).not.toContain(ID);
    // The habits: today's 08:30 has passed, tomorrow's on.
    expect([...t.plugin.pending.keys()].filter((id) => !isCalEventNotificationId(id))).toHaveLength(REMINDER_HORIZON_DAYS - 1);
    expect(t.scheduled().filter((id) => !isCalEventNotificationId(id))).toHaveLength(REMINDER_HORIZON_DAYS - 1);
  });

  it('cancelled as before when the record is not that reminder, or the event is not waiting for it any more', async () => {
    const cases: Array<[string, (t: ReturnType<typeof setup>) => void]> = [
      ['the body differs ("show names" was switched)', (t) => t.setShowNames(true)],
      ["extra's moment differs (the record was planned for another moment)", (t) => {
        const r = t.plugin.pending.get(ID) as LocalNotificationSchema;
        t.plugin.pending.set(ID, { ...r, extra: { ...r.extra, at: MOMENT.getTime() - 60_000 } });
      }],
      ['the event has started (now >= start)', () => vi.setSystemTime(new Date(2026, 9, 17, 15, 0))],
      ['edited after the moment (updatedAt >= moment)', (t) => t.setAnswer([event({ updatedAt: new Date(2026, 9, 17, 14, 0, 30).toISOString() })])],
      ['the choice is now "none"', (t) => t.setAnswer([event({ reminder: 'none' })])],
      ['the event is no longer listed in a whole answer', (t) => t.setAnswer([])],
      ['a record without the moment in extra (an older version of the app planned it)', (t) => {
        const r = t.plugin.pending.get(ID) as LocalNotificationSchema;
        t.plugin.pending.set(ID, { ...r, extra: { calEventId: 5, date: '2026-10-17' } });
      }],
      ['the title differs (another language)', (t) => {
        const r = t.plugin.pending.get(ID) as LocalNotificationSchema;
        t.plugin.pending.set(ID, { ...r, title: 'Erinnerung' });
      }],
    ];
    for (const [name, change] of cases) {
      vi.setSystemTime(NOW);
      const t = setup();
      await plannedThenLate(t);
      change(t);
      expect((await t.sync()).reason, name).toBe('scheduled');
      expect(t.cancelled(), name).toContain(ID);
      expect(t.plugin.pending.has(ID), name).toBe(false);
      // Never a moment that has passed.
      expect(t.scheduled(), name).not.toContain(ID);
    }
  });

  it('a device-only answer that lists the event keeps it too', async () => {
    const t = setup();
    const record = await plannedThenLate(t);
    t.setAnswer({ deviceOnly: true, events: [event()], changedHere: () => true });
    await t.sync();
    expect(t.plugin.pending.get(ID)).toBe(record);
    expect(t.cancelled()).not.toContain(ID);
  });

  it('the habit path is not changed: a habit record whose moment passed is cancelled and not planned again', async () => {
    const t = setup();
    await t.sync();
    const habitToday = reminderNotificationId(1, 0);
    expect(t.plugin.pending.has(habitToday)).toBe(true);
    t.reset();
    vi.setSystemTime(new Date(2026, 9, 17, 8, 31));
    await t.sync();
    expect(t.cancelled()).toContain(habitToday);
    expect(t.plugin.pending.has(habitToday)).toBe(false);
  });

  it('kept records take their slots of the limit (the iPhone: 60)', async () => {
    const tenHabits = Array.from({ length: 10 }, (_, i) => habit(i + 1));
    const t = setup({ habits: tenHabits, os: 'ios' });
    await plannedThenLate(t);
    expect(await t.sync()).toEqual({ scheduled: IOS_MAX_SCHEDULED_REMINDERS, reason: 'scheduled' });
    expect(t.plugin.pending.size).toBe(IOS_MAX_SCHEDULED_REMINDERS);
    expect(t.plugin.pending.has(ID)).toBe(true);
    expect(t.scheduled()).toHaveLength(IOS_MAX_SCHEDULED_REMINDERS - 1);
  });

  it("the iPhone's shape of a pending request (id, title, body, extra; the schedule as a string) is read the same way", async () => {
    const t = setup({ os: 'ios' });
    await plannedThenLate(t);
    const r = t.plugin.pending.get(ID) as LocalNotificationSchema;
    const iosShape = { id: ID, title: r.title, body: r.body, extra: { calEventId: 5, date: '2026-10-17', at: MOMENT.getTime() }, schedule: { at: MOMENT.toISOString() } };
    t.plugin.pending.set(ID, iosShape);
    await t.sync();
    expect(t.plugin.pending.get(ID)).toBe(iosShape);
    expect(t.cancelled()).not.toContain(ID);
    expect(t.scheduled()).not.toContain(ID);
  });
});

describe("the Android plugin's own cancel rule: a passed one-shot stays as a cancelled record (a ghost)", () => {
  // These tests pin what the scheduler does TODAY with the record that Android keeps after a cancel.
  /** Planned at 07:00 (NOW) for an event at 15:00 with "an hour before": the moment is 14:00. */
  const ID = CAL_EVENT_ID_BASE + 5;
  const event = () => calEvent(5, { date: '2026-10-17', startTime: '15:00', reminder: '1h' });
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  function setup() {
    const plugin = fakePlugin('granted', { android: true });
    let answer: CalendarEventsAnswer = [event()];
    const s = createReminderScheduler({
      plugin,
      loadHabits: async () => [habit(1)],
      loadProgress: async () => [],
      loadCalendarEvents: async () => answer,
      texts: () => texts,
      calEventTexts: () => eventTexts,
      resyncDebounceMs: 0,
      log: () => undefined,
    });
    return {
      plugin,
      sync: () => s.sync({ enabled: true, showNames: false }),
      setAnswer: (next: CalendarEventsAnswer) => (answer = next),
      reset: () => {
        vi.mocked(plugin.cancel).mockClear();
        vi.mocked(plugin.schedule).mockClear();
      },
      cancelledIds: () => vi.mocked(plugin.cancel).mock.calls.flatMap(([arg]) => arg.notifications.map((n) => n.id)),
      scheduledIds: () => vi.mocked(plugin.schedule).mock.calls.flatMap(([arg]) => arg.notifications.map((n) => n.id)),
      pendingIds: async () => (await plugin.getPending()).notifications.map((n) => n.id),
    };
  }

  /** The first plan at 07:00; the clock at 14:01; the event gone from a WHOLE answer: the ghost is made. */
  async function ghostOfDeletedEvent(t: ReturnType<typeof setup>) {
    await t.sync();
    expect(t.plugin.pending.has(ID)).toBe(true);
    vi.setSystemTime(new Date(2026, 9, 17, 14, 1));
    t.setAnswer([]);
    t.reset();
    // 13 habit reminders (today's 08:30 has passed); the event's record is not counted.
    expect(await t.sync()).toEqual({ scheduled: REMINDER_HORIZON_DAYS - 1, reason: 'scheduled' });
    expect(t.cancelledIds()).toContain(ID);
    expect(t.scheduledIds()).not.toContain(ID);
  }

  it('the fake itself: a cancel before the moment deletes the record, at or after it keeps the record marked cancelled', async () => {
    const plugin = fakePlugin('granted', { android: true });
    await plugin.schedule({ notifications: [{ id: 1, title: 't', body: 'b', schedule: { at: new Date(2026, 9, 17, 8, 0) } }, { id: 2, title: 't', body: 'b', schedule: { at: new Date(2026, 9, 17, 7, 0) } }] });
    await plugin.cancel({ notifications: [{ id: 1 }, { id: 2 }] });
    expect(plugin.pending.has(1)).toBe(false);
    expect(plugin.pending.has(2)).toBe(true); // at === now: triggered
    expect([...plugin.cancelled]).toEqual([2]);
    expect((await plugin.getPending()).notifications.map((n) => n.id)).toEqual([2]);
    // A perpetual schedule is never "triggered" by its `at`, even when the `at` has passed: deleted.
    const passed = new Date(2026, 9, 17, 6, 0);
    await plugin.schedule({
      notifications: [
        { id: 3, title: 't', body: 'b', schedule: { at: passed, every: 'day' } },
        { id: 4, title: 't', body: 'b', schedule: { at: passed, repeats: true } },
        { id: 5, title: 't', body: 'b', schedule: { at: passed, on: { hour: 6 } } },
      ],
    });
    await plugin.cancel({ notifications: [{ id: 3 }, { id: 4 }, { id: 5 }] });
    expect([3, 4, 5].filter((id) => plugin.pending.has(id))).toEqual([]);
    expect([...plugin.cancelled]).toEqual([2]);
    // The default fake deletes every record.
    const plain = fakePlugin();
    await plain.schedule({ notifications: [{ id: 2, title: 't', body: 'b', schedule: { at: new Date(2026, 9, 17, 7, 0) } }] });
    await plain.cancel({ notifications: [{ id: 2 }] });
    expect(plain.pending.size).toBe(0);
  });

  it('an event deleted after its moment (a whole answer without it): its record is cancelled and getPending still returns it', async () => {
    const t = setup();
    await ghostOfDeletedEvent(t);
    expect(t.plugin.cancelled.has(ID)).toBe(true);
    expect(await t.pendingIds()).toContain(ID);
  });

  it('the next sync with a whole answer cancels the ghost again and schedules nothing for it; it is not counted', async () => {
    const t = setup();
    await ghostOfDeletedEvent(t);
    t.reset();
    expect(await t.sync()).toEqual({ scheduled: REMINDER_HORIZON_DAYS - 1, reason: 'scheduled' });
    expect(t.cancelledIds()).toContain(ID);
    expect(t.scheduledIds()).not.toContain(ID);
    expect(await t.pendingIds()).toContain(ID);
  });

  it('"not known" (null, or a failed read): the ghost is kept - not cancelled - and counted in `scheduled`', async () => {
    const t = setup();
    await ghostOfDeletedEvent(t);
    for (const answer of [null, 'fail'] as const) {
      t.reset();
      const s = createReminderScheduler({
        plugin: t.plugin,
        loadHabits: async () => [habit(1)],
        loadProgress: async () => [],
        loadCalendarEvents: answer === null ? async () => null : async () => Promise.reject(Object.assign(new Error('500'), { status: 500 })),
        texts: () => texts,
        calEventTexts: () => eventTexts,
        resyncDebounceMs: 0,
        log: () => undefined,
      });
      expect(await s.sync({ enabled: true, showNames: false }), String(answer)).toEqual({ scheduled: REMINDER_HORIZON_DAYS - 1 + 1, reason: 'scheduled' });
      expect(t.cancelledIds(), String(answer)).not.toContain(ID);
      expect(t.scheduledIds(), String(answer)).not.toContain(ID);
      expect(await t.pendingIds(), String(answer)).toContain(ID);
    }
  });

  it('a device-only answer that does not list it: kept and counted, unless this device has a change of that event waiting', async () => {
    const t = setup();
    await ghostOfDeletedEvent(t);
    t.reset();
    t.setAnswer({ deviceOnly: true, events: [] });
    expect(await t.sync()).toEqual({ scheduled: REMINDER_HORIZON_DAYS - 1 + 1, reason: 'scheduled' });
    expect(t.cancelledIds()).not.toContain(ID);
    expect(await t.pendingIds()).toContain(ID);

    t.reset();
    t.setAnswer({ deviceOnly: true, events: [], changedHere: (id) => id === 5 });
    expect(await t.sync()).toEqual({ scheduled: REMINDER_HORIZON_DAYS - 1, reason: 'scheduled' });
    expect(t.cancelledIds()).toContain(ID);
    expect(await t.pendingIds()).toContain(ID); // still the plugin's ghost
  });
});

describe('the four moments across the daylight-saving changes of the device zone (Asia/Jerusalem)', () => {
  // Node reads process.env.TZ again when it is assigned (also on Windows: measured with Node 24 on the
  // build PC): the zone of `Date` in this test worker is Israel's for these tests and goes back afterwards.
  // Deleting process.env.TZ does NOT bring the machine's zone back in Node (measured), so the zone in
  // force before is captured and assigned back.
  let previous = '';
  beforeAll(() => {
    previous = process.env.TZ || Intl.DateTimeFormat().resolvedOptions().timeZone;
    process.env.TZ = 'Asia/Jerusalem';
  });
  afterAll(() => {
    process.env.TZ = previous;
  });
  const HOUR = 3_600_000;
  const moment = (date: string, startTime: string, reminder: CalendarEventReminder) => calendarEventReminderMoment({ date, startTime, reminder })!;
  const start = (date: string, startTime: string) => {
    const [y, m, d] = date.split('-').map(Number);
    const [hh, mm] = startTime.split(':').map(Number);
    return new Date(y, m - 1, d, hh, mm);
  };

  it('the zone really is Israel here (summer +3, winter +2) - and an assignment really changes it', () => {
    expect(new Date(2026, 6, 1, 12).getTimezoneOffset()).toBe(-180);
    expect(new Date(2026, 11, 1, 12).getTimezoneOffset()).toBe(-120);
    // The build PC itself is in Israel's zone: prove that the assignment is what decides, not the machine.
    process.env.TZ = 'America/New_York';
    try {
      expect(new Date(2026, 6, 1, 12).getTimezoneOffset()).toBe(240);
    } finally {
      process.env.TZ = 'Asia/Jerusalem';
    }
    expect(new Date(2026, 6, 1, 12).getTimezoneOffset()).toBe(-180);
  });

  it('spring (Friday 2026-03-27, 02:00 -> 03:00): "a day before" keeps the wall-clock time (23 hours), "an hour before" is 3,600,000 ms', () => {
    const dayBefore = moment('2026-03-27', '10:00', '1d');
    expect([dayBefore.getDate(), dayBefore.getHours(), dayBefore.getMinutes()]).toEqual([26, 10, 0]);
    expect(start('2026-03-27', '10:00').getTime() - dayBefore.getTime()).toBe(23 * HOUR);
    const hourBefore = moment('2026-03-27', '03:30', '1h');
    expect(start('2026-03-27', '03:30').getTime() - hourBefore.getTime()).toBe(HOUR);
    expect([hourBefore.getDate(), hourBefore.getHours(), hourBefore.getMinutes()]).toEqual([27, 1, 30]);
    const weekBefore = moment('2026-03-30', '09:00', '1w');
    expect([weekBefore.getMonth(), weekBefore.getDate(), weekBefore.getHours()]).toEqual([2, 23, 9]);
    expect(start('2026-03-30', '09:00').getTime() - weekBefore.getTime()).toBe(7 * 24 * HOUR - HOUR);
    const threeBefore = moment('2026-03-29', '20:15', '3d');
    expect([threeBefore.getDate(), threeBefore.getHours(), threeBefore.getMinutes()]).toEqual([26, 20, 15]);
  });

  it('autumn (Sunday 2026-10-25, 02:00 -> 01:00): "a day before" keeps the wall-clock time (25 hours), "an hour before" is 3,600,000 ms', () => {
    const dayBefore = moment('2026-10-25', '10:00', '1d');
    expect([dayBefore.getDate(), dayBefore.getHours()]).toEqual([24, 10]);
    expect(start('2026-10-25', '10:00').getTime() - dayBefore.getTime()).toBe(25 * HOUR);
    const hourBefore = moment('2026-10-25', '02:30', '1h');
    expect(start('2026-10-25', '02:30').getTime() - hourBefore.getTime()).toBe(HOUR);
    expect([hourBefore.getDate(), hourBefore.getHours(), hourBefore.getMinutes()]).toEqual([25, 1, 30]);
    const weekBefore = moment('2026-10-30', '09:00', '1w');
    expect([weekBefore.getDate(), weekBefore.getHours()]).toEqual([23, 9]);
    expect(start('2026-10-30', '09:00').getTime() - weekBefore.getTime()).toBe(7 * 24 * HOUR + HOUR);
  });

  it('the scheduler plans exactly those moments across the change', () => {
    const plans = planCalendarEventReminders({
      events: [calEvent(1, { date: '2026-10-25', startTime: '10:00', reminder: '1d' }), calEvent(2, { date: '2026-10-25', startTime: '02:30', reminder: '1h' })],
      now: new Date(2026, 9, 20, 7, 0),
      showNames: false,
      texts: eventTexts,
    });
    // Sorted by moment: the day before (24 October 10:00) first, then 01:30 on the night of the change.
    expect(plans.map((p) => p.at)).toEqual([moment('2026-10-25', '10:00', '1d'), moment('2026-10-25', '02:30', '1h')]);
    expect(plans[1].at.getTime()).toBe(start('2026-10-25', '02:30').getTime() - HOUR);
  });
});

describe('the four moments across the end of a month and of a year (any zone)', () => {
  it('a week, 3 days, a day and an hour before 1 January 09:00; a day before 1 March', () => {
    const m = (date: string, startTime: string, reminder: CalendarEventReminder) => calendarEventReminderMoment({ date, startTime, reminder });
    expect(m('2027-01-01', '09:00', '1w')).toEqual(new Date(2026, 11, 25, 9, 0));
    expect(m('2027-01-01', '09:00', '3d')).toEqual(new Date(2026, 11, 29, 9, 0));
    expect(m('2027-01-01', '09:00', '1d')).toEqual(new Date(2026, 11, 31, 9, 0));
    expect(m('2027-01-01', '00:30', '1h')).toEqual(new Date(new Date(2027, 0, 1, 0, 30).getTime() - 3_600_000));
    expect(m('2027-01-01', '00:30', '1h')!.getFullYear()).toBe(2026);
    expect(m('2026-03-01', '08:00', '1d')).toEqual(new Date(2026, 1, 28, 8, 0));
    expect(m('2028-03-01', '08:00', '1d')).toEqual(new Date(2028, 1, 29, 8, 0));
    expect(m('2026-12-01', '08:00', 'none')).toBeNull();
  });
});

describe('a write of a calendar event re-plans (both lists of such paths)', () => {
  it('a successful POST / PUT / DELETE under /api/calendar/events; not a read, a refusal or another calendar path', () => {
    for (const rule of [changesHabits, coreChangesHabits]) {
      expect(rule('POST', '/api/calendar/events', 201)).toBe(true);
      expect(rule('PUT', '/api/calendar/events/7', 200)).toBe(true);
      expect(rule('PUT', '/api/calendar/events/-1', 200)).toBe(true);
      expect(rule('DELETE', '/api/calendar/events/7', 204)).toBe(true);
      expect(rule('DELETE', '/api/calendar/events/7/', 204)).toBe(true);
      expect(rule('GET', '/api/calendar/events?from=2026-10-17&to=2026-11-21', 200)).toBe(false);
      for (const status of [400, 401, 404, 423, 500, 507]) expect(rule('POST', '/api/calendar/events', status)).toBe(false);
      expect(rule('POST', '/api/calendar/eventsx', 201)).toBe(false);
      expect(rule('GET', '/api/calendar/month', 200)).toBe(false);
      expect(rule('POST', '/api/calendar', 200)).toBe(false);
      // The habit rules are what they were.
      expect(rule('POST', '/api/habits', 201)).toBe(true);
      expect(rule('PUT', '/api/settings', 200)).toBe(true);
      expect(rule('POST', '/api/entries', 201)).toBe(false);
    }
  });
});
