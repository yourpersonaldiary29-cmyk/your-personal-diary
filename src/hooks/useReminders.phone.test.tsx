/**
 * Phone (Android app) branch of useReminders: the host plans system notifications; the in-app
 * polling runs only while the phone does not allow them. (The desktop / browser behaviour is in
 * useReminders.test.tsx and is unchanged.)
 */
import type { ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, renderHook, screen, waitFor } from '@testing-library/react';
import type { CalendarEvent } from '@shared/types';
import * as api from '@/api';
import { __resetConnectionForTests, setServerInfo } from '@/api';
import { tr } from '@/i18n/runtime';
import { fakeServerInfo } from '@/offline/test-utils/fake-sync-server';
import { Providers, type ProviderOptions } from '@/test/render';
import { formatClock, formatLongDate } from '@/utils/dates';
import { __resetCalEventFiredMemoryForTests } from './calendar-event-reminders';
import { askPhoneNotificationPermission, setPhoneReminders, useReminders, type PhoneNotificationPermission, type PhoneReminders } from './useReminders';

vi.mock('@/api', async (importOriginal) => {
  const { createApiMock } = await import('@/test/api-mock');
  return createApiMock(await importOriginal());
});

function fakePhone(permission: PhoneNotificationPermission) {
  const listeners = new Set<() => void>();
  const phone: PhoneReminders & { state: PhoneNotificationPermission; notify(): void } = {
    state: permission,
    notify: () => {
      for (const l of listeners) l();
    },
    permission: vi.fn(async () => phone.state),
    requestPermission: vi.fn(async () => phone.state),
    sync: vi.fn(async () => undefined),
    getShowNames: () => false,
    setShowNames: vi.fn(async () => undefined),
    subscribe: (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
  };
  return phone;
}

function wrapperFor(options: ProviderOptions) {
  return function Wrapper({ children }: { children: ReactNode }) {
    return <Providers options={options}>{children}</Providers>;
  };
}

describe('useReminders on the phone', () => {
  beforeEach(() => {
    vi.stubGlobal('__MOBILE__', true);
    vi.mocked(api.habits.dueReminders).mockReset().mockResolvedValue([]);
  });
  afterEach(() => {
    setPhoneReminders(null);
    vi.unstubAllGlobals();
  });

  it('tells the host to plan and does not poll while the system delivers the reminders', async () => {
    const phone = fakePhone('granted');
    setPhoneReminders(phone);
    renderHook(() => useReminders(), { wrapper: wrapperFor({ auth: 'authenticated', settings: { remindersEnabled: true } }) });
    await waitFor(() => expect(phone.sync).toHaveBeenCalledWith({ enabled: true }));
    await new Promise((r) => setTimeout(r, 20));
    expect(api.habits.dueReminders).not.toHaveBeenCalled();
  });

  it('decision 3: the phone that delivers notifications never reads the progress for late reminders', async () => {
    vi.mocked(api.habits.progress).mockClear();
    const phone = fakePhone('granted');
    setPhoneReminders(phone);
    renderHook(() => useReminders(), { wrapper: wrapperFor({ auth: 'authenticated', settings: { remindersEnabled: true } }) });
    await waitFor(() => expect(phone.sync).toHaveBeenCalledWith({ enabled: true }));
    await new Promise((r) => setTimeout(r, 20));
    expect(api.habits.dueReminders).not.toHaveBeenCalled();
    expect(api.habits.progress).not.toHaveBeenCalled();
  });

  it('polls as a fallback while notifications are not allowed, and stops once they are', async () => {
    const phone = fakePhone('denied');
    setPhoneReminders(phone);
    renderHook(() => useReminders(), { wrapper: wrapperFor({ auth: 'authenticated', settings: { remindersEnabled: true } }) });
    await waitFor(() => expect(api.habits.dueReminders).toHaveBeenCalled());

    phone.state = 'granted';
    vi.mocked(api.habits.dueReminders).mockClear();
    phone.notify();
    await waitFor(() => expect(phone.sync).toHaveBeenCalledTimes(2));
    await new Promise((r) => setTimeout(r, 20));
    expect(api.habits.dueReminders).not.toHaveBeenCalled();
  });

  it('does not plan while the diary is locked (the core would answer 423) and re-plans once - after the unlock', async () => {
    const phone = fakePhone('granted');
    setPhoneReminders(phone);
    const options: ProviderOptions = { auth: 'authenticated', settings: { remindersEnabled: true }, lock: { locked: true } };
    const { rerender } = renderHook(() => useReminders(), { wrapper: wrapperFor(options) });
    await new Promise((r) => setTimeout(r, 20));
    expect(phone.sync).not.toHaveBeenCalled();
    expect(api.habits.dueReminders).not.toHaveBeenCalled();

    options.lock = { locked: false };
    rerender();
    await waitFor(() => expect(phone.sync).toHaveBeenCalledTimes(1));
    expect(phone.sync).toHaveBeenCalledWith({ enabled: true });

    // Locking again plans nothing; the next unlock re-plans again (one sync per unlock).
    options.lock = { locked: true };
    rerender();
    await new Promise((r) => setTimeout(r, 20));
    expect(phone.sync).toHaveBeenCalledTimes(1);
    options.lock = { locked: false };
    rerender();
    await waitFor(() => expect(phone.sync).toHaveBeenCalledTimes(2));
  });

  it('the fallback poll (notifications not allowed) includes the calendar events; once allowed, the phone plans them and the poll stops', async () => {
    const MINUTE = 60_000;
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date'] });
    try {
      vi.setSystemTime(new Date(2026, 11, 3, 9, 59, 30)); // the event starts at 10:00, its reminder was at 09:00
      __resetCalEventFiredMemoryForTests();
      localStorage.clear();
      act(() => setServerInfo(fakeServerInfo({ calendarEvents: 1 })));
      const event: CalendarEvent = {
        id: 4,
        date: '2026-12-03',
        name: 'Dentist',
        description: '',
        startTime: '10:00',
        endTime: null,
        reminder: '1h',
        createdAt: '2026-12-01T08:00:00.000Z',
        updatedAt: '2026-12-01T08:00:00.000Z',
      };
      vi.mocked(api.calendar.events).mockReset().mockResolvedValue([event]);
      const settle = async () => {
        for (let i = 0; i < 10; i += 1) await act(async () => void (await vi.advanceTimersByTimeAsync(1)));
      };
      const body = tr('calendar.event.notify.named', { name: 'Dentist', date: formatLongDate(event.date), time: formatClock('10:00') });

      const phone = fakePhone('denied');
      setPhoneReminders(phone);
      renderHook(() => useReminders(), { wrapper: wrapperFor({ auth: 'authenticated', settings: { remindersEnabled: true } }) });
      await settle();
      expect(api.calendar.events).toHaveBeenCalledTimes(1);
      // No system notification inside the phone's web view: the in-app message.
      expect(screen.getByText(body)).toBeInTheDocument();

      // Allowed now: the host plans (habits and events); the poll stops.
      phone.state = 'granted';
      phone.notify();
      await settle();
      await act(async () => void (await vi.advanceTimersByTimeAsync(3 * MINUTE)));
      await settle();
      expect(api.calendar.events).toHaveBeenCalledTimes(1);
    } finally {
      vi.useRealTimers();
      act(() => __resetConnectionForTests());
    }
  });

  it('round 3, item C: the fallback poll\'s in-app message of an event stays, goes at a lock and comes again once after the unlock', async () => {
    const MINUTE = 60_000;
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date'] });
    try {
      vi.setSystemTime(new Date(2026, 11, 3, 9, 10));
      __resetCalEventFiredMemoryForTests();
      localStorage.clear();
      act(() => setServerInfo(fakeServerInfo({ calendarEvents: 1 })));
      const event: CalendarEvent = {
        id: 4,
        date: '2026-12-03',
        name: 'Dentist',
        description: '',
        startTime: '10:00',
        endTime: null,
        reminder: '1h',
        createdAt: '2026-12-01T08:00:00.000Z',
        updatedAt: '2026-12-01T08:00:00.000Z',
      };
      vi.mocked(api.calendar.events).mockReset().mockResolvedValue([event]);
      const settle = async () => {
        for (let i = 0; i < 10; i += 1) await act(async () => void (await vi.advanceTimersByTimeAsync(1)));
      };
      const minutes = async (n: number) => {
        for (let i = 0; i < n; i += 1) {
          await act(async () => void (await vi.advanceTimersByTimeAsync(MINUTE)));
          await settle();
        }
      };
      const body = tr('calendar.event.notify.named', { name: 'Dentist', date: formatLongDate(event.date), time: formatClock('10:00') });

      const phone = fakePhone('denied');
      setPhoneReminders(phone);
      const options: ProviderOptions = { auth: 'authenticated', settings: { remindersEnabled: true }, lock: { locked: false } };
      const { rerender } = renderHook(() => useReminders(), { wrapper: wrapperFor(options) });
      await settle();
      expect(screen.getAllByText(body)).toHaveLength(1);
      await minutes(5); // no time limit, never twice
      expect(screen.getAllByText(body)).toHaveLength(1);

      options.lock = { locked: true };
      rerender();
      await settle();
      expect(screen.queryAllByText(body)).toHaveLength(0);
      await minutes(2);
      expect(screen.queryAllByText(body)).toHaveLength(0);
      options.lock = { locked: false };
      rerender();
      await minutes(1);
      expect(screen.getAllByText(body)).toHaveLength(1);
    } finally {
      vi.useRealTimers();
      act(() => __resetConnectionForTests());
    }
  });

  it('plans "disabled" without a session or with reminders off', async () => {
    const phone = fakePhone('granted');
    setPhoneReminders(phone);
    renderHook(() => useReminders(), { wrapper: wrapperFor({ auth: 'anonymous' }) });
    await waitFor(() => expect(phone.sync).toHaveBeenCalledWith({ enabled: false }));

    const off = fakePhone('granted');
    setPhoneReminders(off);
    renderHook(() => useReminders(), { wrapper: wrapperFor({ auth: 'authenticated', settings: { remindersEnabled: false } }) });
    await waitFor(() => expect(off.sync).toHaveBeenCalledWith({ enabled: false }));
    expect(api.habits.dueReminders).not.toHaveBeenCalled();
  });
});

describe('askPhoneNotificationPermission', () => {
  it('shows the system dialog only while the phone was never asked, and returns the answer', async () => {
    const phone = fakePhone('prompt');
    vi.mocked(phone.requestPermission).mockImplementation(async () => 'denied');
    await expect(askPhoneNotificationPermission(phone)).resolves.toBe('denied');
    expect(phone.requestPermission).toHaveBeenCalledTimes(1);
  });

  it('asks nothing when the phone already answered', async () => {
    for (const state of ['granted', 'denied'] as const) {
      const phone = fakePhone(state);
      await expect(askPhoneNotificationPermission(phone)).resolves.toBe(state);
      expect(phone.requestPermission).not.toHaveBeenCalled();
    }
  });

  it('never throws: null when the phone could not answer', async () => {
    const checkFails = fakePhone('prompt');
    vi.mocked(checkFails.permission).mockRejectedValue(new Error('bridge gone'));
    await expect(askPhoneNotificationPermission(checkFails)).resolves.toBeNull();
    expect(checkFails.requestPermission).not.toHaveBeenCalled();

    const requestFails = fakePhone('prompt');
    vi.mocked(requestFails.requestPermission).mockRejectedValue(new Error('dialog failed'));
    await expect(askPhoneNotificationPermission(requestFails)).resolves.toBeNull();
  });

  it('quick taps while the dialog is still open share one ask', async () => {
    const phone = fakePhone('prompt');
    let answer: (state: PhoneNotificationPermission) => void = () => undefined;
    vi.mocked(phone.requestPermission).mockImplementation(() => new Promise((resolve) => (answer = resolve)));
    const first = askPhoneNotificationPermission(phone);
    const second = askPhoneNotificationPermission(phone);
    await waitFor(() => expect(phone.requestPermission).toHaveBeenCalledTimes(1));
    phone.state = 'granted';
    answer('granted');
    await expect(first).resolves.toBe('granted');
    await expect(second).resolves.toBe('granted');
    expect(phone.permission).toHaveBeenCalledTimes(1);
    // Once answered, a later tap asks the phone again.
    await askPhoneNotificationPermission(phone);
    expect(phone.permission).toHaveBeenCalledTimes(2);
  });
});
