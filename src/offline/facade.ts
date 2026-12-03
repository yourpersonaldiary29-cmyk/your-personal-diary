/**
 * The facade (sections 4.3 and 4.6): `offlineAware(name, group)` wraps an api group of
 * src/api/index.ts without changing a signature. With no armed engine every call goes straight to
 * today's function - page tests, local builds and old servers see identical requests.
 *
 * Writes in scope (entries create / update / remove; habits create / update / archive / log /
 * removeLog; settings update; calendar createEvent / updateEvent / removeEvent): build the
 * operation (its `base` is the version the page showed, passed as the optional last argument -
 * `baseFromShown`), store it in the outbox in one strict transaction, kick the replayer, then resolve
 * (a) with the server record when the answer arrives within 2 s, (b) by rejecting with the server's
 * 400 inside that window, or (c) with an optimistic record (negative id for a create).
 *
 * Reads in the allow-list: while the data layer is online, fetch with a 10 s timeout, write the answer
 * through to the cache and apply the still-pending operations; on a lost connection (or from the
 * first failure on) serve the cached view with the overlay; a view that was never cached is
 * synthesised from cached records when possible (`isPartialView`), else `NotCachedError`. A calendar
 * month of any system (Gregorian `/api/calendar/month`, Hebrew / Hijri `/api/calendar/range`) always
 * can be: `knownCalendarDays` (OFFLINE-CALENDARS).
 */
import type { AppSettings, CalendarDay, CalendarEvent, CalendarEventInput, CalendarMonth, DaySummary, Entry, EntryFilter, EntryInput, EntryPage, Habit, HabitInput, HabitLog, HabitLogInput, HabitWithProgress, HomeSummary, TagCount } from '@shared/types';
import type { SyncOp, SyncOpResult } from '@shared/sync';
import { ApiClientError, isApiClientError, isConnectionError, request, withQuery, type Query } from '@/api/client';
import { DEFAULT_APP_SETTINGS } from '@/constants/settings';
import { tr } from '@/i18n/runtime';
import { readStoredSystem } from '@/utils/calendar-extras';
import { CALENDAR_MAX_YEAR, CALENDAR_MIN_YEAR, resolveView } from '@/utils/calendar-years';
import { todayIso } from '@/utils/dates';
import { parseUrl, type CachedValue } from './cache';
import { randomUuid } from './crypto';
import { NotCachedError, markPartial, type BuiltWrite, type OfflineEngine, type ViewKind } from './engine';
import { JOURNAL_KEEP_MS } from './journal';
import { calEventOfOp, isPendingRecord, markPending, pendingOpIdOf, optimisticCalEvent, optimisticEntry, optimisticHabit, optimisticLog, optimisticNewHabit, optimisticSettings } from './optimistic';
import { overlayDays, overlayMonth } from './overlay/calendar';
import { compareCalEvents, isHeldCreate, listedClientId, overlayCalEvents } from './overlay/calendar-events';
import { overlayDay } from './overlay/days';
import { addDaysIso, compareDateTimeId, entryToSummary, NO_EFFECTS, type CalEventEffect, type Effects } from './overlay/effects';
import { overlayEntry, overlayEntryPage, synthesiseEntryPage } from './overlay/entries';
import { overlayHabits, overlayProgress } from './overlay/habits';
import { overlayHome } from './overlay/home';
import { overlayCounts } from './overlay/meta';
import { overlaySettings } from './overlay/settings';
import type { QueuedOp } from './types';

export const ONLINE_CONFIRM_MS = 2000;
export const GET_TIMEOUT_MS = 10_000;

export type GroupName = 'entries' | 'habits' | 'settings' | 'calendar' | 'insights';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyFn = (...args: any[]) => any;

let currentEngine: (() => OfflineEngine | null) | null = null;

/** ./index.ts installs the accessor of the armed engine; null means "pass every call through". */
export function setEngineAccessor(accessor: (() => OfflineEngine | null) | null): void {
  currentEngine = accessor;
}

function engine(): OfflineEngine | null {
  const e = currentEngine?.() ?? null;
  return e && !e.isStopped ? e : null;
}

/** Wraps the in-scope methods of a group; everything else is returned as it is. */
export function offlineAware<G extends object>(name: GroupName, group: G): G {
  const spec = SPECS[name];
  const out: Record<string, unknown> = { ...(group as Record<string, unknown>) };
  for (const [method, fn] of Object.entries(group as Record<string, unknown>)) {
    const handler = spec?.[method];
    if (typeof fn === 'function' && handler) out[method] = (...args: unknown[]) => handler(fn as AnyFn, ...args);
  }
  return out as G;
}

type Handler = (original: AnyFn, ...args: unknown[]) => Promise<unknown>;

// ---------------------------------------------------------------------------
// Reads
// ---------------------------------------------------------------------------

interface ReadSpec<T> {
  path: string;
  query?: Query;
  view: ViewKind;
  /** The date a progress view is for (the seen map of logs). */
  date?: string;
  overlay: (e: OfflineEngine, value: T, fx: Effects) => Promise<T> | T;
  /**
   * A view answered from ANOTHER cached answer that holds all of it, when the exact one misses (null: none).
   * It is not partial: it holds everything the server would answer (calendar events, `containingCalEvents`).
   */
  contained?: (e: OfflineEngine) => Promise<T | null>;
  /** A view synthesised from cached records when the cache misses (null: not possible). */
  synthesise?: (e: OfflineEngine, fx: Effects) => Promise<T | null>;
  deleteOn404?: boolean;
  /**
   * Learns from a server answer BEFORE the changes are laid over it, so the first view is already right
   * (calendar events: the server ids of this device's own creates, `OfflineEngine.learnCalEventIds`).
   * `at`: when the answer was asked for (fresh) or cached. A fresh answer asked for before a restore on the
   * server that this device handled meanwhile is neither learned from nor cached.
   */
  learn?: (e: OfflineEngine, value: T, at: number) => Promise<unknown>;
  /** The same for every cached answer `contained` / `synthesise` may put together (called before them). */
  learnCached?: (e: OfflineEngine) => Promise<unknown>;
}

async function cachedRead<T>(spec: ReadSpec<T>, original: () => Promise<T>): Promise<T> {
  const e = engine();
  if (!e) return original();
  const url = withQuery(spec.path, spec.query);
  if (!e.connectivity.dataOffline) {
    try {
      const askedAt = e.now();
      const fresh = await request<T>(spec.path, { query: spec.query, timeoutMs: GET_TIMEOUT_MS });
      const arrivedAt = e.now();
      const beforeRestore = !!spec.learn && e.idmap.restoredSince(askedAt);
      if (!beforeRestore) await e.cache.put(url, fresh, todayIso()).catch(() => undefined);
      if (spec.learn && !beforeRestore) await spec.learn(e, fresh, askedAt);
      e.rememberView(spec.view, fresh, { date: spec.date });
      const fx = await e.effects(arrivedAt);
      const shown = await spec.overlay(e, fresh, fx);
      if (shown !== fresh) e.rememberView(spec.view, shown, { date: spec.date });
      return shown;
    } catch (err) {
      if (spec.deleteOn404 && isApiClientError(err) && err.status === 404) {
        await e.cache.delete(url).catch(() => undefined);
        throw err;
      }
      if (!isConnectionError(err)) throw err;
      e.connectivity.noteFailure();
    }
  }
  const hit = await e.cache.get<T>(url);
  if (hit) {
    if (spec.learn) await spec.learn(e, hit.value, hit.cachedAt);
    const fx = await e.effects(hit.cachedAt);
    const shown = await spec.overlay(e, hit.value, fx);
    e.rememberView(spec.view, shown, { date: spec.date });
    return shown;
  }
  if (spec.learnCached && (spec.contained || spec.synthesise)) await spec.learnCached(e);
  if (spec.contained) {
    const held = await spec.contained(e);
    if (held) {
      e.rememberView(spec.view, held, { date: spec.date });
      return held;
    }
  }
  if (spec.synthesise) {
    const fx = await e.effects(0);
    const synthesised = await spec.synthesise(e, fx);
    if (synthesised) {
      e.rememberView(spec.view, synthesised, { date: spec.date });
      return markPartial(synthesised as object) as T;
    }
  }
  throw new NotCachedError();
}

function notFound(): ApiClientError {
  return new ApiClientError(404, { code: 'NOT_FOUND', message: tr('shell.sync.notCachedYet') });
}

/** Every cached full entry (recent ones and the LRU of older ones), newest first. */
async function cachedEntries(e: OfflineEngine): Promise<Entry[]> {
  const a = await e.cache.allOf<Entry>('entry30');
  const b = await e.cache.allOf<Entry>('entry');
  const days = await e.cache.allOf<DaySummary>('day');
  const byId = new Map<number, Entry>();
  for (const d of days) for (const en of d.value.entries) byId.set(en.id, en);
  for (const c of [...a, ...b]) byId.set(c.value.id, c.value);
  return [...byId.values()];
}

/**
 * The overlay context of a calendar view: the habits known and the cached day views of the dates the
 * effects touch. With `only` (a view put together from several cached answers), just the dates inside
 * [only.from, only.to] - the overlay reads no other - each read once for all the answers (`only.dayViews`).
 */
async function calendarContext(e: OfflineEngine, fx: Effects, only?: { from: string; to: string; dayViews: Map<string, Entry[] | null> }) {
  const ctx = await e.context(fx);
  const cacheByDate = new Map<string, Entry[] | null>();
  // The overlay is synchronous: preload the cached day views of the dates the effects touch.
  const dates = new Set<string>();
  for (const ef of fx.entries) {
    if (ef.prev) dates.add(ef.prev.date);
    if (ef.type === 'upsert') dates.add(ef.entry.date);
  }
  for (const date of dates) {
    if (!only) cacheByDate.set(date, await e.cachedDayEntries(date));
    else if (date >= only.from && date <= only.to) {
      if (!only.dayViews.has(date)) only.dayViews.set(date, await e.cachedDayEntries(date));
      cacheByDate.set(date, only.dayViews.get(date) ?? null);
    }
  }
  return { ...ctx, dayEntries: (date: string) => cacheByDate.get(date) ?? null };
}

const readEntry = (original: AnyFn, id: number) => {
  const e = engine();
  if (!e) return original(id);
  const run = async (): Promise<Entry> => {
    const serverId = e.idmap.serverIdOf(id);
    if (serverId === null) {
      // A record created on this device and not uploaded yet: only the outbox can answer.
      const fx = await e.effects(0);
      const o = overlayEntry(id, fx);
      if (o.kind === 'entry') {
        e.rememberEntry(o.entry);
        return o.entry;
      }
      throw notFound();
    }
    const spec: ReadSpec<Entry> = {
      path: `/api/entries/${serverId}`,
      view: 'entry',
      deleteOn404: true,
      overlay: (_e, value, fx) => {
        const o = overlayEntry(serverId, fx);
        if (o.kind === 'notFound') throw notFound();
        return o.kind === 'entry' ? o.entry : value;
      },
      synthesise: async (_e, fx) => {
        const o = overlayEntry(serverId, fx);
        if (o.kind === 'entry') return o.entry;
        if (o.kind === 'notFound') throw notFound();
        const cached = (await cachedEntries(e)).find((en) => en.id === serverId);
        return cached ?? null;
      },
    };
    const entry = await cachedRead(spec, () => original(serverId));
    return entry.id === serverId && id < 0 ? entry : entry;
  };
  return run();
};

const readEntries = (original: AnyFn, filter: EntryFilter = {}) =>
  cachedRead<EntryPage>(
    {
      path: '/api/entries',
      query: { ...filter },
      view: 'entries',
      overlay: (_e, page, fx) => overlayEntryPage(page, filter, fx),
      synthesise: async (e, fx) => synthesiseEntryPage(await cachedEntries(e), filter, fx),
    },
    () => original(filter),
  );

const readDay = (original: AnyFn, date: string) =>
  cachedRead<DaySummary>(
    {
      path: `/api/entries/day/${date}`,
      view: 'day',
      overlay: async (e, day, fx) => overlayDay(day, date, fx, await e.context(fx)),
      synthesise: async (e, fx) => {
        const entries = (await cachedEntries(e)).filter((en) => en.date === date);
        const progress = date === todayIso() ? await e.cache.get<HabitWithProgress[]>(withQuery('/api/habits/progress', { date })) : null;
        const habitLogs = (progress?.value ?? [])
          .filter((p) => p.today)
          .map((p) => ({ log: p.today as HabitLog, habitName: p.habit.name, unit: p.habit.unit, target: p.habit.target, frequency: p.habit.frequency }));
        const base: DaySummary = { date, entries, habitLogs, moodAvg: null, energyAvg: null, stressAvg: null, sleepHours: null };
        return overlayDay(base, date, fx, await e.context(fx));
      },
    },
    () => original(date),
  );

const readCounts = (field: 'tags' | 'people' | 'location', path: string) => (original: AnyFn) =>
  cachedRead<TagCount[]>({ path, view: 'counts', overlay: (_e, list, fx) => overlayCounts(list, field, fx), synthesise: async (_e, fx) => overlayCounts([], field, fx) }, () => original());

const readHabits = (original: AnyFn, includeArchived = false) =>
  cachedRead<Habit[]>(
    {
      path: '/api/habits',
      query: { includeArchived },
      view: 'habits',
      overlay: (_e, list, fx) => overlayHabits(list, includeArchived, fx),
      synthesise: async (e, fx) => {
        const lists = await e.cache.allOf<Habit[]>('habits');
        if (!lists.length) return overlayHabits([], includeArchived, fx);
        const merged = new Map<number, Habit>();
        for (const l of lists) for (const h of l.value) merged.set(h.id, h);
        return overlayHabits([...merged.values()], includeArchived, fx);
      },
    },
    () => original(includeArchived),
  );

const readProgress = (original: AnyFn, date: string) =>
  cachedRead<HabitWithProgress[]>(
    {
      path: '/api/habits/progress',
      query: { date },
      view: 'progress',
      date,
      overlay: (e, list, fx) => overlayProgress(list, date, fx, { firstDayOfWeek: e.firstDayOfWeek() }),
      synthesise: async (e, fx) => {
        const lists = await e.cache.allOf<Habit[]>('habits');
        if (!lists.length) return null;
        const merged = new Map<number, Habit>();
        for (const l of lists) for (const h of l.value) if (!h.isArchived) merged.set(h.id, h);
        const base: HabitWithProgress[] = [...merged.values()].map((habit) => ({ habit, today: null, currentStreak: 0, bestStreak: 0, weekTotal: 0, completedLast30: 0, completionRate30: 0, targetMet: false }));
        return overlayProgress(base, date, fx, { firstDayOfWeek: e.firstDayOfWeek() });
      },
    },
    () => original(date),
  );

const readTemplates = (original: AnyFn) => cachedRead<unknown[]>({ path: '/api/habits/templates', view: 'templates', overlay: (_e, v) => v }, () => original());

const readStatus = (original: AnyFn, from: string, to: string) =>
  cachedRead<unknown[]>({ path: '/api/habits/status', query: { from, to }, view: 'status', overlay: (_e, v) => v }, () => original(from, to));

const readMonth = (original: AnyFn, year: number, month: number) =>
  cachedRead<CalendarMonth>(
    {
      path: '/api/calendar/month',
      query: { year, month },
      view: 'month',
      overlay: async (e, m, fx) => overlayMonth(m, fx, await calendarContext(e, fx)),
      // Every day of the month, as the month answer reports them: the days known (`knownCalendarDays`, the
      // changes applied), the rest empty - with the habit total of `knownCalendarDays` on past days, 0 on future ones.
      // A month the server refuses (server/src/stats/calendar.ts: years 1970-2200, months 1-12) is never put together.
      synthesise: async (e, fx) => {
        if (!Number.isInteger(year) || year < CALENDAR_MIN_YEAR || year > CALENDAR_MAX_YEAR || !Number.isInteger(month) || month < 1 || month > 12) return null;
        const mm = String(month).padStart(2, '0');
        const first = `${year}-${mm}-01`;
        const last = `${year}-${mm}-${String(new Date(Date.UTC(year, month, 0)).getUTCDate()).padStart(2, '0')}`;
        const known = await knownCalendarDays(e, first, last, fx);
        if (!known) return null;
        const byDate = new Map(known.days.map((d) => [d.date, d] as const));
        const today = todayIso();
        const days: CalendarDay[] = [];
        for (let date = first; date <= last; date = addDaysIso(date, 1)) days.push(byDate.get(date) ?? emptyDay(date, date <= today ? known.habitsTotal : 0));
        return { year, month, days };
      },
    },
    () => original(year, month),
  );

const readRange = (original: AnyFn, from: string, to: string) =>
  cachedRead<CalendarDay[]>(
    {
      path: '/api/calendar/range',
      query: { from, to },
      view: 'range',
      overlay: async (e, days, fx) => overlayRange(days, from, to, fx, await calendarContext(e, fx)),
      // A Hebrew or Hijri month (or any range) never cached: put together from what the device knows, the changes applied.
      synthesise: async (e, fx) => (await knownCalendarDays(e, from, to, fx))?.days ?? null,
    },
    () => original(from, to),
  );

function overlayRange(days: CalendarDay[], from: string, to: string, fx: Effects, ctx: Awaited<ReturnType<typeof calendarContext>>): CalendarDay[] {
  return overlayDays(days, from, to, fx, ctx).filter((d) => d.entryCount > 0 || d.habitsCompleted > 0 || days.some((o) => o.date === d.date));
}

// ---------------------------------------------------------------------------
// Calendar months the cache never held (section 4.6 "Missing views"; OFFLINE-CALENDARS)
// ---------------------------------------------------------------------------

/** The longest range the server answers (server/src/stats/calendar.ts MAX_RANGE_DAYS): a longer one is never put together. */
const CALENDAR_MAX_DAYS = 400;

/** A civil day `YYYY-MM-DD` that exists, as the server checks it (server/src/util/dates.ts `isIsoDate`): it refuses any other. */
function isIsoDay(s: string): boolean {
  const m = typeof s === 'string' ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(s) : null;
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return false;
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d;
}

/** A cached calendar answer: when it arrived, the civil days it covers and the days it reports. */
interface CalendarSource {
  cachedAt: number;
  /** A month answer reports every day it covers; a range answer only the days that had data. */
  kind: 'month' | 'range';
  from: string;
  to: string;
  days: readonly CalendarDay[];
}

function emptyDay(date: string, habitsTotal: number): CalendarDay {
  return { date, mood: null, energy: null, stress: null, sleepHours: null, hasEntry: false, entryCount: 0, habitsCompleted: 0, habitsTotal, titles: [] };
}

/**
 * The cached month and range answers (of any calendar system) that cover a day of [from, to], the most
 * recent first - only those cached within the journal's 7 days (`JOURNAL_KEEP_MS`, the rule of
 * `knownEntries`). The overlay of an older answer may lack changes this device made after it (the journal
 * forgets them after 7 days): its days could hide an entry created since or bring back one deleted since,
 * so they come from the entries the device holds instead.
 */
async function calendarSources(e: OfflineEngine, from: string, to: string): Promise<CalendarSource[]> {
  const since = e.now() - JOURNAL_KEEP_MS;
  const out: CalendarSource[] = [];
  for (const c of await e.cache.allOf<CalendarMonth>('calMonth')) {
    const days = Array.isArray(c.value?.days) ? c.value.days : [];
    if (c.cachedAt >= since && days.length) out.push({ cachedAt: c.cachedAt, kind: 'month', from: days[0].date, to: days[days.length - 1].date, days });
  }
  for (const c of await e.cache.allOf<CalendarDay[]>('calRange')) {
    if (c.cachedAt < since) continue;
    const { params } = parseUrl(c.url);
    const f = params.get('from') ?? '';
    const t = params.get('to') ?? '';
    if (isIsoDay(f) && isIsoDay(t) && f <= t && Array.isArray(c.value)) out.push({ cachedAt: c.cachedAt, kind: 'range', from: f, to: t, days: c.value });
  }
  // Of two answers that arrived at the same moment, the month answer (it reports every day it covers).
  return out.filter((s) => s.from <= to && s.to >= from).sort((a, b) => b.cachedAt - a.cachedAt || (a.kind === b.kind ? 0 : a.kind === 'month' ? -1 : 1));
}

/**
 * What this device knows of the civil days [from, to] of a calendar view the cache never held, with the
 * changes made since on top. Every calendar system asks for its months by civil days, so a Hebrew or Hijri
 * month is put together exactly like a Gregorian one:
 *  - a day covered by a cached calendar answer of the last 7 days (`calendarSources`: a month or a range, of
 *    any system) comes from the most recently cached of them, with the overlay of THAT answer: the journal
 *    entries acknowledged after it was cached, then every pending operation - a change the answer already
 *    holds is never counted twice;
 *  - a day no such answer covers comes from the cached entries of that date (`entryDays`).
 * `days` keeps the range answer's semantics: only the days with data, ascending (a day a cached range
 * answer listed stays even when the changes emptied it, as `overlayRange` keeps it). A day an answer
 * reported keeps its habit total; every other day gets `habitsTotal` when it is past, 0 when it is future.
 * `habitsTotal` is the habit total of the reported past days - the rule of `mergeViewDays` on the calendar
 * page - or, when no answer reports a past day of the window, what the server reports on every past day:
 * the habits not archived, as this device knows them (`activeHabitCount`). Null for a window the server
 * refuses (days that do not exist, `from` after `to`, longer than 400 days).
 */
async function knownCalendarDays(e: OfflineEngine, from: string, to: string, fx: Effects): Promise<{ days: CalendarDay[]; habitsTotal: number } | null> {
  if (!isIsoDay(from) || !isIsoDay(to) || from > to) return null;
  const dates: string[] = [];
  for (let date = from; date <= to; date = addDaysIso(date, 1)) {
    if (dates.length === CALENDAR_MAX_DAYS) return null;
    dates.push(date);
  }
  const today = todayIso();
  const sources = await calendarSources(e, from, to);
  const owner = new Map<string, CalendarSource>();
  for (const date of dates) {
    const s = sources.find((c) => c.from <= date && c.to >= date);
    if (s) owner.set(date, s);
  }
  const known = new Map<string, CalendarDay>();
  /** The days a cached answer listed itself (they keep their habit total) and the highest total of its past ones. */
  const reported = new Set<string>();
  let reportedTotal: number | null = null;
  const dayViews = new Map<string, Entry[] | null>();
  for (const s of new Set(owner.values())) {
    // The answer's own part of the window: a change on any other day never reaches a day it owns.
    const lo = s.from > from ? s.from : from;
    const hi = s.to < to ? s.to : to;
    const sfx = await e.effects(s.cachedAt);
    const listed = new Set(s.days.map((d) => d.date));
    for (const d of overlayDays(s.days, lo, hi, sfx, await calendarContext(e, sfx, { from: lo, to: hi, dayViews }))) {
      if (owner.get(d.date) !== s) continue;
      if (listed.has(d.date)) {
        reported.add(d.date);
        if (d.date <= today) reportedTotal = Math.max(reportedTotal ?? 0, d.habitsTotal);
      }
      if (d.entryCount > 0 || d.habitsCompleted > 0 || (s.kind === 'range' && listed.has(d.date))) known.set(d.date, d);
    }
  }
  const uncovered = new Set(dates.filter((date) => !owner.has(date)));
  if (uncovered.size) for (const d of await entryDays(e, uncovered, from, to, fx)) known.set(d.date, d);
  const habitsTotal = reportedTotal ?? (from <= today ? await activeHabitCount(e) : 0);
  const days = [...known.values()].map((d) => (reported.has(d.date) ? d : { ...d, habitsTotal: d.date <= today ? habitsTotal : 0 }));
  return { days: days.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0)), habitsTotal };
}

/**
 * The habit total the server reports on a past day (server/src/stats/calendar.ts `activeHabitCount`): the
 * habits not archived, as this device knows them - the most recently cached habit list with the changes
 * acknowledged and pending since (no list cached: the habits created on this device).
 */
async function activeHabitCount(e: OfflineEngine): Promise<number> {
  let newest: CachedValue<Habit[]> | null = null;
  for (const c of await e.cache.allOf<Habit[]>('habits')) if (Array.isArray(c.value) && (!newest || c.cachedAt > newest.cachedAt)) newest = c;
  return overlayHabits(newest?.value ?? [], false, await e.effects(newest?.cachedAt ?? 0)).length;
}

/** What the calendar counts of an entry: a full entry, or the summary of a cached entry list (no `updatedAt`). */
type KnownEntry = Pick<Entry, 'id' | 'date' | 'time' | 'title'> & { updatedAt?: string };

/**
 * Every entry this device holds a record of, by id, each from its most recently cached record (`at`: when
 * that record was cached): the single entries (this device's acknowledged writes keep them current), and
 * the entries of the day views and the summaries of the entry lists (the warm-up's last 30 days, the
 * diary's lists) cached within the journal's 7 days. An older day view or list is left out: it may still
 * hold an entry this device deleted after the journal forgot the deletion, while anything cached since was
 * read after every deletion the journal lost.
 */
async function knownEntries(e: OfflineEngine): Promise<Map<number, { at: number; entry: KnownEntry }>> {
  const newest = new Map<number, { at: number; entry: KnownEntry }>();
  const keep = (entry: KnownEntry | undefined, at: number) => {
    if (!entry || typeof entry.id !== 'number' || typeof entry.date !== 'string') return;
    const cur = newest.get(entry.id);
    if (!cur || at >= cur.at) newest.set(entry.id, { at, entry });
  };
  const since = e.now() - JOURNAL_KEEP_MS;
  for (const c of await e.cache.allOf<EntryPage>('entriesList')) if (c.cachedAt >= since) for (const s of c.value?.items ?? []) keep(s, c.cachedAt);
  for (const c of await e.cache.allOf<DaySummary>('day')) if (c.cachedAt >= since) for (const en of c.value?.entries ?? []) keep(en, c.cachedAt);
  for (const c of [...(await e.cache.allOf<Entry>('entry30')), ...(await e.cache.allOf<Entry>('entry'))]) keep(c.value, c.cachedAt);
  return newest;
}

/**
 * The days of `dates` (none covered by a cached calendar answer) as the entries this device knows show
 * them (`knownEntries`): hasEntry, entryCount and titles (no averages: the device may not hold every entry
 * of the day), with every pending change and every acknowledged one applied by id - so an entry deleted
 * since never comes back from an older cached day view or list - except an acknowledged change older than
 * the record held (a full record updated later, or any record cached after the change was acknowledged: a
 * list read since shows the entry as the server had it then) - plus the habit logs of this device on those
 * days. Only the days with data; their habit totals are the caller's.
 */
async function entryDays(e: OfflineEngine, dates: ReadonlySet<string>, from: string, to: string, fx: Effects): Promise<CalendarDay[]> {
  const byId = await knownEntries(e);
  for (const ef of fx.entries) {
    if (ef.type === 'delete') {
      byId.delete(ef.id);
      continue;
    }
    const held = byId.get(ef.entry.id);
    const heldIsNewer = !!held && ((held.entry.updatedAt ?? '') > ef.entry.updatedAt || (ef.ackedAt !== undefined && held.at > ef.ackedAt));
    if (ef.pending || !heldIsNewer) byId.set(ef.entry.id, { at: ef.ackedAt ?? Number.POSITIVE_INFINITY, entry: ef.entry });
  }
  const ofDate = new Map<string, KnownEntry[]>();
  for (const { entry: en } of byId.values()) {
    if (!dates.has(en.date)) continue;
    const list = ofDate.get(en.date);
    if (list) list.push(en);
    else ofDate.set(en.date, [en]);
  }
  const base: CalendarDay[] = [...ofDate].map(([date, list]) => {
    const sorted = [...list].sort(compareDateTimeId);
    return { ...emptyDay(date, 0), hasEntry: true, entryCount: sorted.length, titles: sorted.map((en) => en.title).filter(Boolean) };
  });
  // The entries are applied above and the habit totals are the caller's: only the logs are left to lay over.
  const ctx = await e.context(fx);
  return overlayDays(base, from, to, { ...NO_EFFECTS, logs: fx.logs }, { today: ctx.today, habits: ctx.habits }).filter((d) => dates.has(d.date) && (d.entryCount > 0 || d.habitsCompleted > 0));
}

const readHome = (original: AnyFn) =>
  cachedRead<HomeSummary>(
    {
      path: '/api/home',
      view: 'home',
      overlay: (e, home, fx) => overlayHome(home, fx, { today: todayIso(), firstDayOfWeek: e.firstDayOfWeek() }),
      synthesise: async (e, fx) => {
        const today = todayIso();
        const entries = (await cachedEntries(e)).sort((a, b) => (a.date !== b.date ? (a.date < b.date ? -1 : 1) : a.time !== b.time ? (a.time < b.time ? -1 : 1) : a.id - b.id));
        const progress = await e.cache.get<HabitWithProgress[]>(withQuery('/api/habits/progress', { date: today }));
        const base: HomeSummary = {
          today,
          todayWeekday: '',
          todayEntryCount: entries.filter((en) => en.date === today).length,
          entryStreak: 0,
          lastEntry: entries.length ? entryToSummary(entries[entries.length - 1]) : null,
          weekMoodAvg: null,
          weekEnergyAvg: null,
          weekStressAvg: null,
          weekSleepAvg: null,
          habitsToday: progress?.value ?? [],
          topInsight: null,
          totalEntries: entries.length,
        };
        return overlayHome(base, fx, { today, firstDayOfWeek: e.firstDayOfWeek() });
      },
    },
    () => original(),
  );

const readSettings = (original: AnyFn) =>
  cachedRead<AppSettings>(
    { path: '/api/settings', view: 'settings', overlay: (_e, s, fx) => overlaySettings(s, fx), synthesise: async (e, fx) => overlaySettings(e.seenSettings()?.settings ?? { ...DEFAULT_APP_SETTINGS }, fx) },
    () => original(),
  );

// ---------------------------------------------------------------------------
// Writes
// ---------------------------------------------------------------------------

interface WriteSpec<T> {
  build: (e: OfflineEngine) => Promise<BuiltWrite>;
  /** What the page gets while the change is on the device (after the row's seq is known). */
  optimistic: (q: QueuedOp) => T;
  /** What the page gets from the server's answer. */
  fromResult: (result: SyncOpResult, q: QueuedOp) => T;
}

async function queuedWrite<T>(spec: WriteSpec<T>, original: () => Promise<T>): Promise<T> {
  const e = engine();
  if (!e || e.readOnly) return original();
  const built = await spec.build(e);
  const outcome = await e.enqueue(built);
  if (outcome.action === 'drop-both') return spec.optimistic(outcome.q);
  if (e.connectivity.dataOffline) {
    void e.connectivity.probeNow('write');
    return spec.optimistic(outcome.q);
  }
  const ack = await e.replayer.awaitAck(outcome.seq, ONLINE_CONFIRM_MS);
  if (ack.kind === 'ack') return spec.fromResult(ack.result, ack.q);
  if (ack.kind === 'rejected') throw ack.error;
  return spec.optimistic(outcome.q);
}

function common(e: OfflineEngine): Pick<SyncOp, 'v' | 'account' | 'opId' | 'editedAt' | 'epoch'> {
  return { v: 1, account: e.userId, opId: randomUuid(), editedAt: e.clock.editedAt(), epoch: e.epoch };
}

function prevOf(entry: Pick<Entry, 'date' | 'title' | 'tags' | 'people' | 'location'>): NonNullable<QueuedOp['hint']>['prev'] {
  return { date: entry.date, title: entry.title, tags: entry.tags, people: entry.people, location: entry.location };
}

/**
 * THE BASE OF A SAVE IS THE VERSION THE PAGE SHOWED (OFFLINE-DESIGN 4.3 step 1, package "BASE", 2026-12-03).
 *
 * Every queued update or delete carries a base: the version of the record the person had in front of her,
 * which the server compares with what it holds to notice that another device changed the record meanwhile
 * (then a note keeps the other version). The page passes the record it SHOWED as the optional last argument
 * of the save (`shown`: `entries.update(id, input, entry)`, `calendar.removeEvent(id, event)`,
 * `habits.log(input, item.today)`, `settings.update(patch, settings)` ...), and this helper decides the base
 * from it, in this order:
 *  (0) `shown` not given (undefined): the seen map, as before - what this device LAST READ of the record.
 *      Background reads (the warm-up, the reminders' read, a page's re-read) move that map, so a caller that
 *      passes nothing can still send another device's newer version as its base and overwrite it silently.
 *  (1) THIS tab queued its own write W of the record after the shown copy was read (`OfflineEngine.ownWriteOf`:
 *      W's page passed this very object (an object: a log's null "no log" never counts as the same), or the
 *      seen map still holds W's opId - nothing newer was read since),
 *      and the shown copy does not carry W's own mark: the base is W (`baseOp`, resolved at the seal). A
 *      refused W is forgotten before its page hears the refusal, so a retry of the same form never chains to it.
 *  (2) Otherwise, `shown` carries the mark of a waiting change of this device: the base is that change (`baseOp`).
 *  (3) Otherwise `shown`'s own version (`versionOf`: updatedAt for an entry or an event, the content fields
 *      for a habit, {value, note} or null for a log, the shown value of each patched key for settings). A
 *      `shown` of ANOTHER record (`keyOk` fails), or one without a usable version, gives NO base: the server's
 *      time rule decides, with a note - a wrong or garbled argument never makes a save fail or throw.
 * Every way this can be wrong leaves the base OLDER than the server's row: a note, never a silent overwrite.
 *
 * A NEW FORM, OR A NEW KIND OF RECORD, MUST PASS THE RECORD IT SHOWED - the very object it rendered, never a
 * copy (a spread drops the pending mark and breaks rule (1)'s identity test) - and its write builder must
 * call this helper. A form that forgets falls back to rule (0), the seen map, and with it to the silent
 * overwrite this rule exists to prevent. Habit archive / restore pass nothing on purpose (only `isArchived`
 * is compared, and the payload is the opposite of what the button showed: a race answers "unchanged").
 */
type ShownBase = { use: 'seen' } | { use: 'shown'; baseOp?: string; base?: unknown } | { use: 'none' };

function baseFromShown(e: OfflineEngine, record: string, seenOpId: string | undefined, shown: unknown, keyOk: (s: object) => boolean, versionOf: (s: object | null) => unknown): ShownBase {
  if (shown === undefined) return { use: 'seen' };
  if (shown !== null && typeof shown !== 'object') return { use: 'none' };
  try {
    if (shown !== null && !keyOk(shown)) return { use: 'none' };
    const mark = shown === null ? null : pendingOpIdOf(shown);
    const own = e.ownWriteOf(record);
    // Identity counts only for an object: a log's "no log" is null, and `null === null` would also match a
    // later re-read that showed "no log" again (then only the seen half chains to W).
    const sameObject = own?.shown !== undefined && own.shown.value !== null && own.shown.value === shown;
    if (own && mark !== own.opId && (sameObject || seenOpId === own.opId)) return { use: 'shown', baseOp: own.opId };
    if (mark) return { use: 'shown', baseOp: mark };
    const base = versionOf(shown);
    return base === undefined ? { use: 'none' } : { use: 'shown', base };
  } catch {
    return { use: 'none' };
  }
}

/** The `shown` an in-memory BuiltWrite carries (`OfflineEngine.ownWriteOf`), when the page passed one. */
function shownOf(shown: unknown): BuiltWrite['shown'] {
  return shown === undefined || (shown !== null && typeof shown !== 'object') ? undefined : { value: shown as object | null };
}

const isRecord = (s: unknown): s is Record<string, unknown> => !!s && typeof s === 'object';

/** The version of a shown entry or event: its `updatedAt`. */
const updatedAtOf = (s: object | null): string | undefined => (isRecord(s) && typeof s.updatedAt === 'string' ? s.updatedAt : undefined);

/** True when a shown entry, event or habit is the record `key` names (the record-key guard). */
const sameRecord = (e: OfflineEngine, kind: 'entry' | 'calEvent' | 'habit', key: string) => (s: object) => isRecord(s) && typeof s.id === 'number' && e.idmap.recordKey(kind, s.id) === key;

/** Applies a `ShownBase` to what the seen map gave (rule (0) keeps it). */
function chosenBase<B>(chosen: ShownBase, fromSeen: { base?: B; baseOp?: string }): { base?: B; baseOp?: string } {
  if (chosen.use === 'seen') return fromSeen;
  if (chosen.use === 'none') return {};
  return chosen.baseOp ? { baseOp: chosen.baseOp } : { base: chosen.base as B };
}

/**
 * The base of an entry operation and the display facts (section 4.3 step 1): the display facts from what the
 * device showed (the seen map; the shown entry when the map holds nothing), the base by `baseFromShown`.
 */
function entryBase(e: OfflineEngine, id: number, key: string, shown?: unknown): { base?: string; baseOp?: string; hint: NonNullable<QueuedOp['hint']> } {
  const seen = e.seenEntry(id);
  const hint: NonNullable<QueuedOp['hint']> = { displayId: id };
  let fromSeen: { base?: string; baseOp?: string } = {};
  const chosen = baseFromShown(e, key, seen?.kind === 'entry' ? seen.opId : undefined, shown, sameRecord(e, 'entry', key), updatedAtOf);
  if (seen?.kind === 'summary') {
    hint.title = seen.summary.title;
    hint.date = seen.summary.date;
    hint.prev = { date: seen.summary.date, title: seen.summary.title, tags: seen.summary.tags, people: [], location: '' };
  } else {
    const facts = seen?.entry ?? (chosen.use === 'shown' && isRecord(shown) && typeof shown.date === 'string' ? (shown as unknown as Entry) : null);
    if (facts) {
      hint.createdAt = facts.createdAt;
      hint.title = facts.title;
      hint.date = facts.date;
      hint.prev = prevOf(facts);
    }
    if (seen) fromSeen = seen.opId ? { baseOp: seen.opId } : { base: seen.entry.updatedAt };
  }
  return { ...chosenBase(chosen, fromSeen), hint };
}

function entryRef(e: OfflineEngine, id: number) {
  const ref = e.idmap.ref('entry', id);
  const key = e.idmap.recordKey('entry', id);
  if (!ref || !key) throw notFound();
  return { ref, key };
}

const entryResult = (result: SyncOpResult, q: QueuedOp): Entry => {
  if (result.record && 'body' in result.record) return result.record as Entry;
  const id = q.hint?.displayId ?? q.localId ?? 0;
  return { ...(q.op as Extract<SyncOp, { kind: 'entry.create' | 'entry.update' }>).payload, id, createdAt: q.hint?.createdAt ?? q.op.editedAt, updatedAt: q.op.editedAt };
};

const writeEntryCreate = (original: AnyFn, input: EntryInput) =>
  queuedWrite<Entry>(
    {
      build: async (e) => {
        const clientId = randomUuid();
        const localId = await e.idmap.allocate();
        const op: SyncOp = { ...common(e), kind: 'entry.create', clientId, payload: input };
        const q: QueuedOp = { op, chain: `entry:c:${clientId}`, record: `c:${clientId}`, localId, hint: { createdAt: op.editedAt, displayId: localId }, queuedAt: e.now() };
        return { q, deps: [], idmap: [{ localId, kind: 'entry', clientId }] };
      },
      optimistic: (q) => optimisticEntry(q, q.localId ?? q.hint?.displayId ?? -1) as Entry,
      fromResult: entryResult,
    },
    () => original(input),
  );

const writeEntryUpdate = (original: AnyFn, id: number, input: EntryInput, shown?: unknown) =>
  queuedWrite<Entry>(
    {
      build: async (e) => {
        const { ref, key } = entryRef(e, id);
        const { base, baseOp, hint } = entryBase(e, id, key, shown);
        const op: SyncOp = { ...common(e), kind: 'entry.update', target: ref, ...(base !== undefined ? { base } : {}), payload: input };
        const q: QueuedOp = { op, chain: `entry:${key}`, record: key, hint, queuedAt: e.now(), ...(baseOp ? { baseOp } : {}) };
        return { q, deps: [], idmap: [], shown: shownOf(shown) };
      },
      optimistic: (q) => optimisticEntry(q, id) as Entry,
      fromResult: entryResult,
    },
    () => original(id, input),
  );

const writeEntryRemove = (original: AnyFn, id: number, shown?: unknown) =>
  queuedWrite<void>(
    {
      build: async (e) => {
        const { ref, key } = entryRef(e, id);
        const { base, baseOp, hint } = entryBase(e, id, key, shown);
        const op: SyncOp = { ...common(e), kind: 'entry.delete', target: ref, ...(base !== undefined ? { base } : {}) };
        const q: QueuedOp = { op, chain: `entry:${key}`, record: key, hint, queuedAt: e.now(), ...(baseOp ? { baseOp } : {}) };
        return { q, deps: [], idmap: [], shown: shownOf(shown) };
      },
      optimistic: () => undefined,
      fromResult: () => undefined,
    },
    () => original(id),
  );

// Calendar events: copies of the entry writes (chain `calEvent:<key>`, record `c:<clientId>` / `i:<id>`).

/**
 * The base of a calendar event operation and the display facts, from what the device showed (section
 * 4.3 step 1): the shown `updatedAt` (or, when what was shown came from a pending operation, that
 * operation's opId, resolved at seal time), its createdAt, its name and date (the label of a delete) and
 * the "shown before" the overlay moves the event away from.
 */
function calEventBase(e: OfflineEngine, id: number, key: string, shown?: unknown): { base?: string; baseOp?: string; hint: NonNullable<QueuedOp['hint']> } {
  const seen = e.seenCalEvent(id);
  const hint: NonNullable<QueuedOp['hint']> = { displayId: id };
  // The base by `baseFromShown` (the version the window showed); the display facts from the seen map, or from
  // the shown event when the map holds nothing.
  const chosen = baseFromShown(e, key, seen?.opId, shown, sameRecord(e, 'calEvent', key), updatedAtOf);
  const facts = seen?.event ?? (chosen.use === 'shown' && isRecord(shown) && typeof shown.date === 'string' && typeof shown.name === 'string' ? (shown as unknown as CalendarEvent) : null);
  if (facts) {
    hint.createdAt = facts.createdAt;
    hint.title = facts.name;
    hint.date = facts.date;
    hint.prevCalEvent = { date: facts.date, name: facts.name };
  }
  const fromSeen = seen ? (seen.opId ? { baseOp: seen.opId } : { base: seen.event.updatedAt }) : {};
  return { ...chosenBase(chosen, fromSeen), hint };
}

function calEventRef(e: OfflineEngine, id: number) {
  const ref = e.idmap.ref('calEvent', id);
  const key = e.idmap.recordKey('calEvent', id);
  if (!ref || !key) throw notFound();
  return { ref, key };
}

/** What the page gets from the server's answer: the server's event, or (no record in the answer) the change as written. */
const calEventResult = (result: SyncOpResult, q: QueuedOp): CalendarEvent => {
  if (result.record && 'startTime' in result.record) return result.record as CalendarEvent;
  return calEventOfOp(q.op, q.hint?.displayId ?? q.localId ?? 0, q.hint?.createdAt) as CalendarEvent;
};

const writeCalEventCreate = (original: AnyFn, input: CalendarEventInput) =>
  queuedWrite<CalendarEvent>(
    {
      build: async (e) => {
        const clientId = randomUuid();
        const localId = await e.idmap.allocate();
        const op: SyncOp = { ...common(e), kind: 'calEvent.create', clientId, payload: input };
        const q: QueuedOp = { op, chain: `calEvent:c:${clientId}`, record: `c:${clientId}`, localId, hint: { createdAt: op.editedAt, displayId: localId }, queuedAt: e.now() };
        return { q, deps: [], idmap: [{ localId, kind: 'calEvent', clientId }] };
      },
      optimistic: (q) => optimisticCalEvent(q, q.localId ?? q.hint?.displayId ?? -1) as CalendarEvent,
      fromResult: calEventResult,
    },
    () => original(input),
  );

const writeCalEventUpdate = (original: AnyFn, id: number, input: CalendarEventInput, shown?: unknown) =>
  queuedWrite<CalendarEvent>(
    {
      build: async (e) => {
        const { ref, key } = calEventRef(e, id);
        const { base, baseOp, hint } = calEventBase(e, id, key, shown);
        const op: SyncOp = { ...common(e), kind: 'calEvent.update', target: ref, ...(base !== undefined ? { base } : {}), payload: input };
        const q: QueuedOp = { op, chain: `calEvent:${key}`, record: key, hint, queuedAt: e.now(), ...(baseOp ? { baseOp } : {}) };
        return { q, deps: [], idmap: [], shown: shownOf(shown) };
      },
      optimistic: (q) => optimisticCalEvent(q, id) as CalendarEvent,
      fromResult: calEventResult,
    },
    () => original(id, input),
  );

/** A delete is queued like any write: without a connection it is kept and uploaded later, never refused. */
const writeCalEventRemove = (original: AnyFn, id: number, shown?: unknown) =>
  queuedWrite<void>(
    {
      build: async (e) => {
        const { ref, key } = calEventRef(e, id);
        const { base, baseOp, hint } = calEventBase(e, id, key, shown);
        const op: SyncOp = { ...common(e), kind: 'calEvent.delete', target: ref, ...(base !== undefined ? { base } : {}) };
        const q: QueuedOp = { op, chain: `calEvent:${key}`, record: key, hint, queuedAt: e.now(), ...(baseOp ? { baseOp } : {}) };
        return { q, deps: [], idmap: [], shown: shownOf(shown) };
      },
      optimistic: () => undefined,
      fromResult: () => undefined,
    },
    () => original(id),
  );

/**
 * `calendar.events(from, to)` (section 4.6, row "Calendar events"), through `cachedRead` like every read:
 *  1. online: the server's answer, written through to the cache under its own request, the pending
 *     changes laid over it;
 *  2. offline, the exact request cached: that answer with the changes since it was cached;
 *  3. offline, cached calendar events answers of the last 7 days that cover EVERY day of the request (one
 *     window that contains it, or several together): each day from the most recent answer covering it,
 *     with the changes since THAT answer was cached - everything the server would answer, so not partial
 *     (`containingCalEvents`);
 *  4. otherwise put together from the cached answers of the last 7 days and the changes - partial
 *     (`knownCalEvents`); with nothing cached, the events written on this device only: an empty list
 *     with the pending events, partial, never "not cached yet" (an event written offline in a month
 *     never seen still shows).
 * Before the changes are laid over a server answer (fresh, cached exact, or every cached answer cases 3 and
 * 4 put together), the engine learns from it the server id of each of its own creates the answer lists
 * (`OfflineEngine.learnCalEventIds`: the answer names the clientId of the create that made an event), so a
 * create whose answer was lost and every change queued behind it show under that id from the first view.
 * A window the server refuses (days that do not exist, `from` after `to`, more than 400 days) or one
 * entirely outside the years an event can have (1970-2200) is never answered from the cache:
 * `NotCachedError`, as for a month. What is shown is remembered (the base of the next edit; a pending
 * event keeps its opId, the base of an edit made before it is uploaded).
 */
const readCalEvents = (original: AnyFn, from: string, to: string) =>
  cachedRead<CalendarEvent[]>(
    {
      path: '/api/calendar/events',
      query: { from, to },
      view: 'calEvents',
      overlay: (_e, list, fx) => overlayCalEvents(list, from, to, fx),
      contained: (e) => containingCalEvents(e, from, to),
      synthesise: (e, fx) => knownCalEvents(e, from, to, fx),
      learn: (e, list, at) => e.learnCalEventIds([{ events: Array.isArray(list) ? list : [], at }]),
      learnCached: async (e) => (isCalEventsWindow(from, to) ? e.learnCalEventIds((await calEventsSources(e)).map((s) => ({ events: s.events, at: s.cachedAt }))) : false),
    },
    () => original(from, to),
  );

/**
 * Whether the cache may answer the window [from, to] of `GET /api/calendar/events`: both days exist,
 * `from` is not after `to`, at most 400 days (the server's `validateRange`), and it reaches into the
 * years an event can have (shared/calendar-events.ts, 1970-2200; a window entirely outside them is
 * refused like a month outside them).
 */
function isCalEventsWindow(from: string, to: string): boolean {
  if (!isIsoDay(from) || !isIsoDay(to) || from > to) return false;
  if (to < `${CALENDAR_MIN_YEAR}-01-01` || from > `${CALENDAR_MAX_YEAR}-12-31`) return false;
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000) + 1 <= CALENDAR_MAX_DAYS;
}

/** A cached calendar events answer: when it arrived, its window and its events. */
interface CalEventsSource {
  cachedAt: number;
  from: string;
  to: string;
  events: readonly CalendarEvent[];
}

/**
 * Every cached calendar events answer of the last 7 days (`JOURNAL_KEEP_MS`, the rule of
 * `calendarSources`: the overlay of an older answer may lack changes the journal has forgotten), the
 * most recent first.
 */
async function calEventsSources(e: OfflineEngine): Promise<CalEventsSource[]> {
  const since = e.now() - JOURNAL_KEEP_MS;
  const out: CalEventsSource[] = [];
  for (const c of await e.cache.allOf<CalendarEvent[]>('calEvents')) {
    if (c.cachedAt < since || !Array.isArray(c.value)) continue;
    const { params } = parseUrl(c.url);
    const f = params.get('from') ?? '';
    const t = params.get('to') ?? '';
    if (isIsoDay(f) && isIsoDay(t) && f <= t) out.push({ cachedAt: c.cachedAt, from: f, to: t, events: c.value });
  }
  return out.sort((a, b) => b.cachedAt - a.cachedAt);
}

/**
 * Case 3 of `readCalEvents`: every day of [from, to] is covered by a cached answer of the last 7 days (one
 * window that contains the request, or several that together cover it). Each day then comes from the most
 * recent answer that covers it, with the changes since THAT answer (`knownCalEvents`): a newer answer that
 * covers only part of the request decides its days, also inside an older window that contains the whole
 * request. Nothing is missing, so the caller does not mark it partial. Null when a day is not covered.
 */
async function containingCalEvents(e: OfflineEngine, from: string, to: string): Promise<CalendarEvent[] | null> {
  if (!isCalEventsWindow(from, to)) return null;
  const sources = await calEventsSources(e);
  for (let date = from; date <= to; date = addDaysIso(date, 1)) if (!sources.some((c) => c.from <= date && c.to >= date)) return null;
  // No day is uncovered, so the effects of the uncovered days are never read.
  return knownCalEvents(e, from, to, NO_EFFECTS);
}

/**
 * Case 4 of `readCalEvents`: the window [from, to] put together from what this device knows, the changes
 * applied - the rule of `knownCalendarDays`:
 *  - a day covered by a cached answer of the last 7 days comes from the most recently cached of them,
 *    with the overlay of THAT answer (the journal entries acknowledged after it, then every pending
 *    operation), so a change it already holds is never counted twice;
 *  - a day no such answer covers holds the events the changes put there (`fx`: the whole journal and
 *    every pending operation), an acknowledged one only when no cached answer read after it holds the
 *    event (it may have been moved or changed on another device since);
 *  - an event that two of these parts show (another device moved it between two answers) is shown once,
 *    from the most recent one.
 * Null for a window the cache may not answer (`isCalEventsWindow`).
 */
async function knownCalEvents(e: OfflineEngine, from: string, to: string, fx: Effects): Promise<CalendarEvent[] | null> {
  if (!isCalEventsWindow(from, to)) return null;
  const all = await calEventsSources(e);
  /** When each event was last seen in a cached answer (any day of it). */
  const heldAt = new Map<number, number>();
  /** The clientId the most recent of them names for each event (the one rule's identity). */
  const heldBy = new Map<number, string | null>();
  for (const s of all) {
    for (const ev of s.events) {
      if (!ev || typeof ev.id !== 'number' || heldAt.has(ev.id)) continue;
      heldAt.set(ev.id, s.cachedAt);
      heldBy.set(ev.id, listedClientId(ev));
    }
  }
  const sources = all.filter((s) => s.from <= to && s.to >= from);
  const owner = new Map<string, CalEventsSource>();
  const uncovered = new Set<string>();
  for (let date = from; date <= to; date = addDaysIso(date, 1)) {
    const s = sources.find((c) => c.from <= date && c.to >= date);
    if (s) owner.set(date, s);
    else uncovered.add(date);
  }
  const shown = new Map<number, { at: number; event: CalendarEvent }>();
  const keep = (event: CalendarEvent, at: number) => {
    const cur = shown.get(event.id);
    if (!cur || at > cur.at) shown.set(event.id, { at, event });
  };
  for (const s of new Set(owner.values())) {
    // The answer's own part of the window: a change on any other day never reaches a day it owns.
    const lo = s.from > from ? s.from : from;
    const hi = s.to < to ? s.to : to;
    for (const ev of overlayCalEvents(s.events, lo, hi, await e.effects(s.cachedAt))) {
      if (owner.get(ev.date) === s) keep(ev, isPendingRecord(ev) ? Number.POSITIVE_INFINITY : s.cachedAt);
    }
  }
  if (uncovered.size) {
    // What the changes leave of each event (the last effect on it wins), on the days nothing cached covers.
    const last = new Map<number, CalEventEffect>();
    for (const f of fx.calEvents) last.set(f.type === 'delete' ? f.id : f.event.id, f);
    for (const f of last.values()) {
      if (f.type !== 'upsert' || !uncovered.has(f.event.date)) continue;
      // The one rule of `overlayCalEvents`: a pending create the server already holds (a cached answer lists
      // its server id under the create's clientId) is not applied - the answer's copy, wherever it is now, is
      // at least as new.
      if (isHeldCreate(f, heldBy)) continue;
      if (f.pending) keep(f.event, Number.POSITIVE_INFINITY);
      else if ((f.ackedAt ?? 0) > (heldAt.get(f.event.id) ?? Number.NEGATIVE_INFINITY)) keep(f.event, f.ackedAt ?? 0);
    }
  }
  return [...shown.values()].map((v) => v.event).sort(compareCalEvents);
}

/** How many days past today the reminders read (PLAN section 5): the warm-up caches exactly this window. */
export const CAL_EVENTS_REMINDER_DAYS = 35;

/**
 * The window of calendar events the reminders read: today to today + 35 days (civil days of the device).
 * The warm-up caches exactly this request, so the reminders' `calendar.events(from, to)` is an exact hit
 * of the cache without a connection.
 */
export function calEventsReminderWindow(today: string = todayIso()): { from: string; to: string } {
  return { from: today, to: addDaysIso(today, CAL_EVENTS_REMINDER_DAYS) };
}

function habitRef(e: OfflineEngine, id: number) {
  const ref = e.idmap.ref('habit', id);
  const key = e.idmap.recordKey('habit', id);
  if (!ref || !key) throw notFound();
  return { ref, key };
}

/** The outbox row of the pending create of a habit created on this device (a log on it must wait for it). */
function habitCreateSeq(e: OfflineEngine, key: string): number[] {
  if (!key.startsWith('c:')) return [];
  const row = e.outbox.rows.find((l) => l.q.op.kind === 'habit.create' && l.q.record === key);
  return row ? [row.row.seq] : [];
}

const habitResult = (result: SyncOpResult, q: QueuedOp): Habit => {
  if (result.record && 'sortOrder' in result.record) return result.record as Habit;
  const seenHabit = (q.op.kind === 'habit.create' ? null : null) as Habit | null;
  return seenHabit ?? (optimisticNewHabit(q, q.localId ?? q.hint?.displayId ?? -1) as Habit);
};

const writeHabitCreate = (original: AnyFn, input: HabitInput) =>
  queuedWrite<Habit>(
    {
      build: async (e) => {
        const clientId = randomUuid();
        const localId = await e.idmap.allocate();
        let maxOrder = -1;
        for (const v of e.seen.values()) if (v.kind === 'habit' && v.habit.sortOrder > maxOrder) maxOrder = v.habit.sortOrder;
        const op: SyncOp = { ...common(e), kind: 'habit.create', clientId, payload: input };
        const q: QueuedOp = { op, chain: 'habits', record: `c:${clientId}`, localId, hint: { createdAt: op.editedAt, displayId: localId, nextSortOrder: maxOrder + 1 }, queuedAt: e.now() };
        return { q, deps: [], idmap: [{ localId, kind: 'habit', clientId }] };
      },
      optimistic: (q) => optimisticNewHabit(q, q.localId ?? -1) as Habit,
      fromResult: habitResult,
    },
    () => original(input),
  );

function shownHabit(e: OfflineEngine, id: number): Habit {
  return e.seenHabit(id)?.habit ?? { id, name: '', description: '', target: 1, unit: '', frequency: 'daily', reminderTime: null, reminderEnabled: false, isArchived: false, sortOrder: 0, createdAt: new Date(e.now()).toISOString() };
}

/** The version of a shown habit: its seven content fields (what the server compares), or undefined. */
const habitVersionOf = (s: object | null) => {
  if (!isRecord(s) || typeof s.name !== 'string') return undefined;
  const h = s as unknown as Habit;
  return { name: h.name, description: h.description, target: h.target, unit: h.unit, frequency: h.frequency, reminderTime: h.reminderTime ?? null, reminderEnabled: h.reminderEnabled };
};

const writeHabitUpdate = (original: AnyFn, id: number, input: HabitInput, shown?: unknown) =>
  queuedWrite<Habit>(
    {
      build: async (e) => {
        const { ref, key } = habitRef(e, id);
        const seen = e.seenHabit(id);
        const h = shownHabit(e, id);
        const fromSeen = seen && !seen.opId ? { base: habitVersionOf(h) } : seen?.opId ? { baseOp: seen.opId } : {};
        const { base, baseOp } = chosenBase(baseFromShown(e, key, seen?.opId, shown, sameRecord(e, 'habit', key), habitVersionOf), fromSeen);
        const op: SyncOp = { ...common(e), kind: 'habit.update', target: ref, ...(base ? { base } : {}), payload: input };
        const q: QueuedOp = { op, chain: 'habits', record: key, hint: { displayId: id, createdAt: h.createdAt, sortOrder: h.sortOrder, isArchived: h.isArchived, habit: { name: h.name, unit: h.unit, target: h.target, frequency: h.frequency } }, queuedAt: e.now(), ...(baseOp ? { baseOp } : {}) };
        return { q, deps: [], idmap: [], shown: shownOf(shown) };
      },
      optimistic: (q) => {
        const e = engine();
        return optimisticHabit(q, e ? shownHabit(e, id) : { ...(q.op as Extract<SyncOp, { kind: 'habit.update' }>).payload, id, isArchived: false, sortOrder: 0, createdAt: q.op.editedAt });
      },
      fromResult: (result, q) => (result.record && 'sortOrder' in result.record ? (result.record as Habit) : (optimisticHabit(q, shownHabit(engine() as OfflineEngine, id)) as Habit)),
    },
    () => original(id, input),
  );

const writeHabitArchive = (original: AnyFn, id: number, archived: boolean) =>
  queuedWrite<Habit>(
    {
      build: async (e) => {
        const { ref, key } = habitRef(e, id);
        const seen = e.seenHabit(id);
        const h = shownHabit(e, id);
        const op: SyncOp = { ...common(e), kind: 'habit.archive', target: ref, ...(seen && !seen.opId ? { base: { archived: h.isArchived } } : {}), payload: { archived } };
        const q: QueuedOp = { op, chain: 'habits', record: key, hint: { displayId: id, isArchived: h.isArchived, habit: { name: h.name, unit: h.unit, target: h.target, frequency: h.frequency } }, queuedAt: e.now(), ...(seen?.opId ? { baseOp: seen.opId } : {}) };
        return { q, deps: [], idmap: [] };
      },
      optimistic: (q) => {
        const e = engine();
        return optimisticHabit(q, e ? shownHabit(e, id) : { id, name: '', description: '', target: 1, unit: '', frequency: 'daily', reminderTime: null, reminderEnabled: false, isArchived: archived, sortOrder: 0, createdAt: q.op.editedAt });
      },
      fromResult: (result, q) => (result.record && 'sortOrder' in result.record ? (result.record as Habit) : (optimisticHabit(q, shownHabit(engine() as OfflineEngine, id)) as Habit)),
    },
    () => original(id, archived),
  );

/** The version of a shown log: {value, note}, or null when no log was shown. */
const logVersionOf = (s: object | null) => (s === null ? null : isRecord(s) && typeof s.value === 'number' ? { value: s.value, note: typeof s.note === 'string' ? s.note : '' } : undefined);

/** The record-key guard of a shown log: a log of this habit (by record key) and this date. */
const sameLog = (e: OfflineEngine, key: string, date: string) => (s: object) => isRecord(s) && typeof s.habitId === 'number' && e.idmap.recordKey('habit', s.habitId) === key && s.date === date;

/** The base of a log operation: by `baseFromShown` from the shown log, else the seen map. */
function logBase(e: OfflineEngine, key: string, date: string, seenLog: ReturnType<OfflineEngine['seenLog']>, shown: unknown): { base?: { value: number; note: string } | null; baseOp?: string } {
  const fromSeen = seenLog && !seenLog.opId ? { base: seenLog.log ? { value: seenLog.log.value, note: seenLog.log.note } : null } : seenLog?.opId ? { baseOp: seenLog.opId } : {};
  return chosenBase(baseFromShown(e, `l:${key}:${date}`, seenLog?.opId, shown, sameLog(e, key, date), logVersionOf), fromSeen) as { base?: { value: number; note: string } | null; baseOp?: string };
}

const writeHabitLog = (original: AnyFn, input: HabitLogInput, shown?: unknown) =>
  queuedWrite<HabitLog>(
    {
      build: async (e) => {
        const { ref, key } = habitRef(e, input.habitId);
        const h = shownHabit(e, input.habitId);
        const seenLog = e.seenLog(input.habitId, input.date);
        const localId = await e.idmap.allocate();
        const payload = { value: input.value, note: input.note ?? '' };
        const { base, baseOp } = logBase(e, key, input.date, seenLog, shown);
        const op: SyncOp = { ...common(e), kind: 'log.set', habit: ref, date: input.date, ...(base !== undefined ? { base } : {}), payload };
        const q: QueuedOp = {
          op,
          chain: `log:${key}:${input.date}`,
          record: `l:${key}:${input.date}`,
          localId,
          hint: { displayId: input.habitId, prevValue: seenLog ? (seenLog.log?.value ?? null) : undefined, habit: { name: h.name, unit: h.unit, target: h.target, frequency: h.frequency } },
          queuedAt: e.now(),
          ...(baseOp ? { baseOp } : {}),
        };
        return { q, deps: habitCreateSeq(e, key), idmap: [], shown: shownOf(shown) };
      },
      optimistic: (q) => optimisticLog(q, input.habitId, q.localId ?? -1) as HabitLog,
      fromResult: (result, q) => (result.record && 'habitId' in result.record ? (result.record as HabitLog) : (optimisticLog(q, input.habitId, q.localId ?? -1) as HabitLog)),
    },
    () => original(input),
  );

const writeHabitRemoveLog = (original: AnyFn, habitId: number, date: string, shown?: unknown) =>
  queuedWrite<void>(
    {
      build: async (e) => {
        const { ref, key } = habitRef(e, habitId);
        const h = shownHabit(e, habitId);
        const seenLog = e.seenLog(habitId, date);
        const { base, baseOp } = logBase(e, key, date, seenLog, shown);
        const op: SyncOp = { ...common(e), kind: 'log.delete', habit: ref, date, ...(base !== undefined ? { base } : {}) };
        const q: QueuedOp = {
          op,
          chain: `log:${key}:${date}`,
          record: `l:${key}:${date}`,
          hint: { displayId: habitId, prevValue: seenLog ? (seenLog.log?.value ?? null) : undefined, habit: { name: h.name, unit: h.unit, target: h.target, frequency: h.frequency } },
          queuedAt: e.now(),
          ...(baseOp ? { baseOp } : {}),
        };
        return { q, deps: habitCreateSeq(e, key), idmap: [], shown: shownOf(shown) };
      },
      optimistic: () => undefined,
      fromResult: () => undefined,
    },
    () => original(habitId, date),
  );

const writeSettings = (original: AnyFn, patch: Partial<AppSettings>, shown?: unknown) =>
  queuedWrite<AppSettings>(
    {
      build: async (e) => {
        const seen = e.seenSettings();
        /** The shown value of each patched key (settings have no record-key guard: there is one record). */
        const keysOf = (s: object | null): Partial<AppSettings> | undefined => {
          if (!isRecord(s)) return undefined;
          const out: Record<string, unknown> = {};
          for (const k of Object.keys(patch)) out[k] = s[k];
          return out as Partial<AppSettings>;
        };
        const fromSeen = seen && !seen.opId ? { base: keysOf(seen.settings) } : seen?.opId ? { baseOp: seen.opId } : {};
        const { base, baseOp } = chosenBase(baseFromShown(e, 'settings', seen?.opId, shown, () => true, keysOf), fromSeen);
        const op: SyncOp = { ...common(e), kind: 'settings.patch', ...(base ? { base } : {}), payload: patch };
        const q: QueuedOp = { op, chain: 'settings', record: 'settings', queuedAt: e.now(), ...(baseOp ? { baseOp } : {}) };
        return { q, deps: [], idmap: [], shown: shownOf(shown) };
      },
      optimistic: (q) => {
        const e = engine();
        return optimisticSettings(q, e?.seenSettings()?.settings ?? { ...DEFAULT_APP_SETTINGS });
      },
      fromResult: (result, q) => (result.record && 'theme' in result.record ? (result.record as AppSettings) : markPending({ ...(engine()?.seenSettings()?.settings ?? DEFAULT_APP_SETTINGS), ...(q.op as Extract<SyncOp, { kind: 'settings.patch' }>).payload }, q.op.opId)),
    },
    () => original(patch),
  );

// ---------------------------------------------------------------------------
// The table
// ---------------------------------------------------------------------------

const SPECS: Record<GroupName, Record<string, Handler>> = {
  entries: {
    list: (o, filter) => readEntries(o, filter as EntryFilter),
    get: (o, id) => readEntry(o, id as number),
    create: (o, input) => writeEntryCreate(o, input as EntryInput),
    update: (o, id, input, shown) => writeEntryUpdate(o, id as number, input as EntryInput, shown),
    remove: (o, id, shown) => writeEntryRemove(o, id as number, shown),
    day: (o, date) => readDay(o, date as string),
    tags: (o) => readCounts('tags', '/api/entries/meta/tags')(o),
    people: (o) => readCounts('people', '/api/entries/meta/people')(o),
    locations: (o) => readCounts('location', '/api/entries/meta/locations')(o),
  },
  habits: {
    list: (o, includeArchived) => readHabits(o, includeArchived as boolean | undefined),
    progress: (o, date) => readProgress(o, date as string),
    templates: (o) => readTemplates(o),
    status: (o, from, to) => readStatus(o, from as string, to as string),
    create: (o, input) => writeHabitCreate(o, input as HabitInput),
    update: (o, id, input, shown) => writeHabitUpdate(o, id as number, input as HabitInput, shown),
    archive: (o, id, archived) => writeHabitArchive(o, id as number, archived as boolean),
    log: (o, input, shown) => writeHabitLog(o, input as HabitLogInput, shown),
    removeLog: (o, id, date, shown) => writeHabitRemoveLog(o, id as number, date as string, shown),
  },
  settings: {
    get: (o) => readSettings(o),
    update: (o, patch, shown) => writeSettings(o, patch as Partial<AppSettings>, shown),
  },
  calendar: {
    month: (o, year, month) => readMonth(o, year as number, month as number),
    range: (o, from, to) => readRange(o, from as string, to as string),
    events: (o, from, to) => readCalEvents(o, from as string, to as string),
    createEvent: (o, input) => writeCalEventCreate(o, input as CalendarEventInput),
    updateEvent: (o, id, input, shown) => writeCalEventUpdate(o, id as number, input as CalendarEventInput, shown),
    removeEvent: (o, id, shown) => writeCalEventRemove(o, id as number, shown),
  },
  insights: {
    home: (o) => readHome(o),
  },
};

// ---------------------------------------------------------------------------
// Warm-up (section 4.6)
// ---------------------------------------------------------------------------

export const WARM_UP_MIN_GAP_MS = 15 * 60_000;

/**
 * The request the calendar page makes for today's month (a bare /calendar: `resolveView` with no year or
 * month) in the calendar system this device shows (`readStoredSystem`), when that is not the Gregorian one
 * - the same from / to, so the warmed answer is the page's cache key. Null for the Gregorian calendar (its
 * month is warmed as `/api/calendar/month`) or when the month cannot be computed here.
 */
function preferredCalendarRange(today: string): { from: string; to: string } | null {
  try {
    const system = readStoredSystem();
    if (system === 'gregorian') return null;
    const view = resolveView(system, null, null, today);
    return { from: view.firstDay, to: view.lastDay };
  } catch {
    return null;
  }
}

/**
 * The GETs of the warm-up, in order (about 18, sequential): settings, habits, today's progress, home, the
 * current month (and today's month of the Hebrew or Hijri calendar when the device shows one), the
 * calendar events of the current Gregorian month and of the reminder window (`calEventsReminderWindow`),
 * recent entries, meta. The two event reads are optional: a server without calendar events answers them
 * 404, and the rest of the warm-up goes on.
 */
export async function warmUp(e: OfflineEngine): Promise<void> {
  const today = todayIso();
  const [y, m] = [Number(today.slice(0, 4)), Number(today.slice(5, 7))];
  const from = new Date(Date.UTC(y, m - 1, Number(today.slice(8, 10)) - 30)).toISOString().slice(0, 10);
  const preferred = preferredCalendarRange(today);
  const monthFirst = `${today.slice(0, 7)}-01`;
  const monthLast = `${today.slice(0, 7)}-${String(new Date(Date.UTC(y, m, 0)).getUTCDate()).padStart(2, '0')}`;
  const reminders = calEventsReminderWindow(today);
  /** `optional`: its failure does not end the warm-up. */
  const gets: { path: string; query?: Query; view: ViewKind; date?: string; optional?: boolean }[] = [
    { path: '/api/settings', view: 'settings' },
    { path: '/api/habits', query: { includeArchived: false }, view: 'habits' },
    { path: '/api/habits', query: { includeArchived: true }, view: 'habits' },
    { path: '/api/habits/templates', view: 'templates' },
    { path: '/api/habits/progress', query: { date: today }, view: 'progress', date: today },
    { path: '/api/home', view: 'home' },
    { path: '/api/calendar/month', query: { year: y, month: m }, view: 'month' },
    ...(preferred ? [{ path: '/api/calendar/range', query: { from: preferred.from, to: preferred.to }, view: 'range' as const, optional: true }] : []),
    { path: '/api/calendar/events', query: { from: monthFirst, to: monthLast }, view: 'calEvents', optional: true },
    { path: '/api/calendar/events', query: { from: reminders.from, to: reminders.to }, view: 'calEvents', optional: true },
    { path: '/api/entries', query: { from, to: today, limit: 500 }, view: 'entries' },
    { path: '/api/entries/meta/tags', view: 'counts' },
    { path: '/api/entries/meta/people', view: 'counts' },
    { path: '/api/entries/meta/locations', view: 'counts' },
  ];
  const recentDates: string[] = [];
  for (const g of gets) {
    if (e.isStopped || e.connectivity.dataOffline) return;
    try {
      const value = await request<unknown>(g.path, { query: g.query, timeoutMs: GET_TIMEOUT_MS });
      await e.cache.put(withQuery(g.path, g.query), value, today);
      e.rememberView(g.view, value, { date: g.date });
      if (g.view === 'entries') {
        for (const s of (value as EntryPage).items) if (!recentDates.includes(s.date) && recentDates.length < 7) recentDates.push(s.date);
      }
    } catch {
      if (g.optional) continue;
      return; // the connection went: the next warm-up tries again
    }
  }
  for (const date of recentDates) {
    if (e.isStopped || e.connectivity.dataOffline) return;
    try {
      const value = await request<DaySummary>(`/api/entries/day/${date}`, { timeoutMs: GET_TIMEOUT_MS });
      await e.cache.put(`/api/entries/day/${date}`, value, today);
      e.rememberView('day', value);
      for (const en of value.entries) await e.cache.put(`/api/entries/${en.id}`, en, today);
    } catch {
      return;
    }
  }
}
