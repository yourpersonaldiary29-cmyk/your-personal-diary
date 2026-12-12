/**
 * Ctrl+S / Cmd+S inside a form dialog: does what the dialog's main button does.
 *
 * Used by the calendar event's form (the form view of the day's window, CalendarDayDialog.tsx) and by the
 * habit's form (HabitFormDialog.tsx). The entry form has its own listener (EntryForm.tsx); the key test is
 * its shared rule `isSaveShortcut`, so Ctrl+S means the same in all three forms.
 *
 * One `keydown` listener on `window` while the dialog is active - not on the <dialog> element: after a mouse
 * click on a part of the form that takes no focus (a hint, the space between two fields) the focus of a
 * modal <dialog> goes to <body> (or to the <dialog> element itself), and a listener on the element would
 * miss the key; the browser's "Save page as" would then open from inside the form. So the listener acts for
 * a key whose target is inside this open dialog, or is <body> / <html> while this is the only open dialog -
 * never for a key pressed inside another dialog (the lock screen, a dialog over this one), and never while
 * this dialog sits in an inert part of the page (under the lock screen #app-root is inert).
 *
 * It only prevents the key's default (no stopPropagation): the other window listeners that know Ctrl+S skip
 * a prevented key (useKeyboardShortcuts.ts, EntryForm.tsx), and the auto-lock still counts the key as
 * activity (useAutoLock.ts, LockContext.tsx). `save` is the main button's own function, with its own
 * validation, messages and `busy` guard; it is kept in a ref so the listener always calls the latest one.
 */
import { useEffect, useRef } from 'react';
import { isSaveShortcut } from '@/pages/entries/EntryForm';

/** Ctrl/⌘+S while the dialog `dialogId` is open and active: does what its main button does (`save`). */
export function useDialogSaveShortcut(dialogId: string, active: boolean, save: () => void): void {
  const saveRef = useRef(save);
  saveRef.current = save;

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || !isSaveShortcut(e)) return;
      // While an input method composes text, the key belongs to it.
      if (e.isComposing || e.keyCode === 229) return;
      const dlg = document.getElementById(dialogId);
      if (!dlg || !dlg.hasAttribute('open')) return;
      // Under the lock screen the dialog is in the inert #app-root: not this form's key.
      if (dlg.closest('[inert]')) return;
      const t = e.target;
      const inside = t instanceof Node && dlg.contains(t);
      const stray =
        (t === document.body || t === document.documentElement) && document.querySelectorAll('dialog[open]').length === 1;
      if (!inside && !stray) return;
      e.preventDefault();
      // A held key saves once.
      if (e.repeat) return;
      saveRef.current();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dialogId, active]);
}
