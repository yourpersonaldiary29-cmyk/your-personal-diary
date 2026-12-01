/**
 * src/utils/platform.ts in the Android build (`__MOBILE__` is true under mobile/vitest.config.ts).
 * The Capacitor runtime is only ever read through its global, so a fake global is enough.
 *
 * And (the last describe) the wiring of the calendar events' reminders in installPhonePlatform, with
 * the native plugins replaced by fakes (the Capacitor modules below are mocked for that describe; the
 * platform detection above reads the global and never these modules).
 */
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import type { CalendarEvent, ServerInfo } from '@shared/types';
import { setServerInfo } from '@/api/connection';
import { __resetLocaleForTests, setCurrentLocale, tr } from '@/i18n/runtime';
import { calEventsReminderWindow, offline } from '@/offline';
import { markPartial } from '@/offline/engine';
import { markPending } from '@/offline/optimistic';
import { bumpDataVersion, patchSyncStatus } from '@/offline/status';
import { CALENDAR_SYSTEM_KEY } from '@/utils/calendar-extras';
import { addDays, formatClock, formatLongDate, todayIso } from '@/utils/dates';
import { isNativeApp, platformName } from '@/utils/platform';
import { FakeFilesystemPlugin } from './vfs/helpers';

type Globals = { Capacitor?: unknown; __TAURI_INTERNALS__?: unknown };

function setCapacitor(value: unknown): void {
  (globalThis as Globals).Capacitor = value;
}

describe('platform detection in the mobile build', () => {
  afterEach(() => {
    delete (globalThis as Globals).Capacitor;
    delete (window as unknown as Globals).__TAURI_INTERNALS__;
  });

  it('is built with __MOBILE__ = true', () => {
    expect(__MOBILE__).toBe(true);
  });

  it('is a plain browser when the mobile build runs outside the Capacitor WebView (mobile:dev)', () => {
    expect(isNativeApp()).toBe(false);
    expect(platformName()).toBe('browser');
  });

  it('is the native Android app inside the Capacitor WebView', () => {
    setCapacitor({ isNativePlatform: () => true, getPlatform: () => 'android' });
    expect(isNativeApp()).toBe(true);
    expect(platformName()).toBe('android');
  });

  it('reports iOS too', () => {
    setCapacitor({ isNativePlatform: () => true, getPlatform: () => 'ios' });
    expect(platformName()).toBe('ios');
  });

  it('is a browser when Capacitor runs as a web app, or reports an unknown platform', () => {
    setCapacitor({ isNativePlatform: () => false, getPlatform: () => 'web' });
    expect(isNativeApp()).toBe(false);
    expect(platformName()).toBe('browser');

    setCapacitor({ isNativePlatform: () => true, getPlatform: () => 'web' });
    expect(platformName()).toBe('browser');

    setCapacitor({});
    expect(isNativeApp()).toBe(false);
  });

  it('the desktop shell wins over everything else', () => {
    (window as unknown as Globals).__TAURI_INTERNALS__ = {};
    setCapacitor({ isNativePlatform: () => true, getPlatform: () => 'android' });
    expect(platformName()).toBe('desktop');
  });
});

// --- The native side of installPhonePlatform for the reminders' wiring ----------------------------

const native = vi.hoisted(() => {
  const handle = () => Promise.resolve({ remove: async () => undefined });
  const state = {
    /** The pending notifications of the fake LocalNotifications plugin, by id. */
    pending: new Map<number, unknown>(),
    /** The ids of the channels created, in order. */
    channels: [] as string[],
    listener: null as null | ((action: unknown) => void),
    /** What `calendarDayWindowHasUnsavedChanges` answers. */
    windowDirty: false,
    /** The transport installPhonePlatform hands to the API client (the wrapped one). */
    transport: { current: null as null | ((url: string, init: RequestInit) => Promise<Response>) },
    /** `calendar.events` of the api. */
    events: vi.fn(async (_from: string, _to: string): Promise<unknown[]> => []),
    fs: { current: null as Record<string, (...args: unknown[]) => unknown> | null },
  };
  return {
    ...state,
    get windowDirty() {
      return state.windowDirty;
    },
    set windowDirty(value: boolean) {
      state.windowDirty = value;
    },
    reset() {
      state.pending.clear();
      state.channels.length = 0;
      state.windowDirty = false;
      state.listener = null;
      state.events.mockReset();
      state.events.mockResolvedValue([]);
    },
    tap(extra: unknown) {
      state.listener?.({ actionId: 'tap', notification: { extra } });
    },
    App: { addListener: () => handle(), minimizeApp: async () => undefined },
    Filesystem: new Proxy(
      {},
      {
        get: (_target, method: string) =>
          (...args: unknown[]) => {
            const plugin = state.fs.current;
            if (!plugin) return Promise.reject(new Error(`no fake Filesystem for ${method}`));
            return plugin[method](...args);
          },
      },
    ),
    SystemBars: { setStyle: async () => undefined },
    LocalNotifications: {
      addListener: async (_name: string, listener: (action: unknown) => void) => {
        state.listener = listener;
        return { remove: async () => undefined };
      },
      getPending: async () => ({ notifications: [...state.pending.values()] }),
      cancel: async ({ notifications }: { notifications: { id: number }[] }) => {
        for (const n of notifications) state.pending.delete(n.id);
      },
      createChannel: async (channel: { id: string }) => {
        state.channels.push(channel.id);
      },
      checkPermissions: async () => ({ display: 'granted' }),
      requestPermissions: async () => ({ display: 'granted' }),
      schedule: async ({ notifications }: { notifications: { id: number }[] }) => {
        for (const n of notifications) state.pending.set(n.id, n);
        return { notifications: notifications.map((n) => ({ id: n.id })) };
      },
    },
    Preferences: { get: async () => ({ value: null }), set: async () => undefined },
    Share: { share: async () => ({}) },
    DiaryFiles: { addListener: () => handle(), takeOpenedFile: async () => ({ file: null }) },
    DiaryPrivacyScreen: { setEnabled: async () => undefined },
    DiaryOffline: {
      wrapKey: async () => ({ blob: 'AQ==' }),
      unwrapKey: async () => ({ key: 'AQ==' }),
      deleteKey: async () => undefined,
      canVerifyUser: async () => ({ available: true }),
      verifyUser: async () => ({ result: 'ok' }),
    },
  };
});

vi.mock('@capacitor/app', () => ({ App: native.App }));
vi.mock('@capacitor/core', async (importOriginal) => ({ ...(await importOriginal<typeof import('@capacitor/core')>()), SystemBars: native.SystemBars }));
vi.mock('@capacitor/filesystem', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@capacitor/filesystem')>()),
  Filesystem: native.Filesystem,
}));
vi.mock('@capacitor/local-notifications', () => ({ LocalNotifications: native.LocalNotifications }));
vi.mock('@capacitor/preferences', () => ({ Preferences: native.Preferences }));
vi.mock('@capacitor/share', () => ({ Share: native.Share }));
vi.mock('../plugins/diary-files', () => ({ DiaryFiles: native.DiaryFiles }));
vi.mock('../plugins/diary-privacy-screen', () => ({ DiaryPrivacyScreen: native.DiaryPrivacyScreen }));
vi.mock('../plugins/diary-biometric', () => ({ DiaryBiometric: {} }));
vi.mock('../plugins/diary-offline', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../plugins/diary-offline')>()),
  DiaryOffline: native.DiaryOffline,
}));
// PARTIAL mocks (modules on the import path read names of these at load time - see
// mobile/platform/offline.test.ts): only what would reach a server or replace the transport is stubbed.
vi.mock('@/api', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/api')>();
  return {
    ...actual,
    habits: { ...actual.habits, list: async () => [], progress: async () => [] },
    calendar: { ...actual.calendar, events: (from: string, to: string) => native.events(from, to) },
  };
});
vi.mock('@/api/client', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/api/client')>()),
  request: async () => undefined,
  setApiTransport: (transport: (url: string, init: RequestInit) => Promise<Response>) => {
    native.transport.current = transport;
  },
}));
// The window of a day is not rendered here: its reading is what the tap asks.
vi.mock('@/pages/calendar/CalendarDayDialog', () => ({ calendarDayWindowHasUnsavedChanges: () => native.windowDirty }));

/** An event in ten days at 12:00 with "a day before", saved long ago. */
function upcoming(id: number, overrides: Partial<CalendarEvent> = {}): CalendarEvent {
  return {
    id,
    date: addDays(todayIso(), 10),
    name: `Event ${id}`,
    description: 'Private words',
    startTime: '12:00',
    endTime: null,
    reminder: '1d',
    createdAt: '2020-01-01T00:00:00.000Z',
    updatedAt: '2020-01-01T00:00:00.000Z',
    ...overrides,
  };
}

beforeEach(() => {
  native.fs.current = new FakeFilesystemPlugin() as never;
});

/**
 * The wiring of the calendar events' reminders in installPhonePlatform (mobile/platform/index.ts):
 * the events read through the api with the server's capability, the re-plan when the offline engine's
 * data version moves (an event written without a connection) and when the server's info arrives, a
 * write of an event through the transport, the texts in the language's own form, and the tap - which
 * leaves the month alone while the window of a day holds unsaved changes.
 */
describe('installPhonePlatform: the reminders of calendar events', () => {
  let platform: typeof import('../platform/index');
  beforeAll(async () => {
    // A large module graph (React, the contexts, @/offline): imported once, with its own time limit.
    platform = await import('../platform/index');
  }, 180_000);

  const host = { transport: (async () => new Response('{}', { status: 201 })) as never, onEvent: () => () => undefined, control: async () => undefined };
  let dispose: (() => void) | null = null;
  const navigate = vi.fn();

  beforeEach(() => {
    native.reset();
    navigate.mockReset();
    setServerInfo(null);
  });
  afterEach(() => {
    dispose?.();
    dispose = null;
    setServerInfo(null);
    __resetLocaleForTests();
  });

  async function install() {
    dispose = await platform.installPhonePlatform({ host, navigate });
    const { getPhoneReminders } = await import('@/hooks/useReminders');
    const reminders = getPhoneReminders()!;
    // The hook's first plan (useReminders does this once a session exists).
    await reminders.sync({ enabled: true });
    return reminders;
  }
  const info = (calendarEvents?: 1) => ({ ...(calendarEvents ? { calendarEvents } : {}) }) as ServerInfo;
  const settle = () => new Promise((resolve) => setTimeout(resolve, 450));
  const eventIds = () => [...native.pending.keys()].filter((id) => id >= 1_000_000_000).sort((a, b) => a - b);

  it('reads the reminder window only when the server says it has calendar events; the arrival of its info re-plans', async () => {
    native.events.mockResolvedValue([upcoming(5)]);
    await install();
    // The server's info not known yet: no read, nothing planned (and nothing taken away).
    expect(native.events).not.toHaveBeenCalled();
    expect(eventIds()).toEqual([]);

    setServerInfo(info(1));
    await vi.waitFor(() => expect(native.events).toHaveBeenCalledTimes(1), { timeout: 3000 });
    const { from, to } = calEventsReminderWindow();
    expect(native.events).toHaveBeenCalledWith(from, to);
    await vi.waitFor(() => expect(eventIds()).toEqual([1_000_000_005]));
    expect((native.pending.get(1_000_000_005) as { channelId?: string }).channelId).toBe('event-reminders');
    expect(native.channels.slice(0, 2)).toEqual(['habit-reminders', 'event-reminders']);

    // A server known to lack calendar events: nothing read, the event reminders go.
    setServerInfo(info());
    await vi.waitFor(() => expect(eventIds()).toEqual([]), { timeout: 3000 });
    expect(native.events).toHaveBeenCalledTimes(1);
  });

  it('"not known yet" is not "no": while the server\'s info has not arrived, the event reminders already planned stay', async () => {
    // Planned before (an earlier run of the app); the app now starts without a connection.
    native.pending.set(1_000_000_005, { id: 1_000_000_005, title: 'Event reminder', body: 'planned before' });
    native.events.mockResolvedValue([]);
    await install();
    expect(native.events).not.toHaveBeenCalled();
    expect(eventIds()).toEqual([1_000_000_005]);
    // The habits were planned again beside it (the fake api lists none: the channel shows the plan ran).
    expect(native.channels[0]).toBe('habit-reminders');
  });

  it('offline with only the device\'s own events known (a partial answer of pending events): the server events\' reminders stay, the device\'s own are planned', async () => {
    setServerInfo(info(1));
    native.events.mockResolvedValue([upcoming(5), upcoming(6)]);
    await install();
    expect(eventIds()).toEqual([1_000_000_005, 1_000_000_006]);

    const own = markPending(upcoming(-1), 'op-1');
    native.events.mockResolvedValue(markPartial([own]));
    bumpDataVersion();
    await vi.waitFor(() => expect(native.events).toHaveBeenCalledTimes(2), { timeout: 3000 });
    await vi.waitFor(() => expect(eventIds()).toEqual([1_000_000_005, 1_000_000_006, 1_100_000_001]));

    // A partial answer that holds a server event (from a recent cached answer) is the device's whole
    // knowledge: it replaces them.
    native.events.mockResolvedValue(markPartial([upcoming(6), own]));
    bumpDataVersion();
    await vi.waitFor(() => expect(eventIds()).toEqual([1_000_000_006, 1_100_000_001]), { timeout: 3000 });
  });

  it('device-only: the loader hands over the engine\'s own answer - a waiting delete of event 5 here cancels its reminder, event 6\'s stays', async () => {
    setServerInfo(info(1));
    native.events.mockResolvedValue([upcoming(5), upcoming(6)]);
    await install();
    expect(eventIds()).toEqual([1_000_000_005, 1_000_000_006]);

    // Offline, the cached answer lists nothing of the server any more (an empty partial answer); the
    // delete of event 5 waits in this device's outbox.
    const hasPending = vi.spyOn(offline, 'hasPending').mockImplementation((kind, id) => kind === 'calEvent' && id === 5);
    try {
      native.events.mockResolvedValue(markPartial([]));
      bumpDataVersion();
      await vi.waitFor(() => expect(native.events).toHaveBeenCalledTimes(2), { timeout: 3000 });
      await vi.waitFor(() => expect(eventIds()).toEqual([1_000_000_006]), { timeout: 3000 });
      expect(hasPending).toHaveBeenCalledWith('calEvent', 5);
      expect(hasPending).toHaveBeenCalledWith('calEvent', 6);
    } finally {
      hasPending.mockRestore();
    }
  });

  it('a stored write of the offline engine (its data version) re-plans; other changes of the engine\'s status do not', async () => {
    setServerInfo(info(1));
    native.events.mockResolvedValue([]);
    await install();
    expect(native.events).toHaveBeenCalledTimes(1);

    native.events.mockResolvedValue([upcoming(-1)]);
    bumpDataVersion();
    await vi.waitFor(() => expect(native.events).toHaveBeenCalledTimes(2), { timeout: 3000 });
    await vi.waitFor(() => expect(eventIds()).toEqual([1_100_000_001]));

    patchSyncStatus({ pending: 3, uploading: true });
    patchSyncStatus({ pending: 0, uploading: false });
    await settle();
    expect(native.events).toHaveBeenCalledTimes(2);
  });

  it('a successful write of an event through the transport re-plans (the server-mode app: no core events)', async () => {
    setServerInfo(info(1));
    native.events.mockResolvedValue([]);
    await install();
    expect(native.events).toHaveBeenCalledTimes(1);
    const transport = native.transport.current!;
    await transport('/api/calendar/events', { method: 'POST', body: '{}' });
    await vi.waitFor(() => expect(native.events).toHaveBeenCalledTimes(2), { timeout: 3000 });
    await transport('/api/calendar/events?from=2026-01-01&to=2026-01-31', { method: 'GET' });
    await settle();
    expect(native.events).toHaveBeenCalledTimes(2);
  });

  it('the notification text: the event title, the date and the time in the language\'s own form, the name only with "show names"', async () => {
    setServerInfo(info(1));
    const ev = upcoming(5, { name: 'Dentist' });
    native.events.mockResolvedValue([ev]);
    setCurrentLocale('ar');
    await install();
    await vi.waitFor(() => expect(eventIds()).toEqual([1_000_000_005]));
    const shown = native.pending.get(1_000_000_005) as { title: string; body: string };
    expect(shown.title).toBe(tr('calendar.event.notify.title'));
    expect(shown.body).toBe(tr('calendar.event.notify.generic', { date: formatLongDate(ev.date), time: formatClock(ev.startTime) }));
    // Arabic writes a 12-hour clock: the time is not the stored 24-hour one.
    expect(formatClock(ev.startTime)).not.toBe(ev.startTime);
    expect(shown.body).not.toContain('Dentist');
    expect(JSON.stringify(shown)).not.toContain(ev.description);
  });

  it('a tap opens the calendar at the event\'s month - unless the window of a day holds unsaved changes; a habit tap is as before', async () => {
    await install();
    native.tap({ calEventId: 5, date: '2026-12-24' });
    expect(navigate).toHaveBeenLastCalledWith('/calendar?year=2026&month=12');

    native.windowDirty = true;
    navigate.mockReset();
    native.tap({ calEventId: 5, date: '2027-01-03' });
    expect(navigate).not.toHaveBeenCalled();

    native.windowDirty = false;
    native.tap({ calEventId: -2, date: '2027-01-03' });
    expect(navigate).toHaveBeenLastCalledWith('/calendar?year=2027&month=1');
  });

  it('a tap opens the event\'s month in the calendar the person reads (the stored choice), never changing that choice', async () => {
    await install();
    try {
      window.localStorage.setItem(CALENDAR_SYSTEM_KEY, JSON.stringify('hebrew'));
      // Tishri 5787 spans 12 September - 11 October 2026.
      native.tap({ calEventId: 5, date: '2026-10-05' });
      expect(navigate).toHaveBeenLastCalledWith('/calendar?system=hebrew&year=5787&month=1');
      expect(window.localStorage.getItem(CALENDAR_SYSTEM_KEY)).toBe(JSON.stringify('hebrew'));

      window.localStorage.setItem(CALENDAR_SYSTEM_KEY, JSON.stringify('hijri'));
      native.tap({ calEventId: 5, date: '2026-03-10' });
      expect(navigate).toHaveBeenLastCalledWith('/calendar?system=hijri&year=1447&month=9');

      // Gregorian, and anything unreadable: exactly the address of before.
      for (const stored of [JSON.stringify('gregorian'), 'not json', JSON.stringify('julian')]) {
        window.localStorage.setItem(CALENDAR_SYSTEM_KEY, stored);
        native.tap({ calEventId: 5, date: '2026-10-05' });
        expect(navigate, stored).toHaveBeenLastCalledWith('/calendar?year=2026&month=10');
        expect(window.localStorage.getItem(CALENDAR_SYSTEM_KEY)).toBe(stored);
      }
    } finally {
      window.localStorage.removeItem(CALENDAR_SYSTEM_KEY);
    }
  });

  it('a tap on a HABIT reminder never drops a half-written event: no navigation while the window of a day holds unsaved changes, the Habits page otherwise', async () => {
    await install();
    native.windowDirty = true;
    native.tap({ habitId: 4 });
    native.tap({});
    expect(navigate).not.toHaveBeenCalled();

    native.windowDirty = false;
    native.tap({ habitId: 4 });
    expect(navigate).toHaveBeenLastCalledWith('/habits');
    expect(navigate).toHaveBeenCalledTimes(1);
  });
});
