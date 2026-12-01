/**
 * The body of the form view of the window of a day (src/pages/calendar/CalendarDayDialog.tsx): adding or
 * editing one calendar event, modelled on HabitFormDialog. The fields come in the owner's order - the
 * name (required), the description, the start time (required), the end time (may stay empty), the
 * reminder choice (a week, 3 days, a day, an hour before, no reminder; it opens on "no reminder") - with
 * the live hints under the choice (the chosen moment is already past; the account's reminders are
 * switched off; on the computer and in the browser a reminder appears only while the diary is open or at
 * its next opening before the start; on the phone, after a "no" to notifications, the way to allow them).
 * Choosing a reminder asks for the permission to show notifications (calendarEventReminderChosen).
 *
 * The form is CONTROLLED: the draft, its errors and the server's refusal live in the window's state, so
 * that the discard step and the delete confirmation - other views of the same dialog, which unmount this
 * body - never lose what was typed. The footer (Cancel, Add event / Save, Delete event) belongs to the
 * Dialog and is drawn by the window; a hidden submit button here keeps Enter submitting from any field.
 *
 * Validation uses the ONE validator of an event (`checkCalendarEventInput`, shared/calendar-events.ts),
 * the same as the server and the offline sync, mapped to the form's own texts.
 * Texts: CALENDAR_EVENT_TEXTS ('calendar.event.*').
 */
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CALENDAR_EVENT_LIMITS, CALENDAR_EVENT_REMINDERS, calendarEventReminderMoment, checkCalendarEventInput, type ValidCalendarEventInput } from '@shared/calendar-events';
import type { CalendarEvent, CalendarEventReminder } from '@shared/types';
import { LiveRegion } from '@/components/a11y/LiveRegion';
import { Alert } from '@/components/ui/Alert';
import { Field } from '@/components/ui/Field';
import { TextArea } from '@/components/ui/TextArea';
import { TextInput } from '@/components/ui/TextInput';
import { TimeInput } from '@/components/forms/TimeInput';
import { T } from '@/constants/texts';
import { askPhoneNotificationPermission, getPhoneReminders, type PhoneNotificationPermission, type PhoneReminders } from '@/hooks/useReminders';
import { formatLongDate } from '@/utils/dates';
import { notificationsDeniedText } from '@/utils/notification-texts';
import { canAskForPageNotifications, isTauri, requestBrowserNotificationPermission } from '@/utils/platform';
import { CALENDAR_EVENT_TEXTS as CET } from './texts';

/** What the form holds while it is edited (the times are 'HH:MM' or '' as the time inputs give them). */
export interface CalendarEventDraft {
  name: string;
  description: string;
  startTime: string;
  endTime: string;
  reminder: CalendarEventReminder;
}

export type CalendarEventFormField = keyof CalendarEventDraft;
export type CalendarEventFormErrors = Partial<Record<CalendarEventFormField, string>>;

/** The fields in the order of the form: the first invalid one gets the focus. */
export const CALENDAR_EVENT_FIELD_ORDER: readonly CalendarEventFormField[] = ['name', 'description', 'startTime', 'endTime', 'reminder'];

/** DOM ids of the fields ('calendar-event-name' is the first field: the focus goes there when the form view is entered). */
export const CALENDAR_EVENT_FIELD_IDS: Record<CalendarEventFormField, string> = {
  name: 'calendar-event-name',
  description: 'calendar-event-description',
  startTime: 'calendar-event-start',
  endTime: 'calendar-event-end',
  reminder: 'calendar-event-reminder',
};
export const CALENDAR_EVENT_FORM_ID = 'calendar-event-form';
/** The line "For <date>" under the title; the dialog's description in the form view. */
export const CALENDAR_EVENT_FOR_DATE_ID = 'calendar-event-for-date';
export const CALENDAR_EVENT_SERVER_ERROR_ID = 'calendar-event-server-error';
/** The three live hints under the reminder choice (each in the choice's described-by chain while shown). */
export const CALENDAR_EVENT_HINT_IDS = {
  passed: 'calendar-event-reminder-passed',
  off: 'calendar-event-reminder-off',
  whileOpen: 'calendar-event-reminder-while-open',
} as const;

/** An empty form: no times, and the reminder choice on "no reminder" (the owner's decision). */
export const EMPTY_CALENDAR_EVENT_DRAFT: CalendarEventDraft = { name: '', description: '', startTime: '', endTime: '', reminder: 'none' };

/** The form of an existing event, as it was opened. */
export function draftOfEvent(ev: CalendarEvent): CalendarEventDraft {
  return { name: ev.name, description: ev.description, startTime: ev.startTime, endTime: ev.endTime ?? '', reminder: ev.reminder };
}

/** Whether the draft differs from what the form was opened with (a dirty form asks before it is dropped). */
export function draftHasChanges(draft: CalendarEventDraft, baseline: CalendarEventDraft): boolean {
  return CALENDAR_EVENT_FIELD_ORDER.some((k) => draft[k] !== baseline[k]);
}

export interface CalendarEventDraftCheck {
  /** The normalised input to send, or null when there is a problem. */
  input: ValidCalendarEventInput | null;
  /** The problems of the fields, in the form's own words. */
  errors: CalendarEventFormErrors;
  /** A problem that belongs to no field (the day itself): shown at the top of the form. */
  formError: string | null;
  /** How many problems there are (fields and the form's own), for "There are 2 errors in the form." */
  count: number;
}

/**
 * Checks the draft of the event of `date` with the shared validator and maps each problem to the form's
 * own text: an empty name, a name or description that is too long, an empty start time, a badly written
 * time, an end that is not after the start.
 */
export function checkCalendarEventDraft(date: string, draft: CalendarEventDraft): CalendarEventDraftCheck {
  const { value, issues } = checkCalendarEventInput({
    date,
    name: draft.name,
    description: draft.description,
    startTime: draft.startTime,
    endTime: draft.endTime === '' ? null : draft.endTime,
    reminder: draft.reminder,
  });
  const errors: CalendarEventFormErrors = {};
  let formError: string | null = null;
  for (const issue of issues) {
    const max = issue.params?.max ?? 0;
    switch (issue.key) {
      case 'nameRequired':
        errors.name ??= CET.errorName;
        break;
      case 'nameTooLong':
        errors.name ??= CET.errorNameTooLong(max || CALENDAR_EVENT_LIMITS.nameMax);
        break;
      case 'descriptionTooLong':
        errors.description ??= CET.errorDescriptionTooLong(max || CALENDAR_EVENT_LIMITS.descriptionMax);
        break;
      case 'startInvalid':
        errors.startTime ??= draft.startTime === '' ? CET.errorStart : CET.errorTimeInvalid;
        break;
      case 'endInvalid':
        errors.endTime ??= CET.errorTimeInvalid;
        break;
      case 'endAfterStart':
        errors.endTime ??= CET.errorEndAfterStart;
        break;
      case 'dateInvalid':
        formError ??= CET.errorDate;
        break;
      default:
        // 'descriptionText', 'reminderInvalid', 'bodyObject': the form's own controls cannot produce them.
        if (issue.field && issue.field !== 'date') errors[issue.field] ??= T.genericError;
        else formError ??= T.genericError;
    }
  }
  const count = CALENDAR_EVENT_FIELD_ORDER.filter((k) => errors[k]).length + (formError ? 1 : 0);
  return { input: value, errors, formError, count };
}

/** The live hints under the reminder choice that are true now. */
export interface CalendarEventReminderHints {
  /** The moment of the chosen reminder is already past: none will be sent. */
  passed: boolean;
  /** The account's reminders switch (Settings - Reminders) is off and a reminder is chosen. */
  off: boolean;
  /** On the computer and in the browser (not the phone app) a reminder appears only while the diary is open. */
  whileOpen: boolean;
}

export function calendarEventReminderHints(
  date: string,
  draft: Pick<CalendarEventDraft, 'startTime' | 'reminder'>,
  context: { remindersEnabled: boolean; phone: boolean; now?: number },
): CalendarEventReminderHints {
  const chosen = draft.reminder !== 'none';
  const moment = chosen ? calendarEventReminderMoment({ date, startTime: draft.startTime, reminder: draft.reminder }) : null;
  return {
    passed: moment !== null && moment.getTime() <= (context.now ?? Date.now()),
    off: chosen && !context.remindersEnabled,
    whileOpen: chosen && !context.phone,
  };
}

/**
 * Called once for every change of the reminder choice, before the draft takes the new choice - the
 * person's own choice is the moment to ask for the permission to show notifications (never the opening
 * of the form, never start-up). Only when a reminder is chosen (`choice !== 'none'`, a different one than
 * before) and the account's reminders are on (otherwise nothing could arrive yet):
 *  - the phone app (`phone` given): the phone's own question through askPhoneNotificationPermission -
 *    only while the phone was never asked; quick choices share one ask. Resolves with the phone's
 *    answer (null when it could not answer); the form shows the denied sentence after a "no";
 *  - a browser (not the desktop apps) whose permission is still undecided and that can show a page
 *    notification (canAskForPageNotifications: not Chrome on an Android phone, where the permission
 *    could never be used): the browser's own question (requestBrowserNotificationPermission). It must
 *    start inside the person's change, so it is not awaited here;
 *  - the desktop apps: nothing - the notification plugin asks at the first reminder.
 * Returns null whenever nothing is to be learnt about the phone.
 */
export function calendarEventReminderChosen(
  choice: CalendarEventReminder,
  previous: CalendarEventReminder,
  context: { remindersEnabled: boolean; phone: PhoneReminders | null },
): Promise<PhoneNotificationPermission | null> | null {
  if (choice === 'none' || choice === previous || !context.remindersEnabled) return null;
  if (context.phone) return askPhoneNotificationPermission(context.phone);
  const phoneBuild = typeof __MOBILE__ !== 'undefined' && __MOBILE__;
  if (!phoneBuild && !isTauri() && canAskForPageNotifications()) {
    void requestBrowserNotificationPermission();
  }
  return null;
}

/** The phone answered "denied": the sentence under the reminder choice (the fourth place of notificationsDeniedText). */
export const CALENDAR_EVENT_DENIED_ID = 'calendar-event-reminder-denied';

/** How often the hints are drawn again while the form stays open (the "already passed" hint follows the clock). */
const HINTS_REFRESH_MS = 30_000;

export interface CalendarEventFormProps {
  /** The civil day of the event. */
  date: string;
  draft: CalendarEventDraft;
  errors: CalendarEventFormErrors;
  /** A refusal that belongs to no field (the server's message, or the day's problem), shown at the top. */
  serverError: string | null;
  /** The account's switch "Show reminders" (Settings - Reminders). */
  remindersEnabled: boolean;
  /** Changes some fields of the draft (the window clears their errors). */
  onChange: (changes: Partial<CalendarEventDraft>) => void;
  /** Enter in a field (the hidden submit button) - the same as the footer's "Add event" / "Save". */
  onSubmit: () => void;
}

/** The form's body: the date line, the refusal (if any), the five fields and the hints. */
export function CalendarEventForm({ date, draft, errors, serverError, remindersEnabled, onChange, onSubmit }: CalendarEventFormProps) {
  // `__MOBILE__` is a build-time constant (true in the phone build); under the root vitest config it is not defined.
  const phoneBuild = typeof __MOBILE__ !== 'undefined' && __MOBILE__;
  const phone = phoneBuild ? getPhoneReminders() : null;
  // Phone only: the phone answered 'denied' (the sentence under the choice).
  const [notificationsDenied, setNotificationsDenied] = useState(false);
  // Counts the questions: an answer that arrives after another choice (or after this body left) is ignored.
  const askRef = useRef(0);
  // The clock of the hints: drawn again every half minute, so "already passed" appears while the form is open.
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), HINTS_REFRESH_MS);
    return () => window.clearInterval(id);
  }, []);

  // An event that already has a reminder, on a phone that refused (also after the discard or delete
  // step brought this body back): the sentence shows at once. The state is only READ - never asked.
  const openedWithReminder = draft.reminder !== 'none';
  useEffect(() => {
    if (!phone || !remindersEnabled || !openedWithReminder) return;
    const ask = (askRef.current += 1);
    void phone
      .permission()
      .then((state) => {
        if (ask === askRef.current) setNotificationsDenied(state === 'denied');
      })
      .catch(() => undefined);
    return () => {
      askRef.current += 1;
    };
    // Only at the opening of this body: a later choice asks through calendarEventReminderChosen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phone]);

  const chooseReminder = (choice: CalendarEventReminder) => {
    const ask = (askRef.current += 1);
    setNotificationsDenied(false);
    const answer = calendarEventReminderChosen(choice, draft.reminder, { remindersEnabled, phone });
    void answer?.then((state) => {
      if (ask === askRef.current) setNotificationsDenied(state === 'denied');
    });
    onChange({ reminder: choice });
  };

  const hints = calendarEventReminderHints(date, draft, { remindersEnabled, phone: phoneBuild, now: Math.max(now, Date.now()) });
  const hintTexts: { id: string; text: string }[] = [];
  if (hints.passed) hintTexts.push({ id: CALENDAR_EVENT_HINT_IDS.passed, text: CET.reminderPassed });
  if (hints.off) hintTexts.push({ id: CALENDAR_EVENT_HINT_IDS.off, text: CET.reminderOff });
  if (hints.whileOpen) hintTexts.push({ id: CALENDAR_EVENT_HINT_IDS.whileOpen, text: CET.reminderWhileOpen });
  if (phone && notificationsDenied && draft.reminder !== 'none' && remindersEnabled) hintTexts.push({ id: CALENDAR_EVENT_DENIED_ID, text: notificationsDeniedText() });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <div className="calendar-event">
      <p id={CALENDAR_EVENT_FOR_DATE_ID} className="calendar-event__date">
        {CET.forDate(formatLongDate(date))}
      </p>
      {serverError && (
        <Alert kind="error" role="none" id={CALENDAR_EVENT_SERVER_ERROR_ID}>
          {serverError}
        </Alert>
      )}
      <form
        id={CALENDAR_EVENT_FORM_ID}
        className="form"
        onSubmit={handleSubmit}
        noValidate
        aria-describedby={serverError ? CALENDAR_EVENT_SERVER_ERROR_ID : undefined}
      >
        <Field id={CALENDAR_EVENT_FIELD_IDS.name} label={CET.fieldName} error={errors.name} required>
          {(a11y) => (
            <TextInput {...a11y} value={draft.name} maxLength={CALENDAR_EVENT_LIMITS.nameMax} autoComplete="off" onChange={(e) => onChange({ name: e.currentTarget.value })} />
          )}
        </Field>
        <Field id={CALENDAR_EVENT_FIELD_IDS.description} label={CET.fieldDescription} error={errors.description}>
          {(a11y) => (
            <TextArea
              {...a11y}
              value={draft.description}
              minRows={3}
              autosize
              maxLength={CALENDAR_EVENT_LIMITS.descriptionMax}
              onChange={(e) => onChange({ description: e.currentTarget.value })}
            />
          )}
        </Field>
        <TimeInput id={CALENDAR_EVENT_FIELD_IDS.startTime} label={CET.fieldStart} value={draft.startTime} onChange={(v) => onChange({ startTime: v })} error={errors.startTime} required />
        <TimeInput
          id={CALENDAR_EVENT_FIELD_IDS.endTime}
          label={CET.fieldEnd}
          hint={CET.hintEnd}
          value={draft.endTime}
          onChange={(v) => onChange({ endTime: v })}
          error={errors.endTime}
        />
        {/* The Select of the project, written out through Field so that the live hints join its described-by chain. */}
        <Field id={CALENDAR_EVENT_FIELD_IDS.reminder} label={CET.fieldReminder} hint={CET.hintReminder} error={errors.reminder}>
          {(a11y) => (
            <>
              <select
                {...a11y}
                aria-describedby={[a11y['aria-describedby'], ...hintTexts.map((h) => h.id)].filter(Boolean).join(' ') || undefined}
                className="select"
                value={draft.reminder}
                onChange={(e) => chooseReminder(e.currentTarget.value as CalendarEventReminder)}
              >
                {CALENDAR_EVENT_REMINDERS.map((choice) => (
                  <option key={choice} value={choice}>
                    {CET.reminder(choice)}
                  </option>
                ))}
              </select>
              {hintTexts.map((h) => (
                <p key={h.id} id={h.id} className="field__hint calendar-event__hint">
                  {h.text}
                </p>
              ))}
            </>
          )}
        </Field>
        {/* Keeps Enter submitting the form from any field; the visible button lives in the footer. */}
        <button type="submit" className="visually-hidden" tabIndex={-1} aria-hidden="true">
          {CET.submitAdd}
        </button>
      </form>
      {/* The hints are heard when a choice makes them appear (everything outside the modal is inert). */}
      <LiveRegion politeness="polite" message={hintTexts.map((h) => h.text).join(' ')} />
    </div>
  );
}
