/**
 * Habit reminders as system notifications (WP-8), scheduled on the phone with
 * @capacitor/local-notifications so they fire while the app is closed.
 *
 * Plan: for every active habit with a reminder, one notification per day for the next
 * REMINDER_HORIZON_DAYS days at the habit's time - except today's when the habit was already logged
 * today (the same rule as the desktop's GET /api/habits/reminders/due: a reminder is for a habit
 * not yet done today, whatever its frequency). The plan is re-made ("sync") whenever something it
 * depends on changes: login / logout, the reminders setting, the language, the core's
 * `habits-changed` event, a habit logged or un-logged (mobile/host wraps the transport), the app
 * coming back to the foreground, a tapped notification, the unlock of a locked session, and the
 * phone's "show names in notifications" setting. Every successful sync replaces ALL pending notifications of
 * the app, so stale ones never survive - with one exception for calendar events (below: "a reminder that
 * Android delivers late"); a sync that cannot read the habits because the session is
 * LOCKED (423 - the usual state when the app comes back with "lock when I leave the app" on)
 * keeps the plan: the reminders must go on firing while the app is closed and locked.
 * A phone that does not open the app for two weeks stops reminding until it is opened again - the
 * honest limit of one-shot notifications (the plugin's repeating schedules cannot skip a day).
 *
 * Android rules honoured here:
 *  - inexact alarms only: `isExactNotification: false` on every notification (the plugin would
 *    otherwise open the "Alarms & reminders" settings screen on Android 12+); the manifest removes
 *    SCHEDULE_EXACT_ALARM. A reminder may arrive a few minutes late - the settings card says so;
 *  - Android 7.0 / 7.1 (minSdk 24) has no notification channels: the plugin answers createChannel with
 *    "not available" there (`isChannelUnavailable`), the sync goes on without a channel (a notification
 *    needs none below Android 8 and its channelId is ignored); any other channel failure fails the sync;
 *  - after a reboot the plugin's BOOT_COMPLETED receiver re-arms the pending notifications itself
 *    (LocalNotificationRestoreReceiver; RECEIVE_BOOT_COMPLETED stays in the manifest);
 *  - Android 13+: POST_NOTIFICATIONS is asked from the Reminders card (`requestPermission`), never
 *    at start-up; without it nothing is scheduled and the in-app polling of useReminders shows the
 *    reminders as toasts while the app is open;
 *  - privacy: the text is generic ("Time for one of your habits.") unless the user turned on "Show
 *    names in notifications"; the channel is public, so the generic text is readable on the
 *    lock screen and the named one only when the user chose it.
 *
 * iOS (`os: 'ios'`, docs/APPLE-PLAN.md WP-A2; checked against the plugin's own iOS source,
 * node_modules/@capacitor/local-notifications/ios/Sources/LocalNotificationsPlugin, 8.3.1) differs
 * in three places, each behind that one switch - the Android calls are exactly what they were:
 *  - no notification channels: `createChannel` is `call.unimplemented()` there and REJECTS, so it
 *    is not called at all (calling it would fail every sync before anything was scheduled);
 *  - at most 64 pending notifications per app - the system keeps the soonest ones and drops the
 *    rest without an error - so the plan is cut at IOS_MAX_SCHEDULED_REMINDERS (the nearest first,
 *    as always: many habits shorten the horizon instead of losing tomorrow's reminders);
 *  - the Android-only fields (channel, small icon, exact / idle flags) are left out of the
 *    notification: the iOS plugin never reads them, and it keeps the whole object it was given.
 * The permission flow needs no branch: `checkPermissions` answers 'prompt' until the user was
 * asked and `requestPermissions` shows the system alert - from the Reminders card, as on Android
 * (the plan is only scheduled once the answer is 'granted', so `schedule` never asks by itself).
 * There is no boot receiver on iOS and none is needed: pending requests survive a restart.
 * While the app is in the FOREGROUND, the iOS plugin shows a notification as a banner, in the list,
 * with sound and badge (LocalNotificationsHandler.swift `willPresent`: no `presentationOptions` in
 * capacitor.config.ts and no per-notification `foreground` / `silent` flag here, so the default
 * [.badge, .sound, .banner, .list] applies) - the same for habits and events.
 *
 * CALENDAR EVENTS (the calendar's "reminder about the event": a week, 3 days, a day or an hour before)
 * are planned by THIS scheduler too - a second one would be wiped by this one's "cancel all" and wipe
 * the habits in turn. One notification per event, at `calendarEventReminderMoment` (shared rule), only
 * when that moment is in the future, within CAL_EVENT_REMINDER_HORIZON_DAYS, and later than the
 * event's last save (`updatedAt`: a moment that had already passed when the event was saved is never
 * sent - the event form says so). The events of today to today + 35 days are read through the
 * offline-aware api (`loadCalendarEvents`), so an event written without a connection is planned too.
 *  - ids: from CAL_EVENT_ID_BASE for a server id, from CAL_EVENT_LOCAL_ID_BASE for a local negative id
 *    (`calEventNotificationId`) - far above every habit id (habitId * 100 + dayOffset);
 *  - the phone's limit is shared: the nearest event reminders get a reserved share (50 of 200 on
 *    Android, 20 of 60 on iOS), the habits the rest; slots the events do not use go back to the
 *    habits (`mergeReminderPlans`) - without events the plan is exactly the habit plan of before;
 *  - Android: their own channel EVENT_REMINDER_CHANNEL_ID next to the habits' one (same importance
 *    and visibility, so the person can mute either alone); iOS: no channel, as for habits;
 *  - the text: the event's own title and a generic sentence with the date and the time; the event's
 *    name only when "show names" is on; the description never; `extra` holds the id, the date and the
 *    moment the reminder is planned for (ms) only;
 *  - "not known yet" is not "no": while the events cannot be read (the server's capability not known
 *    yet, a failed or locked read) the event notifications already planned STAY, the habits are
 *    planned again beside them; only a successful read (or a server known to lack calendar events,
 *    which reads as an empty list) replaces them. An offline answer that lists only events with a
 *    change waiting on this device (`CalendarEventsAnswer` `deviceOnly`: when that happens is said
 *    there) plans those and keeps the server events' reminders it does not list - except those of the
 *    events this device itself deleted or moved (a change of them waits here). A lost session (401)
 *    cancels everything, as before;
 *  - a tap opens the calendar at the event's month (`onCalEventTap`; the host decides).
 * An event whose id changed (the local negative id became the server's after the upload) is planned
 * under the new id at the next sync, and the "cancel all, then plan" below never leaves the old one.
 *
 * A reminder that Android delivers late (read in the plugin's own source, @capacitor/local-notifications
 * 8.3.1, android/src/main/kotlin/com/capacitorjs/plugins/localnotifications and ios/Sources/LocalNotificationsPlugin):
 *  - `isExactNotification: false` with `allowWhileIdle` is `AlarmManager.setAndAllowWhileIdle(RTC_WAKEUP, ...)`
 *    (LocalNotificationManager.kt `setExactIfPossible`): inexact - Android may deliver it minutes late, longer
 *    in Doze;
 *  - `getPending` (LocalNotificationsPlugin.kt) returns EVERY stored record, also those whose time has passed;
 *    a delivered one-shot stays stored (TimedNotificationPublisher.kt) until a tap or a dismiss from the
 *    shade removes it (a cancel only marks a passed record cancelled, see below; a restart deletes it then);
 *  - `cancel` (LocalNotificationManager.kt) first cancels the alarm, then keeps the record marked cancelled
 *    when its time has passed by the CLOCK (`isTriggered()`, whether it fired or not) and deletes it
 *    otherwise; it never removes a notification already in the shade. `schedule` of an id dismisses a
 *    visible notification of that id, and a one-shot whose `at` has passed is shown AT ONCE instead of
 *    being given to the alarm manager - so a passed moment is never scheduled here;
 *  - after a restart a one-shot whose time has passed is never armed again
 *    (LocalNotificationRestoreReceiver.kt): a reminder whose moment came while the phone was off is not
 *    shown - for habits and events alike;
 *  - iOS (`getPending`, LocalNotificationsHandler.swift `makePendingNotificationRequestJSObject`): only the
 *    requests the system still holds, each with `id`, `title`, `body` and `extra`; Android's
 *    `buildLocalNotificationPendingList` gives `id`, `title`, `body`, `schedule` and `extra`.
 * So "cancel everything not planned again" would kill an event's reminder that Android has not delivered
 * yet when the scheduler plans again after its moment (at every return to the app, every stored write,
 * every upload) - and an event has ONE reminder. Therefore a pending record of an event that IS the
 * reminder the current list would have planned - `overdueCalendarEventReminders`: `updatedAt < moment <=
 * now < start`, and the record's `extra.at` (the moment it was planned for), title and body equal what
 * would be written now - is left untouched: not cancelled, not scheduled again; it takes its slot of the
 * limit like the other kept ones. Any other record (an older version of the event, another language,
 * the other "show names" setting, no `extra.at`) is cancelled as before. On Android such a record may be
 * one that already fired and lies in the storage: keeping it changes nothing for what arrives, but it
 * still takes its slot of the limit until the event starts (with "a week before", up to a week; the
 * habits' share is that much smaller meanwhile, and nothing is ever planned past the limit). On the iPhone the set is
 * empty in practice (a passed request is not pending there). The habits' records are not part of this:
 * a habit's passed reminder is cancelled as always (its next day is planned).
 */
import type { LocalNotificationSchema, LocalNotificationsPlugin, PendingLocalNotificationSchema } from '@capacitor/local-notifications';
import { calendarEventReminderMoment, isCalendarEventDate, isCalendarEventTime } from '@shared/calendar-events';
import { monthViewContaining, type CalendarSystem } from '@shared/calendars/month-view';
import type { CalendarEvent, Habit, HabitWithProgress } from '@shared/types';
import type { ApiTransport } from '@/api/client';
import { viewSearchParams } from '@/pages/CalendarPage';
import { navigableView } from '@/utils/calendar-years';
import type { PhoneOs } from './os';

export type LocalNotificationsLike = Pick<
  LocalNotificationsPlugin,
  'schedule' | 'cancel' | 'getPending' | 'createChannel' | 'checkPermissions' | 'requestPermissions' | 'addListener'
>;

export const REMINDER_CHANNEL_ID = 'habit-reminders';
/** How many days ahead one-shot notifications are planned. */
export const REMINDER_HORIZON_DAYS = 14;
/** Upper bound of pending notifications (Android allows 500 alarms per app; stay well below). */
export const MAX_SCHEDULED_REMINDERS = 200;
/**
 * The same bound on iOS, where the system keeps only the 64 soonest pending notifications of an
 * app and silently discards the others; a few are left free so that a sync racing a delivery
 * never reaches the cap.
 */
export const IOS_MAX_SCHEDULED_REMINDERS = 60;
/** Notification id: habitId * ID_STRIDE + dayOffset (dayOffset < ID_STRIDE). */
export const ID_STRIDE = 100;
/** Name of the monochrome launcher drawable used as the status-bar icon (android/app/src/main/res/drawable). */
export const REMINDER_SMALL_ICON = 'ic_launcher_monochrome';
/** Debounce of event-driven re-syncs (a burst of habit edits becomes one sync). */
export const DEFAULT_RESYNC_DEBOUNCE_MS = 300;

/** Android channel of the calendar events' reminders (created next to REMINDER_CHANNEL_ID). */
export const EVENT_REMINDER_CHANNEL_ID = 'event-reminders';
/** How many days ahead an event's reminder moment may be to be planned now. */
export const CAL_EVENT_REMINDER_HORIZON_DAYS = 28;
/**
 * Notification id of an event with a server id: CAL_EVENT_ID_BASE + id (ids 1 .. 99,999,999). A habit's
 * id is habitId * ID_STRIDE + dayOffset, below CAL_EVENT_ID_BASE for every habit id under 10,000,000.
 */
export const CAL_EVENT_ID_BASE = 1_000_000_000;
/** Notification id of an event written on this device (local negative id L): CAL_EVENT_LOCAL_ID_BASE + |L|. */
export const CAL_EVENT_LOCAL_ID_BASE = 1_100_000_000;
/** The largest id both plugins accept (a Java int; iOS keeps it as a string, the Android side as an int). */
const MAX_NOTIFICATION_ID = 2 ** 31 - 1;
/** Slots of MAX_SCHEDULED_REMINDERS kept for the nearest event reminders (unused ones go to the habits). */
export const CAL_EVENT_RESERVED_REMINDERS = 50;
/** The same share of IOS_MAX_SCHEDULED_REMINDERS. */
export const IOS_CAL_EVENT_RESERVED_REMINDERS = 20;

export type NotificationPermission = 'granted' | 'denied' | 'prompt';

export interface ReminderTexts {
  title: string;
  genericBody: string;
  namedBody: (habitName: string) => string;
  channelName: string;
  channelDescription: string;
}

/**
 * The texts of an event's reminder in the current language. `date` and `time` are the event's own
 * civil date (YYYY-MM-DD) and start (HH:MM): the host writes them the way the language does.
 */
export interface CalEventReminderTexts {
  title: string;
  genericBody: (date: string, time: string) => string;
  namedBody: (name: string, date: string, time: string) => string;
  channelName: string;
  channelDescription: string;
}

/** One planned habit reminder. */
export interface HabitReminderPlan {
  kind: 'habit';
  id: number;
  habitId: number;
  at: Date;
  title: string;
  body: string;
}

/** One planned reminder of a calendar event. */
export interface CalEventReminderPlan {
  kind: 'calEvent';
  id: number;
  /** The event's id as the events read gave it (negative: written on this device, not uploaded yet). */
  calEventId: number;
  /** The event's civil date (the tap opens its month). */
  date: string;
  at: Date;
  title: string;
  body: string;
}

export type ReminderPlan = HabitReminderPlan | CalEventReminderPlan;

export interface PlanInput {
  habits: readonly Habit[];
  /** Ids of the habits with a log for today (their reminder of today is skipped). */
  loggedToday: ReadonlySet<number>;
  now: Date;
  showNames: boolean;
  texts: Pick<ReminderTexts, 'title' | 'genericBody' | 'namedBody'>;
  horizonDays?: number;
  maxScheduled?: number;
}

const HHMM = /^([01]\d|2[0-3]):([0-5]\d)$/;

export function reminderNotificationId(habitId: number, dayOffset: number): number {
  return habitId * ID_STRIDE + dayOffset;
}

/** Local date of `now` shifted by `dayOffset` days, at `hh:mm` (local time; DST handled by Date). */
export function reminderMoment(now: Date, dayOffset: number, reminderTime: string): Date | null {
  const match = HHMM.exec(reminderTime);
  if (!match) return null;
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() + dayOffset, Number(match[1]), Number(match[2]), 0, 0);
}

/** The notifications to schedule (pure; see the module comment for the rule). */
export function planReminders(input: PlanInput): HabitReminderPlan[] {
  const horizon = Math.max(1, Math.min(ID_STRIDE, input.horizonDays ?? REMINDER_HORIZON_DAYS));
  const limit = Math.max(0, input.maxScheduled ?? MAX_SCHEDULED_REMINDERS);
  const plans: HabitReminderPlan[] = [];
  for (const habit of input.habits) {
    if (habit.isArchived || !habit.reminderEnabled || !habit.reminderTime) continue;
    const body = input.showNames ? input.texts.namedBody(habit.name) : input.texts.genericBody;
    for (let dayOffset = 0; dayOffset < horizon; dayOffset++) {
      const at = reminderMoment(input.now, dayOffset, habit.reminderTime);
      if (!at) break;
      if (at.getTime() <= input.now.getTime()) continue;
      if (dayOffset === 0 && input.loggedToday.has(habit.id)) continue;
      plans.push({ kind: 'habit', id: reminderNotificationId(habit.id, dayOffset), habitId: habit.id, at, title: input.texts.title, body });
    }
  }
  // The nearest ones matter most: when there are too many, the farthest days are dropped.
  plans.sort(byMoment);
  return plans.slice(0, limit);
}

/** Nearest first; the id decides between two reminders at the same moment. */
function byMoment(a: ReminderPlan, b: ReminderPlan): number {
  return a.at.getTime() - b.at.getTime() || a.id - b.id;
}

/**
 * The notification id of an event's reminder (see the two bases), or null for an id outside both
 * ranges: such an event gets no notification rather than one that could replace another.
 */
export function calEventNotificationId(calEventId: number): number | null {
  if (!Number.isSafeInteger(calEventId) || calEventId === 0) return null;
  if (calEventId > 0) return calEventId < CAL_EVENT_LOCAL_ID_BASE - CAL_EVENT_ID_BASE ? CAL_EVENT_ID_BASE + calEventId : null;
  const id = CAL_EVENT_LOCAL_ID_BASE - calEventId;
  return id <= MAX_NOTIFICATION_ID ? id : null;
}

/** True for a notification id of a calendar event (both ranges); false for every habit id. */
export function isCalEventNotificationId(id: number): boolean {
  return id >= CAL_EVENT_ID_BASE;
}

export interface CalEventPlanInput {
  /** The events of the reminder window (today to today + 35 days), as the events read answered. */
  events: readonly CalendarEvent[];
  now: Date;
  /** The phone's "show names in notifications": the event's name in the text. */
  showNames: boolean;
  texts: Pick<CalEventReminderTexts, 'title' | 'genericBody' | 'namedBody'>;
  horizonDays?: number;
}

/** The start of an event in the device's zone (the moment's own construction), or null when invalid. */
function eventStart(ev: Pick<CalendarEvent, 'date' | 'startTime'>): Date | null {
  if (!isCalendarEventDate(ev.date) || !isCalendarEventTime(ev.startTime)) return null;
  const [y, m, d] = ev.date.split('-').map(Number);
  const [hh, mm] = ev.startTime.split(':').map(Number);
  return new Date(y, m - 1, d, hh, mm);
}

/**
 * The reminders that planCalendarEventReminders planned before their moment and would plan no more only
 * because the moment has passed: one per event with `updatedAt < moment <= now < start` (the planning
 * rule with "in the future" replaced by "the event has not started"), with exactly the plan's id and
 * texts; pure. "none", an invalid event and an id outside the ranges give nothing. The scheduler leaves a
 * pending record that IS such a plan untouched (see the module comment: Android may deliver it late).
 */
export function overdueCalendarEventReminders(input: Omit<CalEventPlanInput, 'horizonDays'>): CalEventReminderPlan[] {
  const now = input.now.getTime();
  const plans: CalEventReminderPlan[] = [];
  for (const ev of input.events) {
    const at = calendarEventReminderMoment(ev);
    const start = eventStart(ev);
    if (!at || !start) continue;
    const moment = at.getTime();
    if (moment > now || now >= start.getTime()) continue;
    if (!(moment > Date.parse(ev.updatedAt))) continue;
    const id = calEventNotificationId(ev.id);
    if (id === null) continue;
    plans.push(calEventPlan(ev, id, at, input));
  }
  return plans;
}

/** One event's plan (the texts as the scheduler writes them: the name only with `showNames`, the description never). */
function calEventPlan(ev: CalendarEvent, id: number, at: Date, input: Pick<CalEventPlanInput, 'showNames' | 'texts'>): CalEventReminderPlan {
  const body = input.showNames ? input.texts.namedBody(ev.name, ev.date, ev.startTime) : input.texts.genericBody(ev.date, ev.startTime);
  return { kind: 'calEvent', id, calEventId: ev.id, date: ev.date, at, title: input.texts.title, body };
}

/**
 * True when the pending record is exactly `plan`: the moment it was planned for (`extra.at`, ms), its
 * title and its body equal the plan's. A record without that moment (planned by an older version) is not.
 */
function isRecordOf(record: PendingLocalNotificationSchema, plan: CalEventReminderPlan): boolean {
  const extra: unknown = record.extra;
  const plannedAt = typeof extra === 'object' && extra !== null ? (extra as { at?: unknown }).at : undefined;
  return record.id === plan.id && plannedAt === plan.at.getTime() && record.title === plan.title && record.body === plan.body;
}

/**
 * One notification per event whose reminder moment is in the future (after `now`), at most
 * `horizonDays` ahead, later than the event's last save (`updatedAt`) and before its start; pure,
 * sorted nearest first. "none", an invalid event and an id outside the ranges give nothing. The text
 * names the event only with `showNames`; the description is never used.
 */
export function planCalendarEventReminders(input: CalEventPlanInput): CalEventReminderPlan[] {
  const now = input.now.getTime();
  const horizonEnd = now + Math.max(0, input.horizonDays ?? CAL_EVENT_REMINDER_HORIZON_DAYS) * 86_400_000;
  const plans: CalEventReminderPlan[] = [];
  for (const ev of input.events) {
    const at = calendarEventReminderMoment(ev);
    const start = eventStart(ev);
    if (!at || !start) continue;
    const moment = at.getTime();
    if (moment <= now || moment > horizonEnd || moment >= start.getTime()) continue;
    // Saved after the moment had passed (or a version that cannot be read): never sent.
    const savedAt = Date.parse(ev.updatedAt);
    if (!(moment > savedAt)) continue;
    const id = calEventNotificationId(ev.id);
    if (id === null) continue;
    plans.push(calEventPlan(ev, id, at, input));
  }
  plans.sort(byMoment);
  return plans;
}

/** The share of the phone's limit kept for event reminders (see the two constants). */
export function calEventReminderReserve(os?: PhoneOs): number {
  return os === 'ios' ? IOS_CAL_EVENT_RESERVED_REMINDERS : CAL_EVENT_RESERVED_REMINDERS;
}

/**
 * Habits and events under one limit: the nearest event plans up to `reserve`, then the nearest habit
 * plans up to what is left, then the next events in the slots the habits left free; sorted nearest
 * first. Without events the result is the habit plan itself (cut at `cap`).
 */
export function mergeReminderPlans(habitPlans: readonly ReminderPlan[], eventPlans: readonly ReminderPlan[], cap: number, reserve: number): ReminderPlan[] {
  const limit = Math.max(0, cap);
  const events = [...eventPlans].sort(byMoment);
  const habits = [...habitPlans].sort(byMoment);
  const reserved = events.slice(0, Math.min(Math.max(0, reserve), limit));
  const habitsTaken = habits.slice(0, limit - reserved.length);
  const more = events.slice(reserved.length, reserved.length + (limit - reserved.length - habitsTaken.length));
  return [...reserved, ...habitsTaken, ...more].sort(byMoment);
}

/** How many pending notifications the phone may hold (see the two constants). */
export function maxScheduledReminders(os?: PhoneOs): number {
  return os === 'ios' ? IOS_MAX_SCHEDULED_REMINDERS : MAX_SCHEDULED_REMINDERS;
}

/**
 * The plugin's shape of one planned reminder (Android's by default; iOS without the Android-only fields).
 * An event's reminder goes to `eventChannelId` (default EVENT_REMINDER_CHANNEL_ID) and carries its id, its
 * date and the moment it is planned for (ms; a later re-plan recognises it by that) in `extra` - nothing
 * else of the event.
 */
export function toLocalNotification(plan: ReminderPlan, os?: PhoneOs, eventChannelId: string = EVENT_REMINDER_CHANNEL_ID): LocalNotificationSchema {
  const extra = plan.kind === 'calEvent' ? { calEventId: plan.calEventId, date: plan.date, at: plan.at.getTime() } : { habitId: plan.habitId };
  if (os === 'ios') {
    return { id: plan.id, title: plan.title, body: plan.body, schedule: { at: plan.at }, extra };
  }
  return {
    id: plan.id,
    title: plan.title,
    body: plan.body,
    schedule: { at: plan.at, allowWhileIdle: true },
    channelId: plan.kind === 'calEvent' ? eventChannelId : REMINDER_CHANNEL_ID,
    smallIcon: REMINDER_SMALL_ICON,
    extra,
    isExactNotification: false,
  };
}

/**
 * True for the plugin's own "not available on this Android" answer to createChannel: below Android 8
 * NotificationChannelManager.kt answers `call.unavailable()` (PluginCall.java: reject("not available",
 * "UNAVAILABLE")), and the Android bridge (native-bridge.js `returnResult`) rejects the promise with a
 * Capacitor.Exception carrying that code (@capacitor/core `ExceptionCode.Unavailable` = 'UNAVAILABLE').
 */
export function isChannelUnavailable(error: unknown): boolean {
  return typeof error === 'object' && error !== null && (error as { code?: unknown }).code === 'UNAVAILABLE';
}

/** The plugin's permission state as the three answers the UI knows. */
export function toNotificationPermission(state: string): NotificationPermission {
  if (state === 'granted') return 'granted';
  if (state === 'denied') return 'denied';
  return 'prompt';
}

/** Ids of the habits whose progress for today shows a log. */
export function loggedTodayOf(progress: readonly HabitWithProgress[]): Set<number> {
  const logged = new Set<number>();
  for (const item of progress) if (item.today) logged.add(item.habit.id);
  return logged;
}

/**
 * What the events read gave the scheduler: the events (a whole answer: it replaces the planned event
 * reminders), null (not known yet: they stay), or a device-only answer (`deviceOnly`). The loader
 * (mobile/platform/index.ts) calls an answer device-only when the offline read marked it partial and
 * every event it lists is one with a change waiting on this device - which happens in two ways: no
 * cached answer of the server of the last 7 days (only the device's own changes are known), or, from the
 * second day without a connection on, a cached answer that no longer lists any event of the server in
 * the window (the window moved past it, or this device deleted or moved those events). The device's
 * own events are planned from it, and the reminder of a SERVER event it does not list stays - unless
 * this device has a change of that event waiting (`changedHere`, asked with the event's id: the engine's
 * exact `hasPending`): such an event was deleted here or moved out of the window, and its reminder goes.
 * Without `changedHere` no event counts as changed here.
 */
export type CalendarEventsAnswer =
  | readonly CalendarEvent[]
  | { deviceOnly: true; events: readonly CalendarEvent[]; changedHere?: (calEventId: number) => boolean }
  | null;

export interface SyncOptions {
  /** The account's "Show reminders" setting (habits and calendar events) together with "a session exists". */
  enabled: boolean;
  /** The phone's "Show names in notifications" setting (stored as showHabitNames): the habit's or the event's name in the text. */
  showNames: boolean;
}

export interface SyncResult {
  /** Pending notifications after this sync ('kept': the ones of the previous plan). */
  scheduled: number;
  reason: 'scheduled' | 'disabled' | 'no-permission' | 'kept' | 'failed';
}

export interface ReminderSchedulerDeps {
  plugin: LocalNotificationsLike;
  /** The active habits of the signed-in account (rejects without a session, and while it is locked). */
  loadHabits: () => Promise<Habit[]>;
  /** Today's progress (which habits were logged today). */
  loadProgress: () => Promise<HabitWithProgress[]>;
  /**
   * Whether a load failure means "there is no session any more" (a 401): only then is the plan
   * cancelled. Every other failure - the session is LOCKED (423: the app was left with "lock when
   * I leave the app" on, or the auto-lock fired), the core busy - keeps the plan made while the
   * diary was unlocked: it is still right, and the next successful sync replaces it. Without this
   * no failure cancels anything.
   */
  isSessionGone?: (error: unknown) => boolean;
  /** The texts in the current language (read at every sync: the language may have changed). */
  texts: () => ReminderTexts;
  /**
   * The calendar events of the reminder window (today to today + 35 days), or null while it is not
   * known whether the server has calendar events (its info has not arrived): the event notifications
   * already planned then stay, as after a failed read. A server known to lack them answers []. Without
   * this dependency no event is planned (and none is kept).
   */
  loadCalendarEvents?: () => Promise<CalendarEventsAnswer>;
  /** The texts of an event's reminder; with them (and not on iOS) the second Android channel is created. */
  calEventTexts?: () => CalEventReminderTexts;
  /** What happens when the user taps a notification (default: nothing; the host navigates). */
  onTap?: (habitId: number | null) => void;
  /** A tap on an event's reminder (instead of `onTap`): the host opens the calendar at the event's month. */
  onCalEventTap?: (target: { calEventId: number; date: string }) => void;
  now?: () => Date;
  horizonDays?: number;
  resyncDebounceMs?: number;
  log?: (message: string, error?: unknown) => void;
  /** The phone (mobile/platform/os.ts); default Android. iOS: no channel, 60 pending at most (module comment). */
  os?: PhoneOs;
}

export interface ReminderScheduler {
  /** Re-plans everything with these options; runs are serialised. */
  sync(options: SyncOptions): Promise<SyncResult>;
  /** Re-plans with the last options (debounced); nothing happens before the first `sync`. */
  resync(): void;
  /** Cancels every pending notification of the app. */
  cancelAll(): Promise<void>;
  permission(): Promise<NotificationPermission>;
  /** Asks the system (Android 13+ shows the dialog); resolves with the new state. */
  requestPermission(): Promise<NotificationPermission>;
  /** Starts listening for taps; returns the function that stops. */
  start(): () => void;
}

export function createReminderScheduler(deps: ReminderSchedulerDeps): ReminderScheduler {
  const now = deps.now ?? (() => new Date());
  const log = deps.log ?? ((message: string, error?: unknown) => console.warn(`[mobile] reminders: ${message}`, error ?? ''));
  const debounceMs = deps.resyncDebounceMs ?? DEFAULT_RESYNC_DEBOUNCE_MS;
  let chain: Promise<unknown> = Promise.resolve();
  let lastOptions: SyncOptions | null = null;
  let resyncTimer: ReturnType<typeof setTimeout> | null = null;

  async function pendingIds(): Promise<number[]> {
    const { notifications } = await deps.plugin.getPending();
    return (notifications as PendingLocalNotificationSchema[]).map((n) => n.id);
  }

  async function cancelIds(ids: readonly number[]): Promise<void> {
    if (ids.length === 0) return;
    await deps.plugin.cancel({ notifications: ids.map((id) => ({ id })) });
  }

  async function cancelAll(): Promise<void> {
    await cancelIds(await pendingIds());
  }

  async function ensureChannel(): Promise<void> {
    const texts = deps.texts();
    // createChannel is idempotent; the name and description follow the current language.
    try {
      await deps.plugin.createChannel({
        id: REMINDER_CHANNEL_ID,
        name: texts.channelName,
        description: texts.channelDescription,
        importance: 4,
        visibility: 1,
        vibration: true,
      });
    } catch (e) {
      // Android 7.0 / 7.1 (minSdk 24): channels exist from Android 8, and a notification needs none
      // below it (its channelId is ignored). Any other failure fails the sync, as always.
      if (!isChannelUnavailable(e)) throw e;
    }
  }

  /**
   * The events' own channel, created after the habits' one and with the same settings. Android's
   * createNotificationChannel on an existing id only renames it (name and description follow the
   * language); the person's own choices for the channel stay (read in the plugin's
   * NotificationChannelManager.kt, 8.3.1). When it cannot be created, the habits are not touched and
   * the events go to the habits' channel for this sync. Returns the channel the events use.
   */
  async function ensureEventChannel(texts: CalEventReminderTexts): Promise<string> {
    try {
      await deps.plugin.createChannel({
        id: EVENT_REMINDER_CHANNEL_ID,
        name: texts.channelName,
        description: texts.channelDescription,
        importance: 4,
        visibility: 1,
        vibration: true,
      });
      return EVENT_REMINDER_CHANNEL_ID;
    } catch (e) {
      // Android 7: no channels at all (see ensureChannel); the notification is the same as elsewhere.
      if (isChannelUnavailable(e)) return EVENT_REMINDER_CHANNEL_ID;
      log('the event reminders channel could not be created - the habit reminders channel is used', e);
      return REMINDER_CHANNEL_ID;
    }
  }

  type EventsRead = { ok: true; events: CalendarEventsAnswer } | { ok: false; error: unknown };

  /** The events read, never thrown: a failure is part of the answer. */
  function readEvents(): Promise<EventsRead> {
    if (!deps.loadCalendarEvents) return Promise.resolve({ ok: true, events: [] });
    try {
      return deps.loadCalendarEvents().then(
        (events): EventsRead => ({ ok: true, events }),
        (error: unknown): EventsRead => ({ ok: false, error }),
      );
    } catch (error) {
      return Promise.resolve({ ok: false, error });
    }
  }

  async function run(options: SyncOptions): Promise<SyncResult> {
    try {
      if (!options.enabled) {
        await cancelAll();
        return { scheduled: 0, reason: 'disabled' };
      }
      const permission = toNotificationPermission((await deps.plugin.checkPermissions()).display);
      if (permission !== 'granted') {
        await cancelAll();
        return { scheduled: 0, reason: 'no-permission' };
      }
      let habits: Habit[];
      let progress: HabitWithProgress[];
      // Read beside the habits; its failure never fails the habits (see the module comment).
      const eventsRead = readEvents();
      try {
        [habits, progress] = await Promise.all([deps.loadHabits(), deps.loadProgress()]);
      } catch (e) {
        if (deps.isSessionGone?.(e)) {
          // No session any more: nothing to plan from, and nothing stale may stay.
          log('no session - pending reminders cancelled', e);
          await cancelAll();
          return { scheduled: 0, reason: 'failed' };
        }
        // Locked (423), the core busy...: the plan made while the diary was unlocked stays. The
        // app re-plans after the unlock (useReminders follows the lock state).
        const kept = (await pendingIds()).length;
        log(`the habits could not be loaded - the ${kept} pending reminders are kept`, e);
        return { scheduled: kept, reason: 'kept' };
      }
      const events = await eventsRead;
      if (!events.ok && deps.isSessionGone?.(events.error)) {
        log('no session - pending reminders cancelled', events.error);
        await cancelAll();
        return { scheduled: 0, reason: 'failed' };
      }
      if (!events.ok) log('the calendar events could not be loaded - their pending reminders are kept', events.error);
      const at = now();
      const cap = maxScheduledReminders(deps.os);
      const pendingRecords = (await deps.plugin.getPending()).notifications as PendingLocalNotificationSchema[];
      const pending = pendingRecords.map((n) => n.id);
      const answer = events.ok ? events.events : null;
      const deviceOnly = answer !== null && 'deviceOnly' in answer;
      const listed: readonly CalendarEvent[] | null = answer === null ? null : 'deviceOnly' in answer ? answer.events : answer;
      // Not known (null) or failed: the event notifications already planned stay and take their slots.
      // Device-only: the server events' ones it does not list stay, unless this device changed that event.
      const listedIds = new Set((listed ?? []).map((ev) => calEventNotificationId(ev.id)));
      const changedHere = answer !== null && 'deviceOnly' in answer ? answer.changedHere : undefined;
      const keptEventIds: number[] =
        listed === null
          ? pending.filter(isCalEventNotificationId)
          : deviceOnly
            ? pending.filter(
                (id) => id >= CAL_EVENT_ID_BASE && id < CAL_EVENT_LOCAL_ID_BASE && !listedIds.has(id) && !changedHere?.(id - CAL_EVENT_ID_BASE),
              )
            : [];
      const eventTexts = deps.calEventTexts?.();
      // A listed event's reminder whose moment has passed while the event has not started, still pending
      // exactly as it was planned (Android may deliver it late, or keep it after delivering): left
      // untouched (module comment). Events only; the habits' records are cancelled as always.
      if (listed !== null && eventTexts) {
        const overdue = overdueCalendarEventReminders({ events: listed, now: at, showNames: options.showNames, texts: eventTexts });
        for (const record of pendingRecords) {
          if (overdue.some((plan) => isRecordOf(record, plan))) keptEventIds.push(record.id);
        }
      }
      const habitPlans = planReminders({
        habits,
        loggedToday: loggedTodayOf(progress),
        now: at,
        showNames: options.showNames,
        texts: deps.texts(),
        horizonDays: deps.horizonDays,
        maxScheduled: Math.max(0, cap - keptEventIds.length),
      });
      const eventPlans =
        listed !== null && eventTexts
          ? planCalendarEventReminders({ events: listed, now: at, showNames: options.showNames, texts: eventTexts })
          : [];
      const plans = mergeReminderPlans(habitPlans, eventPlans, cap - keptEventIds.length, calEventReminderReserve(deps.os));
      // iOS has no notification channels (the plugin rejects the call there).
      let eventChannel = EVENT_REMINDER_CHANNEL_ID;
      if (deps.os !== 'ios') {
        await ensureChannel();
        if (eventTexts) eventChannel = await ensureEventChannel(eventTexts);
      }
      const kept = new Set(keptEventIds);
      await cancelIds(pending.filter((id) => !kept.has(id)));
      if (plans.length > 0) await deps.plugin.schedule({ notifications: plans.map((plan) => toLocalNotification(plan, deps.os, eventChannel)) });
      return { scheduled: plans.length + keptEventIds.length, reason: 'scheduled' };
    } catch (e) {
      log('sync failed', e);
      return { scheduled: 0, reason: 'failed' };
    }
  }

  function sync(options: SyncOptions): Promise<SyncResult> {
    lastOptions = options;
    const next = chain.then(() => run(options));
    chain = next.catch(() => undefined);
    return next;
  }

  function resync(): void {
    if (!lastOptions) return;
    if (resyncTimer !== null) clearTimeout(resyncTimer);
    resyncTimer = setTimeout(() => {
      resyncTimer = null;
      if (lastOptions) void sync(lastOptions);
    }, debounceMs);
  }

  return {
    sync,
    resync,
    cancelAll,
    async permission() {
      return toNotificationPermission((await deps.plugin.checkPermissions()).display);
    },
    async requestPermission() {
      const state = toNotificationPermission((await deps.plugin.requestPermissions()).display);
      if (state === 'granted') resync();
      return state;
    },
    start() {
      const handle = deps.plugin.addListener('localNotificationActionPerformed', (action) => {
        const extra = (action.notification?.extra ?? null) as { habitId?: unknown; calEventId?: unknown; date?: unknown } | null;
        const calEventId = extra?.calEventId;
        const date = extra?.date;
        if (typeof calEventId === 'number' && Number.isSafeInteger(calEventId) && isCalendarEventDate(date)) {
          deps.onCalEventTap?.({ calEventId, date });
        } else {
          const habitId = typeof extra?.habitId === 'number' ? extra.habitId : null;
          deps.onTap?.(habitId);
        }
        // The tapped one is gone from the shade; the plan is refreshed (today's may now be done).
        resync();
      });
      return () => {
        if (resyncTimer !== null) clearTimeout(resyncTimer);
        resyncTimer = null;
        void handle.then((h) => h.remove()).catch(() => undefined);
      };
    },
  };
}

/** The API calls that log or un-log a habit: PUT /api/habits/logs, DELETE /api/habits/:id/logs/:date. */
const HABIT_LOG_CALL = /^\/api\/habits\/(?:logs$|\d+\/logs\/)/;

/**
 * Wraps the API transport so that every successful call that logged or un-logged a habit triggers
 * `onLogged` (the scheduler then drops today's reminder of a habit done today, or brings it back).
 * The narrower observer; `observeHabitChanges` below is what the platform installs.
 */
export function observeHabitLogs(transport: ApiTransport, onLogged: () => void): ApiTransport {
  return async (url, init) => {
    const response = await transport(url, init);
    const method = (init.method ?? 'GET').toUpperCase();
    if ((method === 'PUT' || method === 'DELETE') && response.ok) {
      const path = new URL(url, 'http://localhost').pathname;
      if (HABIT_LOG_CALL.test(path)) onLogged();
    }
    return response;
  };
}

/** Methods that change nothing. */
const SAFE_METHODS: ReadonlySet<string> = new Set(['GET', 'HEAD', 'OPTIONS']);

/** The offline mode's replay route (server/src/routes/sync.ts, hosted only). */
const SYNC_OP_PATH = '/api/sync/op';

/** POST /api/calendar/events, PUT and DELETE /api/calendar/events/:id (also mobile/core/boot.ts). */
const CALENDAR_EVENTS_PATH = /^\/api\/calendar\/events(?:\/[^/]+)?$/;

/**
 * True for a request after which the reminders must be planned again: a successful (2xx)
 * non-read request on the habits (create, edit, archive, delete, log, un-log) or on a calendar event
 * (create, edit, delete under /api/calendar/events), a restore, the demo seed, or saved diary
 * settings (the reminder preferences live there). The same rule as the core's
 * `habits-changed` event (mobile/core/boot.ts `changesHabits`), so that the server-mode app - whose
 * server posts no events - re-plans exactly when the local-core app does.
 *
 * Plus, for the automatic offline mode (docs/android-tasks/OFFLINE-DESIGN.md E13 and section 7): a
 * successful `POST /api/sync/op` - the replay of a change written without a connection, which may be
 * a habit create / edit / archive, a log or a settings patch. The operation itself is encrypted in
 * the outbox, so every acknowledged one re-plans; the scheduler's debounce folds a whole replay into
 * one sync. Only the hosted server has this route (the local core never answers it).
 */
export function changesHabits(method: string, path: string, status: number): boolean {
  if (status < 200 || status >= 300 || SAFE_METHODS.has(method.toUpperCase())) return false;
  const clean = path.split('?')[0].replace(/\/+$/, '');
  if (clean.startsWith('/api/habits')) return true;
  // A calendar event created, edited or deleted (its reminder moves with it).
  if (CALENDAR_EVENTS_PATH.test(clean)) return true;
  if (clean === SYNC_OP_PATH) return method.toUpperCase() === 'POST';
  return clean === '/api/backup/restore' || clean === '/api/settings/seed-demo' || clean === '/api/settings';
}

/**
 * Wraps the API transport so that every answer that `changesHabits` triggers `onChanged` (the
 * scheduler's debounced re-sync). A transport failure passes through untouched: nothing changed.
 */
export function observeHabitChanges(transport: ApiTransport, onChanged: () => void): ApiTransport {
  return async (url, init) => {
    const response = await transport(url, init);
    if (changesHabits(init.method ?? 'GET', new URL(url, 'http://localhost').pathname, response.status)) onChanged();
    return response;
  };
}

/**
 * Calls `onChange` whenever `read()` gives another value than it gave before (compared with ===), on
 * every notification of a store (`subscribe`). The platform follows the offline engine's data version
 * with it (an event written without a connection never reaches the transport, but its stored write
 * moves the version - reads do not, so the re-plan, which reads, makes no loop) and the server's
 * calendar-events capability (its info may arrive after the first plan). Returns the unsubscribe.
 */
export function followValue<T>(subscribe: (listener: () => void) => () => void, read: () => T, onChange: () => void): () => void {
  let seen = read();
  return subscribe(() => {
    const next = read();
    if (next === seen) return;
    seen = next;
    onChange();
  });
}

/**
 * Where a tap on an event's reminder leads: the calendar page (`calendarPath`, PATHS.calendar) at the month
 * that contains the event's date in `system` - the calendar the person reads (the host passes the stored
 * choice, `readStoredSystem`: Gregorian when nothing valid is stored or this device lacks that calendar).
 * The address is written by the page's own helpers (`monthViewContaining`, `viewSearchParams`), so the page
 * reads it back as that month: ?system=hebrew&year=5787&month=1. Gregorian, and a month the calendars
 * cannot lay out or the page would not show, give the plain ?year&month of the civil date, as before.
 */
export function calEventMonthPath(date: string, calendarPath = '/calendar', system: CalendarSystem = 'gregorian'): string {
  const gregorian = `${calendarPath}?year=${Number(date.slice(0, 4))}&month=${Number(date.slice(5, 7))}`;
  if (system === 'gregorian') return gregorian;
  try {
    const view = monthViewContaining(system, date);
    return navigableView(view) ? `${calendarPath}?${new URLSearchParams(viewSearchParams(view)).toString()}` : gregorian;
  } catch {
    return gregorian;
  }
}
