/**
 * Per-account data kept on this device (review finding: recent search questions were device-wide
 * plaintext and shown to the next account): keyed by account, cleared on sign-out / deletion, and
 * useLocalStorageState never writes one account's value under another account's key.
 */
import { afterEach, describe, expect, it } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { calEventFiredStorageKey, readCalEventFired, rememberCalEventFired } from '@/hooks/calendar-event-reminders';
import { habitReminderStorageKey, readHabitRemindersShown, rememberHabitReminderShown } from '@/hooks/habit-reminders';
import { useLocalStorageState } from '@/hooks/useLocalStorageState';
import { readUserLocale, storeUserLocale } from '@/i18n/runtime';
import { clearSignedOutAccountData, forgetAccountOnThisDevice, LEGACY_RECENT_QUESTIONS_KEY, recentQuestionsKey } from './deviceData';

afterEach(() => window.localStorage.clear());

describe('device data per account', () => {
  it('sign-out removes the account list and the old shared one, and keeps other accounts and the language', () => {
    window.localStorage.setItem(recentQuestionsKey('u_a'), '["a"]');
    window.localStorage.setItem(recentQuestionsKey('u_b'), '["b"]');
    window.localStorage.setItem(LEGACY_RECENT_QUESTIONS_KEY, '["shared"]');
    storeUserLocale('u_a', 'he');
    clearSignedOutAccountData('u_a');
    expect(window.localStorage.getItem(recentQuestionsKey('u_a'))).toBeNull();
    expect(window.localStorage.getItem(LEGACY_RECENT_QUESTIONS_KEY)).toBeNull();
    expect(window.localStorage.getItem(recentQuestionsKey('u_b'))).toBe('["b"]');
    expect(readUserLocale('u_a')).toBe('he');
    forgetAccountOnThisDevice('u_a');
    expect(readUserLocale('u_a')).toBeNull();
  });

  it('sign-out removes the account\'s shown calendar-event reminders (dates and times of its events), also the copy in memory', () => {
    rememberCalEventFired('u_a', ['i:7:2026-12-03T10:00:1h'], '2026-12-03');
    rememberCalEventFired('u_b', ['i:8:2026-12-03T11:00:1d'], '2026-12-03');
    clearSignedOutAccountData('u_a');
    expect(window.localStorage.getItem(calEventFiredStorageKey('u_a'))).toBeNull();
    expect(readCalEventFired('u_a', '2026-12-03').size).toBe(0);
    expect(readCalEventFired('u_b', '2026-12-03').has('i:8:2026-12-03T11:00:1d')).toBe(true);
  });

  it('sign-out removes the account\'s shown habit reminders (habit ids and dates), also the copy in memory', () => {
    rememberHabitReminderShown('u_a', ['3:2026-12-03'], '2026-12-03');
    rememberHabitReminderShown('u_b', ['8:2026-12-03'], '2026-12-03');
    expect(window.localStorage.getItem(habitReminderStorageKey('u_a'))).not.toBeNull();
    clearSignedOutAccountData('u_a');
    expect(window.localStorage.getItem(habitReminderStorageKey('u_a'))).toBeNull();
    expect(readHabitRemindersShown('u_a', '2026-12-03').size).toBe(0);
    expect(readHabitRemindersShown('u_b', '2026-12-03').has('8:2026-12-03')).toBe(true);
  });

  it('useLocalStorageState reads the new key when it changes and never copies the old value over', () => {
    window.localStorage.setItem(recentQuestionsKey('u_a'), '["question of a"]');
    const { result, rerender } = renderHook(({ id }) => useLocalStorageState<string[]>(recentQuestionsKey(id), []), { initialProps: { id: 'u_a' } });
    expect(result.current[0]).toEqual(['question of a']);
    rerender({ id: 'u_b' });
    expect(result.current[0]).toEqual([]);
    expect(window.localStorage.getItem(recentQuestionsKey('u_b'))).toBeNull();
    act(() => result.current[1](['question of b']));
    expect(window.localStorage.getItem(recentQuestionsKey('u_b'))).toBe('["question of b"]');
    expect(window.localStorage.getItem(recentQuestionsKey('u_a'))).toBe('["question of a"]');
  });
});
