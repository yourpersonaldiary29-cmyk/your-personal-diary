/**
 * Overlay of the calendar events of a window (section 4.6, row "Calendar events", `GET
 * /api/calendar/events?from&to`): a pure function over a cached or fresh answer plus the effects of
 * acknowledged and pending operations - the pattern of the entry list (overlay/entries.ts).
 *
 * The answer lists the events whose date is in [from, to], ordered by date, start time and id (the
 * server's `listCalendarEvents`). Applied in the effects' order (the journal, then the pending
 * operations): a delete removes the event; a written event replaces the one with its id or is added when
 * its date is in the window, and leaves the window when its date no longer is (moved to a day outside it).
 *
 * The duplicate guard. A pending create that was already sent at least once may have been applied with its
 * answer lost: the operation still waits to be sent again (the server answers it `unchanged` by its client
 * id), and the answer may already list the event it made. For such a create whose own id is not in the
 * view, the "open" events are the listed ones with a server id that are alike (same day, start time and
 * name - the guard `sameCreate` of the entry list) and not yet taken by another pending create of this call:
 * - one of them whose `createdAt` is the same instant as the create's `editedAt` (the server stores exactly
 *   the sent time as the new event's `createdAt`) is its PROVEN twin: the create is hidden, the twin taken,
 *   and the record linked to it - every later pending change of the same record (an edit or a delete queued
 *   behind the create, which still carries the local id) is applied to the twin under the twin's id;
 * - otherwise, when one is alike, the create is hidden behind the first of them, which is taken, and nothing
 *   is linked: a later change of the record keeps its local id and is shown as it is (a device whose clock
 *   was ahead of the server's cannot prove its twin - the server stored its own time - and an unrelated
 *   identical event, another device's, must never receive this record's changes);
 * - otherwise the create is shown.
 * One listed event hides at most one pending create. A create never sent cannot have a twin on the server:
 * an identical event written on purpose is shown. The two limits (OFFLINE-DESIGN 4.6): a device whose clock
 * was ahead of the server's at the send (also by a few ms) cannot prove its twin, so a change queued behind
 * the create shows as a second line until the next successful upload; a twin that another device renamed or
 * moved before the retry is not alike any more, so the pending create is shown next to it until the retry.
 */
import type { CalendarEvent } from '@shared/types';
import { markPending, pendingOpIdOf } from '../optimistic';
import type { CalEventEffect, Effects } from './effects';

/** Sort key compare by (date, start time, id): the order of the server's answer. */
export function compareCalEvents(a: Pick<CalendarEvent, 'date' | 'startTime' | 'id'>, b: Pick<CalendarEvent, 'date' | 'startTime' | 'id'>): number {
  if (a.date !== b.date) return a.date < b.date ? -1 : 1;
  if (a.startTime !== b.startTime) return a.startTime < b.startTime ? -1 : 1;
  return a.id - b.id;
}

/** True when a pending create duplicates an event the server already lists (same day, start time and name). */
function sameCreate(a: Pick<CalendarEvent, 'date' | 'startTime' | 'name'>, b: Pick<CalendarEvent, 'date' | 'startTime' | 'name'>): boolean {
  return a.date === b.date && a.startTime === b.startTime && a.name === b.name;
}

/** True when both are real times and the same instant (compared as times, not as strings). */
function sameInstant(a: string | undefined, b: string | undefined): boolean {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const x = Date.parse(a);
  const y = Date.parse(b);
  return Number.isFinite(x) && Number.isFinite(y) && x === y;
}

/**
 * `GET /api/calendar/events?from&to` with the effects applied, sorted by (date, start time, id). The
 * answer itself is not changed (a new array; the events in it are the answer's own or the effects').
 * An event of the answer outside [from, to] is left out.
 */
export function overlayCalEvents(answer: readonly CalendarEvent[], from: string, to: string, fx: Effects): CalendarEvent[] {
  const inWindow = (date: string) => date >= from && date <= to;
  const items = new Map<number, CalendarEvent>();
  for (const ev of Array.isArray(answer) ? answer : []) if (ev && typeof ev.id === 'number' && inWindow(ev.date)) items.set(ev.id, ev);
  /** The record key of a create hidden behind its PROVEN twin -> that twin in the answer. */
  const twins = new Map<string, CalendarEvent>();
  /** The ids of the listed events that already hide a pending create (each hides at most one). */
  const taken = new Set<number>();
  const apply = (f: CalEventEffect) => {
    const twin = f.pending && f.record !== undefined ? twins.get(f.record) : undefined;
    if (f.type === 'delete') {
      items.delete(twin ? twin.id : f.id);
      return;
    }
    let ev = f.event;
    if (twin) {
      // A change queued behind the hidden create: it is the twin's change (same record), under the twin's id.
      const opId = pendingOpIdOf(ev);
      const onTwin = { ...ev, id: twin.id, createdAt: twin.createdAt };
      ev = opId ? markPending(onTwin, opId) : onTwin;
    }
    const was = items.has(ev.id);
    if (f.created && f.pending && f.sent !== false && !was) {
      const open = [...items.values()].filter((s) => s.id > 0 && !taken.has(s.id) && sameCreate(s, ev));
      const own = open.find((s) => sameInstant(s.createdAt, f.editedAt));
      if (own) {
        taken.add(own.id);
        if (f.record !== undefined) twins.set(f.record, own);
        return;
      }
      if (open.length > 0) {
        taken.add(open[0].id);
        return;
      }
    }
    if (inWindow(ev.date)) items.set(ev.id, ev);
    else items.delete(ev.id);
  };
  for (const f of fx.calEvents) apply(f);
  return [...items.values()].sort(compareCalEvents);
}
