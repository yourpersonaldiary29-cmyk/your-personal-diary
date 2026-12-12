/**
 * useDialogSaveShortcut (src/hooks/useDialogSaveShortcut.ts): Ctrl+S / Cmd+S inside a form dialog does what
 * its main button does (owner's decision 2 of 2026-12-04: the calendar event's form and the habit's form).
 * A tiny host renders `<dialog id="d" open>` with a field and a button and calls the hook with a mock.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { useDialogSaveShortcut } from './useDialogSaveShortcut';

function Host({ save, active = true, open = true }: { save: () => void; active?: boolean; open?: boolean }) {
  useDialogSaveShortcut('d', active, save);
  return (
    <dialog id="d" open={open}>
      <input aria-label="Name" />
      <button type="button">Cancel</button>
    </dialog>
  );
}

const CTRL_S = { key: 's', code: 'KeyS', ctrlKey: true } as const;

afterEach(() => {
  document.querySelectorAll('[data-extra]').forEach((el) => el.remove());
});

describe('useDialogSaveShortcut', () => {
  it('Ctrl+S on a field inside the open dialog calls save once and is prevented', () => {
    const save = vi.fn();
    render(<Host save={save} />);
    expect(fireEvent.keyDown(screen.getByLabelText('Name'), CTRL_S)).toBe(false);
    expect(save).toHaveBeenCalledTimes(1);
  });

  it('Cmd+S (metaKey) too; on the <dialog> element itself too; upper-case S (Caps Lock) too', () => {
    const save = vi.fn();
    render(<Host save={save} />);
    expect(fireEvent.keyDown(screen.getByRole('button', { name: 'Cancel' }), { key: 's', code: 'KeyS', metaKey: true })).toBe(false);
    expect(fireEvent.keyDown(document.getElementById('d')!, CTRL_S)).toBe(false);
    expect(fireEvent.keyDown(screen.getByLabelText('Name'), { key: 'S', code: 'KeyS', ctrlKey: true })).toBe(false);
    expect(save).toHaveBeenCalledTimes(3);
  });

  it('on <body> while this dialog is the only open one: saves; while a second <dialog open> exists: nothing, not prevented', () => {
    const save = vi.fn();
    render(<Host save={save} />);
    expect(fireEvent.keyDown(document.body, CTRL_S)).toBe(false);
    expect(fireEvent.keyDown(document.documentElement, CTRL_S)).toBe(false);
    expect(save).toHaveBeenCalledTimes(2);

    const other = document.createElement('dialog');
    other.setAttribute('open', '');
    other.setAttribute('data-extra', '');
    document.body.appendChild(other);
    expect(fireEvent.keyDown(document.body, CTRL_S)).toBe(true);
    expect(save).toHaveBeenCalledTimes(2);
  });

  it('inside another open dialog (the lock screen, a dialog over this one): nothing, not prevented', () => {
    const save = vi.fn();
    render(<Host save={save} />);
    const other = document.createElement('dialog');
    other.setAttribute('open', '');
    other.setAttribute('data-extra', '');
    const field = document.createElement('input');
    other.appendChild(field);
    document.body.appendChild(other);
    expect(fireEvent.keyDown(field, CTRL_S)).toBe(true);
    expect(fireEvent.keyDown(other, CTRL_S)).toBe(true);
    expect(save).not.toHaveBeenCalled();
  });

  it('on an element of the page outside every dialog, while this is the only open dialog: nothing, not prevented (only <body> / <html> count)', () => {
    const save = vi.fn();
    render(<Host save={save} />);
    const pageButton = document.createElement('button');
    pageButton.setAttribute('data-extra', '');
    document.body.appendChild(pageButton);
    expect(document.querySelectorAll('dialog[open]')).toHaveLength(1);
    expect(fireEvent.keyDown(pageButton, CTRL_S)).toBe(true);
    expect(save).not.toHaveBeenCalled();
  });

  it('not the shortcut: Ctrl+Shift+S, Ctrl+Alt+S (AltGr), Alt+S, plain s, Ctrl+D - nothing, not prevented', () => {
    const save = vi.fn();
    render(<Host save={save} />);
    const field = screen.getByLabelText('Name');
    expect(fireEvent.keyDown(field, { ...CTRL_S, shiftKey: true })).toBe(true);
    expect(fireEvent.keyDown(field, { ...CTRL_S, altKey: true })).toBe(true);
    expect(fireEvent.keyDown(field, { key: 's', code: 'KeyS', altKey: true })).toBe(true);
    expect(fireEvent.keyDown(field, { key: 's', code: 'KeyS' })).toBe(true);
    expect(fireEvent.keyDown(field, { key: 'd', code: 'KeyD', ctrlKey: true })).toBe(true);
    expect(save).not.toHaveBeenCalled();
  });

  it('while an input method composes (isComposing, or keyCode 229): nothing, not prevented', () => {
    const save = vi.fn();
    render(<Host save={save} />);
    const field = screen.getByLabelText('Name');
    expect(fireEvent.keyDown(field, { ...CTRL_S, isComposing: true })).toBe(true);
    expect(fireEvent.keyDown(field, { ...CTRL_S, keyCode: 229 })).toBe(true);
    expect(save).not.toHaveBeenCalled();
  });

  it('under an inert ancestor (the lock screen makes #app-root inert): nothing, not prevented', () => {
    const save = vi.fn();
    render(
      <div inert>
        <Host save={save} />
      </div>,
    );
    expect(fireEvent.keyDown(screen.getByLabelText('Name', { selector: 'input' }), CTRL_S)).toBe(true);
    expect(save).not.toHaveBeenCalled();
  });

  it('a held key (repeat): prevented, save not called', () => {
    const save = vi.fn();
    render(<Host save={save} />);
    expect(fireEvent.keyDown(screen.getByLabelText('Name'), { ...CTRL_S, repeat: true })).toBe(false);
    expect(save).not.toHaveBeenCalled();
  });

  it('already prevented by an earlier listener: nothing', () => {
    const save = vi.fn();
    render(<Host save={save} />);
    const field = screen.getByLabelText('Name');
    const preventFirst = (e: Event) => e.preventDefault();
    field.addEventListener('keydown', preventFirst);
    try {
      fireEvent.keyDown(field, CTRL_S);
      expect(save).not.toHaveBeenCalled();
    } finally {
      field.removeEventListener('keydown', preventFirst);
    }
  });

  it('active = false, or the dialog without `open`: nothing, not prevented; after a re-render with a new `save`, the new one is called', () => {
    const first = vi.fn();
    const { rerender } = render(<Host save={first} active={false} />);
    expect(fireEvent.keyDown(screen.getByLabelText('Name'), CTRL_S)).toBe(true);

    rerender(<Host save={first} open={false} />);
    expect(fireEvent.keyDown(screen.getByLabelText('Name', { selector: 'input' }), CTRL_S)).toBe(true);
    expect(first).not.toHaveBeenCalled();

    const second = vi.fn();
    rerender(<Host save={second} />);
    expect(fireEvent.keyDown(screen.getByLabelText('Name'), CTRL_S)).toBe(false);
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledTimes(1);
  });
});
