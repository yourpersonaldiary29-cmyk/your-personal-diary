/**
 * Calendar events (`CalendarEvent`, shared/types.ts): the reminder choices, the limits and the ONE
 * validator of an event's fields. The server's routes (server/src/db/calendar-events-repo.ts), the
 * offline sync kinds `calEvent.*` and the form of the calendar's day window all use
 * `checkCalendarEventInput`, so a record that one of them refuses can never arrive through another.
 *
 * The validator is pure and knows no language: each problem is `{ field, key, params }` with a short
 * key. The server turns it into 'server.calendarEvents.<key>'; the form maps it to its own texts.
 *
 * Rules: `date` is YYYY-MM-DD, a real day, year 1970..2200 (the calendar's bounds,
 * server/src/stats/calendar.ts MIN_YEAR / MAX_YEAR); `name` is made well-formed (a lone UTF-16
 * surrogate becomes U+FFFD) and trimmed, 1..100 UTF-16 code units, and not made only of invisible format
 * marks; `description` is made well-formed and trimmed, 0..2000 UTF-16 code units, newlines allowed,
 * default ''; `startTime` is required,
 * HH:MM; `endTime` is null, '' or absent (no end time) or HH:MM strictly later than `startTime` (no
 * event over midnight, no all-day event); `reminder` is one of CALENDAR_EVENT_REMINDERS, default
 * 'none'. Unknown fields are ignored. Times are local wall-clock times: no instant and no zone.
 */
import type { CalendarEvent, CalendarEventInput, CalendarEventReminder } from './types';

/** The reminder choices in the owner's order: a week, 3 days, a day, an hour before, none. */
export const CALENDAR_EVENT_REMINDERS = ['1w', '3d', '1d', '1h', 'none'] as const satisfies readonly CalendarEventReminder[];

/** Every choice of the type, once (a Record, so a choice added to the type must be added here). */
const REMINDER_SET: Record<CalendarEventReminder, true> = { '1w': true, '3d': true, '1d': true, '1h': true, none: true };

export const CALENDAR_EVENT_LIMITS = {
  nameMax: 100,
  descriptionMax: 2000,
  /** The calendar's year bounds (server/src/stats/calendar.ts MIN_YEAR / MAX_YEAR). */
  minYear: 1970,
  maxYear: 2200,
} as const;

/** The field a problem belongs to; null for a body that is not an object at all. */
export type CalendarEventField = 'date' | 'name' | 'description' | 'startTime' | 'endTime' | 'reminder';

export type CalendarEventIssueKey =
  | 'bodyObject'
  | 'dateInvalid'
  | 'nameRequired'
  | 'nameTooLong'
  | 'descriptionText'
  | 'descriptionTooLong'
  | 'startInvalid'
  | 'endInvalid'
  | 'endAfterStart'
  | 'reminderInvalid';

export interface CalendarEventIssue {
  field: CalendarEventField | null;
  key: CalendarEventIssueKey;
  /** `{ max }` for the two length problems. */
  params?: { max: number };
}

/** A validated, normalised input: every field present, strings trimmed, defaults filled in. */
export type ValidCalendarEventInput = Required<CalendarEventInput>;

export interface CalendarEventCheck {
  /** The normalised input when there is no problem, else null. */
  value: ValidCalendarEventInput | null;
  /** Every problem, in the order of the form's fields (date, name, description, start, end, reminder). */
  issues: CalendarEventIssue[];
}

/** A lone UTF-16 surrogate (in `u` mode a proper pair is one code point, so only lone halves match). */
const LONE_SURROGATES = /\p{Cs}/gu;
/** Invisible format marks (RLM, ZWSP, BOM ...): a name made only of them shows as empty. */
const FORMAT_MARKS = /\p{Cf}/gu;

/**
 * `s` with each lone surrogate replaced by U+FFFD, as `String.prototype.toWellFormed` and the sync's
 * `wellFormedDeep` do. The diary stores UTF-8, where a lone half reads back as U+FFFD characters; doing
 * it here first means the routes and the sync measure and store the same text.
 */
function wellFormed(s: string): string {
  return s.replace(LONE_SURROGATES, '�');
}

const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const TIME_RE = /^([01]\d|2[0-3]):([0-5]\d)$/;

/** YYYY-MM-DD of a real day inside the calendar's year bounds (the same test as server/src/util/dates.ts isIsoDate, plus the bounds). */
export function isCalendarEventDate(s: unknown): s is string {
  if (typeof s !== 'string') return false;
  const m = DATE_RE.exec(s);
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  if (y < CALENDAR_EVENT_LIMITS.minYear || y > CALENDAR_EVENT_LIMITS.maxYear) return false;
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return false;
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d;
}

/** HH:MM, 00:00..23:59 (the same test as server/src/util/dates.ts isHHMM). */
export function isCalendarEventTime(s: unknown): s is string {
  return typeof s === 'string' && TIME_RE.test(s);
}

export function isCalendarEventReminder(s: unknown): s is CalendarEventReminder {
  return typeof s === 'string' && Object.prototype.hasOwnProperty.call(REMINDER_SET, s);
}

/** Checks and normalises an untrusted event body. Never throws. */
export function checkCalendarEventInput(raw: unknown): CalendarEventCheck {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) {
    return { value: null, issues: [{ field: null, key: 'bodyObject' }] };
  }
  const b = raw as Record<string, unknown>;
  const issues: CalendarEventIssue[] = [];

  const date = b.date;
  if (!isCalendarEventDate(date)) issues.push({ field: 'date', key: 'dateInvalid' });

  let name = '';
  if (typeof b.name !== 'string' || !b.name.replace(FORMAT_MARKS, '').trim()) {
    issues.push({ field: 'name', key: 'nameRequired' });
  } else {
    name = wellFormed(b.name).trim();
    if (name.length > CALENDAR_EVENT_LIMITS.nameMax) {
      issues.push({ field: 'name', key: 'nameTooLong', params: { max: CALENDAR_EVENT_LIMITS.nameMax } });
    }
  }

  let description = '';
  if (b.description !== undefined && b.description !== null) {
    if (typeof b.description !== 'string') {
      issues.push({ field: 'description', key: 'descriptionText' });
    } else {
      description = wellFormed(b.description).trim();
      if (description.length > CALENDAR_EVENT_LIMITS.descriptionMax) {
        issues.push({ field: 'description', key: 'descriptionTooLong', params: { max: CALENDAR_EVENT_LIMITS.descriptionMax } });
      }
    }
  }

  const startTime = b.startTime;
  const startOk = isCalendarEventTime(startTime);
  if (!startOk) issues.push({ field: 'startTime', key: 'startInvalid' });

  let endTime: string | null = null;
  if (b.endTime !== undefined && b.endTime !== null && b.endTime !== '') {
    if (!isCalendarEventTime(b.endTime)) {
      issues.push({ field: 'endTime', key: 'endInvalid' });
    } else {
      endTime = b.endTime;
      // HH:MM strings compare like the times they name.
      if (startOk && endTime <= startTime) issues.push({ field: 'endTime', key: 'endAfterStart' });
    }
  }

  let reminder: CalendarEventReminder = 'none';
  if (b.reminder !== undefined && b.reminder !== null) {
    if (!isCalendarEventReminder(b.reminder)) issues.push({ field: 'reminder', key: 'reminderInvalid' });
    else reminder = b.reminder;
  }

  if (issues.length > 0) return { value: null, issues };
  return { value: { date: date as string, name, description, startTime: startTime as string, endTime, reminder }, issues };
}

/** Every problem of an event body (empty when it is valid). */
export function validateCalendarEventFields(raw: unknown): CalendarEventIssue[] {
  return checkCalendarEventInput(raw).issues;
}

const HOUR_MS = 3_600_000;
const DAYS_BEFORE: Record<Exclude<CalendarEventReminder, 'none' | '1h'>, number> = { '1w': 7, '3d': 3, '1d': 1 };

/**
 * The moment of an event's reminder in the device's time zone, at the time of the call; null for
 * 'none' or an event whose date or start time is not valid. 'An hour before' is 3,600,000 ms before
 * the start; 'a day / 3 days / a week before' is the same wall-clock time that many days earlier, so
 * a change of daylight-saving time in between does not move it.
 */
export function calendarEventReminderMoment(ev: Pick<CalendarEvent, 'date' | 'startTime' | 'reminder'>): Date | null {
  if (ev.reminder === 'none' || !isCalendarEventDate(ev.date) || !isCalendarEventTime(ev.startTime)) return null;
  const [y, m, d] = ev.date.split('-').map(Number);
  const [hh, mm] = ev.startTime.split(':').map(Number);
  if (ev.reminder === '1h') return new Date(new Date(y, m - 1, d, hh, mm).getTime() - HOUR_MS);
  const days = DAYS_BEFORE[ev.reminder];
  if (days === undefined) return null;
  return new Date(y, m - 1, d - days, hh, mm);
}
