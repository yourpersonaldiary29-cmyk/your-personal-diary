/**
 * Round 3 of the reminders, item A, with the REAL offline engine and the fake sync server (the pattern of
 * src/offline/other-tabs.test.ts): a reminder shown without a connection under the event's local id is
 * recognised after the upload by a FRESH reader - a new tab, a reload, a restart of the desktop app, whose
 * first tick runs before its engine is ready (`offline.clientIdOf` answers null there) and reads the
 * server's list.
 */
import { afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { addDaysIso } from '@shared/calendars/civil';
import { calendarEventReminderMoment } from '@shared/calendar-events';
import type { CalendarEvent, CalendarEventInput } from '@shared/types';
import * as api from '@/api';
import { offline } from '@/offline';
import { bootDevice, DANA, installWebCrypto, resetOfflineTestEnv, waitFor } from '@/offline/test-utils/env';
import { FakeSyncServer } from '@/offline/test-utils/fake-sync-server';
import {
  __resetCalEventFiredMemoryForTests,
  calEventAlreadyFired,
  calEventFiredKeys,
  calEventFiredStorageKey,
  claimDueCalendarEventReminders,
  dueCalendarEventReminders,
  readCalEventFired,
} from './calendar-event-reminders';

beforeAll(() => installWebCrypto());

function localToday(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

describe('a reminder shown under the local id is not shown again after the upload (round 3, item A)', () => {
  let server: FakeSyncServer;

  beforeEach(() => {
    server = new FakeSyncServer();
    __resetCalEventFiredMemoryForTests();
    localStorage.clear();
  });
  afterEach(async () => {
    __resetCalEventFiredMemoryForTests();
    localStorage.clear();
    await resetOfflineTestEnv();
  });

  it('shown without a connection under -1, uploaded, then a fresh reader with no engine and the server\'s list: not due', async () => {
    const { engine } = await bootDevice({ server, rememberMe: true, app: true });
    const today = localToday();
    server.mode = 'down';
    const input: CalendarEventInput = { date: addDaysIso(today, 3), name: 'Dentist', description: '', startTime: '09:30', endTime: null, reminder: '1d' };
    const local = await api.calendar.createEvent(input);
    expect(local.id).toBeLessThan(0);
    expect(local.clientId ?? null).toBeNull(); // a waiting change carries no client id; the id map holds it
    const clientId = offline.clientIdOf(local.id);
    expect(clientId).toMatch(/^[0-9a-f-]{36}$/);
    const at = calendarEventReminderMoment(local)!.getTime() + 60_000;

    // The tick of this tab claims it under its identities and shows it.
    const claims = await claimDueCalendarEventReminders(DANA, [local], at, today, (id) => offline.clientIdOf(id));
    expect(claims!.map((c) => c.event.id)).toEqual([local.id]);
    expect(claims![0].keys).toEqual([`c:${clientId}:${input.date}T09:30:1d`]);

    // The connection returns; the event is uploaded as N.
    server.mode = 'online';
    await offline.tryNow();
    await engine.replayer.settle();
    const [stored] = [...server.diary(DANA).calEvents.values()];
    expect(stored.id).toBeGreaterThan(0);
    expect(stored.clientId).toBe(clientId);
    await waitFor(() => offline.serverIdOf(local.id) === stored.id);

    // A fresh reader: the module's memory gone, no engine yet (clientIdOf answers null), the server's list.
    __resetCalEventFiredMemoryForTests();
    const fresh: CalendarEvent = { ...stored };
    const fired = readCalEventFired(DANA, today);
    expect(calEventAlreadyFired(fresh, fired, () => null)).toBe(true);
    expect(dueCalendarEventReminders([fresh], at, fired, () => null)).toEqual([]);
    expect(await claimDueCalendarEventReminders(DANA, [fresh], at, today, () => null)).toEqual([]);
    // ...and the set converged: the server id's key is kept next to the client id's.
    expect(JSON.parse(localStorage.getItem(calEventFiredStorageKey(DANA)) ?? '[]')).toEqual(calEventFiredKeys(fresh, () => null).reverse());
  }, 20000);
});
