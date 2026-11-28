/**
 * Test helper: watches how many dialogs of the shared Dialog (src/components/a11y/Dialog.tsx, the native
 * <dialog>) are open, at every moment and not only before and after a step.
 *
 * "Open" is what the Dialog puts in the DOM for an open dialog: the `open` attribute of the native element
 * (set by `showModal()`, removed by `close()`) or its content (rendered only while the `open` prop is true).
 * Either one counts, so a dialog half-way between the two (its content gone, the native element still open,
 * or the reverse) is counted too.
 *
 * The open dialogs are recorded after every batch of DOM changes (a MutationObserver on the whole
 * document, delivered as a microtask) and also at every move of the focus (focusin / focusout, captured,
 * which fire synchronously - for example inside a Dialog's effect that moves the focus into it). A state
 * that exists only inside one React commit, with no focus move, can still be missed: the watch sees what
 * stays in the DOM until a microtask runs, and what the focus passes through. `max` is the largest number
 * of dialogs seen open at once, `history` the sequence of distinct states (the titles of the open
 * dialogs, in document order).
 */

export interface DialogWatch {
  /** The largest number of dialogs open at the same moment since the watch started. */
  readonly max: number;
  /** Every distinct state seen, in order: the titles of the open dialogs (starting with the state at the start). */
  readonly history: string[][];
  /** The titles of the dialogs open now. */
  openNow(): string[];
  /** Records the current state (also done on every DOM change and focus move), then stops watching. */
  stop(): void;
}

function titleOf(dialog: HTMLDialogElement): string {
  const id = dialog.getAttribute('aria-labelledby');
  const title = id ? document.getElementById(id) : null;
  return title?.textContent?.trim() || '(untitled dialog)';
}

/** The titles of the dialogs that are open now (see the module comment). */
export function openDialogTitles(): string[] {
  return Array.from(document.querySelectorAll('dialog'))
    .filter((d) => d.hasAttribute('open') || d.querySelector(':scope > .dialog__content') !== null)
    .map(titleOf);
}

/** Starts watching the open dialogs of the document. */
export function watchOpenDialogs(): DialogWatch {
  let max = 0;
  const history: string[][] = [];
  const record = () => {
    const now = openDialogTitles();
    max = Math.max(max, now.length);
    const last = history[history.length - 1];
    if (!last || last.join('\n') !== now.join('\n')) history.push(now);
  };
  record();
  const observer = new MutationObserver(record);
  observer.observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ['open'] });
  document.addEventListener('focusin', record, true);
  document.addEventListener('focusout', record, true);
  return {
    get max() {
      return max;
    },
    get history() {
      return history;
    },
    openNow: openDialogTitles,
    stop() {
      // Changes not yet delivered to the observer are recorded first.
      if (observer.takeRecords().length) record();
      observer.disconnect();
      document.removeEventListener('focusin', record, true);
      document.removeEventListener('focusout', record, true);
      record();
    },
  };
}

/**
 * Test helper: the browser's layer of modal dialogs, which jsdom has not. A native dialog opened with
 * `showModal()` is the top one until it closes (or leaves the document), and everything outside the top
 * modal dialog is inert - `focus()` on such an element does nothing. Wraps `showModal`, `close` and
 * `focus` until the returned function is called. Only `focus()` is refused: a click of a test still
 * reaches anything (as everywhere in jsdom).
 */
export function emulateModalLayer(): () => void {
  const dialogProto = HTMLDialogElement.prototype;
  const elementProto = HTMLElement.prototype;
  const { showModal, close } = dialogProto;
  const { focus } = elementProto;
  const stack: HTMLDialogElement[] = [];
  const drop = (dialog: HTMLDialogElement) => {
    const i = stack.indexOf(dialog);
    if (i >= 0) stack.splice(i, 1);
  };
  dialogProto.showModal = function (this: HTMLDialogElement) {
    drop(this);
    stack.push(this);
    return showModal.call(this);
  };
  dialogProto.close = function (this: HTMLDialogElement, returnValue?: string) {
    drop(this);
    return close.call(this, returnValue);
  };
  elementProto.focus = function (this: HTMLElement, options?: FocusOptions) {
    const top = [...stack].reverse().find((d) => d.isConnected && d.hasAttribute('open'));
    if (top && !top.contains(this)) return;
    return focus.call(this, options);
  };
  return () => {
    dialogProto.showModal = showModal;
    dialogProto.close = close;
    elementProto.focus = focus;
  };
}
