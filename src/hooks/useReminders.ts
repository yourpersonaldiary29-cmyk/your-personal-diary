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
 *
 * The in-app message of a calendar event's reminder has no time limit (a habit's keeps its 8 seconds):
 * it stays until the person closes it, and only then does the reminder count as shown for good. The
 * hook remembers the messages it opened; when the diary locks (the lock state, or at once a 423), when
 * the poll ends (the switch, the session, the account, an unmount) and when the page goes away
 * (`pagehide`), every one of them still open is closed and its keys are taken out of the shown set, so
 * the reminder comes again (at once after the unlock, at the next opening, in another open tab) while the
 * event has not started. A message dropped by a change of the language was not closed by the person
 * either: it comes again at once, in the new language. A system notification the system took is final.
 */
import { useEffect, useRef, useState } from 'react';
import type { Locale } from '@shared/i18n';
import type { CalendarEvent } from '@shared/types';
import { calendar as calendarApi, getServerInfo, habits as habitsApi, LOCKED_EVENT } from '@/api';
import { T } from '@/constants/texts';
import { isGuestUser, useAuth } from '@/context/AuthContext';
import { useLocale } from '@/context/LanguageContext';
import { useLock } from '@/context/LockContext';
import { useSettings } from '@/context/SettingsContext';
import { useToast } from '@/context/ToastContext';
import { getCurrentLocale, tr } from '@/i18n/runtime';
import { calEventsReminderWindow, getSyncStatus, offline } from '@/offline';
import { formatClock, formatLongDate, nowHHMM, todayIso } from '@/utils/dates';
import { isTauri, showSystemNotification } from '@/utils/platform';
import {
  CAL_EVENT_REMINDERS_REREAD_MS,
  calEventFiredKeys,
  claimDueCalendarEventReminders,
  flushCalEventReleases,
  releaseCalEventFired,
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
  const userId = user?.id ?? null;
  const userIdRef = useRef(userId);
  userIdRef.current = userId;
  // A guest's session is never locked (LockContext ignores a 423 for a guest): a 423 withdraws nothing then.
  const guestRef = useRef(isGuestUser(user));
  guestRef.current = isGuestUser(user);

  // The calendar events' reminders this tab claimed and has not let go of yet, and the last list read.
  const heldRef = useRef<HeldReminder[]>([]);
  const calEventsRef = useRef<CalendarEvent[]>([]);
  // Runs the events' part of the tick now (set while the poll runs): after an unlock, after a message was
  // dropped by a language change - so a withdrawn reminder does not wait up to a minute to come again.
  const calEventsNowRef = useRef<((afterUnlock?: boolean) => void) | null>(null);

  /**
   * Withdraws the reminders of `which` (all by default): a claimed one not shown yet, and an in-app message
   * still open (it is closed), have their keys taken out of the shown set - every identity of the event,
   * as claimed and as the last list shows it - so they come again while the event has not started. A
   * message the person closed stays shown for good; one being shown right now is left to its own step
   * (the tick lets it go when it ends up not shown). `pageGoes`: the removals are written at once.
   */
  const withdrawRef = useRef<(which?: (h: HeldReminder) => boolean, pageGoes?: boolean) => void>(() => undefined);
  withdrawRef.current = (which = () => true, pageGoes = false) => {
    const open = toastRef.current.toasts;
    const keep: HeldReminder[] = [];
    for (const h of heldRef.current) {
      if (h.state === 'showing' || !which(h)) {
        keep.push(h);
        continue;
      }
      if (h.state === 'message' && h.toastId !== null) {
        if (closedByPerson(h, open)) continue; // shown for good
        toastRef.current.dismiss(h.toastId);
      }
      letGo(h, calEventsRef.current);
    }
    heldRef.current = keep;
    if (pageGoes) flushCalEventReleases(todayIso());
  };

  // A message the provider has rendered is open. One that left its list after that was closed by the
  // person (shown for good) - unless the language changed: the provider drops every toast of the old
  // language, so that one is let go and comes again in the new language.
  useEffect(() => {
    const open = toast.toasts;
    let dropped = false;
    const keep: HeldReminder[] = [];
    for (const h of heldRef.current) {
      if (h.state !== 'message' || h.toastId === null) {
        keep.push(h);
      } else if (open.some((t) => t.id === h.toastId)) {
        h.seenOpen = true;
        keep.push(h);
      } else if (h.locale !== getCurrentLocale()) {
        letGo(h, calEventsRef.current);
        dropped = true;
      } else if (!h.seenOpen) {
        keep.push(h); // opened in this very step, not rendered yet
      }
      // else: closed by the person - nothing more to hold
    }
    heldRef.current = keep;
    if (dropped) calEventsNowRef.current?.();
  }, [toast.toasts, locale]);

  // The diary locked (here, or in another tab and rendered now): nothing of an event stays on the screen.
  // Unlocked again: the reminders withdrawn at the lock come back at once.
  const wasLockedRef = useRef(locked);
  useEffect(() => {
    if (locked) withdrawRef.current();
    else if (wasLockedRef.current) calEventsNowRef.current?.(true);
    wasLockedRef.current = locked;
  }, [locked]);

  // Another account: the reminders of the previous one go.
  useEffect(() => {
    withdrawRef.current((h) => h.userId !== userId);
  }, [userId]);

  useEffect(() => {
    if (!poll) return;
    let cancelled = false;
    let inFlight = false;
    let calEventsInFlight = false;
    // Ends a claim that still waits for the Web Lock when the poll ends.
    const claimsEnd = new AbortController();
    // The coming calendar events (today .. today + 35 days), when they were read, at which data version,
    // and whether the offline engine was active then.
    let calEvents: CalendarEvent[] = [];
    let calEventsReadAt: number | null = null;
    let calEventsVersion = -1;
    let calEventsEngineActive = false;
    // A 423 seen during this tick (the api client dispatches LOCKED_EVENT): another tab locked the
    // session, and this tab's lock state (lockedRef) follows only at its next render - the events part
    // of the tick must not show anything meanwhile. Cleared at the start of each tick: by then the lock
    // state has been rendered, and a 423 that locks nothing (a guest) does not silence the events.
    let lockSeen = false;
    const onLocked = () => {
      lockSeen = true;
      // At once: the lock screen comes, no event's name stays readable. (A guest is never locked.)
      if (!guestRef.current) withdrawRef.current();
    };
    window.addEventListener(LOCKED_EVENT, onLocked);
    const isLocked = () => lockedRef.current || lockSeen;
    // The page goes away (a tab closed, a reload, the desktop app's window closed): a message nobody
    // closed comes back at the next opening, or in another open tab at its next tick.
    const onPageHide = () => withdrawRef.current(undefined, true);
    window.addEventListener('pagehide', onPageHide);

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
          // The engine became active since the list was read (its start is asynchronous and follows the
          // session): the first list came straight from the server and lacks what waits on this device.
          const engineActive = offline.isActive();
          const stale =
            calEventsReadAt === null ||
            Date.now() - calEventsReadAt >= CAL_EVENT_REMINDERS_REREAD_MS ||
            version !== calEventsVersion ||
            (engineActive && !calEventsEngineActive);
          if (stale) {
            const { from, to } = calEventsReminderWindow();
            const list = await calendarApi.events(from, to);
            if (cancelled) return;
            calEvents = list;
            calEventsReadAt = Date.now();
            calEventsVersion = version;
            calEventsEngineActive = engineActive;
          }
        }
      } catch {
        /* offline without a cached answer, 423, a busy server: the list read before stands; again next minute */
      }
      calEventsRef.current = calEvents;
      if (cancelled || isLocked() || userIdRef.current !== userId || calEvents.length === 0) return;
      const wanted = () => !cancelled && !isLocked() && userIdRef.current === userId;
      const claims = await claimDueCalendarEventReminders(userId, calEvents, Date.now(), todayIso(), clientIdOf, { signal: claimsEnd.signal, stillWanted: wanted });
      if (!claims || claims.length === 0) return;
      const mine: HeldReminder[] = claims.map((c) => ({ userId, event: c.event, keys: c.keys, state: 'claimed', toastId: null, seenOpen: false }));
      heldRef.current.push(...mine);
      for (const h of mine) {
        if (h.state !== 'claimed') continue; // withdrawn meanwhile (a lock, a 423, the page going away)
        if (!wanted()) {
          dropHeld(heldRef, h);
          letGo(h, calEvents); // signed out, switched off or locked between the claim and the showing
          continue;
        }
        h.state = 'showing';
        // The same words in the system notification and the in-app message; the description never.
        const ev = h.event;
        const body = tr('calendar.event.notify.named', { name: ev.name, date: formatLongDate(ev.date), time: formatClock(ev.startTime) });
        const shown = await showReminderNotification(tr('calendar.event.notify.title'), body);
        dropHeld(heldRef, h);
        if (shown) continue; // the system took it: final
        if (!wanted()) {
          letGo(h, calEventsRef.current);
          continue;
        }
        h.locale = getCurrentLocale(); // the toast is stamped with the same language
        h.toastId = toastRef.current.info(body, { persistent: true });
        h.state = 'message';
        heldRef.current.push(h);
      }
    };

    // One tick, the habits first. Each part has its own in-flight guard: a slow or hanging events read
    // never makes the habit poll skip a minute, and neither part ever runs twice at the same time. (With
    // the offline engine armed the events read has the engine's 10 s limit, GET_TIMEOUT_MS, and falls back
    // to the cache; without the engine - a guest, a local build, a server without offline sync, before the
    // engine started - a request has no time limit of its own.)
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
      await calEventsPart();
    };
    const calEventsPart = async () => {
      if (cancelled || calEventsInFlight) return;
      calEventsInFlight = true;
      try {
        await calEventTick();
      } catch {
        /* never breaks the poll */
      } finally {
        calEventsInFlight = false;
      }
    };
    // Only the events' part, out of the minute's rhythm (the habit poll keeps its timing). After an unlock
    // the lock state has rendered "unlocked", so a 423 seen before it is stale.
    calEventsNowRef.current = (afterUnlock = false) => {
      if (afterUnlock) lockSeen = false;
      void calEventsPart();
    };

    void tick();
    const id = window.setInterval(() => void tick(), REMINDER_POLL_MS);
    return () => {
      cancelled = true;
      calEventsNowRef.current = null;
      window.clearInterval(id);
      window.removeEventListener(LOCKED_EVENT, onLocked);
      window.removeEventListener('pagehide', onPageHide);
      claimsEnd.abort();
      // The poll ends (the switch, the session, the account, an unmount): the open messages go.
      withdrawRef.current();
    };
  }, [poll]);
}

/** One calendar event's reminder this tab claimed: not shown yet, being shown, an open in-app message, or let go. */
interface HeldReminder {
  userId: string;
  event: CalendarEvent;
  keys: string[];
  state: 'claimed' | 'showing' | 'message' | 'released';
  toastId: number | null;
  /** The toast provider has rendered the message (so its absence later means it was closed). */
  seenOpen: boolean;
  /** The language the message was opened in (the provider drops the toasts of an old language). */
  locale?: Locale;
}

const clientIdOf = (id: number) => offline.clientIdOf(id);

function dropHeld(ref: { current: HeldReminder[] }, h: HeldReminder): void {
  ref.current = ref.current.filter((x) => x !== h);
}

/** The message was rendered and is gone while its language is still the page's: the person closed it. */
function closedByPerson(h: HeldReminder, open: readonly { id: number }[]): boolean {
  return h.seenOpen && !open.some((t) => t.id === h.toastId) && h.locale === getCurrentLocale();
}

/**
 * Every key the device can give the event now: its identities (calEventFiredKeys) and, for a local id whose
 * server id this device already knows, `i:<server id>` - another tab whose list shows the uploaded event
 * may have added that key while this tab's list still shows the local id.
 */
function keysNow(ev: CalendarEvent): string[] {
  const keys = calEventFiredKeys(ev, clientIdOf);
  if (ev.id < 0) {
    const serverId = offline.serverIdOf(ev.id);
    if (serverId !== null && serverId > 0) keys.push(...calEventFiredKeys({ ...ev, id: serverId, clientId: null }, () => null));
  }
  return keys;
}

/** Takes a claimed reminder's keys out of the shown set: the claimed ones and every identity the device knows for that event. */
function letGo(h: HeldReminder, list: readonly CalendarEvent[]): void {
  h.state = 'released';
  const keys = new Set(h.keys);
  for (const ev of [h.event, ...list]) {
    const now = keysNow(ev);
    if (now.some((key) => keys.has(key))) for (const key of now) keys.add(key);
  }
  releaseCalEventFired(h.userId, [...keys], todayIso());
}
