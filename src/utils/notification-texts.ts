/**
 * The sentence for "notifications are turned off for this app" with the way back in THIS phone's
 * settings. The Android sentence (`mobile.reminders.denied`) names Android's path (Apps -> the app ->
 * Notifications); the iPhone has its own (`mobile.reminders.deniedIos`: Settings -> Notifications ->
 * the app). The one place that decides which is used: every place that shows or announces the
 * sentence (the habit form, the notice of the Habits page, the Settings card, the event form) asks it.
 * Anything that is not the iPhone keeps the Android sentence, exactly as before.
 */
import { tr } from '@/i18n/runtime';
import { platformName, type PlatformName } from './platform';

export type NotificationsDeniedKey = 'mobile.reminders.denied' | 'mobile.reminders.deniedIos';

/**
 * The catalogue key of the sentence for `platform` (default: this device - `platformName()` in the phone
 * build; elsewhere the Android sentence, and `__MOBILE__` false folds the phone reading away, so the
 * desktop bundle keeps no Capacitor code: mobile/test/desktop-dist-clean.test.ts).
 */
export function notificationsDeniedKey(platform: PlatformName = typeof __MOBILE__ !== 'undefined' && __MOBILE__ ? platformName() : 'browser'): NotificationsDeniedKey {
  return platform === 'ios' ? 'mobile.reminders.deniedIos' : 'mobile.reminders.denied';
}

/** The sentence itself in the current language. */
export function notificationsDeniedText(platform?: PlatformName): string {
  return tr(notificationsDeniedKey(platform));
}
