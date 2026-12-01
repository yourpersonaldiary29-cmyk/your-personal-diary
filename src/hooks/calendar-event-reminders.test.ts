/**
 * The pure parts of the calendar-event reminders of the computer and the browser: the rule, the fired
 * key, the id that moves from a local to the server's id, and the fired set in the browser's storage.
 * (The minute tick that uses them: useReminders.test.tsx.)
 */
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { CalendarEvent } from '@shared/types';
import {
  __resetCalEventFiredMemoryForTests,
  calEventAlreadyFired,
  calEventFiredKey,
  calEventFiredStorageKey,
  calEventReminderIsDue,
  dueCalendarEventReminders,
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

  it('the due list is ordered by moment, then id, without what was fired', () => {
    const list = [ev(3, { startTime: '10:30' }), ev(2), ev(1)];
    const fired = new Set([calEventFiredKey(ev(1))]);
    expect(dueCalendarEventReminders(list, t(9, 45), fired, noIds).map((e) => e.id)).toEqual([2, 3]);
  });
});

describe('the fired key and the id that moves', () => {
  it('holds the id, the date, the start and the choice', () => {
    expect(calEventFiredKey(ev(7))).toBe('7:2026-12-03T10:00:1h');
    expect(calEventFiredKey(ev(-2, { reminder: '1w' }))).toBe('-2:2026-12-03T10:00:1w');
  });

  it('a server id counts as fired under the local id the device knows for it - and only then', () => {
    const fired = new Set(['-1:2026-12-03T10:00:1h']);
    const knows = (id: number) => (id === -1 ? 12 : null);
    expect(calEventAlreadyFired(ev(12), fired, knows)).toBe(true);
    expect(calEventAlreadyFired(ev(13), fired, knows)).toBe(false); // another event
    expect(calEventAlreadyFired(ev(12), fired, noIds)).toBe(false); // not known yet
    expect(calEventAlreadyFired(ev(12, { startTime: '10:30' }), fired, knows)).toBe(false); // the time was edited
    expect(calEventAlreadyFired(ev(12, { reminder: '1d' }), fired, knows)).toBe(false); // the choice was edited
    // The rare way back (N -> L after a restore on the server) is not recognised: one reminder may come twice.
    expect(calEventAlreadyFired(ev(-1), new Set(['12:2026-12-03T10:00:1h']), knows)).toBe(false);
  });
});

describe('the fired set in the browser storage', () => {
  beforeEach(() => {
    __resetCalEventFiredMemoryForTests();
    localStorage.clear();
  });
  afterEach(() => localStorage.clear());

  it('one key per account; keys of days older than 8 days are pruned', () => {
    localStorage.setItem(
      calEventFiredStorageKey('u1'),
      JSON.stringify(['1:2026-11-24T10:00:1h', '2:2026-11-25T10:00:1h', '3:2026-12-03T10:00:1d', 'junk', 5, '4:not-a-dateT10:00:1h']),
    );
    expect([...readCalEventFired('u1', '2026-12-03')]).toEqual(['2:2026-11-25T10:00:1h', '3:2026-12-03T10:00:1d']);
    expect([...readCalEventFired('u2', '2026-12-03')]).toEqual([]);
    rememberCalEventFired('u1', '9:2026-12-04T08:00:1w', '2026-12-03');
    expect(JSON.parse(localStorage.getItem(calEventFiredStorageKey('u1'))!)).toEqual(['2:2026-11-25T10:00:1h', '3:2026-12-03T10:00:1d', '9:2026-12-04T08:00:1w']);
    expect(localStorage.getItem(calEventFiredStorageKey('u2'))).toBeNull();
  });

  it('a broken value is an empty set; another tab\'s key is seen at the next read', () => {
    localStorage.setItem(calEventFiredStorageKey('u1'), '{not json');
    expect(readCalEventFired('u1', '2026-12-03').size).toBe(0);
    localStorage.setItem(calEventFiredStorageKey('u1'), JSON.stringify({ a: 1 }));
    expect(readCalEventFired('u1', '2026-12-03').size).toBe(0);
    localStorage.setItem(calEventFiredStorageKey('u1'), JSON.stringify(['5:2026-12-03T10:00:1h']));
    expect(readCalEventFired('u1', '2026-12-03').has('5:2026-12-03T10:00:1h')).toBe(true);
  });
});
