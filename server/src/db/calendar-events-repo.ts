/**
 * Calendar events repository (table `calendar_events`, ensured on every opening by
 * db/schema.ts ENSURE_SQL). An event is a thing planned for one day of the calendar - NOT the
 * entry's "significant events" (`Entry.events`).
 *
 * `validateCalendarEventInput` is the single place where user input becomes a trusted event: it runs
 * the shared validator (shared/calendar-events.ts, also used by the offline sync kinds and the form)
 * and reports its first problem as `ApiError.validation('server.calendarEvents.<key>', field, params)`.
 * `updated_at` is the version of an event for offline sync, like `entries.updated_at`; deletes are
 * hard deletes.
 *
 * `client_id` is the clientId of the offline-sync `calEvent.create` that made the event (stored once
 * by `createCalendarEvent`, never changed by an update, never set from a request body), NULL for an
 * event made by the plain REST call. Every `CalendarEvent` read here carries it as `clientId`, so a
 * device recognises with certainty the event its own create made (shared/types.ts).
 */
import { checkCalendarEventInput, isCalendarEventReminder, type ValidCalendarEventInput } from '@shared/calendar-events';
import type { CalendarEvent } from '@shared/types';
import { ApiError } from '../errors';
import { nowIso } from '../util/dates';
import type { DiaryDb } from './database';

/** Catalogue key of the missing thing of a 404 ('Not found: the calendar event'). */
export const CALENDAR_EVENT_NOT_FOUND_KEY = 'server.calendarEvents.notFound';

/** Raw row of the `calendar_events` table (column names as in schema.ts ENSURE_SQL). */
interface CalendarEventRow {
  id: number;
  date: string;
  name: string;
  description: string;
  start_time: string;
  end_time: string | null;
  reminder: string;
  created_at: string;
  updated_at: string;
  /** NULL for a REST create (and for a row of a table made before the column existed). */
  client_id: string | null;
}

export function rowToCalendarEvent(r: CalendarEventRow): CalendarEvent {
  const reminder = String(r.reminder);
  return {
    id: Number(r.id),
    date: String(r.date),
    name: String(r.name),
    description: String(r.description ?? ''),
    startTime: String(r.start_time),
    endTime: r.end_time == null || r.end_time === '' ? null : String(r.end_time),
    // A value this version does not know (a row written by a newer server) reads as no reminder.
    reminder: isCalendarEventReminder(reminder) ? reminder : 'none',
    createdAt: String(r.created_at),
    updatedAt: String(r.updated_at),
    clientId: r.client_id == null || r.client_id === '' ? null : String(r.client_id),
  };
}

/**
 * Turns an untrusted body into a valid, normalised event input (the shared validator). Throws
 * `ApiError.validation('server.calendarEvents.<key>', field, params)` for the first problem.
 */
export function validateCalendarEventInput(body: unknown): ValidCalendarEventInput {
  const { value, issues } = checkCalendarEventInput(body);
  if (value) return value;
  const first = issues[0];
  throw ApiError.validation(`server.calendarEvents.${first.key}`, first.field ?? undefined, first.params);
}

function fetchRow(db: DiaryDb, id: number): CalendarEventRow | undefined {
  return db.get<CalendarEventRow>('SELECT * FROM calendar_events WHERE id = ?', [id]);
}

/** The events of the days `from`..`to` (inclusive, YYYY-MM-DD), by date, start time and id. */
export function listCalendarEvents(db: DiaryDb, from: string, to: string): CalendarEvent[] {
  return db
    .all<CalendarEventRow>('SELECT * FROM calendar_events WHERE date >= ? AND date <= ? ORDER BY date, start_time, id', [from, to])
    .map(rowToCalendarEvent);
}

/** One event or `ApiError.notFound`. */
export function getCalendarEvent(db: DiaryDb, id: number): CalendarEvent {
  const row = fetchRow(db, id);
  if (!row) throw ApiError.notFound(CALENDAR_EVENT_NOT_FOUND_KEY);
  return rowToCalendarEvent(row);
}

/**
 * Inserts an event. `opts.at` (offline sync) is the time written as both `createdAt` and
 * `updatedAt`: an event created offline yesterday keeps yesterday's time. Default: now.
 * `opts.clientId` (offline sync only: the clientId of the `calEvent.create`) is stored for good and
 * answered as `clientId`; the REST create passes none (null). Two events never share one (unique
 * index, db/schema.ts `ENSURE_CALENDAR_EVENT_CLIENT_ID`).
 */
export function createCalendarEvent(
  db: DiaryDb,
  input: ValidCalendarEventInput,
  opts: { at?: string; clientId?: string } = {},
): CalendarEvent {
  const now = opts.at ?? nowIso();
  const { lastId } = db.run(
    `INSERT INTO calendar_events (date, name, description, start_time, end_time, reminder, created_at, updated_at, client_id)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [input.date, input.name, input.description, input.startTime, input.endTime, input.reminder, now, now, opts.clientId ?? null],
  );
  return getCalendarEvent(db, lastId);
}

/** Replaces an event's content (never its `clientId`). `opts.at` (offline sync) is the `updatedAt` written; default: now. 404 when it is missing. */
export function updateCalendarEvent(db: DiaryDb, id: number, input: ValidCalendarEventInput, opts: { at?: string } = {}): CalendarEvent {
  if (!fetchRow(db, id)) throw ApiError.notFound(CALENDAR_EVENT_NOT_FOUND_KEY);
  db.run(
    `UPDATE calendar_events
        SET date = ?, name = ?, description = ?, start_time = ?, end_time = ?, reminder = ?, updated_at = ?
      WHERE id = ?`,
    [input.date, input.name, input.description, input.startTime, input.endTime, input.reminder, opts.at ?? nowIso(), id],
  );
  return getCalendarEvent(db, id);
}

/** Hard delete; 404 when it is missing. */
export function deleteCalendarEvent(db: DiaryDb, id: number): void {
  const { changes } = db.run('DELETE FROM calendar_events WHERE id = ?', [id]);
  if (changes === 0) throw ApiError.notFound(CALENDAR_EVENT_NOT_FOUND_KEY);
}
