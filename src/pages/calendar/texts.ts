/**
 * User-facing strings of the window of a day on the calendar page (src/pages/calendar/CalendarDayDialog.tsx)
 * and of its calendar events, resolved through the message catalogues (keys 'calendar.day.*' and
 * 'calendar.event.*' under shared/i18n/messages) in the current UI language. Every value is a getter or a
 * function, so call sites always read the language selected at that moment; pages and tests share one wording.
 * The grid's own texts (the cell mark, the accessible name, the legend) stay in ET (src/pages/entries/texts.ts).
 */
import type { CalendarEventReminder } from '@shared/types';
import { tr } from '@/i18n/runtime';

export const CALENDAR_EVENT_TEXTS = {
  // The day view
  /** The button to the day's summary on a day with entries ("View the entry written on this day" / "... the 3 entries ..."). */
  viewEntries: (count: number) => tr('calendar.day.viewEntries', { count }),
  get eventsHeading() { return tr('calendar.day.eventsHeading'); },
  get noEvents() { return tr('calendar.day.noEvents'); },
  get addEvent() { return tr('calendar.day.addEvent'); },
  /** The server does not know calendar events yet (no `calendarEvents: 1` in its info). */
  get eventsUnavailable() { return tr('calendar.day.eventsUnavailable'); },
  get eventsLoadFailed() { return tr('calendar.day.eventsLoadFailed'); },

  // An event's row (the times are already formatted with formatClock)
  timeRange: (start: string, end: string) => tr('calendar.event.timeRange', { start, end }),
  timeStart: (start: string) => tr('calendar.event.timeStart', { start }),
  /** "Reminder: A day before" ({when} = the choice's own words). */
  reminderLine: (when: string) => tr('calendar.event.reminderLine', { when }),
  /** The words of a reminder choice ("A week before" ... "No reminder"), the same in the form's choice box. */
  reminder: (choice: CalendarEventReminder) => tr(`calendar.event.reminder.${choice}`),

  // The form view (src/pages/calendar/CalendarEventForm.tsx)
  get addTitle() { return tr('calendar.event.addTitle'); },
  /** The form's title when editing; {name} is the event's name as it was opened. */
  editTitle: (name: string) => tr('calendar.event.editTitle', { name }),
  /** The line under the form's title ("For 7 September 2026"). */
  forDate: (date: string) => tr('calendar.event.forDate', { date }),
  get fieldName() { return tr('calendar.event.field.name'); },
  get fieldDescription() { return tr('calendar.event.field.description'); },
  get fieldStart() { return tr('calendar.event.field.start'); },
  get fieldEnd() { return tr('calendar.event.field.end'); },
  get hintEnd() { return tr('calendar.event.hint.end'); },
  get fieldReminder() { return tr('calendar.event.field.reminder'); },
  get hintReminder() { return tr('calendar.event.hint.reminder'); },
  /** Live hints under the reminder choice. */
  get reminderPassed() { return tr('calendar.event.reminderPassed'); },
  get reminderOff() { return tr('calendar.event.reminderOff'); },
  get reminderWhileOpen() { return tr('calendar.event.reminderWhileOpen'); },
  get submitAdd() { return tr('calendar.event.submitAdd'); },
  get deleteEvent() { return tr('calendar.event.delete'); },
  // The form's validation (a badly written time reuses entries.validation.timeInvalid)
  get errorName() { return tr('calendar.event.error.name'); },
  errorNameTooLong: (max: number) => tr('calendar.event.error.nameTooLong', { max }),
  errorDescriptionTooLong: (max: number) => tr('calendar.event.error.descriptionTooLong', { max }),
  get errorStart() { return tr('calendar.event.error.start'); },
  get errorEndAfterStart() { return tr('calendar.event.error.endAfterStart'); },
  get errorTimeInvalid() { return tr('entries.validation.timeInvalid'); },
  /** The event's day is not one the diary accepts (only reachable with a broken address; the server's own words). */
  get errorDate() { return tr('server.calendarEvents.dateInvalid'); },

  // The discard step and the delete confirmation (views of the same window)
  get discardTitle() { return tr('calendar.event.discard.title'); },
  get discardMessage() { return tr('calendar.event.discard.message'); },
  get discardKeep() { return tr('calendar.event.discard.keep'); },
  get discardConfirm() { return tr('calendar.event.discard.confirm'); },
  deleteConfirmTitle: (name: string) => tr('calendar.event.deleteConfirm.title', { name }),
  get deleteConfirmMessage() { return tr('calendar.event.deleteConfirm.message'); },

  // Heard through the window's own live region after a write
  added: (name: string) => tr('calendar.event.added', { name }),
  saved: (name: string) => tr('calendar.event.saved', { name }),
  deleted: (name: string) => tr('calendar.event.deleted', { name }),
} as const;
