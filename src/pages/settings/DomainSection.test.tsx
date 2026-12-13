/**
 * The owner's "Domain" card (DomainSection.tsx; docs/server-tasks/OWNER-PAGE.md C.9 and C.10, tests F.2 part C): who
 * sees it (a 403 hides it, a 404 says the server is older); its states in the order they are tested; the key's set-up
 * line, built in the app with the card's own label, button and description; the form checked as the server checks
 * it; the records at Cloudflare as named groups with their own Copy buttons, and as a zone file; the state of each name
 * in words; the times of the card; "Check now"; the reading chain (fake timers and visibilitychange); the memory
 * across a remount; the focus and the announcements after every step (the owner uses JAWS: each sentence that goes
 * with a move of the focus is said after the move); removal; locking; phone width; Hebrew and the 20 languages.
 * Fictional names and addresses only (the ranges kept for documentation); the API module is a mock (no network).
 */
import { useMemo, useState, type ReactNode } from 'react';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, screen, waitFor, within } from '@testing-library/react';
import { invoke } from '@tauri-apps/api/core';
import type { DomainNameProblem } from '@shared/domain-name';
import type {
  ServerDomain,
  ServerDomainName,
  ServerDomainRecord,
  ServerDomainResult,
  ServerDomainState,
  ServerInfo,
  ServerSettings,
  UserProfile,
} from '@shared/types';
import * as api from '@/api';
import { __resetConnectionForTests, ApiClientError, setServerInfo } from '@/api';
import { T } from '@/constants/texts';
import { AnnouncerContext, joinAnnouncements, useAnnouncer, type Politeness } from '@/context/AnnouncerContext';
import { LockContext } from '@/context/LockContext';
import { trWith } from '@/i18n/runtime';
import { pinLocaleForTests } from '@/i18n/test-utils';
import { DOMAIN_NAME_FIXTURE, serverDomainConnectedFixture, serverDomainFixture, serverDomainNameFixture, serverDomainRecordsFixture } from '@/test/api-mock';
import { assertiveRegion, politeRegion, renderWithProviders, sampleOwner } from '@/test/render';
import { formatClock, formatLongDate, nowHHMM, toIsoDate } from '@/utils/dates';
import * as platform from '@/utils/platform';
import { DMT, PROXY_DNS_ONLY, TTL_AUTO, domainTime } from './domainTexts';
import {
  DOMAIN_CHECK_ID,
  DOMAIN_CONNECT_ID,
  DOMAIN_CONNECT_TITLE_ID,
  DOMAIN_COPY_ADDRESS_ID,
  DOMAIN_COPY_SETUP_ID,
  DOMAIN_COPY_ZONE_ID,
  DOMAIN_ERROR_ID,
  DOMAIN_KEY_ID,
  DOMAIN_NAME_ID,
  DOMAIN_NOT_ON_FLY_ID,
  DOMAIN_PASSWORD_ID,
  DOMAIN_POLL_MS,
  DOMAIN_RECORD_ID,
  DOMAIN_RECORDS_PENDING_ID,
  DOMAIN_REMOVE_ID,
  DOMAIN_RESULT_ID,
  DOMAIN_RETRY_ID,
  DOMAIN_SECTION_ID,
  DOMAIN_STEP1_ID,
  DOMAIN_STEP2_ID,
  DOMAIN_TITLE_ID,
  DOMAIN_TROUBLE_ID,
  DOMAIN_VALUE_CLASS,
  DOMAIN_WORKS_ID,
  DOMAIN_WWW_ID,
  DomainSection,
  ZONE_FILE_TTL,
  __resetDomainMemoryForTests,
  addressOf,
  allReady,
  checkWaitUntil,
  flyKept,
  flyUnavailableShown,
  isProblem,
  nameAnnouncement,
  needsPolling,
  recordsCame,
  recordsOf,
  startTarget,
  stateSentence,
  zoneFileOf,
} from './DomainSection';
import { SVT, emailOutcome } from './serverTexts';

vi.mock('@/api', async (importOriginal) => {
  const { createApiMock } = await import('@/test/api-mock');
  return createApiMock(await importOriginal());
});
vi.mock('@/utils/platform', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/utils/platform')>();
  return { ...actual, isTauri: vi.fn(() => false), pickSavePath: vi.fn(), pickOpenPath: vi.fn() };
});
vi.mock('@tauri-apps/api/core', () => ({ invoke: vi.fn() }));

const en = trWith('en');
const he = trWith('he');
const PASSWORD = 'Passw0rd!';
const DOMAIN = DOMAIN_NAME_FIXTURE;
const WWW = `www.${DOMAIN}`;
const ADDRESS = `https://${DOMAIN}`;
/** The server's own host: its public address names the Fly app "diary-example". */
const HOST = 'diary-example.fly.dev';
/** The key's set-up line for the production app, and for the app of these tests (C.3). */
const PRODUCTION_LINE = 'powershell -NoProfile -ExecutionPolicy Bypass -File "C:\\Users\\AVI\\Projects\\my-personal-diary\\scripts\\hosted\\set-domain-key.ps1" -Now';
const SETUP_LINE = `${PRODUCTION_LINE} -App diary-example`;

const hostedInfo: ServerInfo = {
  version: '1.3.0',
  port: 8080,
  lanEnabled: false,
  lanUrls: [],
  dataDir: '',
  isLocalRequest: false,
  startedAt: '2026-12-10T08:00:00.000Z',
  remoteEnabled: false,
  remoteUrl: `https://${HOST}`,
  secure: true,
  passwordResetAvailable: true,
  mode: 'hosted',
  publicUrl: `https://${HOST}`,
  storageOk: true,
  registration: 'invite',
  guestTour: true,
  ownerConfigured: true,
};

/** GET /api/server/settings of the hosted server's owner. */
const ownerSettings: ServerSettings = { port: 8080, lanEnabled: false, isRemoteOwner: false, isMailOwner: true, isLanOwner: false, isServerOwner: true };

// ---------------------------------------------------------------------------------------------------------------------
// What the card says and where the focus goes, in one log (the order is what JAWS hears)

type LogEntry = { kind: 'say'; text: string; politeness: Politeness } | { kind: 'focus'; id: string };
let log: LogEntry[] = [];
const onFocusIn = (e: FocusEvent) => {
  log.push({ kind: 'focus', id: (e.target as HTMLElement | null)?.id ?? '' });
};

/** Every announcement, in order, passed on to the real live regions as well. */
function RecordAnnouncements({ children }: { children: ReactNode }) {
  const real = useAnnouncer();
  const value = useMemo(
    () => ({
      announce: (text: string, politeness: Politeness = 'polite') => {
        log.push({ kind: 'say', text, politeness });
        real.announce(text, politeness);
      },
      clear: real.clear,
    }),
    [real],
  );
  return <AnnouncerContext.Provider value={value}>{children}</AnnouncerContext.Provider>;
}

/** The sentences handed to the announcer so far (of one politeness, when given), in order. */
const said = (politeness?: Politeness) => log.flatMap((e) => (e.kind === 'say' && (!politeness || e.politeness === politeness) ? [e.text] : []));
const timesSaid = (text: string, politeness?: Politeness) => said(politeness).filter((t) => t === text).length;

/** Lock provider with real state, so a test can lock the app (Ctrl+L) in the middle of a step. */
let lockApp: () => void = () => {};
function StatefulLock({ children }: { children: ReactNode }) {
  const [locked, setLocked] = useState(false);
  lockApp = () => setLocked(true);
  return <LockContext.Provider value={{ locked, restoredLocked: false, lock: () => setLocked(true), unlock: () => setLocked(false) }}>{children}</LockContext.Provider>;
}

function renderCard(options: { locale?: 'en' | 'he'; user?: UserProfile } = {}) {
  return renderWithProviders(
    <StatefulLock>
      <RecordAnnouncements>
        <DomainSection />
      </RecordAnnouncements>
    </StatefulLock>,
    { auth: 'authenticated', user: options.user ?? sampleOwner, locale: options.locale ?? 'en' },
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Helpers

const byId = (id: string) => document.getElementById(id) as HTMLElement;
/** Lets every pending answer and the renders after it settle. */
const settle = () => act(async () => new Promise<void>((r) => setTimeout(r, 20)));
/** Moves the fake clock on, with every answer and render on the way. */
const advance = (ms: number) =>
  act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
const reads = () => vi.mocked(api.server.domain.get).mock.calls.length;
const away = () => new ApiClientError(0, { code: 'OTHER', message: 'No connection to the diary server.' });

/** What document.visibilityState says in these tests. */
let visibility: DocumentVisibilityState = 'visible';
/** The page is hidden or shown again (visibilitychange). */
const setVisibility = (state: DocumentVisibilityState) =>
  act(async () => {
    visibility = state;
    document.dispatchEvent(new Event('visibilitychange'));
  });

/** A name of the domain (the domain itself, unless `overrides.name` says otherwise) in `state`, with its records. */
const nameIn = (state: ServerDomainState, overrides: Partial<ServerDomainName> = {}) => serverDomainNameFixture({ state, ...overrides });
/** The domain connected with www: the domain itself in `apex`, the www name in `www`. */
const connectedView = (apex: ServerDomainState = 'waitingDns', www: ServerDomainState = apex, overrides: Partial<ServerDomain> = {}) =>
  serverDomainConnectedFixture({ names: [nameIn(apex), nameIn(www, { name: WWW })], ...overrides });
/** Every name ready. */
const readyView = (overrides: Partial<ServerDomain> = {}) => connectedView('ready', 'ready', overrides);
/** The answer of a POST of the card. */
const result = (domain: ServerDomain, email: ServerDomainResult['email'] = null): ServerDomainResult => ({ domain, email });

/** The clock time and the long date of an ISO moment on this device, and both as the card writes another day. */
const clock = (iso: string) => formatClock(nowHHMM(new Date(iso)));
const longDate = (iso: string) => formatLongDate(toIsoDate(new Date(iso)));
const dateTime = (iso: string) => en('shell.format.dateTime', { date: longDate(iso), time: clock(iso) });
const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** The card's section once its first answer is on screen (the spinner gone). */
async function shownCard(): Promise<HTMLElement> {
  const heading = await screen.findByRole('heading', { level: 2, name: DMT.title });
  const section = heading.closest('section') as HTMLElement;
  await waitFor(() => expect(section.querySelector('.spinner')).toBeNull());
  return section;
}

/** The one paragraph of `container` whose whole text is `text` (a value isolated inside it included). */
function sentence(container: HTMLElement, text: string): HTMLElement {
  const found = Array.from(container.querySelectorAll('p')).filter((p) => p.textContent === text);
  expect(found, text).toHaveLength(1);
  return found[0];
}

/** The elements stand in this order in the page. */
function inOrder(...elements: Element[]) {
  for (let i = 1; i < elements.length; i++) {
    expect(elements[i - 1].compareDocumentPosition(elements[i]) & Node.DOCUMENT_POSITION_FOLLOWING, `element ${i}`).toBeTruthy();
  }
}

/**
 * Runs `step`, waits until the focus is on `focusId`, and checks that `message` was handed to the announcer (with
 * `politeness`) AFTER that move, and reached its live region: JAWS stops reading when the focus moves, so a sentence
 * said only before a later move is cut off.
 */
async function saidAfterFocus(message: string, focusId: string, politeness: Politeness, step: () => Promise<void>) {
  const start = log.length;
  await step();
  await waitFor(() => expect(byId(focusId)).toHaveFocus());
  await waitFor(() => {
    const entries = log.slice(start);
    const focusedAt = entries.findIndex((e) => e.kind === 'focus' && e.id === focusId);
    expect(focusedAt, `the focus on ${focusId}`).toBeGreaterThanOrEqual(0);
    const saidAt = entries.findIndex((e, i) => i > focusedAt && e.kind === 'say' && e.text === message && e.politeness === politeness);
    expect(saidAt, message).toBeGreaterThan(focusedAt);
  });
  await waitFor(() => expect(politeness === 'assertive' ? assertiveRegion() : politeRegion()).toHaveTextContent(message));
}

/** server-card.css as it is on disk (vitest does not load CSS: css: false). */
async function readCardCss(): Promise<string> {
  const load = (specifier: string) => import(/* @vite-ignore */ specifier);
  const { readFileSync } = (await load('node:fs')) as { readFileSync(file: string, encoding: 'utf8'): string };
  const { fileURLToPath } = (await load('node:url')) as { fileURLToPath(url: string): string };
  const { dirname, join } = (await load('node:path')) as { dirname(p: string): string; join(...parts: string[]): string };
  return readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'server-card.css'), 'utf8');
}

beforeAll(() => {
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => visibility });
});

afterAll(() => {
  delete (document as unknown as Record<string, unknown>).visibilityState;
});

beforeEach(() => {
  log = [];
  visibility = 'visible';
  document.addEventListener('focusin', onFocusIn);
  __resetDomainMemoryForTests();
  __resetConnectionForTests();
  setServerInfo({ ...hostedInfo });
  vi.mocked(platform.isTauri).mockReturnValue(false);
  vi.mocked(invoke).mockReset();
  vi.mocked(api.server.info).mockReset().mockResolvedValue({ ...hostedInfo });
  vi.mocked(api.server.getSettings).mockReset().mockResolvedValue({ ...ownerSettings });
  vi.mocked(api.server.domain.get).mockReset().mockImplementation(async () => serverDomainFixture());
  vi.mocked(api.server.domain.connect).mockReset();
  vi.mocked(api.server.domain.check).mockReset();
  vi.mocked(api.server.domain.remove).mockReset();
});

afterEach(() => {
  document.removeEventListener('focusin', onFocusIn);
  vi.useRealTimers();
  visibility = 'visible';
  __resetConnectionForTests();
});

// ---------------------------------------------------------------------------------------------------------------------

describe('helpers', () => {
  // The texts are worded in the current language; render.tsx pins Hebrew before every test.
  pinLocaleForTests('en');

  it('the zone file: one line per record with absolute names, the TTL and a CNAME target with its final dot; a record that could split a line is left out', () => {
    const records = recordsOf(connectedView());
    expect(records).toEqual([...serverDomainRecordsFixture('@'), ...serverDomainRecordsFixture('www')]);
    expect(ZONE_FILE_TTL).toBe(300);
    expect(zoneFileOf(DOMAIN, records)).toBe(
      'yourpersonaldiary.app.\t300\tIN\tA\t203.0.113.7\n' +
        'yourpersonaldiary.app.\t300\tIN\tAAAA\t2001:db8::7\n' +
        'www.yourpersonaldiary.app.\t300\tIN\tCNAME\tdiary-example.fly.dev.\n',
    );
    // A target that has its final dot keeps one.
    expect(zoneFileOf(DOMAIN, [{ type: 'CNAME', name: 'www', value: 'diary-example.fly.dev.' }])).toBe('www.yourpersonaldiary.app.\t300\tIN\tCNAME\tdiary-example.fly.dev.\n');
    // Anything that could start a second line, a comment or a field of its own is never written.
    const hostile: ServerDomainRecord[] = [
      { type: 'A', name: '@', value: '203.0.113.7\nevil.example. 300 IN A 198.51.100.1' },
      { type: 'A', name: '@ ; comment', value: '203.0.113.7' },
      { type: 'CNAME', name: 'www', value: 'evil.example. ; x' },
      { type: 'AAAA', name: '@', value: '' },
    ];
    expect(zoneFileOf(DOMAIN, hostile)).toBe('');
    expect(zoneFileOf(DOMAIN, [hostile[0], records[0]])).toBe('yourpersonaldiary.app.\t300\tIN\tA\t203.0.113.7\n');
    expect(zoneFileOf('evil.example\n', records)).toBe('');
    expect(zoneFileOf(DOMAIN, [])).toBe('');
  });

  it('the view: reading while the key or a name is not ready (on Fly.io only), where the focus starts, whether Fly.io may still hold the certificates, the problems that need the owner', () => {
    expect(needsPolling(serverDomainFixture())).toBe(false);
    expect(needsPolling(serverDomainFixture({ key: 'missing' }))).toBe(true);
    expect(needsPolling(serverDomainFixture({ key: 'refused' }))).toBe(true);
    expect(needsPolling(serverDomainFixture({ key: 'missing', onFly: false }))).toBe(false);
    expect(needsPolling(connectedView())).toBe(true);
    expect(needsPolling(connectedView('ready', 'issuing'))).toBe(true);
    expect(needsPolling(readyView())).toBe(false);

    expect(allReady(serverDomainFixture())).toBe(false);
    expect(allReady(connectedView('ready', 'issuing'))).toBe(false);
    expect(allReady(readyView())).toBe(true);

    expect(startTarget(serverDomainFixture({ onFly: false, key: 'missing' }))).toBe(DOMAIN_NOT_ON_FLY_ID);
    expect(startTarget(serverDomainFixture({ key: 'invalid' }))).toBe(DOMAIN_KEY_ID);
    expect(startTarget(connectedView('waitingDns', 'waitingDns', { key: 'refused' }))).toBe(DOMAIN_KEY_ID);
    expect(startTarget(serverDomainFixture())).toBe(DOMAIN_CONNECT_TITLE_ID);
    expect(startTarget(connectedView())).toBe(DOMAIN_STEP1_ID);
    expect(startTarget(readyView())).toBe(DOMAIN_WORKS_ID);

    expect(flyKept(serverDomainFixture())).toBe(false);
    expect(flyKept(serverDomainFixture({ fly: 'unavailable' }))).toBe(true);
    expect(flyKept(serverDomainFixture({ fly: 'changed' }))).toBe(true);
    expect(flyKept(serverDomainFixture({ key: 'refused' }))).toBe(true);
    expect(flyKept(serverDomainFixture({ key: 'missing' }))).toBe(true);
    // Off Fly.io the server makes no call at all, even when its view says key 'ready' and fly 'ok'.
    expect(flyKept(serverDomainFixture({ onFly: false }))).toBe(true);

    for (const state of ['proxied', 'wrongAddress', 'missingAaaa'] as const) expect(isProblem(nameIn(state)), state).toBe(true);
    expect(isProblem(nameIn('flyProblem', { problem: 'caa' }))).toBe(true);
    for (const state of ['waitingDns', 'issuing', 'ready', 'rateLimited', 'stalled', 'notApex', 'notAtFly'] as const) expect(isProblem(nameIn(state)), state).toBe(false);
    expect(isProblem(nameIn('flyProblem', { problem: 'other', flyText: 'Some words of Fly.io.' }))).toBe(false);
    expect(addressOf(DOMAIN)).toBe(ADDRESS);
  });

  it('"Fly.io did not answer" only while the card keeps asking about a connected domain; the records that come in a later view', () => {
    expect(flyUnavailableShown(connectedView('waitingDns', 'issuing', { fly: 'unavailable' }))).toBe(true);
    expect(flyUnavailableShown(connectedView('ready', 'issuing', { fly: 'unavailable' }))).toBe(true);
    expect(flyUnavailableShown(connectedView())).toBe(false);
    expect(flyUnavailableShown(connectedView('waitingDns', 'waitingDns', { fly: 'changed' }))).toBe(false);
    // No domain (after a Connect or a Remove that Fly.io did not answer), or every name ready: nothing is asked any more.
    expect(flyUnavailableShown(serverDomainFixture({ fly: 'unavailable' }))).toBe(false);
    expect(flyUnavailableShown(readyView({ fly: 'unavailable' }))).toBe(false);
    // The key not ready, or not on Fly.io: their own line says what to do.
    for (const key of ['missing', 'invalid', 'refused'] as const) expect(flyUnavailableShown(connectedView('waitingDns', 'waitingDns', { key, fly: 'unavailable' })), key).toBe(false);
    expect(flyUnavailableShown(connectedView('waitingDns', 'waitingDns', { onFly: false, fly: 'unavailable' }))).toBe(false);

    const noRecords = connectedView('waitingDns', 'waitingDns', { names: [nameIn('waitingDns', { records: [] }), nameIn('waitingDns', { name: WWW, records: [] })] });
    expect(recordsCame(noRecords, connectedView())).toBe(true);
    expect(recordsCame(noRecords, connectedView('issuing', 'proxied'))).toBe(true);
    expect(recordsCame(null, connectedView())).toBe(false);
    expect(recordsCame(connectedView(), connectedView())).toBe(false);
    expect(recordsCame(noRecords, noRecords)).toBe(false);
    expect(recordsCame(serverDomainFixture(), connectedView())).toBe(false);
    expect(recordsCame({ ...noRecords, domain: 'example.net' }, connectedView())).toBe(false);
  });

  it('"Check now" may ask Fly.io again as soon as one waiting name may be asked; otherwise it gives the earliest moment', () => {
    const now = new Date('2026-12-12T10:00:00.000Z');
    const later = '2026-12-12T10:05:00.000Z';
    const latest = '2026-12-12T10:09:00.000Z';
    const two = (apex: Partial<ServerDomainName>, www: Partial<ServerDomainName>) =>
      serverDomainConnectedFixture({ names: [nameIn('waitingDns', apex), nameIn('waitingDns', { name: WWW, ...www })] });
    expect(checkWaitUntil(connectedView(), now)).toBeNull();
    expect(checkWaitUntil(two({ nextCheckAt: latest }, { nextCheckAt: later }), now)).toBe(later);
    expect(checkWaitUntil(two({ nextCheckAt: latest }, { nextCheckAt: null }), now)).toBeNull();
    // A moment that has passed, and a name that is ready, do not hold "Check now" back.
    expect(checkWaitUntil(two({ nextCheckAt: '2026-12-12T09:59:00.000Z' }, { nextCheckAt: latest }), now)).toBeNull();
    expect(checkWaitUntil(two({ state: 'ready', nextCheckAt: null }, { nextCheckAt: latest }), now)).toBe(latest);
    expect(checkWaitUntil(readyView(), now)).toBeNull();
  });

  it('the sentence of each state, and one announcement per name: "{name}: {state}", with Fly.io\'s own words after an unknown problem', () => {
    expect(stateSentence(nameIn('waitingDns'))).toBe(en('settings.domain.state.waitingDns'));
    expect(stateSentence(nameIn('flyProblem', { problem: 'caa' }))).toBe(en('settings.domain.state.caa'));
    expect(stateSentence(nameIn('flyProblem', { problem: 'other', flyText: 'Some words of Fly.io.' }))).toBe(en('settings.domain.state.flyProblem'));
    // rateLimited always comes with `until`; without it, the nearest sentence (Fly.io goes on by itself).
    expect(stateSentence(nameIn('rateLimited', { until: null }))).toBe(en('settings.domain.state.issuing'));
    expect(nameAnnouncement(nameIn('issuing'))).toBe(`${DOMAIN}: ${en('settings.domain.state.issuing')}`);
    const flyText = 'The certificate could not be validated for an unknown reason.';
    expect(nameAnnouncement(nameIn('flyProblem', { name: WWW, problem: 'other', flyText }))).toBe(`${WWW}: ${en('settings.domain.state.flyProblem')} ${flyText}`);
    // A CAA record has its own sentence: Fly.io's words are not added.
    expect(nameAnnouncement(nameIn('flyProblem', { problem: 'caa', flyText }))).toBe(`${DOMAIN}: ${en('settings.domain.state.caa')}`);
  });

  it('times: the clock time alone for a moment of today, the date with it for another day', () => {
    const now = new Date(2026, 11, 12, 10, 0);
    const today = new Date(2026, 11, 12, 14, 30).toISOString();
    const tomorrow = new Date(2026, 11, 13, 16, 0).toISOString();
    expect(domainTime(today, now)).toBe(formatClock('14:30'));
    expect(domainTime(tomorrow, now)).toBe(`${formatLongDate('2026-12-13')} at ${formatClock('16:00')}`);
    expect(domainTime('not a time', now)).toBe('not a time');
  });
});

describe('who sees the card', () => {
  it('the hosted server\'s owner: the h2 "Domain" naming a region of its own, then the intro with the server\'s own address isolated left to right', async () => {
    renderCard();
    const section = await shownCard();
    const heading = within(section).getByRole('heading', { level: 2, name: DMT.title });
    expect(section).toHaveAttribute('id', DOMAIN_SECTION_ID);
    expect(section).toHaveAttribute('aria-labelledby', DOMAIN_TITLE_ID);
    expect(section).toHaveAccessibleName(DMT.title);
    expect(section).toHaveClass('server-card', 'domain-card');
    const intro = sentence(section, DMT.intro(HOST));
    const host = intro.querySelector('bdi');
    expect(host?.textContent).toBe(HOST);
    expect(host).toHaveAttribute('dir', 'ltr');
    expect(host).toHaveClass(DOMAIN_VALUE_CLASS);
    inOrder(heading, intro);
    expect(api.server.domain.get).toHaveBeenCalledTimes(1);
    expect(api.server.info).toHaveBeenCalledTimes(1);
  });

  it.each<[string, ServerInfo, ServerSettings]>([
    ['a local server', { ...hostedInfo, mode: undefined, publicUrl: undefined, isLocalRequest: true }, ownerSettings],
    ['another account of the hosted server', hostedInfo, { ...ownerSettings, isMailOwner: false, isServerOwner: false }],
    ['a server that does not send the flag', hostedInfo, { ...ownerSettings, isServerOwner: undefined }],
  ])('%s: no card, and the domain is never asked for', async (_label, info, settings) => {
    vi.mocked(api.server.info).mockResolvedValue({ ...info });
    vi.mocked(api.server.getSettings).mockResolvedValue({ ...settings });
    renderCard();
    await waitFor(() => expect(api.server.info).toHaveBeenCalled());
    await settle();
    await settle();
    expect(screen.queryByRole('heading', { name: DMT.title })).not.toBeInTheDocument();
    expect(api.server.domain.get).not.toHaveBeenCalled();
  });

  it('a 403 (a server without the Domain controller, or the owner changed meanwhile) hides the card, and nothing more is asked', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    vi.mocked(api.server.domain.get).mockRejectedValue(new ApiClientError(403, { code: 'FORBIDDEN', message: en('server.domain.unavailable') }));
    renderCard();
    await waitFor(() => expect(api.server.domain.get).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(screen.queryByRole('heading', { name: DMT.title })).not.toBeInTheDocument());
    await advance(3 * DOMAIN_POLL_MS);
    await setVisibility('hidden');
    await setVisibility('visible');
    expect(reads()).toBe(1);
    expect(said()).toEqual([]);
  });

  it('a 404 (a server from before the card): the title, the intro and one muted line; nothing more is asked', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    vi.mocked(api.server.domain.get).mockRejectedValue(new ApiClientError(404, { code: 'NOT_FOUND', message: 'Not found' }));
    renderCard();
    const section = await shownCard();
    const line = await waitFor(() => sentence(section, DMT.olderServer));
    expect(line).toHaveClass('text-muted');
    sentence(section, DMT.intro(HOST));
    expect(byId(DOMAIN_TROUBLE_ID)).toBeNull();
    expect(within(section).queryAllByRole('button')).toHaveLength(0);
    await advance(3 * DOMAIN_POLL_MS);
    expect(reads()).toBe(1);
  });
});

describe('the states, in the order they are tested', () => {
  it('1. not on Fly.io: one sentence and nothing else, even without a key', async () => {
    vi.mocked(api.server.domain.get).mockResolvedValue(serverDomainFixture({ onFly: false, key: 'missing', fly: 'unavailable' }));
    renderCard();
    const section = await shownCard();
    const line = await waitFor(() => sentence(section, DMT.notOnFly));
    expect(line).toHaveAttribute('id', DOMAIN_NOT_ON_FLY_ID);
    expect(line).toHaveAttribute('tabindex', '-1');
    expect(within(section).queryAllByRole('button')).toHaveLength(0);
    expect(within(section).queryByRole('heading', { level: 3 })).not.toBeInTheDocument();
    expect(section).not.toHaveTextContent(DMT.keyState('missing'));
    // What Fly.io answered means nothing for a server that does not run on it.
    expect(byId(DOMAIN_TROUBLE_ID)).toBeEmptyDOMElement();
  });

  it.each(['missing', 'invalid', 'refused'] as const)(
    '2. the key is %s: its sentence, the set-up line built in the app with the card\'s own label, button and description, then the paragraph about the key',
    async (key) => {
      vi.mocked(api.server.domain.get).mockResolvedValue(serverDomainFixture({ key }));
      const { user } = renderCard();
      const section = await shownCard();
      const line = await waitFor(() => sentence(section, DMT.keyState(key)));
      expect(line).toHaveAttribute('id', DOMAIN_KEY_ID);
      expect(line).toHaveAttribute('tabindex', '-1');
      const group = within(section).getByRole('group', { name: DMT.setupCommand });
      // The short instruction only: the risk is not read on every visit.
      expect(group).toHaveAccessibleDescription(DMT.keyHint);
      const code = group.querySelector('pre code');
      expect(code?.textContent).toBe(SETUP_LINE);
      expect(group.querySelector('pre')).toHaveAttribute('dir', 'ltr');
      const copy = within(group).getByRole('button', { name: DMT.copySetup });
      expect(copy).toHaveAttribute('id', DOMAIN_COPY_SETUP_ID);
      const risk = sentence(section, DMT.keyRisk);
      expect(group.contains(risk)).toBe(false);
      inOrder(line, group, risk);
      // Nothing else: no form and no step.
      expect(within(section).queryByRole('heading', { level: 3 })).not.toBeInTheDocument();
      expect(within(section).getAllByRole('button')).toEqual([copy]);
      // Copy gives the line itself.
      await user.click(copy);
      expect(await navigator.clipboard.readText()).toBe(SETUP_LINE);
    },
  );

  it('2. the line is built from the address the server reports as its own, never taken from the server: a hostile address gives the production line without -App', async () => {
    const info = { ...hostedInfo, publicUrl: 'https://evil.example/https://x.fly.dev";calc;"' };
    vi.mocked(api.server.info).mockResolvedValue(info);
    vi.mocked(api.server.domain.get).mockResolvedValue({ ...serverDomainFixture({ key: 'missing' }), command: 'calc' } as ServerDomain);
    renderCard();
    const section = await shownCard();
    const group = await within(section).findByRole('group', { name: DMT.setupCommand });
    expect(group.querySelector('code')?.textContent).toBe(PRODUCTION_LINE);
    expect(section).not.toHaveTextContent('calc');
  });

  it('3. no domain: "Connect a domain", the paragraph, then the form named by that heading - the name (left to right, no help of the keyboard), www checked, the password and Connect', async () => {
    renderCard();
    const section = await shownCard();
    const heading = await within(section).findByRole('heading', { level: 3, name: DMT.connectTitle });
    expect(heading).toHaveAttribute('id', DOMAIN_CONNECT_TITLE_ID);
    expect(heading).toHaveAttribute('tabindex', '-1');
    const before = sentence(section, DMT.before);
    const form = within(section).getByRole('form', { name: DMT.connectTitle });
    const name = within(form).getByRole('textbox', { name: DMT.name });
    expect(name).toHaveAttribute('id', DOMAIN_NAME_ID);
    expect(name).toHaveAccessibleDescription(DMT.nameHint);
    expect(name).toHaveAttribute('dir', 'ltr');
    expect(name).toHaveAttribute('inputmode', 'url');
    expect(name).toHaveAttribute('autocomplete', 'off');
    expect(name).toHaveAttribute('spellcheck', 'false');
    expect(name).toHaveAttribute('autocapitalize', 'none');
    expect(name).toHaveAttribute('autocorrect', 'off');
    expect(name).toHaveAttribute('aria-required', 'true');
    const www = within(form).getByRole('checkbox', { name: DMT.www });
    expect(www).toHaveAttribute('id', DOMAIN_WWW_ID);
    expect(www).toBeChecked();
    const password = byId(DOMAIN_PASSWORD_ID);
    expect(password).toHaveAccessibleName(SVT.password);
    expect(password).toHaveAttribute('type', 'password');
    expect(password).toHaveAttribute('autocomplete', 'current-password');
    const connect = within(form).getByRole('button', { name: DMT.connect });
    expect(connect).toHaveAttribute('id', DOMAIN_CONNECT_ID);
    expect(connect).toHaveAttribute('type', 'submit');
    inOrder(heading, before, form);
    inOrder(name, www, password, connect);
    expect(within(section).queryByRole('button', { name: DMT.remove })).not.toBeInTheDocument();
  });

  it('4. connected, not every name ready: step 1 (its heading, the records, the note on @, DNS only, the zone file), step 2 (the names in words, "Last checked at", "Check now"), then "Remove the domain"', async () => {
    const checkedAt = new Date(Date.now() - 60_000).toISOString();
    const earlier = new Date(Date.now() - 600_000).toISOString();
    vi.mocked(api.server.domain.get).mockResolvedValue(serverDomainConnectedFixture({ names: [nameIn('waitingDns', { checkedAt }), nameIn('issuing', { name: WWW, checkedAt: earlier })] }));
    renderCard();
    const section = await shownCard();
    const step1 = await within(section).findByRole('heading', { level: 3, name: DMT.step1Title });
    expect(step1).toHaveAttribute('id', DOMAIN_STEP1_ID);
    expect(step1).toHaveAttribute('tabindex', '-1');
    const part1 = within(section).getByRole('region', { name: DMT.step1Title });
    const part2 = within(section).getByRole('region', { name: DMT.step2Title });
    const intro1 = sentence(part1, DMT.step1Intro);
    const list = part1.querySelector('ol.domain-card__records') as HTMLElement;
    expect(within(list).getAllByRole('heading', { level: 4 }).map((h) => h.textContent)).toEqual([DMT.recordLabel(1, 3), DMT.recordLabel(2, 3), DMT.recordLabel(3, 3)]);
    const apex = sentence(part1, DMT.recordApex);
    const dnsOnly = sentence(part1, DMT.dnsOnly);
    const zone = within(part1).getByRole('button', { name: DMT.copyZone });
    expect(zone).toHaveAttribute('id', DOMAIN_COPY_ZONE_ID);
    inOrder(step1, intro1, list, apex, dnsOnly, zone);
    // With the records on screen, nothing says that they are still to come.
    expect(within(part1).queryByText(DMT.recordsPending)).not.toBeInTheDocument();

    const step2 = within(part2).getByRole('heading', { level: 3, name: DMT.step2Title });
    expect(step2).toHaveAttribute('id', DOMAIN_STEP2_ID);
    const intro2 = sentence(part2, DMT.step2Intro);
    const names = part2.querySelector('ul.domain-card__names') as HTMLElement;
    // The newest moment Fly.io was asked.
    const checked = sentence(part2, DMT.checkedAt(domainTime(checkedAt)));
    const check = within(part2).getByRole('button', { name: DMT.checkNow });
    expect(check).toHaveAttribute('id', DOMAIN_CHECK_ID);
    inOrder(step2, intro2, names, checked, check);

    const remove = within(section).getByRole('button', { name: DMT.remove });
    expect(remove).toHaveAttribute('id', DOMAIN_REMOVE_ID);
    expect(remove).toHaveAttribute('aria-haspopup', 'dialog');
    inOrder(part1, part2, remove);
    expect(part2.contains(remove)).toBe(false);
    expect(within(section).queryByRole('form')).not.toBeInTheDocument();
  });

  it('4. without www and before the first check: two records, and no "Last checked at"', async () => {
    vi.mocked(api.server.domain.get).mockResolvedValue(serverDomainConnectedFixture({ www: false, names: [nameIn('waitingDns')] }));
    renderCard();
    const section = await shownCard();
    const part1 = await within(section).findByRole('region', { name: DMT.step1Title });
    expect(within(part1).getAllByRole('heading', { level: 4 }).map((h) => h.textContent)).toEqual([DMT.recordLabel(1, 2), DMT.recordLabel(2, 2)]);
    expect(section).not.toHaveTextContent('Last checked at');
    expect(within(section).getByRole('button', { name: DMT.checkNow })).toBeInTheDocument();
  });

  it('4. before Fly.io gave the records: step 1 says so in place of an empty list - no record, no note on @, no zone file - then DNS only; step 2 and "Remove the domain" as always', async () => {
    vi.mocked(api.server.domain.get).mockResolvedValue(connectedView('waitingDns', 'waitingDns', { names: [nameIn('waitingDns', { records: [] }), nameIn('waitingDns', { name: WWW, records: [] })] }));
    renderCard();
    const section = await shownCard();
    const part1 = await within(section).findByRole('region', { name: DMT.step1Title });
    const step1 = within(part1).getByRole('heading', { level: 3, name: DMT.step1Title });
    const intro1 = sentence(part1, DMT.step1Intro);
    const pending = sentence(part1, DMT.recordsPending);
    expect(pending).toHaveAttribute('id', DOMAIN_RECORDS_PENDING_ID);
    const dnsOnly = sentence(part1, DMT.dnsOnly);
    inOrder(step1, intro1, pending, dnsOnly);
    expect(part1.querySelector('ol')).toBeNull();
    expect(within(part1).queryAllByRole('heading', { level: 4 })).toEqual([]);
    expect(within(part1).queryByText(DMT.recordApex)).not.toBeInTheDocument();
    expect(within(part1).queryByRole('button')).not.toBeInTheDocument();
    expect(within(section).getByRole('region', { name: DMT.step2Title })).toBeInTheDocument();
    expect(within(section).getByRole('button', { name: DMT.checkNow })).toBeInTheDocument();
    expect(within(section).getByRole('button', { name: DMT.remove })).toBeInTheDocument();
    // Shown, not said: the first view a card sees is said by nobody.
    expect(said()).toEqual([]);
  });

  it('5. every name ready: "Your domain works" with the address left to right, Copy, when a visit last came through the domain, the note, "Remove the domain"', async () => {
    const reachedAt = new Date(Date.now() - 5 * 60_000).toISOString();
    vi.mocked(api.server.domain.get).mockResolvedValue(readyView({ names: [nameIn('ready', { reachedAt }), nameIn('ready', { name: WWW })] }));
    const { user } = renderCard();
    const section = await shownCard();
    const works = await waitFor(() => sentence(section, DMT.works(ADDRESS)));
    expect(works).toHaveAttribute('id', DOMAIN_WORKS_ID);
    expect(works).toHaveAttribute('tabindex', '-1');
    const address = works.querySelector('span[dir="ltr"]');
    expect(address?.textContent).toBe(ADDRESS);
    expect(address).toHaveAttribute('translate', 'no');
    const copy = within(section).getByRole('button', { name: DMT.copyAddress });
    expect(copy).toHaveAttribute('id', DOMAIN_COPY_ADDRESS_ID);
    const reached = sentence(section, DMT.reached(domainTime(reachedAt)));
    const note = sentence(section, DMT.rootNote);
    const remove = within(section).getByRole('button', { name: DMT.remove });
    inOrder(works, copy, reached, note, remove);
    expect(within(section).queryByRole('heading', { level: 3 })).not.toBeInTheDocument();
    expect(within(section).queryByRole('button', { name: DMT.checkNow })).not.toBeInTheDocument();
    await user.click(copy);
    expect(await navigator.clipboard.readText()).toBe(ADDRESS);
  });

  it('6. trouble at the top, whatever the state: Fly.io did not answer (in the card\'s one polite live region); Fly.io answered in an unknown way (in a box)', async () => {
    vi.mocked(api.server.domain.get).mockResolvedValue(connectedView('issuing', 'issuing', { fly: 'unavailable' }));
    const first = renderCard();
    const section = await shownCard();
    const region = byId(DOMAIN_TROUBLE_ID);
    expect(region).toHaveAttribute('role', 'status');
    await waitFor(() => expect(region).toHaveTextContent(DMT.flyUnavailable));
    inOrder(sentence(section, DMT.intro(HOST)), region, within(section).getByRole('heading', { level: 3, name: DMT.step1Title }));
    expect(within(section).queryByText(DMT.flyChanged)).not.toBeInTheDocument();
    // The card's only live region.
    expect(section.querySelectorAll('[role="status"], [role="alert"], [aria-live]')).toHaveLength(1);
    first.unmount();

    vi.mocked(api.server.domain.get).mockResolvedValue(serverDomainFixture({ fly: 'changed' }));
    renderCard();
    const again = await shownCard();
    const box = (await within(again).findByText(DMT.flyChanged)).closest('.alert') as HTMLElement;
    expect(box).toHaveClass('alert--warning');
    expect(box).not.toHaveAttribute('role');
    expect(byId(DOMAIN_TROUBLE_ID)).toBeEmptyDOMElement();
    inOrder(box, within(again).getByRole('heading', { level: 3, name: DMT.connectTitle }));
  });

  it('6. "Fly.io did not answer ... The card keeps asking." stands only while the card keeps asking: never with no domain, with every name ready or with the key not ready', async () => {
    const views: Array<[string, ServerDomain]> = [
      ['no domain', serverDomainFixture({ fly: 'unavailable' })],
      ['every name ready', readyView({ fly: 'unavailable' })],
      ['the key refused', connectedView('waitingDns', 'waitingDns', { key: 'refused', fly: 'unavailable' })],
    ];
    for (const [what, view] of views) {
      vi.mocked(api.server.domain.get).mockResolvedValue(view);
      const mounted = renderCard();
      await shownCard();
      await settle();
      expect(byId(DOMAIN_TROUBLE_ID), what).toBeEmptyDOMElement();
      mounted.unmount();
    }
  });
});

describe('connecting a domain', () => {
  async function connectForm(): Promise<HTMLElement> {
    const section = await shownCard();
    await within(section).findByRole('form', { name: DMT.connectTitle });
    return section;
  }

  it('checks the form before sending, as the server checks it: the sentences at the fields, the count said, the focus on the first wrong field', async () => {
    const { user } = renderCard();
    const section = await connectForm();
    const name = byId(DOMAIN_NAME_ID);
    const password = byId(DOMAIN_PASSWORD_ID);
    const connect = within(section).getByRole('button', { name: DMT.connect });
    await user.click(connect);
    await waitFor(() => expect(name).toHaveFocus());
    expect(name).toHaveAttribute('aria-invalid', 'true');
    expect(name).toHaveAccessibleDescription(`${DMT.nameHint} ${DMT.nameError('empty')}`);
    expect(password).toHaveAttribute('aria-invalid', 'true');
    expect(password).toHaveAccessibleDescription(SVT.passwordMissing);
    await waitFor(() => expect(assertiveRegion()).toHaveTextContent(T.fixErrors(2)));
    expect(api.server.domain.connect).not.toHaveBeenCalled();

    // Each reason of the shared check has its own sentence (the password is typed now: one error, at the name).
    await user.type(password, PASSWORD);
    const cases: [string, DomainNameProblem][] = [
      ['דנה.app', 'latinOnly'],
      ['*.example.com', 'wildcard'],
      ['192.0.2.1', 'ip'],
      ['diary', 'oneWord'],
      ['my_diary.app', 'bad'],
      ['-diary.app', 'bad'],
      ['localhost', 'ours'],
      [HOST, 'ours'],
      ['my.example', 'ours'],
    ];
    for (const [typed, reason] of cases) {
      await user.clear(name);
      await user.type(name, typed);
      await user.click(connect);
      await waitFor(() => expect(name, typed).toHaveAccessibleDescription(`${DMT.nameHint} ${DMT.nameError(reason)}`));
      expect(name, typed).toHaveFocus();
      expect(password).not.toHaveAttribute('aria-invalid');
    }
    expect(api.server.domain.connect).not.toHaveBeenCalled();
  });

  it('only the domain name of what was typed is used: it is written into the field and said politely before sending; Connect says it is busy and is never disabled', async () => {
    let saidBeforeSending: string[] = [];
    let answer: (r: ServerDomainResult) => void = () => {};
    vi.mocked(api.server.domain.connect).mockImplementation(() => {
      saidBeforeSending = said('polite');
      return new Promise<ServerDomainResult>((resolve) => {
        answer = resolve;
      });
    });
    const { user } = renderCard();
    const section = await connectForm();
    await user.type(byId(DOMAIN_NAME_ID), 'HTTPS://www.YourPersonalDiary.app/about/');
    await user.type(byId(DOMAIN_PASSWORD_ID), PASSWORD);
    const connect = within(section).getByRole('button', { name: DMT.connect });
    await user.click(connect);
    await waitFor(() => expect(api.server.domain.connect).toHaveBeenCalledWith({ domain: DOMAIN, www: true, password: PASSWORD }));
    expect(byId(DOMAIN_NAME_ID)).toHaveValue(DOMAIN);
    expect(saidBeforeSending).toEqual([DMT.cleaned(DOMAIN)]);
    expect(connect).toHaveAttribute('aria-busy', 'true');
    expect(connect).not.toBeDisabled();
    await user.click(connect);
    expect(api.server.domain.connect).toHaveBeenCalledTimes(1);
    await act(async () => answer(result(connectedView(), 'sent')));
    await within(section).findByRole('heading', { level: 3, name: DMT.step1Title });
  });

  it('after Connect the form is gone: the focus goes to the heading of step 1, and only then "Fly.io now knows your domain" is said, with what happened to the notice e-mail (shown in the card, C.11)', async () => {
    vi.mocked(api.server.domain.connect).mockResolvedValue(result(serverDomainConnectedFixture({ www: false, names: [nameIn('waitingDns')] }), 'sent'));
    const { user } = renderCard();
    const section = await connectForm();
    await user.type(byId(DOMAIN_NAME_ID), DOMAIN);
    await user.click(within(section).getByRole('checkbox', { name: DMT.www }));
    await user.type(byId(DOMAIN_PASSWORD_ID), PASSWORD);
    const spoken = joinAnnouncements(DMT.connectedNow, emailOutcome('sent'));
    await saidAfterFocus(spoken, DOMAIN_STEP1_ID, 'polite', async () => {
      await user.click(within(section).getByRole('button', { name: DMT.connect }));
    });
    expect(api.server.domain.connect).toHaveBeenCalledWith({ domain: DOMAIN, www: false, password: PASSWORD });
    expect(within(section).queryByRole('form')).not.toBeInTheDocument();
    expect(within(section).getAllByRole('heading', { level: 4 }).map((h) => h.textContent)).toEqual([DMT.recordLabel(1, 2), DMT.recordLabel(2, 2)]);
    // The e-mail's outcome stands in the card; "Fly.io now knows your domain" is said only (C.9).
    expect(byId(DOMAIN_RESULT_ID)).toHaveTextContent(emailOutcome('sent'));
    expect(within(section).queryByText(DMT.connectedNow)).not.toBeInTheDocument();
    // The answer is the view: nothing more is read for it, and no name's state is said on top of it.
    expect(api.server.domain.get).toHaveBeenCalledTimes(1);
    expect(timesSaid(spoken)).toBe(1);
    expect(said().some((t) => t.startsWith(`${DOMAIN}:`))).toBe(false);
  });

  it('after a Connect whose answer has no records yet (Fly.io did not answer the read after it): step 1 says so in place of the list, and that sentence - not "add the records below" - is said after the focus moved; "Fly.io now knows your domain" is said, once, when the records come', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const noRecords = connectedView('waitingDns', 'waitingDns', { names: [nameIn('waitingDns', { records: [] }), nameIn('waitingDns', { name: WWW, records: [] })] });
    vi.mocked(api.server.domain.connect).mockResolvedValue(result(noRecords, 'sent'));
    const { user } = renderCard();
    const section = await connectForm();
    // The reads after Connect bring the records.
    vi.mocked(api.server.domain.get).mockResolvedValue(connectedView());
    await user.type(byId(DOMAIN_NAME_ID), DOMAIN);
    await user.type(byId(DOMAIN_PASSWORD_ID), PASSWORD);
    await saidAfterFocus(joinAnnouncements(DMT.recordsPending, emailOutcome('sent')), DOMAIN_STEP1_ID, 'polite', async () => {
      await user.click(within(section).getByRole('button', { name: DMT.connect }));
    });
    const part1 = within(section).getByRole('region', { name: DMT.step1Title });
    sentence(part1, DMT.recordsPending);
    expect(part1.querySelector('ol')).toBeNull();
    expect(said().some((text) => text.includes(DMT.connectedNow))).toBe(false);

    // The next read brings the records: they take the sentence's place, and what to do with them is said with them.
    await advance(DOMAIN_POLL_MS + 1_000);
    await waitFor(() => expect(politeRegion()).toHaveTextContent(DMT.connectedNow));
    expect(within(part1).queryByText(DMT.recordsPending)).not.toBeInTheDocument();
    expect(within(part1).getAllByRole('heading', { level: 4 })).toHaveLength(3);
    expect(within(part1).getByRole('button', { name: DMT.copyZone })).toBeInTheDocument();
    await advance(DOMAIN_POLL_MS);
    expect(timesSaid(DMT.connectedNow)).toBe(1);
    expect(timesSaid(joinAnnouncements(DMT.recordsPending, emailOutcome('sent')))).toBe(1);
  });

  it('after Connect, an e-mail that could not be sent is said and shown as well', async () => {
    vi.mocked(api.server.domain.connect).mockResolvedValue(result(serverDomainConnectedFixture({ www: false, names: [nameIn('waitingDns')] }), 'notConfigured'));
    const { user } = renderCard();
    const section = await connectForm();
    await user.type(byId(DOMAIN_NAME_ID), DOMAIN);
    await user.click(within(section).getByRole('checkbox', { name: DMT.www }));
    await user.type(byId(DOMAIN_PASSWORD_ID), PASSWORD);
    await saidAfterFocus(joinAnnouncements(DMT.connectedNow, emailOutcome('notConfigured')), DOMAIN_STEP1_ID, 'polite', async () => {
      await user.click(within(section).getByRole('button', { name: DMT.connect }));
    });
    expect(byId(DOMAIN_RESULT_ID)).toHaveTextContent(emailOutcome('notConfigured'));
  });

  it('Fly.io did not take the www name: a warning under the heading of step 1, said after "Fly.io now knows your domain"', async () => {
    vi.mocked(api.server.domain.connect).mockResolvedValue(result(connectedView('waitingDns', 'notAtFly'), 'sent'));
    const { user } = renderCard();
    const section = await connectForm();
    await user.type(byId(DOMAIN_NAME_ID), DOMAIN);
    await user.type(byId(DOMAIN_PASSWORD_ID), PASSWORD);
    await saidAfterFocus(joinAnnouncements(joinAnnouncements(DMT.connectedNow, DMT.wwwFailed), emailOutcome('sent')), DOMAIN_STEP1_ID, 'polite', async () => {
      await user.click(within(section).getByRole('button', { name: DMT.connect }));
    });
    const part1 = within(section).getByRole('region', { name: DMT.step1Title });
    const warning = within(part1).getByText(DMT.wwwFailed).closest('.alert') as HTMLElement;
    expect(warning).toHaveClass('alert--warning');
    inOrder(byId(DOMAIN_STEP1_ID), warning, sentence(part1, DMT.step1Intro));
    const part2 = within(section).getByRole('region', { name: DMT.step2Title });
    expect(within(part2).getAllByRole('listitem')[1]).toHaveTextContent(DMT.state('notAtFly'));
  });

  it('the server refuses the name: its sentence at the field, said as it is, and the focus there (Enter in the password field)', async () => {
    const ours = en('server.domain.name.ours');
    vi.mocked(api.server.domain.connect).mockRejectedValue(new ApiClientError(400, { code: 'VALIDATION', message: ours, field: 'domain' }));
    const { user } = renderCard();
    await connectForm();
    await user.type(byId(DOMAIN_NAME_ID), 'diary.example.org');
    await user.type(byId(DOMAIN_PASSWORD_ID), `${PASSWORD}{Enter}`);
    await waitFor(() => expect(byId(DOMAIN_NAME_ID)).toHaveAccessibleDescription(`${DMT.nameHint} ${ours}`));
    await waitFor(() => expect(byId(DOMAIN_NAME_ID)).toHaveFocus());
    await waitFor(() => expect(assertiveRegion()).toHaveTextContent(ours));
    expect(byId(DOMAIN_NAME_ID)).toHaveValue('diary.example.org');
    expect(api.server.domain.get).toHaveBeenCalledTimes(1);
  });

  it('a wrong password: the field is emptied, the sentence is at it and said, and the focus is there', async () => {
    const wrong = en('server.site.wrongPassword');
    vi.mocked(api.server.domain.connect).mockRejectedValue(new ApiClientError(400, { code: 'WRONG_PASSWORD', message: wrong, field: 'password' }));
    const { user } = renderCard();
    const section = await connectForm();
    await user.type(byId(DOMAIN_NAME_ID), DOMAIN);
    await user.type(byId(DOMAIN_PASSWORD_ID), 'wrong-password');
    await user.click(within(section).getByRole('button', { name: DMT.connect }));
    await waitFor(() => expect(byId(DOMAIN_PASSWORD_ID)).toHaveAccessibleDescription(wrong));
    expect(byId(DOMAIN_PASSWORD_ID)).toHaveValue('');
    await waitFor(() => expect(byId(DOMAIN_PASSWORD_ID)).toHaveFocus());
    await waitFor(() => expect(assertiveRegion()).toHaveTextContent(wrong));
    expect(byId(DOMAIN_NAME_ID)).toHaveValue(DOMAIN);
    expect(api.server.domain.get).toHaveBeenCalledTimes(1);
  });

  it('a refusal that belongs to no field: said in the card, then the view again without a sound; when a domain was connected meanwhile (another device), the focus goes to step 1 and the sentence is said after the move', async () => {
    const already = en('server.domain.already');
    vi.mocked(api.server.domain.connect).mockRejectedValue(new ApiClientError(409, { code: 'FORBIDDEN', message: already }));
    vi.mocked(api.server.domain.get).mockResolvedValueOnce(serverDomainFixture()).mockResolvedValue(connectedView());
    const { user } = renderCard();
    const section = await connectForm();
    await user.type(byId(DOMAIN_NAME_ID), DOMAIN);
    await user.type(byId(DOMAIN_PASSWORD_ID), PASSWORD);
    await saidAfterFocus(already, DOMAIN_STEP1_ID, 'assertive', async () => {
      await user.click(within(section).getByRole('button', { name: DMT.connect }));
    });
    const error = byId(DOMAIN_ERROR_ID);
    expect(error).toHaveTextContent(already);
    expect(error).toHaveClass('alert--error');
    expect(error).not.toHaveAttribute('role');
    expect(api.server.domain.get).toHaveBeenCalledTimes(2);
    // The second read is quiet: no name is announced for it.
    expect(said().some((t) => t.startsWith(`${DOMAIN}:`) || t.startsWith(`${WWW}:`))).toBe(false);
  });

  it('a refusal while nothing changed (Fly.io did not answer): said in the card, the form and its focus stay', async () => {
    const flyUnavailable = en('server.domain.flyUnavailable');
    vi.mocked(api.server.domain.connect).mockRejectedValue(new ApiClientError(503, { code: 'OTHER', message: flyUnavailable }));
    const { user } = renderCard();
    const section = await connectForm();
    await user.type(byId(DOMAIN_NAME_ID), DOMAIN);
    await user.type(byId(DOMAIN_PASSWORD_ID), PASSWORD);
    const connect = within(section).getByRole('button', { name: DMT.connect });
    await user.click(connect);
    await waitFor(() => expect(byId(DOMAIN_ERROR_ID)).toHaveTextContent(flyUnavailable));
    await waitFor(() => expect(assertiveRegion()).toHaveTextContent(flyUnavailable));
    await waitFor(() => expect(api.server.domain.get).toHaveBeenCalledTimes(2));
    await settle();
    expect(connect).toHaveFocus();
    expect(byId(DOMAIN_NAME_ID)).toHaveValue(DOMAIN);
    expect(timesSaid(flyUnavailable, 'assertive')).toBe(1);
  });

  it('locking the app empties the password of the form', async () => {
    const { user } = renderCard();
    await connectForm();
    await user.type(byId(DOMAIN_NAME_ID), DOMAIN);
    await user.type(byId(DOMAIN_PASSWORD_ID), PASSWORD);
    act(() => lockApp());
    await waitFor(() => expect(byId(DOMAIN_PASSWORD_ID)).toHaveValue(''));
    expect(byId(DOMAIN_NAME_ID)).toHaveValue(DOMAIN);
  });
});

describe('the records at Cloudflare', () => {
  it('each record is a group named "Record n of count" with every field of Cloudflare\'s form in its order; the values left to right; Proxy status and TTL in Cloudflare\'s English, without a Copy button', async () => {
    vi.mocked(api.server.domain.get).mockResolvedValue(connectedView());
    renderCard();
    const section = await shownCard();
    const part1 = await within(section).findByRole('region', { name: DMT.step1Title });
    const groups = within(part1).getAllByRole('group');
    const expected = [
      { type: 'A', name: '@', label: DMT.recordIpv4, value: '203.0.113.7' },
      { type: 'AAAA', name: '@', label: DMT.recordIpv6, value: '2001:db8::7' },
      { type: 'CNAME', name: 'www', label: DMT.recordTarget, value: 'diary-example.fly.dev' },
    ];
    expect(groups).toHaveLength(3);
    groups.forEach((group, i) => {
      const n = i + 1;
      expect(group).toHaveAccessibleName(DMT.recordLabel(n, 3));
      expect(within(group).getByRole('heading', { level: 4 })).toHaveAttribute('id', `${DOMAIN_RECORD_ID}-${n}`);
      expect(group.parentElement?.tagName).toBe('LI');
      expect(group.parentElement?.parentElement?.tagName).toBe('OL');
      const terms = Array.from(group.querySelectorAll('dt')).map((dt) => dt.textContent);
      expect(terms).toEqual([DMT.recordType, DMT.recordName, expected[i].label, DMT.recordProxy, DMT.recordTtl]);
      const values = Array.from(group.querySelectorAll('dd > span'));
      expect(values.map((v) => v.textContent)).toEqual([expected[i].type, expected[i].name, expected[i].value, PROXY_DNS_ONLY, TTL_AUTO]);
      for (const value of values) {
        expect(value).toHaveAttribute('dir', 'ltr');
        expect(value).toHaveAttribute('translate', 'no');
      }
      for (const value of values.slice(0, 3)) expect(value).toHaveClass(DOMAIN_VALUE_CLASS);
      expect(values[3]).toHaveAttribute('lang', 'en');
      expect(values[4]).toHaveAttribute('lang', 'en');
      const buttons = within(group).getAllByRole('button');
      expect(buttons).toHaveLength(2);
      expect(buttons[0]).toHaveAccessibleName(DMT.copyName(n));
      expect(buttons[1]).toHaveAccessibleName(DMT.copyValue(n));
    });
    expect(PROXY_DNS_ONLY).toBe('DNS only');
    expect(TTL_AUTO).toBe('Auto');
  });

  it('every button of the card has its own name; a copy writes the value, is said politely and shown without a second announcement; the zone file holds every record; a copy that fails is said assertively', async () => {
    vi.mocked(api.server.domain.get).mockResolvedValue(connectedView());
    const { user } = renderCard();
    const section = await shownCard();
    await within(section).findByRole('region', { name: DMT.step1Title });
    const names = within(section).getAllByRole('button').map((b) => b.textContent?.trim());
    expect(names).toHaveLength(9);
    expect(new Set(names).size).toBe(names.length);

    await user.click(within(section).getByRole('button', { name: DMT.copyValue(2) }));
    expect(await navigator.clipboard.readText()).toBe('2001:db8::7');
    await waitFor(() => expect(politeRegion()).toHaveTextContent(DMT.copied));
    const [toast] = await screen.findAllByTestId('toast');
    expect(toast).toHaveTextContent(DMT.copied);
    expect(toast).not.toHaveAttribute('role');
    await user.click(within(section).getByRole('button', { name: DMT.copyName(3) }));
    expect(await navigator.clipboard.readText()).toBe('www');
    await user.click(within(section).getByRole('button', { name: DMT.copyZone }));
    expect(await navigator.clipboard.readText()).toBe(
      'yourpersonaldiary.app.\t300\tIN\tA\t203.0.113.7\n' +
        'yourpersonaldiary.app.\t300\tIN\tAAAA\t2001:db8::7\n' +
        'www.yourpersonaldiary.app.\t300\tIN\tCNAME\tdiary-example.fly.dev.\n',
    );
    expect(timesSaid(DMT.copied, 'polite')).toBe(3);

    // Both ways of copying fail (the Clipboard API rejects, the old fallback reports false).
    const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new DOMException('Denied', 'NotAllowedError'));
    const hadExecCommand = Object.prototype.hasOwnProperty.call(document, 'execCommand');
    const original = document.execCommand;
    Object.defineProperty(document, 'execCommand', { value: vi.fn(() => false), configurable: true, writable: true });
    try {
      await user.click(within(section).getByRole('button', { name: DMT.copyValue(1) }));
      expect(writeText).toHaveBeenCalledWith('203.0.113.7');
      await waitFor(() => expect(assertiveRegion()).toHaveTextContent(DMT.copyFailed));
      expect(timesSaid(DMT.copyFailed, 'assertive')).toBe(1);
    } finally {
      writeText.mockRestore();
      if (hadExecCommand) Object.defineProperty(document, 'execCommand', { value: original, configurable: true, writable: true });
      else delete (document as unknown as Record<string, unknown>).execCommand;
    }
  });

  it('no text of the card names a colour of Cloudflare\'s cloud: Proxy status is named by its words (English and Hebrew)', async () => {
    vi.mocked(api.server.domain.get).mockResolvedValue(connectedView('proxied', 'waitingDns'));
    renderCard();
    const section = await shownCard();
    await within(section).findByRole('region', { name: DMT.step1Title });
    const colour = /\b(orange|grey|gray|cloud)\b/i;
    expect(section.textContent).not.toMatch(colour);
    const { getCatalog } = await import('@shared/i18n');
    for (const [key, text] of Object.entries(getCatalog('en')).filter(([k]) => k.startsWith('settings.domain.'))) expect(text, key).not.toMatch(colour);
    for (const [key, text] of Object.entries(getCatalog('he')).filter(([k]) => k.startsWith('settings.domain.'))) expect(text, key).not.toMatch(/כתום|אפור|ענן/);
  });
});

describe('the state of each name', () => {
  it('one item per name: a mark for the eye only, the name isolated left to right (<bdi>), its state in words on a line of its own', async () => {
    vi.mocked(api.server.domain.get).mockResolvedValue(connectedView('issuing', 'waitingDns'));
    renderCard();
    const section = await shownCard();
    const part2 = await within(section).findByRole('region', { name: DMT.step2Title });
    const items = within(part2).getAllByRole('listitem');
    expect(items).toHaveLength(2);
    const expected = [
      [DOMAIN, 'issuing'],
      [WWW, 'waitingDns'],
    ] as const;
    items.forEach((item, i) => {
      const [name, state] = expected[i];
      const bdi = item.querySelector('bdi');
      expect(bdi?.textContent).toBe(name);
      expect(bdi).toHaveAttribute('dir', 'ltr');
      expect(bdi).toHaveAttribute('translate', 'no');
      expect(item.querySelector('p.domain-card__state')?.textContent).toBe(DMT.state(state));
      expect(item.querySelector('.domain-card__mark')).toHaveAttribute('aria-hidden', 'true');
      expect(item).toHaveClass(`domain-card__name--${state}`);
      expect(item.querySelector('.domain-card__fly-text')).toBeNull();
    });
    expect(items[0].querySelector('.domain-card__mark')?.textContent).not.toBe(items[1].querySelector('.domain-card__mark')?.textContent);
  });

  it.each<[string, Partial<ServerDomainName>, () => string]>([
    ['waitingDns', { state: 'waitingDns' }, () => DMT.state('waitingDns')],
    ['proxied', { state: 'proxied' }, () => DMT.state('proxied')],
    ['wrongAddress', { state: 'wrongAddress' }, () => DMT.state('wrongAddress')],
    ['missingAaaa', { state: 'missingAaaa' }, () => DMT.state('missingAaaa')],
    ['issuing', { state: 'issuing' }, () => DMT.state('issuing')],
    ['stalled', { state: 'stalled' }, () => DMT.state('stalled')],
    ['notApex', { state: 'notApex' }, () => DMT.state('notApex')],
    ['notAtFly', { state: 'notAtFly' }, () => DMT.state('notAtFly')],
    ['flyProblem with a CAA record', { state: 'flyProblem', problem: 'caa' }, () => DMT.caa],
  ])('%s: its sentence', async (_label, overrides, text) => {
    vi.mocked(api.server.domain.get).mockResolvedValue(serverDomainConnectedFixture({ names: [nameIn('waitingDns', overrides), nameIn('ready', { name: WWW })] }));
    renderCard();
    const section = await shownCard();
    const part2 = await within(section).findByRole('region', { name: DMT.step2Title });
    const [item] = within(part2).getAllByRole('listitem');
    expect(item.querySelector('p.domain-card__state')?.textContent).toBe(text());
    expect(item.querySelector('.domain-card__fly-text')).toBeNull();
  });

  it('a problem Fly.io reports in its own words: the sentence, then those English words marked as English', async () => {
    const flyText = 'The certificate could not be validated for an unknown reason.';
    vi.mocked(api.server.domain.get).mockResolvedValue(serverDomainConnectedFixture({ names: [nameIn('flyProblem', { problem: 'other', flyText }), nameIn('waitingDns', { name: WWW })] }));
    renderCard();
    const section = await shownCard();
    const part2 = await within(section).findByRole('region', { name: DMT.step2Title });
    const [item] = within(part2).getAllByRole('listitem');
    const state = item.querySelector('p.domain-card__state') as HTMLElement;
    expect(state.textContent).toBe(DMT.state('flyProblem'));
    const words = item.querySelector('p.domain-card__fly-text') as HTMLElement;
    expect(words.textContent).toBe(flyText);
    expect(words).toHaveAttribute('lang', 'en');
    expect(words).toHaveAttribute('dir', 'ltr');
    inOrder(state, words);
  });
});

describe('times', () => {
  // A Saturday morning in December, on this device's clock.
  const NOW = new Date(2026, 11, 12, 10, 0);
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    vi.setSystemTime(NOW);
  });

  it('a moment of today is its clock time alone; one of another day carries its date (Let\'s Encrypt\'s wait 30 hours ahead, an old visit)', async () => {
    const checkedAt = new Date(2026, 11, 12, 9, 45).toISOString();
    const until = new Date(2026, 11, 13, 16, 0).toISOString();
    const reachedAt = new Date(2026, 11, 10, 18, 5).toISOString();
    vi.mocked(api.server.domain.get).mockResolvedValue(serverDomainConnectedFixture({ names: [nameIn('rateLimited', { until, checkedAt }), nameIn('issuing', { name: WWW, checkedAt })] }));
    const first = renderCard();
    const section = await shownCard();
    const part2 = await within(section).findByRole('region', { name: DMT.step2Title });
    const [item] = within(part2).getAllByRole('listitem');
    expect(item.querySelector('p.domain-card__state')?.textContent).toBe(en('settings.domain.state.rateLimited', { time: dateTime(until) }));
    expect(dateTime(until)).toContain(longDate(until));
    expect(dateTime(until)).toContain(clock(until));
    sentence(part2, en('settings.domain.checkedAt', { time: clock(checkedAt) }));
    first.unmount();

    __resetDomainMemoryForTests();
    vi.mocked(api.server.domain.get).mockResolvedValue(readyView({ names: [nameIn('ready', { reachedAt }), nameIn('ready', { name: WWW })] }));
    renderCard();
    const again = await shownCard();
    await waitFor(() => sentence(again, en('settings.domain.reached', { time: dateTime(reachedAt) })));
  });

  it('"Check now" too early says the moment Fly.io can be asked again, with its date when that is another day', async () => {
    const nextCheckAt = new Date(2026, 11, 13, 0, 30).toISOString();
    vi.mocked(api.server.domain.get).mockResolvedValue(serverDomainConnectedFixture({ names: [nameIn('waitingDns', { nextCheckAt }), nameIn('waitingDns', { name: WWW, nextCheckAt })] }));
    const { user } = renderCard();
    const section = await shownCard();
    await user.click(await within(section).findByRole('button', { name: DMT.checkNow }));
    await waitFor(() => expect(politeRegion()).toHaveTextContent(en('settings.domain.checkWait', { time: dateTime(nextCheckAt) })));
    expect(api.server.domain.check).not.toHaveBeenCalled();
  });
});

describe('"Check now"', () => {
  it('is never disabled; too early for every waiting name, it says when Fly.io can be asked again, sends nothing and keeps the focus', async () => {
    const later = new Date(Date.now() + 10 * 60_000).toISOString();
    const latest = new Date(Date.now() + 20 * 60_000).toISOString();
    vi.mocked(api.server.domain.get).mockResolvedValue(serverDomainConnectedFixture({ names: [nameIn('waitingDns', { nextCheckAt: latest }), nameIn('waitingDns', { name: WWW, nextCheckAt: later })] }));
    const { user } = renderCard();
    const section = await shownCard();
    const check = await within(section).findByRole('button', { name: DMT.checkNow });
    expect(check).not.toBeDisabled();
    expect(check).not.toHaveAttribute('aria-disabled');
    await user.click(check);
    await waitFor(() => expect(politeRegion()).toHaveTextContent(DMT.checkWait(domainTime(later))));
    expect(api.server.domain.check).not.toHaveBeenCalled();
    expect(check).toHaveFocus();
    expect(timesSaid(DMT.checkWait(domainTime(later)), 'polite')).toBe(1);
  });

  it('asks Fly.io when a waiting name may be asked: busy while it runs (never disabled), then "nothing changed" politely; the focus stays on it', async () => {
    let answer: (r: ServerDomainResult) => void = () => {};
    vi.mocked(api.server.domain.get).mockResolvedValue(connectedView());
    vi.mocked(api.server.domain.check).mockImplementation(
      () =>
        new Promise<ServerDomainResult>((resolve) => {
          answer = resolve;
        }),
    );
    const { user } = renderCard();
    const section = await shownCard();
    const check = await within(section).findByRole('button', { name: DMT.checkNow });
    await user.click(check);
    await waitFor(() => expect(api.server.domain.check).toHaveBeenCalledTimes(1));
    expect(check).toHaveAttribute('aria-busy', 'true');
    expect(check).not.toBeDisabled();
    await user.click(check);
    expect(api.server.domain.check).toHaveBeenCalledTimes(1);
    await act(async () => answer(result(connectedView())));
    await waitFor(() => expect(politeRegion()).toHaveTextContent(DMT.noChange));
    expect(check).toHaveFocus();
    expect(check).not.toHaveAttribute('aria-busy');
    expect(timesSaid(DMT.noChange)).toBe(1);
  });

  it('the new states it brings are said: a name\'s progress politely, a problem that needs the owner assertively', async () => {
    vi.mocked(api.server.domain.get).mockResolvedValue(connectedView());
    vi.mocked(api.server.domain.check).mockResolvedValueOnce(result(connectedView('issuing'))).mockResolvedValueOnce(result(connectedView('issuing', 'proxied')));
    const { user } = renderCard();
    const section = await shownCard();
    const check = await within(section).findByRole('button', { name: DMT.checkNow });
    await user.click(check);
    const issuing = (name: string) => DMT.statusAnnounce(name, DMT.state('issuing'));
    await waitFor(() => expect(politeRegion()).toHaveTextContent(joinAnnouncements(issuing(DOMAIN), issuing(WWW))));
    expect(said('polite')).toEqual([issuing(DOMAIN), issuing(WWW)]);
    await user.click(check);
    const proxied = DMT.statusAnnounce(WWW, DMT.state('proxied'));
    await waitFor(() => expect(assertiveRegion()).toHaveTextContent(proxied));
    expect(said('assertive')).toEqual([proxied]);
    const items = within(within(section).getByRole('region', { name: DMT.step2Title })).getAllByRole('listitem');
    expect(items[1]).toHaveTextContent(DMT.state('proxied'));
  });

  it('a polite change and a problem in the same answer are said as one assertive message: the problem never cuts off the progress', async () => {
    vi.mocked(api.server.domain.get).mockResolvedValue(connectedView());
    vi.mocked(api.server.domain.check).mockResolvedValue(result(connectedView('issuing', 'proxied')));
    const { user } = renderCard();
    const section = await shownCard();
    await user.click(await within(section).findByRole('button', { name: DMT.checkNow }));
    const issuing = DMT.statusAnnounce(DOMAIN, DMT.state('issuing'));
    const proxied = DMT.statusAnnounce(WWW, DMT.state('proxied'));
    // Both lines in the assertive region, in the order of the names, and nothing in the polite one to be cut off.
    await waitFor(() => expect(assertiveRegion()).toHaveTextContent(joinAnnouncements(issuing, proxied)));
    expect(said('assertive')).toEqual([issuing, proxied]);
    expect(said('polite')).toEqual([]);
    expect(politeRegion()).toBeEmptyDOMElement();
  });

  it('the last name becomes ready while the focus is on it: the button goes, the focus moves to "Your domain works", and that line is said after the move', async () => {
    vi.mocked(api.server.domain.get).mockResolvedValue(connectedView('ready', 'issuing'));
    vi.mocked(api.server.domain.check).mockResolvedValue(result(readyView()));
    const { user } = renderCard();
    const section = await shownCard();
    const check = await within(section).findByRole('button', { name: DMT.checkNow });
    await saidAfterFocus(DMT.works(ADDRESS), DOMAIN_WORKS_ID, 'polite', async () => {
      await user.click(check);
    });
    expect(timesSaid(DMT.works(ADDRESS))).toBe(1);
    // Instead of the names' "ready", one by one.
    expect(said().some((t) => t.includes(DMT.state('ready')))).toBe(false);
  });
});

describe('the reading chain', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
  });

  it('reads 30 s after the previous ANSWER, never two at once (a late answer moves the next read on), and stops when every name is ready', async () => {
    let inFlight = 0;
    let most = 0;
    const answers: { view: ServerDomain; delay: number }[] = [
      { view: connectedView(), delay: 0 },
      { view: connectedView('issuing', 'waitingDns'), delay: 10_000 },
      { view: connectedView('ready', 'issuing'), delay: 0 },
      { view: readyView(), delay: 0 },
    ];
    vi.mocked(api.server.domain.get).mockImplementation(() => {
      const next = answers.shift() ?? { view: readyView(), delay: 0 };
      inFlight += 1;
      most = Math.max(most, inFlight);
      return new Promise<ServerDomain>((resolve) => {
        const done = () => {
          inFlight -= 1;
          resolve(next.view);
        };
        if (next.delay) setTimeout(done, next.delay);
        else done();
      });
    });
    renderCard();
    await shownCard();
    expect(reads()).toBe(1);
    await advance(DOMAIN_POLL_MS - 5_000);
    expect(reads()).toBe(1);
    await advance(6_000);
    expect(reads()).toBe(2);
    // The second answer comes 10 s later: the next read is 30 s after it, not 30 s after the question.
    await advance(DOMAIN_POLL_MS);
    expect(reads()).toBe(2);
    await advance(4_000);
    expect(reads()).toBe(2);
    // 30 s after that late answer: the third read.
    await advance(6_000);
    expect(reads()).toBe(3);
    await advance(DOMAIN_POLL_MS);
    expect(reads()).toBe(4);
    await waitFor(() => expect(byId(DOMAIN_WORKS_ID)).not.toBeNull());
    // Every name ready: nothing more is read.
    await advance(3 * DOMAIN_POLL_MS);
    expect(reads()).toBe(4);
    expect(most).toBe(1);
  });

  it('pauses while the page is hidden, and reads once at once when it is shown again - never while a read is on its way', async () => {
    vi.mocked(api.server.domain.get).mockResolvedValue(connectedView());
    renderCard();
    await shownCard();
    expect(reads()).toBe(1);
    await setVisibility('hidden');
    await advance(3 * DOMAIN_POLL_MS);
    expect(reads()).toBe(1);
    await setVisibility('visible');
    expect(reads()).toBe(2);
    // The chain goes on from that read.
    await advance(DOMAIN_POLL_MS - 5_000);
    expect(reads()).toBe(2);
    await advance(6_000);
    expect(reads()).toBe(3);

    // A read on its way: hidden and shown again asks nothing more; the chain goes on after its answer.
    let finish: (view: ServerDomain) => void = () => {};
    vi.mocked(api.server.domain.get).mockImplementationOnce(
      () =>
        new Promise<ServerDomain>((resolve) => {
          finish = resolve;
        }),
    );
    await advance(DOMAIN_POLL_MS);
    expect(reads()).toBe(4);
    await setVisibility('hidden');
    await setVisibility('visible');
    expect(reads()).toBe(4);
    await act(async () => finish(connectedView()));
    await advance(DOMAIN_POLL_MS + 1_000);
    expect(reads()).toBe(5);
  });

  it('a failed read keeps the last view and says the server does not answer (the network, a proxy\'s 502); the chain goes on, and the next answer takes the line away', async () => {
    vi.mocked(api.server.domain.get)
      .mockResolvedValueOnce(connectedView())
      .mockRejectedValueOnce(away())
      .mockRejectedValueOnce(new ApiClientError(502, { code: 'OTHER', message: 'Bad gateway' }, { fromServer: false }))
      .mockResolvedValue(connectedView('issuing', 'waitingDns'));
    renderCard();
    const section = await shownCard();
    const step1 = await within(section).findByRole('heading', { level: 3, name: DMT.step1Title });
    await advance(DOMAIN_POLL_MS + 1_000);
    expect(reads()).toBe(2);
    await waitFor(() => expect(byId(DOMAIN_TROUBLE_ID)).toHaveTextContent(DMT.notAnswering));
    expect(within(section).getByRole('heading', { level: 3, name: DMT.step1Title })).toBe(step1);
    await advance(DOMAIN_POLL_MS);
    expect(reads()).toBe(3);
    expect(byId(DOMAIN_TROUBLE_ID)).toHaveTextContent(DMT.notAnswering);
    await advance(DOMAIN_POLL_MS);
    expect(reads()).toBe(4);
    await waitFor(() => expect(byId(DOMAIN_TROUBLE_ID)).toBeEmptyDOMElement());
    expect(within(section).getByRole('heading', { level: 3, name: DMT.step1Title })).toBe(step1);
    // The line is said by the card's live region (always there); the announcer says only the change of the name.
    expect(said()).toEqual([DMT.statusAnnounce(DOMAIN, DMT.state('issuing'))]);
  });

  it('the first read fails through the network: no error, the line that the server does not answer, and the chain goes on until it answers', async () => {
    vi.mocked(api.server.domain.get).mockRejectedValueOnce(away()).mockResolvedValue(serverDomainFixture({ key: 'missing' }));
    renderCard();
    const section = await shownCard();
    await waitFor(() => expect(byId(DOMAIN_TROUBLE_ID)).toHaveTextContent(DMT.notAnswering));
    expect(within(section).queryByRole('alert')).not.toBeInTheDocument();
    expect(within(section).queryAllByRole('button')).toHaveLength(0);
    await advance(DOMAIN_POLL_MS + 1_000);
    await waitFor(() => expect(byId(DOMAIN_KEY_ID)).toHaveTextContent(DMT.keyState('missing')));
    expect(byId(DOMAIN_TROUBLE_ID)).toBeEmptyDOMElement();
    // The first view the owner's card sees is on screen: nothing is said about it.
    expect(said()).toEqual([]);
  });

  it('the first read fails otherwise: the error and "Try again" (no reading meanwhile); Try again reads, and the focus goes to the start of the view', async () => {
    vi.mocked(api.server.domain.get).mockRejectedValueOnce(new ApiClientError(500, { code: 'IO', message: 'The server could not read the domain.' })).mockResolvedValue(serverDomainFixture());
    const { user } = renderCard();
    const section = await shownCard();
    const alert = await within(section).findByRole('alert');
    expect(alert).toHaveTextContent('The server could not read the domain.');
    // Its name holds the card's title (the owner page can show another "Try again"), and its own text first.
    const retry = within(section).getByRole('button', { name: `${T.retry} ${DMT.title}` });
    expect(retry).toHaveAttribute('id', DOMAIN_RETRY_ID);
    expect(retry).toHaveAttribute('aria-labelledby', `${DOMAIN_RETRY_ID} ${DOMAIN_TITLE_ID}`);
    expect(within(section).queryByRole('button', { name: T.retry })).not.toBeInTheDocument();
    await advance(2 * DOMAIN_POLL_MS);
    expect(reads()).toBe(1);
    await user.click(retry);
    await waitFor(() => expect(byId(DOMAIN_CONNECT_TITLE_ID)).toHaveFocus());
    expect(reads()).toBe(2);
    expect(within(section).queryByRole('alert')).not.toBeInTheDocument();
  });

  it('"Try again" that fails through the network: the error and its button stay, with the focus, the trouble line says the server does not answer, and the card asks again by itself; its answer takes the focus to the start of the view', async () => {
    vi.mocked(api.server.domain.get)
      .mockRejectedValueOnce(new ApiClientError(500, { code: 'IO', message: 'The server could not read the domain.' }))
      .mockRejectedValueOnce(away())
      .mockRejectedValueOnce(away())
      .mockResolvedValue(serverDomainFixture());
    const { user } = renderCard();
    const section = await shownCard();
    const retry = await within(section).findByRole('button', { name: `${T.retry} ${DMT.title}` });
    await user.click(retry);
    await waitFor(() => expect(reads()).toBe(2));
    await waitFor(() => expect(byId(DOMAIN_TROUBLE_ID)).toHaveTextContent(DMT.notAnswering));
    expect(within(section).getByRole('button', { name: `${T.retry} ${DMT.title}` })).toBe(retry);
    expect(retry).toHaveFocus();
    expect(within(section).getByRole('alert')).toHaveTextContent('The server could not read the domain.');
    // The line appeared, so its live region says it; the announcer says nothing.
    expect(said()).toEqual([]);
    // Pressed again while the line is already there: the region would stay silent, so the announcer says it.
    await user.click(retry);
    await waitFor(() => expect(reads()).toBe(3));
    await waitFor(() => expect(said('polite')).toEqual([DMT.notAnswering]));
    expect(retry).toHaveFocus();
    // "The card keeps asking": the next read comes DOMAIN_POLL_MS after that failure, by itself.
    await advance(DOMAIN_POLL_MS - 5_000);
    expect(reads()).toBe(3);
    await advance(6_000);
    expect(reads()).toBe(4);
    // "Try again" went away with the error: the focus goes to the start of the view.
    await waitFor(() => expect(byId(DOMAIN_CONNECT_TITLE_ID)).toHaveFocus());
    expect(byId(DOMAIN_TROUBLE_ID)).toBeEmptyDOMElement();
    expect(within(section).queryByRole('alert')).not.toBeInTheDocument();
    expect(within(section).queryByRole('button', { name: `${T.retry} ${DMT.title}` })).not.toBeInTheDocument();
    // The key is ready and no domain is connected: nothing more is asked.
    await advance(3 * DOMAIN_POLL_MS);
    expect(reads()).toBe(4);
  });

  it('a 401 stops the chain (the app shows the sign-in); the view stays', async () => {
    vi.mocked(api.server.domain.get).mockResolvedValueOnce(connectedView()).mockRejectedValue(new ApiClientError(401, { code: 'UNAUTHORIZED', message: 'Sign in again.' }));
    renderCard();
    const section = await shownCard();
    await within(section).findByRole('heading', { level: 3, name: DMT.step1Title });
    await advance(DOMAIN_POLL_MS + 1_000);
    expect(reads()).toBe(2);
    await advance(3 * DOMAIN_POLL_MS);
    await setVisibility('hidden');
    await setVisibility('visible');
    expect(reads()).toBe(2);
    expect(within(section).getByRole('heading', { level: 3, name: DMT.step1Title })).toBeInTheDocument();
    expect(byId(DOMAIN_TROUBLE_ID)).toBeEmptyDOMElement();
  });

  it('a 403 while the card waits hides it, and nothing more is asked', async () => {
    vi.mocked(api.server.domain.get).mockResolvedValueOnce(connectedView()).mockRejectedValue(new ApiClientError(403, { code: 'FORBIDDEN', message: en('server.domain.unavailable') }));
    renderCard();
    const section = await shownCard();
    await within(section).findByRole('heading', { level: 3, name: DMT.step1Title });
    await advance(DOMAIN_POLL_MS + 1_000);
    await waitFor(() => expect(screen.queryByRole('heading', { name: DMT.title })).not.toBeInTheDocument());
    await advance(3 * DOMAIN_POLL_MS);
    expect(reads()).toBe(2);
  });

  it('nothing is read while nothing is awaited: the key ready and no domain', async () => {
    renderCard();
    await shownCard();
    await advance(3 * DOMAIN_POLL_MS);
    await setVisibility('hidden');
    await setVisibility('visible');
    expect(reads()).toBe(1);
  });
});

describe('announcements', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
  });

  it('one polite announcement per change of a name; a read that changed nothing says nothing', async () => {
    vi.mocked(api.server.domain.get)
      .mockResolvedValueOnce(connectedView())
      .mockResolvedValueOnce(connectedView())
      .mockResolvedValueOnce(connectedView('issuing', 'waitingDns'))
      .mockResolvedValueOnce(connectedView('issuing', 'waitingDns'))
      .mockResolvedValue(connectedView('issuing', 'issuing'));
    renderCard();
    await shownCard();
    await advance(DOMAIN_POLL_MS + 1_000);
    expect(reads()).toBe(2);
    expect(said()).toEqual([]);
    await advance(DOMAIN_POLL_MS);
    const apex = DMT.statusAnnounce(DOMAIN, DMT.state('issuing'));
    await waitFor(() => expect(politeRegion()).toHaveTextContent(apex));
    await advance(DOMAIN_POLL_MS);
    await advance(DOMAIN_POLL_MS);
    const www = DMT.statusAnnounce(WWW, DMT.state('issuing'));
    await waitFor(() => expect(politeRegion()).toHaveTextContent(www));
    await advance(DOMAIN_POLL_MS);
    expect(reads()).toBe(6);
    expect(said('polite')).toEqual([apex, www]);
    expect(said('assertive')).toEqual([]);
  });

  it('a problem that needs the owner is said assertively the first time it appears for a name, and not again while it stays', async () => {
    const caa = serverDomainConnectedFixture({ names: [nameIn('flyProblem', { problem: 'caa' }), nameIn('wrongAddress', { name: WWW })] });
    vi.mocked(api.server.domain.get)
      .mockResolvedValueOnce(connectedView())
      .mockResolvedValueOnce(connectedView('proxied', 'waitingDns'))
      .mockResolvedValueOnce(connectedView('proxied', 'waitingDns'))
      .mockResolvedValueOnce(connectedView('proxied', 'wrongAddress'))
      .mockResolvedValue(caa);
    renderCard();
    await shownCard();
    await advance(DOMAIN_POLL_MS + 1_000);
    await waitFor(() => expect(assertiveRegion()).toHaveTextContent(DMT.statusAnnounce(DOMAIN, DMT.state('proxied'))));
    for (let i = 0; i < 4; i++) await advance(DOMAIN_POLL_MS);
    expect(reads()).toBe(6);
    expect(said('assertive')).toEqual([
      DMT.statusAnnounce(DOMAIN, DMT.state('proxied')),
      DMT.statusAnnounce(WWW, DMT.state('wrongAddress')),
      DMT.statusAnnounce(DOMAIN, DMT.caa),
    ]);
    expect(said('polite')).toEqual([]);
  });

  it('the key refused while the card is open: the focus goes to the key\'s sentence (the element it was on is gone), which is said assertively after the move', async () => {
    vi.mocked(api.server.domain.get).mockResolvedValueOnce(connectedView()).mockResolvedValue(connectedView('waitingDns', 'waitingDns', { key: 'refused' }));
    renderCard();
    const section = await shownCard();
    const check = await within(section).findByRole('button', { name: DMT.checkNow });
    act(() => check.focus());
    await saidAfterFocus(DMT.keyState('refused'), DOMAIN_KEY_ID, 'assertive', async () => {
      await advance(DOMAIN_POLL_MS + 1_000);
    });
    await advance(DOMAIN_POLL_MS);
    expect(reads()).toBe(3);
    expect(timesSaid(DMT.keyState('refused'))).toBe(1);
    expect(said('polite')).toEqual([]);
  });

  it('the records come in a later read (Fly.io did not answer the read after Connect): "Fly.io now knows your domain. Next, add the records below" is said with them, once', async () => {
    const noRecords = connectedView('waitingDns', 'waitingDns', { names: [nameIn('waitingDns', { records: [] }), nameIn('waitingDns', { name: WWW, records: [] })] });
    vi.mocked(api.server.domain.get).mockResolvedValueOnce(noRecords).mockResolvedValueOnce(noRecords).mockResolvedValue(connectedView());
    renderCard();
    const section = await shownCard();
    expect(within(section).queryByRole('button', { name: DMT.copyZone })).not.toBeInTheDocument();
    await advance(DOMAIN_POLL_MS + 1_000);
    expect(said()).toEqual([]);
    await advance(DOMAIN_POLL_MS);
    await waitFor(() => expect(politeRegion()).toHaveTextContent(DMT.connectedNow));
    expect(within(section).getByRole('button', { name: DMT.copyZone })).toBeInTheDocument();
    await advance(2 * DOMAIN_POLL_MS);
    expect(reads()).toBe(5);
    expect(said()).toEqual([DMT.connectedNow]);
  });
});

describe('the focus, and the sentence said after it moved', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
  });

  it('the key becomes ready while the focus is on "Copy the domain key line": the focus goes to "Connect a domain", then "The domain key is ready." is said, once', async () => {
    vi.mocked(api.server.domain.get).mockResolvedValueOnce(serverDomainFixture({ key: 'missing' })).mockResolvedValue(serverDomainFixture());
    const { user } = renderCard();
    await shownCard();
    const copy = await screen.findByRole('button', { name: DMT.copySetup });
    await user.click(copy);
    expect(copy).toHaveFocus();
    await saidAfterFocus(DMT.keyReadyNow, DOMAIN_CONNECT_TITLE_ID, 'polite', async () => {
      await advance(DOMAIN_POLL_MS + 1_000);
    });
    await advance(3 * DOMAIN_POLL_MS);
    expect(timesSaid(DMT.keyReadyNow)).toBe(1);
    // The key ready and no domain: nothing more is read.
    expect(reads()).toBe(2);
  });

  it('the key becomes ready while the focus is elsewhere on the page: the focus stays there, and the sentence is said', async () => {
    vi.mocked(api.server.domain.get).mockResolvedValueOnce(serverDomainFixture({ key: 'missing' })).mockResolvedValue(serverDomainFixture());
    renderCard();
    await shownCard();
    await screen.findByRole('button', { name: DMT.copySetup });
    const outside = document.createElement('button');
    outside.textContent = 'Another card';
    document.body.appendChild(outside);
    try {
      act(() => outside.focus());
      await advance(DOMAIN_POLL_MS + 1_000);
      await screen.findByRole('heading', { level: 3, name: DMT.connectTitle });
      await waitFor(() => expect(politeRegion()).toHaveTextContent(DMT.keyReadyNow));
      expect(outside).toHaveFocus();
      expect(timesSaid(DMT.keyReadyNow)).toBe(1);
    } finally {
      outside.remove();
    }
  });

  it('a key made again while a domain is connected: the focus goes to step 1, then the sentence', async () => {
    vi.mocked(api.server.domain.get).mockResolvedValueOnce(connectedView('waitingDns', 'waitingDns', { key: 'refused' })).mockResolvedValue(connectedView());
    renderCard();
    await shownCard();
    act(() => byId(DOMAIN_KEY_ID).focus());
    await saidAfterFocus(DMT.keyReadyNow, DOMAIN_STEP1_ID, 'polite', async () => {
      await advance(DOMAIN_POLL_MS + 1_000);
    });
  });

  it('the last name becomes ready through a read while the focus is on "Check now": the focus moves to "Your domain works", which is said after the move', async () => {
    vi.mocked(api.server.domain.get).mockResolvedValueOnce(connectedView('ready', 'issuing')).mockResolvedValue(readyView());
    renderCard();
    const section = await shownCard();
    const check = await within(section).findByRole('button', { name: DMT.checkNow });
    act(() => check.focus());
    await saidAfterFocus(DMT.works(ADDRESS), DOMAIN_WORKS_ID, 'polite', async () => {
      await advance(DOMAIN_POLL_MS + 1_000);
    });
    expect(timesSaid(DMT.works(ADDRESS))).toBe(1);
  });

  it('the domain removed on another device while the focus is on "Check now": the button is gone, and the focus goes to "Connect a domain", where JAWS reads it', async () => {
    vi.mocked(api.server.domain.get).mockResolvedValueOnce(connectedView()).mockResolvedValue(serverDomainFixture());
    renderCard();
    const section = await shownCard();
    const check = await within(section).findByRole('button', { name: DMT.checkNow });
    act(() => check.focus());
    await advance(DOMAIN_POLL_MS + 1_000);
    await waitFor(() => expect(byId(DOMAIN_CONNECT_TITLE_ID)).toHaveFocus());
    expect(check).not.toBeInTheDocument();
    // The heading is read where the focus is: nothing else is said.
    expect(said()).toEqual([]);
    // No domain: nothing more is read.
    await advance(3 * DOMAIN_POLL_MS);
    expect(reads()).toBe(2);
  });

  it('the key gone after a restart while the focus is in step 2: the focus goes to the key\'s sentence; with the focus elsewhere on the page it stays there', async () => {
    const keyGone = connectedView('waitingDns', 'waitingDns', { key: 'missing' });
    vi.mocked(api.server.domain.get).mockResolvedValueOnce(connectedView()).mockResolvedValue(keyGone);
    const first = renderCard();
    const section = await shownCard();
    act(() => within(section).getByRole('button', { name: DMT.checkNow }).focus());
    await advance(DOMAIN_POLL_MS + 1_000);
    await waitFor(() => expect(byId(DOMAIN_KEY_ID)).toHaveFocus());
    first.unmount();

    __resetDomainMemoryForTests();
    vi.mocked(api.server.domain.get).mockReset().mockResolvedValueOnce(connectedView()).mockResolvedValue(keyGone);
    renderCard();
    await shownCard();
    const outside = document.createElement('button');
    outside.textContent = 'Another card';
    document.body.appendChild(outside);
    try {
      act(() => outside.focus());
      await advance(DOMAIN_POLL_MS + 1_000);
      await waitFor(() => expect(byId(DOMAIN_KEY_ID)).toBeInTheDocument());
      await settle();
      expect(outside).toHaveFocus();
    } finally {
      outside.remove();
    }
  });
});

describe('memory across a remount', () => {
  it('the first view the owner\'s card ever sees is said by nobody; mounted again, the card says once what it did not see and nothing it said already', async () => {
    vi.mocked(api.server.domain.get).mockResolvedValue(serverDomainFixture({ key: 'missing' }));
    const first = renderCard();
    await screen.findByRole('button', { name: DMT.copySetup });
    await settle();
    expect(said()).toEqual([]);
    first.unmount();

    // The key was made while the owner was on another page.
    vi.mocked(api.server.domain.get).mockResolvedValue(serverDomainFixture());
    const second = renderCard();
    await screen.findByRole('heading', { level: 3, name: DMT.connectTitle });
    await waitFor(() => expect(timesSaid(DMT.keyReadyNow)).toBe(1));
    second.unmount();

    // Nothing new: silent.
    const third = renderCard();
    await screen.findByRole('heading', { level: 3, name: DMT.connectTitle });
    await settle();
    expect(said()).toEqual([DMT.keyReadyNow]);
    third.unmount();

    // A domain connected from another device meanwhile: each name's state, once.
    vi.mocked(api.server.domain.get).mockResolvedValue(connectedView('waitingDns', 'issuing'));
    renderCard();
    await screen.findByRole('heading', { level: 3, name: DMT.step1Title });
    await waitFor(() => expect(said()).toHaveLength(3));
    expect(said('polite')).toEqual([DMT.keyReadyNow, DMT.statusAnnounce(DOMAIN, DMT.state('waitingDns')), DMT.statusAnnounce(WWW, DMT.state('issuing'))]);
  });

  it('another account signs in on this device: nothing of the first account\'s memory is used', async () => {
    vi.mocked(api.server.domain.get).mockResolvedValue(serverDomainFixture({ key: 'missing' }));
    const first = renderCard();
    await screen.findByRole('button', { name: DMT.copySetup });
    await settle();
    first.unmount();

    vi.mocked(api.server.domain.get).mockResolvedValue(serverDomainFixture());
    renderCard({ user: { ...sampleOwner, id: 'u2', username: 'noa' } });
    await screen.findByRole('heading', { level: 3, name: DMT.connectTitle });
    await settle();
    expect(said()).toEqual([]);
  });
});

describe('removing the domain', () => {
  it('a dialog with the password: the domain isolated in its message, then the note; Cancel gives the focus back; without a password nothing is asked', async () => {
    vi.mocked(api.server.domain.get).mockResolvedValue(readyView());
    const { user } = renderCard();
    const section = await shownCard();
    const remove = await within(section).findByRole('button', { name: DMT.remove });
    await user.click(remove);
    const dialog = await screen.findByRole('dialog', { name: DMT.removeTitle });
    const message = sentence(dialog, DMT.removeMessage(DOMAIN));
    const isolated = message.querySelector('bdi');
    expect(isolated?.textContent).toBe(DOMAIN);
    expect(isolated).toHaveAttribute('dir', 'ltr');
    const note = sentence(dialog, DMT.removeNote);
    inOrder(message, note);
    expect(dialog).toHaveAccessibleDescription(new RegExp(escapeRegExp(DMT.removeNote)));
    await user.click(within(dialog).getByRole('button', { name: T.cancel }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await waitFor(() => expect(remove).toHaveFocus());

    await user.click(remove);
    const again = await screen.findByRole('dialog', { name: DMT.removeTitle });
    const confirm = within(again).getByRole('button', { name: DMT.removeConfirm });
    const password = within(again).getByLabelText(new RegExp(`^${escapeRegExp(T.password)}`));
    await user.click(confirm);
    await waitFor(() => expect(password).toHaveAccessibleDescription(SVT.passwordMissing));
    await waitFor(() => expect(within(again).getByTestId('live-region-assertive')).toHaveTextContent(SVT.passwordMissing));
    expect(api.server.domain.remove).not.toHaveBeenCalled();
  });

  it('a wrong password is said in the dialog, which stays (the view read again, quietly); the right one removes the domain: the result line takes the focus and is said, with the e-mail\'s outcome, after the move', async () => {
    const wrong = en('server.site.wrongPassword');
    vi.mocked(api.server.domain.get).mockResolvedValue(readyView());
    vi.mocked(api.server.domain.remove)
      .mockRejectedValueOnce(new ApiClientError(400, { code: 'WRONG_PASSWORD', message: wrong, field: 'password' }))
      .mockResolvedValueOnce(result(serverDomainFixture(), 'sent'));
    const { user } = renderCard();
    const section = await shownCard();
    await user.click(await within(section).findByRole('button', { name: DMT.remove }));
    const dialog = await screen.findByRole('dialog', { name: DMT.removeTitle });
    const password = within(dialog).getByLabelText(new RegExp(`^${escapeRegExp(T.password)}`));
    await user.type(password, 'wrong-password');
    await user.click(within(dialog).getByRole('button', { name: DMT.removeConfirm }));
    await waitFor(() => expect(password).toHaveAccessibleDescription(wrong));
    expect(api.server.domain.remove).toHaveBeenLastCalledWith({ password: 'wrong-password' });
    await waitFor(() => expect(api.server.domain.get).toHaveBeenCalledTimes(2));
    expect(screen.getByRole('dialog', { name: DMT.removeTitle })).toBe(dialog);

    await user.clear(password);
    await user.type(password, PASSWORD);
    const lines = joinAnnouncements(DMT.removed, emailOutcome('sent'));
    await saidAfterFocus(lines, DOMAIN_RESULT_ID, 'polite', async () => {
      await user.click(within(dialog).getByRole('button', { name: DMT.removeConfirm }));
    });
    expect(api.server.domain.remove).toHaveBeenLastCalledWith({ password: PASSWORD });
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    const line = byId(DOMAIN_RESULT_ID);
    expect(line).toHaveAttribute('tabindex', '-1');
    expect(line).not.toHaveAttribute('role');
    sentence(line, DMT.removed);
    sentence(line, emailOutcome('sent'));
    // The empty form follows it.
    inOrder(line, within(section).getByRole('heading', { level: 3, name: DMT.connectTitle }));
    expect(timesSaid(lines)).toBe(1);
    expect(byId(DOMAIN_REMOVE_ID)).toBeNull();
  });

  it('Fly.io could not delete the certificates (it did not answer, or the key was gone): the result says so', async () => {
    vi.mocked(api.server.domain.get).mockResolvedValue(connectedView());
    vi.mocked(api.server.domain.remove).mockResolvedValue(result(serverDomainFixture({ fly: 'unavailable' }), 'notConfigured'));
    const { user } = renderCard();
    const section = await shownCard();
    await user.click(await within(section).findByRole('button', { name: DMT.remove }));
    const dialog = await screen.findByRole('dialog', { name: DMT.removeTitle });
    await user.type(within(dialog).getByLabelText(new RegExp(`^${escapeRegExp(T.password)}`)), PASSWORD);
    await saidAfterFocus(joinAnnouncements(DMT.removedFlyKept, emailOutcome('notConfigured')), DOMAIN_RESULT_ID, 'polite', async () => {
      await user.click(within(dialog).getByRole('button', { name: DMT.removeConfirm }));
    });
    sentence(byId(DOMAIN_RESULT_ID), DMT.removedFlyKept);
    // The result line says what Fly.io did not do; the card asks nothing more, so it never says it keeps asking.
    await settle();
    expect(byId(DOMAIN_TROUBLE_ID)).toBeEmptyDOMElement();
    expect(section).not.toHaveTextContent(DMT.flyUnavailable);
  });

  it('nothing left to remove (removed on another device): the dialog closes, the sentence stays in the card, and the focus goes to "Connect a domain"', async () => {
    const none = en('server.domain.none');
    vi.mocked(api.server.domain.get).mockResolvedValueOnce(readyView()).mockResolvedValue(serverDomainFixture());
    vi.mocked(api.server.domain.remove).mockRejectedValue(new ApiClientError(409, { code: 'FORBIDDEN', message: none }));
    const { user } = renderCard();
    const section = await shownCard();
    await user.click(await within(section).findByRole('button', { name: DMT.remove }));
    const dialog = await screen.findByRole('dialog', { name: DMT.removeTitle });
    await user.type(within(dialog).getByLabelText(new RegExp(`^${escapeRegExp(T.password)}`)), PASSWORD);
    await saidAfterFocus(none, DOMAIN_CONNECT_TITLE_ID, 'assertive', async () => {
      await user.click(within(dialog).getByRole('button', { name: DMT.removeConfirm }));
    });
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(byId(DOMAIN_ERROR_ID)).toHaveTextContent(none);
  });

  it('locking the app closes the dialog (it holds the password) without asking the server', async () => {
    vi.mocked(api.server.domain.get).mockResolvedValue(readyView());
    const { user } = renderCard();
    const section = await shownCard();
    const remove = await within(section).findByRole('button', { name: DMT.remove });
    await user.click(remove);
    const dialog = await screen.findByRole('dialog', { name: DMT.removeTitle });
    await user.type(within(dialog).getByLabelText(new RegExp(`^${escapeRegExp(T.password)}`)), PASSWORD);
    act(() => lockApp());
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(api.server.domain.remove).not.toHaveBeenCalled();
    expect(within(section).getByRole('button', { name: DMT.remove })).toBe(remove);
  });
});

describe('phone width', () => {
  it('server-card.css puts each field of a record under its label below 30rem, lets values wrap anywhere and sets no width; the card uses those classes', async () => {
    const css = await readCardCss();
    const phone = [...css.matchAll(/@media \(max-width: 30rem\) \{([\s\S]*?)\n\}/g)].map((m) => m[1]);
    expect(phone.some((block) => /\.domain-card__fields \{[^}]*grid-template-columns: minmax\(0, 1fr\);/.test(block))).toBe(true);
    expect(css).toMatch(/\.domain-card__value \{[^}]*overflow-wrap: anywhere;/);
    expect(css).toMatch(/\.domain-card__record \{[^}]*min-width: 0;/);
    expect(css).toMatch(/\.domain-card__fields dd \{[^}]*flex-wrap: wrap;/);
    expect(css).toMatch(/\.domain-card__trouble:empty \{[^}]*clip-path: inset\(50%\);/);
    // No fixed width anywhere (the trouble line's 1px while it is empty is the way .visually-hidden hides).
    expect(css).not.toMatch(/\.domain-card__(?!trouble)[^{]*\{[^}]*\b(?:min-|max-)?(?:width|inline-size):\s*\d+px/);
    // Never hidden with display: none, which would take the live region away.
    expect(css).not.toMatch(/\.domain-card__trouble[^{]*\{[^}]*display:\s*none/);

    vi.mocked(api.server.domain.get).mockResolvedValue(connectedView());
    renderCard();
    const section = await shownCard();
    const part1 = await within(section).findByRole('region', { name: DMT.step1Title });
    expect(part1.querySelectorAll('li.domain-card__record')).toHaveLength(3);
    expect(part1.querySelectorAll('dl.domain-card__fields')).toHaveLength(3);
    expect(section.querySelectorAll(`.${DOMAIN_VALUE_CLASS}`).length).toBeGreaterThanOrEqual(11);
    expect(section.querySelector('ul.domain-card__names')).not.toBeNull();
    expect(byId(DOMAIN_TROUBLE_ID)).toHaveClass('domain-card__trouble');
  });
});

describe('languages', () => {
  it('Hebrew: the card in Hebrew; the server\'s address, the names and every value isolated left to right; Cloudflare\'s words stay English', async () => {
    vi.mocked(api.server.domain.get).mockResolvedValue(connectedView());
    renderCard({ locale: 'he' });
    const heading = await screen.findByRole('heading', { level: 2, name: he('settings.domain.title') });
    expect(heading).toHaveTextContent('דומיין');
    const section = heading.closest('section') as HTMLElement;
    await within(section).findByRole('heading', { level: 3, name: he('settings.domain.step1Title') });
    const intro = sentence(section, he('settings.domain.intro', { host: HOST }));
    expect(intro.querySelector('bdi')?.textContent).toBe(HOST);
    expect(intro.lastChild).toBe(intro.querySelector('bdi'));
    expect(within(section).getByRole('group', { name: he('settings.domain.record.label', { n: 1, count: 3 }) })).toBeInTheDocument();
    for (const value of section.querySelectorAll(`.${DOMAIN_VALUE_CLASS}`)) expect(value).toHaveAttribute('dir', 'ltr');
    const cloudflareWords = [...within(section).getAllByText(PROXY_DNS_ONLY), ...within(section).getAllByText(TTL_AUTO)];
    expect(cloudflareWords).toHaveLength(6);
    for (const word of cloudflareWords) {
      expect(word).toHaveAttribute('lang', 'en');
      expect(word).toHaveAttribute('dir', 'ltr');
    }
    expect(within(section).getByRole('button', { name: he('settings.domain.checkNow') })).toBeInTheDocument();
    expect(within(section).getByRole('button', { name: he('settings.domain.record.copyValue', { n: 3 }) })).toBeInTheDocument();
    expect(he('settings.domain.checkNow')).not.toBe(en('settings.domain.checkNow'));
  });

  it('right to left: "https://" in the hint under the name field is followed by a LEFT-TO-RIGHT MARK in every right-to-left catalogue that has the hint, so it is never shown as "//:https"', async () => {
    const { LOCALE_CODES, directionOf, getCatalog, hasMessage } = await import('@shared/i18n');
    const rtl = LOCALE_CODES.filter((code) => directionOf(code) === 'rtl');
    expect(rtl).toContain('he');
    for (const code of rtl.filter((c) => hasMessage(c, 'settings.domain.nameHint'))) {
      const hint = getCatalog(code)['settings.domain.nameHint'];
      expect(hint, code).toContain('https://');
      expect(hint.split('https://').slice(1).every((after) => after.startsWith('‎')), code).toBe(true);
    }
    // The English hint has no mark: a left-to-right line needs none.
    expect(en('settings.domain.nameHint')).not.toContain('‎');
  });

  it('every text of the card is in all 20 languages, with the English placeholders kept', async () => {
    const { LOCALE_CODES, hasMessage, getCatalog } = await import('@shared/i18n');
    const english = getCatalog('en');
    const keys = Object.keys(english).filter((k) => k.startsWith('settings.domain.'));
    expect(keys).toHaveLength(77);
    const placeholders = (text: string | undefined) => [...(text ?? '').matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
    for (const code of LOCALE_CODES) {
      const catalog = getCatalog(code);
      for (const key of keys) {
        expect(hasMessage(code, key), `${code} ${key}`).toBe(true);
        expect(placeholders(catalog[key]), `${code} ${key}`).toEqual(placeholders(english[key]));
      }
      if (code !== 'en') {
        expect(catalog['settings.domain.connectTitle'], code).not.toBe(english['settings.domain.connectTitle']);
        expect(catalog['settings.domain.step1Title'], code).toContain('Cloudflare');
      }
    }
  });
});
