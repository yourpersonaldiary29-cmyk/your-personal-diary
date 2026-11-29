import { Router, type NextFunction, type Request, type Response } from 'express';
import type { AppDeps } from '../app';
import { ApiError, ref } from '../errors';
import {
  createCalendarEvent,
  deleteCalendarEvent,
  listCalendarEvents,
  updateCalendarEvent,
  validateCalendarEventInput,
} from '../db/calendar-events-repo';
import { ctxOf } from '../middleware/auth';
import { calendarMonth, calendarRange, validateRange } from '../stats/calendar';
import { parseId, wrap } from './entries';

function queryString(value: unknown): string | undefined {
  return typeof value === 'string' ? value : undefined;
}

/**
 * Parses an integer query parameter; throws a localised validation error when missing or malformed.
 * `labelKey` is the catalogue key of the parameter's display name ('server.calendar.param.year'...).
 */
export function parseIntParam(raw: unknown, field: string, labelKey: string): number {
  const s = queryString(raw);
  if (s === undefined || s.trim() === '') throw ApiError.validation('server.calendar.paramMissing', field, { label: ref(labelKey) });
  if (!/^-?\d+$/.test(s.trim())) throw ApiError.validation('server.calendar.paramInteger', field, { label: ref(labelKey) });
  return Number(s.trim());
}

/**
 * GET /api/calendar/month?year=2026&month=9 -> CalendarMonth
 * GET /api/calendar/range?from&to           -> CalendarDay[] (only days with data)
 *
 * Calendar events (db/calendar-events-repo.ts; not the entry's "significant events"):
 * GET    /api/calendar/events?from&to       -> CalendarEvent[] (by date, start time, id; at most MAX_RANGE_DAYS days)
 * POST   /api/calendar/events               -> 201 CalendarEvent
 * PUT    /api/calendar/events/:id           -> 200 CalendarEvent (404 when missing)
 * DELETE /api/calendar/events/:id           -> 204 (404 when missing)
 * The mount gives them what every data route has: 401, 423 while locked, the hosted quota, the body limit.
 */
export function calendarRouter(_deps: AppDeps): Router {
  const r = Router();

  r.get('/month', (req: Request, res: Response, next: NextFunction) => {
    try {
      const { db } = ctxOf(req);
      const year = parseIntParam(req.query.year, 'year', 'server.calendar.param.year');
      const month = parseIntParam(req.query.month, 'month', 'server.calendar.param.month');
      res.json(calendarMonth(db, year, month));
    } catch (e) {
      next(e);
    }
  });

  r.get('/range', (req: Request, res: Response, next: NextFunction) => {
    try {
      const { db } = ctxOf(req);
      const from = queryString(req.query.from);
      const to = queryString(req.query.to);
      if (!from) throw ApiError.validation('server.calendar.fromMissing', 'from');
      if (!to) throw ApiError.validation('server.calendar.toMissing', 'to');
      res.json(calendarRange(db, from, to));
    } catch (e) {
      next(e);
    }
  });

  r.get(
    '/events',
    wrap((req, res) => {
      const { db } = ctxOf(req);
      const from = queryString(req.query.from);
      const to = queryString(req.query.to);
      if (!from) throw ApiError.validation('server.calendar.fromMissing', 'from');
      if (!to) throw ApiError.validation('server.calendar.toMissing', 'to');
      const range = validateRange(from, to);
      res.json(listCalendarEvents(db, range.from, range.to));
    }),
  );

  r.post(
    '/events',
    wrap((req, res) => {
      const { db } = ctxOf(req);
      const input = validateCalendarEventInput(req.body);
      res.status(201).json(createCalendarEvent(db, input));
    }),
  );

  r.put(
    '/events/:id',
    wrap((req, res) => {
      const { db } = ctxOf(req);
      const id = parseId(req.params.id);
      const input = validateCalendarEventInput(req.body);
      res.json(updateCalendarEvent(db, id, input));
    }),
  );

  r.delete(
    '/events/:id',
    wrap((req, res) => {
      const { db } = ctxOf(req);
      deleteCalendarEvent(db, parseId(req.params.id));
      res.status(204).end();
    }),
  );

  return r;
}
