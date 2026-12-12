/**
 * Per-account data this device keeps in localStorage outside the encrypted diary: the recent
 * search questions (diary-derived text), the calendar-event reminders and the habit reminders already
 * shown on the computer or in the browser, and the account's remembered UI language. Keyed by the
 * account id, so the next account signed in on the same computer never sees another account's
 * questions; removed when the account signs out and when it is deleted.
 */
import { forgetCalEventFired } from '@/hooks/calendar-event-reminders';
import { forgetHabitRemindersShown } from '@/hooks/habit-reminders';
import { forgetUserLocale } from '@/i18n/runtime';

/** Recent search questions of one account: `mpd.search.recent.<userId>`. */
export const RECENT_QUESTIONS_PREFIX = 'mpd.search.recent.';
/**
 * The device-wide key older versions used for every account. Never read any more (whose questions
 * they were is unknown); removed at the next sign-out or deletion.
 */
export const LEGACY_RECENT_QUESTIONS_KEY = 'mpd.search.recent';

export function recentQuestionsKey(userId: string): string {
  return `${RECENT_QUESTIONS_PREFIX}${userId}`;
}

function remove(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* storage unavailable */
  }
}

/**
 * Sign-out: the account's recent questions go (and the old device-wide list), and so do the calendar-event
 * reminders the computer or the browser already showed (their dates and times: `mpd.eventReminders.<id>`),
 * and so do the habit reminders it already showed (habit ids and dates: `mpd.habitReminders.<id>`).
 */
export function clearSignedOutAccountData(userId: string | null | undefined): void {
  remove(LEGACY_RECENT_QUESTIONS_KEY);
  if (userId) {
    remove(recentQuestionsKey(userId));
    forgetCalEventFired(userId);
    forgetHabitRemindersShown(userId);
  }
}

/** Account deletion: everything this device remembered for the account. */
export function forgetAccountOnThisDevice(userId: string | null | undefined): void {
  clearSignedOutAccountData(userId);
  if (userId) forgetUserLocale(userId);
}
