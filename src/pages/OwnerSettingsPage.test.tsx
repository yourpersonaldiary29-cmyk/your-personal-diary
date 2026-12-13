/**
 * The "Owner settings" page (src/pages/OwnerSettingsPage.tsx, design A.6): the hosted server's owner's cards in the
 * design's order under the page's own h1 and intro, one shared read of the server's info and settings per visit, the
 * loading / failed / "not the owner now" states, the inline offline notice, and a restart of the server while a card
 * is open (the cards stay mounted, so the disk part still announces "done"). The Domain card on the page (design F.2,
 * part A): its place between Website and Server, a restart while it waits for its key (the key's script restarts the
 * server), and its memory when the owner leaves the page and comes back. Fictional data only; the API module is a mock
 * (no network).
 */
import { useMemo, type ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi, type Mock } from 'vitest';
import { act, screen, waitFor, within } from '@testing-library/react';
import type { ServerDiskChange, ServerDiskInfo, ServerInfo, ServerSettings } from '@shared/types';
import * as api from '@/api';
import { __resetConnectionForTests, ApiClientError, setServerInfo } from '@/api';
import { PAGE_TITLE_ID } from '@/components/ui/PageTitle';
import { T } from '@/constants/texts';
import { AnnouncerContext, useAnnouncer, type Politeness } from '@/context/AnnouncerContext';
import { trWith } from '@/i18n/runtime';
import { __resetSyncStatusForTests, patchSyncStatus } from '@/offline/status';
import {
  mailSettingsFixture,
  serverAppUpdateFixture,
  serverDiskChangeFixture,
  serverDiskFixture,
  serverDomainFixture,
  serverDownloadsFixture,
  serverSiteContactFixture,
  serverStatusFixture,
} from '@/test/api-mock';
import { politeRegion, renderWithProviders, sampleOwner, type ProviderOptions } from '@/test/render';
import * as platform from '@/utils/platform';
import OwnerSettingsPage, { OWNER_NOT_OWNER_ID } from './OwnerSettingsPage';
import { MT } from './settings/mailTexts';
import { DOMAIN_CONNECT_TITLE_ID, DOMAIN_POLL_MS, DOMAIN_TROUBLE_ID, __resetDomainMemoryForTests } from './settings/DomainSection';
import { DMT } from './settings/domainTexts';
import { DISK_JOB_ID, DISK_POLL_MS, DISK_RESTART_ID, DISK_RESTART_PASSWORD_ID, changeAnnouncement } from './settings/ServerDisk';
import { DKT, SVT, emailOutcome } from './settings/serverTexts';
import { SITE } from './settings/siteTexts';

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
const PASSWORD = 'Passw0rd!';
const OWNER_TITLE = 'Owner settings';

const hostedInfo: ServerInfo = {
  version: '1.3.0',
  port: 8080,
  lanEnabled: false,
  lanUrls: [],
  dataDir: '',
  isLocalRequest: false,
  startedAt: '2026-12-10T08:00:00.000Z',
  remoteEnabled: false,
  remoteUrl: 'https://diary.example.org',
  secure: true,
  passwordResetAvailable: true,
  mode: 'hosted',
  publicUrl: 'https://diary.example.org',
  storageOk: true,
  registration: 'invite',
  guestTour: true,
  ownerConfigured: true,
};
/** GET /api/server/settings of the hosted server's owner. */
const ownerSettings: ServerSettings = { port: 8080, lanEnabled: false, isRemoteOwner: false, isMailOwner: true, isLanOwner: false, isServerOwner: true };

/** Every announcement the page makes, in order (passed on to the real live regions as well). */
let announced: string[] = [];
function RecordAnnouncements({ children }: { children: ReactNode }) {
  const real = useAnnouncer();
  const value = useMemo(
    () => ({
      announce: (text: string, politeness?: Politeness) => {
        announced.push(text);
        real.announce(text, politeness);
      },
      clear: real.clear,
    }),
    [real],
  );
  return <AnnouncerContext.Provider value={value}>{children}</AnnouncerContext.Provider>;
}

/** The page as the owner opens it from a menu (an in-app navigation: its h1 takes the focus). */
function renderPage(options: ProviderOptions = {}) {
  return renderWithProviders(
    <RecordAnnouncements>
      <OwnerSettingsPage />
    </RecordAnnouncements>,
    { auth: 'authenticated', user: sampleOwner, locale: 'en', initialEntries: ['/settings', '/owner-settings'], ...options },
  );
}

const h1 = () => screen.getByRole('heading', { level: 1, name: OWNER_TITLE });
const intro = () => screen.getByText(en('settings.owner.intro'));
/** The page itself (the announcer's assertive live region, also role="alert", is outside it). */
const page = () => h1().closest('.settings-page') as HTMLElement;
const pageAlert = () => within(page()).queryByRole('alert');
const findPageAlert = () => within(page()).findByRole('alert');
/** The titles of the cards (each card's h2), in the order of the page. */
const cardTitles = () => screen.queryAllByRole('heading', { level: 2 }).map((h) => h.textContent);
/**
 * The design's order of the cards: Mail, Website, Domain, Server. Each card shows its h2 only once its own read has
 * answered, in no fixed order, so the tests wait for the whole list.
 */
const cardOrder = () => [MT.title, SITE.title, DMT.title, SVT.title];
const byId = (id: string) => document.getElementById(id) as HTMLInputElement;
/** Lets every pending answer and the renders after it settle. */
const settle = () => act(async () => new Promise<void>((r) => setTimeout(r, 20)));
/** Offline mode runs for the owner without a connection ("No connection"), or has it back. */
const goOffline = () => act(() => patchSyncStatus({ enabled: true, userId: sampleOwner.id, phase: 'offline', showOffline: true }));
const backOnline = () => act(() => patchSyncStatus({ phase: 'online', showOffline: false }));
/** GET /api/server/disk while `change` is the job of the server process. */
const withJob = (change: ServerDiskChange, overrides: Partial<ServerDiskInfo> = {}): ServerDiskInfo =>
  serverDiskFixture({ job: change, history: [change], changesLeftToday: 2, ...overrides });

/** The reads of the page and its cards (the disk part's poll aside). */
const cardReads = (): Record<string, Mock> => ({
  info: vi.mocked(api.server.info) as unknown as Mock,
  settings: vi.mocked(api.server.getSettings) as unknown as Mock,
  status: vi.mocked(api.server.status) as unknown as Mock,
  mail: vi.mocked(api.server.mail.get) as unknown as Mock,
  site: vi.mocked(api.server.site.contact) as unknown as Mock,
  downloads: vi.mocked(api.server.downloads.list) as unknown as Mock,
  appUpdate: vi.mocked(api.server.appUpdate.get) as unknown as Mock,
  domain: vi.mocked(api.server.domain.get) as unknown as Mock,
});
const callCounts = () => Object.fromEntries(Object.entries(cardReads()).map(([name, fn]) => [name, fn.mock.calls.length]));

beforeEach(() => {
  announced = [];
  __resetConnectionForTests();
  __resetSyncStatusForTests();
  setServerInfo({ ...hostedInfo });
  vi.mocked(platform.isTauri).mockReturnValue(false);
  vi.mocked(api.server.info).mockReset().mockResolvedValue({ ...hostedInfo });
  vi.mocked(api.server.getSettings).mockReset().mockResolvedValue({ ...ownerSettings });
  vi.mocked(api.server.status).mockReset().mockResolvedValue(serverStatusFixture());
  vi.mocked(api.server.mail.get).mockReset().mockImplementation(async () => mailSettingsFixture());
  vi.mocked(api.server.site.contact).mockReset().mockImplementation(async () => serverSiteContactFixture());
  vi.mocked(api.server.downloads.list).mockReset().mockImplementation(async () => serverDownloadsFixture());
  vi.mocked(api.server.appUpdate.get).mockReset().mockImplementation(async () => serverAppUpdateFixture());
  vi.mocked(api.server.disk.get).mockReset().mockResolvedValue(serverDiskFixture());
  vi.mocked(api.server.disk.restart).mockReset();
  // The Domain card: a server on Fly.io with its key ready and no domain (it shows its form and reads nothing more).
  vi.mocked(api.server.domain.get).mockReset().mockImplementation(async () => serverDomainFixture());
  __resetDomainMemoryForTests();
});

afterEach(() => {
  vi.useRealTimers();
  __resetSyncStatusForTests();
  __resetConnectionForTests();
});

describe('the "Owner settings" page', () => {
  it('the h1 "Owner settings" and the intro, then the cards in the design\'s order: Mail, Website, Domain, Server', async () => {
    renderPage();
    expect(h1()).toHaveAttribute('id', PAGE_TITLE_ID);
    expect(intro()).toBeInTheDocument();
    expect(h1().compareDocumentPosition(intro()) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(document.title).toContain(OWNER_TITLE);
    await waitFor(() => expect(cardTitles()).toEqual(cardOrder()));
    // Every card is a region of its own under its h2, after the intro (JAWS: H moves from card to card).
    for (const title of cardOrder()) {
      const heading = screen.getByRole('heading', { level: 2, name: title });
      expect(heading.closest('section')).not.toBeNull();
      expect(intro().compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });

  it('the Refresh buttons of the Website card and the Server card name their card: JAWS\'s list of buttons tells them apart', async () => {
    renderPage();
    await waitFor(() => expect(cardTitles()).toEqual(cardOrder()));
    const site = await screen.findByRole('button', { name: `${SVT.refresh} ${SITE.title}` });
    const server = await screen.findByRole('button', { name: `${SVT.refresh} ${SVT.title}` });
    expect(site.closest('section')).toBe(screen.getByRole('heading', { level: 2, name: SITE.title }).closest('section'));
    expect(server.closest('section')).toBe(screen.getByRole('heading', { level: 2, name: SVT.title }).closest('section'));
    // The word on the button stays as it was; no button of the page is named "Refresh" alone.
    expect([site.textContent, server.textContent]).toEqual([SVT.refresh, SVT.refresh]);
    expect(screen.queryByRole('button', { name: SVT.refresh })).not.toBeInTheDocument();
  });

  it('one GET /api/server/info and one GET /api/server/settings per visit, for the page and all its cards; each card reads its own state', async () => {
    const first = renderPage();
    await screen.findByRole('heading', { level: 2, name: SVT.title });
    await waitFor(() => expect(api.server.status).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(api.server.mail.get).toHaveBeenCalled());
    await waitFor(() => expect(api.server.site.contact).toHaveBeenCalled());
    await waitFor(() => expect(api.server.disk.get).toHaveBeenCalled());
    await settle();
    expect(api.server.info).toHaveBeenCalledTimes(1);
    expect(api.server.getSettings).toHaveBeenCalledTimes(1);

    // The read is forgotten when the page is left: the next visit asks the server again.
    first.unmount();
    renderPage();
    await screen.findByRole('heading', { level: 2, name: SVT.title });
    await settle();
    expect(api.server.info).toHaveBeenCalledTimes(2);
    expect(api.server.getSettings).toHaveBeenCalledTimes(2);
  });

  it('the h1 takes the focus once, after the navigation; the page\'s states and the offline notice never give it the focus again', async () => {
    renderPage();
    const title = h1();
    await waitFor(() => expect(title).toHaveFocus());
    act(() => title.blur());
    await waitFor(() => expect(cardTitles()).toEqual(cardOrder()));
    const server = screen.getByRole('heading', { level: 2, name: SVT.title });
    const mail = screen.getByRole('heading', { level: 2, name: MT.title });
    await settle();
    expect(title).not.toHaveFocus();

    // The connection is lost: the notice comes above the cards, which stay (the same elements).
    goOffline();
    const notice = await screen.findByTestId('needs-connection');
    expect(notice).toHaveTextContent(en('shell.sync.needsConnection'));
    expect(intro().compareDocumentPosition(notice) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(notice.compareDocumentPosition(mail) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.getByRole('heading', { level: 2, name: SVT.title })).toBe(server);
    expect(screen.getByRole('heading', { level: 2, name: MT.title })).toBe(mail);
    backOnline();
    await waitFor(() => expect(screen.queryByTestId('needs-connection')).not.toBeInTheDocument());
    expect(screen.getByRole('heading', { level: 2, name: SVT.title })).toBe(server);

    // The same h1 all along, never focused again.
    expect(h1()).toBe(title);
    expect(title).not.toHaveFocus();
    await settle();
    expect(api.server.info).toHaveBeenCalledTimes(1);
  });

  it('a first page of the app (no navigation): the h1 does not take the focus, as on every page', async () => {
    renderPage({ initialEntries: ['/owner-settings'] });
    await screen.findByRole('heading', { level: 2, name: SVT.title });
    expect(h1()).not.toHaveFocus();
  });

  it('while the server\'s answers are on their way: the spinner under the intro', () => {
    vi.mocked(api.server.info).mockReturnValue(new Promise<ServerInfo>(() => undefined));
    renderPage();
    expect(h1()).toBeInTheDocument();
    expect(intro()).toBeInTheDocument();
    const spinner = screen.getByText(T.loading).closest('[role="status"]');
    expect(spinner).toHaveClass('spinner');
    expect(intro().compareDocumentPosition(spinner as Node) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(cardTitles()).toEqual([]);
    expect(pageAlert()).not.toBeInTheDocument();
  });

  it('offline before the cards were ever shown: only the inline notice under the intro, no card and no request; with the connection back the cards come and read', async () => {
    patchSyncStatus({ enabled: true, userId: sampleOwner.id, phase: 'offline', showOffline: true });
    renderPage();
    expect(h1()).toBeInTheDocument();
    expect(intro()).toBeInTheDocument();
    const notice = screen.getByTestId('needs-connection');
    expect(notice).toHaveTextContent(en('shell.sync.needsConnection'));
    expect(within(notice).getByRole('button', { name: en('shell.retry') })).toBeInTheDocument();
    expect(intro().compareDocumentPosition(notice) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    await settle();
    expect(cardTitles()).toEqual([]);
    expect(screen.queryByText(T.loading)).not.toBeInTheDocument();
    for (const [name, fn] of Object.entries(cardReads())) expect(fn, name).not.toHaveBeenCalled();
    expect(api.server.disk.get).not.toHaveBeenCalled();

    backOnline();
    await screen.findByRole('heading', { level: 2, name: SVT.title });
    expect(screen.queryByTestId('needs-connection')).not.toBeInTheDocument();
    await waitFor(() => expect(cardTitles()).toEqual(cardOrder()));
    await waitFor(() => expect(api.server.mail.get).toHaveBeenCalled());
    await settle();
    expect(api.server.info).toHaveBeenCalledTimes(1);
    expect(api.server.getSettings).toHaveBeenCalledTimes(1);
  });

  it('a failed read: the error and "Try again"; Try again moves the focus to the h1 and reads again', async () => {
    vi.mocked(api.server.info).mockRejectedValueOnce(new ApiClientError(0, { code: 'OTHER', message: 'No connection to the diary server.' }));
    const { user } = renderPage({ initialEntries: ['/owner-settings'] });
    const alert = await findPageAlert();
    expect(alert).toHaveTextContent(en('settings.owner.loadFailed'));
    expect(h1()).toBeInTheDocument();
    expect(intro()).toBeInTheDocument();
    expect(cardTitles()).toEqual([]);
    expect(api.server.getSettings).not.toHaveBeenCalled();
    expect(api.server.mail.get).not.toHaveBeenCalled();
    // The button is a control of the page after the alert, not a part of the text the alert says.
    const retry = screen.getByRole('button', { name: en('shell.retry') });
    expect(alert).not.toContainElement(retry);
    expect(alert.compareDocumentPosition(retry) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

    const title = h1();
    await user.click(retry);
    expect(title).toHaveFocus();
    await screen.findByRole('heading', { level: 2, name: SVT.title });
    expect(pageAlert()).not.toBeInTheDocument();
    await waitFor(() => expect(cardTitles()).toEqual(cardOrder()));
    await settle();
    expect(api.server.info).toHaveBeenCalledTimes(2);
    expect(api.server.getSettings).toHaveBeenCalledTimes(1);
    // The same h1, which keeps the focus while the cards come.
    expect(h1()).toBe(title);
    expect(title).toHaveFocus();
  });

  it('a failed settings read of the hosted server is a failed read too; Try again asks both again', async () => {
    vi.mocked(api.server.getSettings).mockRejectedValueOnce(new ApiClientError(500, { code: 'OTHER', message: 'Server error' }));
    const { user } = renderPage();
    expect(await findPageAlert()).toHaveTextContent(en('settings.owner.loadFailed'));
    expect(cardTitles()).toEqual([]);
    await user.click(screen.getByRole('button', { name: en('shell.retry') }));
    expect(h1()).toHaveFocus();
    await screen.findByRole('heading', { level: 2, name: SVT.title });
    await settle();
    expect(api.server.info).toHaveBeenCalledTimes(2);
    expect(api.server.getSettings).toHaveBeenCalledTimes(2);
  });

  it.each<[string, ServerSettings, ServerInfo]>([
    ['the server names another owner now', { ...ownerSettings, isMailOwner: false, isServerOwner: false }, hostedInfo],
    ['a server that does not send the flag', { ...ownerSettings, isServerOwner: undefined }, hostedInfo],
    ['a local server', { ...ownerSettings }, { ...hostedInfo, mode: undefined, publicUrl: undefined }],
  ])('not the owner now (%s): one sentence and no card, and no card asks anything', async (_label, settings, info) => {
    vi.mocked(api.server.info).mockResolvedValue({ ...info });
    vi.mocked(api.server.getSettings).mockResolvedValue(settings);
    renderPage();
    const sentence = await screen.findByTestId(OWNER_NOT_OWNER_ID);
    expect(sentence).toHaveTextContent(en('settings.owner.notOwnerNow'));
    expect(sentence.tagName).toBe('P');
    expect(h1()).toBeInTheDocument();
    expect(intro()).toBeInTheDocument();
    await settle();
    expect(cardTitles()).toEqual([]);
    expect(pageAlert()).not.toBeInTheDocument();
    for (const fn of [api.server.status, api.server.mail.get, api.server.site.contact, api.server.downloads.list, api.server.disk.get, api.server.domain.get]) {
      expect(fn).not.toHaveBeenCalled();
    }
  });

  it('a restart while the disk part is open: every request fails for 5 s and offline mode turns on - the cards stay (the same elements), the notice comes and goes, the focus stays, and "done" with the e-mail outcome is announced once', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const needsRestart = serverDiskChangeFixture({ state: 'needs-restart', errorKey: 'server.disk.error.restartFailed' });
    const restarting = serverDiskChangeFixture({ state: 'restarting' });
    const done = serverDiskChangeFixture({ state: 'done', email: 'sent', finishedAt: '2026-11-18T10:06:00.000Z' });
    vi.mocked(api.server.disk.get).mockResolvedValue(withJob(needsRestart));
    vi.mocked(api.server.disk.restart).mockResolvedValue(restarting);
    const { user } = renderPage();
    const title = h1();
    const mail = await screen.findByRole('heading', { level: 2, name: MT.title });
    const site = await screen.findByRole('heading', { level: 2, name: SITE.title });
    const domain = await screen.findByRole('heading', { level: 2, name: DMT.title });
    const server = await screen.findByRole('heading', { level: 2, name: SVT.title });
    await screen.findByRole('heading', { level: 3, name: DKT.title });
    await waitFor(() => expect(byId(DISK_RESTART_ID)).not.toBeNull());
    await user.type(byId(DISK_RESTART_PASSWORD_ID), PASSWORD);
    await settle();
    const before = callCounts();
    const diskReadsBefore = vi.mocked(api.server.disk.get).mock.calls.length;

    // From the restart on the server is away: every request fails.
    const away = new ApiClientError(0, { code: 'OTHER', message: 'No connection to the diary server.' });
    for (const fn of Object.values(cardReads())) fn.mockRejectedValue(away);
    vi.mocked(api.server.disk.get).mockRejectedValue(away);
    await user.click(byId(DISK_RESTART_ID));
    await waitFor(() => expect(api.server.disk.restart).toHaveBeenCalledWith({ password: PASSWORD }));
    const job = byId(DISK_JOB_ID);
    await waitFor(() => expect(job).toHaveFocus());
    expect(within(job).getByText(DKT.state('restarting', '50', '60'))).toBeInTheDocument();

    // 1.5 s without an answer: offline mode turns on ("No connection"); the notice comes above the cards.
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1500);
    });
    goOffline();
    const notice = await screen.findByTestId('needs-connection');
    expect(notice.compareDocumentPosition(mail) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(job).toHaveFocus();

    // The disk part goes on asking, and says the server does not answer yet.
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1000);
    });
    expect(await within(job).findByText(DKT.notAnswering)).toBeInTheDocument();
    await act(async () => {
      await vi.advanceTimersByTimeAsync(DISK_POLL_MS);
    });
    // At least the reads at 2.5 s and at 5 s failed.
    expect(vi.mocked(api.server.disk.get).mock.calls.length - diskReadsBefore).toBeGreaterThanOrEqual(2);
    expect(within(job).getByText(DKT.notAnswering)).toBeInTheDocument();
    expect(job).toHaveFocus();

    // After 5 s the server answers again: the change is done, and offline mode has its connection back.
    vi.mocked(api.server.disk.get).mockResolvedValue(withJob(done, { sizeGb: 60 }));
    backOnline();
    await waitFor(() => expect(screen.queryByTestId('needs-connection')).not.toBeInTheDocument());
    await act(async () => {
      await vi.advanceTimersByTimeAsync(DISK_POLL_MS);
    });
    await waitFor(() => expect(within(job).getByText(DKT.state('done', '50', '60'))).toBeInTheDocument());
    expect(within(job).queryByText(DKT.notAnswering)).not.toBeInTheDocument();
    await waitFor(() => expect(politeRegion()).toHaveTextContent(changeAnnouncement(done)));
    // Nothing more is asked or said afterwards.
    await act(async () => {
      await vi.advanceTimersByTimeAsync(3 * DISK_POLL_MS);
    });
    expect(announced.filter((text) => text === changeAnnouncement(done))).toHaveLength(1);
    expect(announced.filter((text) => text.includes(emailOutcome('sent')))).toHaveLength(1);
    expect(changeAnnouncement(done)).toContain(emailOutcome('sent'));

    // The same elements all along: nothing was mounted again, and no card read its state again.
    expect(screen.getByRole('heading', { level: 2, name: MT.title })).toBe(mail);
    expect(screen.getByRole('heading', { level: 2, name: SITE.title })).toBe(site);
    expect(screen.getByRole('heading', { level: 2, name: DMT.title })).toBe(domain);
    expect(screen.getByRole('heading', { level: 2, name: SVT.title })).toBe(server);
    expect(byId(DISK_JOB_ID)).toBe(job);
    expect(h1()).toBe(title);
    expect(callCounts()).toEqual(before);
    // The focus stayed in the disk part.
    expect(job).toHaveFocus();
    expect(title).not.toHaveFocus();
  });

  it('a restart while the Domain card waits for its key (the key\'s script restarts the server): requests fail and offline mode turns on - the cards stay (the same elements), the card says the server does not answer, and when the key is ready the focus moves and "The domain key is ready." is said once, after the move', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const advance = (ms: number) =>
      act(async () => {
        await vi.advanceTimersByTimeAsync(ms);
      });
    vi.mocked(api.server.domain.get).mockImplementation(async () => serverDomainFixture({ key: 'missing' }));
    const { user } = renderPage();
    const title = h1();
    const mail = await screen.findByRole('heading', { level: 2, name: MT.title });
    const site = await screen.findByRole('heading', { level: 2, name: SITE.title });
    const domain = await screen.findByRole('heading', { level: 2, name: DMT.title });
    const server = await screen.findByRole('heading', { level: 2, name: SVT.title });
    const card = domain.closest('section') as HTMLElement;
    // The owner copies the key's line (the focus is on that button) and runs it in PowerShell.
    const copy = await within(card).findByRole('button', { name: DMT.copySetup });
    await user.click(copy);
    expect(copy).toHaveFocus();
    await settle();
    /** The reads of the other cards (the Domain card goes on reading while its key is not ready). */
    const otherReads = () => Object.fromEntries(Object.entries(callCounts()).filter(([name]) => name !== 'domain'));
    const othersBefore = otherReads();
    const domainReadsBefore = vi.mocked(api.server.domain.get).mock.calls.length;
    expect(announced).not.toContain(DMT.keyReadyNow);

    // The server restarts: every request fails; after 1.5 s offline mode turns on and its notice comes above the cards.
    const away = new ApiClientError(0, { code: 'OTHER', message: 'No connection to the diary server.' });
    for (const fn of Object.values(cardReads())) fn.mockRejectedValue(away);
    await advance(1500);
    goOffline();
    const notice = await screen.findByTestId('needs-connection');
    expect(notice.compareDocumentPosition(mail) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    // The card goes on asking (every DOMAIN_POLL_MS while the key is not ready), and says the server does not answer.
    await advance(DOMAIN_POLL_MS);
    expect(vi.mocked(api.server.domain.get).mock.calls.length).toBeGreaterThan(domainReadsBefore);
    await waitFor(() => expect(byId(DOMAIN_TROUBLE_ID)).toHaveTextContent(DMT.notAnswering));
    expect(within(card).getByRole('button', { name: DMT.copySetup })).toBe(copy);
    expect(copy).toHaveFocus();

    // The server is back with the key: the next read finds it ready.
    let focusedAt = -1;
    const onFocus = (e: FocusEvent) => {
      if ((e.target as HTMLElement).id === DOMAIN_CONNECT_TITLE_ID && focusedAt < 0) focusedAt = announced.length;
    };
    document.addEventListener('focusin', onFocus);
    try {
      vi.mocked(api.server.domain.get).mockImplementation(async () => serverDomainFixture());
      backOnline();
      await waitFor(() => expect(screen.queryByTestId('needs-connection')).not.toBeInTheDocument());
      await advance(DOMAIN_POLL_MS);
      await waitFor(() => expect(byId(DOMAIN_CONNECT_TITLE_ID)).toHaveFocus());
      await waitFor(() => expect(politeRegion()).toHaveTextContent(DMT.keyReadyNow));
    } finally {
      document.removeEventListener('focusin', onFocus);
    }
    expect(focusedAt).toBeGreaterThanOrEqual(0);
    expect(announced.indexOf(DMT.keyReadyNow)).toBeGreaterThanOrEqual(focusedAt);
    expect(byId(DOMAIN_TROUBLE_ID)).toBeEmptyDOMElement();
    // Nothing more is asked or said afterwards: the key is ready and no domain is connected.
    const domainReads = vi.mocked(api.server.domain.get).mock.calls.length;
    await advance(3 * DOMAIN_POLL_MS);
    expect(vi.mocked(api.server.domain.get).mock.calls.length).toBe(domainReads);
    expect(announced.filter((text) => text === DMT.keyReadyNow)).toHaveLength(1);

    // The same elements all along, and no other card read its state again.
    expect(screen.getByRole('heading', { level: 2, name: MT.title })).toBe(mail);
    expect(screen.getByRole('heading', { level: 2, name: SITE.title })).toBe(site);
    expect(screen.getByRole('heading', { level: 2, name: DMT.title })).toBe(domain);
    expect(screen.getByRole('heading', { level: 2, name: SVT.title })).toBe(server);
    expect(h1()).toBe(title);
    expect(otherReads()).toEqual(othersBefore);
  });

  it('the Domain card\'s memory: the owner leaves the page while the key is missing and comes back after it became ready - "The domain key is ready." is said once, and the h1 keeps the focus; another account starts with nothing of his', async () => {
    vi.mocked(api.server.domain.get).mockImplementation(async () => serverDomainFixture({ key: 'missing' }));
    const first = renderPage();
    await screen.findByRole('button', { name: DMT.copySetup });
    await settle();
    expect(announced).not.toContain(DMT.keyReadyNow);
    first.unmount();

    // The key was made while the owner was on another page.
    vi.mocked(api.server.domain.get).mockImplementation(async () => serverDomainFixture());
    const second = renderPage();
    const title = h1();
    await screen.findByRole('heading', { level: 3, name: DMT.connectTitle });
    await waitFor(() => expect(announced.filter((text) => text === DMT.keyReadyNow)).toHaveLength(1));
    // The page's h1 took the focus on the way in: the card does not take it away.
    expect(title).toHaveFocus();
    second.unmount();

    // Back once more, nothing new: nothing is said.
    const third = renderPage();
    await screen.findByRole('heading', { level: 3, name: DMT.connectTitle });
    await settle();
    expect(announced.filter((text) => text === DMT.keyReadyNow)).toHaveLength(1);
    third.unmount();

    // The owner's card last saw the key missing; then another account of the server's owner signs in on this device
    // and finds it ready: nothing of the first account's memory is used, so nothing is said.
    vi.mocked(api.server.domain.get).mockImplementation(async () => serverDomainFixture({ key: 'missing' }));
    const fourth = renderPage();
    await screen.findByRole('button', { name: DMT.copySetup });
    await settle();
    fourth.unmount();
    announced = [];
    vi.mocked(api.server.domain.get).mockImplementation(async () => serverDomainFixture());
    renderPage({ user: { ...sampleOwner, id: 'u2', username: 'noa' } });
    await screen.findByRole('heading', { level: 3, name: DMT.connectTitle });
    await settle();
    expect(announced).not.toContain(DMT.keyReadyNow);
  });
});
