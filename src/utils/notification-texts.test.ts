/**
 * The sentence for notifications turned off for the app: the path in the phone's settings is the
 * iPhone's own on the iPhone (Settings -> Notifications -> the app), Android's everywhere else - and
 * the Android sentence is exactly the one of before.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LOCALE_CODES } from '@shared/i18n';
import { __resetLocaleForTests, setCurrentLocale, tr } from '@/i18n/runtime';
import { notificationsDeniedKey, notificationsDeniedText } from './notification-texts';

type Globals = { Capacitor?: unknown };
const setPhone = (platform: string | null) => {
  if (platform === null) delete (globalThis as Globals).Capacitor;
  else (globalThis as Globals).Capacitor = { isNativePlatform: () => true, getPlatform: () => platform };
};

describe('notificationsDeniedText', () => {
  afterEach(() => {
    setPhone(null);
    vi.unstubAllGlobals();
    __resetLocaleForTests();
  });

  it('the iPhone gets its own key; Android, a browser and the desktop keep the old one', () => {
    expect(notificationsDeniedKey('ios')).toBe('mobile.reminders.deniedIos');
    expect(notificationsDeniedKey('android')).toBe('mobile.reminders.denied');
    expect(notificationsDeniedKey('browser')).toBe('mobile.reminders.denied');
    expect(notificationsDeniedKey('desktop')).toBe('mobile.reminders.denied');
  });

  it('reads the phone itself when not told (platformName; the phone build)', () => {
    vi.stubGlobal('__MOBILE__', true);
    setPhone('ios');
    expect(notificationsDeniedKey()).toBe('mobile.reminders.deniedIos');
    expect(notificationsDeniedText()).toBe(tr('mobile.reminders.deniedIos'));
    setPhone('android');
    expect(notificationsDeniedKey()).toBe('mobile.reminders.denied');
    expect(notificationsDeniedText()).toBe(tr('mobile.reminders.denied'));
  });

  it('English and Hebrew: the iPhone path; the Android sentence unchanged', () => {
    setCurrentLocale('en');
    expect(notificationsDeniedText('ios')).toBe(
      'Notifications are turned off for this app. Until you turn them on in the iPhone settings (Settings → Notifications → Your Personal Diary), reminders appear only while the app is open.',
    );
    expect(notificationsDeniedText('android')).toBe(
      'Notifications are turned off for this app. Until you turn them on in the phone settings (Apps → Your Personal Diary → Notifications), reminders appear only while the app is open.',
    );
    setCurrentLocale('he');
    expect(notificationsDeniedText('ios')).toBe('ההתראות כבויות לאפליקציה הזו. עד שתדליקו אותן בהגדרות האייפון (הגדרות ← עדכונים ← Your Personal Diary), התזכורות יופיעו רק כשהאפליקציה פתוחה.');
    expect(notificationsDeniedText('android')).toBe('ההתראות כבויות לאפליקציה הזו. עד שתדליקו אותן בהגדרות הטלפון (אפליקציות ← Your Personal Diary ← התראות), התזכורות יופיעו רק כשהאפליקציה פתוחה.');
  });

  it('in every language the iPhone sentence is its own (not the Android one, not English) and keeps the app name', () => {
    for (const locale of LOCALE_CODES) {
      setCurrentLocale(locale);
      const ios = notificationsDeniedText('ios');
      expect(ios, locale).not.toBe(notificationsDeniedText('android'));
      expect(ios, locale).toContain('Your Personal Diary');
      // The phone is named as such (Hebrew writes it in its own letters: "האייפון"; Czech declines it: "iPhonu").
      expect(ios, locale).toMatch(locale === 'he' ? /האייפון/ : /iPhon/);
      if (locale !== 'en') {
        setCurrentLocale('en');
        const english = notificationsDeniedText('ios');
        setCurrentLocale(locale);
        expect(ios, locale).not.toBe(english);
      }
    }
  });
});
