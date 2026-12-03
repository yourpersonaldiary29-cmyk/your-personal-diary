import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { monthViewContaining, monthViewFor } from '@shared/calendars/month-view';
import type { SyncOp } from '@shared/sync';
import type { CalendarDay, CalendarEvent, CalendarEventInput, DaySummary, EntryInput, EntryPage, HabitInput } from '@shared/types';
import * as api from '@/api';
import { __setApiBaseForTests, ApiClientError, isConnectionError, request, setApiTransport, withQuery, type ApiTransport } from '@/api/client';
import { __resetConnectionForTests } from '@/api/connection';
import { CALENDAR_SYSTEM_KEY } from '@/utils/calendar-extras';
import { resolveView } from '@/utils/calendar-years';
import { addDays, todayIso } from '@/utils/dates';
import { isPartialView, NotCachedError, type OfflineEngine } from './engine';
import { offline } from './index';
import { calEventsReminderWindow, warmUp } from './facade';
import { isPendingRecord } from './optimistic';
import { entryToSummary } from './overlay/effects';
import { getSyncStatus } from './status';
import { bootDevice, DANA, fakeKeyVault, fakeMirror, installWebCrypto, LIOR, resetOfflineTestEnv, waitFor, waitForAsync, wireDevice } from './test-utils/env';
import { FakeSyncServer } from './test-utils/fake-sync-server';

beforeAll(() => installWebCrypto());

function entryInput(title: string, over: Partial<EntryInput> = {}): EntryInput {
  return { date: '2026-10-23', time: '08:00', title, body: `${title} body`, mood: 7, emotions: [], energy: 4, stress: null, sleepQuality: null, sleepHours: 7, exerciseMinutes: null, exerciseType: '', events: [], people: ['Noa'], location: 'Park', notes: '', tags: ['walk'], ...over };
}

function okJson(body: unknown, status = 200): Response {
  const text = JSON.stringify(body);
  return { ok: status < 400, status, headers: { get: () => null }, text: async () => text, json: async () => body } as unknown as Response;
}

describe('facade disabled: requests identical to today', () => {
  let transport: ReturnType<typeof vi.fn<ApiTransport>>;

  beforeEach(() => {
    __resetConnectionForTests();
    __setApiBaseForTests('');
    transport = vi.fn<ApiTransport>(async (url) => (url.includes('/api/entries/') ? okJson(undefined, 204) : okJson({ items: [], total: 0 })));
    setApiTransport(transport);
  });

  afterEach(() => {
    setApiTransport(null);
    __setApiBaseForTests(null);
  });

  it('every wrapped group sends the same URL, method, body and init keys as the plain functions', async () => {
    expect(offline.isActive()).toBe(false);
    const input = entryInput('Plain');
    await api.entries.create(input);
    await api.entries.list({ from: '2026-10-01', text: 'walk' });
    await api.entries.get(5).catch(() => undefined);
    await api.entries.remove(5);
    await api.habits.log({ habitId: 3, date: '2026-10-23', value: 2 });
    await api.habits.archive(3, true);
    await api.settings.update({ theme: 'dark' });
    await api.calendar.month(2026, 10);
    await api.insights.home();
    const calls = transport.mock.calls.map(([url, init]) => ({ url, method: init.method, body: init.body, keys: Object.keys(init).sort().join(',') }));
    const keys = 'body,credentials,headers,method,signal';
    expect(calls).toEqual([
      { url: '/api/entries', method: 'POST', body: JSON.stringify(input), keys },
      { url: '/api/entries?from=2026-10-01&text=walk', method: 'GET', body: undefined, keys },
      { url: '/api/entries/5', method: 'GET', body: undefined, keys },
      { url: '/api/entries/5', method: 'DELETE', body: undefined, keys },
      { url: '/api/habits/logs', method: 'PUT', body: JSON.stringify({ habitId: 3, date: '2026-10-23', value: 2 }), keys },
      { url: '/api/habits/3/archive', method: 'PATCH', body: JSON.stringify({ archived: true }), keys },
      { url: '/api/settings', method: 'PUT', body: JSON.stringify({ theme: 'dark' }), keys },
      { url: '/api/calendar/month?year=2026&month=10', method: 'GET', body: undefined, keys },
      { url: '/api/home', method: 'GET', body: undefined, keys },
    ]);
    expect(transport.mock.calls.every(([, init]) => init.signal === undefined)).toBe(true);
  });

  it('the calendar range of a Hebrew or Hijri month goes out as the plain request too', async () => {
    await api.calendar.range('2026-09-12', '2026-10-11');
    expect(transport.mock.calls.map(([url, init]) => `${init.method} ${url}`)).toEqual(['GET /api/calendar/range?from=2026-09-12&to=2026-10-11']);
  });

  it('keeps the methods that are out of scope untouched', () => {
    expect(typeof api.habits.reorder).toBe('function');
    expect(typeof api.entries.day).toBe('function');
    expect(Object.keys(api.entries).sort()).toEqual(['create', 'day', 'get', 'list', 'locations', 'people', 'remove', 'tags', 'update']);
  });
});

describe('facade enabled (sections 4.3 and 4.6)', () => {
  let server: FakeSyncServer;

  beforeEach(() => {
    server = new FakeSyncServer();
  });

  afterEach(async () => {
    await resetOfflineTestEnv();
  });

  it('a write confirmed within 2 s resolves with the server record (the real id)', async () => {
    await bootDevice({ server, rememberMe: false, app: false });
    expect(offline.isActive()).toBe(true);
    const saved = await api.entries.create(entryInput('Online'));
    expect(saved.id).toBe(1);
    expect(isPendingRecord(saved)).toBe(false);
    expect(server.diary(DANA).entries.get(1)?.title).toBe('Online');
    expect(offline.pending()).toHaveLength(0);
    const updated = await api.entries.update(1, entryInput('Online v2'));
    expect(updated.updatedAt > saved.updatedAt).toBe(true);
    await api.entries.remove(1);
    expect(server.diary(DANA).entries.size).toBe(0);
  });

  it('after 2 s without an answer the write resolves with an optimistic record; the upload finishes by itself', async () => {
    await bootDevice({ server, rememberMe: false, app: false });
    server.latencyMs = 2600;
    const started = Date.now();
    const saved = await api.entries.create(entryInput('Slow'));
    expect(Date.now() - started).toBeGreaterThanOrEqual(1900);
    expect(Date.now() - started).toBeLessThan(2500);
    expect(saved.id).toBe(-1);
    expect(isPendingRecord(saved)).toBe(true);
    server.latencyMs = 0;
    await waitFor(() => offline.serverIdOf(-1) === 1, 6000);
    expect(server.diary(DANA).entries.size).toBe(1);
  }, 15000);

  it('a 400 within the window rejects with the ApiClientError and removes the operation (no note)', async () => {
    await bootDevice({ server, rememberMe: false, app: false });
    const err = await api.entries.create(entryInput('x'.repeat(300))).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(ApiClientError);
    expect(err).toMatchObject({ status: 400, code: 'VALIDATION', field: 'title' });
    expect(offline.pending()).toHaveLength(0);
    expect(offline.notes.list()).toEqual([]);
    expect(getSyncStatus().attention).toBe(0);
  });

  it('offline: the form keeps working and reads come from the cache with the overlay', async () => {
    // The day before today, not a fixed date: the warm-up lists the entries of the last 30 days only, so with the
    // fixed 22 October 2026 this test began to fail on 22 November 2026.
    const today = new Date().toISOString().slice(0, 10);
    server.seedEntry(DANA, { title: 'Earlier', date: addDays(today, -1), tags: ['walk'] });
    server.seedHabit(DANA, { name: 'Water', target: 2 });
    const { engine } = await bootDevice({ server, rememberMe: true, app: true });
    await waitFor(() => engine.cache.bytes > 0 && server.calls('/api/entries/day/').length > 0, 6000);
    server.mode = 'down';

    const created = await api.entries.create(entryInput('Offline', { date: today }));
    expect(created.id).toBe(-1);
    expect(getSyncStatus().pending).toBe(1);

    const page = await api.entries.list({ from: '2026-10-01', to: today, limit: 500 });
    expect(page.items.map((i) => i.title)).toEqual(['Offline', 'Earlier']);
    expect(page.total).toBe(2);

    const byId = await api.entries.get(-1);
    expect(byId.title).toBe('Offline');
    expect(isPendingRecord(byId)).toBe(true);

    const home = await api.insights.home();
    expect(home.totalEntries).toBe(2);
    expect(home.lastEntry?.id).toBe(-1);

    const progress = await api.habits.progress(today);
    expect(progress.map((p) => p.habit.name)).toEqual(['Water']);
    const logged = await api.habits.log({ habitId: progress[0].habit.id, date: today, value: 2 });
    expect(logged.completed).toBe(true);
    const again = await api.habits.progress(today);
    expect(again[0]).toMatchObject({ weekTotal: 2, targetMet: true, today: { value: 2 } });

    const settings = await api.settings.update({ theme: 'dark' });
    expect(settings.theme).toBe('dark');
    expect((await api.settings.get()).theme).toBe('dark');

    const tags = await api.entries.tags();
    expect(tags).toEqual([{ name: 'walk', count: 2 }]);

    // Online-only reads stay what they are: a connection error.
    const insights = await api.insights.report('30d').catch((e: unknown) => e);
    expect(isConnectionError(insights)).toBe(true);
    // A view that was never cached and cannot be synthesised: "not cached yet".
    const status = await api.habits.status('2026-01-01', '2026-01-31').catch((e: unknown) => e);
    expect(status).toBeInstanceOf(NotCachedError);

    // Back online: everything uploads, the list shows the server ids.
    server.mode = 'online';
    await offline.drain();
    expect(getSyncStatus().pending).toBe(0);
    expect(server.diary(DANA).entries.size).toBe(2);
    expect(server.diary(DANA).settings.theme).toBe('dark');
    const fresh = await api.entries.list({ from: '2026-10-01', to: today, limit: 500 });
    expect(fresh.items.every((i) => i.id > 0)).toBe(true);
    expect(offline.serverIdOf(-1)).toBe(2);
  }, 20000);

  it('a cached GET /api/entries/:id that now answers 404 deletes its row', async () => {
    const e1 = server.seedEntry(DANA, { title: 'Soon gone' });
    const { engine } = await bootDevice({ server, rememberMe: true, app: true });
    await api.entries.get(e1.id);
    expect(await engine.cache.get(`/api/entries/${e1.id}`)).not.toBeNull();
    server.deleteEntry(DANA, e1.id);
    const err = await api.entries.get(e1.id).catch((e: unknown) => e);
    expect(err).toMatchObject({ status: 404 });
    expect(await engine.cache.get(`/api/entries/${e1.id}`)).toBeNull();
  });

  it('a day never cached is synthesised from cached entries and marked partial', async () => {
    // Yesterday, not a fixed date: the warm-up caches the days of the entries of the last 30 days only (a fixed
    // 22 October 2026 fell out of that window on 22 November 2026).
    const known = addDays(todayIso(), -1);
    server.seedEntry(DANA, { title: 'Known', date: known, mood: 4 });
    const { engine } = await bootDevice({ server, rememberMe: true, app: true });
    await waitForAsync(async () => (await engine.cache.get(`/api/entries/day/${known}`)) !== null, 6000);
    await engine.cache.delete(`/api/entries/day/${known}`);
    server.mode = 'down';
    const day = await api.entries.day(known);
    expect(day.entries.map((e) => e.title)).toEqual(['Known']);
    expect(day.moodAvg).toBe(4);
    expect(isPartialView(day)).toBe(true);
  }, 15000);

  it('a guest or a server without the flag leaves the facade disabled', async () => {
    server.offlineSyncFlag = false;
    const { account } = (await import('./test-utils/env')).wireDevice({ server, rememberMe: true, app: true });
    const outcome = await offline.start({ user: account.user, rememberMe: true, token: account.token });
    expect(outcome).toEqual({ enabled: false, reason: 'unsupported' });
    expect(offline.isActive()).toBe(false);
    server.offlineSyncFlag = true;
    const guest = await offline.start({ user: { ...account.user, guest: true }, rememberMe: false, token: account.token });
    expect(guest).toEqual({ enabled: false, reason: 'guest' });
  });
});

/** One line per day of a calendar answer: "date count title+title". */
function lines(days: readonly CalendarDay[]): string[] {
  return days.map((d) => `${d.date} ${d.entryCount} ${d.titles.join('+')}`);
}

/** A few milliseconds, so two cached answers never share their `cachedAt`. */
const tick = () => new Promise((r) => setTimeout(r, 5));

/** Makes the cached row of `url` look `days` days older (the cache keeps when each answer arrived). */
async function ageCached(engine: OfflineEngine, url: string, days: number): Promise<void> {
  const key = await engine.cache.keyOf(url);
  await engine.cache.store.tx(['cache'], 'readwrite', async (t) => {
    const row = await t.get('cache', key);
    if (!row) throw new Error(`not cached: ${url}`);
    await t.put('cache', { ...row, cachedAt: row.cachedAt - days * 86_400_000 });
  });
}

describe('offline: a month of any calendar system the cache never held (OFFLINE-CALENDARS, section 4.6 "Missing views")', () => {
  // Tishrei 5787 runs from 12 September to 11 October 2026 (the same civil days as Rabiʻ II 1448).
  const TISHREI = monthViewFor('hebrew', 5787, 1, 'en');
  let server: FakeSyncServer;

  beforeEach(() => {
    server = new FakeSyncServer();
  });

  afterEach(async () => {
    await resetOfflineTestEnv();
  });

  /** A device with "Remember me" whose start-up warm-up has run (its last request when no entry is recent: the locations). */
  async function device() {
    const booted = await bootDevice({ server, rememberMe: true, app: true });
    await waitForAsync(async () => (await booted.engine.cache.get('/api/entries/meta/locations')) !== null, 6000);
    return booted;
  }

  it('an uncached Hebrew month is put together from a cached Gregorian month and cached entries, marked partial', async () => {
    expect([TISHREI.firstDay, TISHREI.lastDay]).toEqual(['2026-09-12', '2026-10-11']);
    server.seedHabit(DANA, { name: 'Water', target: 2 });
    server.seedEntry(DANA, { title: 'Before Tishrei', date: '2026-09-11' });
    server.seedEntry(DANA, { title: 'Rosh Hashana', date: '2026-09-12', mood: 8, energy: 6 });
    const trip = server.seedEntry(DANA, { title: 'Sukkot trip', date: '2026-10-03', mood: 5 });
    server.seedEntry(DANA, { title: 'Never on this device', date: '2026-10-05' });
    await device();
    // Online the device showed September (a Gregorian month) and opened one October entry - nothing of Tishrei.
    await api.calendar.month(2026, 9);
    await api.entries.get(trip.id);
    server.mode = 'down';

    const days = await api.calendar.range(TISHREI.firstDay, TISHREI.lastDay);
    expect(isPartialView(days)).toBe(true);
    // Only the days with data, as the server's range answer lists them.
    expect(lines(days)).toEqual(['2026-09-12 1 Rosh Hashana', '2026-10-03 1 Sukkot trip']);
    // A day of the cached month keeps the month's numbers; a day known from an entry has its count and title (no averages)
    // and the habit total of the reported past days.
    expect(days[0]).toMatchObject({ mood: 8, energy: 6, hasEntry: true, habitsCompleted: 0, habitsTotal: 1 });
    expect(days[1]).toMatchObject({ mood: null, energy: null, stress: null, sleepHours: null, hasEntry: true, habitsCompleted: 0, habitsTotal: 1 });
  });

  it('the same for a Hijri month: Ramadan 1447 from a cached March and a cached February entry', async () => {
    const ramadan = monthViewFor('hijri', 1447, 9, 'en');
    expect([ramadan.firstDay, ramadan.lastDay]).toEqual(['2026-02-18', '2026-03-19']);
    const first = server.seedEntry(DANA, { title: 'First night', date: '2026-02-18', time: '20:00' });
    server.seedEntry(DANA, { title: 'Iftar', date: '2026-03-10', time: '19:00', mood: 9 });
    server.seedEntry(DANA, { title: 'Late', date: '2026-03-10', time: '23:00', mood: 7 });
    server.seedEntry(DANA, { title: 'After Ramadan', date: '2026-03-20' });
    await device();
    await api.calendar.month(2026, 3);
    await api.entries.get(first.id);
    server.mode = 'down';

    const days = await api.calendar.range(ramadan.firstDay, ramadan.lastDay);
    expect(isPartialView(days)).toBe(true);
    expect(lines(days)).toEqual(['2026-02-18 1 First night', '2026-03-10 2 Iftar+Late']);
    expect(days.map((d) => d.mood)).toEqual([null, 8]);
  });

  it('a month across a Gregorian month and a year boundary takes each day from what covers it (Tevet 5786, Rajab 1447)', async () => {
    const tevet = monthViewContaining('hebrew', '2026-01-01', 'en');
    const rajab = monthViewContaining('hijri', '2026-01-01', 'en');
    expect([tevet.firstDay, tevet.lastDay]).toEqual(['2025-12-21', '2026-01-18']);
    expect([rajab.firstDay, rajab.lastDay]).toEqual(['2025-12-21', '2026-01-19']);
    server.seedEntry(DANA, { title: 'Last of 2025', date: '2025-12-31', mood: 5 });
    const jan = server.seedEntry(DANA, { title: 'First of 2026', date: '2026-01-01' });
    server.seedEntry(DANA, { title: 'Not on this device', date: '2026-01-19' });
    await device();
    await api.calendar.month(2025, 12);
    await api.entries.get(jan.id);
    server.mode = 'down';

    const days = await api.calendar.range(tevet.firstDay, tevet.lastDay);
    expect(isPartialView(days)).toBe(true);
    expect(lines(days)).toEqual(['2025-12-31 1 Last of 2025', '2026-01-01 1 First of 2026']);
    expect(days.map((d) => d.mood)).toEqual([5, null]);
    expect(lines(await api.calendar.range(rajab.firstDay, rajab.lastDay))).toEqual(['2025-12-31 1 Last of 2025', '2026-01-01 1 First of 2026']);
    // January 2026 was never viewed either: a whole month, the entry on the 1st.
    const january = await api.calendar.month(2026, 1);
    expect(isPartialView(january)).toBe(true);
    expect(january.days).toHaveLength(31);
    expect(january.days[0]).toMatchObject({ date: '2026-01-01', hasEntry: true, entryCount: 1, titles: ['First of 2026'] });
    expect(january.days.slice(1).every((d) => !d.hasEntry && d.entryCount === 0)).toBe(true);
  });

  it('the two Adars of a Hebrew leap year (5784) are told apart by their civil days', async () => {
    const adar1 = monthViewFor('hebrew', 5784, 6, 'en');
    const adar2 = monthViewFor('hebrew', 5784, 7, 'en');
    expect([adar1.monthKey, adar1.firstDay, adar1.lastDay]).toEqual(['adar1', '2024-02-10', '2024-03-10']);
    expect([adar2.monthKey, adar2.firstDay, adar2.lastDay]).toEqual(['adar2', '2024-03-11', '2024-04-08']);
    const katan = server.seedEntry(DANA, { title: 'Purim Katan', date: '2024-02-23' }); // 14 Adar I
    server.seedEntry(DANA, { title: 'Last of Adar I', date: '2024-03-10' });
    server.seedEntry(DANA, { title: 'Purim', date: '2024-03-24' }); // 14 Adar II
    const last = server.seedEntry(DANA, { title: 'Last of Adar II', date: '2024-04-08' });
    await device();
    // March 2024 holds the end of Adar I and the start of Adar II; February and April come from entries.
    await api.calendar.month(2024, 3);
    await api.entries.get(katan.id);
    await api.entries.get(last.id);
    server.mode = 'down';

    const first = await api.calendar.range(adar1.firstDay, adar1.lastDay);
    const second = await api.calendar.range(adar2.firstDay, adar2.lastDay);
    expect(lines(first)).toEqual(['2024-02-23 1 Purim Katan', '2024-03-10 1 Last of Adar I']);
    expect(lines(second)).toEqual(['2024-03-24 1 Purim', '2024-04-08 1 Last of Adar II']);
    expect(isPartialView(first) && isPartialView(second)).toBe(true);
  });

  it('changes made offline show, change and disappear in a month put together from the device', async () => {
    const known = server.seedEntry(DANA, { title: 'Known', date: '2026-09-15' });
    await device();
    await api.calendar.month(2026, 9); // covers 12-30 September of Tishrei
    await api.entries.get(known.id); // the version shown: the base of the edits below
    server.mode = 'down';
    const tishrei = async () => {
      const days = await api.calendar.range(TISHREI.firstDay, TISHREI.lastDay);
      expect(isPartialView(days)).toBe(true);
      return lines(days);
    };
    expect(await tishrei()).toEqual(['2026-09-15 1 Known']);

    // Created on a day nothing cached covers (3 October) and on one the cached September covers.
    const a = await api.entries.create(entryInput('Offline A', { date: '2026-10-03' }));
    const b = await api.entries.create(entryInput('Offline B', { date: '2026-09-20' }));
    expect(a.id).toBeLessThan(0);
    expect(await tishrei()).toEqual(['2026-09-15 1 Known', '2026-09-20 1 Offline B', '2026-10-03 1 Offline A']);

    // Edited: new titles, and the known entry moved from a covered day to an uncovered one.
    await api.entries.update(a.id, entryInput('Offline A2', { date: '2026-10-03' }));
    await api.entries.update(b.id, entryInput('Offline B2', { date: '2026-09-20' }));
    await api.entries.update(known.id, entryInput('Known moved', { date: '2026-10-04' }));
    expect(await tishrei()).toEqual(['2026-09-20 1 Offline B2', '2026-10-03 1 Offline A2', '2026-10-04 1 Known moved']);

    // Deleted: gone.
    await api.entries.remove(a.id);
    await api.entries.remove(known.id);
    expect(await tishrei()).toEqual(['2026-09-20 1 Offline B2']);
    await api.entries.remove(b.id);
    expect(await tishrei()).toEqual([]);
    // What is left to upload: the delete of the known entry (the creates and their deletes cancelled out).
    expect(offline.pending()).toHaveLength(1);
  });

  it('a habit logged offline counts on its day, whether a cached answer covers the day or not', async () => {
    const water = server.seedHabit(DANA, { name: 'Water', target: 1 });
    await device();
    await api.calendar.month(2026, 9); // covers 12-30 September and reports one active habit
    server.mode = 'down';
    await api.habits.log({ habitId: water.id, date: '2026-09-20', value: 1 });
    await api.habits.log({ habitId: water.id, date: '2026-10-03', value: 1 });
    const days = await api.calendar.range(TISHREI.firstDay, TISHREI.lastDay);
    expect(days.map((d) => [d.date, d.entryCount, d.habitsCompleted, d.habitsTotal])).toEqual([
      ['2026-09-20', 0, 1, 1],
      ['2026-10-03', 0, 1, 1],
    ]);
  });

  it('an entry uploaded from this device is counted once, whether a cached answer or the cached entries show it', async () => {
    await device();
    server.mode = 'down';
    await api.entries.create(entryInput('Covered', { date: '2026-09-20' }));
    await api.entries.create(entryInput('Open', { date: '2026-10-03' }));
    server.mode = 'online';
    await offline.drain();
    expect(offline.pending()).toHaveLength(0);
    // Read after the upload: September already holds "Covered", so its acknowledged create must not be added again.
    await tick();
    await api.calendar.month(2026, 9);
    server.mode = 'down';
    expect(lines(await api.calendar.range(TISHREI.firstDay, TISHREI.lastDay))).toEqual(['2026-09-20 1 Covered', '2026-10-03 1 Open']);
  });

  it('a Gregorian month never viewed counts an entry uploaded from this device once (its cached record and its journal entry are one entry)', async () => {
    await device();
    server.mode = 'down';
    await api.entries.create(entryInput('Uploaded', { date: '2026-10-03' }));
    server.mode = 'online';
    await offline.drain();
    expect(offline.pending()).toHaveLength(0);
    server.mode = 'down';
    const october = await api.calendar.month(2026, 10);
    expect(isPartialView(october)).toBe(true);
    expect(october.days[2]).toMatchObject({ date: '2026-10-03', hasEntry: true, entryCount: 1, titles: ['Uploaded'] });
  });

  it('days no cached calendar answer covers also come from the cached entry lists (the diary\'s list view), each entry once', async () => {
    const a = server.seedEntry(DANA, { title: 'List A', date: '2026-10-05', time: '08:00' });
    server.seedEntry(DANA, { title: 'List B', date: '2026-10-05', time: '09:00' });
    server.seedEntry(DANA, { title: 'List C', date: '2026-10-06' });
    await device();
    // Online the diary showed October as a list, and one of its entries was opened too.
    await api.entries.list({ from: '2026-10-01', to: '2026-10-31', limit: 500, sortDesc: false });
    await api.entries.get(a.id);
    server.mode = 'down';
    expect(lines(await api.calendar.range(TISHREI.firstDay, TISHREI.lastDay))).toEqual(['2026-10-05 2 List A+List B', '2026-10-06 1 List C']);
  });

  it('an entry list or a day view cached more than the journal\'s 7 days ago is not used (it may hold an entry deleted since)', async () => {
    const listed = server.seedEntry(DANA, { title: 'In a list', date: '2026-10-05' });
    const inDay = server.seedEntry(DANA, { title: 'In a day', date: '2026-10-06' });
    const { engine } = await device();
    const listUrl = withQuery('/api/entries', { from: '2026-10-01', to: '2026-10-31' });
    const dayUrl = `/api/entries/day/${inDay.date}`;
    const page: EntryPage = { items: [entryToSummary(listed)], total: 1 };
    const day: DaySummary = { date: inDay.date, entries: [inDay], habitLogs: [], moodAvg: null, energyAvg: null, stressAvg: null, sleepHours: null };
    /** Makes the cached row of `url` look `days` days older. */
    const age = async (url: string, days: number) => {
      const key = await engine.cache.keyOf(url);
      await engine.cache.store.tx(['cache'], 'readwrite', async (t) => {
        const row = await t.get('cache', key);
        if (row) await t.put('cache', { ...row, cachedAt: row.cachedAt - days * 86_400_000 });
      });
    };
    await engine.cache.put(listUrl, page);
    await engine.cache.put(dayUrl, day);
    server.mode = 'down';
    expect(lines(await api.calendar.range(TISHREI.firstDay, TISHREI.lastDay))).toEqual(['2026-10-05 1 In a list', '2026-10-06 1 In a day']);
    await age(listUrl, 8);
    await age(dayUrl, 8);
    expect(lines(await api.calendar.range(TISHREI.firstDay, TISHREI.lastDay))).toEqual([]);
  });

  it('an entry deleted from this device does not come back from an older cached day view', async () => {
    const gone = server.seedEntry(DANA, { title: 'Deleted later', date: '2026-10-03', time: '08:00' });
    server.seedEntry(DANA, { title: 'Stays', date: '2026-10-03', time: '09:00' });
    await device();
    await api.entries.day('2026-10-03'); // the cached day view holds both
    await api.entries.remove(gone.id); // online: acknowledged at once; the day view is not read again
    expect(offline.pending()).toHaveLength(0);
    server.mode = 'down';
    expect(lines(await api.calendar.range(TISHREI.firstDay, TISHREI.lastDay))).toEqual(['2026-10-03 1 Stays']);
  });

  it('of two cached answers that cover a day, the more recent one wins', async () => {
    const first = server.seedEntry(DANA, { title: 'First', date: '2026-09-15' });
    await device();
    await api.calendar.month(2026, 9); // knows "First"
    server.seedEntry(DANA, { title: 'Second', date: '2026-09-15' }); // written on another device
    await tick();
    await api.calendar.range('2026-01-01', '2026-12-31'); // the diary's year view, read later: knows both
    server.mode = 'down';
    expect(lines(await api.calendar.range(TISHREI.firstDay, TISHREI.lastDay))).toEqual(['2026-09-15 2 First+Second']);

    // Back online the month is read again after another device deleted "First": now the month is the newer answer.
    server.mode = 'online';
    await offline.drain();
    server.deleteEntry(DANA, first.id);
    await tick();
    await api.calendar.month(2026, 9);
    server.mode = 'down';
    expect(lines(await api.calendar.range(TISHREI.firstDay, TISHREI.lastDay))).toEqual(['2026-09-15 1 Second']);
  });

  it('the habit total of the reported past days goes to the past days known from entries and to the empty past days of a month; future days get 0', async () => {
    const today = todayIso();
    const [y, m] = [Number(today.slice(0, 4)), Number(today.slice(5, 7))];
    const { engine } = await device();
    // This test decides what is cached: the warm-up's current month goes, a range answer for today alone comes in
    // (as the server reports it: two active habits, one of them completed, one entry).
    await engine.cache.delete(withQuery('/api/calendar/month', { year: y, month: m }));
    const reported: CalendarDay = { date: today, mood: 6, energy: null, stress: null, sleepHours: null, hasEntry: true, entryCount: 1, habitsCompleted: 1, habitsTotal: 2, titles: ['Today'] };
    await engine.cache.put(withQuery('/api/calendar/range', { from: today, to: today }), [reported], today);
    const yesterday = server.seedEntry(DANA, { title: 'Yesterday', date: addDays(today, -1) });
    const tomorrow = server.seedEntry(DANA, { title: 'Tomorrow', date: addDays(today, 1) });
    await api.entries.get(yesterday.id);
    await api.entries.get(tomorrow.id);
    server.mode = 'down';

    const range = await api.calendar.range(addDays(today, -1), addDays(today, 1));
    expect(lines(range)).toEqual([`${addDays(today, -1)} 1 Yesterday`, `${today} 1 Today`, `${addDays(today, 1)} 1 Tomorrow`]);
    expect(range.map((d) => d.habitsTotal)).toEqual([2, 2, 0]);

    const month = await api.calendar.month(y, m);
    expect(isPartialView(month)).toBe(true);
    for (const d of month.days) expect([d.date, d.habitsTotal]).toEqual([d.date, d.date <= today ? 2 : 0]);
    expect(month.days.find((d) => d.date === today)).toMatchObject({ mood: 6, habitsCompleted: 1, habitsTotal: 2, titles: ['Today'] });
  });

  it('a month nothing is known of is an empty view marked partial; a window the server refuses stays "not saved yet"', async () => {
    await device();
    server.mode = 'down';
    const tishrei5745 = monthViewFor('hebrew', 5745, 1, 'en');
    const days = await api.calendar.range(tishrei5745.firstDay, tishrei5745.lastDay);
    expect(days).toEqual([]);
    expect(isPartialView(days)).toBe(true);
    const october1984 = await api.calendar.month(1984, 10);
    expect(isPartialView(october1984)).toBe(true);
    expect(october1984.days).toHaveLength(31);
    expect(october1984.days.every((d) => !d.hasEntry && d.entryCount === 0 && d.habitsTotal === 0 && d.titles.length === 0)).toBe(true);
    // Longer than the server answers (400 days): never put together.
    expect(await api.calendar.range('2025-01-01', '2026-12-31').catch((e: unknown) => e)).toBeInstanceOf(NotCachedError);
  });

  it('a range cached online is served as it was, not put together (and not marked partial)', async () => {
    server.seedEntry(DANA, { title: 'Server only', date: '2026-10-05', mood: 6 });
    await device();
    const online = await api.calendar.range(TISHREI.firstDay, TISHREI.lastDay);
    expect(lines(online)).toEqual(['2026-10-05 1 Server only']);
    server.mode = 'down';
    const cached = await api.calendar.range(TISHREI.firstDay, TISHREI.lastDay);
    expect(isPartialView(cached)).toBe(false);
    // The entry itself was never on the device: only the cached answer knows this day.
    expect(cached).toEqual(online);
  });

  it('online a range is the server\'s answer, cached as before (never put together)', async () => {
    server.seedEntry(DANA, { title: 'Online', date: '2026-09-20' });
    const { engine } = await device();
    const url = withQuery('/api/calendar/range', { from: TISHREI.firstDay, to: TISHREI.lastDay });
    const days = await api.calendar.range(TISHREI.firstDay, TISHREI.lastDay);
    expect(server.calls(url)).toHaveLength(1);
    expect(lines(days)).toEqual(['2026-09-20 1 Online']);
    expect(isPartialView(days)).toBe(false);
    expect((await engine.cache.get<CalendarDay[]>(url))?.value).toEqual(days);
    const september = await api.calendar.month(2026, 9);
    expect(server.calls('/api/calendar/month?year=2026&month=9')).toHaveLength(1);
    expect(isPartialView(september)).toBe(false);
    expect(september.days).toHaveLength(30);
  });

  it('the warm-up also caches today\'s month of the calendar this device shows, with the page\'s own request', async () => {
    window.localStorage.setItem(CALENDAR_SYSTEM_KEY, JSON.stringify('hebrew'));
    // What the calendar page asks for at a bare /calendar (calendar-years.ts resolveView with no year or month).
    const view = resolveView('hebrew', null, null, todayIso());
    const url = withQuery('/api/calendar/range', { from: view.firstDay, to: view.lastDay });
    const { engine } = await device();
    expect(server.calls('/api/calendar/range').map((r) => r.path)).toEqual([url]);
    // Right after the Gregorian month, before the entries.
    const paths = server.requests.map((r) => r.path);
    const at = (prefix: string) => paths.findIndex((p) => p.startsWith(prefix));
    expect(at('/api/calendar/month')).toBeGreaterThanOrEqual(0);
    expect(at('/api/calendar/month')).toBeLessThan(at(url));
    expect(at(url)).toBeLessThan(at('/api/entries?'));
    expect(await engine.cache.get(url)).not.toBeNull();
    server.mode = 'down';
    expect(isPartialView(await api.calendar.range(view.firstDay, view.lastDay))).toBe(false);
  });

  it('a failing range request of the warm-up does not stop the rest of it', async () => {
    window.localStorage.setItem(CALENDAR_SYSTEM_KEY, JSON.stringify('hijri'));
    server.failNext({ status: 500, pathPrefix: '/api/calendar/range' });
    await device(); // waits for the locations, which come after the range
    expect(server.calls('/api/calendar/range')).toHaveLength(1);
    for (const path of ['/api/entries?', '/api/entries/meta/tags', '/api/entries/meta/people', '/api/entries/meta/locations']) expect(server.calls(path)).toHaveLength(1);
  });

  it('a device on the Gregorian calendar warms only the Gregorian month, as before', async () => {
    await device();
    expect(server.calls('/api/calendar/range')).toHaveLength(0);
    expect(server.calls('/api/calendar/month')).toHaveLength(1);
  });

  it('a calendar answer cached more than the journal\'s 7 days ago no longer decides its days: an entry created since shows, one deleted since stays away', async () => {
    const trip = server.seedEntry(DANA, { title: 'Trip', date: '2026-03-04' });
    const { engine } = await device();
    // The diary's year view, read first: it knows "Trip" and nothing in August.
    await api.calendar.range('2026-01-01', '2026-12-31');
    await tick();
    // Then, online, this device writes an entry in August and deletes "Trip" (both acknowledged at once).
    await api.entries.create(entryInput('Created later', { date: '2026-08-20' }));
    await api.entries.get(trip.id);
    await api.entries.remove(trip.id);
    expect(offline.pending()).toHaveLength(0);
    server.mode = 'down';
    // Elul 5786: 14 August - 11 September 2026.
    const elul = monthViewContaining('hebrew', '2026-08-20', 'en');
    const shown = async () => ({
      august: (await api.calendar.month(2026, 8)).days[19],
      march: (await api.calendar.month(2026, 3)).days[3],
      hebrew: lines(await api.calendar.range(elul.firstDay, elul.lastDay)),
    });
    const expected = {
      august: expect.objectContaining({ date: '2026-08-20', hasEntry: true, entryCount: 1, titles: ['Created later'] }),
      march: expect.objectContaining({ date: '2026-03-04', hasEntry: false, entryCount: 0, titles: [] }),
      hebrew: ['2026-08-20 1 Created later'],
    };
    // Within the 7 days the journal lays both changes over the year answer.
    expect(await shown()).toEqual(expected);
    // Eight days on: the journal has forgotten both changes (`prune` at the next start) and the year answer is older
    // than that, so it no longer decides those days - the entries this device holds do.
    await ageCached(engine, withQuery('/api/calendar/range', { from: '2026-01-01', to: '2026-12-31' }), 8);
    engine.journal.forgetAll();
    expect(await shown()).toEqual(expected);
  });

  it('when no cached answer reports a past day, the past days take the habits this device knows as their total, as the server reports it', async () => {
    const today = todayIso();
    const [y, m] = [Number(today.slice(0, 4)), Number(today.slice(5, 7))];
    server.seedHabit(DANA, { name: 'Water', target: 1 });
    const old = server.seedHabit(DANA, { name: 'Old', target: 1 });
    server.diary(DANA).habits.set(old.id, { ...old, isArchived: true });
    const { engine } = await device();
    await engine.cache.delete(withQuery('/api/calendar/month', { year: y, month: m })); // this test decides what is cached
    server.mode = 'down';
    // October 2025: nothing cached covers it. Every day counts Water, never the archived habit (the server's habitsTotal).
    const october = await api.calendar.month(2025, 10);
    expect(isPartialView(october)).toBe(true);
    expect(october.days.map((d) => `${d.habitsCompleted}/${d.habitsTotal}`)).toEqual(Array.from({ length: 31 }, () => '0/1'));
    // A habit created offline and logged on a past day counts too, so that log shows.
    const read = await api.habits.create({ name: 'Read', description: '', target: 1, unit: '', frequency: 'daily', reminderTime: null, reminderEnabled: false });
    await api.habits.log({ habitId: read.id, date: '2025-10-05', value: 1 });
    const again = await api.calendar.month(2025, 10);
    expect(again.days[4]).toMatchObject({ date: '2025-10-05', habitsCompleted: 1, habitsTotal: 2 });
    expect(again.days[5]).toMatchObject({ date: '2025-10-06', habitsCompleted: 0, habitsTotal: 2 });
    // The Hebrew month around it (Tishrei 5786) lists the logged day with the same total.
    const tishrei5786 = monthViewFor('hebrew', 5786, 1, 'en');
    expect((await api.calendar.range(tishrei5786.firstDay, tishrei5786.lastDay)).map((d) => [d.date, d.habitsCompleted, d.habitsTotal])).toEqual([['2025-10-05', 1, 2]]);
    // The current month, not cached either: the past days and today count both habits, the future days 0.
    const current = await api.calendar.month(y, m);
    expect(current.days.map((d) => [d.date, d.habitsTotal])).toEqual(current.days.map((d) => [d.date, d.date <= today ? 2 : 0]));
  });

  it('a day the changes add to a cached range answer that listed no past day gets that habit total too', async () => {
    const water = server.seedHabit(DANA, { name: 'Water', target: 1 });
    await device();
    // The diary's year view: nothing written or logged yet, so the server lists no day (and no habit total).
    expect(await api.calendar.range('2026-01-01', '2026-12-31')).toEqual([]);
    server.mode = 'down';
    await api.habits.log({ habitId: water.id, date: '2026-09-20', value: 1 });
    const days = await api.calendar.range(TISHREI.firstDay, TISHREI.lastDay);
    expect(isPartialView(days)).toBe(true);
    expect(days.map((d) => [d.date, d.habitsCompleted, d.habitsTotal])).toEqual([['2026-09-20', 1, 1]]);
  });

  it('an acknowledged change does not move an entry back over an entry list read after it (another device moved it since)', async () => {
    const walk = server.seedEntry(DANA, { title: 'Walk', date: '2026-10-05' });
    await device();
    await api.entries.get(walk.id);
    await api.entries.update(walk.id, entryInput('Walk', { date: '2026-10-06' })); // online: acknowledged at once
    expect(offline.pending()).toHaveLength(0);
    await tick();
    server.editEntry(DANA, walk.id, { date: '2026-10-08' }); // another device moves it again
    await api.entries.list({ from: '2026-10-01', to: '2026-10-31' }); // read after both: on 8 October
    server.mode = 'down';
    expect(lines(await api.calendar.range(TISHREI.firstDay, TISHREI.lastDay))).toEqual(['2026-10-08 1 Walk']);
  });

  it('a window the server refuses is never put together: days that do not exist, a month outside 1970-2200', async () => {
    await device();
    server.mode = 'down';
    for (const [from, to] of [['2026-02-30', '2026-03-05'], ['2026-13-01', '2026-13-05'], ['2026-02-27', '2026-02-31']]) {
      expect(await api.calendar.range(from, to).catch((e: unknown) => e)).toBeInstanceOf(NotCachedError);
    }
    for (const [year, month] of [[1969, 12], [2201, 1], [2026, 13], [2026, 0]]) {
      expect(await api.calendar.month(year, month).catch((e: unknown) => e)).toBeInstanceOf(NotCachedError);
    }
    // The first and the last month the server answers are put together (empty here).
    for (const [year, month] of [[1970, 1], [2200, 12]]) {
      const view = await api.calendar.month(year, month);
      expect(isPartialView(view)).toBe(true);
      expect(view.days).toHaveLength(31);
    }
  });
});

describe('calendar events in every window, with and without a connection (section 4.6, row "Calendar events")', () => {
  // Tishrei 5787 runs from 12 September to 11 October 2026: a Hebrew month's window across two Gregorian months.
  const TISHREI = monthViewFor('hebrew', 5787, 1, 'en');
  const OCTOBER = { from: '2026-10-01', to: '2026-10-31' };
  let server: FakeSyncServer;
  /** How far the server's clock runs ahead of the device's (ms; negative: the device's clock is ahead). */
  let serverAhead = 0;

  beforeEach(() => {
    serverAhead = 0;
    server = new FakeSyncServer({ now: () => Date.now() + serverAhead });
  });

  afterEach(async () => {
    await resetOfflineTestEnv();
  });

  /**
   * A device with "Remember me" whose start-up warm-up has run (its last request when no entry is recent: the
   * locations). Unless `keepWarmUp`, the two event windows of the warm-up (they depend on today) are taken out of
   * the cache again, so that each test decides which windows the device holds.
   */
  async function device(keepWarmUp = false) {
    const booted = await bootDevice({ server, rememberMe: true, app: true });
    await waitForAsync(async () => (await booted.engine.cache.get('/api/entries/meta/locations')) !== null, 6000);
    if (!keepWarmUp) for (const r of server.calls('/api/calendar/events', 'GET')) await booted.engine.cache.delete(r.path);
    return booted;
  }

  function evInput(name: string, over: Partial<CalendarEventInput> = {}): CalendarEventInput {
    return { date: '2026-10-05', name, description: '', startTime: '09:00', endTime: null, reminder: 'none', ...over };
  }

  /** One line per event: "date start id name". */
  const lines = (list: readonly CalendarEvent[]) => list.map((e) => `${e.date} ${e.startTime} ${e.id} ${e.name}`);
  const read = async (from: string, to: string) => {
    const list = await api.calendar.events(from, to);
    return { lines: lines(list), partial: isPartialView(list), list };
  };

  it('online the answer is the server\'s, cached under its own request; an event written online has the server\'s id', async () => {
    server.seedCalEvent(DANA, { name: 'Known', date: '2026-10-03' });
    const { engine } = await device();
    const url = withQuery('/api/calendar/events', OCTOBER);
    const online = await read(OCTOBER.from, OCTOBER.to);
    expect(online).toMatchObject({ lines: ['2026-10-03 09:00 1 Known'], partial: false });
    expect(server.calls(url)).toHaveLength(1);
    expect((await engine.cache.get<CalendarEvent[]>(url))?.value).toEqual(online.list);
    const saved = await api.calendar.createEvent(evInput('Online'));
    expect(saved.id).toBe(2);
    expect(isPendingRecord(saved)).toBe(false);
    expect((await read(OCTOBER.from, OCTOBER.to)).lines).toEqual(['2026-10-03 09:00 1 Known', '2026-10-05 09:00 2 Online']);
  });

  it('offline a create, an edit, a move to another day and a delete are in the answer at once, in a Gregorian and in a Hebrew month\'s window', async () => {
    const known = server.seedCalEvent(DANA, { name: 'Known', date: '2026-10-03', startTime: '08:00' });
    await device();
    // Online the device showed October and Tishrei (each cached under its own request).
    await api.calendar.events(OCTOBER.from, OCTOBER.to);
    await api.calendar.events(TISHREI.firstDay, TISHREI.lastDay);
    server.mode = 'down';
    const both = async () => {
      const oct = await read(OCTOBER.from, OCTOBER.to);
      const heb = await read(TISHREI.firstDay, TISHREI.lastDay);
      // Each is the cached answer of its own request with the changes on top: not put together, not partial.
      expect([oct.partial, heb.partial]).toEqual([false, false]);
      return { october: oct.lines, tishrei: heb.lines };
    };
    expect(await both()).toEqual({ october: ['2026-10-03 08:00 1 Known'], tishrei: ['2026-10-03 08:00 1 Known'] });

    const versions: number[] = [getSyncStatus().dataVersion];
    const a = await api.calendar.createEvent(evInput('Offline A', { date: '2026-10-05' }));
    versions.push(getSyncStatus().dataVersion);
    expect(a.id).toBe(-1);
    expect(isPendingRecord(a)).toBe(true);
    const b = await api.calendar.createEvent(evInput('Offline B', { date: '2026-09-20', startTime: '18:30' }));
    versions.push(getSyncStatus().dataVersion);
    expect(await both()).toEqual({
      october: ['2026-10-03 08:00 1 Known', '2026-10-05 09:00 -1 Offline A'],
      tishrei: ['2026-09-20 18:30 -2 Offline B', '2026-10-03 08:00 1 Known', '2026-10-05 09:00 -1 Offline A'],
    });
    expect((await api.calendar.events(OCTOBER.from, OCTOBER.to)).map(isPendingRecord)).toEqual([false, true]);

    // Edited: the new name; the known event moved to a day of October that Tishrei does not hold (gone there, once in October).
    await api.calendar.updateEvent(a.id, evInput('Offline A2', { date: '2026-10-05' }));
    versions.push(getSyncStatus().dataVersion);
    await api.calendar.updateEvent(known.id, evInput('Known moved', { date: '2026-10-20', startTime: '08:00' }));
    versions.push(getSyncStatus().dataVersion);
    expect(await both()).toEqual({
      october: ['2026-10-05 09:00 -1 Offline A2', '2026-10-20 08:00 1 Known moved'],
      tishrei: ['2026-09-20 18:30 -2 Offline B', '2026-10-05 09:00 -1 Offline A2'],
    });
    // Moved back into Tishrei, onto the same day as another event: ordered by start time.
    await api.calendar.updateEvent(known.id, evInput('Known back', { date: '2026-10-05', startTime: '07:00' }));
    versions.push(getSyncStatus().dataVersion);
    expect((await both()).tishrei).toEqual(['2026-09-20 18:30 -2 Offline B', '2026-10-05 07:00 1 Known back', '2026-10-05 09:00 -1 Offline A2']);

    // Deleted: gone from both.
    await api.calendar.removeEvent(a.id);
    versions.push(getSyncStatus().dataVersion);
    await api.calendar.removeEvent(known.id);
    versions.push(getSyncStatus().dataVersion);
    expect(await both()).toEqual({ october: [], tishrei: ['2026-09-20 18:30 -2 Offline B'] });
    // Every write moved dataVersion, so a page that reads with `offline: true` reads again.
    expect(new Set(versions).size).toBe(versions.length);
    // Left to upload: B's create and the known event's delete (A's create and its delete cancelled out).
    expect(offline.pending().map((p) => p.label.kind).sort()).toEqual(['calEvent.create', 'calEvent.delete']);

    server.mode = 'online';
    await offline.drain();
    expect([...server.diary(DANA).calEvents.values()].map((e) => `${e.date} ${e.name}`)).toEqual(['2026-09-20 Offline B']);
    expect(b.id).toBe(-2);
    expect((await read(TISHREI.firstDay, TISHREI.lastDay)).lines).toEqual([`2026-09-20 18:30 ${offline.serverIdOf(-2)} Offline B`]);
  });

  it('removeEvent without a connection is kept and uploaded later, never refused', async () => {
    const ev = server.seedCalEvent(DANA, { name: 'To delete', date: '2026-10-07' });
    await device();
    expect((await read(OCTOBER.from, OCTOBER.to)).lines).toEqual(['2026-10-07 09:00 1 To delete']);
    server.mode = 'down';
    await expect(api.calendar.removeEvent(ev.id)).resolves.toBeUndefined();
    expect(offline.hasPending('calEvent', ev.id)).toBe(true);
    expect(offline.hasPending('entry', ev.id)).toBe(false);
    expect((await read(OCTOBER.from, OCTOBER.to)).lines).toEqual([]);
    expect(server.diary(DANA).calEvents.size).toBe(1);
    server.mode = 'online';
    await offline.drain();
    expect(server.diary(DANA).calEvents.size).toBe(0);
    expect(offline.notes.list()).toEqual([]);
  });

  it('a cached window that contains the request answers it (not partial); otherwise the cached windows are put together (partial)', async () => {
    server.seedCalEvent(DANA, { name: 'September', date: '2026-09-15' });
    server.seedCalEvent(DANA, { name: 'October', date: '2026-10-08' });
    server.seedCalEvent(DANA, { name: 'Before Tishrei', date: '2026-09-11' });
    server.seedCalEvent(DANA, { name: 'After Tishrei', date: '2026-10-12' });
    await device();
    // Two months read online as one window (the diary's two-month view, say).
    await api.calendar.events('2026-09-01', '2026-10-31');
    server.mode = 'down';
    await api.calendar.createEvent(evInput('Pending', { date: '2026-10-01' }));
    const contained = await read(TISHREI.firstDay, TISHREI.lastDay);
    expect(contained).toMatchObject({ partial: false, lines: ['2026-09-15 09:00 1 September', '2026-10-01 09:00 -1 Pending', '2026-10-08 09:00 2 October'] });
    // Also a Gregorian month inside it.
    expect(await read(OCTOBER.from, OCTOBER.to)).toMatchObject({ partial: false, lines: ['2026-10-01 09:00 -1 Pending', '2026-10-08 09:00 2 October', '2026-10-12 09:00 4 After Tishrei'] });
    // A window reaching past it: the cached part plus the pending events, marked partial.
    const past = await read('2026-10-15', '2026-11-15');
    expect(past).toMatchObject({ partial: true, lines: [] });
    const across = await read('2026-10-30', '2026-11-02');
    expect(across.partial).toBe(true);
  });

  it('the union of the cached windows: each day from the newest answer that covers it, an event moved since counted once; partial only when a day is missing', async () => {
    const moving = server.seedCalEvent(DANA, { name: 'Moving', date: '2026-09-20' });
    server.seedCalEvent(DANA, { name: 'Stays in September', date: '2026-09-14' });
    server.seedCalEvent(DANA, { name: 'In October', date: '2026-10-09' });
    await device();
    await api.calendar.events('2026-09-01', '2026-09-30');
    await tick();
    server.editCalEvent(DANA, moving.id, { date: '2026-10-02' }); // another device moves it
    await api.calendar.events(OCTOBER.from, OCTOBER.to); // read later: on 2 October
    server.mode = 'down';
    const tishrei = await read(TISHREI.firstDay, TISHREI.lastDay);
    // September and October together cover every day of Tishrei: nothing is missing, so not partial.
    expect(tishrei.partial).toBe(false);
    expect(tishrei.lines).toEqual(['2026-09-14 09:00 2 Stays in September', '2026-10-02 09:00 1 Moving', '2026-10-09 09:00 3 In October']);

    // Changes made offline are laid over every part, and a move between the parts is counted once.
    await api.calendar.createEvent(evInput('New in September', { date: '2026-09-25' }));
    await api.calendar.updateEvent(3, evInput('In October, moved', { date: '2026-09-28' }));
    expect((await read(TISHREI.firstDay, TISHREI.lastDay)).lines).toEqual([
      '2026-09-14 09:00 2 Stays in September',
      '2026-09-25 09:00 -1 New in September',
      '2026-09-28 09:00 3 In October, moved',
      '2026-10-02 09:00 1 Moving',
    ]);
    // A day no cached answer covers takes the pending events only.
    expect(await read('2026-10-25', '2026-11-10')).toMatchObject({ partial: true, lines: [] });
  });

  it('of two cached answers that cover a day, the more recent one decides it: an event deleted or moved elsewhere since is not brought back', async () => {
    const gone = server.seedCalEvent(DANA, { name: 'Deleted elsewhere', date: '2026-10-02' });
    const back = server.seedCalEvent(DANA, { name: 'Moved back', date: '2026-10-06' });
    await device();
    // Older: holds both in October (from 13 September: it does not contain Tishrei, which starts on the 12th).
    await api.calendar.events('2026-09-13', '2026-10-31');
    await tick();
    server.deleteCalEvent(DANA, gone.id);
    await api.calendar.events(OCTOBER.from, OCTOBER.to); // newer: "Moved back" still on 6 October
    await tick();
    server.editCalEvent(DANA, back.id, { date: '2026-09-25' });
    await api.calendar.events('2026-09-15', '2026-09-30'); // newest: on 25 September
    server.mode = 'down';
    const tishrei = await read(TISHREI.firstDay, TISHREI.lastDay);
    expect(tishrei.partial).toBe(true);
    expect(tishrei.lines).toEqual(['2026-09-25 09:00 2 Moved back']);
  });

  it('a window nothing cached covers is an empty answer marked partial, with the events written on this device', async () => {
    await device();
    server.mode = 'down';
    const empty = await read('2026-03-01', '2026-03-31');
    expect(empty).toMatchObject({ partial: true, lines: [] });
    await api.calendar.createEvent(evInput('Spring', { date: '2026-03-21', startTime: '10:00' }));
    expect(await read('2026-03-01', '2026-03-31')).toMatchObject({ partial: true, lines: ['2026-03-21 10:00 -1 Spring'] });
    // The Hebrew month around it (Adar 5786 / Nisan 5786) shows it too.
    const nisan = monthViewContaining('hebrew', '2026-03-21', 'en');
    expect(await read(nisan.firstDay, nisan.lastDay)).toMatchObject({ partial: true, lines: ['2026-03-21 10:00 -1 Spring'] });
    // A window the server refuses is never put together: more than 400 days, days that do not exist, outside 1970-2200.
    for (const [from, to] of [['2025-01-01', '2026-12-31'], ['2026-02-30', '2026-03-05'], ['2026-03-05', '2026-03-01'], ['1969-01-01', '1969-12-31'], ['2201-01-01', '2201-01-31']]) {
      expect(await api.calendar.events(from, to).catch((e: unknown) => e)).toBeInstanceOf(NotCachedError);
    }
    // 400 days is still answered, and the first and last days the events can have.
    expect((await read('2026-01-01', '2027-02-04')).lines).toEqual(['2026-03-21 10:00 -1 Spring']);
    expect((await read('1969-12-20', '1970-01-10')).partial).toBe(true);
    expect((await read('2200-12-20', '2201-01-10')).partial).toBe(true);
  });

  it('an event written online on a day nothing cached covers shows from the journal, unless an answer read after it holds the event elsewhere', async () => {
    await device();
    const saved = await api.calendar.createEvent(evInput('Online, never read', { date: '2026-03-10' }));
    expect(saved.id).toBe(1);
    expect(offline.pending()).toHaveLength(0);
    server.mode = 'down';
    expect(await read('2026-03-01', '2026-03-31')).toMatchObject({ partial: true, lines: ['2026-03-10 09:00 1 Online, never read'] });
    // Another device moves it to May, and this device reads May after that: March no longer shows it.
    server.mode = 'online';
    await offline.drain();
    await tick();
    server.editCalEvent(DANA, saved.id, { date: '2026-05-05' });
    const may = withQuery('/api/calendar/events', { from: '2026-05-01', to: '2026-05-31' });
    expect((await read('2026-05-01', '2026-05-31')).lines).toEqual(['2026-05-05 09:00 1 Online, never read']);
    expect(server.calls(may)).toHaveLength(1);
    server.mode = 'down';
    expect(await read('2026-03-01', '2026-03-31')).toMatchObject({ partial: true, lines: [] });
    expect((await read('2026-03-01', '2026-05-31')).lines).toEqual(['2026-05-05 09:00 1 Online, never read']);
  });

  it('a cached window older than the journal\'s 7 days no longer decides a window it does not answer exactly', async () => {
    server.seedCalEvent(DANA, { name: 'Old answer', date: '2026-10-08' });
    const { engine } = await device();
    await api.calendar.events('2026-09-01', '2026-10-31');
    await ageCached(engine, withQuery('/api/calendar/events', { from: '2026-09-01', to: '2026-10-31' }), 8);
    server.mode = 'down';
    expect(await read(OCTOBER.from, OCTOBER.to)).toMatchObject({ partial: true, lines: [] });
    // Its own request is still answered from it (as a month is).
    expect(await read('2026-09-01', '2026-10-31')).toMatchObject({ partial: false, lines: ['2026-10-08 09:00 1 Old answer'] });
  });

  it('the warm-up caches the current Gregorian month and the reminder window (today to today + 35 days); a failure does not stop it', async () => {
    const today = todayIso();
    const [y, m] = [Number(today.slice(0, 4)), Number(today.slice(5, 7))];
    const first = `${today.slice(0, 7)}-01`;
    const last = `${today.slice(0, 7)}-${String(new Date(Date.UTC(y, m, 0)).getUTCDate()).padStart(2, '0')}`;
    const monthUrl = withQuery('/api/calendar/events', { from: first, to: last });
    const reminderUrl = withQuery('/api/calendar/events', { from: today, to: addDays(today, 35) });
    server.seedCalEvent(DANA, { name: 'Today', date: today });
    const { engine } = await device(true);
    expect(server.calls('/api/calendar/events').map((r) => r.path)).toEqual([monthUrl, reminderUrl]);
    // After the calendar month, before the entries.
    const paths = server.requests.map((r) => r.path);
    expect(paths.indexOf(monthUrl)).toBeGreaterThan(paths.findIndex((p) => p.startsWith('/api/calendar/month')));
    expect(paths.indexOf(reminderUrl)).toBeLessThan(paths.findIndex((p) => p.startsWith('/api/entries?')));
    expect(await engine.cache.get(monthUrl)).not.toBeNull();
    expect(await engine.cache.get(reminderUrl)).not.toBeNull();
    server.mode = 'down';
    for (const [from, to] of [[first, last], [today, addDays(today, 35)]]) expect(await read(from, to)).toMatchObject({ partial: false, lines: [`${today} 09:00 1 Today`] });
  });

  it('a server without calendar events: the warm-up goes on past the refused reads', async () => {
    server.calendarEvents = false;
    await device(); // waits for the locations, which come after the events
    expect(server.calls('/api/calendar/events')).toHaveLength(2);
    for (const path of ['/api/entries?', '/api/entries/meta/tags', '/api/entries/meta/people', '/api/entries/meta/locations']) expect(server.calls(path)).toHaveLength(1);
  });

  it('after the upload the local id is the server\'s id in every answer, and nothing is doubled', async () => {
    const { engine } = await device();
    await api.calendar.events(OCTOBER.from, OCTOBER.to); // cached before the upload: empty
    server.mode = 'down';
    const made = await api.calendar.createEvent(evInput('Made offline', { date: '2026-10-10' }));
    expect(made.id).toBe(-1);
    expect((await read(OCTOBER.from, OCTOBER.to)).lines).toEqual(['2026-10-10 09:00 -1 Made offline']);
    server.mode = 'online';
    await offline.drain();
    const serverId = offline.serverIdOf(-1);
    expect(serverId).toBe(1);
    server.mode = 'down';
    // The cached answer is older than the upload: the journal lays the server's event over it, once, with its id.
    const after = await read(OCTOBER.from, OCTOBER.to);
    expect(after).toMatchObject({ partial: false, lines: ['2026-10-10 09:00 1 Made offline'] });
    expect(isPendingRecord(after.list[0])).toBe(false);
    // Put together from another window too.
    expect((await read(TISHREI.firstDay, TISHREI.lastDay)).lines).toEqual(['2026-10-10 09:00 1 Made offline']);
    expect((await read('2026-10-09', '2026-11-09')).lines).toEqual(['2026-10-10 09:00 1 Made offline']);
    // Online the server's answer, which holds it, is not added to again.
    server.mode = 'online';
    await offline.drain();
    await tick();
    const asked = server.calls(withQuery('/api/calendar/events', OCTOBER)).length;
    expect((await read(OCTOBER.from, OCTOBER.to)).lines).toEqual(['2026-10-10 09:00 1 Made offline']);
    expect(server.calls(withQuery('/api/calendar/events', OCTOBER))).toHaveLength(asked + 1);
    server.mode = 'down';
    expect((await read(OCTOBER.from, OCTOBER.to)).lines).toEqual(['2026-10-10 09:00 1 Made offline']);
    // An edit of what the page now shows (the server's id) shows at once, once.
    await api.calendar.updateEvent(1, evInput('Edited', { date: '2026-10-12' }));
    expect((await read(OCTOBER.from, OCTOBER.to)).lines).toEqual(['2026-10-12 09:00 1 Edited']);
    expect(engine.idmap.serverIdOf(-1)).toBe(1);
  });

  it('another account on the device never sees the cached events of the first one; after a wipe none is left (no new code: the cache is per account)', async () => {
    server.seedCalEvent(DANA, { name: "Dana's dentist", date: '2026-10-03' });
    const mirror = fakeMirror();
    const keyVault = fakeKeyVault();
    const { idb, engine } = await bootDevice({ server, rememberMe: true, app: true, mirror, keyVault });
    await waitForAsync(async () => (await engine.cache.get('/api/entries/meta/locations')) !== null, 6000);
    expect((await read(OCTOBER.from, OCTOBER.to)).lines).toEqual(["2026-10-03 09:00 1 Dana's dentist"]);
    server.mode = 'down';
    await api.calendar.createEvent(evInput("Dana's offline event", { date: '2026-10-04' }));

    // Lior signs in on the same device, then the connection goes: his answer is his own (nothing cached, nothing pending).
    server.mode = 'online';
    const lior = wireDevice({ server, userId: LIOR, token: 'tok-lior', rememberMe: true, app: true, idb, mirror, keyVault });
    expect(await offline.start({ user: lior.account.user, rememberMe: true, token: 'tok-lior' })).toMatchObject({ enabled: true });
    const liorEngine = offline.__engineForTests() as OfflineEngine;
    await waitForAsync(async () => (await liorEngine.cache.get('/api/entries/meta/locations')) !== null, 6000);
    server.mode = 'down';
    expect(await read(OCTOBER.from, OCTOBER.to)).toMatchObject({ lines: [] });
    // His own warm-up cached his two windows: empty.
    expect(await liorEngine.cache.allOf('calEvents')).toHaveLength(2);
    for (const c of await liorEngine.cache.allOf<CalendarEvent[]>('calEvents')) expect(c.value).toEqual([]);

    // Dana's account is wiped ("Delete them and sign out"): on her next start nothing of hers answers.
    await offline.stop();
    await offline.wipeAccount(DANA);
    await offline.__resetForTests();
    server.mode = 'online';
    server.calendarEvents = false; // her next warm-up caches no events, so only what was left on the device could answer
    const again = await bootDevice({ server, rememberMe: true, app: true, mirror, keyVault, idb });
    await waitForAsync(async () => (await again.engine.cache.get('/api/entries/meta/locations')) !== null, 6000);
    expect(await again.engine.cache.allOf('calEvents')).toEqual([]);
    expect(offline.pending()).toEqual([]);
    server.mode = 'down';
    expect(await read(OCTOBER.from, OCTOBER.to)).toMatchObject({ partial: true, lines: [] });
  });

  /** The next upload is applied by the server, its answer is lost, and the connection is gone right after it. */
  function loseNextOpAnswer() {
    const handle = server.handle.bind(server);
    server.dropOpResponses = 1;
    server.handle = (...args: Parameters<FakeSyncServer['handle']>) => {
      const res = handle(...args);
      if (args[1].startsWith('/api/sync/op')) {
        server.mode = 'down';
        server.handle = handle;
      }
      return res;
    };
  }

  /**
   * Scripts the answers of `POST /api/sync/op` by the operation: '500' (refused, nothing applied), 'lose'
   * (applied, its answer lost, the connection gone right after), anything else as usual. Undone by `unscript`.
   */
  function scriptOps(rule: (op: SyncOp) => '500' | 'lose' | undefined): () => void {
    const handle = server.handle.bind(server);
    server.handle = (...args: Parameters<FakeSyncServer['handle']>) => {
      const [method, url, body] = args;
      const what = method === 'POST' && url.startsWith('/api/sync/op') ? rule(body as SyncOp) : undefined;
      if (what === '500') server.failNext({ status: 500, pathPrefix: '/api/sync/op' });
      const res = handle(...args);
      if (what === 'lose') {
        server.mode = 'down';
        throw new TypeError('Failed to fetch');
      }
      return res;
    };
    return () => {
      server.handle = handle;
    };
  }

  /** A create the server applies while its answer is lost; the device is offline again right after it. */
  async function loseCreate(input: CalendarEventInput) {
    loseNextOpAnswer();
    const made = await api.calendar.createEvent(input);
    expect(made.id).toBeLessThan(0);
    expect(server.mode).toBe('down');
    expect([...server.diary(DANA).calEvents.values()].map((e) => e.name)).toContain(input.name);
    return made;
  }

  /** A read of October since: the server's events, put into the cache directly (the device is offline). */
  async function cacheOctober(engine: OfflineEngine) {
    await engine.cache.put(withQuery('/api/calendar/events', OCTOBER), [...server.diary(DANA).calEvents.values()]);
  }

  /**
   * A create sent once whose answer was lost: the server holds it (with the create's clientId), the device still
   * waits to send it again, and a read of October since holds the server's event. The clocks are the default
   * ones (`ahead` moves the server's clock, ms; negative: the device's clock is ahead).
   */
  async function lostCreate(engine: OfflineEngine, input: CalendarEventInput, ahead = 0) {
    serverAhead = ahead;
    const made = await loseCreate(input);
    await cacheOctober(engine);
    return made;
  }

  /** One line per event, a pending one marked " *". */
  const marked = (list: readonly CalendarEvent[]) => list.map((e) => `${e.date} ${e.startTime} ${e.id} ${e.name}${isPendingRecord(e) ? ' *' : ''}`);
  const october = async () => marked(await api.calendar.events(OCTOBER.from, OCTOBER.to));
  const onServer = () => [...server.diary(DANA).calEvents.values()].map((e) => `${e.id} ${e.name}`);
  const onServerAt = () => [...server.diary(DANA).calEvents.values()].map((e) => `${e.id} ${e.startTime} ${e.name}`);
  /** The connection returns: every backoff forgotten, everything uploaded. */
  async function upload() {
    server.mode = 'online';
    await offline.tryNow();
    await offline.drain();
  }
  const clientIdOf = async (engine: OfflineEngine, localId: number) => engine.idmap.get(localId)?.clientId;

  it('the fake server names the clientId of a synced create in every answer, and null for the plain REST create (as the real one does)', async () => {
    const { engine } = await device();
    const synced = await api.calendar.createEvent(evInput('Synced', { date: '2026-10-14' }));
    const cid = await clientIdOf(engine, -1);
    expect(cid).toMatch(/^[0-9a-f-]{36}$/);
    expect(synced).toMatchObject({ id: 1, clientId: cid });
    const rest = await request<CalendarEvent>('/api/calendar/events', { method: 'POST', body: { ...evInput('Plain'), clientId: 'b0b0b0b0-0000-4000-8000-000000000000' } });
    expect(rest.clientId).toBeNull();
    const listed = await request<CalendarEvent[]>('/api/calendar/events', { query: OCTOBER });
    expect(listed.map((e) => [e.id, e.clientId])).toEqual([[2, null], [1, cid]]);
    const edited = await api.calendar.updateEvent(1, evInput('Synced, edited', { date: '2026-10-14' }));
    expect(edited.clientId).toBe(cid);
    expect(server.seedCalEvent(DANA, { name: 'Seeded' }).clientId).toBeNull();
  });

  it('the fake server\'s restore gives back the backup\'s events as the real one does: a create retried after a restore to a backup without it is applied again, and ids are given again', async () => {
    const { engine } = await device();
    await api.calendar.createEvent(evInput('Dentist', { date: '2026-10-14' }));
    const cid = (await clientIdOf(engine, -1)) as string;
    type Answer = { outcome: string; record: CalendarEvent | null };
    const send = (clientId: string) =>
      request<Answer>('/api/sync/op', { method: 'POST', body: { v: 1, account: DANA, opId: crypto.randomUUID(), editedAt: new Date().toISOString(), epoch: server.epochOf(DANA), kind: 'calEvent.create', clientId, payload: evInput('Dentist', { date: '2026-10-14' }) } });
    // A backup made before the event: the retry is applied again, and the id 1 is given a second time.
    server.restore(DANA, { calEvents: [] });
    expect(await send(cid)).toMatchObject({ outcome: 'applied', record: { id: 1, clientId: cid } });
    // A backup that holds another device's synced event: that event's create still answers "unchanged" with it.
    const kept = server.seedCalEvent(DANA, { name: 'In the backup', date: '2026-10-02' }, undefined, { clientId: 'c0c0c0c0-0000-4000-8000-000000000000' });
    server.restore(DANA, { calEvents: [kept] });
    expect(await send(kept.clientId as string)).toMatchObject({ outcome: 'unchanged', record: { id: kept.id } });
    expect(await send(cid)).toMatchObject({ outcome: 'applied', record: { id: kept.id + 1, clientId: cid } });
  });

  it('R1 a create whose answer was lost is shown once while it waits to be sent again', async () => {
    const { engine } = await device();
    await lostCreate(engine, evInput('Twice?', { date: '2026-10-14' }));
    await api.calendar.createEvent(evInput('Only here', { date: '2026-10-15' }));
    expect((await read(OCTOBER.from, OCTOBER.to)).lines).toEqual(['2026-10-14 09:00 1 Twice?', '2026-10-15 09:00 -2 Only here']);
    expect(offline.pending()).toHaveLength(2);
  });

  it('R1 a create whose answer was lost, then edited offline: shown once, with the edit; uploaded, the server holds the edit', async () => {
    const { engine } = await device();
    const made = await lostCreate(engine, evInput('Dentist', { date: '2026-10-14' }));
    expect((await read(OCTOBER.from, OCTOBER.to)).lines).toEqual(['2026-10-14 09:00 1 Dentist']);
    await api.calendar.updateEvent(made.id, evInput('Dentist at 10', { date: '2026-10-14', startTime: '10:00' }));
    const shown = await read(OCTOBER.from, OCTOBER.to);
    expect(shown.lines).toEqual(['2026-10-14 10:00 1 Dentist at 10']);
    expect(shown.list.map(isPendingRecord)).toEqual([true]);
    server.mode = 'online';
    await offline.drain();
    expect([...server.diary(DANA).calEvents.values()].map((e) => `${e.id} ${e.startTime} ${e.name}`)).toEqual(['1 10:00 Dentist at 10']);
    expect(offline.notes.list()).toEqual([]);
    expect((await read(OCTOBER.from, OCTOBER.to)).lines).toEqual(['2026-10-14 10:00 1 Dentist at 10']);
  });

  it('R1 the edit made offline BEFORE the answer was read: one line under the server id from the first view', async () => {
    const { engine } = await device();
    const made = await loseCreate(evInput('Dentist', { date: '2026-10-14' }));
    await api.calendar.updateEvent(made.id, evInput('Dentist at 10', { date: '2026-10-14', startTime: '10:00' }));
    expect(await october()).toEqual([`2026-10-14 10:00 ${made.id} Dentist at 10 *`]);
    await cacheOctober(engine);
    expect(await october()).toEqual(['2026-10-14 10:00 1 Dentist at 10 *']);
    await upload();
    expect(onServerAt()).toEqual(['1 10:00 Dentist at 10']);
    expect(offline.notes.list()).toEqual([]);
  });

  it('R2 a create whose answer was lost, then deleted offline: gone from the answer; uploaded, the server holds nothing', async () => {
    const { engine } = await device();
    const made = await lostCreate(engine, evInput('Dentist', { date: '2026-10-14' }));
    await api.calendar.removeEvent(made.id);
    expect((await read(OCTOBER.from, OCTOBER.to)).lines).toEqual([]);
    server.mode = 'online';
    await offline.drain();
    expect(server.diary(DANA).calEvents.size).toBe(0);
    expect(offline.notes.list()).toEqual([]);
  });

  it('R3 a device whose clock is five minutes ahead of the server\'s: the same as R1 - one line, the edit on it; uploaded, one event', async () => {
    const { engine } = await device();
    // Since the device last learned the server's time, its clock has run five minutes ahead.
    const made = await lostCreate(engine, evInput('Dentist', { date: '2026-10-14' }), -5 * 60_000);
    const [row] = await engine.outbox.load();
    const [stored] = server.diary(DANA).calEvents.values();
    // The server stored its own time, not the one the create carries: the identity does not need it.
    expect(Date.parse(stored.createdAt)).toBeLessThan(Date.parse(row.q.op.editedAt) - 60_000);
    expect(await october()).toEqual(['2026-10-14 09:00 1 Dentist']);
    await api.calendar.updateEvent(made.id, evInput('Dentist at 10', { date: '2026-10-14', startTime: '10:00' }));
    expect(await october()).toEqual(['2026-10-14 10:00 1 Dentist at 10 *']);
    await upload();
    expect(onServer()).toEqual(['1 Dentist at 10']);
    expect(offline.notes.list()).toEqual([]);
    expect((await read(OCTOBER.from, OCTOBER.to)).lines).toEqual(['2026-10-14 10:00 1 Dentist at 10']);
  });

  it('an event written offline that equals one the server lists is shown next to it: an alike event never hides a create', async () => {
    server.seedCalEvent(DANA, { name: 'Gym', date: '2026-10-14', startTime: '18:00' });
    await device();
    await read(OCTOBER.from, OCTOBER.to);
    server.mode = 'down';
    await api.calendar.createEvent(evInput('Gym', { date: '2026-10-14', startTime: '18:00' }));
    expect((await read(OCTOBER.from, OCTOBER.to)).lines).toEqual(['2026-10-14 18:00 -1 Gym', '2026-10-14 18:00 1 Gym']);
  });

  /**
   * The final review's order of events: a create the server never applied (its send got a 500; the row is
   * sealed all the same), edited without a connection; then another device of the account adds the same
   * event - made by the plain REST call (no clientId) or synced from that device (another clientId) - and
   * this device's October answer learns it.
   */
  async function falseMatch(engine: OfflineEngine, theirClientId?: string) {
    await read(OCTOBER.from, OCTOBER.to); // cached: empty
    server.failNext({ status: 500, pathPrefix: '/api/sync/op' });
    const made = await api.calendar.createEvent(evInput('Gym', { date: '2026-10-14', startTime: '18:00' }));
    server.mode = 'down';
    await waitForAsync(async () => (await engine.outbox.load()).some((l) => l.row.sealed), 4000);
    expect(server.diary(DANA).calEvents.size).toBe(0);
    const other = server.seedCalEvent(DANA, { name: 'Gym', date: '2026-10-14', startTime: '18:00' }, undefined, { clientId: theirClientId });
    expect(other.clientId).toBe(theirClientId ?? null);
    await cacheOctober(engine);
    // Identical, side by side: neither hides the other.
    expect(await october()).toEqual([`2026-10-14 18:00 ${made.id} Gym *`, `2026-10-14 18:00 ${other.id} Gym`]);
    await api.calendar.updateEvent(made.id, evInput('Gym evening', { date: '2026-10-14', startTime: '18:00' }));
    await tick();
    const shown = await read(OCTOBER.from, OCTOBER.to);
    // Both: the other device's event as the server lists it, and the person's own, edited, still waiting.
    expect(shown.lines).toEqual([`2026-10-14 18:00 ${made.id} Gym evening`, `2026-10-14 18:00 ${other.id} Gym`]);
    expect(shown.list.map(isPendingRecord)).toEqual([true, false]);
    expect(offline.serverIdOf(made.id)).toBeNull();
    return { made, other };
  }

  for (const theirClientId of [undefined, 'a1a1a1a1-0000-4000-8000-000000000000']) {
    const whose = theirClientId ? 'synced from another device (another clientId)' : 'made by the plain REST call (no clientId)';
    it(`R4 a create that is only ALIKE an event the server lists, ${whose}, is never attached to it: deleting his own event removes only his own`, async () => {
      const { engine } = await device();
      const { made, other } = await falseMatch(engine, theirClientId);
      await api.calendar.removeEvent(made.id);
      expect((await read(OCTOBER.from, OCTOBER.to)).lines).toEqual([`2026-10-14 18:00 ${other.id} Gym`]);
      server.mode = 'online';
      await offline.drain();
      expect(onServer()).toEqual([`${other.id} Gym`]);
      expect(offline.notes.list()).toEqual([]);
    });

    it(`R4 a create that is only ALIKE an event the server lists, ${whose}, is never attached to it: deleting the other event leaves exactly his own`, async () => {
      const { engine } = await device();
      const { made, other } = await falseMatch(engine, theirClientId);
      await api.calendar.removeEvent(other.id);
      expect((await read(OCTOBER.from, OCTOBER.to)).lines).toEqual([`2026-10-14 18:00 ${made.id} Gym evening`]);
      server.mode = 'online';
      await offline.drain();
      expect(onServer()).toEqual([`${other.id + 1} Gym evening`]);
      expect(offline.notes.list()).toEqual([]);
    });
  }

  it('R5 (verifier 02, F1) create A refused with a 500, an identical create B applied with its answer lost, A renamed offline: exactly two lines; uploaded, both, no note', async () => {
    const { engine } = await device();
    await read(OCTOBER.from, OCTOBER.to); // cached: empty
    const gym = evInput('Gym', { date: '2026-10-14', startTime: '18:00' });
    server.failNext({ status: 500, pathPrefix: '/api/sync/op' });
    const a = await api.calendar.createEvent(gym);
    await waitForAsync(async () => (await engine.outbox.load()).some((l) => l.row.sealed), 4000);
    expect(server.diary(DANA).calEvents.size).toBe(0);
    // A second "Gym" (on purpose): applied, its answer lost (A's retry keeps getting a 500: chains are per record).
    const aCid = await clientIdOf(engine, a.id);
    const unscript = scriptOps((op) => (op.kind === 'calEvent.create' && op.clientId === aCid ? '500' : 'lose'));
    const b = await api.calendar.createEvent(gym);
    await waitFor(() => server.mode === 'down', 4000);
    unscript();
    expect(b.id).toBeLessThan(0);
    expect(server.diary(DANA).calEvents.size).toBe(1);
    const [stored] = server.diary(DANA).calEvents.values();
    expect(stored.clientId).toBe(await clientIdOf(engine, b.id));
    expect((await engine.outbox.load()).map((l) => `${l.q.op.kind} ${l.row.sealed}`)).toEqual(['calEvent.create true', 'calEvent.create true']);
    await cacheOctober(engine);
    await api.calendar.updateEvent(a.id, evInput('Gym evening', { date: '2026-10-14', startTime: '18:00' }));
    expect(await october()).toEqual([`2026-10-14 18:00 ${a.id} Gym evening *`, `2026-10-14 18:00 ${stored.id} Gym`]);
    expect(offline.serverIdOf(b.id)).toBe(stored.id);
    expect(offline.serverIdOf(a.id)).toBeNull();
    await upload();
    expect(onServer()).toEqual([`${stored.id} Gym`, `${stored.id + 1} Gym evening`]);
    expect(offline.notes.list()).toEqual([]);
    expect(await october()).toEqual([`2026-10-14 18:00 ${stored.id} Gym`, `2026-10-14 18:00 ${stored.id + 1} Gym evening`]);
  });

  it('R6 (the verifiers\' F2) lost answer, an offline edit, then he deletes the ONE line he sees: uploaded, the server is empty and there is no note', async () => {
    const { engine } = await device();
    const made = await lostCreate(engine, evInput('Dentist', { date: '2026-10-14' }));
    await api.calendar.updateEvent(made.id, evInput('Dentist at 10', { date: '2026-10-14', startTime: '10:00' }));
    expect(await october()).toEqual(['2026-10-14 10:00 1 Dentist at 10 *']);
    await api.calendar.removeEvent(1);
    expect(await october()).toEqual([]);
    await upload();
    expect(onServer()).toEqual([]);
    expect(offline.notes.list()).toEqual([]);
    expect(await october()).toEqual([]);
  });

  it('R6 (the verifiers\' F2b) lost answer, an offline edit, then he edits the one line again: the server ends with the last edit, no note', async () => {
    const { engine } = await device();
    const made = await lostCreate(engine, evInput('Dentist', { date: '2026-10-14' }));
    await api.calendar.updateEvent(made.id, evInput('Dentist at 10', { date: '2026-10-14', startTime: '10:00' }));
    expect(await october()).toEqual(['2026-10-14 10:00 1 Dentist at 10 *']);
    await tick();
    await api.calendar.updateEvent(1, evInput('Dentist, bring card', { date: '2026-10-14', startTime: '09:00' }));
    expect(await october()).toEqual(['2026-10-14 09:00 1 Dentist, bring card *']);
    await upload();
    expect(onServerAt()).toEqual(['1 09:00 Dentist, bring card']);
    expect(offline.notes.list()).toEqual([]);
  });

  it('R7 a delete queued under the local id BEFORE the server\'s event was read removes the line as soon as the answer lists it; uploaded, nothing, no note', async () => {
    const { engine } = await device();
    const made = await loseCreate(evInput('Dentist', { date: '2026-10-14' }));
    await api.calendar.removeEvent(made.id);
    expect(await october()).toEqual([]);
    await cacheOctober(engine);
    expect(await october()).toEqual([]);
    expect(offline.serverIdOf(made.id)).toBe(1);
    await upload();
    expect(onServer()).toEqual([]);
    expect(offline.notes.list()).toEqual([]);
  });

  it('R8 a create merged with an edit before its first send, its answer lost: one line under its server id, and a later offline edit lands on it once', async () => {
    const { engine } = await device();
    await read(OCTOBER.from, OCTOBER.to); // cached: empty
    server.mode = 'down';
    const made = await api.calendar.createEvent(evInput('Dentist', { date: '2026-10-14' }));
    await tick();
    await api.calendar.updateEvent(made.id, evInput('Dentist, first edit', { date: '2026-10-14' }));
    const [merged] = await engine.outbox.load();
    expect(merged.q.op.kind).toBe('calEvent.create');
    // The connection returns: the create is applied, its answer is lost, the connection is gone again.
    loseNextOpAnswer();
    server.mode = 'online';
    await offline.drain();
    const applied = [...server.diary(DANA).calEvents.values()];
    expect(applied.map((e) => `${e.id} ${e.name}`)).toEqual(['1 Dentist, first edit']);
    expect(server.mode).toBe('down');
    expect((await engine.outbox.load()).map((r) => r.q.op.opId)).toEqual([merged.q.op.opId]);
    await cacheOctober(engine);
    expect(await october()).toEqual(['2026-10-14 09:00 1 Dentist, first edit']);
    await api.calendar.updateEvent(made.id, evInput('Dentist at 10', { date: '2026-10-14', startTime: '10:00' }));
    expect(await october()).toEqual(['2026-10-14 10:00 1 Dentist at 10 *']);
    await upload();
    expect(onServer()).toEqual(['1 Dentist at 10']);
    expect(offline.notes.list()).toEqual([]);
  });

  it('R8 two identical events made on purpose, both sent, both answers lost: each is one line under its OWN server id; an edit of the second lands on the second', async () => {
    const { engine } = await device();
    await read(OCTOBER.from, OCTOBER.to); // cached: empty
    const gym = evInput('Gym', { date: '2026-10-14', startTime: '18:00' });
    const a = await loseCreate(gym);
    const b = await api.calendar.createEvent(gym); // offline: waits
    const aCid = await clientIdOf(engine, a.id);
    // The connection returns: A's retry gets a 500 (its chain waits), B is applied and its answer is lost.
    const unscript = scriptOps((op) => (op.kind !== 'calEvent.create' ? undefined : op.clientId === aCid ? '500' : 'lose'));
    server.mode = 'online';
    await offline.drain();
    unscript();
    expect(server.mode).toBe('down');
    const stored = [...server.diary(DANA).calEvents.values()];
    expect(stored.map((e) => `${e.id} ${e.name} ${e.clientId === aCid ? 'A' : 'B'}`)).toEqual(['1 Gym A', '2 Gym B']);
    expect((await engine.outbox.load()).map((l) => `${l.q.op.kind} ${l.row.sealed}`)).toEqual(['calEvent.create true', 'calEvent.create true']);
    await cacheOctober(engine);
    expect(await october()).toEqual(['2026-10-14 18:00 1 Gym', '2026-10-14 18:00 2 Gym']);
    expect([offline.serverIdOf(a.id), offline.serverIdOf(b.id)]).toEqual([1, 2]);
    await api.calendar.updateEvent(b.id, evInput('Gym, second', { date: '2026-10-14', startTime: '18:00' }));
    expect(await october()).toEqual(['2026-10-14 18:00 1 Gym', '2026-10-14 18:00 2 Gym, second *']);
    await upload();
    expect(onServer()).toEqual(['1 Gym', '2 Gym, second']);
    expect(offline.notes.list()).toEqual([]);
  });

  it('R9 another device renamed and moved the event before the retry: one line, the server\'s newer copy, never overwritten by the stale create', async () => {
    const { engine } = await device();
    const made = await loseCreate(evInput('Dentist', { date: '2026-10-14' }));
    await tick();
    server.editCalEvent(DANA, 1, { name: 'Dentist (moved)', date: '2026-10-20' });
    await cacheOctober(engine);
    expect(await october()).toEqual(['2026-10-20 09:00 1 Dentist (moved)']);
    expect(offline.serverIdOf(made.id)).toBe(1);
    expect(offline.hasPending('calEvent', 1)).toBe(true);
    // Moved out of the window that is read (the answer does not list it): the pending create shows there until the retry.
    await engine.cache.put(withQuery('/api/calendar/events', { from: '2026-10-01', to: '2026-10-15' }), []);
    expect(marked(await api.calendar.events('2026-10-01', '2026-10-15'))).toEqual(['2026-10-14 09:00 1 Dentist *']);
    await upload();
    expect(onServer()).toEqual(['1 Dentist (moved)']);
    expect(offline.notes.list()).toEqual([]);
    expect(await october()).toEqual(['2026-10-20 09:00 1 Dentist (moved)']);
  });

  it('R9 with an edit of this device queued on top: one pending line; the upload ends in the server\'s normal conflict handling, with a TRUE note', async () => {
    const { engine } = await device();
    const made = await loseCreate(evInput('Dentist', { date: '2026-10-14' }));
    await api.calendar.updateEvent(made.id, evInput('Dentist at 10', { date: '2026-10-14', startTime: '10:00' }));
    // The other device's change is a minute later than his edit (a fixed gap: the device's estimate of the
    // server's clock may be a few ms ahead, which must not decide the test).
    server.editCalEvent(DANA, 1, { name: 'Dentist (moved)', date: '2026-10-20' }, new Date(Date.now() + 60_000).toISOString());
    await cacheOctober(engine);
    expect(await october()).toEqual(['2026-10-14 10:00 1 Dentist at 10 *']);
    await upload();
    // The retried create is answered "unchanged" with the server's newer copy. The edit was made on the create's
    // OWN version (its base), so the server meets the other device's change: his edit is older, theirs is kept,
    // and the note says so (never a silent overwrite of a newer change).
    expect(onServerAt()).toEqual(['1 09:00 Dentist (moved)']);
    expect(offline.notes.list().map((n) => n.reason)).toEqual(['lost']);
    expect(await october()).toEqual(['2026-10-20 09:00 1 Dentist (moved)']);
  });

  it('R9 the event moved OUT of the window by another device, then he edits the stale pending line: his newer edit wins and the note names the copy it replaced', async () => {
    const { engine } = await device();
    await lostCreate(engine, evInput('Dentist', { date: '2026-10-14' }));
    expect(await october()).toEqual(['2026-10-14 09:00 1 Dentist']);
    // The other device's change: right after the create, a minute before his edit below (a fixed gap, so the
    // device's estimate of the server's clock does not decide the test).
    const [created] = server.diary(DANA).calEvents.values();
    server.editCalEvent(DANA, 1, { name: 'Dentist (moved by Noa)', date: '2026-11-03' }, new Date(Date.parse(created.createdAt) + 1).toISOString());
    await tick();
    // The next October answer no longer lists it: the remaining limit shows the pending create on its old day.
    await engine.cache.put(withQuery('/api/calendar/events', OCTOBER), []);
    expect(await october()).toEqual(['2026-10-14 09:00 1 Dentist *']);
    await tick();
    await api.calendar.updateEvent(1, evInput('Dentist, bring card', { date: '2026-10-14' }));
    await upload();
    // Never a silent overwrite: the server's conflict rule decides (his edit is the newer one) and tells him.
    expect(onServerAt()).toEqual(['1 09:00 Dentist, bring card']);
    const notes = offline.notes.list();
    expect(notes.map((n) => n.reason)).toEqual(['won']);
    expect(JSON.stringify(notes[0])).toContain('Dentist (moved by Noa)');
  });

  // The same rule for ENTRIES (hygiene 1, E5): a change queued behind an entry create whose answer was lost is
  // made on the create's OWN version (`createdAt`; a create writes createdAt = updatedAt, in the fake server as
  // in the real one), so another device's edit since meets the server's conflict rule and both sides get a true
  // note. Habits keep the older rule (the record as answered): the last test pins it.

  /** An entry created online whose upload the server applies while the answer is lost; offline right after it. */
  async function loseEntryCreate(input: EntryInput) {
    loseNextOpAnswer();
    const made = await api.entries.create(input);
    expect(made.id).toBeLessThan(0);
    expect(server.mode).toBe('down');
    expect([...server.diary(DANA).entries.values()].map((e) => e.title)).toEqual([input.title]);
    return made;
  }
  const entriesOnServer = () => [...server.diary(DANA).entries.values()].map((e) => `${e.id} ${e.title}`);

  it('E5 an entry changed behind a create whose answer was lost, another device edited it AFTER that change: the server keeps the other edit, ONE "lost" note holds his own version', async () => {
    await device();
    const made = await loseEntryCreate(entryInput('On the bus'));
    const [created] = server.diary(DANA).entries.values();
    expect(created.updatedAt).toBe(created.createdAt);
    await api.entries.update(made.id, entryInput('On the bus', { body: 'On the bus body, and one more paragraph' }));
    expect(offline.pending().map((p) => p.label.kind)).toEqual(['entry.create', 'entry.update']);
    // The evening's edit on the computer, a minute after his change (a fixed gap: the device's estimate of the
    // server's clock may be a few ms ahead, which must not decide the test).
    server.editEntry(DANA, created.id, { title: 'In the evening', body: 'The evening edit' }, new Date(Date.now() + 60_000).toISOString());
    await upload();
    expect(offline.pending()).toEqual([]);
    expect(entriesOnServer()).toEqual([`${created.id} In the evening`]);
    expect(server.diary(DANA).entries.get(created.id)?.body).toBe('The evening edit');
    expect(offline.__engineForTests()!.journal.all().map((j) => j.result.outcome)).toEqual(['unchanged', 'conflict-lost']);
    const notes = offline.notes.list();
    expect(notes.map((n) => [n.label.kind, n.reason])).toEqual([['entry.update', 'lost']]);
    expect(notes[0].mine).toMatchObject({ title: 'On the bus', body: 'On the bus body, and one more paragraph' });
    // The base sent was the create's own version.
    const update = server.calls('/api/sync/op').map((r) => r.body as { kind: string; base?: unknown }).filter((b) => b.kind === 'entry.update');
    expect(update.map((b) => b.base)).toEqual([created.createdAt]);
  });

  it('E5 the same with the other device\'s edit BEFORE his change: his change wins, ONE "won" note holds the other version', async () => {
    await device();
    const made = await loseEntryCreate(entryInput('On the bus'));
    const [created] = server.diary(DANA).entries.values();
    // The other device's edit: right after the create, before his change below.
    server.editEntry(DANA, created.id, { title: 'In the evening', body: 'The evening edit' }, new Date(Date.parse(created.createdAt) + 1).toISOString());
    await tick();
    await tick();
    await api.entries.update(made.id, entryInput('On the bus, mine', { body: 'One more paragraph' }));
    await upload();
    expect(offline.pending()).toEqual([]);
    expect(entriesOnServer()).toEqual([`${created.id} On the bus, mine`]);
    expect(offline.__engineForTests()!.journal.all().map((j) => j.result.outcome)).toEqual(['unchanged', 'conflict-won']);
    const notes = offline.notes.list();
    expect(notes.map((n) => [n.label.kind, n.reason])).toEqual([['entry.update', 'won']]);
    expect(notes[0].other).toMatchObject({ title: 'In the evening', body: 'The evening edit' });
  });

  it('E5 no other device: the change behind the lost answer is applied, no note (the ordinary lost answer stays silent)', async () => {
    await device();
    const made = await loseEntryCreate(entryInput('On the bus'));
    const [created] = server.diary(DANA).entries.values();
    await api.entries.update(made.id, entryInput('On the bus, mine'));
    await api.entries.update(made.id, entryInput('On the bus, mine again'));
    await upload();
    expect(offline.pending()).toEqual([]);
    expect(entriesOnServer()).toEqual([`${created.id} On the bus, mine again`]);
    expect(offline.__engineForTests()!.journal.all().map((j) => j.result.outcome)).toEqual(['unchanged', 'applied']);
    expect(offline.notes.list()).toEqual([]);
  });

  it('E5 the entry was deleted on another device meanwhile: the change is not applied and he gets the "gone" note, as before', async () => {
    await device();
    const made = await loseEntryCreate(entryInput('On the bus'));
    const [created] = server.diary(DANA).entries.values();
    await api.entries.update(made.id, entryInput('On the bus, mine'));
    server.deleteEntry(DANA, created.id);
    await upload();
    expect(offline.pending()).toEqual([]);
    expect(entriesOnServer()).toEqual([]);
    expect(offline.__engineForTests()!.journal.all().map((j) => j.result.outcome)).toEqual(['unchanged', 'gone']);
    const notes = offline.notes.list();
    expect(notes.map((n) => [n.label.kind, n.reason])).toEqual([['entry.update', 'gone']]);
    expect(notes[0].mine).toMatchObject({ title: 'On the bus, mine' });
    const update = server.calls('/api/sync/op').map((r) => r.body as { kind: string; base?: unknown }).filter((b) => b.kind === 'entry.update');
    expect(update).toHaveLength(1);
    expect('base' in update[0]).toBe(false);
  });

  it('E5 HABITS keep the older rule: a habit changed behind a create whose answer was lost takes the habit as answered for its base', async () => {
    await device();
    const water: HabitInput = { name: 'Water', description: '', target: 8, unit: 'glasses', frequency: 'daily', reminderTime: null, reminderEnabled: false };
    loseNextOpAnswer();
    const made = await api.habits.create(water);
    expect(made.id).toBeLessThan(0);
    expect(server.mode).toBe('down');
    const [created] = server.diary(DANA).habits.values();
    await api.habits.update(made.id, { ...water, target: 10 });
    // No other device: applied, no note.
    await upload();
    expect(offline.pending()).toEqual([]);
    expect(server.diary(DANA).habits.get(created.id)).toMatchObject({ name: 'Water', target: 10 });
    expect(offline.__engineForTests()!.journal.all().map((j) => j.result.outcome)).toEqual(['unchanged', 'applied']);
    expect(offline.notes.list()).toEqual([]);
    // The base sent is the habit's content as the retried create's answer held it - never a version.
    const update = server.calls('/api/sync/op').map((r) => r.body as { kind: string; base?: unknown }).filter((b) => b.kind === 'habit.update');
    expect(update.map((b) => b.base)).toEqual([{ name: 'Water', description: '', target: 8, unit: 'glasses', frequency: 'daily', reminderTime: null, reminderEnabled: false }]);
  });

  it('E5 HABITS, the KNOWN hole the older rule leaves (LATER): another device renames the habit after his change, and his change is applied over the rename WITHOUT a note', async () => {
    // This test pins today's silent result on purpose, so that it is visible. Whoever builds the habit half of
    // E5 (a normaliser the app shares with the server, or a version for habits) changes it on purpose: the
    // rename must then end in a true note instead.
    await device();
    const water: HabitInput = { name: 'Water', description: '', target: 8, unit: 'glasses', frequency: 'daily', reminderTime: null, reminderEnabled: false };
    loseNextOpAnswer();
    const made = await api.habits.create(water);
    expect(made.id).toBeLessThan(0);
    const [created] = server.diary(DANA).habits.values();
    await api.habits.update(made.id, { ...water, target: 10 });
    server.editHabit(DANA, created.id, { name: 'Water (evening)' }, new Date(Date.now() + 60_000).toISOString());
    await upload();
    expect(offline.pending()).toEqual([]);
    expect(server.diary(DANA).habits.get(created.id)).toMatchObject({ name: 'Water', target: 10 });
    expect(offline.__engineForTests()!.journal.all().map((j) => j.result.outcome)).toEqual(['unchanged', 'applied']);
    expect(offline.notes.list()).toEqual([]);
    // The base sent was the habit as the retried create's answer held it: already the other device's name.
    const update = server.calls('/api/sync/op').map((r) => r.body as { kind: string; base?: { name?: string } }).filter((b) => b.kind === 'habit.update');
    expect(update.map((b) => b.base?.name)).toEqual(['Water (evening)']);
  });

  it('R10 one record, one chain: a change made on the server-id line has the record key c:<clientId> and waits behind the create, also while a 500 holds the create back', async () => {
    const { engine } = await device();
    const made = await lostCreate(engine, evInput('Dentist', { date: '2026-10-14' }));
    const cid = await clientIdOf(engine, made.id);
    expect(await october()).toEqual(['2026-10-14 09:00 1 Dentist']);
    await api.calendar.updateEvent(1, evInput('Dentist at 10', { date: '2026-10-14', startTime: '10:00' }));
    const rows = await engine.outbox.load();
    expect(rows.map((l) => `${l.q.op.kind} ${l.q.record} ${l.q.chain}`)).toEqual([`calEvent.create c:${cid} calEvent:c:${cid}`, `calEvent.update c:${cid} calEvent:c:${cid}`]);
    expect(engine.idmap.recordKey('calEvent', 1)).toBe(`c:${cid}`);
    // The connection returns but the create's retry gets a 500: the change is NOT sent ahead of it.
    const sentBefore = server.calls('/api/sync/op').length;
    server.failNext({ status: 500, pathPrefix: '/api/sync/op' });
    server.mode = 'online';
    await offline.drain();
    const sent = server.calls('/api/sync/op').slice(sentBefore).map((r) => (r.body as SyncOp).kind);
    expect(sent).toEqual(['calEvent.create']);
    expect(onServerAt()).toEqual(['1 09:00 Dentist']);
    expect(await october()).toEqual(['2026-10-14 10:00 1 Dentist at 10 *']);
    await upload();
    expect(onServerAt()).toEqual(['1 10:00 Dentist at 10']);
    expect(offline.notes.list()).toEqual([]);
  });

  /** A device with "Remember me" and a key vault, so it can start again from what it stored. */
  async function vaultDevice() {
    const keyVault = fakeKeyVault();
    const booted = await bootDevice({ server, rememberMe: true, app: true, keyVault });
    await waitForAsync(async () => (await booted.engine.cache.get('/api/entries/meta/locations')) !== null, 6000);
    for (const r of server.calls('/api/calendar/events', 'GET')) await booted.engine.cache.delete(r.path);
    return { ...booted, keyVault };
  }

  /** The app is closed and opened again without a connection: a start from the same store. */
  async function restart(dev: Awaited<ReturnType<typeof vaultDevice>>): Promise<OfflineEngine> {
    await offline.__resetForTests();
    wireDevice({ server, rememberMe: true, app: true, keyVault: dev.keyVault, idb: dev.idb, token: dev.account.token });
    server.mode = 'down';
    const started = await offline.startFromCache({ token: dev.account.token });
    expect(started.ok).toBe(true);
    return offline.__engineForTests() as OfflineEngine;
  }

  it('R11 the id map: after the read serverIdOf / hasPending name the server id; the learned id survives a restart; the later acknowledgement changes nothing', async () => {
    const dev = await vaultDevice();
    const made = await lostCreate(dev.engine, evInput('Dentist', { date: '2026-10-14' }));
    await api.calendar.updateEvent(made.id, evInput('Dentist at 10', { date: '2026-10-14', startTime: '10:00' }));
    expect(offline.serverIdOf(made.id)).toBeNull();
    expect(offline.hasPending('calEvent', 1)).toBe(false);
    expect(await october()).toEqual(['2026-10-14 10:00 1 Dentist at 10 *']);
    expect(offline.serverIdOf(made.id)).toBe(1);
    expect(offline.hasPending('calEvent', 1)).toBe(true);
    expect(offline.hasPending('calEvent', made.id)).toBe(true);
    expect(offline.hasPending('entry', 1)).toBe(false);
    const learned = dev.engine.idmap.get(made.id);
    expect(learned).toMatchObject({ kind: 'calEvent', serverId: 1 });
    // Closed and opened again without a connection: the id is known before anything is read.
    const again = await restart(dev);
    expect(again.idmap.get(made.id)).toEqual(learned);
    expect(offline.serverIdOf(made.id)).toBe(1);
    expect(await october()).toEqual(['2026-10-14 10:00 1 Dentist at 10 *']);
    // The connection returns: the retried create is answered "unchanged" with the same id - nothing changes, nothing throws.
    server.mode = 'online';
    expect(await offline.start({ user: dev.account.user, rememberMe: true, token: dev.account.token })).toMatchObject({ enabled: true });
    await offline.drain();
    const engine = offline.__engineForTests() as OfflineEngine;
    expect(engine.idmap.get(made.id)).toEqual(learned);
    expect(offline.pending()).toEqual([]);
    expect(offline.hasPending('calEvent', 1)).toBe(false);
    expect(onServerAt()).toEqual(['1 10:00 Dentist at 10']);
    expect(offline.notes.list()).toEqual([]);
  }, 20000);

  it('R11 learning from a CACHED answer after a restart', async () => {
    const dev = await vaultDevice();
    const made = await lostCreate(dev.engine, evInput('Dentist', { date: '2026-10-14' })); // cached, never read
    await restart(dev);
    expect(offline.serverIdOf(made.id)).toBeNull();
    expect(await october()).toEqual(['2026-10-14 09:00 1 Dentist']);
    expect(offline.serverIdOf(made.id)).toBe(1);
  }, 20000);

  it('learning moves the data version once; a read that learns nothing moves nothing; learning twice is a no-op', async () => {
    const { engine } = await device();
    const made = await lostCreate(engine, evInput('Dentist', { date: '2026-10-14' }));
    const v0 = getSyncStatus().dataVersion;
    expect(await october()).toEqual(['2026-10-14 09:00 1 Dentist']);
    expect(getSyncStatus().dataVersion).toBe(v0 + 1);
    expect(await october()).toEqual(['2026-10-14 09:00 1 Dentist']);
    expect(getSyncStatus().dataVersion).toBe(v0 + 1);
    const listed = [...server.diary(DANA).calEvents.values()];
    expect(await engine.learnCalEventIds([{ events: listed, at: engine.now() }])).toBe(false);
    expect(engine.idmap.taught(made.id, 'calEvent', (await clientIdOf(engine, made.id)) as string, 1)).toBeNull();
    // A local id that belongs to another record is never given to this one (that mapping is never overwritten).
    expect(engine.idmap.taught(made.id, 'calEvent', 'b0b0b0b0-0000-4000-8000-000000000000', 7)).toBeNull();
    expect(getSyncStatus().dataVersion).toBe(v0 + 1);
    expect(offline.serverIdOf(made.id)).toBe(1);
  });

  it('the acknowledgement first, then an answer naming the clientId: nothing is learned again, nothing moves', async () => {
    const { engine } = await device();
    const made = await api.calendar.createEvent(evInput('Online', { date: '2026-10-14' }));
    expect(made.id).toBe(1);
    expect(offline.serverIdOf(-1)).toBe(1);
    server.mode = 'down';
    await cacheOctober(engine);
    const v0 = getSyncStatus().dataVersion;
    expect(await october()).toEqual(['2026-10-14 09:00 1 Online']);
    expect(getSyncStatus().dataVersion).toBe(v0);
  });

  for (const window of [{ from: '2026-09-01', to: '2026-11-30', how: 'a cached window that contains it' }, { from: '2026-10-10', to: '2026-10-20', how: 'the cached windows put together (partial)' }]) {
    it(`learning also from ${window.how}`, async () => {
      const { engine } = await device();
      const made = await loseCreate(evInput('Dentist', { date: '2026-10-14' }));
      await api.calendar.updateEvent(made.id, evInput('Dentist at 10', { date: '2026-10-14', startTime: '10:00' }));
      await engine.cache.put(withQuery('/api/calendar/events', window), [...server.diary(DANA).calEvents.values()]);
      expect(await october()).toEqual(['2026-10-14 10:00 1 Dentist at 10 *']);
      expect(offline.serverIdOf(made.id)).toBe(1);
    });
  }

  it('a restore on the server: an answer obtained before it never teaches a server id again, one obtained after it does', async () => {
    const { engine } = await device();
    const made = await lostCreate(engine, evInput('Dentist', { date: '2026-10-14' })); // cached before the restore
    // The device handles a restore (a "stale" answer); here the cache cannot be cleared, so the old answer stays.
    const clear = engine.cache.clear.bind(engine.cache);
    engine.cache.clear = async () => {
      throw new Error('the cache could not be cleared');
    };
    await engine.forgetAfterRestore();
    engine.cache.clear = clear;
    expect(await october()).toEqual(['2026-10-14 09:00 -1 Dentist *', '2026-10-14 09:00 1 Dentist']);
    expect(offline.serverIdOf(made.id)).toBeNull();
    expect(await engine.learnCalEventIds([{ events: [...server.diary(DANA).calEvents.values()], at: engine.now() - 60_000 }])).toBe(false);
    expect(offline.serverIdOf(made.id)).toBeNull();
    // An answer obtained after the restore names the same clientId: it is the same create (the clientId, not the id, is the identity).
    await tick();
    await cacheOctober(engine);
    expect(await october()).toEqual(['2026-10-14 09:00 1 Dentist']);
    expect(offline.serverIdOf(made.id)).toBe(1);
  });

  it('a restore the device handles while a create whose id it LEARNED still waits: the create keeps its local id, its line and a change on it find the record, the id is learned again', async () => {
    const { engine } = await device();
    const made = await lostCreate(engine, evInput('Dentist', { date: '2026-10-14' }));
    const cid = await clientIdOf(engine, made.id);
    expect(await october()).toEqual(['2026-10-14 09:00 1 Dentist']);
    await engine.forgetAfterRestore();
    expect(engine.idmap.get(made.id)).toEqual({ localId: made.id, kind: 'calEvent', clientId: cid });
    expect(await october()).toEqual([`2026-10-14 09:00 ${made.id} Dentist *`]);
    // An answer of the restored server (its backup held the event) teaches the id again: one line.
    await tick();
    await cacheOctober(engine);
    expect(await october()).toEqual(['2026-10-14 09:00 1 Dentist']);
    await api.calendar.updateEvent(made.id, evInput('Dentist at 10', { date: '2026-10-14', startTime: '10:00' }));
    expect(await october()).toEqual(['2026-10-14 10:00 1 Dentist at 10 *']);
    await upload();
    expect(onServerAt()).toEqual(['1 10:00 Dentist at 10']);
    expect(offline.notes.list()).toEqual([]);
  });

  it('a restore on the server this device has not met yet: an answer naming its learned id under ANOTHER clientId makes it forget; his line stays, a change of the other event stays on the other event', async () => {
    const { engine } = await device();
    const made = await lostCreate(engine, evInput('Dentist', { date: '2026-10-14' }));
    const cid = await clientIdOf(engine, made.id);
    expect(await october()).toEqual(['2026-10-14 09:00 1 Dentist']);
    // The owner restores a backup made before the event; another device then adds "Yoga", which gets the id 1.
    server.restore(DANA, { calEvents: [] });
    const yoga = server.seedCalEvent(DANA, { name: 'Yoga', date: '2026-10-20', startTime: '07:00' }, undefined, { clientId: 'b0b0b0b0-0000-4000-8000-000000000000' });
    expect(yoga.id).toBe(1);
    await tick();
    await cacheOctober(engine);
    const v0 = getSyncStatus().dataVersion;
    expect(await october()).toEqual([`2026-10-14 09:00 ${made.id} Dentist *`, '2026-10-20 07:00 1 Yoga']);
    expect(getSyncStatus().dataVersion).toBe(v0 + 1);
    expect(offline.serverIdOf(made.id)).toBeNull();
    expect(engine.idmap.recordKey('calEvent', 1)).toBe('i:1');
    await api.calendar.updateEvent(1, evInput('Yoga at 8', { date: '2026-10-20', startTime: '08:00' }));
    expect((await engine.outbox.load()).map((l) => `${l.q.op.kind} ${l.q.record}`)).toEqual([`calEvent.create c:${cid}`, 'calEvent.update i:1']);
    await upload();
    // His event is created again (the restored server never held it); the Yoga change is the restore's business
    // (the old epoch: "stale"), never a change of his Dentist.
    expect(onServer()).toEqual(['1 Yoga', '2 Dentist']);
    expect(offline.notes.list().map((n) => n.reason)).toEqual(['stale']);
  });

  it('the same proof the other way: an answer naming this device\'s clientId under ANOTHER server id (a restore gave the event a new id) makes it forget, then learn the new id', async () => {
    const { engine } = await device();
    const made = await lostCreate(engine, evInput('Dentist', { date: '2026-10-14' }));
    expect(await october()).toEqual(['2026-10-14 09:00 1 Dentist']);
    const [mine] = server.diary(DANA).calEvents.values();
    server.restore(DANA, { calEvents: [{ ...mine, id: 5 }] });
    await tick();
    await cacheOctober(engine);
    // The first view after the proof: his create under its local id next to the server's copy (a doubled line
    // until the next answer - never a hidden one, never one under another event's id).
    expect(await october()).toEqual([`2026-10-14 09:00 ${made.id} Dentist *`, '2026-10-14 09:00 5 Dentist']);
    expect(offline.serverIdOf(made.id)).toBeNull();
    await tick();
    await cacheOctober(engine);
    expect(await october()).toEqual(['2026-10-14 09:00 5 Dentist']);
    expect(offline.serverIdOf(made.id)).toBe(5);
  });

  it('learning from a FRESH answer: online while the retried create keeps getting a 500, the read shows one line under the server id', async () => {
    const { engine } = await device();
    const made = await loseCreate(evInput('Dentist', { date: '2026-10-14' }));
    const unscript = scriptOps((op) => (op.kind === 'calEvent.create' ? '500' : undefined));
    try {
      server.mode = 'online';
      await offline.tryNow();
      await offline.drain();
      expect(offline.pending()).toHaveLength(1);
      const url = withQuery('/api/calendar/events', OCTOBER);
      expect(await engine.cache.get(url)).toBeNull();
      const asked = server.calls(url).length;
      expect(await october()).toEqual(['2026-10-14 09:00 1 Dentist']);
      expect(server.calls(url)).toHaveLength(asked + 1);
      expect(offline.serverIdOf(made.id)).toBe(1);
    } finally {
      unscript();
    }
  });

  it('a GET under way while this device handles a restore on the server is neither cached nor learned from', async () => {
    const { engine } = await device();
    const made = await loseCreate(evInput('Dentist', { date: '2026-10-14' }));
    const unscript = scriptOps((op) => (op.kind === 'calEvent.create' ? '500' : undefined));
    const handle = server.handle.bind(server);
    let restoring: Promise<void> | null = null;
    try {
      server.mode = 'online';
      await offline.tryNow();
      await offline.drain();
      server.handle = (...args: Parameters<FakeSyncServer['handle']>) => {
        // The answer is on its way when the device handles a restore (a "stale" answer of another operation).
        if (!restoring && args[0] === 'GET' && args[1].startsWith('/api/calendar/events')) restoring = engine.idmap.dropServerMappings(engine.now());
        return handle(...args);
      };
      const url = withQuery('/api/calendar/events', OCTOBER);
      const asked = server.calls(url).length;
      const shown = marked(await api.calendar.events(OCTOBER.from, OCTOBER.to));
      await restoring;
      expect(server.calls(url)).toHaveLength(asked + 1);
      expect(await engine.cache.get(url)).toBeNull();
      expect(offline.serverIdOf(made.id)).toBeNull();
      expect(shown).toEqual([`2026-10-14 09:00 ${made.id} Dentist *`, '2026-10-14 09:00 1 Dentist']);
    } finally {
      server.handle = handle;
      unscript();
    }
  });

  it('the one rule also on the days no cached answer covers: an event another device moved into a cached window is shown there once, the stale create not brought back on its old day', async () => {
    const { engine } = await device();
    const made = await loseCreate(evInput('Dentist', { date: '2026-10-14' }));
    await tick();
    server.editCalEvent(DANA, 1, { name: 'Dentist (moved)', date: '2026-10-20' });
    await engine.cache.put(withQuery('/api/calendar/events', { from: '2026-10-15', to: '2026-10-31' }), [...server.diary(DANA).calEvents.values()]);
    expect(await read('2026-10-10', '2026-10-20')).toMatchObject({ partial: true, lines: ['2026-10-20 09:00 1 Dentist (moved)'] });
    expect(offline.serverIdOf(made.id)).toBe(1);
  });

  it('two reads at the same time that learn the same id move the data version once', async () => {
    const { engine } = await device();
    await lostCreate(engine, evInput('Dentist', { date: '2026-10-14' }));
    const v0 = getSyncStatus().dataVersion;
    const [a, b] = await Promise.all([october(), october()]);
    expect([a, b]).toEqual([['2026-10-14 09:00 1 Dentist'], ['2026-10-14 09:00 1 Dentist']]);
    expect(getSyncStatus().dataVersion).toBe(v0 + 1);
  });

  it('a newer cached answer decides its days also inside an older window that contains the whole request', async () => {
    const x = server.seedCalEvent(DANA, { name: 'Deleted elsewhere', date: '2026-10-08' });
    server.seedCalEvent(DANA, { name: 'Stays', date: '2026-09-20' });
    await device();
    await api.calendar.events('2026-09-01', '2026-10-31');
    await tick();
    server.deleteCalEvent(DANA, x.id);
    await api.calendar.events(OCTOBER.from, OCTOBER.to);
    server.mode = 'down';
    expect(await read(OCTOBER.from, OCTOBER.to)).toMatchObject({ partial: false, lines: [] });
    expect(await read(TISHREI.firstDay, TISHREI.lastDay)).toMatchObject({ partial: false, lines: ['2026-09-20 09:00 2 Stays'] });
  });

  it('an offline edit and delete carry what was shown before (date and name), the first one kept; a deleted event leaves the seen map', async () => {
    const ev = server.seedCalEvent(DANA, { name: 'Shown', date: '2026-10-07' });
    const { engine } = await device();
    await read(OCTOBER.from, OCTOBER.to);
    expect(engine.seenCalEvent(ev.id)?.event.name).toBe('Shown');
    server.mode = 'down';
    await api.calendar.updateEvent(ev.id, evInput('Moved', { date: '2026-10-09' }));
    const [edit] = await engine.outbox.load();
    expect(edit.q.hint).toMatchObject({ title: 'Shown', date: '2026-10-07', prevCalEvent: { date: '2026-10-07', name: 'Shown' } });
    expect(engine.seenCalEvent(ev.id)?.event.name).toBe('Moved');
    await api.calendar.removeEvent(ev.id);
    const rows = await engine.outbox.load();
    expect(rows.map((r) => r.q.op.kind)).toEqual(['calEvent.delete']);
    expect(rows[0].q.hint?.prevCalEvent).toEqual({ date: '2026-10-07', name: 'Shown' });
    expect(engine.seenCalEvent(ev.id)).toBeUndefined();
  });

  it('online a window of days that do not exist is refused by the server (400 on "from" / "to"), as the real route refuses it; nothing is cached', async () => {
    const { engine } = await device();
    for (const [from, to, field] of [['2026-02-30', '2026-03-05', 'from'], ['2026-02-01', '2026-02-29', 'to'], ['2026-13-01', '2026-13-05', 'from']] as const) {
      const err = await api.calendar.events(from, to).catch((e: unknown) => e);
      expect(err).toBeInstanceOf(ApiClientError);
      expect(err).toMatchObject({ status: 400, field });
    }
    expect(await engine.cache.allOf('calEvents')).toEqual([]);
    // A body that is not an object is refused with no field (the real repository: `first.field ?? undefined`).
    const refused = await request('/api/calendar/events', { method: 'POST', body: 'not an object' }).catch((e: unknown) => e);
    expect(refused).toMatchObject({ status: 400 });
    expect((refused as ApiClientError).field).toBeUndefined();
  });
});

describe('E2: the base is the version the page showed', () => {
  let server: FakeSyncServer;

  beforeEach(() => {
    server = new FakeSyncServer();
  });

  afterEach(async () => {
    await resetOfflineTestEnv();
  });

  const minutesAgo = (n: number) => new Date(Date.now() - n * 60_000).toISOString();

  /**
   * A device whose start-up warm-up has run to its end, so a story never races it: the warm-up's last
   * request is the locations, then (with recent entries) the day view of each recent date and its entries.
   */
  async function device(recentEntryIds: number[] = []) {
    const booted = await bootDevice({ server, rememberMe: true, app: true });
    await waitForAsync(async () => (await booted.engine.cache.get('/api/entries/meta/locations')) !== null, 6000);
    for (const id of recentEntryIds) await waitForAsync(async () => (await booted.engine.cache.get(`/api/entries/${id}`)) !== null, 6000);
    return booted;
  }

  const reasons = () => offline.notes.list().map((n) => n.reason);
  const sentOps = (kind: SyncOp['kind']) => server.calls('/api/sync/op').map((r) => r.body as SyncOp & { base?: unknown }).filter((op) => op.kind === kind);

  it('(a) an entry form across a warm-up; the phone\'s edit is earlier than her save: the server holds her text and a "won" note keeps the phone\'s', async () => {
    const today = todayIso();
    const seeded = server.seedEntry(DANA, { title: 'desk', date: today }, minutesAgo(10));
    const { engine } = await device([seeded.id]);
    const shown = await api.entries.get(seeded.id);
    expect(shown.title).toBe('desk');
    server.editEntry(DANA, seeded.id, { title: 'phone', body: 'The phone edit' }, minutesAgo(1));
    await warmUp(engine);
    // The fault's precondition: the warm-up moved what this device "last read" to the phone's version.
    const seen = engine.seenEntry(seeded.id);
    expect(seen?.kind === 'entry' ? seen.entry.title : null).toBe('phone');
    await api.entries.update(seeded.id, entryInput('computer', { date: today }), shown);
    await offline.drain();
    expect(server.diary(DANA).entries.get(seeded.id)?.title).toBe('computer');
    const notes = offline.notes.list();
    expect(notes.map((n) => n.reason)).toEqual(['won']);
    expect(notes[0].other).toMatchObject({ title: 'phone', body: 'The phone edit' });
  });

  it('(f) a retry after a refused save in the same form gives no note', async () => {
    const today = todayIso();
    const seeded = server.seedEntry(DANA, { title: 'desk', date: today }, minutesAgo(10));
    await device([seeded.id]);
    const shown = await api.entries.get(seeded.id);
    const err = await api.entries.update(seeded.id, entryInput('x'.repeat(300), { date: today }), shown).catch((e: unknown) => e);
    expect(err).toMatchObject({ status: 400 });
    await api.entries.update(seeded.id, entryInput('computer', { date: today }), shown);
    await offline.drain();
    expect(server.diary(DANA).entries.get(seeded.id)?.title).toBe('computer');
    expect(offline.notes.list().map((n) => n.reason)).toEqual([]);
  });

  describe('part A: the engine\'s record of this tab\'s own writes', () => {
    it('an own update sets ownWriteOf(record) to its opId, and the acknowledgement keeps it', async () => {
      const seeded = server.seedEntry(DANA, { title: 'desk' });
      const { engine } = await device();
      const key = engine.idmap.recordKey('entry', seeded.id) as string;
      expect(engine.ownWriteOf(key)).toBeUndefined();
      await api.entries.update(seeded.id, entryInput('mine'));
      const sent = server.calls('/api/sync/op').map((r) => r.body as SyncOp).filter((op) => op.kind === 'entry.update');
      expect(sent).toHaveLength(1);
      expect(engine.ownWriteOf(key)?.opId).toBe(sent[0].opId);
      expect(offline.pending()).toEqual([]);
    });

    it('a coalesced second update replaces it with the merged opId; a create followed by its delete removes it', async () => {
      const seeded = server.seedEntry(DANA, { title: 'desk' });
      const { engine } = await device();
      server.mode = 'down';
      await engine.connectivity.probeNow('test', true);
      const key = engine.idmap.recordKey('entry', seeded.id) as string;
      await api.entries.update(seeded.id, entryInput('first'));
      const first = engine.ownWriteOf(key)?.opId;
      await api.entries.update(seeded.id, entryInput('second'));
      const rows = await engine.outbox.load();
      expect(rows).toHaveLength(1);
      expect(rows[0].q.op.opId).not.toBe(first);
      expect(engine.ownWriteOf(key)?.opId).toBe(rows[0].q.op.opId);
      const made = await api.entries.create(entryInput('new'));
      const madeKey = engine.idmap.recordKey('entry', made.id) as string;
      expect(engine.ownWriteOf(madeKey)?.opId).toBeDefined();
      await api.entries.remove(made.id);
      expect(engine.ownWriteOf(madeKey)).toBeUndefined();
      expect((await engine.outbox.load()).map((l) => l.q.op.kind)).toEqual(['entry.update']);
    });

    it('a 400 refusal removes it before the awaiting page\'s promise rejects', async () => {
      const seeded = server.seedEntry(DANA, { title: 'desk' });
      const { engine } = await device();
      const key = engine.idmap.recordKey('entry', seeded.id) as string;
      let inside: unknown = 'not reached';
      let queued: string | undefined;
      const enqueue = engine.enqueue.bind(engine);
      engine.enqueue = async (built) => {
        const outcome = await enqueue(built);
        queued = engine.ownWriteOf(key)?.opId;
        return outcome;
      };
      const err = await api.entries.update(seeded.id, entryInput('x'.repeat(300))).catch((e: unknown) => {
        inside = engine.ownWriteOf(key);
        return e;
      });
      expect(err).toMatchObject({ status: 400 });
      expect(queued).toBeDefined();
      expect(inside).toBeUndefined();
    });

    it('purgeSensitive and forgetAfterRestore empty it', async () => {
      const a = server.seedEntry(DANA, { title: 'a' });
      const { engine } = await device();
      const key = engine.idmap.recordKey('entry', a.id) as string;
      await api.entries.update(a.id, entryInput('a2'));
      expect(engine.ownWriteOf(key)).toBeDefined();
      await engine.forgetAfterRestore();
      expect(engine.ownWriteOf(key)).toBeUndefined();
      await api.entries.update(a.id, entryInput('a3'));
      expect(engine.ownWriteOf(key)).toBeDefined();
      await engine.purgeSensitive();
      expect(engine.ownWriteOf(key)).toBeUndefined();
    });
  });

  it('(c-log) a quick log "+1" on a shown 3 after the warm-up moved seen to the phone\'s 5: a note, never a silent 4 over 5', async () => {
    const today = todayIso();
    const habit = server.seedHabit(DANA, { name: 'Water', target: 8 });
    server.seedLog(DANA, habit.id, today, 3);
    const { engine } = await device();
    const [item] = await api.habits.progress(today);
    expect(item.today?.value).toBe(3);
    server.logAt(DANA, habit.id, today, 5, minutesAgo(1));
    await warmUp(engine);
    expect(engine.seenLog(habit.id, today)?.log?.value).toBe(5);
    await api.habits.log({ habitId: habit.id, date: today, value: 4 }, item.today);
    await offline.drain();
    const got = reasons();
    expect(got.length).toBe(1);
    expect(['otherWon', 'otherLost']).toContain(got[0]);
    expect(sentOps('log.set').map((op) => op.base)).toEqual([{ value: 3, note: '' }]);
  });

  it('(a\') the same with the phone\'s edit LATER than her save (a slow clock): the server keeps the phone\'s text, a "lost" note keeps hers', async () => {
    const today = todayIso();
    const seeded = server.seedEntry(DANA, { title: 'desk', date: today }, minutesAgo(10));
    const { engine } = await device([seeded.id]);
    const shown = await api.entries.get(seeded.id);
    server.editEntry(DANA, seeded.id, { title: 'phone' }, new Date(Date.now() + 60_000).toISOString());
    await warmUp(engine);
    await api.entries.update(seeded.id, entryInput('computer', { date: today }), shown);
    await offline.drain();
    expect(server.diary(DANA).entries.get(seeded.id)?.title).toBe('phone');
    const notes = offline.notes.list();
    expect(notes.map((n) => n.reason)).toEqual(['lost']);
    expect(notes[0].mine).toMatchObject({ title: 'computer' });
  });

  it('(a\'\') an entry delete after the phone\'s edit that the warm-up took in: "deleteWon", the note keeps the phone\'s text', async () => {
    const today = todayIso();
    const seeded = server.seedEntry(DANA, { title: 'desk', date: today }, minutesAgo(10));
    const { engine } = await device([seeded.id]);
    const shown = await api.entries.get(seeded.id);
    server.editEntry(DANA, seeded.id, { title: 'phone' }, minutesAgo(1));
    await warmUp(engine);
    await api.entries.remove(seeded.id, shown);
    await offline.drain();
    expect(server.diary(DANA).entries.has(seeded.id)).toBe(false);
    const notes = offline.notes.list();
    expect(notes.map((n) => n.reason)).toEqual(['deleteWon']);
    expect(notes[0].other).toMatchObject({ title: 'phone' });
    expect(sentOps('entry.delete').map((op) => op.base)).toEqual([shown.updatedAt]);
  });

  it('(b) a calendar event across the reminders\' read and a warm-up: the edit gives "won", the delete "deleteWon"', async () => {
    const today = todayIso();
    const one = server.seedCalEvent(DANA, { name: 'Dentist', date: today }, minutesAgo(10));
    const two = server.seedCalEvent(DANA, { name: 'Yoga', date: today, startTime: '18:00' }, minutesAgo(10));
    const { engine } = await device();
    const shownList = await api.calendar.events(today, today);
    const shownOne = shownList.find((ev) => ev.id === one.id) as CalendarEvent;
    const shownTwo = shownList.find((ev) => ev.id === two.id) as CalendarEvent;
    server.editCalEvent(DANA, one.id, { name: 'Dentist (phone)' }, minutesAgo(1));
    server.editCalEvent(DANA, two.id, { name: 'Yoga (phone)' }, minutesAgo(1));
    const window = calEventsReminderWindow(today);
    await api.calendar.events(window.from, window.to);
    await warmUp(engine);
    expect(engine.seenCalEvent(one.id)?.event.name).toBe('Dentist (phone)');
    await api.calendar.updateEvent(one.id, { date: today, name: 'Dentist (computer)', description: '', startTime: '09:00', endTime: null, reminder: 'none' }, shownOne);
    await api.calendar.removeEvent(two.id, shownTwo);
    await offline.drain();
    expect(server.diary(DANA).calEvents.get(one.id)?.name).toBe('Dentist (computer)');
    expect(server.diary(DANA).calEvents.has(two.id)).toBe(false);
    const notes = offline.notes.list();
    expect(notes.map((n) => n.reason)).toEqual(['won', 'deleteWon']);
    expect(JSON.stringify(notes[0])).toContain('Dentist (phone)');
    expect(JSON.stringify(notes[1])).toContain('Yoga (phone)');
  });

  it('(c) the habit form across a re-read of the page: the base is the habit the form showed, "otherWon", never silent', async () => {
    const today = todayIso();
    const water = server.seedHabit(DANA, { name: 'Water', target: 8 });
    await device();
    const [p] = await api.habits.progress(today);
    server.editHabit(DANA, water.id, { name: 'Water (phone)' }, minutesAgo(1));
    const [again] = await api.habits.progress(today); // the page re-reads under the open form
    expect(again.habit.name).toBe('Water (phone)');
    await api.habits.update(water.id, { name: 'Water', description: '', target: 10, unit: 'glasses', frequency: 'daily', reminderTime: null, reminderEnabled: false }, p.habit);
    await offline.drain();
    expect(reasons()).toEqual(['otherWon']);
    expect(sentOps('habit.update').map((op) => (op.base as { name: string }).name)).toEqual(['Water']);
  });

  it('(settings) another device changed the theme and the warm-up took it in: one "otherWon" line for the theme', async () => {
    const { engine } = await device();
    const shown = await api.settings.get();
    expect(shown.theme).toBe('system');
    server.setSetting(DANA, 'theme', 'dark', minutesAgo(1));
    await warmUp(engine);
    expect(engine.seenSettings()?.settings.theme).toBe('dark');
    await api.settings.update({ theme: 'light' }, shown);
    await offline.drain();
    const notes = offline.notes.list();
    expect(notes.map((n) => [n.reason, n.label.settingKeys])).toEqual([['otherWon', ['theme']]]);
    expect(server.diary(DANA).settings.theme).toBe('light');
  });

  it('(e) offline, a form opened on a record with this device\'s waiting change: one coalesced row, no note', async () => {
    const today = todayIso();
    const seeded = server.seedEntry(DANA, { title: 'desk', date: today }, minutesAgo(10));
    const { engine } = await device([seeded.id]);
    server.mode = 'down';
    await engine.connectivity.probeNow('test', true);
    await api.entries.update(seeded.id, entryInput('first', { date: today }));
    const shown = await api.entries.get(seeded.id); // offline: the cached entry with the waiting change laid over it
    expect(isPendingRecord(shown)).toBe(true);
    await api.entries.update(seeded.id, entryInput('second', { date: today }), shown);
    const rows = await engine.outbox.load();
    expect(rows).toHaveLength(1);
    expect(rows[0].q.op).toMatchObject({ base: seeded.updatedAt });
    server.mode = 'online';
    await offline.tryNow();
    await offline.drain();
    expect(server.diary(DANA).entries.get(seeded.id)?.title).toBe('second');
    expect(reasons()).toEqual([]);
  });

  it('(e\') online, X sealed and unanswered while a raw warm-up drops its opId from seen: the next save chains to X (rule 2), no note', async () => {
    const today = todayIso();
    const seeded = server.seedEntry(DANA, { title: 'desk', date: today }, minutesAgo(10));
    const { engine } = await device([seeded.id]);
    // The first upload is held before it reaches the server; everything else goes through.
    const inner = server.transport();
    let release!: () => void;
    const gate = new Promise<void>((r) => (release = r));
    let held = false;
    setApiTransport(async (url, init) => {
      if (!held && init.method === 'POST' && url.startsWith('/api/sync/op')) {
        held = true;
        await gate;
      }
      return inner(url, init);
    });
    const x = api.entries.update(seeded.id, entryInput('X', { date: today }));
    await waitFor(() => held);
    const shown = await api.entries.get(seeded.id);
    expect(isPendingRecord(shown)).toBe(true);
    await warmUp(engine);
    expect(engine.seenEntry(seeded.id)).toMatchObject({ kind: 'entry', opId: undefined });
    const b = api.entries.update(seeded.id, entryInput('B', { date: today }), shown);
    await waitForAsync(async () => (await engine.outbox.load()).length === 2);
    release();
    await Promise.all([x, b]);
    await offline.drain();
    expect(server.diary(DANA).entries.get(seeded.id)?.title).toBe('B');
    expect(reasons()).toEqual([]);
  });

  it('(tap) two quick taps on the same row: tap 2 passes the SAME object as tap 1 and chains to it even after a raw warm-up (rule 1), no note', async () => {
    const today = todayIso();
    const habit = server.seedHabit(DANA, { name: 'Water', target: 8 });
    server.seedLog(DANA, habit.id, today, 3);
    const { engine } = await device();
    const [item] = await api.habits.progress(today);
    await api.habits.log({ habitId: habit.id, date: today, value: 4 }, item.today);
    await warmUp(engine);
    expect(engine.seenLog(habit.id, today)).toMatchObject({ opId: undefined, log: { value: 4 } });
    await api.habits.log({ habitId: habit.id, date: today, value: 5 }, item.today);
    await offline.drain();
    expect(reasons()).toEqual([]);
    expect(server.diary(DANA).logs.get(`${habit.id}:${today}`)?.value).toBe(5);
  });

  it('(l) the ordinary case: read, edit, save - applied, no note, the base is the shown version', async () => {
    const seeded = server.seedEntry(DANA, { title: 'desk' }, minutesAgo(10));
    await device();
    const shown = await api.entries.get(seeded.id);
    await api.entries.update(seeded.id, entryInput('mine'), shown);
    await offline.drain();
    expect(server.diary(DANA).entries.get(seeded.id)?.title).toBe('mine');
    expect(reasons()).toEqual([]);
    expect(sentOps('entry.update').map((op) => op.base)).toEqual([shown.updatedAt]);
  });

  it('(g) everything offline, uploaded later, the other device edited in between: a note', async () => {
    const seeded = server.seedEntry(DANA, { title: 'desk' }, minutesAgo(10));
    const { engine } = await device();
    const shown = await api.entries.get(seeded.id);
    server.mode = 'down';
    await engine.connectivity.probeNow('test', true);
    await api.entries.update(seeded.id, entryInput('computer'), shown);
    server.editEntry(DANA, seeded.id, { title: 'phone' }, minutesAgo(1));
    server.mode = 'online';
    await offline.tryNow();
    await offline.drain();
    expect(['won', 'lost']).toContain(reasons()[0]);
    expect(reasons()).toHaveLength(1);
  });

  it('(j) the record was deleted on another device: an update gives "gone", a delete gives no note', async () => {
    const a = server.seedEntry(DANA, { title: 'a' }, minutesAgo(10));
    const b = server.seedEntry(DANA, { title: 'b' }, minutesAgo(10));
    await device();
    const shownA = await api.entries.get(a.id);
    const shownB = await api.entries.get(b.id);
    server.deleteEntry(DANA, a.id);
    server.deleteEntry(DANA, b.id);
    await api.entries.update(a.id, entryInput('a2'), shownA);
    await api.entries.remove(b.id, shownB);
    await offline.drain();
    expect(reasons()).toEqual(['gone']);
  });

  it('(k) a restore on the server before the device learns it: "stale"; after it learned the epoch, the shown pre-restore version meets a note', async () => {
    const a = server.seedEntry(DANA, { title: 'a' }, minutesAgo(10));
    const { engine } = await device();
    const shownA = await api.entries.get(a.id);
    server.restore(DANA, { entries: [{ ...a, title: 'a (backup)', updatedAt: minutesAgo(20) }] });
    await api.entries.update(a.id, entryInput('a2'), shownA);
    await offline.drain();
    expect(reasons()).toEqual(['stale']);
    // The device knows the restore now; its form still shows the version from before it.
    await engine.setEpoch(server.epochOf(DANA));
    await api.entries.update(a.id, entryInput('a3'), shownA);
    await offline.drain();
    expect(reasons()).toEqual(['stale', 'won']);
    expect(server.diary(DANA).entries.get(a.id)?.title).toBe('a3');
  });

  it('(guard) a shown entry of ANOTHER record gives no base: a note, never a silent "applied"', async () => {
    const a = server.seedEntry(DANA, { title: 'a' }, minutesAgo(10));
    const b = server.seedEntry(DANA, { title: 'b' }, minutesAgo(10));
    await device();
    await api.entries.get(a.id);
    const shownB = await api.entries.get(b.id);
    await api.entries.update(a.id, entryInput('a2'), shownB);
    await offline.drain();
    expect(sentOps('entry.update').map((op) => 'base' in op)).toEqual([false]);
    expect(reasons()).toEqual(['won']);
  });

  it('the record keys match across an id change: a copy shown under the local id, saved under the server id, chains to the create (no note)', async () => {
    const { engine } = await device();
    server.mode = 'down';
    await engine.connectivity.probeNow('test', true);
    const made = await api.entries.create(entryInput('made offline'));
    expect(made.id).toBe(-1);
    const shownLocal = await api.entries.get(-1);
    expect(isPendingRecord(shownLocal)).toBe(true);
    server.mode = 'online';
    await offline.tryNow();
    await offline.drain();
    const serverId = offline.serverIdOf(-1) as number;
    expect(serverId).toBeGreaterThan(0);
    expect(engine.idmap.recordKey('entry', serverId)).toBe(engine.idmap.recordKey('entry', -1));
    await api.entries.update(serverId, entryInput('made offline, edited'), shownLocal);
    await offline.drain();
    expect(server.diary(DANA).entries.get(serverId)?.title).toBe('made offline, edited');
    expect(reasons()).toEqual([]);
  });

  it('a garbled argument never makes a save fail: a number or a string gives no base, a save still goes', async () => {
    const a = server.seedEntry(DANA, { title: 'a' }, minutesAgo(10));
    await device();
    await api.entries.get(a.id);
    await (api.entries.update as (id: number, input: EntryInput, shown?: unknown) => Promise<unknown>)(a.id, entryInput('a2'), 42);
    await (api.entries.update as (id: number, input: EntryInput, shown?: unknown) => Promise<unknown>)(a.id, entryInput('a3'), 'garbled');
    await offline.drain();
    expect(server.diary(DANA).entries.get(a.id)?.title).toBe('a3');
  });

  it('(rule 1, the seen half) one device, two reads A and B, a save with B answered, then a delete passing the OLDER read A with nothing read since: chains to her save, no note', async () => {
    const today = todayIso();
    const seeded = server.seedEntry(DANA, { title: 'desk', date: today }, minutesAgo(10));
    const { engine } = await device([seeded.id]);
    const shownA = await api.entries.get(seeded.id);
    const shownB = await api.entries.get(seeded.id);
    expect(shownA).not.toBe(shownB);
    await api.entries.update(seeded.id, entryInput('mine', { date: today }), shownB);
    expect(offline.pending()).toEqual([]);
    const key = engine.idmap.recordKey('entry', seeded.id) as string;
    // Nothing was read since her save: the seen map still holds her own operation.
    expect(engine.seenEntry(seeded.id)).toMatchObject({ kind: 'entry', opId: engine.ownWriteOf(key)?.opId });
    await api.entries.remove(seeded.id, shownA);
    await offline.drain();
    expect(server.diary(DANA).entries.has(seeded.id)).toBe(false);
    expect(reasons()).toEqual([]);
  });

  it('(rule 1, a log shown as "no log") after a re-read that showed "no log" again, the +1 sends the base she saw (null), not her earlier tap', async () => {
    const today = todayIso();
    const habit = server.seedHabit(DANA, { name: 'Water', target: 8 });
    await device();
    const [first] = await api.habits.progress(today);
    expect(first.today).toBeNull();
    await api.habits.log({ habitId: habit.id, date: today, value: 1 }, first.today);
    expect(offline.pending()).toEqual([]);
    // Another device deletes the log; the page re-reads and shows "no log" again.
    server.diary(DANA).logs.delete(`${habit.id}:${today}`);
    const [again] = await api.habits.progress(today);
    expect(again.today).toBeNull();
    await api.habits.log({ habitId: habit.id, date: today, value: 1 }, again.today);
    await offline.drain();
    expect(sentOps('log.set').map((op) => op.base)).toEqual([null, null]);
    expect(reasons()).toEqual([]);
    expect(server.diary(DANA).logs.get(`${habit.id}:${today}`)?.value).toBe(1);
  });

  it('(rule 1, a log shown as "no log") two quick taps from "no log" with nothing read between: tap 2 chains to tap 1, no note', async () => {
    const today = todayIso();
    const habit = server.seedHabit(DANA, { name: 'Water', target: 8 });
    await device();
    const [item] = await api.habits.progress(today);
    expect(item.today).toBeNull();
    await api.habits.log({ habitId: habit.id, date: today, value: 1 }, item.today);
    await api.habits.log({ habitId: habit.id, date: today, value: 2 }, item.today);
    await offline.drain();
    expect(reasons()).toEqual([]);
    expect(server.diary(DANA).logs.get(`${habit.id}:${today}`)?.value).toBe(2);
    expect(sentOps('log.set').map((op) => op.base)).toEqual([null, { value: 1, note: '' }]);
  });
});

describe('E2 (i): without an engine the saves that take `shown` send the plain requests, byte for byte', () => {
  let transport: ReturnType<typeof vi.fn<ApiTransport>>;

  beforeEach(() => {
    __resetConnectionForTests();
    __setApiBaseForTests('');
    transport = vi.fn<ApiTransport>(async (_url, init) => (init.method === 'DELETE' ? okJson(undefined, 204) : okJson({ id: 4 })));
    setApiTransport(transport);
  });

  afterEach(() => {
    setApiTransport(null);
    __setApiBaseForTests(null);
  });

  it('every changed method called with a shown record sends the same method, URL and body as without it', async () => {
    expect(offline.isActive()).toBe(false);
    const entry = { id: 5, updatedAt: '2026-10-01T00:00:00.000Z' } as unknown as Parameters<typeof api.entries.update>[2];
    const habit = { id: 3, name: 'Water' } as unknown as Parameters<typeof api.habits.update>[2];
    const log = { habitId: 3, date: '2026-10-23', value: 1, note: '' } as unknown as Parameters<typeof api.habits.log>[1];
    const ev = { id: 4, updatedAt: '2026-10-01T00:00:00.000Z' } as unknown as Parameters<typeof api.calendar.updateEvent>[2];
    const settings = { theme: 'system' } as unknown as Parameters<typeof api.settings.update>[1];
    const habitInput: HabitInput = { name: 'Water', description: '', target: 8, unit: 'glasses', frequency: 'daily', reminderTime: null, reminderEnabled: false };
    const evIn: CalendarEventInput = { date: '2026-10-05', name: 'Plain', startTime: '09:00' };
    const run = async (withShown: boolean) => {
      transport.mockClear();
      await api.entries.update(5, entryInput('Plain'), withShown ? entry : undefined);
      await api.entries.remove(5, withShown ? entry : undefined);
      await api.habits.update(3, habitInput, withShown ? habit : undefined);
      await api.habits.log({ habitId: 3, date: '2026-10-23', value: 2 }, withShown ? log : undefined);
      await api.habits.removeLog(3, '2026-10-23', withShown ? log : undefined);
      await api.calendar.updateEvent(4, evIn, withShown ? ev : undefined);
      await api.calendar.removeEvent(4, withShown ? ev : undefined);
      await api.settings.update({ theme: 'dark' }, withShown ? settings : undefined);
      return transport.mock.calls.map(([url, init]) => ({ url, method: init.method, body: init.body, keys: Object.keys(init).sort().join(',') }));
    };
    const plain = await run(false);
    const shown = await run(true);
    expect(shown).toEqual(plain);
    expect(plain.map((c) => `${c.method} ${c.url}`)).toEqual([
      'PUT /api/entries/5',
      'DELETE /api/entries/5',
      'PUT /api/habits/3',
      'PUT /api/habits/logs',
      'DELETE /api/habits/3/logs/2026-10-23',
      'PUT /api/calendar/events/4',
      'DELETE /api/calendar/events/4',
      'PUT /api/settings',
    ]);
  });
});

describe('facade disabled: the calendar event requests are the plain ones', () => {
  let transport: ReturnType<typeof vi.fn<ApiTransport>>;

  beforeEach(() => {
    __resetConnectionForTests();
    __setApiBaseForTests('');
    transport = vi.fn<ApiTransport>(async (_url, init) => (init.method === 'DELETE' ? okJson(undefined, 204) : init.method === 'GET' ? okJson([]) : okJson({ id: 4 }, init.method === 'POST' ? 201 : 200)));
    setApiTransport(transport);
  });

  afterEach(() => {
    setApiTransport(null);
    __setApiBaseForTests(null);
  });

  it('GET / POST / PUT / DELETE /api/calendar/events go straight to the server, nothing cached or queued', async () => {
    expect(offline.isActive()).toBe(false);
    const input: CalendarEventInput = { date: '2026-10-05', name: 'Plain', startTime: '09:00' };
    expect(await api.calendar.events('2026-10-01', '2026-10-31')).toEqual([]);
    await api.calendar.createEvent(input);
    await api.calendar.updateEvent(4, input);
    await api.calendar.removeEvent(4);
    expect(transport.mock.calls.map(([url, init]) => `${init.method} ${url} ${init.body ?? ''}`)).toEqual([
      'GET /api/calendar/events?from=2026-10-01&to=2026-10-31 ',
      `POST /api/calendar/events ${JSON.stringify(input)}`,
      `PUT /api/calendar/events/4 ${JSON.stringify(input)}`,
      'DELETE /api/calendar/events/4 ',
    ]);
  });
});
