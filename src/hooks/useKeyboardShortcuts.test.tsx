import { afterEach, describe, expect, it, vi } from 'vitest';
import type { ReactNode } from 'react';
import { fireEvent, screen, waitFor } from '@testing-library/react';
import { Route, Routes } from 'react-router-dom';
import { LocationDisplay, currentPath, renderWithProviders, sampleUser, type ProviderOptions } from '@/test/render';
import { isEditableTarget, isTextEntryTarget, shortcutHintsAvailable, useKeyboardShortcuts } from './useKeyboardShortcuts';

function Harness({ onShowShortcuts, children }: { onShowShortcuts?: () => void; children?: ReactNode }) {
  useKeyboardShortcuts({ onShowShortcuts });
  return (
    <>
      <input aria-label="שדה" />
      {children}
      <Routes>
        <Route path="*" element={<LocationDisplay />} />
      </Routes>
    </>
  );
}

function renderHarness(options: ProviderOptions = {}, onShowShortcuts?: () => void, children?: ReactNode) {
  return renderWithProviders(<Harness onShowShortcuts={onShowShortcuts}>{children}</Harness>, { auth: 'authenticated', route: '/', ...options });
}

describe('useKeyboardShortcuts', () => {
  it('Alt+3 navigates to /diary (third nav item)', async () => {
    renderHarness();
    fireEvent.keyDown(window, { key: '3', code: 'Digit3', altKey: true });
    await waitFor(() => expect(currentPath()).toBe('/diary'));
  });

  it('Alt+0 navigates to /settings even when anonymous, but Alt+3 does not', async () => {
    renderHarness({ auth: 'anonymous' });
    fireEvent.keyDown(window, { key: '3', code: 'Digit3', altKey: true });
    await new Promise((r) => setTimeout(r, 10));
    expect(currentPath()).toBe('/');
    fireEvent.keyDown(window, { key: '0', code: 'Digit0', altKey: true });
    await waitFor(() => expect(currentPath()).toBe('/settings'));
  });

  it('Ctrl+N -> /new and Ctrl+K -> /search', async () => {
    renderHarness();
    fireEvent.keyDown(window, { key: 'n', code: 'KeyN', ctrlKey: true });
    await waitFor(() => expect(currentPath()).toBe('/new'));
    fireEvent.keyDown(window, { key: 'k', code: 'KeyK', ctrlKey: true });
    await waitFor(() => expect(currentPath()).toBe('/search'));
  });

  it('Ctrl+L locks the diary', () => {
    const lock = vi.fn();
    renderHarness({ lock: { lock } });
    fireEvent.keyDown(window, { key: 'l', code: 'KeyL', ctrlKey: true });
    expect(lock).toHaveBeenCalledTimes(1);
  });

  it('Shift+? opens the shortcuts dialog, except while typing in a field', () => {
    const onShowShortcuts = vi.fn();
    renderHarness({}, onShowShortcuts);
    fireEvent.keyDown(window, { key: '?', code: 'Slash', shiftKey: true });
    expect(onShowShortcuts).toHaveBeenCalledTimes(1);
    const input = screen.getByRole('textbox', { name: 'שדה' });
    fireEvent.keyDown(input, { key: '?', code: 'Slash', shiftKey: true });
    expect(onShowShortcuts).toHaveBeenCalledTimes(1);
  });

  it('Alt+digit still works while typing in a field (Ctrl/Alt combos are global)', async () => {
    renderHarness();
    const input = screen.getByRole('textbox', { name: 'שדה' });
    fireEvent.keyDown(input, { key: '5', code: 'Digit5', altKey: true });
    await waitFor(() => expect(currentPath()).toBe('/habits'));
  });

  it('Option+digit on a Mac keyboard: the layout types a symbol ("¡" for Option+1), the digit is read from e.code', async () => {
    renderHarness({ route: '/diary' });
    fireEvent.keyDown(window, { key: '¡', code: 'Digit1', altKey: true });
    await waitFor(() => expect(currentPath()).toBe('/'));
  });

  it('the Command key counts as Ctrl (Mac app): Cmd+N -> /new, Cmd+L locks', async () => {
    const lock = vi.fn();
    renderHarness({ lock: { lock } });
    fireEvent.keyDown(window, { key: 'n', code: 'KeyN', metaKey: true });
    await waitFor(() => expect(currentPath()).toBe('/new'));
    fireEvent.keyDown(window, { key: 'l', code: 'KeyL', metaKey: true });
    expect(lock).toHaveBeenCalledTimes(1);
  });

  it('ignores AltGr (Ctrl+Alt) combinations used to type characters', async () => {
    renderHarness();
    fireEvent.keyDown(window, { key: '3', code: 'Digit3', altKey: true, ctrlKey: true });
    await new Promise((r) => setTimeout(r, 10));
    expect(currentPath()).toBe('/');
  });

  it('does nothing while locked', async () => {
    renderHarness({ lock: { locked: true } });
    fireEvent.keyDown(window, { key: '3', code: 'Digit3', altKey: true });
    await new Promise((r) => setTimeout(r, 10));
    expect(currentPath()).toBe('/');
  });

  it('Ctrl+L does nothing for the guest of the tour mode (no password could unlock the diary)', async () => {
    const lock = vi.fn();
    renderHarness({ lock: { lock }, user: { ...sampleUser, guest: true } });
    fireEvent.keyDown(window, { key: 'l', code: 'KeyL', ctrlKey: true });
    expect(lock).not.toHaveBeenCalled();
    // The other shortcuts keep working for a guest.
    fireEvent.keyDown(window, { key: 'n', code: 'KeyN', ctrlKey: true });
    await waitFor(() => expect(currentPath()).toBe('/new'));
  });
});

// While a dialog is open (any <dialog open>: every dialog of the app is a Dialog of
// src/components/a11y/Dialog.tsx) the global shortcuts must not change the page behind it - the
// half-written form of the dialog would be dropped without a question - nor open a second dialog
// ("?"). The rule is `windowShortcutAction`; Ctrl/⌘+L still locks (the lock screen covers every dialog).
describe('useKeyboardShortcuts: while a dialog is open', () => {
  const MAC_UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko)';
  const settle = () => new Promise((r) => setTimeout(r, 10));

  afterEach(() => {
    vi.restoreAllMocks();
  });

  /** An open dialog that holds a button and a text field, like the forms of the app. */
  const openDialog = (
    <dialog open aria-label="dialog">
      <button type="button">button in the dialog</button>
      <input aria-label="field in the dialog" />
    </dialog>
  );

  it('Alt+digit, Ctrl+N, Ctrl+K, Alt+← and "?" change no page and open no shortcuts list, from the dialog\'s button, its field or the window', async () => {
    const onShowShortcuts = vi.fn();
    renderHarness({ route: '/diary' }, onShowShortcuts, openDialog);
    const button = screen.getByRole('button', { name: 'button in the dialog' });
    const field = screen.getByRole('textbox', { name: 'field in the dialog' });
    for (const target of [button, field, window] as const) {
      fireEvent.keyDown(target, { key: '1', code: 'Digit1', altKey: true });
      fireEvent.keyDown(target, { key: '5', code: 'Digit5', altKey: true });
      fireEvent.keyDown(target, { key: 'n', code: 'KeyN', ctrlKey: true });
      fireEvent.keyDown(target, { key: 'k', code: 'KeyK', ctrlKey: true });
      fireEvent.keyDown(target, { key: 'ArrowLeft', code: 'ArrowLeft', altKey: true });
      fireEvent.keyDown(target, { key: '?', code: 'Slash', shiftKey: true });
    }
    await settle();
    expect(currentPath()).toBe('/diary');
    expect(onShowShortcuts).not.toHaveBeenCalled();
  });

  it('Alt+← and Ctrl+N (and Ctrl+K) are cancelled: the browser\'s own Back and new window do not happen behind the dialog either', () => {
    renderHarness({ route: '/diary' }, undefined, openDialog);
    const button = screen.getByRole('button', { name: 'button in the dialog' });
    expect(fireEvent.keyDown(button, { key: 'ArrowLeft', code: 'ArrowLeft', altKey: true })).toBe(false);
    expect(fireEvent.keyDown(button, { key: 'n', code: 'KeyN', ctrlKey: true })).toBe(false);
    expect(fireEvent.keyDown(button, { key: 'k', code: 'KeyK', ctrlKey: true })).toBe(false);
    expect(fireEvent.keyDown(button, { key: '?', code: 'Slash', shiftKey: true })).toBe(false);
    expect(currentPath()).toBe('/diary');
  });

  it('signed out, Ctrl+N and Ctrl+K are not the app\'s: over a dialog they keep the browser\'s own meaning, as without one', () => {
    renderHarness({ auth: 'anonymous', route: '/login' }, undefined, openDialog);
    const button = screen.getByRole('button', { name: 'button in the dialog' });
    expect(fireEvent.keyDown(button, { key: 'n', code: 'KeyN', ctrlKey: true })).toBe(true);
    expect(fireEvent.keyDown(button, { key: 'k', code: 'KeyK', ctrlKey: true })).toBe(true);
    expect(currentPath()).toBe('/login');
  });

  it('Ctrl+L and ⌘L still lock the diary over a dialog', () => {
    const lock = vi.fn();
    renderHarness({ route: '/diary', lock: { lock } }, undefined, openDialog);
    const field = screen.getByRole('textbox', { name: 'field in the dialog' });
    fireEvent.keyDown(field, { key: 'l', code: 'KeyL', ctrlKey: true });
    fireEvent.keyDown(window, { key: 'l', code: 'KeyL', metaKey: true });
    expect(lock).toHaveBeenCalledTimes(2);
  });

  it('on a Mac, in a text field of the dialog, Option+digit, Option+← and Control+N stay macOS\'s: nothing swallowed, no navigation', async () => {
    vi.spyOn(window.navigator, 'userAgent', 'get').mockReturnValue(MAC_UA);
    renderHarness({ route: '/diary' }, undefined, openDialog);
    const field = screen.getByRole('textbox', { name: 'field in the dialog' });
    expect(fireEvent.keyDown(field, { key: '[', code: 'Digit5', altKey: true })).toBe(true);
    expect(fireEvent.keyDown(field, { key: 'ArrowLeft', code: 'ArrowLeft', altKey: true })).toBe(true);
    expect(fireEvent.keyDown(field, { key: 'n', code: 'KeyN', ctrlKey: true })).toBe(true);
    expect(fireEvent.keyDown(field, { key: 'k', code: 'KeyK', ctrlKey: true })).toBe(true);
    await settle();
    expect(currentPath()).toBe('/diary');
  });

  // A pin of "unchanged" (owner's decision 2 of 2026-12-04 adds Ctrl+S only to the event form and the habit
  // form, through useDialogSaveShortcut): the global handler still knows no Ctrl+S, so in any other dialog the
  // key is not prevented and nothing happens. Green before and after that change, by design.
  it('Ctrl+S with another dialog open: not prevented, nothing happens', async () => {
    const lock = vi.fn();
    const onShowShortcuts = vi.fn();
    renderHarness({ route: '/diary', lock: { lock } }, onShowShortcuts, openDialog);
    const button = screen.getByRole('button', { name: 'button in the dialog' });
    expect(fireEvent.keyDown(button, { key: 's', code: 'KeyS', ctrlKey: true })).toBe(true);
    expect(fireEvent.keyDown(button, { key: 's', code: 'KeyS', metaKey: true })).toBe(true);
    await settle();
    expect(currentPath()).toBe('/diary');
    expect(lock).not.toHaveBeenCalled();
    expect(onShowShortcuts).not.toHaveBeenCalled();
  });

  it('once the dialog is closed the shortcuts work again', async () => {
    renderHarness({ route: '/diary' }, undefined, openDialog);
    fireEvent.keyDown(window, { key: '5', code: 'Digit5', altKey: true });
    await settle();
    expect(currentPath()).toBe('/diary');
    document.querySelector('dialog')!.removeAttribute('open');
    fireEvent.keyDown(window, { key: '5', code: 'Digit5', altKey: true });
    await waitFor(() => expect(currentPath()).toBe('/habits'));
  });
});

// docs/apple-tasks/MAC-UI.md: on a Mac, Option is the key that types characters (the Mac's AltGr),
// Option+← moves the caret one word back and the physical Control key is the text system's
// (Control+N the next line, Control+K delete to the end of the line), so inside a text field the Mac
// app leaves those keys to macOS. The platform is the real `isMacApp()` of src/offline/session.ts -
// the Tauri shell's global AND a Macintosh user agent - driven as session.test.ts does; `fireEvent`
// answers false when the hook called preventDefault (the key was swallowed: no character typed, no
// caret moved). That the old hook swallowed these keys was shown here, in jsdom; how WKWebView acts on
// them is macOS's documented behaviour, still to be seen once on the owner's Mac.
describe('useKeyboardShortcuts: the Option and Control keys inside a field in the Mac app', () => {
  /** The user agents of the two desktop WebViews: WKWebView in the Mac app, WebView2 on Windows. */
  const MAC_UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko)';
  const WINDOWS_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 Edg/130.0.0.0';
  /** Safari on a Mac: the web UI the diary server serves, never the Mac app. */
  const MAC_SAFARI_UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Safari/605.1.15';

  /** Puts the test in an app shell (the Tauri global: Windows and Mac app) or a browser, with this user agent. */
  function platform(shell: boolean, userAgent: string): void {
    if (shell) (window as unknown as Record<string, unknown>).__TAURI_INTERNALS__ = {};
    vi.spyOn(window.navigator, 'userAgent', 'get').mockReturnValue(userAgent);
  }

  /** A short wait, as the other "nothing happens" tests above, so a navigation would have shown. */
  const settle = () => new Promise((r) => setTimeout(r, 10));

  afterEach(() => {
    delete (window as unknown as Record<string, unknown>).__TAURI_INTERNALS__;
    vi.restoreAllMocks();
  });

  it('Option+digit in a field types the character of the layout ("[" is Option+5 on a German Mac keyboard, "¡" Option+1 on a US one): no navigation, nothing swallowed', async () => {
    platform(true, MAC_UA);
    renderHarness({ route: '/diary' });
    const input = screen.getByRole('textbox', { name: 'שדה' });
    expect(fireEvent.keyDown(input, { key: '[', code: 'Digit5', altKey: true })).toBe(true);
    expect(fireEvent.keyDown(input, { key: '¡', code: 'Digit1', altKey: true })).toBe(true);
    expect(fireEvent.keyDown(input, { key: 'º', code: 'Digit0', altKey: true })).toBe(true);
    await settle();
    expect(currentPath()).toBe('/diary');
  });

  it('Option+← in a field moves the caret one word back: no navigation, nothing swallowed', async () => {
    platform(true, MAC_UA);
    renderHarness({ route: '/diary' });
    const input = screen.getByRole('textbox', { name: 'שדה' });
    expect(fireEvent.keyDown(input, { key: 'ArrowLeft', code: 'ArrowLeft', altKey: true })).toBe(true);
    await settle();
    expect(currentPath()).toBe('/diary');
  });

  it('outside a field ⌥1..⌥0 and ⌥← navigate as the dialog says, and the Command shortcuts work inside a field too', async () => {
    const lock = vi.fn();
    platform(true, MAC_UA);
    renderHarness({ route: '/diary', lock: { lock } });
    expect(fireEvent.keyDown(window, { key: '¡', code: 'Digit1', altKey: true })).toBe(false);
    await waitFor(() => expect(currentPath()).toBe('/'));
    fireEvent.keyDown(window, { key: '£', code: 'Digit3', altKey: true });
    await waitFor(() => expect(currentPath()).toBe('/diary'));
    expect(fireEvent.keyDown(window, { key: 'ArrowLeft', code: 'ArrowLeft', altKey: true })).toBe(false);
    await waitFor(() => expect(currentPath()).toBe('/'));
    const input = screen.getByRole('textbox', { name: 'שדה' });
    expect(fireEvent.keyDown(input, { key: 'n', code: 'KeyN', metaKey: true })).toBe(false);
    await waitFor(() => expect(currentPath()).toBe('/new'));
    fireEvent.keyDown(input, { key: 'k', code: 'KeyK', metaKey: true });
    await waitFor(() => expect(currentPath()).toBe('/search'));
    fireEvent.keyDown(input, { key: 'l', code: 'KeyL', metaKey: true });
    expect(lock).toHaveBeenCalledTimes(1);
  });

  it('the physical Control key in a field is the macOS text key (Control+N the next line, Control+K delete to the end of the line): nothing swallowed, no navigation, no lock', async () => {
    const lock = vi.fn();
    platform(true, MAC_UA);
    renderHarness({ route: '/diary', lock: { lock } });
    const input = screen.getByRole('textbox', { name: 'שדה' });
    expect(fireEvent.keyDown(input, { key: 'n', code: 'KeyN', ctrlKey: true })).toBe(true);
    expect(fireEvent.keyDown(input, { key: 'k', code: 'KeyK', ctrlKey: true })).toBe(true);
    expect(fireEvent.keyDown(input, { key: 'l', code: 'KeyL', ctrlKey: true })).toBe(true);
    await settle();
    expect(currentPath()).toBe('/diary');
    expect(lock).not.toHaveBeenCalled();
    // Outside a field Control+N still works as before; in the field Command+Control counts as Command.
    expect(fireEvent.keyDown(window, { key: 'n', code: 'KeyN', ctrlKey: true })).toBe(false);
    await waitFor(() => expect(currentPath()).toBe('/new'));
    expect(fireEvent.keyDown(input, { key: 'k', code: 'KeyK', ctrlKey: true, metaKey: true })).toBe(false);
    await waitFor(() => expect(currentPath()).toBe('/search'));
  });

  it('a focused control you do not type into (a checkbox, a slider, a date or time field, a list) keeps ⌥1..⌥0 and ⌥←: only text fields leave them to macOS', async () => {
    platform(true, MAC_UA);
    renderHarness(
      { route: '/diary' },
      undefined,
      <>
        <input type="checkbox" aria-label="checkbox" />
        <input type="range" aria-label="slider" />
        <input type="date" aria-label="date" />
        <input type="time" aria-label="time" />
        <select aria-label="list">
          <option>1</option>
        </select>
      </>,
    );
    for (const name of ['checkbox', 'slider', 'date', 'time', 'list']) {
      const control = screen.getByLabelText(name);
      expect(fireEvent.keyDown(control, { key: '¡', code: 'Digit1', altKey: true }), name).toBe(false);
      await waitFor(() => expect(currentPath()).toBe('/'));
      expect(fireEvent.keyDown(control, { key: '£', code: 'Digit3', altKey: true }), name).toBe(false);
      await waitFor(() => expect(currentPath()).toBe('/diary'));
      expect(fireEvent.keyDown(control, { key: 'ArrowLeft', code: 'ArrowLeft', altKey: true }), name).toBe(false);
      await waitFor(() => expect(currentPath()).toBe('/'));
      fireEvent.keyDown(control, { key: '£', code: 'Digit3', altKey: true });
      await waitFor(() => expect(currentPath()).toBe('/diary'));
    }
  });

  it('the Windows app keeps Alt+digit, Alt+← and Ctrl+N global inside a field, as before', async () => {
    platform(true, WINDOWS_UA);
    renderHarness({ route: '/diary' });
    const input = screen.getByRole('textbox', { name: 'שדה' });
    expect(fireEvent.keyDown(input, { key: '5', code: 'Digit5', altKey: true })).toBe(false);
    await waitFor(() => expect(currentPath()).toBe('/habits'));
    expect(fireEvent.keyDown(input, { key: 'ArrowLeft', code: 'ArrowLeft', altKey: true })).toBe(false);
    await waitFor(() => expect(currentPath()).toBe('/'));
    expect(fireEvent.keyDown(input, { key: 'n', code: 'KeyN', ctrlKey: true })).toBe(false);
    await waitFor(() => expect(currentPath()).toBe('/new'));
  });

  // The web UI in a browser on a Mac (Safari, Chrome; an iPad in desktop mode reports the same user
  // agent) follows the Mac app since 2026-11-11 (formerly a known defect pinned here): inside a text
  // field Option+digit, Option+← and the physical Control key are macOS's there too, so a German-layout
  // user can type "[" "]" "|" "{" "}" (Option+5..9) and a US-layout one "¡" "™" "£" "∞" "§".
  it('the web UI in a browser on a Mac (no app shell) leaves Option+digit, Option+← and Control+N inside a field to macOS too; outside a field they still navigate', async () => {
    platform(false, MAC_SAFARI_UA);
    renderHarness({ route: '/diary' });
    const input = screen.getByRole('textbox', { name: 'שדה' });
    expect(fireEvent.keyDown(input, { key: '[', code: 'Digit5', altKey: true })).toBe(true);
    expect(fireEvent.keyDown(input, { key: 'ArrowLeft', code: 'ArrowLeft', altKey: true })).toBe(true);
    expect(fireEvent.keyDown(input, { key: 'n', code: 'KeyN', ctrlKey: true })).toBe(true);
    await settle();
    expect(currentPath()).toBe('/diary');
    expect(fireEvent.keyDown(window, { key: '∞', code: 'Digit5', altKey: true })).toBe(false);
    await waitFor(() => expect(currentPath()).toBe('/habits'));
    expect(fireEvent.keyDown(window, { key: 'n', code: 'KeyN', ctrlKey: true })).toBe(false);
    await waitFor(() => expect(currentPath()).toBe('/new'));
  });

  it('Windows Alt codes: Alt + numpad digits inside a field type a character (Alt+0150 is "–"), so nothing is swallowed and nothing navigates; Alt + a top-row digit in a field and Alt + a numpad digit outside a field still navigate', async () => {
    platform(true, WINDOWS_UA);
    renderHarness({ route: '/diary' });
    const input = screen.getByRole('textbox', { name: 'שדה' });
    for (const digit of ['0', '1', '5', '0']) {
      expect(fireEvent.keyDown(input, { key: digit, code: `Numpad${digit}`, altKey: true }), digit).toBe(true);
    }
    await settle();
    expect(currentPath()).toBe('/diary');
    expect(fireEvent.keyDown(input, { key: '5', code: 'Digit5', altKey: true })).toBe(false);
    await waitFor(() => expect(currentPath()).toBe('/habits'));
    expect(fireEvent.keyDown(window, { key: '3', code: 'Numpad3', altKey: true })).toBe(false);
    await waitFor(() => expect(currentPath()).toBe('/diary'));
  });
});

describe('isTextEntryTarget (the Mac guard) and isEditableTarget (the plain "?" key)', () => {
  /** A detached element from HTML (both helpers read only the element itself and its ancestors). */
  function element(html: string): Element {
    const host = document.createElement('div');
    host.innerHTML = html;
    return host.firstElementChild as Element;
  }
  const TEXT_FIELDS = [
    '<input>',
    '<input type="text">',
    '<input type="search">',
    '<input type="email">',
    '<input type="url">',
    '<input type="tel">',
    '<input type="password">',
    '<input type="number">',
    '<input type="no-such-type">',
    '<textarea></textarea>',
    '<div contenteditable="true"></div>',
  ];
  const OTHER_CONTROLS = [
    '<input type="checkbox">',
    '<input type="radio">',
    '<input type="range">',
    '<input type="date">',
    '<input type="time">',
    '<input type="file">',
    '<input type="color">',
    '<input type="button">',
    '<input type="submit">',
    '<select></select>',
  ];

  it('text fields - you type into them and they have a caret - are text-entry targets', () => {
    for (const html of TEXT_FIELDS) expect(isTextEntryTarget(element(html)), html).toBe(true);
  });

  it('controls you do not type into are not, nor are other elements or the window', () => {
    for (const html of OTHER_CONTROLS) expect(isTextEntryTarget(element(html)), html).toBe(false);
    for (const html of ['<button></button>', '<div></div>', '<a href="#x">x</a>']) expect(isTextEntryTarget(element(html)), html).toBe(false);
    expect(isTextEntryTarget(null)).toBe(false);
    expect(isTextEntryTarget(window)).toBe(false);
  });

  it('isEditableTarget is unchanged: every input and a list still count, so "?" keeps being ignored on them', () => {
    for (const html of [...TEXT_FIELDS, ...OTHER_CONTROLS]) expect(isEditableTarget(element(html)), html).toBe(true);
    expect(isEditableTarget(element('<button></button>'))).toBe(false);
  });
});

describe('shortcutHintsAvailable', () => {
  /** Makes matchMedia answer `fine` for the "(hover: hover) and (pointer: fine)" query. */
  function pointer(fine: boolean) {
    return vi.spyOn(window, 'matchMedia').mockImplementation(
      (query: string) =>
        ({
          matches: fine && query.includes('pointer: fine'),
          media: query,
          onchange: null,
          addListener: () => undefined,
          removeListener: () => undefined,
          addEventListener: () => undefined,
          removeEventListener: () => undefined,
          dispatchEvent: () => false,
        }) as unknown as MediaQueryList,
    );
  }

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('desktop / browser build: shortcut hints are always shown, whatever the pointer', () => {
    pointer(false);
    expect(shortcutHintsAvailable()).toBe(true);
  });

  it('phone app: hidden on a touch screen, shown with a keyboard and a fine pointer', () => {
    vi.stubGlobal('__MOBILE__', true);
    pointer(false);
    expect(shortcutHintsAvailable()).toBe(false);
    vi.restoreAllMocks();
    pointer(true);
    expect(shortcutHintsAvailable()).toBe(true);
  });
});
