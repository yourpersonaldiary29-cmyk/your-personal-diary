/**
 * Habit reminders: which way a reminder takes to the screen.
 *  - Microsoft Store (MSIX) version: the shell command `show_store_notification` sends the toast;
 *    when Windows did not take it the reminder is shown inside the app.
 *  - Downloaded desktop version (NSIS / MSI): the notification plugin, exactly as before.
 *  - Browser: the Notification API through `showSystemNotification`, exactly as before.
 */
import type { ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, renderHook, screen, waitFor } from '@testing-library/react';
import { invoke } from '@tauri-apps/api/core';
import type { CalendarEvent, DueReminder } from '@shared/types';
import * as api from '@/api';
import { __resetConnectionForTests, ApiClientError, setServerInfo } from '@/api';
import { LOCKED_EVENT } from '@/api/client';
import { T } from '@/constants/texts';
import { tr } from '@/i18n/runtime';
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
    expect(JSON.parse(localStorage.getItem(calEventFiredStorageKey(sampleUser.id)) ?? '[]')).toEqual(['7:2026-12-03T10:00:1h']);

    // Another account of this browser has its own set: its event 7 is another event.
    __resetCalEventFiredMemoryForTests();
    mount({ auth: 'authenticated', user: { ...sampleUser, id: 'u2' } });
    await settle();
    expect(shownBodies()).toHaveLength(2);
  });

  it('two reminders due in one tick: one that another tab shows while the first is being shown is not shown a second time', async () => {
    stored = [calEvent(7), calEvent(8, { startTime: '10:05' })];
    vi.setSystemTime(new Date(2026, 11, 3, 9, 10));
    pluginMock.mockImplementation(async (_title, body) => {
      // While this tab shows the first one, another tab of this browser shows the second and writes its key.
      if (body === namedBody(stored[0])) localStorage.setItem(calEventFiredStorageKey(sampleUser.id), JSON.stringify(['8:2026-12-03T10:05:1h']));
      return true;
    });
    mount();
    await settle();
    await minutes(1);
    expect(shownBodies()).toEqual([namedBody(stored[0])]);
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
    const serverIdOf = vi.spyOn(offline, 'serverIdOf');
    serverIdOf.mockImplementation((id: number) => (id === -1 ? null : id > 0 ? id : null));
    stored = [calEvent(-1)];
    vi.setSystemTime(new Date(2026, 11, 3, 9, 5));
    mount();
    await settle();
    expect(shownBodies()).toHaveLength(1);

    // The upload answered: the device now knows -1 is 12, and the list shows the event under 12.
    serverIdOf.mockImplementation((id: number) => (id === -1 ? 12 : id > 0 ? id : null));
    stored = [calEvent(12)];
    act(() => bumpDataVersion());
    await minutes(3);
    expect(shownBodies()).toHaveLength(1);

    // Another event of the server with another id is not hidden by it.
    stored = [calEvent(12), calEvent(13)];
    act(() => bumpDataVersion());
    await minutes(1);
    expect(shownBodies()).toHaveLength(2);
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
});
