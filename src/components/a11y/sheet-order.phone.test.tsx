/**
 * The buttons' rows that the owners of four dialogs write themselves (`.form__actions` inside a dialog):
 * on the phone they are rendered in the order the sheet shows them, top first (sheetOrder, Dialog.tsx;
 * owner's decision 4 of 2026-12-04, W6), so a screen reader's swipe and Tab go from top to bottom; on the
 * desktop and in the browser each keeps the owner's order. The CSS shows the row in DOM order on the phone
 * (src/styles/mobile.css, checked in mobile.css.test.tsx): the picture stays what it was.
 *
 * ChangePasswordDialog, SetEmailDialog (ProfileEditor.tsx), the account deletion's dialog
 * (DeleteAccountSection.tsx) and the lock screen (LockScreen.tsx, also with its device and biometric buttons).
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { screen, waitFor, within } from '@testing-library/react';
import { T } from '@/constants/texts';
import { setPhoneSecurity, type PhoneSecurity } from '@/context/LockContext';
import { tr } from '@/i18n/runtime';
import { __resetOfflinePlatformForTests, setOfflinePlatform } from '@/offline/seams';
import { __resetSyncStatusForTests, patchSyncStatus } from '@/offline/status';
import LockScreen from '@/pages/LockScreen';
import { ChangePasswordDialog } from '@/pages/settings/ChangePasswordDialog';
import { DeleteAccountSection } from '@/pages/settings/DeleteAccountSection';
import { SetEmailDialog } from '@/pages/settings/ProfileEditor';
import { ST } from '@/pages/settings/texts';
import { renderWithProviders, sampleUser } from '@/test/render';

vi.mock('@/api', async (importOriginal) => {
  const { createApiMock } = await import('@/test/api-mock');
  return createApiMock(await importOriginal());
});

/** The texts of the buttons of the dialog's `.form__actions` row, in DOM order. */
function rowTexts(dialog: HTMLElement): string[] {
  const rows = dialog.querySelectorAll('.form__actions');
  expect(rows).toHaveLength(1);
  return [...rows[0].querySelectorAll('button')].map((b) => b.textContent?.trim() ?? '');
}

/** The one submit button of the row: Enter in a field submits the same button in both orders. */
function submitTexts(dialog: HTMLElement): string[] {
  return [...dialog.querySelectorAll<HTMLButtonElement>('.form__actions button[type="submit"]')].map((b) => b.textContent?.trim() ?? '');
}

const FRAMES = [
  ['phone', true],
  ['desktop', false],
] as const;

describe.each(FRAMES)("the dialogs' own buttons' rows - %s", (frame, phone) => {
  beforeEach(() => {
    if (phone) vi.stubGlobal('__MOBILE__', true);
    __resetSyncStatusForTests();
    __resetOfflinePlatformForTests();
  });
  afterEach(() => {
    setPhoneSecurity(null);
    __resetSyncStatusForTests();
    __resetOfflinePlatformForTests();
    vi.unstubAllGlobals();
  });

  const ordered = (owner: string[]) => (phone ? [...owner].reverse() : owner);

  it('ChangePasswordDialog: [the action, Cancel] on the phone, the owner\'s [Cancel, the action] elsewhere; the focus on the first field', () => {
    renderWithProviders(<ChangePasswordDialog open onClose={vi.fn()} />, { auth: 'authenticated' });
    const dialog = screen.getByRole('dialog');
    expect(rowTexts(dialog)).toEqual(ordered([T.cancel, T.confirm]));
    expect(submitTexts(dialog)).toEqual([T.confirm]);
    expect(document.activeElement?.tagName).toBe('INPUT');
  });

  it('SetEmailDialog: [the action, Cancel] on the phone, the owner\'s order elsewhere', () => {
    renderWithProviders(<SetEmailDialog open onClose={vi.fn()} onSaved={vi.fn()} />, { auth: 'authenticated' });
    const dialog = screen.getByRole('dialog');
    expect(rowTexts(dialog)).toEqual(ordered([T.cancel, T.confirm]));
    expect(submitTexts(dialog)).toEqual([T.confirm]);
    expect(document.activeElement?.tagName).toBe('INPUT');
  });

  it("the account deletion's dialog: [Delete account, Cancel] on the phone, the owner's order elsewhere", async () => {
    const { user } = renderWithProviders(<DeleteAccountSection />, { auth: 'authenticated' });
    await user.click(screen.getByRole('button', { name: ST.deleteAccountButton }));
    const dialog = await screen.findByRole('dialog', { name: ST.deleteAccountDialogTitle(sampleUser.username) });
    expect(rowTexts(dialog)).toEqual(ordered([T.cancel, ST.deleteAccountConfirm]));
    expect(submitTexts(dialog)).toEqual([ST.deleteAccountConfirm]);
    expect(document.activeElement?.tagName).toBe('INPUT');
  });

  it('the lock screen: [Log out, Unlock] on the phone (as the sheet shows it), the owner\'s order elsewhere; the focus on the password', () => {
    renderWithProviders(<LockScreen />, { auth: 'authenticated', lock: { locked: true } });
    const dialog = screen.getByRole('dialog');
    expect(rowTexts(dialog)).toEqual(ordered([T.unlock, T.logout]));
    expect(submitTexts(dialog)).toEqual([T.unlock]);
    expect(document.activeElement?.tagName).toBe('INPUT');
  });

  it('the lock screen with the device button (no connection) and, on the phone, the fingerprint button: every button at its place', async () => {
    setOfflinePlatform({ userCheck: { available: vi.fn(async () => true), verify: vi.fn(async () => 'cancelled' as const) } });
    patchSyncStatus({ enabled: true, userId: sampleUser.id, phase: 'offline', showOffline: true });
    if (phone) {
      const security: PhoneSecurity = {
        get: () => ({ lockOnLeave: true, privacyScreen: true, biometricUnlock: true }),
        setLockOnLeave: vi.fn(async () => undefined),
        setPrivacyScreen: vi.fn(async () => undefined),
        subscribe: () => () => undefined,
        biometric: { isAvailable: vi.fn(async () => true), enable: vi.fn(async () => true), disable: vi.fn(async () => undefined), unlock: vi.fn(async () => 'cancelled' as const) },
      };
      setPhoneSecurity(security);
    }
    renderWithProviders(<LockScreen />, { auth: 'authenticated', lock: { locked: true, unlockOffline: vi.fn() } });
    const dialog = screen.getByRole('dialog');
    const device = await within(dialog).findByRole('button', { name: tr('shell.sync.lock.deviceUnlock') });
    const owner = phone
      ? [T.unlock, tr('shell.sync.lock.deviceUnlock'), tr('mobile.lock.biometric'), T.logout]
      : [T.unlock, tr('shell.sync.lock.deviceUnlock'), T.logout];
    await waitFor(() => expect(rowTexts(dialog)).toEqual(ordered(owner)));
    expect(device.isConnected).toBe(true);
    expect(submitTexts(dialog)).toEqual([T.unlock]);
    // The first focus stays on the password field, whatever the row holds.
    expect(document.activeElement?.tagName).toBe('INPUT');
    expect(frame).toBe(phone ? 'phone' : 'desktop');
  });
});
