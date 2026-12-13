/**
 * The owner's "Website" card (SiteSection.tsx, with its "Contact us" part in SiteContact.tsx; docs/server-tasks/
 * SITE-CARD.md): shown only with the hosted server and only to its owner, on the Server card's rule and read (a 403
 * of its main read hides it); a 404 (an older server) says so in the part and still shows the files of the Downloads
 * page, which come once on the whole page; the states of the "Contact us" part; the change form checked as the server
 * checks it; the code step from the view, on every device; "Set the form back to the website's address"; every refusal
 * followed by a quiet second read; the focus and the announcement after every step (the owner uses a screen reader);
 * locking; the addresses isolated left to right; the texts in 20 languages. The card's first part, "The address
 * written on the website" (SiteShown.tsx), and how the two parts live together are tested in SiteShown.test.tsx.
 * Fictional addresses only; the API module is a mock (no network).
 */
import { useState, type ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, screen, waitFor, within } from '@testing-library/react';
import { invoke } from '@tauri-apps/api/core';
import type { ServerInfo, ServerSettings, ServerSiteContact, ServerSiteContactResult } from '@shared/types';
import * as api from '@/api';
import { __resetConnectionForTests, ApiClientError, setServerInfo } from '@/api';
import { downloadsPageUrl } from '@/components/legal/LegalPageLink';
import { T } from '@/constants/texts';
import { LockContext } from '@/context/LockContext';
import { trWith } from '@/i18n/runtime';
import { pinLocaleForTests } from '@/i18n/test-utils';
import SettingsPage from '@/pages/SettingsPage';
import { SITE_PUBLISHED_FIXTURE, serverDownloadsFixture, serverSiteContactFixture } from '@/test/api-mock';
import { assertiveRegion, politeRegion, renderWithProviders, sampleUser } from '@/test/render';
import { formatClock, formatLongDate, nowHHMM, toIsoDate } from '@/utils/dates';
import * as platform from '@/utils/platform';
import { MT } from './mailTexts';
import { DLT, SVT, emailOutcome } from './serverTexts';
import {
  SITE_ADDRESS_CLASS,
  SITE_ADDRESS_ID,
  SITE_CHANGE_ID,
  SITE_CODE_ID,
  SITE_ERROR_ID,
  SITE_PASSWORD_ID,
  SITE_REPEAT_ID,
  SITE_RESEND_ID,
  SITE_RESULT_ID,
  canGoBack,
  contactCode,
  contactFormErrors,
} from './SiteContact';
import { SITE_OPEN_ADDRESS_ID, SITE_OPEN_DOWNLOADS_ID, SiteSection } from './SiteSection';
import { SITE } from './siteTexts';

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
/** The address written on the website (the fixture's), one the owner chose before, and the new one he types. */
const PUBLISHED = SITE_PUBLISHED_FIXTURE;
const OWN = 'form.inbox.example@gmail.com';
const NEW = 'new.inbox.example@gmail.com';
/** When the code of the waiting change stops working, and when the owner chose OWN (midday UTC: one date everywhere). */
const EXPIRES = '2026-12-11T10:30:00.000Z';
const CHANGED_AT = '2026-12-01T12:00:00.000Z';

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

/** Lock provider with real state, so a test can lock the app (Ctrl+L) in the middle of a step. */
let lockApp: () => void = () => {};
function StatefulLock({ children }: { children: ReactNode }) {
  const [locked, setLocked] = useState(false);
  lockApp = () => setLocked(true);
  return <LockContext.Provider value={{ locked, restoredLocked: false, lock: () => setLocked(true), unlock: () => setLocked(false) }}>{children}</LockContext.Provider>;
}

function renderCard(locale: 'en' | 'he' = 'en') {
  return renderWithProviders(
    <StatefulLock>
      <SiteSection />
    </StatefulLock>,
    { auth: 'authenticated', user: sampleUser, locale },
  );
}
type User = ReturnType<typeof renderCard>['user'];

/** The view while the address the owner chose (OWN) is in use. */
function ownView(overrides: Partial<ServerSiteContact> = {}): ServerSiteContact {
  return serverSiteContactFixture({ inUse: OWN, source: 'owner', changedAt: CHANGED_AT, ...overrides });
}
/** The view while a change to NEW waits for its code (by default the published address is still in use). */
function pendingView(resendsLeft = 3, overrides: Partial<ServerSiteContact> = {}): ServerSiteContact {
  return serverSiteContactFixture({ pending: { kind: 'arrival', address: NEW, expiresAt: EXPIRES, resendsLeft }, ...overrides });
}
/** The answer of a POST of the part. */
function answer(contact: ServerSiteContact, email: ServerSiteContactResult['email'] = null): ServerSiteContactResult {
  return { contact, email };
}
/** The clock time and the long date of an ISO moment on this device, as the part shows them. */
const clock = (iso: string) => formatClock(nowHHMM(new Date(iso)));
const longDate = (iso: string) => formatLongDate(toIsoDate(new Date(iso)));
const byId = (id: string) => document.getElementById(id) as HTMLInputElement;
/** Lets every pending answer and the renders after it settle. */
const settle = () => act(async () => new Promise<void>((r) => setTimeout(r, 20)));
const websiteCard = () => screen.getByRole('heading', { level: 2, name: SITE.title }).closest('section') as HTMLElement;

/** The "Contact us" part of the card (its h3 names it), once its read has answered. */
async function contactPart(): Promise<HTMLElement> {
  const heading = await screen.findByRole('heading', { level: 3, name: SITE.contactTitle });
  const section = heading.closest('section') as HTMLElement;
  await waitFor(() => expect(within(section).queryByRole('status')).not.toBeInTheDocument());
  return section;
}
/** The code step (a form named by its h4). */
const codeStep = (part: HTMLElement) => within(part).findByRole('form', { name: SITE.pendingTitle });

/** A read of the view that answers after 300 ms, as a request to the hosted server may. */
const slowly = (view: ServerSiteContact) => () => new Promise<ServerSiteContact>((resolve) => setTimeout(() => resolve(view), 300));

/**
 * Runs `act`, waits until the focus is on `focusId`, and checks that the assertive region was filled with `message`
 * AFTER that focus move: a screen reader stops reading when the focus moves, so a sentence said only before a late
 * move is cut off.
 */
async function saidAfterFocus(message: string, focusId: string, act: () => Promise<void>) {
  const region = assertiveRegion();
  const fills: number[] = [];
  let focusedAt = Number.POSITIVE_INFINITY;
  const observer = new MutationObserver(() => {
    if (region.textContent?.includes(message)) fills.push(performance.now());
  });
  observer.observe(region, { childList: true, characterData: true, subtree: true });
  const onFocus = (e: FocusEvent) => {
    if ((e.target as HTMLElement).id === focusId) focusedAt = performance.now();
  };
  document.addEventListener('focusin', onFocus);
  try {
    await act();
    await waitFor(() => expect(byId(focusId)).toHaveFocus());
    await waitFor(() => expect(fills.some((at) => at > focusedAt)).toBe(true));
  } finally {
    observer.disconnect();
    document.removeEventListener('focusin', onFocus);
  }
}

/** The paragraphs of `container` whose whole text is `text` (an address isolated inside it included). */
function paragraphs(container: HTMLElement, text: string): HTMLElement[] {
  return Array.from(container.querySelectorAll('p')).filter((p) => p.textContent === text);
}
/** The one paragraph whose whole text is `text`; with `address`, that address is isolated left to right inside it. */
function sentence(container: HTMLElement, text: string, address?: string): HTMLElement {
  const found = paragraphs(container, text);
  expect(found, text).toHaveLength(1);
  if (address !== undefined) {
    const isolated = found[0].querySelector('bdi');
    expect(isolated, text).not.toBeNull();
    expect(isolated).toHaveAttribute('dir', 'ltr');
    expect(isolated).toHaveClass(SITE_ADDRESS_CLASS);
    expect(isolated?.textContent).toBe(address);
  }
  return found[0];
}

/** Opens the change form (the focus lands in the new address) and fills it: the address, the same again, the password. */
async function fillForm(user: User, part: HTMLElement, address = NEW, repeat = address) {
  await user.click(within(part).getByRole('button', { name: SITE.change }));
  await waitFor(() => expect(byId(SITE_ADDRESS_ID)).toHaveFocus());
  await user.type(byId(SITE_ADDRESS_ID), address);
  await user.type(byId(SITE_REPEAT_ID), repeat);
  await user.type(byId(SITE_PASSWORD_ID), PASSWORD);
}

beforeEach(() => {
  __resetConnectionForTests();
  setServerInfo({ ...hostedInfo });
  vi.mocked(platform.isTauri).mockReturnValue(false);
  vi.mocked(invoke).mockReset();
  vi.mocked(api.server.info).mockReset().mockResolvedValue({ ...hostedInfo });
  vi.mocked(api.server.getSettings).mockReset().mockResolvedValue({ ...ownerSettings });
  vi.mocked(api.server.site.contact).mockReset().mockResolvedValue(serverSiteContactFixture());
  vi.mocked(api.server.site.contactChange).mockReset();
  vi.mocked(api.server.site.contactResend).mockReset();
  vi.mocked(api.server.site.contactConfirm).mockReset();
  vi.mocked(api.server.site.contactCancel).mockReset();
  vi.mocked(api.server.site.contactReset).mockReset();
  vi.mocked(api.server.downloads.list).mockReset().mockResolvedValue(serverDownloadsFixture());
  vi.mocked(api.auth.sessions).mockReset().mockResolvedValue([]);
});

afterEach(() => {
  __resetConnectionForTests();
});

describe('helpers', () => {
  // The helpers word their texts in the current language; render.tsx pins Hebrew before every test.
  pinLocaleForTests('en');

  it('checks the change form as the server does: the shared check with the server\'s domains, not the address in use, the same address twice without regard to case, the password', () => {
    const view = serverSiteContactFixture();
    expect(contactFormErrors(view, '', '', '')).toEqual({ address: SITE.invalid, password: SVT.passwordMissing });
    expect(contactFormErrors(view, '   ', '', PASSWORD)).toEqual({ address: SITE.invalid });
    expect(contactFormErrors(view, 'no-at-sign.gmail.com', 'no-at-sign.gmail.com', PASSWORD)).toEqual({ address: SITE.invalid });
    expect(contactFormErrors(view, 'דנה@gmail.com', 'דנה@gmail.com', PASSWORD)).toEqual({ address: SITE.latinOnly });
    expect(contactFormErrors(view, 'someone@outlook.example', 'someone@outlook.example', PASSWORD)).toEqual({ address: SITE.notGmail });
    // The domains the server reported, not a list of the app's own.
    expect(contactFormErrors({ ...view, domains: ['example.org'] }, 'someone@example.org', 'someone@example.org', PASSWORD)).toEqual({});
    expect(contactFormErrors({ ...view, domains: ['example.org'] }, NEW, NEW, PASSWORD)).toEqual({ address: SITE.notGmail });
    // The address in use, in other capitals and with spaces around it.
    expect(contactFormErrors(view, ` ${PUBLISHED.toUpperCase()} `, PUBLISHED, PASSWORD)).toEqual({ address: SITE.sameAsNow });
    expect(contactFormErrors(view, NEW, OWN, PASSWORD)).toEqual({ repeat: SITE.mismatch });
    expect(contactFormErrors(view, NEW, '', PASSWORD)).toEqual({ repeat: SITE.mismatch });
    // A phone capitalises the first letter of a field: the two entries are compared trimmed and without regard to case.
    expect(contactFormErrors(view, 'New.inbox.example@gmail.com', ` ${NEW.toUpperCase()} `, PASSWORD)).toEqual({});
    // No address in use at all: any valid Gmail address may be chosen, the published one too.
    expect(contactFormErrors({ ...view, inUse: null }, PUBLISHED, PUBLISHED, PASSWORD)).toEqual({});
  });

  it('reads the code as the reset page does: spaces and hyphens dropped, Arabic-Indic and Persian digits, exactly 6 digits', () => {
    expect(contactCode('123456')).toBe('123456');
    expect(contactCode(' 123-456 ')).toBe('123456');
    expect(contactCode('١٢٣٤٥٦')).toBe('123456');
    expect(contactCode('۱۲۳۴۵۶')).toBe('123456');
    // The leading zero stays (the field is never type="number").
    expect(contactCode('012345')).toBe('012345');
    for (const wrong of ['', '12345', '1234567', '12a456', '12.456']) expect(contactCode(wrong), wrong).toBeNull();
  });

  it('offers "Set the form back to the website\'s address" only for an address of the owner\'s (or an unreadable one), with a published address and no change waiting', () => {
    expect(canGoBack(serverSiteContactFixture())).toBe(false);
    expect(canGoBack(ownView())).toBe(true);
    expect(canGoBack(serverSiteContactFixture({ savedUnreadable: true }))).toBe(true);
    expect(canGoBack(ownView({ published: null }))).toBe(false);
    expect(canGoBack(ownView({ pending: { kind: 'arrival', address: NEW, expiresAt: EXPIRES, resendsLeft: 3 } }))).toBe(false);
    expect(canGoBack(serverSiteContactFixture({ source: 'none', inUse: null, published: null }))).toBe(false);
  });
});

describe('who sees the Website card', () => {
  it('the hosted server\'s owner gets it on the Settings page between the Mail card and the Server card, with no extra owner read; the files of the Downloads page come once, in it', async () => {
    renderWithProviders(<SettingsPage />, { auth: 'authenticated', user: sampleUser, locale: 'en' });
    const site = (await screen.findByRole('heading', { level: 2, name: SITE.title })).closest('section') as HTMLElement;
    const server = (await screen.findByRole('heading', { level: 2, name: SVT.title })).closest('section') as HTMLElement;
    const mail = (await screen.findByRole('heading', { level: 2, name: MT.title })).closest('section') as HTMLElement;
    expect(mail.compareDocumentPosition(site) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(site.compareDocumentPosition(server) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    // The files of the Downloads page: one part on the whole page, in the Website card; the Server card points to it.
    const downloads = await screen.findAllByRole('heading', { level: 3, name: DLT.title });
    expect(downloads).toHaveLength(1);
    expect(site).toContainElement(downloads[0]);
    expect(within(server).getByTestId('server-site-moved')).toHaveTextContent(SVT.siteMoved);
    await settle();
    expect(screen.getAllByRole('heading', { level: 3, name: DLT.title })).toHaveLength(1);
    expect(api.server.downloads.list).toHaveBeenCalledTimes(1);
    expect(api.server.site.contact).toHaveBeenCalledTimes(1);
    // The card rides on the Mail card's read of the owner flags: the page asks no more than before it existed.
    expect(api.server.info).toHaveBeenCalledTimes(2);
    expect(api.server.getSettings).toHaveBeenCalledTimes(2);
  });

  it.each([
    ['another account of the hosted server', { ...ownerSettings, isMailOwner: false, isServerOwner: false }, hostedInfo],
    ['an older hosted server that does not send the flag', { ...ownerSettings, isServerOwner: undefined }, hostedInfo],
    ['a local server (even with the flag)', { ...ownerSettings }, { ...hostedInfo, mode: undefined, publicUrl: undefined, isLocalRequest: true }],
  ])('%s: no card, and neither the address nor the files are asked', async (_label, settings, info) => {
    if (info.mode !== 'hosted') setServerInfo({ ...info });
    vi.mocked(api.server.info).mockResolvedValue({ ...info });
    vi.mocked(api.server.getSettings).mockResolvedValue(settings);
    renderWithProviders(<SettingsPage />, { auth: 'authenticated', user: sampleUser, locale: 'en' });
    await screen.findByRole('heading', { level: 2, name: en('settings.reminders.title') });
    await settle();
    expect(screen.queryByRole('heading', { level: 2, name: SITE.title })).not.toBeInTheDocument();
    expect(api.server.site.contact).not.toHaveBeenCalled();
    expect(api.server.downloads.list).not.toHaveBeenCalled();
  });

  it('a guest of the tour never gets it', async () => {
    const guest = { ...sampleUser, id: 'g_1', username: '_guest_1', firstName: '', lastName: '', email: '', guest: true };
    renderWithProviders(<SettingsPage />, { auth: 'authenticated', user: guest, locale: 'en' });
    await screen.findByRole('heading', { level: 2, name: en('settings.reminders.title') });
    await settle();
    expect(screen.queryByRole('heading', { level: 2, name: SITE.title })).not.toBeInTheDocument();
    expect(api.server.site.contact).not.toHaveBeenCalled();
  });

  it('a 403 of its read hides the card (the owner changed meanwhile); the files of the Downloads page are not asked', async () => {
    vi.mocked(api.server.site.contact).mockRejectedValue(new ApiClientError(403, { code: 'FORBIDDEN', message: 'This action is not allowed' }));
    renderCard();
    await waitFor(() => expect(api.server.site.contact).toHaveBeenCalled());
    await settle();
    expect(screen.queryByRole('heading', { level: 2, name: SITE.title })).not.toBeInTheDocument();
    expect(api.server.downloads.list).not.toHaveBeenCalled();
  });

  it('an older server (404): one muted line in place of the part; the files of the Downloads page and Refresh are there, and Refresh says it worked', async () => {
    vi.mocked(api.server.site.contact).mockRejectedValue(new ApiClientError(404, { code: 'NOT_FOUND', message: 'Not found' }));
    const { user } = renderCard();
    const part = await contactPart();
    expect(await within(part).findByText(SITE.olderServer)).toHaveClass('text-muted');
    expect(within(part).queryByRole('button')).not.toBeInTheDocument();
    expect(within(part).queryByRole('alert')).not.toBeInTheDocument();
    expect(await within(websiteCard()).findByRole('heading', { level: 3, name: DLT.title })).toBeInTheDocument();
    await user.click(within(websiteCard()).getByRole('button', { name: `${SVT.refresh} ${SITE.title}` }));
    await waitFor(() => expect(api.server.site.contact).toHaveBeenCalledTimes(2));
    await waitFor(() => expect(api.server.downloads.list).toHaveBeenCalledTimes(2));
    await waitFor(() => expect(politeRegion()).toHaveTextContent(SITE.refreshed));
  });

  it('another error: the error line in the part, the files of the Downloads page still there; Refresh brings the view and says so; a failed second read keeps it', async () => {
    const lost = 'No connection to the diary server.';
    vi.mocked(api.server.site.contact).mockRejectedValueOnce(new ApiClientError(0, { code: 'OTHER', message: lost }));
    const { user } = renderCard();
    const part = await contactPart();
    expect(within(part).getByRole('alert')).toHaveTextContent(lost);
    expect(await within(websiteCard()).findByRole('heading', { level: 3, name: DLT.title })).toBeInTheDocument();
    const refresh = within(websiteCard()).getByRole('button', { name: `${SVT.refresh} ${SITE.title}` });
    await user.click(refresh);
    await waitFor(() => expect(paragraphs(part, SITE.arrivesAt(PUBLISHED))).toHaveLength(1));
    expect(within(part).queryByRole('alert')).not.toBeInTheDocument();
    await waitFor(() => expect(politeRegion()).toHaveTextContent(SITE.refreshed));
    vi.mocked(api.server.site.contact).mockRejectedValueOnce(new ApiClientError(0, { code: 'OTHER', message: lost }));
    await user.click(refresh);
    expect(await within(part).findByRole('alert')).toHaveTextContent(lost);
    sentence(part, SITE.arrivesAt(PUBLISHED), PUBLISHED);
  });

  it('Refresh shows the step of another device: a change started there brings its code step here, and one ended there takes it away', async () => {
    const { user } = renderCard();
    const part = await contactPart();
    vi.mocked(api.server.site.contact).mockResolvedValue(pendingView());
    await user.click(within(websiteCard()).getByRole('button', { name: `${SVT.refresh} ${SITE.title}` }));
    await codeStep(part);
    expect(within(part).queryByRole('button', { name: SITE.change })).not.toBeInTheDocument();
    vi.mocked(api.server.site.contact).mockResolvedValue(serverSiteContactFixture());
    await user.click(within(websiteCard()).getByRole('button', { name: `${SVT.refresh} ${SITE.title}` }));
    expect(await within(part).findByRole('button', { name: SITE.change })).toBeInTheDocument();
    expect(within(part).queryByRole('form', { name: SITE.pendingTitle })).not.toBeInTheDocument();
  });

  it('the error line of a failed Refresh goes as soon as a view arrives again: the answer of an action, or the second read after a refusal', async () => {
    const lost = 'No connection to the diary server.';
    const wrong = en('server.site.wrongPassword');
    vi.mocked(api.server.site.contact)
      .mockResolvedValueOnce(pendingView())
      .mockRejectedValueOnce(new ApiClientError(0, { code: 'OTHER', message: lost }))
      .mockRejectedValueOnce(new ApiClientError(0, { code: 'OTHER', message: lost }));
    vi.mocked(api.server.site.contactCancel).mockResolvedValue(answer(serverSiteContactFixture()));
    vi.mocked(api.server.site.contactChange).mockRejectedValue(new ApiClientError(400, { code: 'WRONG_PASSWORD', message: wrong, field: 'password' }));
    const { user } = renderCard();
    const part = await contactPart();
    const step = await codeStep(part);
    const refresh = within(websiteCard()).getByRole('button', { name: `${SVT.refresh} ${SITE.title}` });

    // The connection drops during Refresh, then comes back: "Cancel the change" works, and its answer is the view.
    await user.click(refresh);
    expect(await within(part).findByRole('alert')).toHaveTextContent(lost);
    await user.click(within(step).getByRole('button', { name: SITE.cancelChange }));
    await waitFor(() => expect(byId(SITE_CHANGE_ID)).toHaveFocus());
    expect(within(part).queryByRole('alert')).not.toBeInTheDocument();

    // Again; this time the action is refused, and the second read after it brings the view.
    await user.click(refresh);
    expect(await within(part).findByRole('alert')).toHaveTextContent(lost);
    await fillForm(user, part);
    await user.click(within(part).getByRole('button', { name: SITE.sendCode }));
    await waitFor(() => expect(byId(SITE_PASSWORD_ID)).toHaveAccessibleDescription(wrong));
    await waitFor(() => expect(api.server.site.contact).toHaveBeenCalledTimes(4));
    await waitFor(() => expect(within(part).queryByRole('alert')).not.toBeInTheDocument());
  });

  it('Refresh starts the part clean: the result line and the error line of the last action go (the step it shows may come from another device)', async () => {
    const later = '2026-12-11T10:45:00.000Z';
    const busy = en('server.site.busy');
    vi.mocked(api.server.site.contact).mockResolvedValue(pendingView());
    vi.mocked(api.server.site.contactResend).mockResolvedValue(answer(serverSiteContactFixture({ pending: { kind: 'arrival', address: NEW, expiresAt: later, resendsLeft: 2 } })));
    vi.mocked(api.server.site.contactChange).mockRejectedValue(new ApiClientError(429, { code: 'FORBIDDEN', message: busy }));
    const { user } = renderCard();
    const part = await contactPart();
    await codeStep(part);
    const refresh = within(websiteCard()).getByRole('button', { name: `${SVT.refresh} ${SITE.title}` });

    // The code sent again here, then confirmed on the phone: Refresh shows the new address, without "sent again".
    await user.click(byId(SITE_RESEND_ID));
    await waitFor(() => expect(byId(SITE_RESULT_ID)).toHaveTextContent(SITE.resent(clock(later))));
    vi.mocked(api.server.site.contact).mockResolvedValue(ownView({ inUse: NEW }));
    await user.click(refresh);
    await waitFor(() => expect(paragraphs(part, SITE.arrivesAt(NEW))).toHaveLength(1));
    expect(byId(SITE_RESULT_ID)).toBeNull();
    await waitFor(() => expect(politeRegion()).toHaveTextContent(SITE.refreshed));

    // A refusal here (its sentence in the error line), then Refresh: the error line goes too.
    await fillForm(user, part, 'other.inbox.example@gmail.com');
    await user.click(within(part).getByRole('button', { name: SITE.sendCode }));
    await waitFor(() => expect(byId(SITE_ERROR_ID)).toHaveTextContent(busy));
    await waitFor(() => expect(api.server.site.contact).toHaveBeenCalledTimes(3));
    await user.click(refresh);
    await waitFor(() => expect(byId(SITE_ERROR_ID)).toBeNull());
    expect(api.server.site.contact).toHaveBeenCalledTimes(4);
  });
});

describe('what the "Contact us" part says', () => {
  it('the address written on the website in use: where the messages arrive, the address isolated left to right, and "Change the address of the form"', async () => {
    renderCard();
    const part = await contactPart();
    const card = websiteCard();
    expect(card).toHaveClass('server-card', 'site-card');
    expect(within(card).getByText(SITE.intro)).toBeInTheDocument();
    expect(SITE.intro).toContain('Only you, as its owner, see this card.');
    sentence(part, SITE.arrivesAt(PUBLISHED), PUBLISHED);
    expect(within(part).getByText(SITE.isPublished)).toBeInTheDocument();
    expect(within(part).getByRole('button', { name: SITE.change })).toHaveAttribute('id', SITE_CHANGE_ID);
    expect(within(part).queryByRole('button', { name: SITE.back })).not.toBeInTheDocument();
    for (const text of [SITE.formOff, SITE.sendingOff, SITE.none, SITE.savedUnreadable, SITE.noAddress, SITE.keepReading]) {
      expect(within(part).queryByText(text), text).not.toBeInTheDocument();
    }
  });

  it('an address of the owner\'s in use: since when, that only the form\'s messages go there, to keep reading the published mailbox, and both ways', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(ownView());
    renderCard();
    const part = await contactPart();
    sentence(part, SITE.arrivesAt(OWN), OWN);
    expect(within(part).getByText(SITE.isOwn(longDate(CHANGED_AT)))).toBeInTheDocument();
    sentence(part, SITE.onlyFormNow(PUBLISHED), PUBLISHED);
    expect(within(part).getByText(SITE.keepReading)).toBeInTheDocument();
    expect(within(part).queryByText(SITE.isPublished)).not.toBeInTheDocument();
    expect(within(part).getByRole('button', { name: SITE.change })).toBeInTheDocument();
    expect(within(part).getByRole('button', { name: SITE.back })).toHaveAttribute('aria-haspopup', 'dialog');
  });

  it('no address at all: the form cannot deliver, said; a change is offered, no way back without a published address', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(serverSiteContactFixture({ inUse: null, source: 'none', published: null }));
    const { user } = renderCard();
    const part = await contactPart();
    expect(within(part).getByText(SITE.none)).toBeInTheDocument();
    expect(within(part).queryByText(/arrive at:/)).not.toBeInTheDocument();
    expect(within(part).getByRole('button', { name: SITE.change })).toBeInTheDocument();
    expect(within(part).queryByRole('button', { name: SITE.back })).not.toBeInTheDocument();
    // No address written on the website: the form has no sentence about it, so the field's description has none either.
    await user.click(within(part).getByRole('button', { name: SITE.change }));
    await waitFor(() => expect(byId(SITE_ADDRESS_ID)).toHaveFocus());
    expect(byId(SITE_ADDRESS_ID)).toHaveAccessibleDescription(`${SITE.newAddressHint} ${SITE.duty}`);
  });

  it('an address the owner chose that could not be read: the published one in use, the warning, and both ways', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(serverSiteContactFixture({ savedUnreadable: true }));
    renderCard();
    const part = await contactPart();
    sentence(part, SITE.arrivesAt(PUBLISHED), PUBLISHED);
    expect(within(part).getByText(SITE.savedUnreadable)).toBeInTheDocument();
    expect(within(part).getByRole('button', { name: SITE.change })).toBeInTheDocument();
    expect(within(part).getByRole('button', { name: SITE.back })).toBeInTheDocument();
  });

  it('sending e-mail not set up: the sentence first and in place of "Change the address of the form"; "Back" still works', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(ownView({ email: 'notConfigured' }));
    renderCard();
    const part = await contactPart();
    const warning = within(part).getByText(SITE.sendingOff);
    expect(warning.compareDocumentPosition(sentence(part, SITE.arrivesAt(OWN), OWN)) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(part).queryByRole('button', { name: SITE.change })).not.toBeInTheDocument();
    expect(within(part).getByRole('button', { name: SITE.back })).toBeInTheDocument();
  });

  it('the form switched off on the server: said first, before the address line; an account without an e-mail address: said too', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(serverSiteContactFixture({ formEnabled: false, email: 'noAddress' }));
    renderCard();
    const part = await contactPart();
    // The first sentence of the part, so the address line is not read as "it works".
    expect(part.querySelector('p')).toHaveTextContent(SITE.formOff);
    expect(within(part).getByText(SITE.formOff).compareDocumentPosition(sentence(part, SITE.arrivesAt(PUBLISHED), PUBLISHED)) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(part).getByText(SITE.noAddress)).toBeInTheDocument();
    expect(within(part).getByRole('button', { name: SITE.change })).toBeInTheDocument();
  });

  it('"Open the Downloads page" stands in the card\'s intro: the page in the UI language; the Windows and Mac apps ask the shell and show the address when it fails', async () => {
    renderCard();
    const part = await contactPart();
    const link = within(websiteCard()).getByRole('link', { name: SITE.openDownloads });
    expect(link).toHaveAttribute('id', SITE_OPEN_DOWNLOADS_ID);
    expect(link).toHaveAttribute('href', downloadsPageUrl('en'));
    expect(link).toHaveAttribute('target', '_blank');
    expect(link.getAttribute('rel')).toContain('noopener');
    expect(link.compareDocumentPosition(part) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    // The Windows and Mac apps: the shell opens the page.
    vi.mocked(platform.isTauri).mockReturnValue(true);
    vi.mocked(invoke).mockResolvedValue(undefined);
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    await act(async () => {
      link.dispatchEvent(click);
    });
    expect(click.defaultPrevented).toBe(true);
    await waitFor(() => expect(invoke).toHaveBeenCalledWith('open_external_url', { url: downloadsPageUrl('en') }));
    await settle();
    expect(byId(SITE_OPEN_ADDRESS_ID)).toBeNull();
    // An older shell without the page in its list: the address, to open by hand.
    vi.mocked(invoke).mockRejectedValue('command open_external_url not found');
    await act(async () => {
      link.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    });
    await waitFor(() => expect(byId(SITE_OPEN_ADDRESS_ID)).not.toBeNull());
    const address = byId(SITE_OPEN_ADDRESS_ID);
    expect(address).toHaveAttribute('role', 'status');
    expect(address.textContent).toBe(SITE.openByHand(downloadsPageUrl('en')));
    expect(address.querySelector('bdi')).toHaveAttribute('dir', 'ltr');
  });
});

describe('changing the address', () => {
  it('"Change the address of the form" opens the form with the focus in the new address: the Gmail rule, what keeps showing the published address and the duty read with it, the address again, the password, who is told', async () => {
    const { user } = renderCard();
    const part = await contactPart();
    await user.click(within(part).getByRole('button', { name: SITE.change }));
    const address = byId(SITE_ADDRESS_ID);
    await waitFor(() => expect(address).toHaveFocus());
    const form = within(part).getByRole('form', { name: SITE.formTitle });
    expect(within(form).getByRole('heading', { level: 4, name: SITE.formTitle })).toBeInTheDocument();
    sentence(form, SITE.onlyFormNew(PUBLISHED), PUBLISHED);
    // The focus jumps past the sentence above the field (D3: said BEFORE a change), so the field's description holds it.
    expect(address).toHaveAccessibleDescription(`${SITE.newAddressHint} ${SITE.onlyFormNew(PUBLISHED)} ${SITE.duty}`);
    for (const field of [address, byId(SITE_REPEAT_ID)]) {
      expect(field).toHaveAttribute('type', 'email');
      expect(field).toHaveAttribute('inputmode', 'email');
      expect(field).toHaveAttribute('dir', 'ltr');
      expect(field).toHaveAttribute('autocapitalize', 'off');
      expect(field).toHaveAttribute('spellcheck', 'false');
    }
    expect(byId(SITE_PASSWORD_ID)).toHaveAttribute('type', 'password');
    expect(byId(SITE_PASSWORD_ID)).toHaveAttribute('autocomplete', 'current-password');
    const send = within(form).getByRole('button', { name: SITE.sendCode });
    expect(send).toHaveAttribute('type', 'submit');
    expect(send).toHaveAccessibleDescription(SITE.noticeHint);
    expect(send.compareDocumentPosition(within(form).getByRole('button', { name: T.cancel })) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(part).queryByRole('button', { name: SITE.change })).not.toBeInTheDocument();
  });

  it('checks the form before asking the server: each sentence at its field, the first wrong field focused, the count said', async () => {
    const { user } = renderCard();
    const part = await contactPart();
    await user.click(within(part).getByRole('button', { name: SITE.change }));
    const send = await within(part).findByRole('button', { name: SITE.sendCode });
    const address = byId(SITE_ADDRESS_ID);
    const described = (error: string) => `${SITE.newAddressHint} ${error} ${SITE.onlyFormNew(PUBLISHED)} ${SITE.duty}`;

    // Nothing typed: the address and the password.
    await user.click(send);
    await waitFor(() => expect(address).toHaveFocus());
    expect(address).toHaveAccessibleDescription(described(SITE.invalid));
    expect(address).toHaveAttribute('aria-invalid', 'true');
    expect(byId(SITE_PASSWORD_ID)).toHaveAccessibleDescription(SVT.passwordMissing);
    await waitFor(() => expect(assertiveRegion()).toHaveTextContent(T.fixErrors(2)));

    // A keyboard in another language.
    await user.type(address, 'דנה@gmail.com');
    await user.type(byId(SITE_PASSWORD_ID), PASSWORD);
    await user.click(send);
    await waitFor(() => expect(address).toHaveAccessibleDescription(described(SITE.latinOnly)));
    expect(address).toHaveFocus();
    // Another provider.
    await user.clear(address);
    await user.type(address, 'someone@outlook.example');
    await user.click(send);
    await waitFor(() => expect(address).toHaveAccessibleDescription(described(SITE.notGmail)));
    // The address in use, in capitals.
    await user.clear(address);
    await user.type(address, PUBLISHED.toUpperCase());
    await user.click(send);
    await waitFor(() => expect(address).toHaveAccessibleDescription(described(SITE.sameAsNow)));
    // Two different addresses: said at the second field, which takes the focus.
    await user.clear(address);
    await user.type(address, NEW);
    await user.type(byId(SITE_REPEAT_ID), OWN);
    await user.click(send);
    await waitFor(() => expect(byId(SITE_REPEAT_ID)).toHaveFocus());
    expect(byId(SITE_REPEAT_ID)).toHaveAccessibleDescription(SITE.mismatch);
    expect(address).not.toHaveAttribute('aria-invalid');
    expect(api.server.site.contactChange).not.toHaveBeenCalled();

    // The same address in other capitals and with spaces: fine; the address is sent trimmed.
    vi.mocked(api.server.site.contactChange).mockResolvedValue(answer(pendingView()));
    await user.clear(byId(SITE_REPEAT_ID));
    await user.type(byId(SITE_REPEAT_ID), ` ${NEW.toUpperCase()} `);
    await user.click(send);
    expect(api.server.site.contactChange).toHaveBeenCalledWith({ address: NEW, password: PASSWORD });
  });

  it('sends the code: the code step from the answer, the focus in the code field, where the code went said', async () => {
    vi.mocked(api.server.site.contactChange).mockResolvedValue(answer(pendingView()));
    const { user } = renderCard();
    const part = await contactPart();
    await fillForm(user, part);
    await user.click(within(part).getByRole('button', { name: SITE.sendCode }));
    expect(api.server.site.contactChange).toHaveBeenCalledWith({ address: NEW, password: PASSWORD });
    await waitFor(() => expect(byId(SITE_CODE_ID)).toHaveFocus());
    await waitFor(() => expect(politeRegion()).toHaveTextContent(SITE.codeSent(NEW)));
    const step = await codeStep(part);
    sentence(step, SITE.codeSent(NEW), NEW);
    expect(byId(SITE_CODE_ID)).toHaveAccessibleDescription(`${T.resetCodeHint} ${SITE.codeUntil(clock(EXPIRES))}`);
    // The address in use stays above until the code is confirmed; the form and what was typed in it are gone.
    sentence(part, SITE.arrivesAt(PUBLISHED), PUBLISHED);
    expect(byId(SITE_ADDRESS_ID)).toBeNull();
    expect(byId(SITE_PASSWORD_ID)).toBeNull();
    expect(within(part).queryByRole('button', { name: SITE.change })).not.toBeInTheDocument();
    // No second read: the answer carried the view.
    expect(api.server.site.contact).toHaveBeenCalledTimes(1);
  });

  it('the server\'s refusals: the wrong password at its field (emptied), "already so" at the address, a failed code e-mail above the form; the view is read again each time', async () => {
    const wrong = en('server.site.wrongPassword');
    const same = en('server.site.sameAsNow');
    const smtp = en('server.mail.error.sender', { code: 550 });
    vi.mocked(api.server.site.contactChange)
      .mockRejectedValueOnce(new ApiClientError(400, { code: 'WRONG_PASSWORD', message: wrong, field: 'password' }))
      .mockRejectedValueOnce(new ApiClientError(409, { code: 'VALIDATION', message: same, field: 'address' }))
      .mockRejectedValueOnce(new ApiClientError(502, { code: 'OTHER', message: smtp }));
    const { user } = renderCard();
    const part = await contactPart();
    await fillForm(user, part);
    const send = within(part).getByRole('button', { name: SITE.sendCode });

    await user.click(send);
    await waitFor(() => expect(byId(SITE_PASSWORD_ID)).toHaveFocus());
    expect(byId(SITE_PASSWORD_ID)).toHaveValue('');
    expect(byId(SITE_PASSWORD_ID)).toHaveAccessibleDescription(wrong);
    await waitFor(() => expect(assertiveRegion()).toHaveTextContent(wrong));
    await waitFor(() => expect(api.server.site.contact).toHaveBeenCalledTimes(2));

    await user.type(byId(SITE_PASSWORD_ID), PASSWORD);
    await user.click(send);
    await waitFor(() => expect(byId(SITE_ADDRESS_ID)).toHaveAccessibleDescription(`${SITE.newAddressHint} ${same} ${SITE.onlyFormNew(PUBLISHED)} ${SITE.duty}`));
    expect(byId(SITE_ADDRESS_ID)).toHaveFocus();
    // The server's sentence is said, not a count.
    await waitFor(() => expect(assertiveRegion()).toHaveTextContent(same));
    await waitFor(() => expect(api.server.site.contact).toHaveBeenCalledTimes(3));

    await user.click(send);
    await waitFor(() => expect(byId(SITE_ERROR_ID)).toHaveTextContent(SITE.codeFailed(smtp)));
    await waitFor(() => expect(assertiveRegion()).toHaveTextContent(SITE.codeFailed(smtp)));
    // Nothing changed: the form stays with what was typed, and there is no code step.
    expect(byId(SITE_ADDRESS_ID)).toHaveValue(NEW);
    expect(within(part).queryByRole('form', { name: SITE.pendingTitle })).not.toBeInTheDocument();
    await waitFor(() => expect(api.server.site.contact).toHaveBeenCalledTimes(4));
  });

  it('the wrong password, Enter pressed in the password field: the server\'s sentence is said (the focus stays there, so the field is not read again)', async () => {
    const wrong = en('server.site.wrongPassword');
    vi.mocked(api.server.site.contactChange).mockRejectedValue(new ApiClientError(400, { code: 'WRONG_PASSWORD', message: wrong, field: 'password' }));
    const { user } = renderCard();
    const part = await contactPart();
    await fillForm(user, part);
    expect(byId(SITE_PASSWORD_ID)).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(api.server.site.contactChange).toHaveBeenCalledWith({ address: NEW, password: PASSWORD });
    await waitFor(() => expect(assertiveRegion()).toHaveTextContent(wrong));
    expect(assertiveRegion()).not.toHaveTextContent(T.fixErrors(1));
    expect(byId(SITE_PASSWORD_ID)).toHaveFocus();
    expect(byId(SITE_PASSWORD_ID)).toHaveValue('');
    expect(byId(SITE_PASSWORD_ID)).toHaveAccessibleDescription(wrong);
  });

  it.each([
    ['busy, without a field', () => new ApiClientError(429, { code: 'FORBIDDEN', message: en('server.site.busy') })],
    ['the wrong password, at its field', () => new ApiClientError(400, { code: 'WRONG_PASSWORD', message: en('server.site.wrongPassword'), field: 'password' })],
  ])('refused (%s) while a change was started on another device: its code step replaces the form, the sentence stays in the part and is said again once the focus reached the code field', async (_label, refusal) => {
    const error = refusal();
    vi.mocked(api.server.site.contact).mockResolvedValueOnce(serverSiteContactFixture()).mockImplementation(slowly(pendingView()));
    vi.mocked(api.server.site.contactChange).mockRejectedValue(error);
    const { user } = renderCard();
    const part = await contactPart();
    await fillForm(user, part);
    await saidAfterFocus(error.message, SITE_CODE_ID, () => user.click(within(part).getByRole('button', { name: SITE.sendCode })));
    await codeStep(part);
    expect(byId(SITE_ADDRESS_ID)).toBeNull();
    expect(byId(SITE_ERROR_ID)).toHaveTextContent(error.message);
  });

  it('the address written on the website typed as the new one: in use again at once, no code; the result line takes the focus and is said with the e-mail', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(ownView());
    vi.mocked(api.server.site.contactChange).mockResolvedValue(answer(serverSiteContactFixture(), 'sent'));
    const { user } = renderCard();
    const part = await contactPart();
    await fillForm(user, part, PUBLISHED);
    await user.click(within(part).getByRole('button', { name: SITE.sendCode }));
    expect(api.server.site.contactChange).toHaveBeenCalledWith({ address: PUBLISHED, password: PASSWORD });
    await waitFor(() => expect(byId(SITE_RESULT_ID)).toHaveFocus());
    const line = byId(SITE_RESULT_ID);
    expect(within(line).getByText(SITE.publishedTyped)).toBeInTheDocument();
    expect(within(line).getByText(emailOutcome('sent'))).toBeInTheDocument();
    await waitFor(() => expect(politeRegion()).toHaveTextContent(`${SITE.publishedTyped} ${emailOutcome('sent')}`));
    expect(within(part).queryByRole('form')).not.toBeInTheDocument();
    sentence(part, SITE.arrivesAt(PUBLISHED), PUBLISHED);
    expect(within(part).queryByRole('button', { name: SITE.back })).not.toBeInTheDocument();
  });

  it('Cancel closes the form and forgets what was typed; the focus goes back to "Change the address of the form" and the part says that nothing changed', async () => {
    const { user } = renderCard();
    const part = await contactPart();
    await fillForm(user, part);
    await user.click(within(part).getByRole('button', { name: T.cancel }));
    await waitFor(() => expect(byId(SITE_CHANGE_ID)).toHaveFocus());
    expect(byId(SITE_ADDRESS_ID)).toBeNull();
    expect(byId(SITE_RESULT_ID)).toHaveTextContent(SITE.cancelled);
    await waitFor(() => expect(politeRegion()).toHaveTextContent(SITE.cancelled));
    await user.click(byId(SITE_CHANGE_ID));
    await waitFor(() => expect(byId(SITE_ADDRESS_ID)).toHaveFocus());
    expect(byId(SITE_ADDRESS_ID)).toHaveValue('');
    expect(byId(SITE_PASSWORD_ID)).toHaveValue('');
    expect(byId(SITE_RESULT_ID)).toBeNull();
    expect(api.server.site.contactChange).not.toHaveBeenCalled();
  });
});

describe('the change that waits for its code', () => {
  it('started on another device: the code step from the view, below the address still in use; no "Change the address of the form" and no "Back"', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(pendingView(3, { inUse: OWN, source: 'owner', changedAt: CHANGED_AT }));
    renderCard();
    const part = await contactPart();
    const step = await codeStep(part);
    expect(within(step).getByRole('heading', { level: 4, name: SITE.pendingTitle })).toBeInTheDocument();
    sentence(step, SITE.codeSent(NEW), NEW);
    expect(within(step).getByText(SITE.codeUntil(clock(EXPIRES)))).toBeInTheDocument();
    expect(within(step).getByText(SITE.noMail)).toBeInTheDocument();
    expect(within(step).getByText(SITE.pendingNotYou)).toBeInTheDocument();
    // The address in use stays above, unchanged, until the code is confirmed.
    const inUse = sentence(part, SITE.arrivesAt(OWN), OWN);
    expect(inUse.compareDocumentPosition(step) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    // The reset page's code field: the code offered above the keyboard, the number pad, never type="number".
    const field = byId(SITE_CODE_ID);
    expect(field).toHaveAttribute('autocomplete', 'one-time-code');
    expect(field).toHaveAttribute('inputmode', 'numeric');
    expect(field).toHaveAttribute('dir', 'ltr');
    expect(field).toHaveAttribute('maxlength', '12');
    expect(field).not.toHaveAttribute('type', 'number');
    expect(field).toHaveAccessibleDescription(`${T.resetCodeHint} ${SITE.codeUntil(clock(EXPIRES))}`);
    // Confirm first; Confirm submits the form (Enter or Go on a phone keyboard).
    expect(within(step).getAllByRole('button').map((b) => b.textContent)).toEqual([T.confirm, SITE.resend, SITE.cancelChange]);
    expect(within(step).getByRole('button', { name: T.confirm })).toHaveAttribute('type', 'submit');
    expect(within(part).queryByRole('button', { name: SITE.change })).not.toBeInTheDocument();
    expect(within(part).queryByRole('button', { name: SITE.back })).not.toBeInTheDocument();
  });

  it('confirms with the code typed on any keyboard (Enter): the new address in use, the result line focused and said with the e-mail', async () => {
    const now = '2026-12-11T12:00:00.000Z';
    vi.mocked(api.server.site.contact).mockResolvedValue(pendingView());
    vi.mocked(api.server.site.contactConfirm).mockResolvedValue(answer(ownView({ inUse: NEW, changedAt: now }), 'sent'));
    const { user } = renderCard();
    const part = await contactPart();
    await codeStep(part);
    await user.type(byId(SITE_CODE_ID), '١٢٣ ٤٥٦{Enter}');
    expect(api.server.site.contactConfirm).toHaveBeenCalledWith({ code: '123456' });
    await waitFor(() => expect(byId(SITE_RESULT_ID)).toHaveFocus());
    const line = byId(SITE_RESULT_ID);
    sentence(line, SITE.changed(NEW), NEW);
    expect(within(line).getByText(emailOutcome('sent'))).toBeInTheDocument();
    expect(within(line).getByText(SITE.checkIt)).toBeInTheDocument();
    await waitFor(() => expect(politeRegion()).toHaveTextContent(`${SITE.changed(NEW)} ${emailOutcome('sent')} ${SITE.checkIt}`));
    // The answer's view: the new address in use, since today, and the way back.
    expect(within(part).queryByRole('form', { name: SITE.pendingTitle })).not.toBeInTheDocument();
    sentence(part, SITE.arrivesAt(NEW), NEW);
    expect(within(part).getByText(SITE.isOwn(longDate(now)))).toBeInTheDocument();
    sentence(part, SITE.onlyFormNow(PUBLISHED), PUBLISHED);
    expect(within(part).getByRole('button', { name: SITE.back })).toBeInTheDocument();
    expect(api.server.site.contact).toHaveBeenCalledTimes(1);
  });

  it('a code that is not 6 digits is said at the field first; a wrong one: the server\'s sentence at the field, the code selected to type over, said at once; the step stays', async () => {
    const wrong = en('server.site.codeWrong', { left: 4 });
    vi.mocked(api.server.site.contact).mockResolvedValue(pendingView());
    vi.mocked(api.server.site.contactConfirm).mockRejectedValue(new ApiClientError(400, { code: 'VALIDATION', message: wrong, field: 'code' }));
    const { user } = renderCard();
    const part = await contactPart();
    const step = await codeStep(part);
    const field = byId(SITE_CODE_ID);
    const confirm = within(step).getByRole('button', { name: T.confirm });

    await user.type(field, '12345');
    await user.click(confirm);
    await waitFor(() => expect(field).toHaveFocus());
    expect(field).toHaveAccessibleDescription(`${T.resetCodeHint} ${T.resetCodeInvalid} ${SITE.codeUntil(clock(EXPIRES))}`);
    await waitFor(() => expect(assertiveRegion()).toHaveTextContent(`${T.fixErrors(1)} ${T.resetCodeInvalid}`));
    expect(api.server.site.contactConfirm).not.toHaveBeenCalled();

    await user.type(field, '6');
    expect(field).toHaveValue('123456');
    expect(field).not.toHaveAttribute('aria-invalid');
    await user.click(confirm);
    expect(api.server.site.contactConfirm).toHaveBeenCalledWith({ code: '123456' });
    await waitFor(() => expect(field).toHaveAttribute('aria-invalid', 'true'));
    expect(field).toHaveFocus();
    expect(field).toHaveAccessibleDescription(`${T.resetCodeHint} ${wrong} ${SITE.codeUntil(clock(EXPIRES))}`);
    expect([field.selectionStart, field.selectionEnd]).toEqual([0, 6]);
    await waitFor(() => expect(assertiveRegion()).toHaveTextContent(wrong));
    // The view was read again: the change still waits, so the step stays (no error line above it).
    await waitFor(() => expect(api.server.site.contact).toHaveBeenCalledTimes(2));
    expect(within(part).getByRole('form', { name: SITE.pendingTitle })).toBe(step);
    expect(byId(SITE_ERROR_ID)).toBeNull();
  });

  it('a refusal that ended the change (the fifth wrong code): the view is read again, the code step goes, the sentence stays and the focus goes to "Change the address of the form"', async () => {
    const last = en('server.site.codeWrongLast', { max: 5 });
    vi.mocked(api.server.site.contact).mockResolvedValueOnce(pendingView()).mockResolvedValue(serverSiteContactFixture());
    vi.mocked(api.server.site.contactConfirm).mockRejectedValue(new ApiClientError(409, { code: 'FORBIDDEN', message: last }));
    const { user } = renderCard();
    const part = await contactPart();
    await codeStep(part);
    await user.type(byId(SITE_CODE_ID), '222222{Enter}');
    await waitFor(() => expect(byId(SITE_CHANGE_ID)).toHaveFocus());
    expect(within(part).queryByRole('form', { name: SITE.pendingTitle })).not.toBeInTheDocument();
    expect(byId(SITE_ERROR_ID)).toHaveTextContent(last);
    await waitFor(() => expect(assertiveRegion()).toHaveTextContent(last));
    expect(api.server.site.contact).toHaveBeenCalledTimes(2);
    sentence(part, SITE.arrivesAt(PUBLISHED), PUBLISHED);
  });

  it.each([
    ['the fifth wrong code', 'confirm'],
    ['"Send the code again" after the code expired', 'resend'],
  ] as const)('a refusal that ended the change (%s) is said again once the focus reached "Change the address of the form", which waits for the second read', async (_label, action) => {
    const message = action === 'confirm' ? en('server.site.codeWrongLast', { max: 5 }) : en('server.site.expired');
    const refusal = new ApiClientError(409, { code: 'FORBIDDEN', message });
    vi.mocked(api.server.site.contact).mockResolvedValueOnce(pendingView()).mockImplementation(slowly(serverSiteContactFixture()));
    vi.mocked(api.server.site.contactConfirm).mockRejectedValue(refusal);
    vi.mocked(api.server.site.contactResend).mockRejectedValue(refusal);
    const { user } = renderCard();
    const part = await contactPart();
    await codeStep(part);
    await saidAfterFocus(message, SITE_CHANGE_ID, async () => {
      if (action === 'confirm') await user.type(byId(SITE_CODE_ID), '222222{Enter}');
      else await user.click(byId(SITE_RESEND_ID));
    });
    expect(byId(SITE_ERROR_ID)).toHaveTextContent(message);
    expect(within(part).queryByRole('form', { name: SITE.pendingTitle })).not.toBeInTheDocument();
  });

  it('"Send the code again" refused when it was the last one allowed: the button goes, and the sentence is said again once the focus reached the code field', async () => {
    const none = en('server.site.noResendsLeft');
    vi.mocked(api.server.site.contact).mockResolvedValueOnce(pendingView(1)).mockImplementation(slowly(pendingView(0)));
    vi.mocked(api.server.site.contactResend).mockRejectedValue(new ApiClientError(409, { code: 'FORBIDDEN', message: none }));
    const { user } = renderCard();
    const part = await contactPart();
    const step = await codeStep(part);
    await saidAfterFocus(none, SITE_CODE_ID, () => user.click(byId(SITE_RESEND_ID)));
    expect(byId(SITE_RESEND_ID)).toBeNull();
    expect(within(part).getByRole('form', { name: SITE.pendingTitle })).toBe(step);
    expect(byId(SITE_ERROR_ID)).toHaveTextContent(none);
  });

  it('a code that is not 6 digits, Enter pressed in the field: the reason is said with the count (the focus stays there, so the field is not read again)', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(pendingView());
    const { user } = renderCard();
    const part = await contactPart();
    await codeStep(part);
    await user.type(byId(SITE_CODE_ID), '12345{Enter}');
    await waitFor(() => expect(assertiveRegion()).toHaveTextContent(`${T.fixErrors(1)} ${T.resetCodeInvalid}`));
    expect(byId(SITE_CODE_ID)).toHaveFocus();
    expect(byId(SITE_CODE_ID)).toHaveAttribute('aria-invalid', 'true');
    expect(api.server.site.contactConfirm).not.toHaveBeenCalled();
  });

  it('"Send the code again": the new time shown and said, the focus stays; with the last one sent the button goes and the focus goes to the code field', async () => {
    const later = '2026-12-11T10:45:00.000Z';
    vi.mocked(api.server.site.contact).mockResolvedValue(pendingView(2));
    vi.mocked(api.server.site.contactResend)
      .mockResolvedValueOnce(answer(serverSiteContactFixture({ pending: { kind: 'arrival', address: NEW, expiresAt: later, resendsLeft: 1 } })))
      .mockResolvedValueOnce(answer(serverSiteContactFixture({ pending: { kind: 'arrival', address: NEW, expiresAt: later, resendsLeft: 0 } })));
    const { user } = renderCard();
    const part = await contactPart();
    await codeStep(part);
    const resend = byId(SITE_RESEND_ID);
    await user.click(resend);
    expect(api.server.site.contactResend).toHaveBeenCalledWith();
    await waitFor(() => expect(byId(SITE_RESULT_ID)).toHaveTextContent(SITE.resent(clock(later))));
    await waitFor(() => expect(politeRegion()).toHaveTextContent(SITE.resent(clock(later))));
    expect(resend).toHaveFocus();
    expect(within(part).getByText(SITE.codeUntil(clock(later)))).toBeInTheDocument();

    await user.click(resend);
    await waitFor(() => expect(byId(SITE_CODE_ID)).toHaveFocus());
    expect(byId(SITE_RESEND_ID)).toBeNull();
    expect(api.server.site.contactResend).toHaveBeenCalledTimes(2);
  });

  it('"Send the code again" refused: a failed e-mail says that nothing changed and the step stays; a change ended elsewhere leaves the step', async () => {
    const smtp = en('server.mail.error.sender', { code: 550 });
    const none = en('server.site.noPending');
    vi.mocked(api.server.site.contact).mockResolvedValue(pendingView());
    vi.mocked(api.server.site.contactResend)
      .mockRejectedValueOnce(new ApiClientError(502, { code: 'OTHER', message: smtp }))
      .mockRejectedValueOnce(new ApiClientError(409, { code: 'FORBIDDEN', message: none }));
    const { user } = renderCard();
    const part = await contactPart();
    const step = await codeStep(part);
    await user.click(byId(SITE_RESEND_ID));
    await waitFor(() => expect(byId(SITE_ERROR_ID)).toHaveTextContent(SITE.codeFailed(smtp)));
    await waitFor(() => expect(assertiveRegion()).toHaveTextContent(SITE.codeFailed(smtp)));
    await waitFor(() => expect(api.server.site.contact).toHaveBeenCalledTimes(2));
    expect(within(part).getByRole('form', { name: SITE.pendingTitle })).toBe(step);

    // Cancelled on another device meanwhile: the view says that nothing waits.
    vi.mocked(api.server.site.contact).mockResolvedValue(serverSiteContactFixture());
    await user.click(byId(SITE_RESEND_ID));
    await waitFor(() => expect(byId(SITE_CHANGE_ID)).toHaveFocus());
    expect(byId(SITE_ERROR_ID)).toHaveTextContent(none);
    expect(within(part).queryByRole('form', { name: SITE.pendingTitle })).not.toBeInTheDocument();
  });

  it('"Cancel the change": the change ends, the focus goes to "Change the address of the form" and the sentence is said', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(pendingView());
    vi.mocked(api.server.site.contactCancel).mockResolvedValue(answer(serverSiteContactFixture()));
    const { user } = renderCard();
    const part = await contactPart();
    const step = await codeStep(part);
    await user.type(byId(SITE_CODE_ID), '12');
    await user.click(within(step).getByRole('button', { name: SITE.cancelChange }));
    expect(api.server.site.contactCancel).toHaveBeenCalledWith();
    await waitFor(() => expect(byId(SITE_CHANGE_ID)).toHaveFocus());
    expect(byId(SITE_RESULT_ID)).toHaveTextContent(SITE.changeCancelled);
    await waitFor(() => expect(politeRegion()).toHaveTextContent(SITE.changeCancelled));
    expect(within(part).queryByRole('form', { name: SITE.pendingTitle })).not.toBeInTheDocument();
    sentence(part, SITE.arrivesAt(PUBLISHED), PUBLISHED);
  });
});

describe('"Set the form back to the website\'s address"', () => {
  it('asks for the password in a dialog that names the address; Cancel gives the focus back; an empty or wrong password stays there; then the result takes the focus', async () => {
    const wrong = en('server.site.wrongPassword');
    vi.mocked(api.server.site.contact).mockResolvedValue(ownView());
    vi.mocked(api.server.site.contactReset)
      .mockRejectedValueOnce(new ApiClientError(400, { code: 'WRONG_PASSWORD', message: wrong, field: 'password' }))
      .mockResolvedValueOnce(answer(serverSiteContactFixture(), 'sent'));
    const { user } = renderCard();
    const part = await contactPart();
    const back = within(part).getByRole('button', { name: SITE.back });

    await user.click(back);
    let dialog = await screen.findByRole('dialog', { name: SITE.backTitle });
    sentence(dialog, SITE.backMessage(PUBLISHED), PUBLISHED);
    expect(dialog).toHaveAccessibleDescription(SITE.backMessage(PUBLISHED));
    await user.click(within(dialog).getByRole('button', { name: T.cancel }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await waitFor(() => expect(back).toHaveFocus());
    await waitFor(() => expect(politeRegion()).toHaveTextContent(SITE.cancelled));

    await user.click(back);
    dialog = await screen.findByRole('dialog', { name: SITE.backTitle });
    const confirm = within(dialog).getByRole('button', { name: SITE.backConfirm });
    const password = within(dialog).getByLabelText(new RegExp(`^${T.password}`));
    // No password: nothing is asked; the dialog says so at the field and announces it.
    await user.click(confirm);
    await waitFor(() => expect(password).toHaveAccessibleDescription(SVT.passwordMissing));
    await waitFor(() => expect(within(dialog).getByTestId('live-region-assertive')).toHaveTextContent(SVT.passwordMissing));
    expect(api.server.site.contactReset).not.toHaveBeenCalled();

    await user.type(password, 'wrong-password');
    await user.click(confirm);
    await waitFor(() => expect(password).toHaveAccessibleDescription(wrong));
    expect(api.server.site.contactReset).toHaveBeenLastCalledWith({ password: 'wrong-password' });
    await waitFor(() => expect(api.server.site.contact).toHaveBeenCalledTimes(2));
    expect(screen.getByRole('dialog', { name: SITE.backTitle })).toBe(dialog);

    await user.clear(password);
    await user.type(password, PASSWORD);
    await user.click(confirm);
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(api.server.site.contactReset).toHaveBeenLastCalledWith({ password: PASSWORD });
    // The button that opened the dialog is gone: the result takes the focus.
    await waitFor(() => expect(byId(SITE_RESULT_ID)).toHaveFocus());
    const line = byId(SITE_RESULT_ID);
    sentence(line, SITE.backDone(PUBLISHED), PUBLISHED);
    expect(within(line).getByText(emailOutcome('sent'))).toBeInTheDocument();
    await waitFor(() => expect(politeRegion()).toHaveTextContent(`${SITE.backDone(PUBLISHED)}. ${emailOutcome('sent')}`));
    sentence(part, SITE.arrivesAt(PUBLISHED), PUBLISHED);
    expect(within(part).getByText(SITE.isPublished)).toBeInTheDocument();
    expect(within(part).queryByRole('button', { name: SITE.back })).not.toBeInTheDocument();
  });

  it('nothing left to go back from (done on another device): the dialog closes, the sentence stays in the part and the focus goes to "Change the address of the form"', async () => {
    const already = en('server.site.alreadyPublished');
    vi.mocked(api.server.site.contact).mockResolvedValueOnce(ownView()).mockResolvedValue(serverSiteContactFixture());
    vi.mocked(api.server.site.contactReset).mockRejectedValue(new ApiClientError(409, { code: 'FORBIDDEN', message: already }));
    const { user } = renderCard();
    const part = await contactPart();
    await user.click(within(part).getByRole('button', { name: SITE.back }));
    const dialog = await screen.findByRole('dialog', { name: SITE.backTitle });
    await user.type(within(dialog).getByLabelText(new RegExp(`^${T.password}`)), PASSWORD);
    await user.click(within(dialog).getByRole('button', { name: SITE.backConfirm }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await waitFor(() => expect(byId(SITE_CHANGE_ID)).toHaveFocus());
    expect(byId(SITE_ERROR_ID)).toHaveTextContent(already);
    await waitFor(() => expect(assertiveRegion()).toHaveTextContent(already));
    expect(within(part).queryByRole('button', { name: SITE.back })).not.toBeInTheDocument();
  });
});

describe('what is said about the e-mail of a change', () => {
  // An account without an e-mail address: the server answers 'noAddress' for the e-mail to the account address and
  // still sends the copy to the original address of the website (D12 as the owner page changed it, OWNER-PAGE.md B.6
  // rule 2; in these fixtures the original address is also the one written on the website), so "No e-mail was sent
  // about it" would be false.
  const noAccountAddress: Partial<ServerSiteContact> = { email: 'noAddress' };

  it('no address on the account, a code confirmed and then the address written on the website typed: the copy to the original address is said, not "No e-mail was sent"', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(pendingView(3, noAccountAddress));
    vi.mocked(api.server.site.contactConfirm).mockResolvedValue(answer(ownView({ ...noAccountAddress, inUse: NEW }), 'noAddress'));
    vi.mocked(api.server.site.contactChange).mockResolvedValue(answer(serverSiteContactFixture(noAccountAddress), 'noAddress'));
    const { user } = renderCard();
    const part = await contactPart();
    await codeStep(part);

    await user.type(byId(SITE_CODE_ID), '123456{Enter}');
    await waitFor(() => expect(byId(SITE_RESULT_ID)).toHaveFocus());
    let line = byId(SITE_RESULT_ID);
    expect(within(line).getByText(SITE.noAddress)).toBeInTheDocument();
    expect(line).not.toHaveTextContent(emailOutcome('noAddress'));
    await waitFor(() => expect(politeRegion()).toHaveTextContent(`${SITE.changed(NEW)} ${SITE.noAddress} ${SITE.checkIt}`));

    await fillForm(user, part, PUBLISHED);
    await user.click(within(part).getByRole('button', { name: SITE.sendCode }));
    await waitFor(() => expect(byId(SITE_RESULT_ID)).toHaveFocus());
    line = byId(SITE_RESULT_ID);
    expect(within(line).getByText(SITE.publishedTyped)).toBeInTheDocument();
    expect(within(line).getByText(SITE.noAddress)).toBeInTheDocument();
    expect(line).not.toHaveTextContent(emailOutcome('noAddress'));
    await waitFor(() => expect(politeRegion()).toHaveTextContent(`${SITE.publishedTyped} ${SITE.noAddress}`));
  });

  it('no address on the account, "Set the form back to the website\'s address" done: the copy is said, not "No e-mail was sent"', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(ownView(noAccountAddress));
    vi.mocked(api.server.site.contactReset).mockResolvedValue(answer(serverSiteContactFixture(noAccountAddress), 'noAddress'));
    const { user } = renderCard();
    const part = await contactPart();
    await user.click(within(part).getByRole('button', { name: SITE.back }));
    const dialog = await screen.findByRole('dialog', { name: SITE.backTitle });
    await user.type(within(dialog).getByLabelText(new RegExp(`^${T.password}`)), PASSWORD);
    await user.click(within(dialog).getByRole('button', { name: SITE.backConfirm }));
    await waitFor(() => expect(byId(SITE_RESULT_ID)).toHaveFocus());
    const line = byId(SITE_RESULT_ID);
    expect(within(line).getByText(SITE.noAddress)).toBeInTheDocument();
    expect(line).not.toHaveTextContent(emailOutcome('noAddress'));
    await waitFor(() => expect(politeRegion()).toHaveTextContent(`${SITE.backDone(PUBLISHED)}. ${SITE.noAddress}`));
  });

  it('no address on the account and no original address of the website (none written on it either): nothing was sent at all, and that is what is said', async () => {
    const nothing: Partial<ServerSiteContact> = { email: 'noAddress', published: null, original: null, shownSource: 'none' };
    vi.mocked(api.server.site.contact).mockResolvedValue(pendingView(3, { ...nothing, inUse: null, source: 'none' }));
    vi.mocked(api.server.site.contactConfirm).mockResolvedValue(answer(ownView({ ...nothing, inUse: NEW }), 'noAddress'));
    const { user } = renderCard();
    const part = await contactPart();
    await codeStep(part);
    await user.type(byId(SITE_CODE_ID), '123456{Enter}');
    await waitFor(() => expect(byId(SITE_RESULT_ID)).toHaveFocus());
    const line = byId(SITE_RESULT_ID);
    expect(within(line).getByText(emailOutcome('noAddress'))).toBeInTheDocument();
    expect(within(line).queryByText(SITE.noAddress)).not.toBeInTheDocument();
  });
});

describe('locking the app', () => {
  it('forgets the password of the form but not the step: the form stays open with the address', async () => {
    const { user } = renderCard();
    const part = await contactPart();
    await fillForm(user, part);
    act(() => lockApp());
    await waitFor(() => expect(byId(SITE_PASSWORD_ID)).toHaveValue(''));
    expect(byId(SITE_ADDRESS_ID)).toHaveValue(NEW);
    expect(byId(SITE_REPEAT_ID)).toHaveValue(NEW);
    expect(within(part).getByRole('form', { name: SITE.formTitle })).toBeInTheDocument();
  });

  it('forgets the code but not the step: the waiting change is still shown', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(pendingView());
    const { user } = renderCard();
    const part = await contactPart();
    const step = await codeStep(part);
    await user.type(byId(SITE_CODE_ID), '123');
    act(() => lockApp());
    await waitFor(() => expect(byId(SITE_CODE_ID)).toHaveValue(''));
    expect(within(part).getByRole('form', { name: SITE.pendingTitle })).toBe(step);
  });

  it('closes the dialog of "Back" (it holds the password) without asking the server', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(ownView());
    const { user } = renderCard();
    const part = await contactPart();
    await user.click(within(part).getByRole('button', { name: SITE.back }));
    const dialog = await screen.findByRole('dialog', { name: SITE.backTitle });
    await user.type(within(dialog).getByLabelText(new RegExp(`^${T.password}`)), PASSWORD);
    act(() => lockApp());
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(api.server.site.contactReset).not.toHaveBeenCalled();
    expect(within(part).getByRole('button', { name: SITE.back })).toBeInTheDocument();
  });
});

describe('languages', () => {
  it('Hebrew: the card in Hebrew, each address isolated left to right at the end of its sentence', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(ownView());
    renderCard('he');
    const heading = await screen.findByRole('heading', { level: 2, name: he('settings.site.title') });
    expect(heading).toHaveTextContent('אתר');
    const part = await contactPart();
    expect(within(part).getByRole('heading', { level: 3 })).toHaveTextContent(he('settings.site.contact.title'));
    const line = await waitFor(() => sentence(part, he('settings.site.contact.arrivesAt', { address: OWN }), OWN));
    expect(line.lastChild).toBe(line.querySelector('bdi'));
    const only = sentence(part, he('settings.site.contact.onlyFormNow', { published: PUBLISHED }), PUBLISHED);
    expect(only.lastChild).toBe(only.querySelector('bdi'));
    expect(within(websiteCard()).getByRole('link', { name: he('shell.update.openDownloads') })).toHaveAttribute('href', downloadsPageUrl('he'));
    expect(within(part).getByRole('button', { name: he('settings.site.contact.change') })).toBeInTheDocument();
  });

  it('every text of the card is in all 20 languages, with the English placeholders and the brand kept', async () => {
    const { LOCALE_CODES, hasMessage, getCatalog } = await import('@shared/i18n');
    const english = getCatalog('en');
    const keys = [...Object.keys(english).filter((k) => k.startsWith('settings.site.')), 'settings.server.siteMoved'];
    expect(keys.length).toBeGreaterThan(40);
    const placeholders = (text: string | undefined) => [...(text ?? '').matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
    for (const code of LOCALE_CODES) {
      const catalog = getCatalog(code);
      for (const key of keys) {
        expect(hasMessage(code, key), `${code} ${key}`).toBe(true);
        expect(placeholders(catalog[key]), `${code} ${key}`).toEqual(placeholders(english[key]));
      }
      if (code !== 'en') {
        expect(catalog['settings.site.intro'], code).toContain('Your Personal Diary');
        expect(catalog['settings.site.contact.duty'], code).not.toBe(english['settings.site.contact.duty']);
      }
    }
  });
});
