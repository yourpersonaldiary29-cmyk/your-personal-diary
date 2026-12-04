/**
 * Habit reminders: which way a reminder takes to the screen.
 *  - Microsoft Store (MSIX) version: the shell command `show_store_notification` sends the toast;
 *    when Windows did not take it the reminder is shown inside the app.
 *  - Downloaded desktop version (NSIS / MSI): the notification plugin, exactly as before.
 *  - Browser: the Notification API through `showSystemNotification`, exactly as before.
 */
import type { ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, renderHook, screen, waitFor, within } from '@testing-library/react';
import { invoke } from '@tauri-apps/api/core';
import type { CalendarEvent, DueReminder } from '@shared/types';
import * as api from '@/api';
import { __resetConnectionForTests, ApiClientError, setServerInfo } from '@/api';
import { LOCKED_EVENT } from '@/api/client';
import { T } from '@/constants/texts';
import { setCurrentLocale, tr } from '@/i18n/runtime';
import { calEventsReminderWindow, offline } from '@/offline';
import { __resetSyncStatusForTests, bumpDataVersion } from '@/offline/status';
import { fakeServerInfo } from '@/offline/test-utils/fake-sync-server';
import { Providers, sampleUser, type ProviderOptions } from '@/test/render';
import { formatClock, formatLongDate } from '@/utils/dates';
import * as platform from '@/utils/platform';
import { __resetCalEventFiredMemoryForTests, calEventFiredStorageKey } from './calendar-event-reminders';
import {
  STORE_NOTIFICATION_COMMAND,
  __resetStorePackageForTests,
  showReminderNotification,
  useReminders,
  type StoreNotificationResult,
} from './useReminders';

vi.mock('@/api', async (importOriginal) => {
  const { createApiMock } = await import('@/test/api-mock');
  return createApiMock(await importOriginal());
});

vi.mock('@/utils/platform', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/utils/platform')>();
  return { ...actual, isTauri: vi.fn(() => false), showSystemNotification: vi.fn(async () => false) };
});

vi.mock('@tauri-apps/api/core', () => ({ invoke: vi.fn() }));

const invokeMock = vi.mocked(invoke);
const pluginMock = vi.mocked(platform.showSystemNotification);

/** The desktop shell: `answer` is what `show_store_notification` returns (an Error: the call fails). */
function desktopShell(answer: StoreNotificationResult | Error) {
  vi.mocked(platform.isTauri).mockReturnValue(true);
  invokeMock.mockImplementation(async (command) => {
    if (command !== STORE_NOTIFICATION_COMMAND) throw new Error(`unexpected command ${command}`);
    if (answer instanceof Error) throw answer;
    return answer;
  });
}

/**
 * A `navigator.locks` stand-in (the pattern of src/offline/replayer.test.ts): exclusive named locks granted
 * in order, a waiting request ended by its `signal`.
 */
function stubWebLocks() {
  const holders = new Map<string, Promise<void>>();
  const locks = {
    async request(name: string, options: { signal?: AbortSignal }, cb: (lock: { name: string }) => Promise<unknown>) {
      const signal = options.signal;
      const abortable = <T,>(p: Promise<T>) =>
        signal
          ? Promise.race([p, new Promise<never>((_, reject) => signal.addEventListener('abort', () => reject(new DOMException('aborted', 'AbortError')), { once: true }))])
          : p;
      if (signal?.aborted) throw new DOMException('aborted', 'AbortError');
      await Promise.resolve();
      while (holders.has(name)) await abortable(holders.get(name)!);
      if (signal?.aborted) throw new DOMException('aborted', 'AbortError');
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
    install() {
      Object.defineProperty(navigator, 'locks', { value: locks, configurable: true });
    },
    uninstall() {
      delete (navigator as unknown as Record<string, unknown>).locks;
    },
    /** Another tab takes the lock; resolves with its release once it holds it. */
    async holdElsewhere(name: string): Promise<() => void> {
      let release!: () => void;
      const done = new Promise<void>((r) => (release = r));
      let granted!: () => void;
      const held = new Promise<void>((r) => (granted = r));
      void locks.request(name, {}, async () => {
        granted();
        await done;
      });
      await held;
      return release;
    },
  };
}

const water: DueReminder = { habitId: 3, habitName: 'מים', reminderTime: '10:00', message: 'הגיע הזמן: מים' };

function wrapperFor(options: ProviderOptions) {
  return function Wrapper({ children }: { children: ReactNode }) {
    return <Providers options={options}>{children}</Providers>;
  };
}

beforeEach(() => {
  __resetStorePackageForTests();
  invokeMock.mockReset();
  pluginMock.mockReset().mockResolvedValue(false);
  vi.mocked(platform.isTauri).mockReset().mockReturnValue(false);
  vi.mocked(api.habits.dueReminders).mockReset().mockResolvedValue([]);
});

afterEach(() => {
  __resetStorePackageForTests();
});

describe('showReminderNotification', () => {
  describe('Microsoft Store (MSIX) version', () => {
    it('sends the toast through the shell and never through the plugin', async () => {
      desktopShell('shown');
      await expect(showReminderNotification('Reminder', 'Drink water')).resolves.toBe(true);
      expect(invokeMock).toHaveBeenCalledWith(STORE_NOTIFICATION_COMMAND, { title: 'Reminder', body: 'Drink water' });
      expect(pluginMock).not.toHaveBeenCalled();

      // Every further reminder takes the same way.
      await expect(showReminderNotification('Reminder', 'Stretch')).resolves.toBe(true);
      expect(invokeMock).toHaveBeenCalledTimes(2);
      expect(pluginMock).not.toHaveBeenCalled();
    });

    it.each(['disabled', 'failed'] as const)('asks for the in-app toast when the shell answers "%s"', async (answer) => {
      desktopShell(answer);
      await expect(showReminderNotification('Reminder', 'Drink water')).resolves.toBe(false);
      // The plugin would report success for a toast Windows never shows.
      expect(pluginMock).not.toHaveBeenCalled();
    });

    it('asks for the in-app toast when the command itself fails or answers something unknown', async () => {
      desktopShell(new Error('ipc closed'));
      await expect(showReminderNotification('Reminder', 'Drink water')).resolves.toBe(false);
      expect(pluginMock).not.toHaveBeenCalled();

      desktopShell('maybe' as StoreNotificationResult);
      await expect(showReminderNotification('Reminder', 'Drink water')).resolves.toBe(false);
      expect(pluginMock).not.toHaveBeenCalled();

      // Nothing was learnt from the failures: the shell is asked again and can still answer.
      desktopShell('shown');
      await expect(showReminderNotification('Reminder', 'Drink water')).resolves.toBe(true);
    });
  });

  describe('downloaded desktop version (not packaged)', () => {
    it('uses the notification plugin as before and asks the shell only once', async () => {
      desktopShell('not-packaged');
      pluginMock.mockResolvedValue(true);

      await expect(showReminderNotification('Reminder', 'Drink water')).resolves.toBe(true);
      expect(invokeMock).toHaveBeenCalledTimes(1);
      expect(pluginMock).toHaveBeenCalledWith('Reminder', 'Drink water');

      await expect(showReminderNotification('Reminder', 'Stretch')).resolves.toBe(true);
      expect(invokeMock).toHaveBeenCalledTimes(1);
      expect(pluginMock).toHaveBeenLastCalledWith('Reminder', 'Stretch');
      expect(pluginMock).toHaveBeenCalledTimes(2);
    });

    it("passes the plugin's own answer on (no permission: the in-app toast)", async () => {
      desktopShell('not-packaged');
      pluginMock.mockResolvedValue(false);
      await expect(showReminderNotification('Reminder', 'Drink water')).resolves.toBe(false);
      expect(pluginMock).toHaveBeenCalledTimes(1);
    });
  });

  describe('browser', () => {
    it('never talks to a shell', async () => {
      pluginMock.mockResolvedValue(true);
      await expect(showReminderNotification('Reminder', 'Drink water')).resolves.toBe(true);
      expect(invokeMock).not.toHaveBeenCalled();
      expect(pluginMock).toHaveBeenCalledWith('Reminder', 'Drink water');
    });
  });
});

describe('useReminders', () => {
  it('Store version: a reminder Windows does not show appears as an in-app toast', async () => {
    desktopShell('disabled');
    vi.mocked(api.habits.dueReminders).mockResolvedValueOnce([water]);
    renderHook(() => useReminders(), { wrapper: wrapperFor({ auth: 'authenticated' }) });

    expect(await screen.findByText(water.message)).toBeInTheDocument();
    expect(invokeMock).toHaveBeenCalledWith(STORE_NOTIFICATION_COMMAND, { title: T.reminderTitle, body: water.message });
    expect(pluginMock).not.toHaveBeenCalled();
  });

  it('Store version: a reminder Windows shows is not repeated inside the app', async () => {
    desktopShell('shown');
    vi.mocked(api.habits.dueReminders).mockResolvedValueOnce([water]);
    renderHook(() => useReminders(), { wrapper: wrapperFor({ auth: 'authenticated' }) });

    await waitFor(() => expect(invokeMock).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(api.habits.dueReminders).toHaveBeenCalledTimes(1));
    expect(screen.queryByText(water.message)).not.toBeInTheDocument();
    expect(pluginMock).not.toHaveBeenCalled();
  });

  it('downloaded version: the plugin shows the reminder, as before', async () => {
    desktopShell('not-packaged');
    pluginMock.mockResolvedValue(true);
    vi.mocked(api.habits.dueReminders).mockResolvedValueOnce([water]);
    renderHook(() => useReminders(), { wrapper: wrapperFor({ auth: 'authenticated' }) });

    await waitFor(() => expect(pluginMock).toHaveBeenCalledWith(T.reminderTitle, water.message));
    expect(screen.queryByText(water.message)).not.toBeInTheDocument();
  });

  it('does not poll when signed out or when reminders are turned off', async () => {
    renderHook(() => useReminders(), { wrapper: wrapperFor({ auth: 'anonymous' }) });
    renderHook(() => useReminders(), { wrapper: wrapperFor({ auth: 'authenticated', settings: { remindersEnabled: false } }) });
    await Promise.resolve();
    expect(api.habits.dueReminders).not.toHaveBeenCalled();
    expect(invokeMock).not.toHaveBeenCalled();
  });
});

// -------------------------------------------------------------------------------------------------
// Calendar events on the computer and in the browser: the same minute tick checks the coming events
// on the device (calendar-event-reminders.ts) and shows each reminder once, through the same way as
// a habit reminder.
// -------------------------------------------------------------------------------------------------

const MINUTE = 60_000;
const NAMED_TITLE = () => tr('calendar.event.notify.title');
const namedBody = (ev: CalendarEvent) => tr('calendar.event.notify.named', { name: ev.name, date: formatLongDate(ev.date), time: formatClock(ev.startTime) });

/** An event of 3 December 2026 at 10:00 with "an hour before" (moment 09:00), saved on 1 December. */
function calEvent(id: number, overrides: Partial<CalendarEvent> = {}): CalendarEvent {
  return {
    id,
    date: '2026-12-03',
    name: `Dentist ${id}`,
    description: 'a private note that is never shown',
    startTime: '10:00',
    endTime: null,
    reminder: '1h',
    createdAt: '2026-12-01T08:00:00.000Z',
    updatedAt: '2026-12-01T08:00:00.000Z',
    ...overrides,
  };
}

describe('useReminders: calendar events on the computer and in the browser', () => {
  let stored: CalendarEvent[];

  /** Lets the tick's chain of promises run (the fake clock moves 1 ms per step). */
  const settle = async () => {
    for (let i = 0; i < 10; i += 1) await act(async () => void (await vi.advanceTimersByTimeAsync(1)));
  };
  /** Moves the clock by whole minutes, one tick at a time. */
  const minutes = async (n: number) => {
    for (let i = 0; i < n; i += 1) {
      await act(async () => void (await vi.advanceTimersByTimeAsync(MINUTE)));
      await settle();
    }
  };
  const shownBodies = () => pluginMock.mock.calls.filter(([title]) => title === NAMED_TITLE()).map(([, body]) => body);
  const mount = (options: ProviderOptions = { auth: 'authenticated' }) => renderHook(() => useReminders(), { wrapper: wrapperFor(options) });

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date'] });
    vi.setSystemTime(new Date(2026, 11, 3, 8, 58, 30));
    __resetCalEventFiredMemoryForTests();
    localStorage.clear();
    __resetSyncStatusForTests();
    pluginMock.mockResolvedValue(true);
    stored = [calEvent(7)];
    vi.mocked(api.calendar.events).mockReset().mockImplementation(async () => stored.map((e) => ({ ...e })));
    act(() => setServerInfo(fakeServerInfo({ calendarEvents: 1 })));
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    act(() => __resetConnectionForTests());
  });

  it('shows the reminder once at its moment, with the title and the named text - never the description', async () => {
    mount();
    await settle();
    const window = calEventsReminderWindow();
    expect(api.calendar.events).toHaveBeenCalledWith(window.from, window.to);
    expect(shownBodies()).toEqual([]);

    await minutes(2); // 09:00:30
    expect(shownBodies()).toEqual([namedBody(stored[0])]);
    expect(pluginMock).toHaveBeenCalledWith(NAMED_TITLE(), namedBody(stored[0]));
    expect(shownBodies()[0]).not.toContain('private note');

    await minutes(10);
    expect(shownBodies()).toHaveLength(1);
  });

  it('the in-app message is the fallback when no system notification can be shown', async () => {
    pluginMock.mockResolvedValue(false);
    vi.setSystemTime(new Date(2026, 11, 3, 9, 5));
    mount();
    await settle();
    expect(screen.getByText(namedBody(stored[0]))).toBeInTheDocument();
  });

  it('the catch-up: a moment that passed while the diary was closed is shown at the opening, as long as the event has not started', async () => {
    vi.setSystemTime(new Date(2026, 11, 3, 9, 59));
    mount();
    await settle();
    expect(shownBodies()).toEqual([namedBody(stored[0])]);
  });

  it('never at or after the start', async () => {
    vi.setSystemTime(new Date(2026, 11, 3, 10, 0));
    mount();
    await settle();
    await minutes(3);
    expect(api.calendar.events).toHaveBeenCalled();
    expect(shownBodies()).toEqual([]);
  });

  it('never for "none", and never when the moment had already passed at the last save', async () => {
    stored = [calEvent(1, { reminder: 'none' }), calEvent(2, { updatedAt: new Date(2026, 11, 3, 9, 0).toISOString() }), calEvent(3, { updatedAt: new Date(2026, 11, 3, 9, 30).toISOString() })];
    vi.setSystemTime(new Date(2026, 11, 3, 9, 45));
    mount();
    await settle();
    await minutes(2);
    expect(shownBodies()).toEqual([]);
  });

  it('no second time across a remount (a reload, another tab): the fired set is kept per account', async () => {
    vi.setSystemTime(new Date(2026, 11, 3, 9, 10));
    const first = mount();
    await settle();
    expect(shownBodies()).toHaveLength(1);
    first.unmount();

    __resetCalEventFiredMemoryForTests(); // a reload: only the browser's storage remains
    mount();
    await settle();
    await minutes(2);
    expect(shownBodies()).toHaveLength(1);
    expect(JSON.parse(localStorage.getItem(calEventFiredStorageKey(sampleUser.id)) ?? '[]')).toEqual(['i:7:2026-12-03T10:00:1h']);

    // Another account of this browser has its own set: its event 7 is another event.
    __resetCalEventFiredMemoryForTests();
    mount({ auth: 'authenticated', user: { ...sampleUser, id: 'u2' } });
    await settle();
    expect(shownBodies()).toHaveLength(2);
  });

  it('two reminders due in one tick: one that another tab claimed while this tab waited for the lock is not shown a second time', async () => {
    const locks = stubWebLocks();
    locks.install();
    try {
      stored = [calEvent(7), calEvent(8, { startTime: '10:05' })];
      vi.setSystemTime(new Date(2026, 11, 3, 9, 10));
      // Another tab of this browser holds the lock, claims the second reminder and writes its key.
      const release = await locks.holdElsewhere(calEventFiredStorageKey(sampleUser.id));
      mount();
      await settle();
      expect(shownBodies()).toEqual([]); // waiting for the lock
      localStorage.setItem(calEventFiredStorageKey(sampleUser.id), JSON.stringify(['i:8:2026-12-03T10:05:1h']));
      release();
      await settle();
      await minutes(1);
      expect(shownBodies()).toEqual([namedBody(stored[0])]);
    } finally {
      locks.uninstall();
    }
  });

  it('the storage throwing: still shown once, and the copy in memory keeps it from a second time after a remount', async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    vi.setSystemTime(new Date(2026, 11, 3, 9, 10));
    const first = mount();
    await settle();
    expect(shownBodies()).toHaveLength(1);
    first.unmount();
    mount();
    await settle();
    await minutes(1);
    expect(shownBodies()).toHaveLength(1);
  });

  it('an edit of the time (or of the choice) can fire again; an unchanged event cannot; a deleted one does not', async () => {
    stored = [calEvent(7), calEvent(8, { startTime: '11:00' })];
    vi.setSystemTime(new Date(2026, 11, 3, 9, 5));
    mount();
    await settle();
    expect(shownBodies()).toEqual([namedBody(stored[0])]);

    // 09:06: event 7 moved to 10:30 (moment 09:30, after this save); event 8 deleted.
    stored = [calEvent(7, { startTime: '10:30', updatedAt: new Date(2026, 11, 3, 9, 6).toISOString() })];
    act(() => bumpDataVersion());
    await minutes(1);
    expect(shownBodies()).toHaveLength(1);
    await minutes(24); // 09:30:00 and a little
    expect(shownBodies()).toEqual([namedBody(calEvent(7)), namedBody(stored[0])]);
    await minutes(40);
    expect(shownBodies()).toHaveLength(2);
  });

  it('an id that moved from the local -1 to the server id 12 is the same event: not shown again', async () => {
    // The engine's id map: -1 is the create with client id X (shown while it waits, no client id on the record).
    const X = '00000000-0000-4000-8000-0000000000aa';
    const clientIdOf = vi.spyOn(offline, 'clientIdOf');
    clientIdOf.mockImplementation((id: number) => (id === -1 ? X : null));
    stored = [calEvent(-1)];
    vi.setSystemTime(new Date(2026, 11, 3, 9, 5));
    mount();
    await settle();
    expect(shownBodies()).toHaveLength(1);

    // The upload answered: the list shows the event under 12, with the client id of its create.
    clientIdOf.mockImplementation((id: number) => (id === -1 || id === 12 ? X : null));
    stored = [calEvent(12, { clientId: X })];
    act(() => bumpDataVersion());
    await minutes(3);
    expect(shownBodies()).toHaveLength(1);

    // Another event of the server with another id is not hidden by it.
    stored = [calEvent(12), calEvent(13)];
    act(() => bumpDataVersion());
    await minutes(1);
    expect(shownBodies()).toHaveLength(2);
  });

  it('round 3, item A: the first tick runs before any engine exists - a key kept under the client id counts for the server id', async () => {
    // No engine yet (AuthContext starts it in an effect, asynchronously): the real offline.clientIdOf answers null,
    // and the server lists the event under its server id with the client id of the create that made it.
    expect(offline.isActive()).toBe(false);
    expect(offline.clientIdOf(-1)).toBeNull();
    localStorage.setItem(calEventFiredStorageKey(sampleUser.id), JSON.stringify(['c:00000000-0000-4000-8000-00000000000a:2026-12-03T10:00:1h']));
    stored = [calEvent(12, { clientId: '00000000-0000-4000-8000-00000000000a' })];
    vi.setSystemTime(new Date(2026, 11, 3, 9, 10));
    mount();
    await settle();
    await minutes(2);
    expect(api.calendar.events).toHaveBeenCalled();
    expect(shownBodies()).toEqual([]);
    // The set converged: the server id's key was added next to the client id's.
    expect(JSON.parse(localStorage.getItem(calEventFiredStorageKey(sampleUser.id)) ?? '[]')).toEqual([
      'c:00000000-0000-4000-8000-00000000000a:2026-12-03T10:00:1h',
      'i:12:2026-12-03T10:00:1h',
    ]);
  });

  it('round 3, item A: the list is read again as soon as the engine became active since it was read', async () => {
    const active = vi.spyOn(offline, 'isActive').mockReturnValue(false);
    mount();
    await settle();
    expect(api.calendar.events).toHaveBeenCalledTimes(1);
    await minutes(1);
    expect(api.calendar.events).toHaveBeenCalledTimes(1);
    active.mockReturnValue(true); // the engine's start finished: a change waiting on this device is in the next answer
    await minutes(1);
    expect(api.calendar.events).toHaveBeenCalledTimes(2);
    await minutes(1);
    expect(api.calendar.events).toHaveBeenCalledTimes(2);
  });

  it('reads the list again after five minutes, or at once when the data version moved', async () => {
    mount();
    await settle();
    expect(api.calendar.events).toHaveBeenCalledTimes(1);
    await minutes(4);
    expect(api.calendar.events).toHaveBeenCalledTimes(1);
    await minutes(1);
    expect(api.calendar.events).toHaveBeenCalledTimes(2);
    act(() => bumpDataVersion());
    await minutes(1);
    expect(api.calendar.events).toHaveBeenCalledTimes(3);
  });

  it('nothing while the account switch is off, signed out or locked', async () => {
    vi.setSystemTime(new Date(2026, 11, 3, 9, 10));
    mount({ auth: 'authenticated', settings: { remindersEnabled: false } });
    mount({ auth: 'anonymous' });
    mount({ auth: 'authenticated', lock: { locked: true } });
    await settle();
    await minutes(2);
    expect(shownBodies()).toEqual([]);
    expect(api.calendar.events).not.toHaveBeenCalled();
  });

  it('a lock made in another tab: a 423 in a tick (before this tab has rendered the lock) stops the events part of that tick', async () => {
    // The api client dispatches LOCKED_EVENT on every 423; LockProvider's state follows only at the next render.
    const locked423 = () => {
      window.dispatchEvent(new CustomEvent(LOCKED_EVENT));
      return Promise.reject(new ApiClientError(423, { code: 'LOCKED', message: 'locked' }));
    };
    mount(); // the fake lock never changes: the tab has not rendered the lock yet
    await settle(); // the list is read at 08:58:30
    vi.mocked(api.habits.dueReminders).mockImplementation(locked423);
    await minutes(2); // the tick of 09:00:30: the habit poll answers 423, the reminder is due
    expect(shownBodies()).toEqual([]);

    // The events read itself answering 423 (read again: the data version moved): the list read before is not shown either.
    vi.mocked(api.habits.dueReminders).mockReset().mockResolvedValue([]);
    vi.mocked(api.calendar.events).mockImplementation(locked423);
    act(() => bumpDataVersion());
    await minutes(1);
    expect(shownBodies()).toEqual([]);
    expect(localStorage.getItem(calEventFiredStorageKey(sampleUser.id))).toBeNull();

    // No 423 any more and the tab not locked (a guest, a lock that did not take): the flag does not stick.
    vi.mocked(api.calendar.events).mockImplementation(async () => stored.map((e) => ({ ...e })));
    await minutes(1);
    expect(shownBodies()).toEqual([namedBody(stored[0])]);
  });

  it('a server without calendar events, or one whose info is not known yet: no events read, the habits as always', async () => {
    act(() => setServerInfo(fakeServerInfo({ calendarEvents: undefined })));
    vi.setSystemTime(new Date(2026, 11, 3, 9, 10));
    vi.mocked(api.habits.dueReminders).mockResolvedValue([water]);
    mount();
    await settle();
    act(() => setServerInfo(null));
    await minutes(1);
    expect(api.calendar.events).not.toHaveBeenCalled();
    expect(shownBodies()).toEqual([]);
    expect(pluginMock).toHaveBeenCalledWith(T.reminderTitle, water.message);
  });

  it('a server that turns out to lack calendar events (a rollback): what was read before is not shown', async () => {
    mount();
    await settle();
    expect(api.calendar.events).toHaveBeenCalledTimes(1); // read at 08:58, nothing due yet
    act(() => setServerInfo(fakeServerInfo({ calendarEvents: undefined })));
    await minutes(4); // 09:02
    expect(shownBodies()).toEqual([]);
    expect(api.calendar.events).toHaveBeenCalledTimes(1);
  });

  it('an error of the events read (also 423 while locked) is swallowed and never disturbs the habit poll', async () => {
    vi.mocked(api.calendar.events).mockRejectedValue(new ApiClientError(423, { code: 'LOCKED', message: 'locked' }));
    vi.mocked(api.habits.dueReminders).mockResolvedValueOnce([water]).mockResolvedValue([]);
    mount();
    await settle();
    expect(pluginMock).toHaveBeenCalledWith(T.reminderTitle, water.message);
    await minutes(2);
    // The habits are asked every minute as before; the events are tried again at every tick.
    expect(api.habits.dueReminders).toHaveBeenCalledTimes(3);
    expect(api.calendar.events).toHaveBeenCalledTimes(3);

    // Once the read works again, the reminder is shown.
    vi.mocked(api.calendar.events).mockImplementation(async () => stored.map((e) => ({ ...e })));
    await minutes(1);
    expect(shownBodies()).toEqual([namedBody(stored[0])]);
  });

  it('an events read that hangs never makes the habit poll skip a minute, and is not started a second time meanwhile', async () => {
    vi.mocked(api.calendar.events).mockImplementation(() => new Promise<CalendarEvent[]>(() => undefined));
    mount();
    await settle();
    await minutes(3);
    expect(api.habits.dueReminders).toHaveBeenCalledTimes(4);
    expect(api.calendar.events).toHaveBeenCalledTimes(1);
  });

  it('a habit reminder and an event reminder in the same minute: both shown, the habit first and with its own words', async () => {
    vi.setSystemTime(new Date(2026, 11, 3, 9, 1));
    vi.mocked(api.habits.dueReminders).mockResolvedValueOnce([water]).mockResolvedValue([]);
    mount();
    await settle();
    expect(pluginMock.mock.calls).toEqual([
      [T.reminderTitle, water.message],
      [NAMED_TITLE(), namedBody(stored[0])],
    ]);
  });

  // -----------------------------------------------------------------------------------------------
  // Round 3, item C: the in-app message of an event's reminder stays until the person closes it; a
  // locked or left diary shows none, and the reminder comes again while the event has not started.
  // -----------------------------------------------------------------------------------------------

  describe('the in-app message of an event (round 3, item C)', () => {
    const KEY = 'i:7:2026-12-03T10:00:1h';
    const storedKeys = (): string[] => JSON.parse(localStorage.getItem(calEventFiredStorageKey(sampleUser.id)) ?? '[]');
    const messages = () => screen.queryAllByText(namedBody(calEvent(7)));
    const closeByHand = () => {
      const toast = messages()[0].closest('[data-testid="toast"]') as HTMLElement;
      act(() => void fireEvent.click(within(toast).getByRole('button', { name: T.closeMessage })));
    };
    /** Mounts with options that a later `rerender()` reads again (the lock, the switch). */
    const mountLive = (options: ProviderOptions) => renderHook(() => useReminders(), { wrapper: wrapperFor(options) });

    beforeEach(() => {
      pluginMock.mockResolvedValue(false); // no permission: the in-app message
      vi.setSystemTime(new Date(2026, 11, 3, 9, 10));
    });

    it('has no time limit (it is opened as persistent); a habit\'s message keeps its 8 seconds', async () => {
      vi.mocked(api.habits.dueReminders).mockResolvedValueOnce([water]).mockResolvedValue([]);
      mount();
      await settle();
      expect(screen.getByText(water.message)).toBeInTheDocument();
      expect(messages()).toHaveLength(1);
      await act(async () => void (await vi.advanceTimersByTimeAsync(8000)));
      expect(screen.queryByText(water.message)).not.toBeInTheDocument();
      expect(messages()).toHaveLength(1);
      await minutes(10);
      expect(messages()).toHaveLength(1); // still there, and never twice
      expect(storedKeys()).toEqual([KEY]);
    });

    it('a lock withdraws it (gone, its keys out of the set), nothing while locked, once again after the unlock; closed by the person it never returns', async () => {
      const options: ProviderOptions = { auth: 'authenticated', lock: { locked: false } };
      const { rerender } = mountLive(options);
      await settle();
      expect(messages()).toHaveLength(1);

      options.lock = { locked: true };
      rerender();
      await settle();
      expect(messages()).toHaveLength(0);
      expect(storedKeys()).toEqual([]);
      await minutes(3);
      expect(messages()).toHaveLength(0);

      options.lock = { locked: false };
      rerender();
      await minutes(1);
      expect(messages()).toHaveLength(1);
      expect(storedKeys()).toEqual([KEY]);
      await minutes(2);
      expect(messages()).toHaveLength(1);

      // The person closes it: shown for good - a lock and an unlock do not bring it back.
      closeByHand();
      await settle();
      expect(messages()).toHaveLength(0);
      options.lock = { locked: true };
      rerender();
      await settle();
      options.lock = { locked: false };
      rerender();
      await minutes(3);
      expect(messages()).toHaveLength(0);
      expect(storedKeys()).toEqual([KEY]);
    });

    it('withdrawn at a lock, not shown again after the unlock when the event has started meanwhile', async () => {
      vi.setSystemTime(new Date(2026, 11, 3, 9, 58));
      const options: ProviderOptions = { auth: 'authenticated', lock: { locked: false } };
      const { rerender } = mountLive(options);
      await settle();
      expect(messages()).toHaveLength(1);
      options.lock = { locked: true };
      rerender();
      await minutes(3); // 10:01
      options.lock = { locked: false };
      rerender();
      await minutes(2);
      expect(messages()).toHaveLength(0);
    });

    it('a 423 (LOCKED_EVENT, before this tab has rendered the lock) withdraws it at once', async () => {
      mount();
      await settle();
      expect(messages()).toHaveLength(1);
      act(() => void window.dispatchEvent(new CustomEvent(LOCKED_EVENT)));
      expect(messages()).toHaveLength(0);
      expect(storedKeys()).toEqual([]);
    });

    it('the switch turned off and on again before the start: withdrawn, then shown again once', async () => {
      const options: ProviderOptions = { auth: 'authenticated', settings: { remindersEnabled: true } };
      const { rerender } = mountLive(options);
      await settle();
      expect(messages()).toHaveLength(1);
      options.settings = { remindersEnabled: false };
      rerender();
      await settle();
      expect(messages()).toHaveLength(0);
      expect(storedKeys()).toEqual([]);
      options.settings = { remindersEnabled: true };
      rerender();
      await settle();
      await minutes(2);
      expect(messages()).toHaveLength(1);
    });

    it('closed by the person in the same step as the switch goes off: shown for good, the switch on again does not bring it back', async () => {
      // One act(): React runs the poll effect's cleanup (the withdraw) before the toast list's effect, so the
      // withdraw itself sees the message gone and must keep its keys (`closedByPerson`). A close together with
      // a LOCKED_EVENT does not reach that guard: the withdraw then still reads the old toast list.
      const options: ProviderOptions = { auth: 'authenticated', settings: { remindersEnabled: true } };
      const { rerender } = mountLive(options);
      await settle();
      expect(messages()).toHaveLength(1);
      const toast = messages()[0].closest('[data-testid="toast"]') as HTMLElement;
      act(() => {
        fireEvent.click(within(toast).getByRole('button', { name: T.closeMessage }));
        options.settings = { remindersEnabled: false };
        rerender();
      });
      await settle();
      expect(messages()).toHaveLength(0);
      expect(storedKeys()).toEqual([KEY]);
      options.settings = { remindersEnabled: true };
      rerender();
      await settle();
      await minutes(3);
      expect(messages()).toHaveLength(0);
      expect(storedKeys()).toEqual([KEY]);
    });

    it('the session ends or the hook unmounts: withdrawn', async () => {
      const options: ProviderOptions = { auth: 'authenticated' };
      const { rerender, unmount } = mountLive(options);
      await settle();
      expect(messages()).toHaveLength(1);
      options.auth = 'anonymous';
      rerender();
      await settle();
      expect(messages()).toHaveLength(0);
      expect(storedKeys()).toEqual([]);
      options.auth = 'authenticated';
      rerender();
      await settle();
      expect(messages()).toHaveLength(1);
      unmount();
      expect(storedKeys()).toEqual([]);
    });

    it('pagehide: the message goes and its keys are out; the next opening shows it again, once', async () => {
      const first = mount();
      await settle();
      expect(messages()).toHaveLength(1);
      act(() => void window.dispatchEvent(new Event('pagehide')));
      expect(messages()).toHaveLength(0);
      expect(storedKeys()).toEqual([]);
      first.unmount();
      __resetCalEventFiredMemoryForTests(); // a reload: only the browser's storage remains
      mount();
      await settle();
      await minutes(2);
      expect(messages()).toHaveLength(1);
    });

    it('pagehide with the Web Lock present: a removal still waiting for the lock is written at once', async () => {
      const locks = stubWebLocks();
      locks.install();
      try {
        const options: ProviderOptions = { auth: 'authenticated', lock: { locked: false } };
        const { rerender } = mountLive(options);
        await settle();
        await act(async () => void (await vi.advanceTimersByTimeAsync(1000))); // the claim's hold is over
        expect(messages()).toHaveLength(1);
        const release = await locks.holdElsewhere(calEventFiredStorageKey(sampleUser.id));
        options.lock = { locked: true };
        rerender();
        await settle();
        expect(messages()).toHaveLength(0);
        expect(storedKeys()).toEqual([KEY]); // waiting for the lock
        act(() => void window.dispatchEvent(new Event('pagehide')));
        expect(storedKeys()).toEqual([]);
        release();
      } finally {
        locks.uninstall();
      }
    });

    it('a reminder the SYSTEM took is final: never withdrawn', async () => {
      pluginMock.mockResolvedValue(true);
      const options: ProviderOptions = { auth: 'authenticated', lock: { locked: false } };
      const { rerender, unmount } = mountLive(options);
      await settle();
      expect(shownBodies()).toHaveLength(1);
      options.lock = { locked: true };
      rerender();
      await settle();
      act(() => void window.dispatchEvent(new Event('pagehide')));
      options.lock = { locked: false };
      rerender();
      await minutes(3);
      unmount();
      expect(shownBodies()).toHaveLength(1);
      expect(storedKeys()).toEqual([KEY]);
    });

    it('two claimed in one tick, a 423 while the system shows the first: the first is final, the second is not shown and not kept', async () => {
      stored = [calEvent(7), calEvent(8, { startTime: '10:05' })];
      pluginMock.mockImplementation(async () => {
        window.dispatchEvent(new CustomEvent(LOCKED_EVENT));
        return true;
      });
      mount();
      await settle();
      expect(shownBodies()).toEqual([namedBody(stored[0])]);
      expect(storedKeys()).toEqual([KEY]);
    });

    it('after the unlock it comes again at once, not only at the next minute', async () => {
      const options: ProviderOptions = { auth: 'authenticated', lock: { locked: false } };
      const { rerender } = mountLive(options);
      await settle();
      expect(messages()).toHaveLength(1);
      options.lock = { locked: true };
      rerender();
      await settle();
      expect(messages()).toHaveLength(0);
      options.lock = { locked: false };
      rerender();
      await settle(); // no minute has passed
      expect(messages()).toHaveLength(1);
      await minutes(2);
      expect(messages()).toHaveLength(1);
    });

    it('a language change drops the open message: it is not counted as closed - it comes again, once, in the new language', async () => {
      mount();
      await settle();
      expect(messages()).toHaveLength(1);
      act(() => setCurrentLocale('en'));
      await settle();
      expect(messages()).toHaveLength(1); // namedBody now reads the English text
      expect(screen.getAllByTestId('toast')).toHaveLength(1);
      expect(storedKeys()).toEqual([KEY]);
      await minutes(3);
      expect(screen.getAllByTestId('toast')).toHaveLength(1);
    });

    it('a message the person closed does not come back after a language change', async () => {
      mount();
      await settle();
      closeByHand();
      await settle();
      act(() => setCurrentLocale('en'));
      await settle();
      await minutes(3);
      expect(screen.queryAllByTestId('toast')).toHaveLength(0);
      expect(storedKeys()).toEqual([KEY]);
    });

    it('another account: the previous account\'s message goes and its keys are out of its set', async () => {
      const options: ProviderOptions = { auth: 'authenticated', user: sampleUser };
      const { rerender } = mountLive(options);
      await settle();
      expect(messages()).toHaveLength(1);
      options.user = { ...sampleUser, id: 'u2' };
      rerender();
      await settle();
      expect(messages()).toHaveLength(0);
      expect(storedKeys()).toEqual([]);
    });

    it('a 423 for a guest (it locks nothing, as LockContext says) leaves the message alone', async () => {
      mount({ auth: 'authenticated', user: { ...sampleUser, guest: true } });
      await settle();
      expect(messages()).toHaveLength(1);
      act(() => void window.dispatchEvent(new CustomEvent(LOCKED_EVENT)));
      await settle();
      expect(messages()).toHaveLength(1);
      expect(storedKeys()).toEqual([KEY]);
    });

    describe('the identities taken out at a withdrawal', () => {
      const X = '00000000-0000-4000-8000-0000000000aa';
      const toasts = () => screen.queryAllByTestId('toast');
      const rest = '2026-12-03T10:00:1h';

      it('every identity the list shows: shown under -1 (c:X), the list re-read as 12 converges i:12, a lock takes both out', async () => {
        vi.spyOn(offline, 'clientIdOf').mockImplementation((id: number) => (id === -1 || id === 12 ? X : null));
        stored = [calEvent(-1, { name: 'Dentist' })];
        const options: ProviderOptions = { auth: 'authenticated', lock: { locked: false } };
        const { rerender } = mountLive(options);
        await settle();
        expect(toasts()).toHaveLength(1);
        expect(storedKeys()).toEqual([`c:${X}:${rest}`]);
        stored = [calEvent(12, { name: 'Dentist', clientId: X })];
        act(() => bumpDataVersion());
        await minutes(1);
        expect([...storedKeys()].sort()).toEqual([`c:${X}:${rest}`, `i:12:${rest}`]);
        expect(toasts()).toHaveLength(1);
        options.lock = { locked: true };
        rerender();
        await settle();
        expect(storedKeys()).toEqual([]);
        options.lock = { locked: false };
        rerender();
        await minutes(1);
        expect(toasts()).toHaveLength(1);
      });

      it('the server id the device knows for the local id: another tab converged i:12 while this tab still lists -1', async () => {
        vi.spyOn(offline, 'clientIdOf').mockImplementation((id: number) => (id === -1 ? X : null));
        vi.spyOn(offline, 'serverIdOf').mockImplementation((id: number) => (id === -1 ? 12 : id > 0 ? id : null));
        stored = [calEvent(-1, { name: 'Dentist' })];
        const options: ProviderOptions = { auth: 'authenticated', lock: { locked: false } };
        const { rerender } = mountLive(options);
        await settle();
        expect(toasts()).toHaveLength(1);
        // The other tab's list shows 12 (client id X): its tick added i:12 next to c:X.
        localStorage.setItem(calEventFiredStorageKey(sampleUser.id), JSON.stringify([`c:${X}:${rest}`, `i:12:${rest}`]));
        options.lock = { locked: true };
        rerender();
        await settle();
        expect(storedKeys()).toEqual([]);
        // After the unlock this tab lists the event as 12: it is shown again, once.
        vi.spyOn(offline, 'clientIdOf').mockImplementation((id: number) => (id === -1 || id === 12 ? X : null));
        stored = [calEvent(12, { name: 'Dentist', clientId: X })];
        act(() => bumpDataVersion());
        options.lock = { locked: false };
        rerender();
        await minutes(2);
        expect(toasts()).toHaveLength(1);
      });
    });

    it('locked between the claim and the showing: not shown, and not kept as shown', async () => {
      // The system is asked first; while it answers, a 423 says the diary is locked (another tab locked it).
      pluginMock.mockImplementation(async () => {
        window.dispatchEvent(new CustomEvent(LOCKED_EVENT));
        return false;
      });
      mount();
      await settle();
      expect(pluginMock).toHaveBeenCalledWith(NAMED_TITLE(), namedBody(calEvent(7)));
      expect(messages()).toHaveLength(0);
      expect(storedKeys()).toEqual([]);
    });
  });
});
