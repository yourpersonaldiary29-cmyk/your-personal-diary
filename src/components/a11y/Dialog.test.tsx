/**
 * The shared Dialog (Dialog.tsx) when the BROWSER closes the native <dialog> by itself (hygiene 2, W9):
 * Chromium does that on a second Escape without a user activation in between (that second `cancel` cannot
 * be prevented). The Dialog tells its owner once. An owner that refuses to close while it is busy (the
 * password change, the e-mail change, the account deletion, the confirmations whose cancel returns while
 * busy) used to leave an invisible dialog that could not be opened again; it now comes back on the next
 * animation frame - but NEVER from inside an inert part of the page: under the lock screen (#app-root is
 * inert) a dialog stays closed, or a form would be lifted into the top layer above the lock.
 *
 * The browser's layer of modal dialogs is emulated (src/test/dialog-watch.ts); the animation frames are
 * held in a queue and run by the test, so "after one frame" is exact. The browser's own close is the native
 * `close()` (jsdom then sends `close`, as a browser does).
 */
import { afterEach, beforeEach, describe, expect, it, vi, type MockInstance } from 'vitest';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { useState } from 'react';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { emulateModalLayer } from '@/test/dialog-watch';
import { Dialog } from './Dialog';

/** Animation frames waiting to run (the test runs them). */
let frames: FrameRequestCallback[] = [];
let restoreLayer: () => void;
let showModal: MockInstance<(this: HTMLDialogElement) => void>;
const originalRaf = window.requestAnimationFrame;

/** Runs the animation frames that are waiting now (a frame asked for inside one runs at the next call). */
function runFrames(): void {
  const now = frames;
  frames = [];
  act(() => {
    for (const cb of now) cb(0);
  });
}

/** The browser closes the native dialog by itself (and sends `close`). */
async function browserCloses(dlg: HTMLDialogElement): Promise<void> {
  act(() => {
    HTMLDialogElement.prototype.close.call(dlg);
  });
  // jsdom sends `close` as a task of its own, as a browser does.
  await act(async () => {
    await new Promise((r) => setTimeout(r, 0));
  });
}

function theDialog(): HTMLDialogElement {
  const dlg = document.querySelector('dialog');
  if (!dlg) throw new Error('no dialog');
  return dlg;
}

beforeEach(() => {
  frames = [];
  window.requestAnimationFrame = ((cb: FrameRequestCallback) => {
    frames.push(cb);
    return frames.length;
  }) as typeof window.requestAnimationFrame;
  restoreLayer = emulateModalLayer();
  showModal = vi.spyOn(HTMLDialogElement.prototype, 'showModal');
});

afterEach(() => {
  showModal.mockRestore();
  restoreLayer();
  window.requestAnimationFrame = originalRaf;
});

/** A dialog whose owner refuses to close while `busy`, and closes otherwise. */
function Owner({ busy, onCloseAsked }: { busy: boolean; onCloseAsked?: () => void }) {
  const [open, setOpen] = useState(true);
  return (
    <div data-testid="root">
      <Dialog
        open={open}
        onClose={() => {
          onCloseAsked?.();
          if (busy) return;
          setOpen(false);
        }}
        title="Change e-mail"
      >
        <input aria-label="New e-mail" defaultValue="someone@example.test" />
      </Dialog>
    </div>
  );
}

describe('Dialog: the browser closed it by itself (hygiene 2, W9)', () => {
  it('(1) an owner that refuses to close while busy: after one frame the dialog is shown again (showModal once more)', async () => {
    const asked = vi.fn();
    render(<Owner busy onCloseAsked={asked} />);
    const dlg = theDialog();
    expect(dlg.open).toBe(true);
    expect(showModal).toHaveBeenCalledTimes(1);

    await browserCloses(dlg);
    expect(asked).toHaveBeenCalledTimes(1);
    expect(dlg.open).toBe(false);
    runFrames();
    expect(showModal).toHaveBeenCalledTimes(2);
    expect(dlg.open).toBe(true);
    expect(screen.getByRole('textbox', { name: 'New e-mail' })).toHaveValue('someone@example.test');
    // Nothing more waits: no second showing.
    runFrames();
    expect(showModal).toHaveBeenCalledTimes(2);
    expect(asked).toHaveBeenCalledTimes(1);
  });

  it('(2) an owner that closes: no showing again', async () => {
    const asked = vi.fn();
    render(<Owner busy={false} onCloseAsked={asked} />);
    const dlg = theDialog();
    await browserCloses(dlg);
    expect(asked).toHaveBeenCalledTimes(1);
    runFrames();
    runFrames();
    expect(showModal).toHaveBeenCalledTimes(1);
    expect(dlg.open).toBe(false);
    expect(screen.queryByRole('textbox', { name: 'New e-mail' })).toBeNull();
  });

  it('(3) inside an inert part of the page (under the lock screen): never shown again, also after several frames and after the page stops being inert', async () => {
    render(<Owner busy />);
    const dlg = theDialog();
    // The lock comes up while the closed dialog's frame waits (an app hidden runs no frame): #app-root is inert.
    await browserCloses(dlg);
    screen.getByTestId('root').setAttribute('inert', '');
    runFrames();
    runFrames();
    runFrames();
    expect(showModal).toHaveBeenCalledTimes(1);
    expect(dlg.open).toBe(false);
    // The unlock: nothing was waiting any more, so nothing jumps up by itself.
    screen.getByTestId('root').removeAttribute('inert');
    runFrames();
    expect(showModal).toHaveBeenCalledTimes(1);
    expect(dlg.open).toBe(false);
  });

  it('(3\') a dialog that was already inside the inert page when the browser closed it stays closed too', async () => {
    render(<Owner busy />);
    const dlg = theDialog();
    screen.getByTestId('root').setAttribute('inert', '');
    await browserCloses(dlg);
    runFrames();
    runFrames();
    expect(showModal).toHaveBeenCalledTimes(1);
    expect(dlg.open).toBe(false);
  });

  it('(4) a ConfirmDialog whose cancel refuses while it is loading comes back; once the action ended its cancel closes it', async () => {
    function Confirm() {
      const [open, setOpen] = useState(true);
      const [loading, setLoading] = useState(true);
      return (
        <>
          <button type="button" onClick={() => setLoading(false)}>
            finish
          </button>
          <ConfirmDialog
            open={open}
            title="Turn on remote access?"
            message="Remote access"
            loading={loading}
            onConfirm={() => undefined}
            onCancel={() => {
              if (loading) return;
              setOpen(false);
            }}
          />
        </>
      );
    }
    render(<Confirm />);
    const dlg = theDialog();
    await browserCloses(dlg);
    runFrames();
    expect(dlg.open).toBe(true);
    expect(showModal).toHaveBeenCalledTimes(2);
    expect(screen.getByRole('dialog', { name: 'Turn on remote access?' })).toBeInTheDocument();

    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'finish', hidden: true }));
    });
    fireEvent(dlg, new Event('cancel', { cancelable: true }));
    await waitFor(() => expect(dlg.open).toBe(false));
    runFrames();
    expect(showModal).toHaveBeenCalledTimes(2);
  });

  it('(5) the lock screen\'s branch (not dismissable) is as before: shown again once, its owner not asked', async () => {
    const asked = vi.fn();
    render(
      <Dialog open onClose={asked} title="Locked" closeOnEscape={false} className="dialog--lock">
        <input aria-label="Password" />
      </Dialog>,
    );
    const dlg = theDialog();
    await browserCloses(dlg);
    expect(asked).not.toHaveBeenCalled();
    runFrames();
    expect(dlg.open).toBe(true);
    runFrames();
    expect(showModal).toHaveBeenCalledTimes(2);
  });

  it('(5\') an owner that shows the dialog again itself, at once (the calendar\'s window): not shown a second time', async () => {
    function SelfShowing() {
      return (
        <Dialog
          open
          onClose={() => {
            const dlg = document.querySelector('dialog');
            if (dlg && !dlg.open) dlg.showModal();
          }}
          title="Window of a day"
        >
          <input aria-label="Name" />
        </Dialog>
      );
    }
    render(<SelfShowing />);
    const dlg = theDialog();
    await browserCloses(dlg);
    expect(dlg.open).toBe(true);
    expect(showModal).toHaveBeenCalledTimes(2);
    runFrames();
    expect(showModal).toHaveBeenCalledTimes(2);
  });
});

/** The texts of the footer's buttons, in DOM order (= a screen reader's swipe and Tab). */
function footerTexts(): string[] {
  return [...document.querySelectorAll('.dialog__footer button')].map((b) => b.textContent ?? '');
}

/** A dialog with a footer written as every owner writes it: Cancel first, the action last. */
function FooterDialog({ extra = false, middle = false }: { extra?: boolean; middle?: boolean }) {
  return (
    <Dialog
      open
      onClose={() => undefined}
      title="Habit"
      footer={
        <>
          {extra && <button type="button">Delete</button>}
          <button type="button">Cancel</button>
          {middle && <button type="button">Review</button>}
          <button type="button">Save</button>
        </>
      }
    >
      <p>Body text</p>
    </Dialog>
  );
}

describe("Dialog: the buttons' row of a sheet on the phone (owner's decision 4 of 2026-12-04, W6)", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('Phone: the footer\'s buttons are in the DOM in the order the sheet shows them (top first)', () => {
    vi.stubGlobal('__MOBILE__', true);
    const { unmount } = render(<FooterDialog />);
    expect(footerTexts()).toEqual(['Save', 'Cancel']);
    unmount();

    // A `false` child is dropped; the two shown buttons come reversed.
    const second = render(<FooterDialog extra={false} middle />);
    expect(footerTexts()).toEqual(['Save', 'Review', 'Cancel']);
    second.unmount();

    // A single button (not even a Fragment) stays as it is.
    render(
      <Dialog open onClose={() => undefined} title="Keyboard shortcuts" footer={<button type="button">Close</button>}>
        <p>List</p>
      </Dialog>,
    );
    expect(footerTexts()).toEqual(['Close']);
  });

  it("Desktop: the footer's DOM order is the owner's", () => {
    render(<FooterDialog middle />);
    expect(footerTexts()).toEqual(['Cancel', 'Review', 'Save']);
  });

  it.each([
    ['phone', true],
    ['desktop', false],
  ])('%s: a ConfirmDialog without a field opens with the focus on Cancel', (_frame, phone) => {
    if (phone) vi.stubGlobal('__MOBILE__', true);
    render(<ConfirmDialog open title="Delete the entry?" message="It cannot be undone." danger confirmLabel="Delete" onConfirm={() => undefined} onCancel={() => undefined} />);
    expect(footerTexts()).toEqual(phone ? ['Delete', 'Cancel'] : ['Cancel', 'Delete']);
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Cancel' }));
  });

  it.each([
    ['phone', true],
    ['desktop', false],
  ])('%s: a link in the body wins the first focus over every footer button', (_frame, phone) => {
    if (phone) vi.stubGlobal('__MOBILE__', true);
    render(
      <ConfirmDialog
        open
        title="Delete the entry?"
        message={
          <p>
            It cannot be undone. <a href="#help">Read more</a>
          </p>
        }
        danger
        confirmLabel="Delete"
        onConfirm={() => undefined}
        onCancel={() => undefined}
      />,
    );
    expect(document.activeElement).toBe(screen.getByRole('link', { name: 'Read more' }));
  });

  it('Phone: a button added while open is inserted at its visible place, and the focused button keeps the focus', () => {
    vi.stubGlobal('__MOBILE__', true);
    const { rerender } = render(<FooterDialog />);
    const save = screen.getByRole('button', { name: 'Save' });
    const cancel = screen.getByRole('button', { name: 'Cancel' });
    act(() => cancel.focus());
    rerender(<FooterDialog extra />);
    expect(footerTexts()).toEqual(['Save', 'Cancel', 'Delete']);
    // The same nodes (not remounted), and the focus stayed where it was.
    expect(screen.getByRole('button', { name: 'Save' })).toBe(save);
    expect(screen.getByRole('button', { name: 'Cancel' })).toBe(cancel);
    expect(document.activeElement).toBe(cancel);
    rerender(<FooterDialog />);
    expect(footerTexts()).toEqual(['Save', 'Cancel']);
    expect(document.activeElement).toBe(cancel);

    // A button that appears in the MIDDLE (the log-out question's Review, the lock's device button): the
    // buttons on both sides are the same nodes, so a screen reader stays on "Cancel", not on a node whose
    // label has just changed.
    rerender(<FooterDialog middle />);
    expect(footerTexts()).toEqual(['Save', 'Review', 'Cancel']);
    expect(screen.getByRole('button', { name: 'Save' })).toBe(save);
    expect(screen.getByRole('button', { name: 'Cancel' })).toBe(cancel);
    expect(document.activeElement).toBe(cancel);
  });
});
