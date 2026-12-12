/**
 * Phone (Android app) branch of the habit form: ticking "Daily reminder" asks for the notification
 * permission while the phone was never asked; after a refusal the form explains how to allow
 * notifications in the phone settings. Outside the phone app nothing is asked. (The form itself is
 * covered by src/pages/HabitsPage.test.tsx.)
 * Ctrl+S / Cmd+S anywhere in the dialog does what the Save button does (owner's decision 2 of 2026-12-04;
 * useDialogSaveShortcut), on the desktop and in the phone build.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, screen, waitFor, within } from '@testing-library/react';
import type { Habit, HabitInput } from '@shared/types';
import * as api from '@/api';
import { T } from '@/constants/texts';
import { setPhoneReminders } from '@/hooks/useReminders';
import { tr } from '@/i18n/runtime';
import { fakePhoneReminders } from '@/test/fake-phone-reminders';
import { renderWithProviders } from '@/test/render';
import { HABIT_FORM_ERRORS, HABIT_FORM_LABELS, HabitFormDialog } from './HabitFormDialog';

vi.mock('@/api', async (importOriginal) => {
  const { createApiMock } = await import('@/test/api-mock');
  return createApiMock(await importOriginal());
});

const remindedHabit: Habit = {
  id: 1,
  name: 'Water',
  description: '',
  target: 8,
  unit: 'glasses',
  frequency: 'daily',
  reminderTime: '09:00',
  reminderEnabled: true,
  isArchived: false,
  sortOrder: 0,
  createdAt: '2026-09-01T08:00:00.000Z',
};

function renderForm(habit: Habit | null = null) {
  const result = renderWithProviders(<HabitFormDialog open habit={habit} onClose={vi.fn()} onSaved={vi.fn()} />, { auth: 'authenticated' });
  const dialog = screen.getByRole('dialog');
  const reminder = () => within(dialog).getByRole('checkbox', { name: new RegExp(HABIT_FORM_LABELS.reminder) });
  const politeRegion = () => dialog.querySelector('[data-testid="live-region-polite"]');
  return { ...result, dialog, reminder, politeRegion };
}

const settle = () => new Promise((r) => setTimeout(r, 20));

describe('phone: habit form "Daily reminder"', () => {
  beforeEach(() => vi.stubGlobal('__MOBILE__', true));
  afterEach(() => {
    setPhoneReminders(null);
    vi.unstubAllGlobals();
  });

  it('asks nothing while reminders are off in the account - the switch in Settings asks when it is turned on', async () => {
    const phone = fakePhoneReminders('prompt');
    setPhoneReminders(phone);
    const { user } = renderWithProviders(<HabitFormDialog open habit={null} remindersEnabled={false} onClose={vi.fn()} onSaved={vi.fn()} />, { auth: 'authenticated' });
    const dialog = screen.getByRole('dialog');
    await user.click(within(dialog).getByRole('checkbox', { name: new RegExp(HABIT_FORM_LABELS.reminder) }));
    await settle();
    expect(phone.permission).not.toHaveBeenCalled();
    expect(phone.requestPermission).not.toHaveBeenCalled();
    // The form itself works as always: the time field is there.
    expect(within(dialog).getByLabelText(new RegExp(HABIT_FORM_LABELS.reminderTime))).toBeInTheDocument();
  });

  it('asks once when the box is ticked while the phone was never asked', async () => {
    const phone = fakePhoneReminders('prompt');
    setPhoneReminders(phone);
    const { user, reminder, dialog } = renderForm();
    await user.click(reminder());
    await waitFor(() => expect(phone.requestPermission).toHaveBeenCalledTimes(1));
    // The form goes on at once: the time field is there, no notice after an Allow.
    expect(within(dialog).getByLabelText(new RegExp(HABIT_FORM_LABELS.reminderTime))).toBeInTheDocument();
    await settle();
    expect(within(dialog).queryByText(tr('mobile.reminders.denied'), { ignore: '.visually-hidden' })).not.toBeInTheDocument();

    // Unticking asks nothing (the phone is put back to "never asked", so an ask would show here).
    phone.state = 'prompt';
    await user.click(reminder());
    await settle();
    expect(phone.permission).toHaveBeenCalledTimes(1);
    expect(phone.requestPermission).toHaveBeenCalledTimes(1);
  });

  it('after a refusal explains the phone settings politely, and the sentence goes with the box', async () => {
    const phone = fakePhoneReminders('prompt', { answer: 'denied' });
    setPhoneReminders(phone);
    const { user, reminder, dialog, politeRegion } = renderForm();
    await user.click(reminder());
    expect(await within(dialog).findByText(tr('mobile.reminders.denied'), { ignore: '.visually-hidden' })).toBeInTheDocument();
    expect(politeRegion()).toHaveTextContent(tr('mobile.reminders.denied'));

    await user.click(reminder());
    expect(within(dialog).queryByText(tr('mobile.reminders.denied'), { ignore: '.visually-hidden' })).not.toBeInTheDocument();
    expect(politeRegion()).toHaveTextContent('');
  });

  it('asks nothing when the phone already answered; "denied" shows the sentence', async () => {
    const granted = fakePhoneReminders('granted');
    setPhoneReminders(granted);
    const first = renderForm();
    await first.user.click(first.reminder());
    await settle();
    expect(granted.requestPermission).not.toHaveBeenCalled();
    expect(within(first.dialog).queryByText(tr('mobile.reminders.denied'), { ignore: '.visually-hidden' })).not.toBeInTheDocument();
    first.unmount();

    const denied = fakePhoneReminders('denied');
    setPhoneReminders(denied);
    const second = renderForm();
    await second.user.click(second.reminder());
    expect(await within(second.dialog).findByText(tr('mobile.reminders.denied'), { ignore: '.visually-hidden' })).toBeInTheDocument();
    expect(denied.requestPermission).not.toHaveBeenCalled();
  });

  it('editing a habit whose box is already ticked asks nothing by itself', async () => {
    const phone = fakePhoneReminders('prompt');
    setPhoneReminders(phone);
    const { reminder } = renderForm(remindedHabit);
    expect(reminder()).toBeChecked();
    await settle();
    expect(phone.permission).not.toHaveBeenCalled();
    expect(phone.requestPermission).not.toHaveBeenCalled();
  });

  it('the denied sentence names the path of THIS phone: the iPhone its own, Android the one of before (shown and announced)', async () => {
    type Globals = { Capacitor?: unknown };
    try {
      for (const [platform, key, other] of [
        ['ios', 'mobile.reminders.deniedIos', 'mobile.reminders.denied'],
        ['android', 'mobile.reminders.denied', 'mobile.reminders.deniedIos'],
      ] as const) {
        (globalThis as Globals).Capacitor = { isNativePlatform: () => true, getPlatform: () => platform };
        setPhoneReminders(fakePhoneReminders('prompt', { answer: 'denied' }));
        const form = renderForm();
        await form.user.click(form.reminder());
        expect(await within(form.dialog).findByText(tr(key), { ignore: '.visually-hidden' }), platform).toBeInTheDocument();
        expect(form.politeRegion()).toHaveTextContent(tr(key));
        expect(within(form.dialog).queryByText(tr(other), { ignore: '.visually-hidden' }), platform).not.toBeInTheDocument();
        form.unmount();
      }
    } finally {
      delete (globalThis as Globals).Capacitor;
    }
  });

  it('never asks outside the phone app', async () => {
    const phone = fakePhoneReminders('prompt');
    setPhoneReminders(phone);
    vi.stubGlobal('__MOBILE__', false);
    const { user, reminder } = renderForm();
    await user.click(reminder());
    await settle();
    expect(phone.permission).not.toHaveBeenCalled();
    expect(phone.requestPermission).not.toHaveBeenCalled();
  });
});

describe('Ctrl+S / Cmd+S in the habit form', () => {
  const CTRL_S = { key: 's', code: 'KeyS', ctrlKey: true } as const;
  const CMD_S = { key: 's', code: 'KeyS', metaKey: true } as const;
  const typed: HabitInput = { name: 'Walk', description: '', target: 30, unit: 'minutes', frequency: 'daily', reminderTime: null, reminderEnabled: false };

  beforeEach(() => {
    vi.mocked(api.habits.create).mockReset().mockImplementation(async (input) => ({ ...remindedHabit, ...input, id: 3 }));
    vi.mocked(api.habits.update).mockReset().mockImplementation(async (id, input) => ({ ...remindedHabit, ...input, id }));
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  /** The form with a new habit, its three required fields filled. */
  async function renderFilledNewForm() {
    const onSaved = vi.fn();
    const result = renderWithProviders(<HabitFormDialog open habit={null} onClose={vi.fn()} onSaved={onSaved} />, { auth: 'authenticated' });
    const dialog = screen.getByRole('dialog');
    const name = within(dialog).getByLabelText(new RegExp(HABIT_FORM_LABELS.name));
    await result.user.type(name, 'Walk');
    await result.user.type(within(dialog).getByLabelText(new RegExp(HABIT_FORM_LABELS.target)), '30');
    await result.user.type(within(dialog).getByLabelText(new RegExp(HABIT_FORM_LABELS.unit)), 'minutes');
    return { ...result, dialog, name, onSaved };
  }

  it('Ctrl+S in the name field saves the new habit as the Save button does', async () => {
    const { name, onSaved } = await renderFilledNewForm();
    expect(fireEvent.keyDown(name, CTRL_S)).toBe(false);
    await waitFor(() => expect(onSaved).toHaveBeenCalledTimes(1));
    expect(api.habits.create).toHaveBeenCalledTimes(1);
    expect(api.habits.create).toHaveBeenCalledWith(typed);
    expect(onSaved).toHaveBeenCalledWith(expect.objectContaining({ id: 3, name: 'Walk' }), 'create');
  });

  it('a click on Save gives the very same call (the reference of the test above)', async () => {
    const { user, dialog, onSaved } = await renderFilledNewForm();
    await user.click(within(dialog).getByRole('button', { name: T.save }));
    await waitFor(() => expect(onSaved).toHaveBeenCalledTimes(1));
    expect(api.habits.create).toHaveBeenCalledWith(typed);
  });

  it("Cmd+S (metaKey) with the focus on the footer's Cancel button saves an edited habit, with the shown habit as the base", async () => {
    const onSaved = vi.fn();
    renderWithProviders(<HabitFormDialog open habit={remindedHabit} onClose={vi.fn()} onSaved={onSaved} />, { auth: 'authenticated' });
    const dialog = screen.getByRole('dialog');
    const cancel = within(dialog).getByRole('button', { name: T.cancel });
    cancel.focus();
    expect(fireEvent.keyDown(cancel, CMD_S)).toBe(false);
    await waitFor(() => expect(onSaved).toHaveBeenCalledTimes(1));
    expect(api.habits.update).toHaveBeenCalledTimes(1);
    expect(api.habits.update).toHaveBeenCalledWith(
      1,
      { name: 'Water', description: '', target: 8, unit: 'glasses', frequency: 'daily', reminderTime: '09:00', reminderEnabled: true },
      remindedHabit,
    );
    expect(vi.mocked(api.habits.update).mock.calls[0][2]).toBe(remindedHabit);
    expect(onSaved).toHaveBeenCalledWith(expect.objectContaining({ id: 1 }), 'edit');
  });

  it('Ctrl+S on an empty form: no save, the errors, the count in the live region, the focus on the name field', () => {
    renderWithProviders(<HabitFormDialog open habit={null} onClose={vi.fn()} onSaved={vi.fn()} />, { auth: 'authenticated' });
    const dialog = screen.getByRole('dialog');
    const template = within(dialog).getByLabelText(new RegExp(HABIT_FORM_LABELS.template));
    expect(fireEvent.keyDown(template, CTRL_S)).toBe(false);
    const name = within(dialog).getByLabelText(new RegExp(HABIT_FORM_LABELS.name));
    expect(name).toHaveAttribute('aria-invalid', 'true');
    expect(name).toHaveAccessibleDescription(HABIT_FORM_ERRORS.name);
    expect(name).toHaveFocus();
    expect(within(dialog).getByLabelText(new RegExp(HABIT_FORM_LABELS.unit))).toHaveAttribute('aria-invalid', 'true');
    expect(dialog.querySelector('[data-testid="live-region-assertive"]')).toHaveTextContent(T.fixErrors(3));
    expect(api.habits.create).not.toHaveBeenCalled();
  });

  it('while a save runs, a second Ctrl+S starts no second save (both presses prevented)', async () => {
    let finish: (habit: Habit) => void = () => undefined;
    vi.mocked(api.habits.create).mockImplementation(() => new Promise<Habit>((resolve) => (finish = resolve)));
    const { name, onSaved } = await renderFilledNewForm();
    expect(fireEvent.keyDown(name, CTRL_S)).toBe(false);
    expect(fireEvent.keyDown(name, CTRL_S)).toBe(false);
    expect(api.habits.create).toHaveBeenCalledTimes(1);
    finish({ ...remindedHabit, ...typed, id: 3 });
    await waitFor(() => expect(onSaved).toHaveBeenCalledTimes(1));
    expect(api.habits.create).toHaveBeenCalledTimes(1);
  });

  it('phone build: Ctrl+S saves (a hardware keyboard on a phone or a tablet)', async () => {
    vi.stubGlobal('__MOBILE__', true);
    const { name, onSaved, dialog } = await renderFilledNewForm();
    // The sheet's footer in the order the phone shows it, top first (sheetOrder): Save, then Cancel.
    expect([...dialog.querySelectorAll('.dialog__footer button')].map((b) => b.textContent)).toEqual([T.save, T.cancel]);
    expect(fireEvent.keyDown(name, CTRL_S)).toBe(false);
    await waitFor(() => expect(onSaved).toHaveBeenCalledTimes(1));
    expect(api.habits.create).toHaveBeenCalledWith(typed);
  });
});
