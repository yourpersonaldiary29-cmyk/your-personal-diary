/**
 * The lock screen and a log-out that is under way (after 1.1.0, the closing round of the "one dialog at a
 * time" package). The diary can lock (Ctrl+L, the idle lock, the phone app coming back from the
 * background) while "Changes not uploaded yet" waits for an answer. In a real browser the lock screen,
 * shown last, is then the top modal dialog and the question under it cannot be reached; and the lock
 * screen's own "Log out" would only get the running sign-out back. So the lock coming up answers the open
 * question "Stay signed in": nothing is deleted, nobody is signed out, the waiting sign-out ends - and the
 * lock screen's "Log out" then asks again, above the lock screen and without "Review", as in 1.1.0. While a
 * sign-out runs (after "Delete them and sign out", while the server is asked) the lock screen's "Log out"
 * is busy and starts nothing.
 *
 * The whole app with its real providers and the REAL api client, pointed at the engine's in-memory diary
 * server (src/test/offline-app.tsx); the real controls are clicked. jsdom has no layer of modal dialogs
 * (a click reaches a dialog that a browser makes inert), so these tests check what the app's state is -
 * which dialog is open, who is signed in, what waits on the device - not what a browser lets a person
 * reach. Fictional data only ("Dana", the entry "Morning walk"); nothing touches the network.
 */
import { StrictMode } from 'react';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, screen, waitFor, within } from '@testing-library/react';
import type { EntryInput } from '@shared/types';
import * as api from '@/api';
import { LOCKED_EVENT } from '@/api';
import { confirmLogoutWithPending, currentLockTerm, onLockScreenUp, setLockScreenUp, type LogoutChoice } from '@/components/sync/syncGate';
import { T } from '@/constants/texts';
import { useAuth } from '@/context/AuthContext';
import { SyncProvider } from '@/context/SyncContext';
import { trWith } from '@/i18n/runtime';
import { getSyncStatus, offline } from '@/offline';
import { setOfflinePlatform } from '@/offline/seams';
import { patchSyncStatus } from '@/offline/status';
import { DANA, installWebCrypto, wireDevice } from '@/offline/test-utils/env';
import { FakeSyncServer } from '@/offline/test-utils/fake-sync-server';
import { ST } from '@/pages/settings/texts';
import { emulateModalLayer, watchOpenDialogs, type DialogWatch } from '@/test/dialog-watch';
import { renderOfflineApp, resetOfflineApp } from '@/test/offline-app';
import { currentPath, Providers, renderWithProviders } from '@/test/render';
import LockScreen from './LockScreen';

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

const QUESTION = () => en('shell.sync.logout.title');
const LOCK = () => T.lockTitle;
const MENU = () => en('shell.menu');

/** Shows the AuthProvider's `loggingOut` (true while a sign-out runs). */
function LoggingOutProbe() {
  const { loggingOut } = useAuth();
  return <p data-testid="logging-out">{loggingOut ? 'running' : 'idle'}</p>;
}
const loggingOut = () => screen.getByTestId('logging-out').textContent;

/** The server cannot be reached; the engine knows at once. */
function goDown(): void {
  server.mode = 'down';
  offline.__engineForTests()?.connectivity.noteFailure();
}

/** One entry written without a connection: one change waits on the device. */
async function writeOffline(): Promise<void> {
  goDown();
  await act(async () => {
    await api.entries.create(ENTRY);
  });
  expect(getSyncStatus().pending).toBe(1);
}

/** The running app at `route`, signed in as Dana, in the desktop or the phone frame. */
async function openApp(frame: 'desktop' | 'phone', route: string) {
  if (frame === 'phone') vi.stubGlobal('__MOBILE__', true);
  wireDevice({ server });
  const view = renderOfflineApp(route, <LoggingOutProbe />);
  await waitFor(() => expect(offline.isActive()).toBe(true));
  if (route === '/settings') await screen.findByRole('heading', { name: ST.account }, { timeout: 15000 });
  else await waitFor(() => expect(menuButton()).toBeInTheDocument(), { timeout: 15000 });
  return view;
}

const menuButton = () => within(screen.getByRole('banner')).getByRole('button', { name: MENU() });

/** The card's own "Log out" button (outside every dialog). */
function cardLogoutButton(): HTMLElement {
  const buttons = screen.getAllByRole('button', { name: ST.logoutAction }).filter((b) => !b.closest('dialog'));
  expect(buttons).toHaveLength(1);
  return buttons[0];
}

/** Settings > the card's "Log out" > "Log out". */
async function logOutFromCard(user: ReturnType<typeof renderOfflineApp>['user']): Promise<void> {
  await user.click(cardLogoutButton());
  const confirm = await screen.findByRole('dialog', { name: ST.logoutAction });
  await user.click(within(confirm).getByRole('button', { name: ST.logoutAction }));
}

/** "Menu" > "Log out" > "Log out" (phone frame). */
async function logOutFromMenu(user: ReturnType<typeof renderOfflineApp>['user']): Promise<void> {
  await user.click(menuButton());
  const menu = await screen.findByRole('dialog', { name: MENU() });
  await user.click(within(menu).getByRole('button', { name: en('shell.logout') }));
  const confirm = await screen.findByRole('dialog', { name: en('shell.logout') });
  await user.click(within(confirm).getByRole('button', { name: en('shell.logout') }));
}

/** The lock screen's own dialog and its "Log out". */
const lockScreen = () => screen.getByRole('dialog', { name: LOCK() });
const lockLogoutButton = () => within(lockScreen()).getByRole('button', { name: T.logout });

/** The diary locks: Ctrl+L on the desktop, the phone app back from the background (the lock event) on the phone. */
async function lockTheDiary(frame: 'desktop' | 'phone', user: ReturnType<typeof renderOfflineApp>['user']): Promise<void> {
  if (frame === 'desktop') await user.keyboard('{Control>}l{/Control}');
  else
    act(() => {
      window.dispatchEvent(new CustomEvent(LOCKED_EVENT));
    });
  await screen.findByRole('dialog', { name: LOCK() });
}

/** The titles of the open dialogs that are the "changes not uploaded yet" question. */
const questionsOpen = () => watch!.openNow().filter((t) => t === QUESTION());

const PATHS = [
  { name: 'the Settings card, desktop frame', frame: 'desktop' as const, route: '/settings', start: logOutFromCard },
  { name: 'the Settings card, phone frame', frame: 'phone' as const, route: '/settings', start: logOutFromCard },
  { name: 'the Menu, phone frame', frame: 'phone' as const, route: '/', start: logOutFromMenu },
];

describe.each(PATHS)('$name: the question is open and the diary locks', ({ frame, route, start }) => {
  it('the lock answers "Stay signed in"; the lock screen\'s "Log out" asks again without "Review", above the lock screen; both answers work', async () => {
    const { user } = await openApp(frame, route);
    await writeOffline();
    watch = watchOpenDialogs();
    await start(user);
    const question = await screen.findByRole('dialog', { name: QUESTION() });
    expect(within(question).getByRole('button', { name: en('shell.sync.review') })).toBeInTheDocument();
    expect(loggingOut()).toBe('running');

    await lockTheDiary(frame, user);
    // The question is answered "Stay signed in" by the lock: it closes, the sign-out that waited ends.
    await waitFor(() => expect(questionsOpen()).toEqual([]));
    expect(watch!.openNow()).toEqual([LOCK()]);
    await waitFor(() => expect(loggingOut()).toBe('idle'));
    // Nothing was deleted, nobody was signed out: the change still waits, the engine still runs.
    expect(offline.isActive()).toBe(true);
    expect(getSyncStatus().pending).toBe(1);
    expect(currentPath()).toBe(route);
    expect(screen.queryByText(T.loggedOut)).not.toBeInTheDocument();
    // The log-out controls behind the lock screen are idle again (the lock screen's "Log out" too).
    if (route === '/settings') expect(cardLogoutButton()).not.toHaveAttribute('aria-busy');
    expect(lockLogoutButton()).not.toHaveAttribute('aria-busy');

    // The lock screen's "Log out": ONE question, without "Review" (it would show the diary behind the lock).
    await user.click(lockLogoutButton());
    const again = await screen.findByRole('dialog', { name: QUESTION() });
    expect(questionsOpen()).toEqual([QUESTION()]);
    expect(within(again).queryByRole('button', { name: en('shell.sync.review') })).not.toBeInTheDocument();
    expect(within(again).getByRole('button', { name: en('shell.sync.logout.stay') })).toHaveFocus();
    expect(loggingOut()).toBe('running');
    expect(lockLogoutButton()).toHaveAttribute('aria-busy', 'true');

    // "Stay signed in": closed, still locked, still signed in.
    await user.click(within(again).getByRole('button', { name: en('shell.sync.logout.stay') }));
    await waitFor(() => expect(questionsOpen()).toEqual([]));
    expect(watch!.openNow()).toEqual([LOCK()]);
    await waitFor(() => expect(loggingOut()).toBe('idle'));
    expect(offline.isActive()).toBe(true);
    expect(getSyncStatus().pending).toBe(1);

    // "Log out" again, "Delete them and sign out": signed out, the device's copy deleted.
    await user.click(lockLogoutButton());
    const third = await screen.findByRole('dialog', { name: QUESTION() });
    expect(within(third).queryByRole('button', { name: en('shell.sync.review') })).not.toBeInTheDocument();
    await user.click(within(third).getByRole('button', { name: en('shell.sync.logout.delete') }));
    await waitFor(() => expect(offline.isActive()).toBe(false));
    await waitFor(() => expect(currentPath()).toBe('/'));
    expect(await screen.findByText(T.loggedOut)).toBeInTheDocument();
    await waitFor(async () => expect(await offline.otherAccountsWithPending(null)).toEqual([]));
    watch!.stop();
    expect(watch!.openNow()).toEqual([]);
    expect(loggingOut()).toBe('idle');
    expect(server.diary(DANA).entries.size).toBe(0);
  }, 60000);
});

describe('the focus under a browser\'s layer of modal dialogs (emulated: jsdom has none)', () => {
  let restoreLayer: (() => void) | null = null;
  afterEach(() => {
    restoreLayer?.();
    restoreLayer = null;
  });

  it('the lock answers the question: the focus stays in the lock screen; after "Stay signed in" on its own question it is back on its "Log out"', async () => {
    const { user } = await openApp('desktop', '/settings');
    await writeOffline();
    restoreLayer = emulateModalLayer();
    await logOutFromCard(user);
    const question = await screen.findByRole('dialog', { name: QUESTION() });
    expect(within(question).getByRole('button', { name: en('shell.sync.logout.stay') })).toHaveFocus();

    await lockTheDiary('desktop', user);
    await waitFor(() => expect(screen.queryByRole('dialog', { name: QUESTION() })).not.toBeInTheDocument());
    // The question gave the focus back to the card's "Log out", which is behind the lock screen (inert):
    // it stays in the lock screen, in its password field.
    expect(lockScreen()).toContainElement(document.activeElement as HTMLElement);
    expect(document.activeElement).toHaveAttribute('type', 'password');

    await user.click(lockLogoutButton());
    const again = await screen.findByRole('dialog', { name: QUESTION() });
    expect(within(again).getByRole('button', { name: en('shell.sync.logout.stay') })).toHaveFocus();
    await user.click(within(again).getByRole('button', { name: en('shell.sync.logout.stay') }));
    await waitFor(() => expect(screen.queryByRole('dialog', { name: QUESTION() })).not.toBeInTheDocument());
    expect(lockLogoutButton()).toHaveFocus();
  }, 60000);
});

describe('the diary locks after "Delete them and sign out", while the server is asked', () => {
  it('the lock screen\'s "Log out" is busy and starts nothing; the server answers; signed out, one question in the whole history', async () => {
    const { user } = await openApp('desktop', '/settings');
    await writeOffline();
    let answer!: () => void;
    const held = new Promise<void>((resolve) => (answer = resolve));
    const spy = vi.spyOn(api.auth, 'logout').mockImplementation(() => held);
    watch = watchOpenDialogs();
    await logOutFromCard(user);
    const question = await screen.findByRole('dialog', { name: QUESTION() });
    await user.click(within(question).getByRole('button', { name: en('shell.sync.logout.delete') }));
    await waitFor(() => expect(spy).toHaveBeenCalledTimes(1));
    expect(loggingOut()).toBe('running');

    await lockTheDiary('desktop', user);
    // The lock screen's "Log out" shows that a sign-out runs, and a press starts nothing.
    expect(lockLogoutButton()).toHaveAttribute('aria-busy', 'true');
    await user.click(lockLogoutButton());
    // (a second sign-out would ask only after its own read of the device: it is given the time to)
    await act(() => new Promise<void>((resolve) => setTimeout(resolve, 300)));
    expect(questionsOpen()).toEqual([]);
    expect(watch!.openNow()).toEqual([LOCK()]);

    await act(async () => {
      answer();
      await held;
    });
    await waitFor(() => expect(offline.isActive()).toBe(false));
    await waitFor(() => expect(currentPath()).toBe('/'));
    expect(await screen.findByText(T.loggedOut)).toBeInTheDocument();
    // Signed out: the lock screen is gone with the session.
    await waitFor(() => expect(screen.queryByRole('dialog', { name: LOCK() })).not.toBeInTheDocument());
    expect(spy).toHaveBeenCalledTimes(1);
    watch!.stop();
    expect(watch!.history.filter((h) => h.includes(QUESTION()))).toHaveLength(1);
    expect(watch!.openNow()).toEqual([]);
    expect(loggingOut()).toBe('idle');
    await waitFor(async () => expect(await offline.otherAccountsWithPending(null)).toEqual([]));
  }, 60000);
});

describe('the diary locks at the other moments of a log-out', () => {
  it('no change waits, the busy "Log out?" is open while the server is asked: it stays under the lock screen, whose "Log out" is busy; then signed out, nothing left', async () => {
    const { user } = await openApp('desktop', '/settings');
    let answer!: () => void;
    const held = new Promise<void>((resolve) => (answer = resolve));
    const spy = vi.spyOn(api.auth, 'logout').mockImplementation(() => held);
    watch = watchOpenDialogs();
    await logOutFromCard(user);
    await waitFor(() => expect(spy).toHaveBeenCalledTimes(1));
    const confirm = screen.getByRole('dialog', { name: ST.logoutAction });
    expect(within(confirm).getByRole('button', { name: ST.logoutAction })).toHaveAttribute('aria-busy', 'true');

    await lockTheDiary('desktop', user);
    expect(watch!.openNow()).toEqual([ST.logoutAction, LOCK()]);
    expect(lockLogoutButton()).toHaveAttribute('aria-busy', 'true');
    await user.click(lockLogoutButton());
    expect(spy).toHaveBeenCalledTimes(1);

    await act(async () => {
      answer();
      await held;
    });
    await waitFor(() => expect(currentPath()).toBe('/'));
    await waitFor(() => expect(offline.isActive()).toBe(false));
    await waitFor(() => expect(watch!.openNow()).toEqual([]));
    expect(await screen.findByText(T.loggedOut)).toBeInTheDocument();
    watch!.stop();
    expect(watch!.history.some((h) => h.includes(QUESTION()))).toBe(false);
    expect(loggingOut()).toBe('idle');
  }, 60000);

  it('the lock comes up during the upload attempt before the question: the question then opens above the lock screen, without "Review"; "Stay signed in" keeps it locked and signed in', async () => {
    const { user } = await openApp('desktop', '/settings');
    await writeOffline();
    // The upload before the question is under way (the connection seems back) and ends with the change left.
    let drained!: () => void;
    const drain = vi.spyOn(offline, 'drain').mockImplementation(
      () => new Promise((resolve) => (drained = () => resolve({ remaining: 1, attention: 0 }))),
    );
    patchSyncStatus({ phase: 'online' });
    watch = watchOpenDialogs();
    await logOutFromCard(user);
    await waitFor(() => expect(drain).toHaveBeenCalledTimes(1));
    expect(screen.getByRole('dialog', { name: ST.logoutAction })).toBeInTheDocument();

    await lockTheDiary('desktop', user);
    expect(lockLogoutButton()).toHaveAttribute('aria-busy', 'true');
    await act(async () => {
      drained();
    });
    const question = await screen.findByRole('dialog', { name: QUESTION() });
    // The confirmation closed for it; the question is the one above the lock screen, without "Review".
    expect(watch!.openNow()).toEqual([LOCK(), QUESTION()]);
    expect(within(question).queryByRole('button', { name: en('shell.sync.review') })).not.toBeInTheDocument();
    expect(within(question).getByRole('button', { name: en('shell.sync.logout.stay') })).toHaveFocus();

    await user.click(within(question).getByRole('button', { name: en('shell.sync.logout.stay') }));
    await waitFor(() => expect(watch!.openNow()).toEqual([LOCK()]));
    await waitFor(() => expect(loggingOut()).toBe('idle'));
    expect(offline.isActive()).toBe(true);
    expect(getSyncStatus().pending).toBe(1);
    expect(currentPath()).toBe('/settings');
    expect(lockLogoutButton()).not.toHaveAttribute('aria-busy');
  }, 60000);
});

/**
 * The browser's stack of modal dialogs (jsdom has none): `showModal()` puts a dialog on top, `close()` takes it
 * off. Returns the title of the top open modal dialog, and the function that puts the prototype back.
 */
function modalStack(): { top: () => string | null; restore: () => void } {
  const proto = HTMLDialogElement.prototype;
  const { showModal, close } = proto;
  const stack: HTMLDialogElement[] = [];
  const drop = (dialog: HTMLDialogElement) => {
    const i = stack.indexOf(dialog);
    if (i >= 0) stack.splice(i, 1);
  };
  proto.showModal = function (this: HTMLDialogElement) {
    drop(this);
    stack.push(this);
    return showModal.call(this);
  };
  proto.close = function (this: HTMLDialogElement, returnValue?: string) {
    drop(this);
    return close.call(this, returnValue);
  };
  return {
    top: () => {
      const open = stack.filter((d) => d.isConnected && d.hasAttribute('open'));
      const top = open[open.length - 1];
      const id = top?.getAttribute('aria-labelledby');
      return id ? (document.getElementById(id)?.textContent?.trim() ?? null) : null;
    },
    restore: () => {
      proto.showModal = showModal;
      proto.close = close;
    },
  };
}

/** How the diary is unlocked while the lock screen's question is open (both checks are held until `answer`). */
const UNLOCKS = [
  {
    name: 'the password, checked on this device (no connection)',
    hold: () => {
      let answer!: () => void;
      vi.spyOn(offline, 'unlockWithPassword').mockImplementation(
        () => new Promise((resolve) => (answer = () => resolve({ outcome: 'ok', waitSeconds: 0 }))),
      );
      return {
        start: async (user: ReturnType<typeof renderOfflineApp>['user']) => {
          await user.type(within(lockScreen()).getByLabelText(T.password, { exact: false }), 'secret');
          await user.click(within(lockScreen()).getByRole('button', { name: T.unlock }));
        },
        answer: () => answer(),
      };
    },
  },
  {
    name: 'the device\'s own check (no connection)',
    hold: () => {
      let answer!: () => void;
      setOfflinePlatform({
        userCheck: {
          available: async () => true,
          verify: () => new Promise((resolve) => (answer = () => resolve('ok'))),
        },
      });
      return {
        start: async (user: ReturnType<typeof renderOfflineApp>['user']) => {
          await user.click(await within(lockScreen()).findByRole('button', { name: en('shell.sync.lock.deviceUnlock') }));
        },
        answer: () => answer(),
      };
    },
  },
];

describe('the lock screen\'s question stays open while the diary is unlocked, then the diary locks again', () => {
  let layer: ReturnType<typeof modalStack> | null = null;
  let restoreFocus: (() => void) | null = null;
  afterEach(() => {
    layer?.restore();
    layer = null;
    restoreFocus?.();
    restoreFocus = null;
  });

  /**
   * Locked, one change waiting, no connection: an unlock check is started and held; meanwhile the lock
   * screen's "Log out" asks its question (without "Review"); the check answers "ok". The lock screen is gone,
   * the question is open and on top, and the sign-out still waits for its answer.
   */
  async function askUnderLockThenUnlock(unlock: (typeof UNLOCKS)[number]) {
    const view = await openApp('desktop', '/settings');
    const { user } = view;
    await writeOffline();
    const check = unlock.hold();
    restoreFocus = emulateModalLayer();
    layer = modalStack();
    watch = watchOpenDialogs();
    await lockTheDiary('desktop', user);
    await check.start(user);
    // The unlock check runs; the lock screen's "Log out" is not disabled meanwhile (a check that hangs must
    // not keep a person from logging out).
    await user.click(lockLogoutButton());
    const question = await screen.findByRole('dialog', { name: QUESTION() });
    expect(within(question).queryByRole('button', { name: en('shell.sync.review') })).not.toBeInTheDocument();
    expect(layer.top()).toBe(QUESTION());

    await act(async () => {
      check.answer();
    });
    await waitFor(() => expect(screen.queryByRole('dialog', { name: LOCK() })).not.toBeInTheDocument());
    // Unlocked: the question is still open, above the unlocked app, and it is the top dialog.
    expect(watch!.openNow()).toEqual([QUESTION()]);
    expect(layer.top()).toBe(QUESTION());
    expect(question).toContainElement(document.activeElement as HTMLElement);
    expect(loggingOut()).toBe('running');
    return { user, question };
  }

  describe.each(UNLOCKS)('unlocked by $name', (unlock) => {
    it('the next lock answers the question "Stay signed in"; the lock screen\'s "Log out" then asks ONE fresh question, and "Delete them and sign out" signs out', async () => {
      const { user } = await askUnderLockThenUnlock(unlock);

      await lockTheDiary('desktop', user);
      await waitFor(() => expect(questionsOpen()).toEqual([]));
      expect(watch!.openNow()).toEqual([LOCK()]);
      expect(layer!.top()).toBe(LOCK());
      await waitFor(() => expect(loggingOut()).toBe('idle'));
      expect(offline.isActive()).toBe(true);
      expect(getSyncStatus().pending).toBe(1);
      expect(currentPath()).toBe('/settings');
      expect(screen.queryByText(T.loggedOut)).not.toBeInTheDocument();
      expect(lockLogoutButton()).not.toHaveAttribute('aria-busy');

      await user.click(lockLogoutButton());
      const again = await screen.findByRole('dialog', { name: QUESTION() });
      expect(questionsOpen()).toEqual([QUESTION()]);
      expect(layer!.top()).toBe(QUESTION());
      expect(within(again).queryByRole('button', { name: en('shell.sync.review') })).not.toBeInTheDocument();
      expect(within(again).getByRole('button', { name: en('shell.sync.logout.stay') })).toHaveFocus();

      await user.click(within(again).getByRole('button', { name: en('shell.sync.logout.delete') }));
      await waitFor(() => expect(offline.isActive()).toBe(false));
      await waitFor(() => expect(currentPath()).toBe('/'));
      expect(await screen.findByText(T.loggedOut)).toBeInTheDocument();
      await waitFor(async () => expect(await offline.otherAccountsWithPending(null)).toEqual([]));
      watch!.stop();
      expect(watch!.openNow()).toEqual([]);
      expect(loggingOut()).toBe('idle');
    }, 60000);
  });

  it('before the next lock, "Stay signed in" on the open question: closed, signed in, unlocked, the change still waits', async () => {
    const { user, question } = await askUnderLockThenUnlock(UNLOCKS[0]);
    await user.click(within(question).getByRole('button', { name: en('shell.sync.logout.stay') }));
    await waitFor(() => expect(watch!.openNow()).toEqual([]));
    await waitFor(() => expect(loggingOut()).toBe('idle'));
    expect(offline.isActive()).toBe(true);
    expect(getSyncStatus().pending).toBe(1);
    expect(currentPath()).toBe('/settings');
    expect(cardLogoutButton()).not.toHaveAttribute('aria-busy');
    expect(screen.queryByText(T.loggedOut)).not.toBeInTheDocument();
    // The control that asked (the lock screen's "Log out") is gone: the focus goes to the page's heading,
    // as after an unlock, not to <body>.
    expect(document.activeElement).toBe(document.getElementById('page-title'));
  }, 60000);

  it('before the next lock, "Delete them and sign out" on the open question: signed out, the device\'s copy deleted', async () => {
    const { user, question } = await askUnderLockThenUnlock(UNLOCKS[0]);
    await user.click(within(question).getByRole('button', { name: en('shell.sync.logout.delete') }));
    await waitFor(() => expect(offline.isActive()).toBe(false));
    await waitFor(() => expect(currentPath()).toBe('/'));
    expect(await screen.findByText(T.loggedOut)).toBeInTheDocument();
    await waitFor(async () => expect(await offline.otherAccountsWithPending(null)).toEqual([]));
    watch!.stop();
    expect(watch!.openNow()).toEqual([]);
    // One question in the whole run: it opened once and stayed open through the unlock.
    const openings = watch!.history.filter((h, i) => h.includes(QUESTION()) && !(watch!.history[i - 1] ?? []).includes(QUESTION()));
    expect(openings).toHaveLength(1);
    expect(loggingOut()).toBe('idle');
  }, 60000);
});

describe('the plumbing: the lock coming up answers a question that was open before it', () => {
  const ui = (
    <StrictMode>
      <SyncProvider>
        <LockScreen />
      </SyncProvider>
    </StrictMode>
  );
  const options = (locked: boolean) => ({ auth: 'authenticated' as const, locale: 'en' as const, lock: { locked } });

  it('tells its listeners only when the lock screen goes from down to up, never while it stays up', () => {
    const listener = vi.fn();
    const off = onLockScreenUp(listener);
    setLockScreenUp(false);
    setLockScreenUp(true);
    setLockScreenUp(true);
    expect(listener).toHaveBeenCalledTimes(1);
    setLockScreenUp(false);
    setLockScreenUp(true);
    expect(listener).toHaveBeenCalledTimes(2);
    off();
    setLockScreenUp(false);
    setLockScreenUp(true);
    expect(listener).toHaveBeenCalledTimes(2);
    setLockScreenUp(false);
  });

  it('in React.StrictMode: the open question ends "stay" at the lock; a question asked under the lock stays open through re-renders and a second mount', async () => {
    const view = renderWithProviders(ui, options(false));
    let first: LogoutChoice | null = null;
    void confirmLogoutWithPending({ count: 1, allowReview: true }).then((c) => (first = c));
    const question = await screen.findByRole('dialog', { name: QUESTION() });
    expect(within(question).getByRole('button', { name: en('shell.sync.review') })).toBeInTheDocument();

    view.rerender(<Providers options={options(true)}>{ui}</Providers>);
    await screen.findByRole('dialog', { name: LOCK() });
    await waitFor(() => expect(first).toBe('stay'));
    await waitFor(() => expect(screen.queryByRole('dialog', { name: QUESTION() })).not.toBeInTheDocument());

    // The lock screen's own question (asked while it is up) is not answered by a re-render of the lock screen ...
    let second: LogoutChoice | null = null;
    void confirmLogoutWithPending({ count: 1, allowReview: false }).then((c) => (second = c));
    await screen.findByRole('dialog', { name: QUESTION() });
    view.rerender(<Providers options={options(true)}>{ui}</Providers>);
    // ... nor by a lock screen mounted again while the diary stays locked (its effect says "up" once more).
    view.rerender(
      <Providers options={options(true)}>
        <StrictMode>
          <SyncProvider>
            <LockScreen key="again" />
          </SyncProvider>
        </StrictMode>
      </Providers>,
    );
    await act(() => new Promise<void>((resolve) => setTimeout(resolve, 50)));
    expect(second).toBeNull();
    const asked = screen.getByRole('dialog', { name: QUESTION() });
    await act(async () => {
      within(asked).getByRole('button', { name: en('shell.sync.logout.delete') }).click();
    });
    await waitFor(() => expect(second).toBe('delete'));
  });

  it('a lock screen mounted again while the diary stays locked: the question it spares is shown again, on top of the new lock screen', async () => {
    const layer = modalStack();
    try {
      const view = renderWithProviders(ui, options(true));
      await screen.findByRole('dialog', { name: LOCK() });
      let asked: LogoutChoice | null = null;
      void confirmLogoutWithPending({ count: 1, allowReview: false }).then((c) => (asked = c));
      await screen.findByRole('dialog', { name: QUESTION() });
      expect(layer.top()).toBe(QUESTION());

      // A new lock screen (the language or the account changed, the "Update needed" screen went away) calls
      // showModal again: in a browser it would be the top dialog, above the question it spares.
      view.rerender(
        <Providers options={options(true)}>
          <StrictMode>
            <SyncProvider>
              <LockScreen key="again" />
            </SyncProvider>
          </StrictMode>
        </Providers>,
      );
      await act(() => new Promise<void>((resolve) => setTimeout(resolve, 50)));
      expect(asked).toBeNull();
      expect(layer.top()).toBe(QUESTION());
      const question = screen.getByRole('dialog', { name: QUESTION() });
      expect(within(question).getByRole('button', { name: en('shell.sync.logout.stay') })).toHaveFocus();
      await act(async () => {
        within(question).getByRole('button', { name: en('shell.sync.logout.stay') }).click();
      });
      await waitFor(() => expect(asked).toBe('stay'));
      expect(layer.top()).toBe(LOCK());
      expect(screen.getByRole('dialog', { name: LOCK() })).toContainElement(document.activeElement as HTMLElement);
    } finally {
      layer.restore();
    }
  });

  it('in React.StrictMode: a question asked under one lock is answered "stay" by the next lock once the diary was unlocked in between (however it was unlocked)', async () => {
    const view = renderWithProviders(ui, options(true));
    await screen.findByRole('dialog', { name: LOCK() });
    let asked: LogoutChoice | null = null;
    void confirmLogoutWithPending({ count: 1, allowReview: false }).then((c) => (asked = c));
    await screen.findByRole('dialog', { name: QUESTION() });

    // Unlocked (the password, the device check, the fingerprint, the session ending: each one only takes
    // `locked` down): the question stays open, unanswered.
    view.rerender(<Providers options={options(false)}>{ui}</Providers>);
    await waitFor(() => expect(screen.queryByRole('dialog', { name: LOCK() })).not.toBeInTheDocument());
    await act(() => new Promise<void>((resolve) => setTimeout(resolve, 50)));
    expect(asked).toBeNull();
    expect(screen.getByRole('dialog', { name: QUESTION() })).toBeInTheDocument();

    // Locked again: this is another lock, and the question was open before it.
    view.rerender(<Providers options={options(true)}>{ui}</Providers>);
    await screen.findByRole('dialog', { name: LOCK() });
    await waitFor(() => expect(asked).toBe('stay'));
    await waitFor(() => expect(screen.queryByRole('dialog', { name: QUESTION() })).not.toBeInTheDocument());
  });

  it('the lock term rises when the lock screen says the diary is unlocked, not when it is mounted again while locked', () => {
    const start = currentLockTerm();
    const view = renderWithProviders(<StrictMode><LockScreen /></StrictMode>, options(true));
    expect(currentLockTerm()).toBe(start);
    view.rerender(<Providers options={options(true)}><StrictMode><LockScreen key="again" /></StrictMode></Providers>);
    expect(currentLockTerm()).toBe(start);
    view.rerender(<Providers options={options(false)}><StrictMode><LockScreen key="again" /></StrictMode></Providers>);
    expect(currentLockTerm()).toBeGreaterThan(start);
    const unlocked = currentLockTerm();
    view.rerender(<Providers options={options(true)}><StrictMode><LockScreen key="again" /></StrictMode></Providers>);
    expect(currentLockTerm()).toBe(unlocked);
  });

  it('without the SyncProvider (no question can be open) the lock screen comes up as before', async () => {
    const view = renderWithProviders(<LockScreen />, options(false));
    view.rerender(<Providers options={options(true)}>{<LockScreen />}</Providers>);
    expect(await screen.findByRole('dialog', { name: LOCK() })).toBeInTheDocument();
    expect(screen.queryByRole('dialog', { name: QUESTION() })).not.toBeInTheDocument();
  });
});
