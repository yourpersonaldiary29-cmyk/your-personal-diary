/**
 * The event form's reminder choice and the permission to show notifications (package 4, the reminders):
 *  - the phone app: choosing a reminder while the account's switch is on asks the phone's own question
 *    (only while the phone was never asked; quick choices share one ask); after a "no" the denied
 *    sentence with THIS phone's settings path stands under the box and is heard;
 *  - a browser whose permission is still undecided: the browser's own question, from the choice;
 *  - the desktop apps: nothing here (the notification plugin asks at the first reminder);
 *  - never for "no reminder", never while the switch is off, never at the opening of the form.
 * (The window and the form's other behaviour: CalendarDayDialog.test.tsx.)
 */
import { useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, screen, within } from '@testing-library/react';
import { setPhoneReminders } from '@/hooks/useReminders';
import { setCurrentLocale, tr } from '@/i18n/runtime';
import { fakePhoneReminders } from '@/test/fake-phone-reminders';
import { renderWithProviders } from '@/test/render';
import * as platform from '@/utils/platform';
import { CALENDAR_EVENT_FIELD_IDS, CALENDAR_EVENT_HINT_IDS, CalendarEventForm, EMPTY_CALENDAR_EVENT_DRAFT, type CalendarEventDraft } from './CalendarEventForm';

vi.mock('@/utils/platform', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/utils/platform')>();
  return { ...actual, isTauri: vi.fn(() => false), requestBrowserNotificationPermission: vi.fn(async () => 'granted' as const) };
});

const browserAsk = vi.mocked(platform.requestBrowserNotificationPermission);

function Harness({ initial, remindersEnabled }: { initial: CalendarEventDraft; remindersEnabled: boolean }) {
  const [draft, setDraft] = useState(initial);
  return (
    <CalendarEventForm
      date="2030-05-10"
      draft={draft}
      errors={{}}
      serverError={null}
      remindersEnabled={remindersEnabled}
      onChange={(changes) => setDraft((d) => ({ ...d, ...changes }))}
      onSubmit={() => undefined}
    />
  );
}

function renderForm(options: { initial?: Partial<CalendarEventDraft>; remindersEnabled?: boolean } = {}) {
  const result = renderWithProviders(<Harness initial={{ ...EMPTY_CALENDAR_EVENT_DRAFT, name: 'Dentist', startTime: '10:00', ...options.initial }} remindersEnabled={options.remindersEnabled ?? true} />, {
    auth: 'authenticated',
  });
  const reminder = () => document.getElementById(CALENDAR_EVENT_FIELD_IDS.reminder) as HTMLSelectElement;
  const choose = (choice: string) => result.user.selectOptions(reminder(), tr(`calendar.event.reminder.${choice}`));
  const politeRegion = () => document.querySelector('[data-testid="live-region-polite"]');
  return { ...result, reminder, choose, politeRegion };
}

const settle = () => act(() => new Promise((r) => setTimeout(r, 20)));
const DENIED_ID = 'calendar-event-reminder-denied';

beforeEach(() => {
  setCurrentLocale('en');
  browserAsk.mockClear();
});

describe('phone: the reminder choice asks for the notification permission', () => {
  beforeEach(() => vi.stubGlobal('__MOBILE__', true));
  afterEach(() => {
    setPhoneReminders(null);
    vi.unstubAllGlobals();
  });

  it('choosing a reminder while the phone was never asked: the question once; another choice asks nothing more', async () => {
    const phone = fakePhoneReminders('prompt');
    setPhoneReminders(phone);
    const { choose } = renderForm();
    await settle();
    expect(phone.permission).not.toHaveBeenCalled(); // never at the opening of the form

    await choose('1h');
    await settle();
    expect(phone.requestPermission).toHaveBeenCalledTimes(1);
    await choose('1d');
    await choose('1w');
    await settle();
    expect(phone.requestPermission).toHaveBeenCalledTimes(1);
    expect(document.getElementById(DENIED_ID)).toBeNull();
    expect(browserAsk).not.toHaveBeenCalled();
  });

  it('never for "no reminder", never while the account\'s switch is off', async () => {
    const phone = fakePhoneReminders('prompt');
    setPhoneReminders(phone);
    const first = renderForm({ initial: { reminder: '1h' } });
    await settle();
    const reads = vi.mocked(phone.permission).mock.calls.length; // the opening only READS the state
    await first.choose('none');
    await settle();
    expect(phone.permission).toHaveBeenCalledTimes(reads);
    expect(phone.requestPermission).not.toHaveBeenCalled();
    first.unmount();
    vi.mocked(phone.permission).mockClear();

    const off = renderForm({ remindersEnabled: false });
    await off.choose('1d');
    await settle();
    expect(phone.permission).not.toHaveBeenCalled();
    expect(phone.requestPermission).not.toHaveBeenCalled();
    // The form says why no reminder will come.
    expect(document.getElementById(CALENDAR_EVENT_HINT_IDS.off)).toHaveTextContent(tr('calendar.event.reminderOff'));
  });

  it('after a "no": the denied sentence under the box, in its description and heard; it goes with "no reminder"', async () => {
    const phone = fakePhoneReminders('prompt', { answer: 'denied' });
    setPhoneReminders(phone);
    const { choose, reminder, politeRegion } = renderForm();
    await choose('3d');
    await settle();
    const sentence = document.getElementById(DENIED_ID);
    expect(sentence).toHaveTextContent(tr('mobile.reminders.denied'));
    expect(reminder().getAttribute('aria-describedby')?.split(' ')).toContain(DENIED_ID);
    expect(politeRegion()).toHaveTextContent(tr('mobile.reminders.denied'));

    await choose('none');
    expect(document.getElementById(DENIED_ID)).toBeNull();
    expect(politeRegion()).toHaveTextContent('');
    expect(phone.requestPermission).toHaveBeenCalledTimes(1);
  });

  it('the denied sentence names the path of THIS phone: the iPhone its own, Android the one of before', async () => {
    type Globals = { Capacitor?: unknown };
    try {
      for (const [os, key, other] of [
        ['ios', 'mobile.reminders.deniedIos', 'mobile.reminders.denied'],
        ['android', 'mobile.reminders.denied', 'mobile.reminders.deniedIos'],
      ] as const) {
        (globalThis as Globals).Capacitor = { isNativePlatform: () => true, getPlatform: () => os };
        setPhoneReminders(fakePhoneReminders('denied'));
        const form = renderForm();
        await form.choose('1h');
        await settle();
        expect(document.getElementById(DENIED_ID), os).toHaveTextContent(tr(key));
        expect(form.politeRegion()).toHaveTextContent(tr(key));
        expect(screen.queryByText(tr(other)), os).toBeNull();
        form.unmount();
      }
    } finally {
      delete (globalThis as Globals).Capacitor;
    }
  });

  it('an event that already has a reminder on a phone that refused: the sentence shows at the opening - read, never asked', async () => {
    const phone = fakePhoneReminders('denied');
    setPhoneReminders(phone);
    renderForm({ initial: { reminder: '1d' } });
    await settle();
    expect(document.getElementById(DENIED_ID)).toHaveTextContent(tr('mobile.reminders.denied'));
    expect(phone.requestPermission).not.toHaveBeenCalled();

    // Not on a phone that was never asked: nothing is asked and nothing is said at the opening.
    const unasked = fakePhoneReminders('prompt');
    setPhoneReminders(unasked);
    const second = renderForm({ initial: { reminder: '1d' } });
    await settle();
    expect(unasked.requestPermission).not.toHaveBeenCalled();
    expect(within(second.container).queryByText(tr('mobile.reminders.denied'))).toBeNull();
  });

  it('a late reading of the opening does not overrule the answer to a later choice', async () => {
    const phone = fakePhoneReminders('granted');
    let stale: () => void = () => undefined;
    vi.mocked(phone.permission)
      .mockImplementationOnce(() => new Promise((resolve) => (stale = () => resolve('denied'))))
      .mockImplementation(async () => 'granted');
    setPhoneReminders(phone);
    const { choose } = renderForm({ initial: { reminder: '1d' } });
    await choose('1h'); // the phone answers "allowed" at once
    await settle();
    await act(async () => stale()); // the opening's reading, from before, arrives now
    await settle();
    expect(document.getElementById(DENIED_ID)).toBeNull();
  });

  it('an answer that arrives after the choice went back to "no reminder" changes nothing', async () => {
    const phone = fakePhoneReminders('prompt', { answer: 'denied' });
    let answer: () => void = () => undefined;
    vi.mocked(phone.requestPermission).mockImplementation(
      () =>
        new Promise((resolve) => {
          answer = () => {
            phone.state = 'denied';
            resolve('denied');
          };
        }),
    );
    setPhoneReminders(phone);
    const { choose } = renderForm();
    await choose('1h');
    await choose('none');
    await act(async () => answer());
    await settle();
    expect(document.getElementById(DENIED_ID)).toBeNull();
  });
});

describe('browser and desktop apps', () => {
  type Globals = { Notification?: unknown };
  let permission: NotificationPermission;
  /** False: the browser cannot construct a page notification (Chrome on an Android phone). */
  let pageNotifications: boolean;
  /** How many notifications were constructed (the helper's probe). */
  let constructed: number;
  beforeEach(() => {
    permission = 'default';
    pageNotifications = true;
    constructed = 0;
    // A browser with page notifications: the constructor works (it shows nothing while undecided).
    (globalThis as Globals).Notification = class {
      static get permission() {
        return permission;
      }
      constructor() {
        constructed++;
        if (!pageNotifications) throw new TypeError("Failed to construct 'Notification': Illegal constructor.");
      }
      close() {}
    };
  });
  afterEach(() => {
    delete (globalThis as Globals).Notification;
    vi.mocked(platform.isTauri).mockReturnValue(false);
    vi.unstubAllGlobals();
  });

  it('a browser whose permission is undecided: the browser\'s own question, from the choice, once per choice', async () => {
    const { choose } = renderForm();
    await settle();
    expect(browserAsk).not.toHaveBeenCalled();
    await choose('1d');
    expect(browserAsk).toHaveBeenCalledTimes(1);
    // The browser answered: it is not asked again.
    permission = 'granted';
    await choose('1h');
    expect(browserAsk).toHaveBeenCalledTimes(1);
  });

  it('never when the browser already decided, for "no reminder", or while the switch is off', async () => {
    permission = 'denied';
    const decided = renderForm();
    await decided.choose('1d');
    decided.unmount();
    permission = 'default';
    const none = renderForm({ initial: { reminder: '1h' } });
    await none.choose('none');
    none.unmount();
    const off = renderForm({ remindersEnabled: false });
    await off.choose('1w');
    expect(browserAsk).not.toHaveBeenCalled();
  });

  it('a browser that cannot show a page notification (Chrome on an Android phone) is not asked: the permission could never be used', async () => {
    pageNotifications = false;
    const { choose } = renderForm();
    await choose('1d');
    await choose('1h');
    expect(browserAsk).not.toHaveBeenCalled();
    // The same browser with page notifications is asked.
    pageNotifications = true;
    await choose('1w');
    expect(browserAsk).toHaveBeenCalledTimes(1);
  });

  it('the desktop apps ask nothing from the form (the plugin asks at the first reminder)', async () => {
    vi.mocked(platform.isTauri).mockReturnValue(true);
    const { choose } = renderForm();
    await choose('1d');
    expect(browserAsk).not.toHaveBeenCalled();
    expect(constructed).toBe(0); // not even the probe of a page notification
  });

  it('the phone build never asks the browser', async () => {
    vi.stubGlobal('__MOBILE__', true);
    const { choose } = renderForm();
    await choose('1d');
    expect(browserAsk).not.toHaveBeenCalled();
    expect(constructed).toBe(0); // not even the probe of a page notification
  });

  it('the hint of the computer and the browser says the whole truth: while open, or at the next opening before the start', async () => {
    const { choose } = renderForm();
    await choose('1d');
    expect(document.getElementById(CALENDAR_EVENT_HINT_IDS.whileOpen)).toHaveTextContent(
      'On a computer or in a browser, a reminder appears only while the diary is open, or the next time it is opened if the event has not started yet.',
    );
  });
});

describe('the "already passed" hint follows the clock while the form stays open', () => {
  afterEach(() => vi.useRealTimers());

  it('appears by itself once the moment passes', async () => {
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval', 'Date'] });
    vi.setSystemTime(new Date(2030, 4, 10, 8, 58));
    renderForm({ initial: { reminder: '1h' } }); // 10 May 2030 at 10:00, an hour before = 09:00
    expect(document.getElementById(CALENDAR_EVENT_HINT_IDS.passed)).toBeNull();
    await act(async () => void (await vi.advanceTimersByTimeAsync(3 * 60_000)));
    expect(document.getElementById(CALENDAR_EVENT_HINT_IDS.passed)).toHaveTextContent(tr('calendar.event.reminderPassed'));
  });
});
