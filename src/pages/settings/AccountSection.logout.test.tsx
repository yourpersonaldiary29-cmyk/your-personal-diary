/**
 * Settings > the "Account" card > "Log out" with changes still waiting on this device (after 1.1.0): ONE
 * dialog at a time. The card asks "Log out?" first; when changes are left after the upload attempt the
 * sign-out asks "changes not uploaded yet" (src/components/sync/LogoutPendingDialog.tsx). The confirmation
 * closes as that question opens - before the fix it stayed open and busy underneath, two modal dialogs
 * at once. Without waiting changes the confirmation stays open and busy until the sign-out is over, as
 * before.
 *
 * The whole app with its real providers and the REAL api client, pointed at the engine's in-memory diary
 * server (src/test/offline-app.tsx); the real controls of the card are clicked, in the desktop frame and in
 * the phone frame (both show the card). The number of open dialogs is watched at every DOM change
 * (src/test/dialog-watch.ts). Fictional data only ("Dana", the entry "Morning walk"); nothing touches the
 * network.
 */
import type { ReactNode } from 'react';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, screen, waitFor, within } from '@testing-library/react';
import type { EntryInput } from '@shared/types';
import * as api from '@/api';
import { LOGOUT_TIMEOUT_MS } from '@/api';
import { setApiTransport } from '@/api/client';
import { T } from '@/constants/texts';
import { useAuth } from '@/context/AuthContext';
import { trWith } from '@/i18n/runtime';
import { getSyncStatus, offline } from '@/offline';
import { DANA, installWebCrypto, wireDevice } from '@/offline/test-utils/env';
import { FakeSyncServer } from '@/offline/test-utils/fake-sync-server';
import { watchOpenDialogs, type DialogWatch } from '@/test/dialog-watch';
import { LogoutButton, renderOfflineApp, resetOfflineApp } from '@/test/offline-app';
import { currentPath } from '@/test/render';
import { ST } from './texts';

// The reminder poll is not part of these flows (and would ask the desktop shell, which a test has not).
vi.mock('@/hooks/useReminders', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/hooks/useReminders')>()),
  useReminders: () => undefined,
}));

const en = trWith('en');

const ENTRY: EntryInput = {
  date: '2026-10-23',
  time: '08:00',
  title: 'Morning walk',
  body: 'Along the river.',
  mood: null,
  emotions: [],
  energy: null,
  stress: null,
  sleepQuality: null,
  sleepHours: null,
  exerciseMinutes: null,
  exerciseType: '',
  events: [],
  people: [],
  location: '',
  notes: '',
  tags: [],
};

let server: FakeSyncServer;
let watch: DialogWatch | null = null;

beforeAll(() => installWebCrypto());

beforeEach(() => {
  server = new FakeSyncServer();
});

afterEach(async () => {
  watch?.stop();
  watch = null;
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  await resetOfflineApp();
});

const CONFIRM = () => ST.logoutAction; // "Log out?" of the card: titled "Log out"
const QUESTION = () => en('shell.sync.logout.title');
const REVIEW = () => en('shell.sync.panelTitle');

/** The server cannot be reached; the engine knows at once. */
function goDown(): void {
  server.mode = 'down';
  offline.__engineForTests()?.connectivity.noteFailure();
}

/** The Settings page of the running app, signed in as Dana, in the desktop or the phone frame. */
async function openSettings(frame: 'desktop' | 'phone', extra?: ReactNode) {
  if (frame === 'phone') vi.stubGlobal('__MOBILE__', true);
  wireDevice({ server });
  const view = renderOfflineApp('/settings', extra);
  await waitFor(() => expect(offline.isActive()).toBe(true));
  await screen.findByRole('heading', { name: ST.account }, { timeout: 15000 });
  return view;
}

/** One entry written without a connection: one change waits on the device. */
async function writeOffline(): Promise<void> {
  goDown();
  await act(async () => {
    await api.entries.create(ENTRY);
  });
  expect(getSyncStatus().pending).toBe(1);
}

/** The card's own "Log out" button (no dialog may be open: a dialog's buttons are not the card's). */
function cardLogoutButton(): HTMLElement {
  const buttons = screen.getAllByRole('button', { name: ST.logoutAction }).filter((b) => !b.closest('dialog'));
  expect(buttons).toHaveLength(1);
  return buttons[0];
}

/** The "Menu" button of the phone frame's app bar. */
const menuButton = () => within(screen.getByRole('banner')).getByRole('button', { name: en('shell.menu') });

/** The first link of the page to `path` (the navigation of the frame). */
function linkTo(path: string): HTMLElement {
  const link = screen.getAllByRole('link').find((a) => a.getAttribute('href') === path && !a.closest('dialog'));
  expect(link, path).toBeTruthy();
  return link!;
}

/**
 * The server's answer to the sign-out (POST /api/auth/logout) is held until `release()`: the time after
 * "Delete them and sign out" while the server is asked (the spy stands in for the request, so its time limit,
 * LOGOUT_TIMEOUT_MS, does not apply here). Counts the calls.
 */
function holdServerLogout() {
  let answer!: () => void;
  const held = new Promise<void>((resolve) => (answer = resolve));
  const spy = vi.spyOn(api.auth, 'logout').mockImplementation(() => held);
  return {
    spy,
    release: () =>
      act(async () => {
        answer();
        await held;
      }),
  };
}

/** Clicks the card's "Log out", then "Log out" in its confirmation; the watch starts before the first click. */
async function logOutFromCard(user: ReturnType<typeof renderOfflineApp>['user']): Promise<void> {
  watch = watchOpenDialogs();
  await user.click(cardLogoutButton());
  const confirm = await screen.findByRole('dialog', { name: CONFIRM() });
  expect(within(confirm).getByText(ST.logoutQuestion)).toBeInTheDocument();
  await user.click(within(confirm).getByRole('button', { name: ST.logoutAction }));
}

describe.each(['desktop', 'phone'] as const)('the Account card, %s frame, with a change waiting on the device', (frame) => {
  it('"Stay signed in": the confirmation, then the question - never both; still signed in, the focus back on the card\'s "Log out"', async () => {
    const { user } = await openSettings(frame);
    await writeOffline();
    await logOutFromCard(user);

    const question = await screen.findByRole('dialog', { name: QUESTION() });
    expect(question).toHaveTextContent(en('shell.sync.logout.text', { count: 1 }));
    // The focus is in the question (its default answer), not in the confirmation behind it.
    expect(within(question).getByRole('button', { name: en('shell.sync.logout.stay') })).toHaveFocus();
    expect(watch!.openNow()).toEqual([QUESTION()]);

    await user.click(within(question).getByRole('button', { name: en('shell.sync.logout.stay') }));
    await waitFor(() => expect(watch!.openNow()).toEqual([]));
    watch!.stop();
    expect(watch!.max, JSON.stringify(watch!.history)).toBe(1);
    expect(watch!.history).toEqual([[], [CONFIRM()], [], [QUESTION()], []]);

    expect(offline.isActive()).toBe(true);
    expect(getSyncStatus().pending).toBe(1);
    expect(currentPath()).toBe('/settings');
    // The focus is back where the person started the log-out, not on <body>.
    expect(cardLogoutButton()).toHaveFocus();
    // And the card can start a log-out again.
    await user.click(cardLogoutButton());
    expect(await screen.findByRole('dialog', { name: CONFIRM() })).toBeInTheDocument();
  }, 40000);

  it('"Review": the question closes and the review opens, as before - one dialog at a time, none left after it', async () => {
    const { user } = await openSettings(frame);
    await writeOffline();
    await logOutFromCard(user);

    const question = await screen.findByRole('dialog', { name: QUESTION() });
    await user.click(within(question).getByRole('button', { name: en('shell.sync.review') }));
    const review = await screen.findByRole('dialog', { name: REVIEW() });
    expect(within(review).getAllByTestId('sync-pending-item')).toHaveLength(1);
    await user.click(within(review).getByRole('button', { name: T.close }));
    await waitFor(() => expect(watch!.openNow()).toEqual([]));
    watch!.stop();
    expect(watch!.max, JSON.stringify(watch!.history)).toBe(1);
    // The question closes completely (focus back at the card's button) before the review opens.
    expect(watch!.history).toEqual([[], [CONFIRM()], [], [QUESTION()], [], [REVIEW()], []]);
    // The review gives the focus back to the control that started the log-out, not to <body>.
    expect(cardLogoutButton()).toHaveFocus();
    expect(offline.isActive()).toBe(true);
    expect(currentPath()).toBe('/settings');
  }, 40000);

  it('"Delete them and sign out": signed out and the device\'s copy deleted, as before - one dialog at a time', async () => {
    const { user } = await openSettings(frame);
    await writeOffline();
    await logOutFromCard(user);

    const question = await screen.findByRole('dialog', { name: QUESTION() });
    await user.click(within(question).getByRole('button', { name: en('shell.sync.logout.delete') }));
    await waitFor(() => expect(offline.isActive()).toBe(false));
    await waitFor(() => expect(currentPath()).toBe('/'));
    await waitFor(async () => expect(await offline.otherAccountsWithPending(null)).toEqual([]));
    expect(await screen.findByText(T.loggedOut)).toBeInTheDocument();
    watch!.stop();
    expect(watch!.max, JSON.stringify(watch!.history)).toBe(1);
    expect(watch!.history).toEqual([[], [CONFIRM()], [], [QUESTION()], []]);
    expect(server.diary(DANA).entries.size).toBe(0);
  }, 40000);

  it('a second log-out cannot start while the first one waits for the answer', async () => {
    const { user } = await openSettings(frame);
    await writeOffline();
    await logOutFromCard(user);
    const question = await screen.findByRole('dialog', { name: QUESTION() });

    // In a browser the page behind the modal question is inert; the card's button also ignores a click
    // while its log-out runs (jsdom has no inert, so the click reaches it here).
    await user.click(cardLogoutButton());
    expect(screen.queryByRole('dialog', { name: CONFIRM() })).not.toBeInTheDocument();
    expect(watch!.openNow()).toEqual([QUESTION()]);

    await user.click(within(question).getByRole('button', { name: en('shell.sync.logout.stay') }));
    await waitFor(() => expect(watch!.openNow()).toEqual([]));
    watch!.stop();
    expect(watch!.max, JSON.stringify(watch!.history)).toBe(1);
    expect(offline.isActive()).toBe(true);
  }, 40000);

  it('after "Delete them and sign out", while the server is asked: the card\'s "Log out" is busy and no control starts a second log-out', async () => {
    const { user } = await openSettings(frame, <LogoutButton />);
    await writeOffline();
    const hold = holdServerLogout();
    await logOutFromCard(user);
    const question = await screen.findByRole('dialog', { name: QUESTION() });
    await user.click(within(question).getByRole('button', { name: en('shell.sync.logout.delete') }));
    await waitFor(() => expect(hold.spy).toHaveBeenCalledTimes(1));
    // No dialog is on the screen now; what shows that the sign-out runs is the busy "Log out".
    expect(watch!.openNow()).toEqual([]);
    expect(cardLogoutButton()).toHaveAttribute('aria-busy', 'true');

    // The card's "Log out" starts nothing.
    await user.click(cardLogoutButton());
    expect(watch!.openNow()).toEqual([]);

    if (frame === 'phone') {
      // The Menu's "Log out" is busy too and only closes the menu.
      await user.click(menuButton());
      const menu = await screen.findByRole('dialog', { name: en('shell.menu') });
      const row = within(menu).getByRole('button', { name: en('shell.logout') });
      expect(row).toHaveAttribute('aria-busy', 'true');
      await user.click(row);
      await waitFor(() => expect(watch!.openNow()).toEqual([]));
    } else {
      // Away from Settings and back: a new card, the same sign-out - still busy, still nothing started.
      await user.click(linkTo('/'));
      await waitFor(() => expect(currentPath()).toBe('/'));
      await user.click(linkTo('/settings'));
      await screen.findByRole('heading', { name: ST.account });
      expect(cardLogoutButton()).toHaveAttribute('aria-busy', 'true');
      await user.click(cardLogoutButton());
      expect(watch!.openNow()).toEqual([]);
    }
    // Any other caller of logout() (the lock screen's "Log out", for example) starts nothing either.
    await user.click(screen.getByTestId('test-logout'));
    // (a second sign-out would ask only after its own read of the device: it is given the time to)
    await act(() => new Promise<void>((resolve) => setTimeout(resolve, 300)));
    expect(watch!.openNow()).toEqual([]);

    await hold.release();
    await waitFor(() => expect(currentPath()).toBe('/'));
    await waitFor(() => expect(offline.isActive()).toBe(false));
    expect(await screen.findByText(T.loggedOut)).toBeInTheDocument();
    expect(hold.spy).toHaveBeenCalledTimes(1);
    watch!.stop();
    // No second question was ever asked, and none is left over the signed-out page.
    expect(watch!.max, JSON.stringify(watch!.history)).toBe(1);
    expect(watch!.history.filter((h) => h.includes(QUESTION()))).toHaveLength(1);
    expect(watch!.openNow()).toEqual([]);
    await waitFor(async () => expect(await offline.otherAccountsWithPending(null)).toEqual([]));
  }, 40000);
});

describe('the Account card without a waiting change (unchanged)', () => {
  it('the confirmation stays open and busy while the server is asked, then the sign-out goes through; no question', async () => {
    const { user } = await openSettings('desktop');
    // The server answers slowly: the busy confirmation is on the screen meanwhile.
    server.latencyMs = 300;
    await logOutFromCard(user);
    const confirm = screen.getByRole('dialog', { name: CONFIRM() });
    await waitFor(() => expect(server.calls('/api/auth/logout').length).toBe(1));
    expect(within(confirm).getByRole('button', { name: ST.logoutAction })).toHaveAttribute('aria-busy', 'true');
    await waitFor(() => expect(currentPath()).toBe('/'));
    await waitFor(() => expect(offline.isActive()).toBe(false));
    watch!.stop();
    expect(watch!.max, JSON.stringify(watch!.history)).toBe(1);
    expect(watch!.history).toEqual([[], [CONFIRM()], []]);
  }, 40000);

  it('with the connection back before the log-out: the change uploads first, no question, the sign-out goes through', async () => {
    const { user } = await openSettings('desktop');
    await writeOffline();
    // The connection returns on a slow network; the person logs out while the upload is under way: the
    // sign-out waits for it (the confirmation stays busy), nothing is left, so nothing is asked.
    server.latencyMs = 250;
    server.mode = 'online';
    void offline.tryNow();
    await waitFor(() => expect(getSyncStatus().phase).toBe('syncing'), { timeout: 5000 });
    await logOutFromCard(user);
    await waitFor(() => expect(currentPath()).toBe('/'));
    await waitFor(() => expect(offline.isActive()).toBe(false));
    watch!.stop();
    expect(watch!.max, JSON.stringify(watch!.history)).toBe(1);
    expect(watch!.history).toEqual([[], [CONFIRM()], []]);
    expect(server.diary(DANA).entries.size).toBe(1);
  }, 40000);

  it('the busy confirmation closed with "Cancel" while the server is asked: the sign-out goes on, the card\'s "Log out" shows it is busy and starts nothing', async () => {
    const { user } = await openSettings('desktop');
    const hold = holdServerLogout();
    await logOutFromCard(user);
    await waitFor(() => expect(hold.spy).toHaveBeenCalledTimes(1));
    // "Cancel" closes the busy confirmation but does not cancel a sign-out already under way (as before).
    const confirm = screen.getByRole('dialog', { name: CONFIRM() });
    await user.click(within(confirm).getByRole('button', { name: T.cancel }));
    await waitFor(() => expect(watch!.openNow()).toEqual([]));
    // The card says that it runs, and its click starts nothing.
    expect(cardLogoutButton()).toHaveAttribute('aria-busy', 'true');
    expect(cardLogoutButton()).toHaveFocus();
    await user.click(cardLogoutButton());
    expect(watch!.openNow()).toEqual([]);
    await hold.release();
    await waitFor(() => expect(currentPath()).toBe('/'));
    await waitFor(() => expect(offline.isActive()).toBe(false));
    watch!.stop();
    expect(watch!.max, JSON.stringify(watch!.history)).toBe(1);
    expect(watch!.history).toEqual([[], [CONFIRM()], []]);
    expect(hold.spy).toHaveBeenCalledTimes(1);
  }, 40000);
});

/** Shows the AuthProvider's `loggingOut` (true while a sign-out runs). */
function LoggingOutProbe() {
  const { loggingOut } = useAuth();
  return <p data-testid="logging-out">{loggingOut ? 'running' : 'idle'}</p>;
}
const loggingOutNow = () => screen.getByTestId('logging-out').textContent;

/** When the late answer of the sign-out request comes, unless it was aborted: well after the limit. */
const LATE_ANSWER_MS = LOGOUT_TIMEOUT_MS + 5000;

/**
 * The server does not answer POST /api/auth/logout in time (a half-dead connection): the request answers
 * 204 only after LATE_ANSWER_MS - unless it is aborted first, as `fetch` behaves; every other request
 * meets the fake server's "blackhole" (it answers nothing until it is aborted). Records the signal of each
 * logout request and whether its late answer was delivered. Fake timers from here on (they also advance
 * with real time, so the waits of the test still run).
 */
function serverNeverAnswersLogout(): { signals: (AbortSignal | undefined)[]; lateAnswers: number } {
  const held = { signals: [] as (AbortSignal | undefined)[], lateAnswers: 0 };
  const inner = server.transport();
  setApiTransport((url, init) => {
    if (!url.endsWith('/api/auth/logout')) return inner(url, init);
    const signal = init.signal ?? undefined;
    held.signals.push(signal);
    return new Promise<Response>((resolve, reject) => {
      const late = setTimeout(() => {
        held.lateAnswers++;
        resolve(new Response(null, { status: 204 }));
      }, LATE_ANSWER_MS);
      signal?.addEventListener(
        'abort',
        () => {
          clearTimeout(late);
          reject(new DOMException('The operation was aborted.', 'AbortError'));
        },
        { once: true },
      );
    });
  });
  server.mode = 'blackhole';
  vi.useFakeTimers({ shouldAdvanceTime: true, toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'] });
  return held;
}

const advance = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms));

describe('the server never answers the sign-out: the time limit of the request', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('the limit is 10 seconds: the budget of a request a person waits for (GET_TIMEOUT_MS, KEY_FETCH_TIMEOUT_MS)', () => {
    expect(LOGOUT_TIMEOUT_MS).toBe(10_000);
  });

  it('"Delete them and sign out": busy until the limit, nothing starts a second log-out; then signed out and the copy wiped, nothing busy; a late answer changes nothing', async () => {
    const { user } = await openSettings('desktop', (
      <>
        <LoggingOutProbe />
        <LogoutButton />
      </>
    ));
    await writeOffline();
    await logOutFromCard(user);
    const question = await screen.findByRole('dialog', { name: QUESTION() });
    const held = serverNeverAnswersLogout();
    await user.click(within(question).getByRole('button', { name: en('shell.sync.logout.delete') }));
    await waitFor(() => expect(held.signals).toHaveLength(1));

    // Before the limit: busy, and neither the card nor any other caller starts a second log-out.
    expect(loggingOutNow()).toBe('running');
    expect(cardLogoutButton()).toHaveAttribute('aria-busy', 'true');
    await user.click(cardLogoutButton());
    await user.click(screen.getByTestId('test-logout'));
    await advance(LOGOUT_TIMEOUT_MS - 3000);
    expect(loggingOutNow()).toBe('running');
    expect(cardLogoutButton()).toHaveAttribute('aria-busy', 'true');
    expect(currentPath()).toBe('/settings');
    expect(watch!.openNow()).toEqual([]);

    // The limit: the request is given up (aborted, nothing left hanging) and the sign-out goes on locally.
    await advance(3500);
    await waitFor(() => expect(currentPath()).toBe('/'));
    await waitFor(() => expect(offline.isActive()).toBe(false));
    expect(await screen.findByText(T.loggedOut)).toBeInTheDocument();
    expect(loggingOutNow()).toBe('idle');
    expect(held.signals).toHaveLength(1);
    expect(held.signals[0]?.aborted).toBe(true);
    // The answer covered the waiting change: the device's copy is wiped, as the rules say.
    await waitFor(async () => expect(await offline.otherAccountsWithPending(null)).toEqual([]));

    // The late answer never comes (the request was aborted), the server comes back: nothing changes, and
    // no second request is made.
    server.mode = 'online';
    await advance(LATE_ANSWER_MS);
    expect(held.lateAnswers).toBe(0);
    expect(currentPath()).toBe('/');
    expect(loggingOutNow()).toBe('idle');
    expect(held.signals).toHaveLength(1);
    watch!.stop();
    expect(watch!.history.filter((h) => h.includes(QUESTION()))).toHaveLength(1);
    expect(watch!.openNow()).toEqual([]);
  }, 60000);

  it('without a waiting change: the confirmation stays open and busy until the limit, then signed out as today, no question', async () => {
    const { user } = await openSettings('desktop', <LoggingOutProbe />);
    const held = serverNeverAnswersLogout();
    await logOutFromCard(user);
    await waitFor(() => expect(held.signals).toHaveLength(1));
    const confirm = screen.getByRole('dialog', { name: CONFIRM() });
    expect(within(confirm).getByRole('button', { name: ST.logoutAction })).toHaveAttribute('aria-busy', 'true');
    await advance(LOGOUT_TIMEOUT_MS - 3000);
    expect(screen.getByRole('dialog', { name: CONFIRM() })).toBeInTheDocument();
    expect(loggingOutNow()).toBe('running');

    await advance(3500);
    await waitFor(() => expect(currentPath()).toBe('/'));
    await waitFor(() => expect(offline.isActive()).toBe(false));
    expect(await screen.findByText(T.loggedOut)).toBeInTheDocument();
    expect(loggingOutNow()).toBe('idle');
    expect(held.signals[0]?.aborted).toBe(true);
    await advance(LATE_ANSWER_MS);
    expect(held.lateAnswers).toBe(0);
    expect(currentPath()).toBe('/');
    watch!.stop();
    expect(watch!.history).toEqual([[], [CONFIRM()], []]);
  }, 60000);
});
