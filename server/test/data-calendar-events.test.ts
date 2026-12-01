/**
 * Calendar events (`/api/calendar/events`, db/calendar-events-repo.ts, shared/calendar-events.ts):
 * the repository, the four routes inside the calendar router, the capability flag in
 * `GET /api/server/info`, the protection of the existing mount (401, the hosted quota, the body
 * limit; the lock is in session-lock.test.ts) and that no existing answer changes its shape.
 * Fictional data only.
 */
import { beforeEach, describe, expect, it } from 'vitest';
import { CALENDAR_EVENT_LIMITS, checkCalendarEventInput } from '@shared/calendar-events';
import { t } from '@shared/i18n';
import type { CalendarEvent, CalendarMonth, ServerInfo } from '@shared/types';
import {
  createCalendarEvent,
  deleteCalendarEvent,
  getCalendarEvent,
  listCalendarEvents,
  updateCalendarEvent,
  validateCalendarEventInput,
} from '../src/db/calendar-events-repo';
import { DiaryDb } from '../src/db/database';
import { ApiError } from '../src/errors';
import { QUOTA_KEY } from '../src/middleware/quota';
import { MAX_RANGE_DAYS, MAX_YEAR, MIN_YEAR } from '../src/stats/calendar';
import { isIsoDate } from '../src/util/dates';
import { makeTestApp, sampleEntry, testHostedOptions, type TestApp } from './helpers';

const EVENTS = '/api/calendar/events';
const HEBREW = /[א-ת]/;

function catchApi(fn: () => unknown): ApiError {
  try {
    fn();
  } catch (e) {
    if (e instanceof ApiError) return e;
    throw e;
  }
  throw new Error('expected an ApiError to be thrown');
}

function eventInput(over: Record<string, unknown> = {}) {
  return { date: '2026-12-03', name: 'רופא שיניים', description: 'להביא את הכרטיס', startTime: '09:30', endTime: '10:15', reminder: '1d', ...over };
}

describe('calendar events: the repository', () => {
  let db: DiaryDb;
  beforeEach(async () => {
    db = await DiaryDb.create();
  });

  it('the repository validator is the shared one: same value, first problem as a server.calendarEvents key with its field', () => {
    for (const body of [eventInput(), eventInput({ name: '  x  ', description: undefined, endTime: null, reminder: undefined })]) {
      expect(validateCalendarEventInput(body)).toEqual(checkCalendarEventInput(body).value);
    }
    const cases: Array<[Record<string, unknown> | unknown, string, string | undefined, object | undefined]> = [
      [null, 'server.calendarEvents.bodyObject', undefined, undefined],
      [eventInput({ date: '2026-02-30' }), 'server.calendarEvents.dateInvalid', 'date', undefined],
      [eventInput({ name: ' ' }), 'server.calendarEvents.nameRequired', 'name', undefined],
      [eventInput({ name: 'n'.repeat(101) }), 'server.calendarEvents.nameTooLong', 'name', { max: 100 }],
      [eventInput({ description: 3 }), 'server.calendarEvents.descriptionText', 'description', undefined],
      [eventInput({ description: 'd'.repeat(2001) }), 'server.calendarEvents.descriptionTooLong', 'description', { max: 2000 }],
      [eventInput({ startTime: '9:30' }), 'server.calendarEvents.startInvalid', 'startTime', undefined],
      [eventInput({ endTime: '25:00' }), 'server.calendarEvents.endInvalid', 'endTime', undefined],
      [eventInput({ endTime: '09:30' }), 'server.calendarEvents.endAfterStart', 'endTime', undefined],
      [eventInput({ reminder: '2w' }), 'server.calendarEvents.reminderInvalid', 'reminder', undefined],
    ];
    for (const [body, key, field, params] of cases) {
      const e = catchApi(() => validateCalendarEventInput(body));
      expect({ key: e.key, field: e.field, params: e.params, status: e.status }).toEqual({ key, field, params, status: 400 });
    }
    // The first problem in the order of the form wins.
    expect(catchApi(() => validateCalendarEventInput({ name: '', startTime: 'x' })).key).toBe('server.calendarEvents.dateInvalid');
  });

  it('the shared limits match the calendar and the date test of the server', () => {
    expect([CALENDAR_EVENT_LIMITS.minYear, CALENDAR_EVENT_LIMITS.maxYear]).toEqual([MIN_YEAR, MAX_YEAR]);
    for (const date of ['2026-02-29', '2028-02-29', '2026-04-31', '2026-13-01', '2026-00-10', '1970-01-01', '2200-12-31', '2026-1-01', ' 2026-01-01']) {
      expect({ date, ok: checkCalendarEventInput(eventInput({ date })).issues.length === 0 }).toEqual({ date, ok: isIsoDate(date) });
    }
  });

  it('creates, reads, lists, updates and deletes; opts.at is the time of an offline write', () => {
    const a = createCalendarEvent(db, validateCalendarEventInput(eventInput()), { at: '2026-11-20T08:00:00.000Z' });
    expect(a).toEqual({
      id: a.id,
      date: '2026-12-03',
      name: 'רופא שיניים',
      description: 'להביא את הכרטיס',
      startTime: '09:30',
      endTime: '10:15',
      reminder: '1d',
      createdAt: '2026-11-20T08:00:00.000Z',
      updatedAt: '2026-11-20T08:00:00.000Z',
      clientId: null,
    } satisfies CalendarEvent);
    expect(getCalendarEvent(db, a.id)).toEqual(a);
    const b = createCalendarEvent(db, validateCalendarEventInput(eventInput({ name: 'b', endTime: null, reminder: 'none', description: undefined })));
    expect(b.endTime).toBeNull();
    expect(b.description).toBe('');
    expect(b.createdAt).toBe(b.updatedAt);
    const edited = updateCalendarEvent(db, a.id, validateCalendarEventInput(eventInput({ name: 'edited' })), { at: '2026-11-21T09:00:00.000Z' });
    expect(edited).toMatchObject({ name: 'edited', createdAt: '2026-11-20T08:00:00.000Z', updatedAt: '2026-11-21T09:00:00.000Z' });
    expect(listCalendarEvents(db, '2026-12-03', '2026-12-03').map((e) => e.id)).toEqual([a.id, b.id]);
    deleteCalendarEvent(db, a.id);
    expect(catchApi(() => getCalendarEvent(db, a.id)).status).toBe(404);
    expect(catchApi(() => deleteCalendarEvent(db, a.id)).status).toBe(404);
    expect(catchApi(() => updateCalendarEvent(db, a.id, validateCalendarEventInput(eventInput()))).status).toBe(404);
    expect(listCalendarEvents(db, '2026-01-01', '2026-12-31').map((e) => e.id)).toEqual([b.id]);
  });

  it('clientId: stored by a create that passes one, null without; an update keeps it; two events never share one', () => {
    const clientId = '0f8fad5b-d9cb-469f-a165-70867728950e';
    const synced = createCalendarEvent(db, validateCalendarEventInput(eventInput()), { at: '2026-11-20T08:00:00.000Z', clientId });
    const plain = createCalendarEvent(db, validateCalendarEventInput(eventInput({ name: 'plain' })));
    expect([synced.clientId, plain.clientId]).toEqual([clientId, null]);
    expect(db.all('SELECT id, client_id FROM calendar_events ORDER BY id')).toEqual([
      { id: synced.id, client_id: clientId },
      { id: plain.id, client_id: null },
    ]);
    // Every read carries it: one event, the list.
    expect(getCalendarEvent(db, synced.id).clientId).toBe(clientId);
    expect(listCalendarEvents(db, '2026-12-03', '2026-12-03').map((e) => e.clientId)).toEqual([clientId, null]);
    // An update replaces the content, never the clientId (also not from a body that carries one).
    const edited = updateCalendarEvent(db, synced.id, validateCalendarEventInput({ ...eventInput({ name: 'edited' }), clientId: 'f'.repeat(36) }));
    expect(edited).toMatchObject({ name: 'edited', clientId });
    expect(updateCalendarEvent(db, plain.id, validateCalendarEventInput({ ...eventInput(), clientId })).clientId).toBeNull();
    // The unique index: a second row with the same clientId is refused by the database; many rows without one are fine.
    expect(() => createCalendarEvent(db, validateCalendarEventInput(eventInput({ name: 'twin' })), { clientId })).toThrow(/UNIQUE/);
    createCalendarEvent(db, validateCalendarEventInput(eventInput({ name: 'plain 2' })));
    expect(listCalendarEvents(db, '2026-12-03', '2026-12-03').map((e) => [e.name, e.clientId])).toEqual([
      ['edited', clientId],
      ['רופא שיניים', null],
      ['plain 2', null],
    ]);
  });

  it('an update of a missing event answers 404 and writes nothing', () => {
    db.markClean();
    const before = db.writeSequence;
    expect(catchApi(() => updateCalendarEvent(db, 999, validateCalendarEventInput(eventInput()))).status).toBe(404);
    expect({ dirty: db.isDirty(), seq: db.writeSequence }).toEqual({ dirty: false, seq: before });
  });
});

describe('calendar events: the routes', () => {
  let app: TestApp;
  beforeEach(async () => {
    app = await makeTestApp();
  });

  it('POST 201, PUT 200, DELETE 204, then 404 in Hebrew', async () => {
    const created = await app.post(EVENTS, eventInput({ name: '  פגישה  ', extra: 'ignored' }));
    expect(created.status).toBe(201);
    const ev = created.body as CalendarEvent;
    expect(ev).toMatchObject({ name: 'פגישה', date: '2026-12-03', startTime: '09:30', endTime: '10:15', reminder: '1d' });
    expect(ev).not.toHaveProperty('extra');
    expect(Number.isInteger(ev.id) && ev.id > 0).toBe(true);
    expect(Date.parse(ev.updatedAt)).not.toBeNaN();

    const minimal = await app.post(EVENTS, { date: '2026-12-03', name: 'בלי שעת סיום', startTime: '08:00' });
    expect(minimal.status).toBe(201);
    expect(minimal.body).toMatchObject({ description: '', endTime: null, reminder: 'none' });

    const put = await app.put(`${EVENTS}/${ev.id}`, eventInput({ name: 'פגישה שנדחתה', date: '2026-12-04', endTime: '', reminder: 'none' }));
    expect(put.status).toBe(200);
    expect(put.body).toMatchObject({ id: ev.id, name: 'פגישה שנדחתה', date: '2026-12-04', endTime: null, reminder: 'none', createdAt: ev.createdAt });

    expect((await app.del(`${EVENTS}/${ev.id}`)).status).toBe(204);
    const notFound = t('he', 'server.error.notFound', { what: t('he', 'server.calendarEvents.notFound') });
    for (const res of [await app.del(`${EVENTS}/${ev.id}`), await app.put(`${EVENTS}/${ev.id}`, eventInput())]) {
      expect(res.status).toBe(404);
      expect(res.body).toEqual({ code: 'NOT_FOUND', message: notFound });
    }
    expect(notFound).toContain('האירוע בלוח השנה');
    // A bad id is refused like the other data routes.
    expect((await app.del(`${EVENTS}/abc`)).body).toMatchObject({ code: 'VALIDATION', field: 'id' });
    expect((await app.put(`${EVENTS}/0`, eventInput())).status).toBe(400);
  });

  it('clientId is null for an event made by POST, in every answer; no body can set it (POST or PUT)', async () => {
    const forged = '0f8fad5b-d9cb-469f-a165-70867728950e';
    const created = await app.post(EVENTS, { ...eventInput(), clientId: forged });
    expect(created.status).toBe(201);
    expect(created.body).toHaveProperty('clientId', null);
    const ev = created.body as CalendarEvent;
    const listed = (await app.get(`${EVENTS}?from=2026-12-03&to=2026-12-03`)).body as CalendarEvent[];
    expect(listed).toEqual([{ ...ev, clientId: null }]);
    const put = await app.put(`${EVENTS}/${ev.id}`, { ...eventInput({ name: 'renamed' }), clientId: forged });
    expect(put.status).toBe(200);
    expect(put.body).toMatchObject({ id: ev.id, name: 'renamed', clientId: null });
    expect(app.db.all('SELECT client_id FROM calendar_events')).toEqual([{ client_id: null }]);
  });

  it('a lone surrogate is stored as one U+FFFD, the same as through the sync, so the stored name can be saved again', async () => {
    const name = 'n'.repeat(99) + '\uD83D';
    const created = await app.post(EVENTS, eventInput({ name }));
    expect(created.status).toBe(201);
    const ev = created.body as CalendarEvent;
    expect(ev.name).toBe('n'.repeat(99) + '�');
    const listed = (await app.get(`${EVENTS}?from=2026-12-03&to=2026-12-03`)).body as CalendarEvent[];
    expect(listed.find((e) => e.id === ev.id)?.name).toBe(ev.name);
    expect((await app.put(`${EVENTS}/${ev.id}`, eventInput({ name: ev.name }))).status).toBe(200);
  });

  it('every refusal names its field and is in the language of the request', async () => {
    const cases: Array<[unknown, string, string | undefined, Record<string, number> | undefined]> = [
      [[1, 2], 'server.calendarEvents.bodyObject', undefined, undefined],
      [eventInput({ date: '2026-02-30' }), 'server.calendarEvents.dateInvalid', 'date', undefined],
      [eventInput({ date: '1969-12-31' }), 'server.calendarEvents.dateInvalid', 'date', undefined],
      [eventInput({ date: '2201-01-01' }), 'server.calendarEvents.dateInvalid', 'date', undefined],
      [eventInput({ name: undefined }), 'server.calendarEvents.nameRequired', 'name', undefined],
      [eventInput({ name: 'n'.repeat(101) }), 'server.calendarEvents.nameTooLong', 'name', { max: 100 }],
      [eventInput({ description: ['x'] }), 'server.calendarEvents.descriptionText', 'description', undefined],
      [eventInput({ description: 'd'.repeat(2001) }), 'server.calendarEvents.descriptionTooLong', 'description', { max: 2000 }],
      [eventInput({ startTime: undefined }), 'server.calendarEvents.startInvalid', 'startTime', undefined],
      [eventInput({ startTime: '24:00' }), 'server.calendarEvents.startInvalid', 'startTime', undefined],
      [eventInput({ endTime: '10:5' }), 'server.calendarEvents.endInvalid', 'endTime', undefined],
      [eventInput({ endTime: '09:30' }), 'server.calendarEvents.endAfterStart', 'endTime', undefined],
      [eventInput({ endTime: '08:00' }), 'server.calendarEvents.endAfterStart', 'endTime', undefined],
      [eventInput({ reminder: 'tomorrow' }), 'server.calendarEvents.reminderInvalid', 'reminder', undefined],
    ];
    for (const [body, key, field, params] of cases) {
      const res = await app.post(EVENTS, body as object);
      const expected: Record<string, unknown> = { code: 'VALIDATION', message: t('he', key, params) };
      if (field) expected.field = field;
      expect({ key, status: res.status, body: res.body }).toEqual({ key, status: 400, body: expected });
    }
    // The same refusal through PUT, and in English when the request asks for it.
    const ev = (await app.post(EVENTS, eventInput())).body as CalendarEvent;
    const en = await app.put(`${EVENTS}/${ev.id}`, eventInput({ endTime: '09:00' })).set('Accept-Language', 'en');
    expect(en.body).toEqual({ code: 'VALIDATION', message: 'The end time must be after the start time', field: 'endTime' });
    expect(t('he', 'server.calendarEvents.nameRequired')).toMatch(HEBREW);
    // Nothing was stored by a refused request.
    expect((await app.get(`${EVENTS}?from=2026-01-01&to=2026-12-31`)).body).toHaveLength(1);
  });

  it('accepts the longest texts and keeps newlines in the description', async () => {
    const name = 'n'.repeat(CALENDAR_EVENT_LIMITS.nameMax);
    const description = `שורה 1\nשורה 2${'d'.repeat(CALENDAR_EVENT_LIMITS.descriptionMax - 13)}`;
    const res = await app.post(EVENTS, eventInput({ name, description: `  ${description}  ` }));
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ name, description });
  });

  it('GET lists the range by date, start time and id; missing from / to; the 400-day limit', async () => {
    const ids: Record<string, number> = {};
    for (const [label, date, startTime] of [
      ['late', '2026-12-03', '18:00'],
      ['early', '2026-12-03', '07:00'],
      ['early2', '2026-12-03', '07:00'],
      ['before', '2026-11-30', '12:00'],
      ['outside', '2027-01-01', '00:00'],
    ] as const) {
      ids[label] = ((await app.post(EVENTS, eventInput({ name: label, date, startTime, endTime: null }))).body as CalendarEvent).id;
    }
    const list = await app.get(`${EVENTS}?from=2026-11-30&to=2026-12-31`);
    expect(list.status).toBe(200);
    expect((list.body as CalendarEvent[]).map((e) => e.name)).toEqual(['before', 'early', 'early2', 'late']);
    expect((await app.get(`${EVENTS}?from=2026-12-03&to=2026-12-03`)).body.map((e: CalendarEvent) => e.id)).toEqual([ids.early, ids.early2, ids.late]);
    expect((await app.get(`${EVENTS}?from=2025-01-01&to=2025-01-31`)).body).toEqual([]);

    expect((await app.get(`${EVENTS}?to=2026-12-31`)).body).toEqual({ code: 'VALIDATION', message: t('he', 'server.calendar.fromMissing'), field: 'from' });
    expect((await app.get(`${EVENTS}?from=2026-12-01`)).body).toEqual({ code: 'VALIDATION', message: t('he', 'server.calendar.toMissing'), field: 'to' });
    expect((await app.get(`${EVENTS}?from=2026-12-31&to=2026-12-01`)).body).toMatchObject({ code: 'VALIDATION', field: 'from' });
    expect((await app.get(`${EVENTS}?from=2026-12-xx&to=2026-12-31`)).status).toBe(400);
    // 400 days are allowed, 401 are not.
    expect((await app.get(`${EVENTS}?from=2026-01-01&to=2027-02-04`)).status).toBe(200);
    const tooLong = await app.get(`${EVENTS}?from=2026-01-01&to=2027-02-05`);
    expect(tooLong.body).toEqual({ code: 'VALIDATION', message: t('he', 'server.calendar.rangeTooLong', { max: MAX_RANGE_DAYS }), field: 'to' });
  });

  it('GET /api/calendar/month and /range answer exactly the same with and without events', async () => {
    await app.post('/api/entries', sampleEntry({ date: '2026-12-03' }));
    const month = async () => (await app.get('/api/calendar/month?year=2026&month=12')).body as CalendarMonth;
    const range = async () => (await app.get('/api/calendar/range?from=2026-12-01&to=2026-12-31')).body;
    const day = async () => (await app.get('/api/entries/day/2026-12-05')).body;
    const before = { month: await month(), range: await range(), day: await day() };
    expect(before.month.days).toHaveLength(31);
    await app.post(EVENTS, eventInput({ date: '2026-12-03' }));
    await app.post(EVENTS, eventInput({ date: '2026-12-05', name: 'event-only day' }));
    expect({ month: await month(), range: await range(), day: await day() }).toEqual(before);
  });

  it('refuses a request without a session (401) and a body over the data limit (413)', async () => {
    expect((await app.anon().get(`${EVENTS}?from=2026-12-01&to=2026-12-31`)).status).toBe(401);
    expect((await app.anon().post(EVENTS).send(eventInput())).status).toBe(401);
    expect((await app.anon().put(`${EVENTS}/1`).send(eventInput())).status).toBe(401);
    expect((await app.anon().delete(`${EVENTS}/1`)).status).toBe(401);
    const huge = await app.post(EVENTS, eventInput({ description: 'x'.repeat(2 * 1024 * 1024 + 10) }));
    expect(huge.status).toBe(413);
    expect((await app.get(`${EVENTS}?from=2026-01-01&to=2026-12-31`)).body).toEqual([]);
  });

  it('GET /api/server/info reports calendarEvents: 1 on a local server', async () => {
    const info = (await app.anon().get('/api/server/info')).body as ServerInfo;
    expect(info.calendarEvents).toBe(1);
    expect(info.offlineSync).toBeUndefined();
  });
});

describe('calendar events on a hosted server', () => {
  const HOST = 'diary.example';
  const hosted = (a: TestApp) => ({
    get: (url: string) => a.get(url).set('Host', HOST).set('X-Forwarded-Proto', 'https'),
    post: (url: string, body: object) => a.post(url, body).set('Host', HOST).set('X-Forwarded-Proto', 'https'),
    put: (url: string, body: object) => a.put(url, body).set('Host', HOST).set('X-Forwarded-Proto', 'https'),
    del: (url: string) => a.del(url).set('Host', HOST).set('X-Forwarded-Proto', 'https'),
  });

  it('reports calendarEvents: 1 next to offlineSync, also with the offline-sync kill switch on', async () => {
    const on = hosted(await makeTestApp({ hosted: testHostedOptions() }));
    expect(((await on.get('/api/server/info')).body as ServerInfo)).toMatchObject({ offlineSync: 1, calendarEvents: 1 });
    const off = hosted(await makeTestApp({ hosted: testHostedOptions({ offlineSync: false }) }));
    const info = (await off.get('/api/server/info')).body as ServerInfo;
    expect(info.calendarEvents).toBe(1);
    expect(info.offlineSync).toBeUndefined();
  });

  it('the quota refuses POST and PUT (507) and lets GET and DELETE through', async () => {
    const app = await makeTestApp({ hosted: testHostedOptions({ maxDiaryBytes: 1 }) });
    const ev = createCalendarEvent(app.db, validateCalendarEventInput(eventInput()));
    const api = hosted(app);
    const refused = await api.post(EVENTS, eventInput()).set('Accept-Language', 'en');
    expect(refused.status).toBe(507);
    expect(refused.body).toEqual({ code: 'IO', message: t('en', QUOTA_KEY, { max: 1 }) });
    expect((await api.put(`${EVENTS}/${ev.id}`, eventInput({ name: 'renamed' }))).status).toBe(507);
    expect((await api.get(`${EVENTS}?from=2026-12-01&to=2026-12-31`)).body).toEqual([ev]);
    expect((await api.del(`${EVENTS}/${ev.id}`)).status).toBe(204);
    expect(listCalendarEvents(app.db, '2026-01-01', '2026-12-31')).toEqual([]);
  });
});

