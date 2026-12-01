/**
 * Overlay of the calendar events of a window (section 4.6, row "Calendar events", `GET
 * /api/calendar/events?from&to`): a pure function over a cached or fresh answer plus the effects of
 * acknowledged and pending operations - the pattern of the entry list (overlay/entries.ts).
 *
 * The answer lists the events whose date is in [from, to], ordered by date, start time and id (the
 * server's `listCalendarEvents`). Applied in the effects' order (the journal, then the pending
 * operations), each by its id: a delete removes the event; a written event replaces the one with its id or
 * is added when its date is in the window, and leaves the window when its date no longer is (moved to a
 * day outside it).
 *
 * There is no guessing. The server names in every event the clientId of the `calEvent.create` that made it
 * (`CalendarEvent.clientId`), and the engine LEARNS from every answer, before this overlay runs, the
 * server id of each of its own creates the answer lists (`OfflineEngine.learnCalEventIds`): from then on
 * the id map shows every pending change of that record under the server id, the create included.
 *
 * The one rule. The effect of a still-pending CREATE whose id is a server id (> 0) that the answer already
 * lists under the create's own clientId is not applied: the server holds that create (its answer was lost and the create waits to be sent
 * again; the server will answer it `unchanged`), and the server's copy is at least as new - another device
 * may have renamed or moved the event since. When the answer does not list that id (an older cached answer
 * of the window), the create adds the event as before. An event of another device that only looks like a
 * pending create (same day, time and name; no clientId, or another one) is never hidden and never hides
 * anything: both are shown.
 */
import type { CalendarEvent } from '@shared/types';
import type { CalEventEffect, Effects } from './effects';

/** Sort key compare by (date, start time, id): the order of the server's answer. */
export function compareCalEvents(a: Pick<CalendarEvent, 'date' | 'startTime' | 'id'>, b: Pick<CalendarEvent, 'date' | 'startTime' | 'id'>): number {
  if (a.date !== b.date) return a.date < b.date ? -1 : 1;
  if (a.startTime !== b.startTime) return a.startTime < b.startTime ? -1 : 1;
  return a.id - b.id;
}

/**
 * The one rule (see the header): true for the effect of a pending create whose id is a server id that the
 * server already holds - an answer lists that id UNDER THE CREATE'S OWN clientId (`held`: listed id ->
 * the clientId the answer names for it). The same id under another clientId (or none) is another event:
 * a restore on the server gave the id again (the engine forgets the mapping when it meets such an answer,
 * `OfflineEngine.learnCalEventIds`); the create is then applied as any change.
 */
export function isHeldCreate(f: CalEventEffect, held: ReadonlyMap<number, string | null | undefined>): boolean {
  return f.type === 'upsert' && f.pending && f.created && f.event.id > 0 && typeof f.clientId === 'string' && held.get(f.event.id) === f.clientId;
}

/** The clientId an answer names for an event, lower case (null: none, or not named). */
export function listedClientId(ev: CalendarEvent): string | null {
  return typeof ev.clientId === 'string' && ev.clientId ? ev.clientId.toLowerCase() : null;
}

/**
 * `GET /api/calendar/events?from&to` with the effects applied, sorted by (date, start time, id). The
 * answer itself is not changed (a new array; the events in it are the answer's own or the effects').
 * An event of the answer outside [from, to] is left out (it still counts as listed for the one rule).
 */
export function overlayCalEvents(answer: readonly CalendarEvent[], from: string, to: string, fx: Effects): CalendarEvent[] {
  const inWindow = (date: string) => date >= from && date <= to;
  const listed = new Map<number, string | null>();
  const items = new Map<number, CalendarEvent>();
  for (const ev of Array.isArray(answer) ? answer : []) {
    if (!ev || typeof ev.id !== 'number') continue;
    listed.set(ev.id, listedClientId(ev));
    if (inWindow(ev.date)) items.set(ev.id, ev);
  }
  for (const f of fx.calEvents) {
    if (f.type === 'delete') {
      items.delete(f.id);
      continue;
    }
    if (isHeldCreate(f, listed)) continue;
    if (inWindow(f.event.date)) items.set(f.event.id, f.event);
    else items.delete(f.event.id);
  }
  return [...items.values()].sort(compareCalEvents);
}
