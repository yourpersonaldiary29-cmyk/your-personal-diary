/**
 * Reminders: while a session exists and reminders are enabled (the account's one switch, "Show
 * reminders"), once a minute
 *  - habits: asks the server for the reminders due at the current time;
 *  - calendar events: checks the coming events on the device (./calendar-event-reminders.ts) - each
 *    reminder once, at its moment or at the next opening while the event has not started;
 * and shows each one as a system notification (Tauri plugin / browser Notification API; in the
 * Microsoft Store version a toast sent by the shell itself).
 * When no system notification can be shown (no permission, plain browser)
 * the reminder falls back to an in-app toast, so nothing is lost.
 */
import { useEffect, useRef, useState } from 'react';
import type { CalendarEvent } from '@shared/types';
import { calendar as calendarApi, getServerInfo, habits as habitsApi, LOCKED_EVENT } from '@/api';
import { T } from '@/constants/texts';
import { useAuth } from '@/context/AuthContext';
import { useLocale } from '@/context/LanguageContext';
import { useLock } from '@/context/LockContext';
import { useSettings } from '@/context/SettingsContext';
import { useToast } from '@/context/ToastContext';
import { tr } from '@/i18n/runtime';
import { calEventsReminderWindow, getSyncStatus, offline } from '@/offline';
import { formatClock, formatLongDate, nowHHMM, todayIso } from '@/utils/dates';
import { isTauri, showSystemNotification } from '@/utils/platform';
import {
  CAL_EVENT_REMINDERS_REREAD_MS,
  calEventAlreadyFired,
  calEventFiredKey,
  dueCalendarEventReminders,
  readCalEventFired,
  rememberCalEventFired,
} from './calendar-event-reminders';

export const REMINDER_POLL_MS = 60_000;

// ---------------------------------------------------------------------------------------------
// Phone (Android app, iPhone): reminders - habits and calendar events - are notifications the SYSTEM
// fires, planned by the native host (mobile/platform/notifications.ts) so they arrive while the app is
// closed. This hook tells the planner when the session, the reminders setting or the language changed,
// and keeps the in-app polling below (habits and events) only as the fallback while the phone does not
// allow notifications. The desktop never sets this seam.
// ---------------------------------------------------------------------------------------------

export type PhoneNotificationPermission = 'granted' | 'denied' | 'prompt';

export interface PhoneReminders {
  permission(): Promise<PhoneNotificationPermission>;
  /** Asks Android 13+ for POST_NOTIFICATIONS (through `askPhoneNotificationPermission`, from a tap). */
  requestPermission(): Promise<PhoneNotificationPermission>;
  /** Re-plans the system notifications; `enabled` = a session exists and reminders are on. */
  sync(options: { enabled: boolean }): Promise<unknown>;
  /** The phone setting "Show names in notifications" (habits and events; stored as `showHabitNames`). */
  getShowNames(): boolean;
  setShowNames(value: boolean): Promise<void>;
  /** Notifies when the permission or a phone setting changed; returns the unsubscribe function. */
  subscribe(listener: () => void): () => void;
}

let phoneReminders: PhoneReminders | null = null;

export function setPhoneReminders(impl: PhoneReminders | null): void {
  phoneReminders = impl;
}

export function getPhoneReminders(): PhoneReminders | null {
  return phoneReminders;
}

/**
 * Asks for the notification permission only while the phone has not been asked yet: 'prompt' (the
 * bridge also maps Android's 'prompt-with-rationale' to it) shows the system dialog "Allow Your
 * Personal Diary to send you notifications?" and resolves with the answer; 'granted' and 'denied'
 * ask nothing and resolve with the state as it is. Called from the user's own tap (the Reminders
 * card, the habit form's "Daily reminder", the notice of the Habits page, the reminder choice of a
 * calendar event) - never on its own.
 * Never throws: when the phone could not answer it resolves null and the caller changes nothing.
 * Quick taps while an ask is still open share that ask, so the dialog is never requested twice.
 */
const pendingAsks = new WeakMap<PhoneReminders, Promise<PhoneNotificationPermission | null>>();

export function askPhoneNotificationPermission(phone: PhoneReminders): Promise<PhoneNotificationPermission | null> {
  const pending = pendingAsks.get(phone);
  if (pending) return pending;
  const ask = (async () => {
    try {
      const state = await phone.permission();
      return state === 'prompt' ? await phone.requestPermission() : state;
    } catch {
      return null;
    } finally {
      pendingAsks.delete(phone);
    }
  })();
  pendingAsks.set(phone, ask);
  return ask;
}

/**
 * Answer of the shell command `show_store_notification` (`StoreNotification` in src-tauri/src/lib.rs):
 *  - 'not-packaged': the app is not the Microsoft Store (MSIX) package - nothing was sent;
 *  - 'shown': Windows took the toast;
 *  - 'disabled': notifications are turned off for the app in Windows - nothing was sent;
 *  - 'failed': the toast could not be sent.
 */
export type StoreNotificationResult = 'not-packaged' | 'shown' | 'disabled' | 'failed';

/** The shell command that sends a reminder toast as the Store package. */
export const STORE_NOTIFICATION_COMMAND = 'show_store_notification';

/**
 * Whether the shell said that this desktop app is not the Store package. It cannot change while the
 * app runs, so the downloaded (NSIS / MSI) version asks the shell once and never again.
 */
let knownNotPackaged = false;

/** Forgets the shell's answer (tests only). */
export function __resetStorePackageForTests(): void {
  knownNotPackaged = false;
}

async function askShell(title: string, body: string): Promise<StoreNotificationResult> {
  try {
    const { invoke } = await import('@tauri-apps/api/core');
    const result = await invoke<StoreNotificationResult>(STORE_NOTIFICATION_COMMAND, { title, body });
    return result === 'not-packaged' || result === 'shown' || result === 'disabled' ? result : 'failed';
  } catch {
    return 'failed';
  }
}

/**
 * Shows one reminder as a system notification. Resolves true when the system took it, false when
 * the caller has to show it inside the app.
 *
 * Microsoft Store (MSIX) version: the notification plugin cannot be used there. It sends every
 * toast with the AppUserModelID `com.mydiary.app`, which Windows does not accept from a packaged
 * app, and still reports success - the reminder used to be lost. So the shell is asked first: in
 * the Store package it sends the toast with the package's own identity and says what happened;
 * anything but 'shown' (notifications turned off for the app, an error) means "show it in the app".
 *
 * Everywhere else nothing changes: the downloaded desktop version gets 'not-packaged' from the
 * shell (once) and keeps using the plugin through `showSystemNotification`, as does a browser.
 */
export async function showReminderNotification(title: string, body: string): Promise<boolean> {
  if (isTauri() && !knownNotPackaged) {
    const result = await askShell(title, body);
    if (result === 'shown') return true;
    // Only the shell's explicit answer sends a reminder to the plugin: after an error nobody knows
    // whether this is the Store package, where the plugin would swallow the reminder.
    if (result !== 'not-packaged') return false;
    knownNotPackaged = true;
  }
  return showSystemNotification(title, body);
}

export function useReminders(): void {
  const { status, user } = useAuth();
  const { settings } = useSettings();
  const { locked } = useLock();
  const locale = useLocale();
  const toast = useToast();
  // The toast context value changes whenever a toast is shown; keep it in a
  // ref so the polling interval is not restarted every time.
  const toastRef = useRef(toast);
  toastRef.current = toast;
  const enabled = status === 'authenticated' && settings.remindersEnabled;

  // Phone: the host plans system notifications. `__MOBILE__` is a build-time constant: false on the
  // desktop (this folds to `null`), not defined under the root vitest config.
  const phone = typeof __MOBILE__ !== 'undefined' && __MOBILE__ ? getPhoneReminders() : null;
  // Null until the phone answered; true while the system delivers the reminders (no polling then).
  const [systemDelivers, setSystemDelivers] = useState<boolean | null>(null);

  useEffect(() => {
    if (!phone) return;
    // Locked (the app was left with "lock when I leave the app" on, the auto-lock fired, a
    // remembered session came back locked): the core answers 423 to everything, so nothing can be
    // planned now - the plan made while unlocked stays on the phone (the host keeps it) and this
    // effect re-plans as soon as the diary is unlocked.
    if (locked) return;
    let cancelled = false;
    const plan = async () => {
      const permission = await phone.permission().catch((): PhoneNotificationPermission => 'denied');
      if (cancelled) return;
      setSystemDelivers(enabled && permission === 'granted');
      await phone.sync({ enabled }).catch(() => undefined);
    };
    void plan();
    const unsubscribe = phone.subscribe(() => void plan());
    return () => {
      cancelled = true;
      unsubscribe();
    };
    // `locale` re-plans after a language change (the notification texts follow the language),
    // `locked` after an unlock.
  }, [phone, enabled, locale, locked]);

  // Desktop / browser: poll. Phone: only while the system does not deliver the reminders.
  const poll = enabled && (!phone || systemDelivers === false);

  // Read by the tick (not dependencies of the poll: a change must not restart the habit poll).
  const lockedRef = useRef(locked);
  lockedRef.current = locked;
  const userIdRef = useRef(user?.id ?? null);
  userIdRef.current = user?.id ?? null;

  useEffect(() => {
    if (!poll) return;
    let cancelled = false;
    let inFlight = false;
    let calEventsInFlight = false;
    // The coming calendar events (today .. today + 35 days), when they were read and at which data version.
    let calEvents: CalendarEvent[] = [];
    let calEventsReadAt: number | null = null;
    let calEventsVersion = -1;
    // A 423 seen during this tick (the api client dispatches LOCKED_EVENT): another tab locked the
    // session, and this tab's lock state (lockedRef) follows only at its next render - the events part
    // of the tick must not show anything meanwhile. Cleared at the start of each tick: by then the lock
    // state has been rendered, and a 423 that locks nothing (a guest) does not silence the events.
    let lockSeen = false;
    const onLocked = () => {
      lockSeen = true;
    };
    window.addEventListener(LOCKED_EVENT, onLocked);
    const isLocked = () => lockedRef.current || lockSeen;

    const habitTick = async () => {
      try {
        const due = await habitsApi.dueReminders(nowHHMM());
        if (cancelled) return;
        for (const reminder of due) {
          const shown = await showReminderNotification(T.reminderTitle, reminder.message);
          if (cancelled) return;
          if (!shown) toastRef.current.info(reminder.message);
        }
      } catch {
        /* the server may be busy or the session gone - try again next minute */
      }
    };

    // Calendar events: checked on the device (calendar-event-reminders.ts). Nothing while locked (the
    // server would answer 423, the device's copy must not show one either); every error is swallowed and
    // the habits above are never disturbed.
    const calEventTick = async () => {
      const userId = userIdRef.current;
      if (isLocked() || userId === null) return;
      try {
        const info = getServerInfo();
        if (info === null) {
          // Not known yet: nothing is read; what was read before still counts.
        } else if (info.calendarEvents !== 1) {
          calEvents = []; // a server without calendar events
        } else {
          const version = getSyncStatus().dataVersion;
          const stale = calEventsReadAt === null || Date.now() - calEventsReadAt >= CAL_EVENT_REMINDERS_REREAD_MS || version !== calEventsVersion;
          if (stale) {
            const { from, to } = calEventsReminderWindow();
            const list = await calendarApi.events(from, to);
            if (cancelled) return;
            calEvents = list;
            calEventsReadAt = Date.now();
            calEventsVersion = version;
          }
        }
      } catch {
        /* offline without a cached answer, 423, a busy server: the list read before stands; again next minute */
      }
      if (cancelled || isLocked() || userIdRef.current !== userId || calEvents.length === 0) return;
      const today = todayIso();
      const serverIdOf = (id: number) => offline.serverIdOf(id);
      for (const ev of dueCalendarEventReminders(calEvents, Date.now(), readCalEventFired(userId, today), serverIdOf)) {
        // Read again right before: another tab of this browser may have shown it meanwhile.
        if (cancelled || isLocked()) return; // signed out, switched off or locked meanwhile
        if (calEventAlreadyFired(ev, readCalEventFired(userId, today), serverIdOf)) continue;
        rememberCalEventFired(userId, calEventFiredKey(ev), today);
        // The same words in the system notification and the in-app message; the description never.
        const body = tr('calendar.event.notify.named', { name: ev.name, date: formatLongDate(ev.date), time: formatClock(ev.startTime) });
        const shown = await showReminderNotification(tr('calendar.event.notify.title'), body);
        if (cancelled) return;
        if (!shown) toastRef.current.info(body);
      }
    };

    // One tick, the habits first. Each part has its own in-flight guard: a slow or hanging events read
    // (a request has no timeout of its own) never makes the habit poll skip a minute, and neither part
    // ever runs twice at the same time.
    const tick = async () => {
      lockSeen = false;
      if (!inFlight) {
        inFlight = true;
        try {
          await habitTick();
        } finally {
          inFlight = false;
        }
      }
      if (cancelled || calEventsInFlight) return;
      calEventsInFlight = true;
      try {
        await calEventTick();
      } finally {
        calEventsInFlight = false;
      }
    };

    void tick();
    const id = window.setInterval(() => void tick(), REMINDER_POLL_MS);
    return () => {
      cancelled = true;
      window.clearInterval(id);
      window.removeEventListener(LOCKED_EVENT, onLocked);
    };
  }, [poll]);
}
