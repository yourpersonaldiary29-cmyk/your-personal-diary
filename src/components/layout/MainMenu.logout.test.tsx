/**
 * The phone frame's "Menu" dialog > "Log out" with changes still waiting on this device (after 1.1.0): ONE
 * dialog at a time. The menu closes, "Log out?" asks; when changes are left after the upload attempt the
 * sign-out asks "changes not uploaded yet" (src/components/sync/LogoutPendingDialog.tsx) and the
 * confirmation closes as that question opens - before the fix it stayed open and busy underneath, two
 * modal dialogs at once. Only the phone frame shows this menu (the desktop frame has no log-out control
 * of its own: its log-out is the Settings card, src/pages/settings/AccountSection.logout.test.tsx).
 *
 * The whole app with its real providers and the REAL api client, pointed at the engine's in-memory diary
 * server (src/test/offline-app.tsx); the real controls are clicked; the number of open dialogs is watched
 * at every DOM change (src/test/dialog-watch.ts). Fictional data only ("Dana", the entry "Morning walk");
 * nothing touches the network.
 */
import type { ReactNode } from 'react';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, screen, waitFor, within } from '@testing-library/react';
import type { EntryInput } from '@shared/types';
import * as api from '@/api';
import { T } from '@/constants/texts';
import { trWith } from '@/i18n/runtime';
import { getSyncStatus, offline } from '@/offline';
import { DANA, installWebCrypto, wireDevice } from '@/offline/test-utils/env';
import { FakeSyncServer } from '@/offline/test-utils/fake-sync-server';
import { watchOpenDialogs, type DialogWatch } from '@/test/dialog-watch';
import { LogoutButton, renderOfflineApp, resetOfflineApp } from '@/test/offline-app';
import { currentPath } from '@/test/render';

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

const MENU = () => en('shell.menu');
const CONFIRM = () => en('shell.logout'); // the menu's "Log out?" is titled "Log out"
const QUESTION = () => en('shell.sync.logout.title');
const REVIEW = () => en('shell.sync.panelTitle');

/** The server cannot be reached; the engine knows at once. */
function goDown(): void {
  server.mode = 'down';
  offline.__engineForTests()?.connectivity.noteFailure();
}

/** The running app in the phone frame, signed in as Dana, on Home. */
async function openPhoneApp(extra?: ReactNode) {
  vi.stubGlobal('__MOBILE__', true);
  wireDevice({ server });
  const view = renderOfflineApp('/', extra);
  await waitFor(() => expect(offline.isActive()).toBe(true));
  await waitFor(() => expect(menuButton()).toBeInTheDocument(), { timeout: 15000 });
  return view;
}

const menuButton = () => within(screen.getByRole('banner')).getByRole('button', { name: MENU() });

/** One entry written without a connection: one change waits on the device. */
async function writeOffline(): Promise<void> {
  goDown();
  await act(async () => {
    await api.entries.create(ENTRY);
  });
  expect(getSyncStatus().pending).toBe(1);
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

/** "Menu" > "Log out" > "Log out" in the confirmation; the watch starts before the first click. */
async function logOutFromMenu(user: ReturnType<typeof renderOfflineApp>['user']): Promise<void> {
  watch = watchOpenDialogs();
  await user.click(menuButton());
  const menu = await screen.findByRole('dialog', { name: MENU() });
  await user.click(within(menu).getByRole('button', { name: CONFIRM() }));
  const confirm = await screen.findByRole('dialog', { name: CONFIRM() });
  expect(within(confirm).getByText(en('settings.account.logoutQuestion'))).toBeInTheDocument();
  await user.click(within(confirm).getByRole('button', { name: CONFIRM() }));
}

describe('the Menu dialog of the phone frame, with a change waiting on the device', () => {
  it('"Stay signed in": the menu, the confirmation, then the question - never two; still signed in, the focus back on "Menu"', async () => {
    const { user } = await openPhoneApp();
    await writeOffline();
    await logOutFromMenu(user);

    const question = await screen.findByRole('dialog', { name: QUESTION() });
    expect(within(question).getByRole('button', { name: en('shell.sync.logout.stay') })).toHaveFocus();
    expect(watch!.openNow()).toEqual([QUESTION()]);

    await user.click(within(question).getByRole('button', { name: en('shell.sync.logout.stay') }));
    await waitFor(() => expect(watch!.openNow()).toEqual([]));
    watch!.stop();
    expect(watch!.max, JSON.stringify(watch!.history)).toBe(1);
    expect(watch!.history).toEqual([[], [MENU()], [CONFIRM()], [], [QUESTION()], []]);

    expect(offline.isActive()).toBe(true);
    expect(getSyncStatus().pending).toBe(1);
    expect(currentPath()).toBe('/');
    // The menu had given the focus back to its "Menu" button before the confirmation opened: it returns there.
    expect(menuButton()).toHaveFocus();
  }, 40000);

  it('"Review": the question closes and the review opens, as before - one dialog at a time, none left after it', async () => {
    const { user } = await openPhoneApp();
    await writeOffline();
    await logOutFromMenu(user);

    const question = await screen.findByRole('dialog', { name: QUESTION() });
    await user.click(within(question).getByRole('button', { name: en('shell.sync.review') }));
    const review = await screen.findByRole('dialog', { name: REVIEW() });
    expect(within(review).getAllByTestId('sync-pending-item')).toHaveLength(1);
    await user.click(within(review).getByRole('button', { name: T.close }));
    await waitFor(() => expect(watch!.openNow()).toEqual([]));
    watch!.stop();
    expect(watch!.max, JSON.stringify(watch!.history)).toBe(1);
    // The question closes completely (focus back at "Menu") before the review opens.
    expect(watch!.history).toEqual([[], [MENU()], [CONFIRM()], [], [QUESTION()], [], [REVIEW()], []]);
    // The review gives the focus back to "Menu", not to <body>.
    expect(menuButton()).toHaveFocus();
    expect(offline.isActive()).toBe(true);
  }, 40000);

  it('"Delete them and sign out": signed out and the device\'s copy deleted, as before - one dialog at a time', async () => {
    const { user } = await openPhoneApp();
    await writeOffline();
    await logOutFromMenu(user);

    const question = await screen.findByRole('dialog', { name: QUESTION() });
    await user.click(within(question).getByRole('button', { name: en('shell.sync.logout.delete') }));
    await waitFor(() => expect(offline.isActive()).toBe(false));
    await waitFor(() => expect(currentPath()).toBe('/'));
    await waitFor(async () => expect(await offline.otherAccountsWithPending(null)).toEqual([]));
    expect(await screen.findByText(T.loggedOut)).toBeInTheDocument();
    watch!.stop();
    expect(watch!.max, JSON.stringify(watch!.history)).toBe(1);
    expect(watch!.history).toEqual([[], [MENU()], [CONFIRM()], [], [QUESTION()], []]);
    expect(server.diary(DANA).entries.size).toBe(0);
  }, 40000);

  it('a second log-out from the menu cannot start while the first one waits for the answer', async () => {
    const { user } = await openPhoneApp();
    await writeOffline();
    await logOutFromMenu(user);
    await screen.findByRole('dialog', { name: QUESTION() });

    // In a browser the page behind the modal question is inert; the menu's "Log out" also only closes the
    // menu while a log-out runs (jsdom has no inert, so the clicks reach the app bar here).
    await user.click(menuButton());
    const menu = await screen.findByRole('dialog', { name: MENU() });
    await user.click(within(menu).getByRole('button', { name: CONFIRM() }));
    expect(screen.queryByRole('dialog', { name: CONFIRM() })).not.toBeInTheDocument();
    expect(watch!.openNow()).toEqual([QUESTION()]);

    const question = screen.getByRole('dialog', { name: QUESTION() });
    await user.click(within(question).getByRole('button', { name: en('shell.sync.logout.stay') }));
    await waitFor(() => expect(watch!.openNow()).toEqual([]));
    expect(offline.isActive()).toBe(true);
  }, 40000);
});

describe('the Menu dialog after "Delete them and sign out", while the server is asked', () => {
  it('the menu\'s "Log out" is busy and starts nothing, and nor does any other caller; no second question, none left', async () => {
    const { user } = await openPhoneApp(<LogoutButton />);
    await writeOffline();
    const hold = holdServerLogout();
    await logOutFromMenu(user);
    const question = await screen.findByRole('dialog', { name: QUESTION() });
    await user.click(within(question).getByRole('button', { name: en('shell.sync.logout.delete') }));
    await waitFor(() => expect(hold.spy).toHaveBeenCalledTimes(1));
    expect(watch!.openNow()).toEqual([]);

    await user.click(menuButton());
    const menu = await screen.findByRole('dialog', { name: MENU() });
    const row = within(menu).getByRole('button', { name: CONFIRM() });
    expect(row).toHaveAttribute('aria-busy', 'true');
    // The spinner stands in the icon's place and takes its box (`.shell-icon`, 1.5rem on the phone, like
    // the 24 px icon of every row), so the row's word does not move while busy: next describe.
    const spinner = row.querySelector('.spinner__circle');
    expect(spinner).not.toBeNull();
    expect(spinner).toHaveClass('shell-icon');
    expect(row.firstElementChild).toBe(spinner);
    await user.click(row);
    await waitFor(() => expect(watch!.openNow()).toEqual([]));
    // Any other caller of logout() (the lock screen's "Log out", for example) starts nothing either.
    await user.click(screen.getByTestId('test-logout'));
    // (a second sign-out would ask only after its own read of the device: it is given the time to)
    await act(() => new Promise<void>((resolve) => setTimeout(resolve, 300)));
    expect(watch!.openNow()).toEqual([]);

    await hold.release();
    await waitFor(() => expect(offline.isActive()).toBe(false));
    expect(await screen.findByText(T.loggedOut)).toBeInTheDocument();
    expect(hold.spy).toHaveBeenCalledTimes(1);
    watch!.stop();
    expect(watch!.history.filter((h) => h.includes(QUESTION()))).toHaveLength(1);
    expect(watch!.max, JSON.stringify(watch!.history)).toBe(1);
    expect(watch!.openNow()).toEqual([]);
  }, 40000);
});

describe('the Menu dialog without a waiting change (unchanged)', () => {
  it('the confirmation stays open and busy while the server is asked, then the sign-out goes through; no question', async () => {
    const { user } = await openPhoneApp();
    server.latencyMs = 300;
    await logOutFromMenu(user);
    const confirm = screen.getByRole('dialog', { name: CONFIRM() });
    await waitFor(() => expect(server.calls('/api/auth/logout').length).toBe(1));
    expect(within(confirm).getByRole('button', { name: CONFIRM() })).toHaveAttribute('aria-busy', 'true');
    await waitFor(() => expect(offline.isActive()).toBe(false));
    await waitFor(() => expect(screen.queryByRole('button', { name: MENU() })).not.toBeInTheDocument());
    watch!.stop();
    expect(watch!.max, JSON.stringify(watch!.history)).toBe(1);
    expect(watch!.history).toEqual([[], [MENU()], [CONFIRM()], []]);
  }, 40000);
});

/** A stylesheet of src/styles as text, comments removed (the root config has `css: false`; as src/styles/mobile.css.test.tsx reads it). */
async function readStylesheet(name: string): Promise<string> {
  const load = (specifier: string) => import(/* @vite-ignore */ specifier);
  const { readFileSync } = (await load('node:fs')) as { readFileSync(file: string, encoding: 'utf8'): string };
  const { fileURLToPath } = (await load('node:url')) as { fileURLToPath(url: string): string };
  const { dirname, join } = (await load('node:path')) as { dirname(p: string): string; join(...parts: string[]): string };
  return readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'styles', name), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
}

/** The declarations of the rule whose selector is exactly `selector` (the last one, as the cascade takes it). */
function declarations(css: string, selector: string): Record<string, string> {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const all = [...css.matchAll(new RegExp(`(?:^|\\})\\s*${escaped}\\s*\\{([^}]*)\\}`, 'g'))];
  expect(all.length, selector).toBeGreaterThan(0);
  const out: Record<string, string> = {};
  for (const part of all[all.length - 1][1].split(';')) {
    const i = part.indexOf(':');
    if (i > 0) out[part.slice(0, i).trim()] = part.slice(i + 1).trim();
  }
  return out;
}

describe('the busy row\'s spinner on the phone (jsdom has no layout: the rules it takes, as text)', () => {
  it('it takes the icon\'s 1.5rem box (the rule outranks the spinner\'s own 1.25em), so the word beside it stays where it was', async () => {
    const mobileCss = await readStylesheet('mobile.css');
    const componentsCss = await readStylesheet('components.css');
    const baseCss = await readStylesheet('base.css');
    // The icon's box on the phone; `.platform-mobile .shell-icon` (two classes) wins over `.spinner__circle` (one).
    expect(declarations(mobileCss, '.platform-mobile .shell-icon')).toMatchObject({ width: '1.5rem', height: '1.5rem', flex: '0 0 auto' });
    expect(declarations(componentsCss, '.spinner__circle')).toMatchObject({ width: '1.25em', height: '1.25em' });
    // The spinner's border is inside that box, as the icon's stroke is inside its 24 x 24.
    expect(baseCss).toMatch(/\*,\s*\*::before,\s*\*::after\s*\{\s*box-sizing:\s*border-box;?\s*\}/);
  });
});
