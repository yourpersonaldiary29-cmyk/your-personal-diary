import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import {
  CALENDAR_EVENT_LIMITS,
  CALENDAR_EVENT_REMINDERS,
  calendarEventReminderMoment,
  checkCalendarEventInput,
  isCalendarEventReminder,
  validateCalendarEventFields,
} from './calendar-events';

const base = { date: '2026-12-03', name: 'Dentist', startTime: '09:30' };

describe('calendar events: the reminder choices', () => {
  it('are the owner\'s five, in his order', () => {
    expect(CALENDAR_EVENT_REMINDERS).toEqual(['1w', '3d', '1d', '1h', 'none']);
    for (const r of CALENDAR_EVENT_REMINDERS) expect(isCalendarEventReminder(r)).toBe(true);
    for (const r of ['', '2h', 'NONE', 'toString', '__proto__', 1, null]) expect(isCalendarEventReminder(r)).toBe(false);
  });
});

describe('calendar events: the validator', () => {
  it('normalises a minimal body: trimmed name, defaults for description, end and reminder', () => {
    expect(checkCalendarEventInput({ ...base, name: '  Dentist  ', extra: 'ignored' })).toEqual({
      value: { date: '2026-12-03', name: 'Dentist', description: '', startTime: '09:30', endTime: null, reminder: 'none' },
      issues: [],
    });
    expect(checkCalendarEventInput({ ...base, description: '  line 1\nline 2  ', endTime: '10:15', reminder: '1d' }).value).toEqual({
      date: '2026-12-03',
      name: 'Dentist',
      description: 'line 1\nline 2',
      startTime: '09:30',
      endTime: '10:15',
      reminder: '1d',
    });
    expect(checkCalendarEventInput({ ...base, endTime: '', description: null, reminder: null }).value).toMatchObject({ endTime: null, description: '', reminder: 'none' });
  });

  it('names the field and the key of every problem, in the order of the form', () => {
    expect(validateCalendarEventFields({})).toEqual([
      { field: 'date', key: 'dateInvalid' },
      { field: 'name', key: 'nameRequired' },
      { field: 'startTime', key: 'startInvalid' },
    ]);
    for (const body of [null, [], 'x', 3]) expect(validateCalendarEventFields(body)).toEqual([{ field: null, key: 'bodyObject' }]);
    expect(checkCalendarEventInput({}).value).toBeNull();
  });

  it.each([
    [{ date: '2026-02-30' }, 'date', 'dateInvalid'],
    [{ date: '2026-9-07' }, 'date', 'dateInvalid'],
    [{ date: '1969-12-31' }, 'date', 'dateInvalid'],
    [{ date: '2201-01-01' }, 'date', 'dateInvalid'],
    [{ date: 20261203 }, 'date', 'dateInvalid'],
    [{ name: '   ' }, 'name', 'nameRequired'],
    [{ name: 7 }, 'name', 'nameRequired'],
    [{ description: 5 }, 'description', 'descriptionText'],
    [{ startTime: '' }, 'startTime', 'startInvalid'],
    [{ startTime: '24:00' }, 'startTime', 'startInvalid'],
    [{ startTime: '9:30' }, 'startTime', 'startInvalid'],
    [{ startTime: undefined }, 'startTime', 'startInvalid'],
    [{ endTime: '10:5' }, 'endTime', 'endInvalid'],
    [{ endTime: 1015 }, 'endTime', 'endInvalid'],
    [{ endTime: '09:30' }, 'endTime', 'endAfterStart'],
    [{ endTime: '09:29' }, 'endTime', 'endAfterStart'],
    [{ endTime: '00:00' }, 'endTime', 'endAfterStart'],
    [{ reminder: '2h' }, 'reminder', 'reminderInvalid'],
    [{ reminder: '' }, 'reminder', 'reminderInvalid'],
  ])('refuses %j (%s: %s)', (patch, field, key) => {
    expect(validateCalendarEventFields({ ...base, ...patch })).toEqual([{ field, key }]);
  });

  it('accepts the bounds: years 1970 and 2200, 29 February of a leap year, 23:59, the longest texts', () => {
    for (const date of ['1970-01-01', '2200-12-31', '2028-02-29']) expect(validateCalendarEventFields({ ...base, date })).toEqual([]);
    expect(validateCalendarEventFields({ ...base, startTime: '00:00', endTime: '23:59' })).toEqual([]);
    const name = 'n'.repeat(CALENDAR_EVENT_LIMITS.nameMax);
    const description = 'd'.repeat(CALENDAR_EVENT_LIMITS.descriptionMax);
    expect(validateCalendarEventFields({ ...base, name: ` ${name} `, description: ` ${description} ` })).toEqual([]);
    expect(validateCalendarEventFields({ ...base, name: `${name}n` })).toEqual([{ field: 'name', key: 'nameTooLong', params: { max: 100 } }]);
    expect(validateCalendarEventFields({ ...base, description: `${description}d` })).toEqual([
      { field: 'description', key: 'descriptionTooLong', params: { max: 2000 } },
    ]);
  });

  it('does not compare the end with a start that is itself invalid', () => {
    expect(validateCalendarEventFields({ ...base, startTime: 'x', endTime: '08:00' })).toEqual([{ field: 'startTime', key: 'startInvalid' }]);
  });

  it('makes the texts well-formed before measuring: a lone surrogate becomes one U+FFFD, a proper pair stays', () => {
    // An emoji cut in half (a field's maxLength) would otherwise be stored as three U+FFFD and break the limit.
    const name = 'n'.repeat(99) + '\uD83D';
    expect(checkCalendarEventInput({ ...base, name }).value?.name).toBe('n'.repeat(99) + '�');
    expect(checkCalendarEventInput({ ...base, name: 'n'.repeat(100) + '\uDE00' }).issues).toEqual([{ field: 'name', key: 'nameTooLong', params: { max: 100 } }]);
    expect(checkCalendarEventInput({ ...base, description: 'd\uDE00\n😀' }).value?.description).toBe('d�\n😀');
  });

  it('a name made only of invisible format marks is not a name', () => {
    for (const name of ['‏', '​‎', ' ﻿ ']) {
      expect(validateCalendarEventFields({ ...base, name })).toEqual([{ field: 'name', key: 'nameRequired' }]);
    }
    // A mark next to a letter (or inside an emoji sequence) is kept as it is.
    expect(checkCalendarEventInput({ ...base, name: '‏א' }).value?.name).toBe('‏א');
  });
});

describe('calendar events: the moment of the reminder', () => {
  const at = (reminder: (typeof CALENDAR_EVENT_REMINDERS)[number], date = '2026-12-03', startTime = '09:30') =>
    calendarEventReminderMoment({ date, startTime, reminder });

  it('is the same wall-clock time 7, 3 or 1 days earlier, or one hour before the start; none for "none"', () => {
    expect(at('1w')).toEqual(new Date(2026, 10, 26, 9, 30));
    expect(at('3d')).toEqual(new Date(2026, 10, 30, 9, 30));
    expect(at('1d')).toEqual(new Date(2026, 11, 2, 9, 30));
    expect(at('1h')?.getTime()).toBe(new Date(2026, 11, 3, 9, 30).getTime() - 3_600_000);
    expect(at('none')).toBeNull();
    // Across the start of a month and of a year.
    expect(at('1d', '2027-01-01', '00:15')).toEqual(new Date(2026, 11, 31, 0, 15));
    expect(at('1h', '2027-01-01', '00:15')).toEqual(new Date(2026, 11, 31, 23, 15));
  });

  it('keeps the wall-clock time for the day choices, whatever the zone does in between', () => {
    for (const r of ['1w', '3d', '1d'] as const) {
      const m = at(r, '2026-03-30', '08:05')!;
      expect([m.getHours(), m.getMinutes()]).toEqual([8, 5]);
    }
  });

  it('is null for an event whose date or start time is not valid', () => {
    expect(at('1d', '2026-02-30')).toBeNull();
    expect(at('1h', '2026-12-03', '25:00')).toBeNull();
  });
});

/**
 * The device's zone in a test (the plan's first "unknown", found out on the build PC - Windows, Node 24,
 * vitest 5): ASSIGNING process.env.TZ while the test runs changes the zone of `Date` in that worker at
 * once, and assigning the old value back restores it. A run STARTED with TZ in the environment is not
 * reliable here: from PowerShell Node receives it, but Git Bash does not pass TZ on to a Windows program at
 * all (Node then sees no TZ and uses the PC's own zone). So the zones are set by the test itself. The first test proves the switch takes effect (two zones with different change dates), so a
 * machine where it did not would fail loudly instead of passing by luck.
 */
describe('calendar events: the moment across the daylight-saving changes of the device zone', () => {
  // The test runs in Node; the shared folder is type-checked without Node's types.
  const env = (globalThis as unknown as { process: { env: Record<string, string | undefined> } }).process.env;
  const HOUR = 3_600_000;
  // Restored by ASSIGNING the zone that was in force: deleting process.env.TZ does not bring the PC's zone
  // back in Node (measured: the last assigned zone stays).
  let previous = '';
  beforeAll(() => {
    previous = env.TZ || Intl.DateTimeFormat().resolvedOptions().timeZone;
  });
  afterEach(() => {
    env.TZ = previous;
  });
  const start = (date: string, time: string) => {
    const [y, m, d] = date.split('-').map(Number);
    const [hh, mm] = time.split(':').map(Number);
    return new Date(y, m - 1, d, hh, mm).getTime();
  };
  const moment = (reminder: '1w' | '3d' | '1d' | '1h', date: string, time: string) => calendarEventReminderMoment({ date, startTime: time, reminder })!;

  it('the zone really changes with the assignment (Israel and New York, summer and winter)', () => {
    env.TZ = 'Asia/Jerusalem';
    expect([new Date(2026, 6, 1, 12).getTimezoneOffset(), new Date(2026, 11, 1, 12).getTimezoneOffset()]).toEqual([-180, -120]);
    env.TZ = 'America/New_York';
    expect([new Date(2026, 6, 1, 12).getTimezoneOffset(), new Date(2026, 11, 1, 12).getTimezoneOffset()]).toEqual([240, 300]);
  });

  for (const zone of [
    // Israel: forward on Friday 27 March 2026 (02:00 -> 03:00), back on Sunday 25 October 2026 (02:00 -> 01:00).
    { name: 'Asia/Jerusalem', spring: '2026-03-27', autumn: '2026-10-25' },
    // New York: forward on Sunday 8 March 2026, back on Sunday 1 November 2026 (both at 02:00).
    { name: 'America/New_York', spring: '2026-03-08', autumn: '2026-11-01' },
  ]) {
    it(`${zone.name}: "a day / 3 days / a week before" keep the wall-clock time; "an hour before" is 3,600,000 ms`, () => {
      env.TZ = zone.name;
      // Spring: the day of the change has 23 hours.
      const dayBefore = moment('1d', zone.spring, '10:00');
      expect([dayBefore.getHours(), dayBefore.getMinutes()]).toEqual([10, 0]);
      expect(start(zone.spring, '10:00') - dayBefore.getTime()).toBe(23 * HOUR);
      for (const r of ['3d', '1w'] as const) {
        const m = moment(r, zone.spring, '10:00');
        expect([m.getHours(), m.getMinutes()], r).toEqual([10, 0]);
      }
      expect(start(zone.spring, '10:00') - moment('1w', zone.spring, '10:00').getTime()).toBe(7 * 24 * HOUR - HOUR);
      expect(start(zone.spring, '04:30') - moment('1h', zone.spring, '04:30').getTime()).toBe(HOUR);
      // 04:30 summer time minus one hour is 03:30 - after the jump, on the same day.
      expect(moment('1h', zone.spring, '04:30').getHours()).toBe(3);

      // Autumn: the day of the change has 25 hours.
      const autumnDay = moment('1d', zone.autumn, '10:00');
      expect([autumnDay.getHours(), autumnDay.getMinutes()]).toEqual([10, 0]);
      expect(start(zone.autumn, '10:00') - autumnDay.getTime()).toBe(25 * HOUR);
      expect(start(zone.autumn, '03:00') - moment('1h', zone.autumn, '03:00').getTime()).toBe(HOUR);
    });
  }
});
