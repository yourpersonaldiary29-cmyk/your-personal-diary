/**
 * The first part of the owner's Website card, "The address written on the website" (SiteShown.tsx; docs/server-tasks/
 * OWNER-PAGE.md B.8, B.11 and F.2 part B), and how it lives with the card's "Contact us" part (SiteContact.tsx): the
 * order of the card and the reading order of the part; what JAWS reads in forms mode (the descriptions of the new
 * address and of "Send a code to the new address"); a name of its own for every button of the card; the change form
 * checked as the server checks it, Gmail's username rule included; what happens to the form's messages, said by name
 * before the code is sent and again in the result; the code step of kind 'shown', the results and "Back to the
 * original address"; every refusal followed by a quiet second read, and every sentence that goes with a late focus
 * move said after the move; one waiting change for both parts (each part says when the other's waits); one change
 * form open at a time (each part says when the other's form is open, in place of its "Change"); a server that cannot
 * change the address (a saved address kept there and not used, with "Back" to remove it) and sending e-mail that is
 * not set up; locking; the addresses isolated left to right in Hebrew. Fictional addresses only; the API module is a
 * mock (no network).
 */
import { useState, type ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, screen, waitFor, within } from '@testing-library/react';
import type { ServerInfo, ServerSettings, ServerSiteContact, ServerSiteContactResult } from '@shared/types';
import * as api from '@/api';
import { __resetConnectionForTests, ApiClientError, setServerInfo } from '@/api';
import { T } from '@/constants/texts';
import { LockContext } from '@/context/LockContext';
import { trWith } from '@/i18n/runtime';
import { pinLocaleForTests } from '@/i18n/test-utils';
import { SITE_PUBLISHED_FIXTURE, serverDownloadsFixture, serverSiteContactFixture } from '@/test/api-mock';
import { assertiveRegion, politeRegion, renderWithProviders, sampleUser } from '@/test/render';
import { formatClock, formatLongDate, nowHHMM, toIsoDate } from '@/utils/dates';
import * as platform from '@/utils/platform';
import { DLT, SVT, emailOutcome } from './serverTexts';
import { SITE_ADDRESS_ID, SITE_BACK_ID, SITE_CHANGE_ID, SITE_PASSWORD_ID, SITE_REPEAT_ID, SITE_RESULT_ID, arrivalPendingOf } from './SiteContact';
import { SiteSection } from './SiteSection';
import {
  SHOWN_ADDRESS_ID,
  SHOWN_BACK_ID,
  SHOWN_CHANGE_ID,
  SHOWN_ERROR_ID,
  SHOWN_PASSWORD_ID,
  SHOWN_REPEAT_ID,
  SHOWN_RESULT_ID,
  canChangeShown,
  canGoBackShown,
  shownFormErrors,
  shownPendingOf,
} from './SiteShown';
import { SITE_ADDRESS_CLASS, SITE_CODE_ID, SITE_RESEND_ID, noticeOutcome } from './siteStep';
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
/**
 * The original address of the website (the fixture's: the release wrote it into the pages), an address the owner chose
 * for the website before, one he chose for the "Contact us" form, and the new one he types.
 */
const ORIGINAL = SITE_PUBLISHED_FIXTURE;
const SHOWN = 'shown.inbox.example@gmail.com';
const OWN = 'form.inbox.example@gmail.com';
const NEW = 'new.inbox.example@gmail.com';
/** When the code of the waiting change stops working; when the owner chose SHOWN and OWN (midday UTC: one date everywhere). */
const EXPIRES = '2026-12-11T10:30:00.000Z';
const SHOWN_AT = '2026-12-02T12:00:00.000Z';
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

/** The view while the website shows the address the owner chose for it (SHOWN); the form's messages follow it. */
function shownView(overrides: Partial<ServerSiteContact> = {}): ServerSiteContact {
  return serverSiteContactFixture({ published: SHOWN, inUse: SHOWN, shownSource: 'owner', shownChangedAt: SHOWN_AT, ...overrides });
}
/** The fields of a view while the address the owner chose for the form (OWN) is in use: it stays when the website's changes. */
const ownArrival: Partial<ServerSiteContact> = { inUse: OWN, source: 'owner', changedAt: CHANGED_AT };
/** The view while a change of the address written on the website to NEW waits for its code (the original address shown). */
function shownPendingView(resendsLeft = 3, overrides: Partial<ServerSiteContact> = {}, expiresAt = EXPIRES): ServerSiteContact {
  return serverSiteContactFixture({ pending: { kind: 'shown', address: NEW, expiresAt, resendsLeft }, ...overrides });
}
/** The view while a change of the form's address to NEW waits for its code (the other part's change). */
function arrivalPendingView(overrides: Partial<ServerSiteContact> = {}): ServerSiteContact {
  return serverSiteContactFixture({ pending: { kind: 'arrival', address: NEW, expiresAt: EXPIRES, resendsLeft: 3 }, ...overrides });
}
/** The answer of a POST of the card. */
function answer(contact: ServerSiteContact, email: ServerSiteContactResult['email'] = null): ServerSiteContactResult {
  return { contact, email };
}
/** The clock time and the long date of an ISO moment on this device, as the card shows them. */
const clock = (iso: string) => formatClock(nowHHMM(new Date(iso)));
const longDate = (iso: string) => formatLongDate(toIsoDate(new Date(iso)));
const byId = (id: string) => document.getElementById(id) as HTMLInputElement;
/** Lets every pending answer and the renders after it settle. */
const settle = () => act(async () => new Promise<void>((r) => setTimeout(r, 20)));
const websiteCard = () => screen.getByRole('heading', { level: 2, name: SITE.title }).closest('section') as HTMLElement;

/** The part of the address written on the website (its h3 names it); it is there once the card's read has answered. */
async function shownPart(): Promise<HTMLElement> {
  const heading = await screen.findByRole('heading', { level: 3, name: SITE.shownTitle });
  return heading.closest('section') as HTMLElement;
}
/** The "Contact us" part of the card, once its read has answered. */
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
 * move is cut off (the helper of SiteSection.test.tsx).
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

/** The text of every paragraph of `container`, in the order a screen reader reads them. */
const texts = (container: HTMLElement) => Array.from(container.querySelectorAll('p')).map((p) => p.textContent);
/** The one paragraph whose whole text is `text`; with `address`, that address is isolated left to right inside it. */
function sentence(container: HTMLElement, text: string, address?: string): HTMLElement {
  const found = Array.from(container.querySelectorAll('p')).filter((p) => p.textContent === text);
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
/**
 * The accessible names of the buttons of `container`, in their order, as a screen reader's list of buttons reads them
 * (the name a role query computes: a password field's toggle, for example, holds both of its labels and is named by one).
 */
function buttonNames(container: HTMLElement): string[] {
  const names = new Map<Element, string>();
  within(container).queryAllByRole('button', { hidden: true, name: (name, element) => (names.set(element, name), true) });
  return within(container).queryAllByRole('button').map((button) => names.get(button) ?? '');
}

/** Opens the change form of this part (the focus lands in the new address) and fills it: the address, the same again, the password. */
async function fillForm(user: User, part: HTMLElement, address = NEW, repeat = address) {
  await user.click(within(part).getByRole('button', { name: SITE.shownChange }));
  await waitFor(() => expect(byId(SHOWN_ADDRESS_ID)).toHaveFocus());
  await user.type(byId(SHOWN_ADDRESS_ID), address);
  await user.type(byId(SHOWN_REPEAT_ID), repeat);
  await user.type(byId(SHOWN_PASSWORD_ID), PASSWORD);
}

/** Opens the dialog of "Back to the original address" and types the password in it. */
async function openBack(user: User, part: HTMLElement, password = PASSWORD): Promise<HTMLElement> {
  await user.click(within(part).getByRole('button', { name: SITE.shownBack }));
  const dialog = await screen.findByRole('dialog', { name: SITE.shownBackTitle });
  if (password) await user.type(within(dialog).getByLabelText(new RegExp(`^${T.password}`)), password);
  return dialog;
}

beforeEach(() => {
  __resetConnectionForTests();
  setServerInfo({ ...hostedInfo });
  vi.mocked(platform.isTauri).mockReturnValue(false);
  vi.mocked(api.server.info).mockReset().mockResolvedValue({ ...hostedInfo });
  vi.mocked(api.server.getSettings).mockReset().mockResolvedValue({ ...ownerSettings });
  vi.mocked(api.server.site.contact).mockReset().mockResolvedValue(serverSiteContactFixture());
  vi.mocked(api.server.site.contactChange).mockReset();
  vi.mocked(api.server.site.contactResend).mockReset();
  vi.mocked(api.server.site.contactConfirm).mockReset();
  vi.mocked(api.server.site.contactCancel).mockReset();
  vi.mocked(api.server.site.contactReset).mockReset();
  vi.mocked(api.server.site.shownChange).mockReset();
  vi.mocked(api.server.site.shownReset).mockReset();
  vi.mocked(api.server.downloads.list).mockReset().mockResolvedValue(serverDownloadsFixture());
  vi.mocked(api.auth.sessions).mockReset().mockResolvedValue([]);
});

afterEach(() => {
  __resetConnectionForTests();
});

describe('helpers', () => {
  // The helpers word their texts in the current language; render.tsx pins Hebrew before every test.
  pinLocaleForTests('en');

  it('checks the change form as the server does: Gmail with the server\'s domains and Gmail\'s username rule, not the address shown now, the same address twice without regard to case, the password', () => {
    const view = shownView();
    expect(shownFormErrors(view, '', '', '')).toEqual({ address: SITE.invalid, password: SVT.passwordMissing });
    expect(shownFormErrors(view, '   ', '', PASSWORD)).toEqual({ address: SITE.invalid });
    expect(shownFormErrors(view, 'no-at-sign.gmail.com', 'no-at-sign.gmail.com', PASSWORD)).toEqual({ address: SITE.invalid });
    expect(shownFormErrors(view, 'דנה@gmail.com', 'דנה@gmail.com', PASSWORD)).toEqual({ address: SITE.latinOnly });
    expect(shownFormErrors(view, 'someone@outlook.example', 'someone@outlook.example', PASSWORD)).toEqual({ address: SITE.notGmail });
    // Gmail's username rule: a sign that a mailto: link would read as a second address, a +tag, signs Gmail never
    // gives, two dots in a row, a dot at either end - the new sentence of this part.
    for (const typed of ['a?cc=x@gmail.com', 'owner+site@gmail.com', 'first_last@gmail.com', 'two..dots@gmail.com', '.start@gmail.com', 'end.@gmail.com']) {
      expect(shownFormErrors(view, typed, typed, PASSWORD), typed).toEqual({ address: SITE.shownNotGmailName });
    }
    expect(SITE.shownNotGmailName).toBe(en('settings.site.shown.notGmailName'));
    // The domains the server reported, not a list of the app's own.
    expect(shownFormErrors({ ...view, domains: ['example.org'] }, 'someone@example.org', 'someone@example.org', PASSWORD)).toEqual({});
    expect(shownFormErrors({ ...view, domains: ['example.org'] }, NEW, NEW, PASSWORD)).toEqual({ address: SITE.notGmail });
    // The address shown now, in other capitals and with spaces around it.
    expect(shownFormErrors(view, ` ${SHOWN.toUpperCase()} `, SHOWN, PASSWORD)).toEqual({ address: SITE.shownSameAsNow });
    expect(shownFormErrors(view, NEW, OWN, PASSWORD)).toEqual({ repeat: SITE.mismatch });
    expect(shownFormErrors(view, NEW, '', PASSWORD)).toEqual({ repeat: SITE.mismatch });
    // A phone capitalises the first letter of a field: the two entries are compared trimmed and without regard to case.
    expect(shownFormErrors(view, 'New.inbox.example@gmail.com', ` ${NEW.toUpperCase()} `, PASSWORD)).toEqual({});
    // The original address while another one is shown: the server shows it again without a code...
    expect(shownFormErrors(view, ORIGINAL, ORIGINAL, PASSWORD)).toEqual({});
    // ...and while the website shows it already, there is nothing to change.
    expect(shownFormErrors(serverSiteContactFixture(), ORIGINAL, ORIGINAL, PASSWORD)).toEqual({ address: SITE.shownSameAsNow });
    // The arrival address of the form is not this part's business: it may be typed.
    expect(shownFormErrors(shownView(ownArrival), OWN, OWN, PASSWORD)).toEqual({});
  });

  it('one change waits at a time, of either kind: each part takes only its own, and "Change" and "Back" are offered only while none waits', () => {
    const shownWaits = shownPendingView();
    const arrivalWaits = arrivalPendingView();
    expect(shownPendingOf(shownWaits)).toEqual(shownWaits.pending);
    expect(arrivalPendingOf(shownWaits)).toBeNull();
    expect(arrivalPendingOf(arrivalWaits)).toEqual(arrivalWaits.pending);
    expect(shownPendingOf(arrivalWaits)).toBeNull();
    expect(shownPendingOf(serverSiteContactFixture())).toBeNull();
    expect(arrivalPendingOf(serverSiteContactFixture())).toBeNull();
    // "Change the address written on the website": the server can change it, sending e-mail is set up, nothing waits.
    expect(canChangeShown(serverSiteContactFixture())).toBe(true);
    expect(canChangeShown(shownView())).toBe(true);
    expect(canChangeShown(serverSiteContactFixture({ email: 'noAddress' }))).toBe(true);
    expect(canChangeShown(serverSiteContactFixture({ shownUnreadable: true }))).toBe(true);
    expect(canChangeShown(serverSiteContactFixture({ shownAvailable: false }))).toBe(false);
    expect(canChangeShown(serverSiteContactFixture({ email: 'notConfigured' }))).toBe(false);
    expect(canChangeShown(shownWaits)).toBe(false);
    expect(canChangeShown(arrivalWaits)).toBe(false);
    // "Back to the original address": an address of the owner's shown, or an unreadable one saved; neither a server
    // that cannot change the address nor sending e-mail that is not set up takes it away.
    expect(canGoBackShown(serverSiteContactFixture())).toBe(false);
    expect(canGoBackShown(shownView())).toBe(true);
    expect(canGoBackShown(serverSiteContactFixture({ shownUnreadable: true }))).toBe(true);
    expect(canGoBackShown(shownView({ shownAvailable: false, email: 'notConfigured' }))).toBe(true);
    expect(canGoBackShown(shownView({ pending: arrivalWaits.pending }))).toBe(false);
    expect(canGoBackShown(shownView({ pending: shownWaits.pending }))).toBe(false);
    expect(canGoBackShown(shownView({ original: null }))).toBe(false);
    // An address of the owner's kept and not used on a server whose pages cannot show it: the view says the original
    // address, and the server keeps the saved address's time in shownChangedAt - there is a file to remove.
    const kept = serverSiteContactFixture({ shownAvailable: false, shownChangedAt: SHOWN_AT });
    expect([kept.shownSource, kept.published]).toEqual(['original', ORIGINAL]);
    expect(canGoBackShown(kept)).toBe(true);
    expect(canGoBackShown(serverSiteContactFixture({ shownAvailable: false }))).toBe(false);
    expect(canGoBackShown(serverSiteContactFixture({ shownChangedAt: SHOWN_AT }))).toBe(false);
    expect(canGoBackShown({ ...kept, pending: arrivalWaits.pending })).toBe(false);
    expect(canGoBackShown({ ...kept, original: null })).toBe(false);
  });

  it('says where the e-mail about a change went: with no address on the account, the copy to the original address; with no original address either, that nothing was sent', () => {
    expect(noticeOutcome(null, ORIGINAL)).toEqual([]);
    expect(noticeOutcome('sent', ORIGINAL)).toEqual([emailOutcome('sent')]);
    expect(noticeOutcome('failed', ORIGINAL)).toEqual([emailOutcome('failed')]);
    expect(noticeOutcome('noAddress', ORIGINAL)).toEqual([SITE.noAddress]);
    expect(SITE.noAddress).toContain('the original address of the website');
    expect(noticeOutcome('noAddress', null)).toEqual([emailOutcome('noAddress')]);
  });
});

describe('what the part says', () => {
  it('comes first in the card, before the "Contact us" part and the files of the Downloads page, from the card\'s one read; the original address shown: the address isolated left to right, where it comes from, where it is written, and "Change"', async () => {
    renderCard();
    const part = await shownPart();
    const card = websiteCard();
    await within(card).findByRole('heading', { level: 3, name: DLT.title });
    expect(within(card).getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([SITE.shownTitle, SITE.contactTitle, DLT.title]);
    expect(api.server.site.contact).toHaveBeenCalledTimes(1);
    expect(texts(part)).toEqual([SITE.shownNow(ORIGINAL), SITE.shownIsOriginal, SITE.shownWhere]);
    sentence(part, SITE.shownNow(ORIGINAL), ORIGINAL);
    expect(buttonNames(part)).toEqual([SITE.shownChange]);
    expect(within(part).getByRole('button', { name: SITE.shownChange })).toHaveAttribute('id', SHOWN_CHANGE_ID);
    expect(within(part).queryByRole('form')).not.toBeInTheDocument();
  });

  it('an address of the owner\'s shown: since when, where it is written, what keeps the original address (the store pages, the original mailbox), then "Change" and "Back"', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(shownView());
    renderCard();
    const part = await shownPart();
    expect(texts(part)).toEqual([
      SITE.shownNow(SHOWN),
      SITE.isOwn(longDate(SHOWN_AT)),
      SITE.shownWhere,
      SITE.shownStoresKeep(ORIGINAL),
      SITE.shownKeepReading,
    ]);
    sentence(part, SITE.shownNow(SHOWN), SHOWN);
    sentence(part, SITE.shownStoresKeep(ORIGINAL), ORIGINAL);
    expect(buttonNames(part)).toEqual([SITE.shownChange, SITE.shownBack]);
    const back = within(part).getByRole('button', { name: SITE.shownBack });
    expect(back).toHaveAttribute('id', SHOWN_BACK_ID);
    expect(back).toHaveAttribute('aria-haspopup', 'dialog');
    // The "Contact us" part: the form follows the address written on the website now.
    const contact = await contactPart();
    sentence(contact, SITE.arrivesAt(SHOWN), SHOWN);
    expect(within(contact).getByText(SITE.isPublished)).toBeInTheDocument();
  });

  it('the warnings in the order of the design: a saved address that could not be read, a server that cannot change the address, sending e-mail not set up; no "Change", and "Back" stays to remove the saved address', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(serverSiteContactFixture({ shownUnreadable: true, shownAvailable: false, email: 'notConfigured' }));
    renderCard();
    const part = await shownPart();
    expect(texts(part)).toEqual([
      SITE.shownNow(ORIGINAL),
      SITE.shownIsOriginal,
      SITE.shownWhere,
      SITE.shownUnreadable,
      SITE.shownUnavailable,
      SITE.shownSendingOff,
    ]);
    expect(buttonNames(part)).toEqual([SITE.shownBack]);
  });

  const hidesChange: Array<[string, ServerSiteContact, () => string, ServerSiteContactResult['email']]> = [
    // There the server keeps a saved address and does not use it: the view says the original address, with the saved
    // address's time (the server's answer since option (a) of correctness finding 3).
    [
      'a server that cannot change the address (its pages do not hold the original one)',
      serverSiteContactFixture({ shownAvailable: false, shownChangedAt: SHOWN_AT }),
      () => SITE.shownUnavailable,
      'sent',
    ],
    ['sending e-mail not set up', shownView({ email: 'notConfigured' }), () => SITE.shownSendingOff, 'notConfigured'],
  ];
  it.each(hidesChange)('%s: said, no "Change", and "Back to the original address" still offered and working', async (_label, view, said, email) => {
    vi.mocked(api.server.site.contact).mockResolvedValue(view);
    vi.mocked(api.server.site.shownReset).mockResolvedValue(answer(serverSiteContactFixture({ shownAvailable: view.shownAvailable, email: view.email }), email));
    const { user } = renderCard();
    const part = await shownPart();
    expect(within(part).getByText(said())).toBeInTheDocument();
    expect(buttonNames(part)).toEqual([SITE.shownBack]);
    const dialog = await openBack(user, part);
    await user.click(within(dialog).getByRole('button', { name: SITE.backConfirm }));
    expect(api.server.site.shownReset).toHaveBeenCalledWith({ password: PASSWORD });
    await waitFor(() => expect(byId(SHOWN_RESULT_ID)).toHaveFocus());
    const line = byId(SHOWN_RESULT_ID);
    sentence(line, SITE.shownBackDone(ORIGINAL), ORIGINAL);
    expect(within(line).getByText(emailOutcome(email ?? 'sent'))).toBeInTheDocument();
  });

  it('a saved address on a server whose pages cannot show it: the part and the "Contact us" part say the original address, and "Back to the original address" is offered and removes the saved one', async () => {
    const kept = serverSiteContactFixture({ shownAvailable: false, shownChangedAt: SHOWN_AT });
    vi.mocked(api.server.site.contact).mockResolvedValue(kept);
    vi.mocked(api.server.site.shownReset).mockResolvedValue(answer(serverSiteContactFixture({ shownAvailable: false }), 'sent'));
    const { user } = renderCard();
    const part = await shownPart();
    // What the website really shows - the original address - and why it cannot be changed here; nothing about an
    // address of the owner's (it is not shown) and no "Change".
    expect(texts(part)).toEqual([SITE.shownNow(ORIGINAL), SITE.shownIsOriginal, SITE.shownWhere, SITE.shownUnavailable]);
    sentence(part, SITE.shownNow(ORIGINAL), ORIGINAL);
    expect(buttonNames(part)).toEqual([SITE.shownBack]);
    const contact = await contactPart();
    sentence(contact, SITE.arrivesAt(ORIGINAL), ORIGINAL);
    expect(within(contact).getByText(SITE.isPublished)).toBeInTheDocument();
    // "Back" asks for the password and removes the saved address; the result takes the focus.
    const dialog = await openBack(user, part);
    sentence(dialog, SITE.shownBackMessage(ORIGINAL), ORIGINAL);
    await user.click(within(dialog).getByRole('button', { name: SITE.backConfirm }));
    expect(api.server.site.shownReset).toHaveBeenCalledWith({ password: PASSWORD });
    await waitFor(() => expect(byId(SHOWN_RESULT_ID)).toHaveFocus());
    const line = byId(SHOWN_RESULT_ID);
    sentence(line, SITE.shownBackDone(ORIGINAL), ORIGINAL);
    expect(within(line).getByText(emailOutcome('sent'))).toBeInTheDocument();
    await waitFor(() => expect(politeRegion()).toHaveTextContent(`${SITE.shownBackDone(ORIGINAL)}. ${emailOutcome('sent')}`));
    // Nothing is left to remove: "Back" goes, and the part still says why "Change" is not offered.
    expect(within(part).queryByRole('button', { name: SITE.shownBack })).not.toBeInTheDocument();
    expect(within(part).getByText(SITE.shownUnavailable)).toBeInTheDocument();
  });

  it('every button of the card has a name of its own; the "Contact us" part\'s are "Change the address of the form" and "Set the form back to the website\'s address"', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(shownView(ownArrival));
    renderCard();
    const part = await shownPart();
    const contact = await contactPart();
    const card = websiteCard();
    await within(card).findByRole('heading', { level: 3, name: DLT.title });
    await settle();
    // Both address parts offer both of their buttons here, and their names tell them apart.
    expect(buttonNames(part)).toEqual(['Change the address written on the website', 'Back to the original address']);
    expect(buttonNames(contact)).toEqual(['Change the address of the form', "Set the form back to the website's address"]);
    expect([SITE.change, SITE.back]).toEqual(buttonNames(contact));
    const names = buttonNames(card);
    expect(names.length).toBeGreaterThan(5);
    expect(new Set(names).size).toBe(names.length);
    for (const name of names) expect(within(card).getAllByRole('button', { name }), name).toHaveLength(1);
  });
});

describe('changing the address written on the website', () => {
  it('"Change the address written on the website" opens the form with the focus in the new address, whose description holds - before any code is sent - that the form\'s messages follow it, the store pages and the duty', async () => {
    const { user } = renderCard();
    const part = await shownPart();
    await user.click(within(part).getByRole('button', { name: SITE.shownChange }));
    const address = byId(SHOWN_ADDRESS_ID);
    await waitFor(() => expect(address).toHaveFocus());
    const form = within(part).getByRole('form', { name: SITE.shownFormTitle });
    expect(within(form).getByRole('heading', { level: 4, name: SITE.shownFormTitle })).toBeInTheDocument();
    // The order of the form: what happens to the form's messages, the store pages, the field (its hint), the duty, who is told.
    expect(texts(form)).toEqual([SITE.shownFormFollows, SITE.shownStoresKeep(ORIGINAL), SITE.shownHint, SITE.duty, SITE.noticeHint]);
    sentence(form, SITE.shownStoresKeep(ORIGINAL), ORIGINAL);
    // In forms mode JAWS reads only the field's label and description: every sentence above the field is in it.
    expect(address).toHaveAccessibleDescription(`${SITE.shownHint} ${SITE.shownFormFollows} ${SITE.shownStoresKeep(ORIGINAL)} ${SITE.duty}`);
    for (const field of [address, byId(SHOWN_REPEAT_ID)]) {
      expect(field).toHaveAttribute('type', 'email');
      expect(field).toHaveAttribute('inputmode', 'email');
      expect(field).toHaveAttribute('dir', 'ltr');
      expect(field).toHaveAttribute('autocapitalize', 'off');
      expect(field).toHaveAttribute('spellcheck', 'false');
    }
    expect(byId(SHOWN_PASSWORD_ID)).toHaveAttribute('type', 'password');
    expect(byId(SHOWN_PASSWORD_ID)).toHaveAttribute('autocomplete', 'current-password');
    const send = within(form).getByRole('button', { name: SITE.sendCode });
    expect(send).toHaveAttribute('type', 'submit');
    expect(send).toHaveAccessibleDescription(SITE.noticeHint);
    expect(send.compareDocumentPosition(within(form).getByRole('button', { name: T.cancel })) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(part).queryByRole('button', { name: SITE.shownChange })).not.toBeInTheDocument();
  });

  it('with an address of the owner\'s for the form, the form names it as the one that stays; an account without an e-mail address: "Send a code" also says where the e-mail about it goes', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(serverSiteContactFixture({ ...ownArrival, email: 'noAddress' }));
    const { user } = renderCard();
    const part = await shownPart();
    await user.click(within(part).getByRole('button', { name: SITE.shownChange }));
    await waitFor(() => expect(byId(SHOWN_ADDRESS_ID)).toHaveFocus());
    const form = within(part).getByRole('form', { name: SITE.shownFormTitle });
    sentence(form, SITE.shownFormStays(OWN), OWN);
    expect(within(form).queryByText(SITE.shownFormFollows)).not.toBeInTheDocument();
    expect(byId(SHOWN_ADDRESS_ID)).toHaveAccessibleDescription(`${SITE.shownHint} ${SITE.shownFormStays(OWN)} ${SITE.shownStoresKeep(ORIGINAL)} ${SITE.duty}`);
    expect(within(form).getByText(SITE.noAddress)).toBeInTheDocument();
    expect(within(form).getByRole('button', { name: SITE.sendCode })).toHaveAccessibleDescription(`${SITE.noticeHint} ${SITE.noAddress}`);
  });

  it('checks the form before asking the server, Gmail\'s username rule included: each sentence at its field, the first wrong field focused, the count said', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(shownView());
    const { user } = renderCard();
    const part = await shownPart();
    await user.click(within(part).getByRole('button', { name: SITE.shownChange }));
    const send = await within(part).findByRole('button', { name: SITE.sendCode });
    const address = byId(SHOWN_ADDRESS_ID);
    const described = (error: string) => `${SITE.shownHint} ${error} ${SITE.shownFormFollows} ${SITE.shownStoresKeep(ORIGINAL)} ${SITE.duty}`;

    // Nothing typed: the address and the password.
    await user.click(send);
    await waitFor(() => expect(address).toHaveFocus());
    expect(address).toHaveAccessibleDescription(described(SITE.invalid));
    expect(address).toHaveAttribute('aria-invalid', 'true');
    expect(byId(SHOWN_PASSWORD_ID)).toHaveAccessibleDescription(SVT.passwordMissing);
    await waitFor(() => expect(assertiveRegion()).toHaveTextContent(T.fixErrors(2)));

    // A sign that a mailto: link would read as a second address: Gmail's username rule.
    await user.type(address, 'a?cc=x@gmail.com');
    await user.type(byId(SHOWN_PASSWORD_ID), PASSWORD);
    await user.click(send);
    await waitFor(() => expect(address).toHaveAccessibleDescription(described(SITE.shownNotGmailName)));
    expect(address).toHaveFocus();
    await waitFor(() => expect(assertiveRegion()).toHaveTextContent(T.fixErrors(1)));
    // A keyboard in another language, another provider, the address shown now in capitals.
    for (const [typed, error] of [
      ['דנה@gmail.com', SITE.latinOnly],
      ['someone@outlook.example', SITE.notGmail],
      [SHOWN.toUpperCase(), SITE.shownSameAsNow],
    ]) {
      await user.clear(address);
      await user.type(address, typed);
      await user.click(send);
      await waitFor(() => expect(address).toHaveAccessibleDescription(described(error)));
    }
    // Two different addresses: said at the second field, which takes the focus.
    await user.clear(address);
    await user.type(address, NEW);
    await user.type(byId(SHOWN_REPEAT_ID), OWN);
    await user.click(send);
    await waitFor(() => expect(byId(SHOWN_REPEAT_ID)).toHaveFocus());
    expect(byId(SHOWN_REPEAT_ID)).toHaveAccessibleDescription(SITE.mismatch);
    expect(address).not.toHaveAttribute('aria-invalid');
    expect(api.server.site.shownChange).not.toHaveBeenCalled();

    // The same address in other capitals and with spaces: fine; the address is sent trimmed, to this part's route.
    vi.mocked(api.server.site.shownChange).mockResolvedValue(answer(shownPendingView(3, { published: SHOWN, inUse: SHOWN, shownSource: 'owner', shownChangedAt: SHOWN_AT })));
    await user.clear(byId(SHOWN_REPEAT_ID));
    await user.type(byId(SHOWN_REPEAT_ID), ` ${NEW.toUpperCase()} `);
    await user.click(send);
    expect(api.server.site.shownChange).toHaveBeenCalledWith({ address: NEW, password: PASSWORD });
    expect(api.server.site.contactChange).not.toHaveBeenCalled();
  });

  it('sends the code: the code step in this part from the answer, the focus in the code field, where the code went said; the "Contact us" part says that this change waits and offers neither of its buttons', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(serverSiteContactFixture(ownArrival));
    vi.mocked(api.server.site.shownChange).mockResolvedValue(answer(shownPendingView(3, ownArrival)));
    const { user } = renderCard();
    const part = await shownPart();
    const contact = await contactPart();
    expect(buttonNames(contact)).toEqual([SITE.change, SITE.back]);
    await fillForm(user, part);
    await user.click(within(part).getByRole('button', { name: SITE.sendCode }));
    expect(api.server.site.shownChange).toHaveBeenCalledWith({ address: NEW, password: PASSWORD });
    await waitFor(() => expect(byId(SITE_CODE_ID)).toHaveFocus());
    await waitFor(() => expect(politeRegion()).toHaveTextContent(SITE.codeSent(NEW)));
    const step = await codeStep(part);
    sentence(step, SITE.codeSent(NEW), NEW);
    expect(byId(SITE_CODE_ID)).toHaveAccessibleDescription(`${T.resetCodeHint} ${SITE.shownCodeUntil(clock(EXPIRES))}`);
    // The address shown stays above until the code is confirmed; the form and what was typed in it are gone.
    sentence(part, SITE.shownNow(ORIGINAL), ORIGINAL);
    expect(byId(SHOWN_ADDRESS_ID)).toBeNull();
    expect(byId(SHOWN_PASSWORD_ID)).toBeNull();
    expect(within(part).queryByRole('button', { name: SITE.shownChange })).not.toBeInTheDocument();
    // The other part: no code step of its own, the sentence that this change waits, neither "Change" nor "Back".
    expect(within(contact).queryByRole('form')).not.toBeInTheDocument();
    expect(within(contact).getByText(SITE.contactOtherWaiting)).toBeInTheDocument();
    expect(buttonNames(contact)).toEqual([]);
    // No second read: the answer carried the view.
    expect(api.server.site.contact).toHaveBeenCalledTimes(1);
  });

  it('a change of this part started on another device while the form of the "Contact us" part is open: Refresh shows its code step here, and that form closes and forgets what was typed', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValueOnce(serverSiteContactFixture()).mockResolvedValue(shownPendingView());
    const { user } = renderCard();
    const part = await shownPart();
    const contact = await contactPart();
    await user.click(within(contact).getByRole('button', { name: SITE.change }));
    await waitFor(() => expect(byId(SITE_ADDRESS_ID)).toHaveFocus());
    await user.type(byId(SITE_ADDRESS_ID), OWN);
    // One form at a time: this part offers no "Change" while that form is open (on this device).
    await waitFor(() => expect(within(part).getByText(SITE.otherFormOpen)).toBeInTheDocument());
    expect(within(part).queryByRole('button', { name: SITE.shownChange })).not.toBeInTheDocument();
    await user.click(within(websiteCard()).getByRole('button', { name: `${SVT.refresh} ${SITE.title}` }));
    const step = await codeStep(part);
    expect(byId(SITE_ADDRESS_ID)).toBeNull();
    expect(within(contact).queryByRole('form')).not.toBeInTheDocument();
    expect(within(contact).getByText(SITE.contactOtherWaiting)).toBeInTheDocument();
    for (const each of [part, contact]) expect(within(each).queryByText(SITE.otherFormOpen)).not.toBeInTheDocument();
    expect(document.querySelectorAll(`#${SITE_CODE_ID}`)).toHaveLength(1);
    expect(step.contains(byId(SITE_CODE_ID))).toBe(true);
  });

  it('the server\'s refusals: the wrong password at its field (emptied), Gmail\'s username rule and "already shown" at the address, a server that cannot change it above the form; the view is read again each time', async () => {
    const wrong = en('server.site.wrongPassword');
    const name = en('server.site.shownName');
    const same = en('server.site.shownSameAsNow');
    const unavailable = en('server.site.shownUnavailable');
    vi.mocked(api.server.site.shownChange)
      .mockRejectedValueOnce(new ApiClientError(400, { code: 'WRONG_PASSWORD', message: wrong, field: 'password' }))
      .mockRejectedValueOnce(new ApiClientError(400, { code: 'VALIDATION', message: name, field: 'address' }))
      .mockRejectedValueOnce(new ApiClientError(409, { code: 'VALIDATION', message: same, field: 'address' }))
      .mockRejectedValueOnce(new ApiClientError(409, { code: 'FORBIDDEN', message: unavailable }));
    const { user } = renderCard();
    const part = await shownPart();
    await fillForm(user, part);
    const send = within(part).getByRole('button', { name: SITE.sendCode });
    const described = (error: string) => `${SITE.shownHint} ${error} ${SITE.shownFormFollows} ${SITE.shownStoresKeep(ORIGINAL)} ${SITE.duty}`;

    await user.click(send);
    await waitFor(() => expect(byId(SHOWN_PASSWORD_ID)).toHaveFocus());
    expect(byId(SHOWN_PASSWORD_ID)).toHaveValue('');
    expect(byId(SHOWN_PASSWORD_ID)).toHaveAccessibleDescription(wrong);
    await waitFor(() => expect(assertiveRegion()).toHaveTextContent(wrong));
    await waitFor(() => expect(api.server.site.contact).toHaveBeenCalledTimes(2));

    await user.type(byId(SHOWN_PASSWORD_ID), PASSWORD);
    await user.click(send);
    await waitFor(() => expect(byId(SHOWN_ADDRESS_ID)).toHaveAccessibleDescription(described(name)));
    expect(byId(SHOWN_ADDRESS_ID)).toHaveFocus();
    await waitFor(() => expect(assertiveRegion()).toHaveTextContent(name));
    await waitFor(() => expect(api.server.site.contact).toHaveBeenCalledTimes(3));

    await user.click(send);
    await waitFor(() => expect(byId(SHOWN_ADDRESS_ID)).toHaveAccessibleDescription(described(same)));
    expect(byId(SHOWN_ADDRESS_ID)).toHaveAttribute('aria-invalid', 'true');
    await waitFor(() => expect(api.server.site.contact).toHaveBeenCalledTimes(4));

    await user.click(send);
    await waitFor(() => expect(byId(SHOWN_ERROR_ID)).toHaveTextContent(unavailable));
    await waitFor(() => expect(assertiveRegion()).toHaveTextContent(unavailable));
    // Nothing changed: the form stays with what was typed, and there is no code step.
    expect(byId(SHOWN_ADDRESS_ID)).toHaveValue(NEW);
    expect(within(part).queryByRole('form', { name: SITE.pendingTitle })).not.toBeInTheDocument();
    await waitFor(() => expect(api.server.site.contact).toHaveBeenCalledTimes(5));
  });

  it.each([
    ['of this address: its code step replaces the form, and the focus goes to the code field', 'shown', SITE_CODE_ID],
    ['of the form\'s address: the sentence that it waits replaces the form, and the focus goes to the error line', 'arrival', SHOWN_ERROR_ID],
  ] as const)('refused (busy) while a change %s; the sentence stays in the part and is said again once the focus moved', async (_label, kind, focusId) => {
    const busy = en('server.site.busy');
    const fresh = kind === 'shown' ? shownPendingView() : arrivalPendingView();
    vi.mocked(api.server.site.contact).mockResolvedValueOnce(serverSiteContactFixture()).mockImplementation(slowly(fresh));
    vi.mocked(api.server.site.shownChange).mockRejectedValue(new ApiClientError(429, { code: 'FORBIDDEN', message: busy }));
    const { user } = renderCard();
    const part = await shownPart();
    await fillForm(user, part);
    await saidAfterFocus(busy, focusId, () => user.click(within(part).getByRole('button', { name: SITE.sendCode })));
    expect(byId(SHOWN_ADDRESS_ID)).toBeNull();
    expect(byId(SHOWN_ERROR_ID)).toHaveTextContent(busy);
    if (kind === 'shown') {
      await codeStep(part);
    } else {
      expect(within(part).getByText(SITE.shownOtherWaiting)).toBeInTheDocument();
      expect(buttonNames(part)).toEqual([]);
    }
  });

  it('the original address typed as the new one: shown again at once, no code; the result line takes the focus and is said with the e-mail', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(shownView());
    vi.mocked(api.server.site.shownChange).mockResolvedValue(answer(serverSiteContactFixture(), 'sent'));
    const { user } = renderCard();
    const part = await shownPart();
    await fillForm(user, part, ORIGINAL);
    await user.click(within(part).getByRole('button', { name: SITE.sendCode }));
    expect(api.server.site.shownChange).toHaveBeenCalledWith({ address: ORIGINAL, password: PASSWORD });
    await waitFor(() => expect(byId(SHOWN_RESULT_ID)).toHaveFocus());
    const line = byId(SHOWN_RESULT_ID);
    expect(texts(line)).toEqual([SITE.shownOriginalTyped, emailOutcome('sent')]);
    await waitFor(() => expect(politeRegion()).toHaveTextContent(`${SITE.shownOriginalTyped} ${emailOutcome('sent')}`));
    expect(within(part).queryByRole('form')).not.toBeInTheDocument();
    expect(texts(part).slice(0, 3)).toEqual([SITE.shownNow(ORIGINAL), SITE.shownIsOriginal, SITE.shownWhere]);
    expect(within(part).queryByRole('button', { name: SITE.shownBack })).not.toBeInTheDocument();
    // The result line of the other part is not used.
    expect(byId(SITE_RESULT_ID)).toBeNull();
  });

  it('Cancel closes the form and forgets what was typed; the focus goes back to "Change the address written on the website" and the part says that nothing changed', async () => {
    const { user } = renderCard();
    const part = await shownPart();
    await fillForm(user, part);
    await user.click(within(part).getByRole('button', { name: T.cancel }));
    await waitFor(() => expect(byId(SHOWN_CHANGE_ID)).toHaveFocus());
    expect(byId(SHOWN_ADDRESS_ID)).toBeNull();
    expect(byId(SHOWN_RESULT_ID)).toHaveTextContent(SITE.cancelled);
    await waitFor(() => expect(politeRegion()).toHaveTextContent(SITE.cancelled));
    await user.click(byId(SHOWN_CHANGE_ID));
    await waitFor(() => expect(byId(SHOWN_ADDRESS_ID)).toHaveFocus());
    expect(byId(SHOWN_ADDRESS_ID)).toHaveValue('');
    expect(byId(SHOWN_PASSWORD_ID)).toHaveValue('');
    expect(byId(SHOWN_RESULT_ID)).toBeNull();
    expect(api.server.site.shownChange).not.toHaveBeenCalled();
  });
});

describe('the change of the address written on the website that waits for its code', () => {
  it('started on another device: the code step in this part, below the address still shown, with its own sentence about what stays shown; the "Contact us" part says that it waits and offers neither of its buttons', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(shownPendingView(3, ownArrival));
    renderCard();
    const part = await shownPart();
    const step = await codeStep(part);
    expect(within(step).getByRole('heading', { level: 4, name: SITE.pendingTitle })).toBeInTheDocument();
    sentence(step, SITE.codeSent(NEW), NEW);
    expect(within(step).getByText(SITE.shownCodeUntil(clock(EXPIRES)))).toBeInTheDocument();
    expect(within(step).queryByText(SITE.codeUntil(clock(EXPIRES)))).not.toBeInTheDocument();
    expect(within(step).getByText(SITE.noMail)).toBeInTheDocument();
    expect(within(step).getByText(SITE.pendingNotYou)).toBeInTheDocument();
    // The address shown stays above, unchanged, until the code is confirmed.
    const now = sentence(part, SITE.shownNow(ORIGINAL), ORIGINAL);
    expect(now.compareDocumentPosition(step) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    const field = byId(SITE_CODE_ID);
    expect(field).toHaveAttribute('autocomplete', 'one-time-code');
    expect(field).toHaveAttribute('inputmode', 'numeric');
    expect(field).toHaveAttribute('dir', 'ltr');
    expect(field).not.toHaveAttribute('type', 'number');
    expect(field).toHaveAccessibleDescription(`${T.resetCodeHint} ${SITE.shownCodeUntil(clock(EXPIRES))}`);
    expect(within(step).getAllByRole('button').map((b) => b.textContent)).toEqual([T.confirm, SITE.resend, SITE.cancelChange]);
    expect(within(part).queryByRole('button', { name: SITE.shownChange })).not.toBeInTheDocument();
    // The "Contact us" part: no code step, its sentence, and neither of its buttons (even with an address of his own).
    const contact = await contactPart();
    expect(within(contact).queryByRole('form')).not.toBeInTheDocument();
    expect(within(contact).getByText(SITE.contactOtherWaiting)).toBeInTheDocument();
    expect(buttonNames(contact)).toEqual([]);
    expect(document.querySelectorAll(`#${SITE_CODE_ID}`)).toHaveLength(1);
  });

  it('a change of the form\'s address waiting: this part says so last and offers neither "Change" nor "Back"; the code step is the other part\'s', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(shownView({ pending: arrivalPendingView().pending }));
    renderCard();
    const part = await shownPart();
    expect(texts(part)).toEqual([
      SITE.shownNow(SHOWN),
      SITE.isOwn(longDate(SHOWN_AT)),
      SITE.shownWhere,
      SITE.shownStoresKeep(ORIGINAL),
      SITE.shownKeepReading,
      SITE.shownOtherWaiting,
    ]);
    expect(buttonNames(part)).toEqual([]);
    expect(within(part).queryByRole('form')).not.toBeInTheDocument();
    const contact = await contactPart();
    const step = await codeStep(contact);
    expect(within(step).getByText(SITE.codeUntil(clock(EXPIRES)))).toBeInTheDocument();
    expect(within(contact).queryByText(SITE.contactOtherWaiting)).not.toBeInTheDocument();
  });

  it('a change of the form\'s address seen after Refresh while this part\'s form is open: the form closes and forgets what was typed', async () => {
    const { user } = renderCard();
    const part = await shownPart();
    await fillForm(user, part);
    vi.mocked(api.server.site.contact).mockResolvedValue(arrivalPendingView());
    await user.click(within(websiteCard()).getByRole('button', { name: `${SVT.refresh} ${SITE.title}` }));
    expect(await within(part).findByText(SITE.shownOtherWaiting)).toBeInTheDocument();
    expect(byId(SHOWN_ADDRESS_ID)).toBeNull();
    expect(byId(SHOWN_PASSWORD_ID)).toBeNull();
    // That change ended: "Change" is back, and its form starts empty.
    vi.mocked(api.server.site.contact).mockResolvedValue(serverSiteContactFixture());
    await user.click(within(websiteCard()).getByRole('button', { name: `${SVT.refresh} ${SITE.title}` }));
    await user.click(await within(part).findByRole('button', { name: SITE.shownChange }));
    await waitFor(() => expect(byId(SHOWN_ADDRESS_ID)).toHaveFocus());
    expect(byId(SHOWN_ADDRESS_ID)).toHaveValue('');
    expect(byId(SHOWN_PASSWORD_ID)).toHaveValue('');
  });

  it('confirms with the code typed on any keyboard (Enter): the website shows the new address and the form\'s messages arrive there too; the result line focused and said with the e-mail', async () => {
    const now = '2026-12-11T12:00:00.000Z';
    vi.mocked(api.server.site.contact).mockResolvedValue(shownPendingView());
    vi.mocked(api.server.site.contactConfirm).mockResolvedValue(
      answer(serverSiteContactFixture({ published: NEW, inUse: NEW, shownSource: 'owner', shownChangedAt: now }), 'sent'),
    );
    const { user } = renderCard();
    const part = await shownPart();
    await codeStep(part);
    await user.type(byId(SITE_CODE_ID), '١٢٣ ٤٥٦{Enter}');
    expect(api.server.site.contactConfirm).toHaveBeenCalledWith({ code: '123456' });
    await waitFor(() => expect(byId(SHOWN_RESULT_ID)).toHaveFocus());
    const line = byId(SHOWN_RESULT_ID);
    expect(texts(line)).toEqual([SITE.shownChanged(NEW), SITE.shownChangedForm, emailOutcome('sent'), SITE.shownCheckIt]);
    sentence(line, SITE.shownChanged(NEW), NEW);
    await waitFor(() =>
      expect(politeRegion()).toHaveTextContent(`${SITE.shownChanged(NEW)}. ${SITE.shownChangedForm} ${emailOutcome('sent')} ${SITE.shownCheckIt}`),
    );
    // The answer's view: the new address shown, since today, what keeps the original one, and the way back.
    expect(within(part).queryByRole('form')).not.toBeInTheDocument();
    sentence(part, SITE.shownNow(NEW), NEW);
    expect(within(part).getByText(SITE.isOwn(longDate(now)))).toBeInTheDocument();
    sentence(part, SITE.shownStoresKeep(ORIGINAL), ORIGINAL);
    expect(buttonNames(part)).toEqual([SITE.shownChange, SITE.shownBack]);
    // The "Contact us" part: the form follows the new address, and its button is back.
    const contact = await contactPart();
    sentence(contact, SITE.arrivesAt(NEW), NEW);
    expect(buttonNames(contact)).toEqual([SITE.change]);
    expect(byId(SITE_RESULT_ID)).toBeNull();
    expect(api.server.site.contact).toHaveBeenCalledTimes(1);
  });

  it('confirmed while the owner has an address of his own for the form: the result says, by name, that the form\'s messages still arrive there', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(shownPendingView(3, ownArrival));
    vi.mocked(api.server.site.contactConfirm).mockResolvedValue(
      answer(serverSiteContactFixture({ ...ownArrival, published: NEW, shownSource: 'owner', shownChangedAt: EXPIRES }), 'sent'),
    );
    const { user } = renderCard();
    const part = await shownPart();
    await codeStep(part);
    await user.type(byId(SITE_CODE_ID), '123456{Enter}');
    await waitFor(() => expect(byId(SHOWN_RESULT_ID)).toHaveFocus());
    const line = byId(SHOWN_RESULT_ID);
    expect(texts(line)).toEqual([SITE.shownChanged(NEW), SITE.shownChangedFormStays(OWN), emailOutcome('sent'), SITE.shownCheckIt]);
    sentence(line, SITE.shownChangedFormStays(OWN), OWN);
    await waitFor(() => expect(politeRegion()).toHaveTextContent(SITE.shownChangedFormStays(OWN)));
    sentence(await contactPart(), SITE.arrivesAt(OWN), OWN);
  });

  it('a code that is not 6 digits is said at the field first; a wrong one: the server\'s sentence at the field, the code selected to type over; the step stays', async () => {
    const wrong = en('server.site.codeWrong', { left: 4 });
    vi.mocked(api.server.site.contact).mockResolvedValue(shownPendingView());
    vi.mocked(api.server.site.contactConfirm).mockRejectedValue(new ApiClientError(400, { code: 'VALIDATION', message: wrong, field: 'code' }));
    const { user } = renderCard();
    const part = await shownPart();
    const step = await codeStep(part);
    const field = byId(SITE_CODE_ID);

    await user.type(field, '12345{Enter}');
    await waitFor(() => expect(assertiveRegion()).toHaveTextContent(`${T.fixErrors(1)} ${T.resetCodeInvalid}`));
    expect(field).toHaveFocus();
    expect(field).toHaveAccessibleDescription(`${T.resetCodeHint} ${T.resetCodeInvalid} ${SITE.shownCodeUntil(clock(EXPIRES))}`);
    expect(api.server.site.contactConfirm).not.toHaveBeenCalled();

    await user.type(field, '6{Enter}');
    expect(api.server.site.contactConfirm).toHaveBeenCalledWith({ code: '123456' });
    await waitFor(() => expect(field).toHaveAccessibleDescription(`${T.resetCodeHint} ${wrong} ${SITE.shownCodeUntil(clock(EXPIRES))}`));
    expect(field).toHaveFocus();
    expect([field.selectionStart, field.selectionEnd]).toEqual([0, 6]);
    await waitFor(() => expect(assertiveRegion()).toHaveTextContent(wrong));
    await waitFor(() => expect(api.server.site.contact).toHaveBeenCalledTimes(2));
    expect(within(part).getByRole('form', { name: SITE.pendingTitle })).toBe(step);
    expect(byId(SHOWN_ERROR_ID)).toBeNull();
  });

  it.each([
    ['the fifth wrong code', 'confirm'],
    ['"Send the code again" after the code expired', 'resend'],
  ] as const)('a refusal that ended the change (%s): the code step goes, the sentence stays and is said again once the focus reached "Change the address written on the website"', async (_label, action) => {
    const message = action === 'confirm' ? en('server.site.codeWrongLast', { max: 5 }) : en('server.site.expired');
    const refusal = new ApiClientError(409, { code: 'FORBIDDEN', message });
    vi.mocked(api.server.site.contact).mockResolvedValueOnce(shownPendingView()).mockImplementation(slowly(serverSiteContactFixture()));
    vi.mocked(api.server.site.contactConfirm).mockRejectedValue(refusal);
    vi.mocked(api.server.site.contactResend).mockRejectedValue(refusal);
    const { user } = renderCard();
    const part = await shownPart();
    await codeStep(part);
    await saidAfterFocus(message, SHOWN_CHANGE_ID, async () => {
      if (action === 'confirm') await user.type(byId(SITE_CODE_ID), '222222{Enter}');
      else await user.click(byId(SITE_RESEND_ID));
    });
    expect(byId(SHOWN_ERROR_ID)).toHaveTextContent(message);
    expect(within(part).queryByRole('form', { name: SITE.pendingTitle })).not.toBeInTheDocument();
  });

  it('"Send the code again": the new time shown and said in this part, the focus stays; with the last one sent the button goes and the focus goes to the code field', async () => {
    const later = '2026-12-11T10:45:00.000Z';
    vi.mocked(api.server.site.contact).mockResolvedValue(shownPendingView(2));
    vi.mocked(api.server.site.contactResend)
      .mockResolvedValueOnce(answer(shownPendingView(1, {}, later)))
      .mockResolvedValueOnce(answer(shownPendingView(0, {}, later)));
    const { user } = renderCard();
    const part = await shownPart();
    await codeStep(part);
    const resend = byId(SITE_RESEND_ID);
    await user.click(resend);
    expect(api.server.site.contactResend).toHaveBeenCalledWith();
    await waitFor(() => expect(byId(SHOWN_RESULT_ID)).toHaveTextContent(SITE.resent(clock(later))));
    await waitFor(() => expect(politeRegion()).toHaveTextContent(SITE.resent(clock(later))));
    expect(resend).toHaveFocus();
    expect(within(part).getByText(SITE.shownCodeUntil(clock(later)))).toBeInTheDocument();
    expect(byId(SITE_RESULT_ID)).toBeNull();

    await user.click(resend);
    await waitFor(() => expect(byId(SITE_CODE_ID)).toHaveFocus());
    expect(byId(SITE_RESEND_ID)).toBeNull();
    expect(api.server.site.contactResend).toHaveBeenCalledTimes(2);
  });

  it('"Send the code again" refused when it was the last one allowed: the button goes, and the sentence is said again once the focus reached the code field', async () => {
    const none = en('server.site.noResendsLeft');
    vi.mocked(api.server.site.contact).mockResolvedValueOnce(shownPendingView(1)).mockImplementation(slowly(shownPendingView(0)));
    vi.mocked(api.server.site.contactResend).mockRejectedValue(new ApiClientError(409, { code: 'FORBIDDEN', message: none }));
    const { user } = renderCard();
    const part = await shownPart();
    const step = await codeStep(part);
    await saidAfterFocus(none, SITE_CODE_ID, () => user.click(byId(SITE_RESEND_ID)));
    expect(byId(SITE_RESEND_ID)).toBeNull();
    expect(within(part).getByRole('form', { name: SITE.pendingTitle })).toBe(step);
    expect(byId(SHOWN_ERROR_ID)).toHaveTextContent(none);
  });

  it('"Cancel the change": the change ends, the focus goes to "Change the address written on the website" and this part\'s sentence is said; both parts offer "Change" again', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(shownPendingView());
    vi.mocked(api.server.site.contactCancel).mockResolvedValue(answer(serverSiteContactFixture()));
    const { user } = renderCard();
    const part = await shownPart();
    const step = await codeStep(part);
    await user.type(byId(SITE_CODE_ID), '12');
    await user.click(within(step).getByRole('button', { name: SITE.cancelChange }));
    expect(api.server.site.contactCancel).toHaveBeenCalledWith();
    await waitFor(() => expect(byId(SHOWN_CHANGE_ID)).toHaveFocus());
    expect(byId(SHOWN_RESULT_ID)).toHaveTextContent(SITE.shownChangeCancelled);
    await waitFor(() => expect(politeRegion()).toHaveTextContent(SITE.shownChangeCancelled));
    expect(within(part).queryByRole('form', { name: SITE.pendingTitle })).not.toBeInTheDocument();
    const contact = await contactPart();
    expect(buttonNames(contact)).toEqual([SITE.change]);
    expect(within(contact).queryByText(SITE.contactOtherWaiting)).not.toBeInTheDocument();
  });
});

describe('"Back to the original address"', () => {
  it('asks for the password in a dialog that names the original address and says that the form\'s messages follow it; Cancel gives the focus back; an empty or wrong password stays there; then the result takes the focus', async () => {
    const wrong = en('server.site.wrongPassword');
    vi.mocked(api.server.site.contact).mockResolvedValue(shownView());
    vi.mocked(api.server.site.shownReset)
      .mockRejectedValueOnce(new ApiClientError(400, { code: 'WRONG_PASSWORD', message: wrong, field: 'password' }))
      .mockResolvedValueOnce(answer(serverSiteContactFixture(), 'sent'));
    const { user } = renderCard();
    const part = await shownPart();
    const back = within(part).getByRole('button', { name: SITE.shownBack });

    let dialog = await openBack(user, part, '');
    sentence(dialog, SITE.shownBackMessage(ORIGINAL), ORIGINAL);
    expect(dialog).toHaveAccessibleDescription(`${SITE.shownBackMessage(ORIGINAL)} ${SITE.shownBackFormFollows}`);
    await user.click(within(dialog).getByRole('button', { name: T.cancel }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await waitFor(() => expect(back).toHaveFocus());
    await waitFor(() => expect(politeRegion()).toHaveTextContent(SITE.cancelled));

    dialog = await openBack(user, part, '');
    const confirm = within(dialog).getByRole('button', { name: SITE.backConfirm });
    const password = within(dialog).getByLabelText(new RegExp(`^${T.password}`));
    // No password: nothing is asked; the dialog says so at the field.
    await user.click(confirm);
    await waitFor(() => expect(password).toHaveAccessibleDescription(SVT.passwordMissing));
    expect(api.server.site.shownReset).not.toHaveBeenCalled();

    await user.type(password, 'wrong-password');
    await user.click(confirm);
    await waitFor(() => expect(password).toHaveAccessibleDescription(wrong));
    expect(api.server.site.shownReset).toHaveBeenLastCalledWith({ password: 'wrong-password' });
    await waitFor(() => expect(api.server.site.contact).toHaveBeenCalledTimes(2));
    expect(screen.getByRole('dialog', { name: SITE.shownBackTitle })).toBe(dialog);

    await user.clear(password);
    await user.type(password, PASSWORD);
    await user.click(confirm);
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(api.server.site.shownReset).toHaveBeenLastCalledWith({ password: PASSWORD });
    expect(api.server.site.contactReset).not.toHaveBeenCalled();
    // The button that opened the dialog is gone: the result takes the focus.
    await waitFor(() => expect(byId(SHOWN_RESULT_ID)).toHaveFocus());
    const line = byId(SHOWN_RESULT_ID);
    sentence(line, SITE.shownBackDone(ORIGINAL), ORIGINAL);
    expect(within(line).getByText(emailOutcome('sent'))).toBeInTheDocument();
    await waitFor(() => expect(politeRegion()).toHaveTextContent(`${SITE.shownBackDone(ORIGINAL)}. ${emailOutcome('sent')}`));
    expect(within(part).getByText(SITE.shownIsOriginal)).toBeInTheDocument();
    expect(within(part).queryByRole('button', { name: SITE.shownBack })).not.toBeInTheDocument();
  });

  it('with an address of the owner\'s for the form, the dialog says, by name, that the form\'s messages keep arriving there', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(shownView(ownArrival));
    const { user } = renderCard();
    const part = await shownPart();
    const dialog = await openBack(user, part, '');
    sentence(dialog, SITE.shownFormStays(OWN), OWN);
    expect(dialog).toHaveAccessibleDescription(`${SITE.shownBackMessage(ORIGINAL)} ${SITE.shownFormStays(OWN)}`);
    expect(within(dialog).queryByText(SITE.shownBackFormFollows)).not.toBeInTheDocument();
    expect(within(dialog).getByRole('button', { name: SITE.backConfirm })).toBeInTheDocument();
  });

  it('nothing left to go back from (done on another device): the dialog closes, the sentence stays in the part and is said again once the focus reached "Change the address written on the website"', async () => {
    const already = en('server.site.alreadyOriginal');
    vi.mocked(api.server.site.contact).mockResolvedValueOnce(shownView()).mockImplementation(slowly(serverSiteContactFixture()));
    vi.mocked(api.server.site.shownReset).mockRejectedValue(new ApiClientError(409, { code: 'FORBIDDEN', message: already }));
    const { user } = renderCard();
    const part = await shownPart();
    const dialog = await openBack(user, part);
    await saidAfterFocus(already, SHOWN_CHANGE_ID, () => user.click(within(dialog).getByRole('button', { name: SITE.backConfirm })));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(byId(SHOWN_ERROR_ID)).toHaveTextContent(already);
    expect(within(part).queryByRole('button', { name: SITE.shownBack })).not.toBeInTheDocument();
  });

  it('no address on the account: the result says that the e-mail about it went to the original address, not "No e-mail was sent"', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(shownView({ email: 'noAddress' }));
    vi.mocked(api.server.site.shownReset).mockResolvedValue(answer(serverSiteContactFixture({ email: 'noAddress' }), 'noAddress'));
    const { user } = renderCard();
    const part = await shownPart();
    const dialog = await openBack(user, part);
    await user.click(within(dialog).getByRole('button', { name: SITE.backConfirm }));
    await waitFor(() => expect(byId(SHOWN_RESULT_ID)).toHaveFocus());
    const line = byId(SHOWN_RESULT_ID);
    expect(within(line).getByText(SITE.noAddress)).toBeInTheDocument();
    expect(line).not.toHaveTextContent(emailOutcome('noAddress'));
    await waitFor(() => expect(politeRegion()).toHaveTextContent(`${SITE.shownBackDone(ORIGINAL)}. ${SITE.noAddress}`));
  });
});

describe('one change form open at a time (the two forms have fields and buttons of the same names)', () => {
  /** The paragraph of `part` that stands in place of its "Change" button, and the button that follows it ("Back"). */
  function heldBefore(part: HTMLElement, next: HTMLElement): HTMLElement {
    const held = sentence(part, SITE.otherFormOpen);
    expect(held.closest('.alert')).toHaveClass('alert--info');
    expect(held.compareDocumentPosition(next) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    return held;
  }

  it('this part\'s form open: the "Contact us" part offers no "Change" and says why in its place, its "Back" stays; Cancel brings that "Change" back, and the focus goes to this part\'s "Change" as before', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(shownView(ownArrival));
    const { user } = renderCard();
    const part = await shownPart();
    const contact = await contactPart();
    expect(buttonNames(contact)).toEqual([SITE.change, SITE.back]);
    expect(within(contact).queryByText(SITE.otherFormOpen)).not.toBeInTheDocument();
    await user.click(within(part).getByRole('button', { name: SITE.shownChange }));
    await waitFor(() => expect(byId(SHOWN_ADDRESS_ID)).toHaveFocus());
    await waitFor(() => expect(buttonNames(contact)).toEqual([SITE.back]));
    heldBefore(contact, byId(SITE_BACK_ID));
    expect(byId(SITE_CHANGE_ID)).toBeNull();
    expect(within(contact).queryByRole('form')).not.toBeInTheDocument();
    // The focus stays in the open form: the sentence is shown, not said.
    expect(byId(SHOWN_ADDRESS_ID)).toHaveFocus();
    expect(politeRegion()).not.toHaveTextContent(SITE.otherFormOpen);
    expect(assertiveRegion()).not.toHaveTextContent(SITE.otherFormOpen);

    await user.click(within(part).getByRole('button', { name: T.cancel }));
    await waitFor(() => expect(byId(SHOWN_CHANGE_ID)).toHaveFocus());
    await waitFor(() => expect(buttonNames(contact)).toEqual([SITE.change, SITE.back]));
    expect(within(contact).queryByText(SITE.otherFormOpen)).not.toBeInTheDocument();
    expect(byId(SHOWN_RESULT_ID)).toHaveTextContent(SITE.cancelled);
  });

  it('this part\'s form finished without a code (the original address typed): the "Contact us" part offers its "Change" again', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(shownView());
    vi.mocked(api.server.site.shownChange).mockResolvedValue(answer(serverSiteContactFixture(), 'sent'));
    const { user } = renderCard();
    const part = await shownPart();
    const contact = await contactPart();
    await fillForm(user, part, ORIGINAL);
    await waitFor(() => expect(within(contact).getByText(SITE.otherFormOpen)).toBeInTheDocument());
    await user.click(within(part).getByRole('button', { name: SITE.sendCode }));
    await waitFor(() => expect(byId(SHOWN_RESULT_ID)).toHaveFocus());
    expect(byId(SHOWN_RESULT_ID)).toHaveTextContent(SITE.shownOriginalTyped);
    await waitFor(() => expect(buttonNames(contact)).toEqual([SITE.change]));
    expect(within(contact).queryByText(SITE.otherFormOpen)).not.toBeInTheDocument();
    expect(buttonNames(part)).toEqual([SITE.shownChange]);
  });

  it('the "Contact us" form open: this part offers no "Change" and says why in its place, "Back" stays; once that form sent its code, this part says that the change waits instead', async () => {
    const shownNow: Partial<ServerSiteContact> = { published: SHOWN, inUse: SHOWN, shownSource: 'owner', shownChangedAt: SHOWN_AT };
    vi.mocked(api.server.site.contact).mockResolvedValue(shownView());
    vi.mocked(api.server.site.contactChange).mockResolvedValue(answer(arrivalPendingView(shownNow)));
    const { user } = renderCard();
    const part = await shownPart();
    const contact = await contactPart();
    expect(buttonNames(part)).toEqual([SITE.shownChange, SITE.shownBack]);
    await user.click(within(contact).getByRole('button', { name: SITE.change }));
    await waitFor(() => expect(byId(SITE_ADDRESS_ID)).toHaveFocus());
    await waitFor(() => expect(buttonNames(part)).toEqual([SITE.shownBack]));
    heldBefore(part, byId(SHOWN_BACK_ID));
    expect(byId(SHOWN_CHANGE_ID)).toBeNull();
    expect(within(part).queryByRole('form')).not.toBeInTheDocument();
    expect(byId(SITE_ADDRESS_ID)).toHaveFocus();

    // The code sent: the form is gone, and this part says why it offers nothing now - the change waits for its code.
    await user.type(byId(SITE_ADDRESS_ID), NEW);
    await user.type(byId(SITE_REPEAT_ID), NEW);
    await user.type(byId(SITE_PASSWORD_ID), PASSWORD);
    await user.click(within(contact).getByRole('button', { name: SITE.sendCode }));
    await waitFor(() => expect(byId(SITE_CODE_ID)).toHaveFocus());
    expect(within(part).queryByText(SITE.otherFormOpen)).not.toBeInTheDocument();
    expect(within(part).getByText(SITE.shownOtherWaiting)).toBeInTheDocument();
    expect(buttonNames(part)).toEqual([]);
  });

  it('the "Contact us" form cancelled: this part offers "Change" again, and the focus goes to that part\'s "Change" as before', async () => {
    const { user } = renderCard();
    const part = await shownPart();
    const contact = await contactPart();
    await user.click(within(contact).getByRole('button', { name: SITE.change }));
    await waitFor(() => expect(byId(SITE_ADDRESS_ID)).toHaveFocus());
    await waitFor(() => expect(buttonNames(part)).toEqual([]));
    sentence(part, SITE.otherFormOpen);
    await user.click(within(contact).getByRole('button', { name: T.cancel }));
    await waitFor(() => expect(byId(SITE_CHANGE_ID)).toHaveFocus());
    await waitFor(() => expect(buttonNames(part)).toEqual([SITE.shownChange]));
    expect(within(part).queryByText(SITE.otherFormOpen)).not.toBeInTheDocument();
  });

  it('a part that offers no "Change" anyway says nothing about the other form: the "Contact us" form open on a server that cannot change the address written on the website', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(serverSiteContactFixture({ shownAvailable: false }));
    const { user } = renderCard();
    const part = await shownPart();
    const contact = await contactPart();
    expect(buttonNames(part)).toEqual([]);
    await user.click(within(contact).getByRole('button', { name: SITE.change }));
    await waitFor(() => expect(byId(SITE_ADDRESS_ID)).toHaveFocus());
    await settle();
    expect(within(part).queryByText(SITE.otherFormOpen)).not.toBeInTheDocument();
    expect(within(part).getByText(SITE.shownUnavailable)).toBeInTheDocument();
    expect(buttonNames(part)).toEqual([]);
  });
});

describe('Refresh and locking', () => {
  it('Refresh takes away the result line of this part\'s last action', async () => {
    const { user } = renderCard();
    const part = await shownPart();
    await fillForm(user, part);
    await user.click(within(part).getByRole('button', { name: T.cancel }));
    await waitFor(() => expect(byId(SHOWN_RESULT_ID)).toHaveTextContent(SITE.cancelled));
    await user.click(within(websiteCard()).getByRole('button', { name: `${SVT.refresh} ${SITE.title}` }));
    await waitFor(() => expect(byId(SHOWN_RESULT_ID)).toBeNull());
    await waitFor(() => expect(politeRegion()).toHaveTextContent(SITE.refreshed));
  });

  it('locking the app forgets the password of the form but not the step: the form stays open with the address', async () => {
    const { user } = renderCard();
    const part = await shownPart();
    await fillForm(user, part);
    act(() => lockApp());
    await waitFor(() => expect(byId(SHOWN_PASSWORD_ID)).toHaveValue(''));
    expect(byId(SHOWN_ADDRESS_ID)).toHaveValue(NEW);
    expect(byId(SHOWN_REPEAT_ID)).toHaveValue(NEW);
    expect(within(part).getByRole('form', { name: SITE.shownFormTitle })).toBeInTheDocument();
  });

  it('locking the app closes the dialog of "Back to the original address" (it holds the password) without asking the server', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(shownView());
    const { user } = renderCard();
    const part = await shownPart();
    await openBack(user, part);
    act(() => lockApp());
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(api.server.site.shownReset).not.toHaveBeenCalled();
    expect(within(part).getByRole('button', { name: SITE.shownBack })).toBeInTheDocument();
  });
});

describe('languages', () => {
  it('Hebrew: the part first, each address isolated left to right at the end of its sentence, the address fields left to right; the buttons of both parts have names of their own', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(shownView(ownArrival));
    const { user } = renderCard('he');
    const heading = await screen.findByRole('heading', { level: 3, name: he('settings.site.shown.title') });
    expect(heading).toHaveTextContent('הכתובת שכתובה באתר');
    const part = heading.closest('section') as HTMLElement;
    const now = sentence(part, he('settings.site.shown.now', { published: SHOWN }), SHOWN);
    expect(now.lastChild).toBe(now.querySelector('bdi'));
    const stores = sentence(part, he('settings.site.shown.storesKeep', { original: ORIGINAL }), ORIGINAL);
    expect(stores.lastChild).toBe(stores.querySelector('bdi'));
    for (const isolated of Array.from(part.querySelectorAll('bdi'))) expect(isolated).toHaveAttribute('dir', 'ltr');
    expect(buttonNames(part)).toEqual(['שינוי הכתובת שכתובה באתר', 'חזרה לכתובת המקורית']);
    const contact = (await screen.findByRole('heading', { level: 3, name: he('settings.site.contact.title') })).closest('section') as HTMLElement;
    expect(heading.compareDocumentPosition(contact) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(buttonNames(contact)).toEqual(['שינוי הכתובת של הטופס', 'החזרת הטופס לכתובת שכתובה באתר']);

    // The form: the address that stays, by name and isolated; the address fields left to right.
    await user.click(within(part).getByRole('button', { name: he('settings.site.shown.change') }));
    const form = await within(part).findByRole('form', { name: he('settings.site.shown.formTitle') });
    const stays = sentence(form, he('settings.site.shown.formStays', { address: OWN }), OWN);
    expect(stays.lastChild).toBe(stays.querySelector('bdi'));
    for (const id of [SHOWN_ADDRESS_ID, SHOWN_REPEAT_ID]) expect(byId(id)).toHaveAttribute('dir', 'ltr');
    // T reads the language of the render (Hebrew here).
    await user.click(within(form).getByRole('button', { name: T.cancel }));

    // The dialog of "Back": both addresses isolated.
    await user.click(await within(part).findByRole('button', { name: he('settings.site.shown.back') }));
    const dialog = await screen.findByRole('dialog', { name: he('settings.site.shown.backTitle') });
    sentence(dialog, he('settings.site.shown.backMessage', { original: ORIGINAL }), ORIGINAL);
    sentence(dialog, he('settings.site.shown.formStays', { address: OWN }), OWN);
  });

  it('Hebrew: while the form of one part is open, the other part says so in place of its "Change"', async () => {
    const { user } = renderCard('he');
    const part = (await screen.findByRole('heading', { level: 3, name: he('settings.site.shown.title') })).closest('section') as HTMLElement;
    const contact = (await screen.findByRole('heading', { level: 3, name: he('settings.site.contact.title') })).closest('section') as HTMLElement;
    await user.click(await within(part).findByRole('button', { name: he('settings.site.shown.change') }));
    await waitFor(() => expect(byId(SHOWN_ADDRESS_ID)).toHaveFocus());
    const held = await waitFor(() => sentence(contact, he('settings.site.otherFormOpen')));
    expect(held).toHaveTextContent('בכרטיס הזה כבר פתוח שינוי אחר. יש לסיים אותו או לבטל אותו קודם.');
    expect(within(contact).queryByRole('button', { name: he('settings.site.contact.change') })).not.toBeInTheDocument();
  });

  it('Hebrew: the code step of this part, the address it went to isolated left to right and the code field left to right', async () => {
    vi.mocked(api.server.site.contact).mockResolvedValue(shownPendingView());
    renderCard('he');
    const heading = await screen.findByRole('heading', { level: 3, name: he('settings.site.shown.title') });
    const part = heading.closest('section') as HTMLElement;
    const step = await within(part).findByRole('form', { name: he('settings.site.contact.pendingTitle') });
    const sent = sentence(step, he('settings.site.contact.codeSent', { address: NEW }), NEW);
    expect(sent.lastChild).toBe(sent.querySelector('bdi'));
    expect(within(step).getByText(he('settings.site.shown.codeUntil', { time: clock(EXPIRES) }))).toBeInTheDocument();
    expect(byId(SITE_CODE_ID)).toHaveAttribute('dir', 'ltr');
    sentence(part, he('settings.site.shown.now', { published: ORIGINAL }), ORIGINAL);
  });
});
