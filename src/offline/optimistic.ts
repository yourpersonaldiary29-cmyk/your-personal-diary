/**
 * Optimistic records (section 4.3 (c)): what the pages see for a change that is still on the device.
 * Built from a queued operation and the display facts it carries (`OpHint`); never stored. The same
 * builders serve the facade (the value a write resolves with while offline) and the overlay (the
 * effects of pending operations on cached views), so both show the same thing.
 *
 * A record that came from a pending operation carries a client-only marker (`isPendingRecord`): a
 * non-enumerable property, so it never reaches JSON and never changes the record's shape.
 */
import { checkCalendarEventInput } from '@shared/calendar-events';
import type { AppSettings, CalendarEvent, CalendarEventInput, Entry, Habit, HabitLog } from '@shared/types';
import type { SyncOp } from '@shared/sync';
import { isLogCompleted } from './overlay/effects';
import type { QueuedOp } from './types';

const PENDING = Symbol.for('ypd.offline.pending');

/** Marks `record` as coming from a pending operation (in place; returns it). */
export function markPending<T extends object>(record: T, opId: string): T {
  try {
    Object.defineProperty(record, PENDING, { value: opId, enumerable: false, configurable: true, writable: true });
  } catch {
    /* frozen object: the pages still get the content */
  }
  return record;
}

/** True when `x` was produced by a pending (not yet uploaded) operation. */
export function isPendingRecord(x: unknown): boolean {
  return !!x && typeof x === 'object' && (x as Record<symbol, unknown>)[PENDING] !== undefined;
}

/** The opId behind a pending record, or null. */
export function pendingOpIdOf(x: unknown): string | null {
  if (!x || typeof x !== 'object') return null;
  const v = (x as Record<symbol, unknown>)[PENDING];
  return typeof v === 'string' ? v : null;
}

/** The entry a pending `entry.create` / `entry.update` shows, or null for another kind. */
export function optimisticEntry(q: QueuedOp, id: number): Entry | null {
  const op = q.op;
  if (op.kind !== 'entry.create' && op.kind !== 'entry.update') return null;
  const entry: Entry = {
    ...op.payload,
    id,
    createdAt: q.hint?.createdAt ?? op.editedAt,
    updatedAt: op.editedAt,
  };
  return markPending(entry, op.opId);
}

/** The entry a note holds as "my version" (the user's text of an entry operation), or null. */
export function entryOfOp(op: SyncOp, id: number, createdAt?: string): Entry | null {
  if (op.kind !== 'entry.create' && op.kind !== 'entry.update') return null;
  return { ...op.payload, id, createdAt: createdAt ?? op.editedAt, updatedAt: op.editedAt };
}

/**
 * The content of a calendar event as the server stores it (shared/calendar-events.ts, the validator of
 * the routes and of the sync kinds): name and description trimmed, the defaults filled in (description
 * '', no end, no reminder). A payload the validator refuses (the server will refuse it too, and the
 * change becomes a "not saved" note) is shown as it was typed, with the same defaults.
 */
function calEventContent(payload: CalendarEventInput): Omit<CalendarEvent, 'id' | 'createdAt' | 'updatedAt'> {
  const checked = checkCalendarEventInput(payload).value;
  if (checked) return checked;
  return {
    date: payload.date,
    name: payload.name,
    description: payload.description ?? '',
    startTime: payload.startTime,
    endTime: payload.endTime || null,
    reminder: payload.reminder ?? 'none',
  };
}

/** The calendar event of a `calEvent.create` / `calEvent.update` operation (not marked), or null for another kind. */
export function calEventOfOp(op: SyncOp, id: number, createdAt?: string): CalendarEvent | null {
  if (op.kind !== 'calEvent.create' && op.kind !== 'calEvent.update') return null;
  return { ...calEventContent(op.payload), id, createdAt: createdAt ?? op.editedAt, updatedAt: op.editedAt };
}

/** The calendar event a pending `calEvent.create` / `calEvent.update` shows, or null for another kind. */
export function optimisticCalEvent(q: QueuedOp, id: number): CalendarEvent | null {
  const event = calEventOfOp(q.op, id, q.hint?.createdAt);
  return event ? markPending(event, q.op.opId) : null;
}

/**
 * A note's "my version" fields of an operation: `{ mine }` (the entry, or null) for every kind as before,
 * and for a calendar event operation `{ mine: null, mineCalEvent }` - the event's own field, so an entry
 * note keeps exactly its shape.
 */
export function mineOfOp(op: SyncOp, id: number, createdAt?: string): { mine: Entry | null; mineCalEvent?: CalendarEvent | null } {
  if (op.kind === 'calEvent.create' || op.kind === 'calEvent.update' || op.kind === 'calEvent.delete') return { mine: null, mineCalEvent: calEventOfOp(op, id, createdAt) };
  return { mine: entryOfOp(op, id, createdAt) };
}

/** The habit a pending `habit.create` shows. */
export function optimisticNewHabit(q: QueuedOp, id: number): Habit | null {
  const op = q.op;
  if (op.kind !== 'habit.create') return null;
  const habit: Habit = {
    ...op.payload,
    id,
    isArchived: false,
    sortOrder: q.hint?.nextSortOrder ?? q.hint?.sortOrder ?? 0,
    createdAt: q.hint?.createdAt ?? op.editedAt,
  };
  return markPending(habit, op.opId);
}

/** `shown` with a pending `habit.update` / `habit.archive` applied. */
export function optimisticHabit(q: QueuedOp, shown: Habit): Habit {
  const op = q.op;
  if (op.kind === 'habit.update') return markPending({ ...shown, ...op.payload }, op.opId);
  if (op.kind === 'habit.archive') return markPending({ ...shown, isArchived: op.payload.archived }, op.opId);
  return shown;
}

/** The log a pending `log.set` shows (`completed` as the server would compute it). */
export function optimisticLog(q: QueuedOp, habitId: number, id: number): HabitLog | null {
  const op = q.op;
  if (op.kind !== 'log.set') return null;
  const habit = q.hint?.habit ?? { target: 1, frequency: 'daily' as const };
  const log: HabitLog = {
    id,
    habitId,
    date: op.date,
    value: op.payload.value,
    completed: isLogCompleted(habit, op.payload.value),
    note: op.payload.note,
  };
  return markPending(log, op.opId);
}

/** `shown` with a pending `settings.patch` applied. */
export function optimisticSettings(q: QueuedOp, shown: AppSettings): AppSettings {
  const op = q.op;
  if (op.kind !== 'settings.patch') return shown;
  return markPending({ ...shown, ...op.payload }, op.opId);
}
