/** en - calendar messages. Keys are prefixed 'calendar.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Calendar page (src/pages/CalendarPage.tsx) -------------------------------------------
  'calendar.title': 'Calendar',
  'calendar.nav.previousMonth': 'Previous month',
  'calendar.nav.nextMonth': 'Next month',
  'calendar.nav.label': 'Calendar navigation',
  'calendar.select.month': 'Month',
  'calendar.select.year': 'Year',
  // The calendar-system select ("Gregorian / Hebrew / Hijri"); it decides the day numbers and the holidays of the grid
  'calendar.select.system': 'Calendar',
  'calendar.system.gregorian': 'Gregorian',
  'calendar.system.hebrew': 'Hebrew',
  'calendar.system.hijri': 'Hijri (Islamic)',
  // {label} = one of the calendar.system.* names
  'calendar.system.unsupported': '{label} (not supported in this browser)',
  'calendar.system.legend':
    'Calendar shown: {label}. The day numbers and the holidays follow this calendar; the span of the month in the other calendars appears above the table.',

  // The month's span in the two calendars that are NOT the selected one: one full sentence each, shown above the table.
  // {month} = the month title ("Tishri 5787", "September 2026"); the "Lead" forms open the line with it.
  // Gregorian span: {from} / {to} = civil dates in the language's numeric form ("12/09/2026"; "12.09.2026" in Hebrew)
  'calendar.span.gregorian': '{month} runs from {from} to {to}',
  // Hebrew span: {from} / {to} = full Hebrew dates ("19 Elul 5786")
  'calendar.span.hebrewLead': '{month} in the Hebrew calendar: from {from} to {to}',
  'calendar.span.hebrew': 'In the Hebrew calendar: from {from} to {to}',
  // Hijri span: {from} / {to} = full Hijri dates ("1 Rabiʻ II 1448")
  'calendar.span.hijriLead': '{month} in the Hijri calendar: from {from} to {to}',
  'calendar.span.hijri': 'In the Hijri calendar: from {from} to {to}',

  // Month grid cells ---------------------------------------------------------------------
  // Short metric texts printed in a cell ("Md 7 · En 6"); the legend below explains them
  'calendar.cell.mood': 'Md {value}',
  'calendar.cell.energy': 'En {value}',
  'calendar.cell.habits': 'Habits {done}/{total}',
  // Visible marker of a day with entries ("● entry" / "● 3 entries")
  'calendar.cell.entryMarker': '● {count, plural, one {# entry} other {# entries}}',
  // Accessible name of a cell: "{weekday} {date}" then ": " then the details
  // {weekday} = "Monday", {date} = "7 September" or the full date in the selected calendar ("1 Tishri 5787")
  'calendar.cell.date': '{weekday} {date}',
  // {details} = comma-separated list: the holidays of the selected calendar, mood, energy, habits, entries
  'calendar.cell.aria': '{date}: {details}',
  'calendar.cell.ariaToday': 'Today, {date}: {details}',
  'calendar.cell.hasEntry': '{count, plural, one {has an entry} other {# entries}}',
  // Visible mark of a day with calendar events ("◆ 2 events"; at 412 px and below the cell shows only "◆ 2"); aria-hidden
  'calendar.cell.eventMarker': '◆ {count, plural, one {# event} other {# events}}',
  // Part of the accessible name of a cell, read after the entries
  'calendar.cell.hasEvent': '{count, plural, one {one event} other {# events}}',
  'calendar.cell.habitsDone': '{done} of {total} habits completed',
  'calendar.cell.noData': 'no data',
  'calendar.legend': 'Legend: Md = mean mood, En = mean energy, Habits = completed out of all habits. ● marks a day with an entry, ◆ a day with events.',
  'calendar.keyboardHint':
    'Keyboard navigation: arrow keys move between days, Home/End to the start and end of the week, PageUp/PageDown between months, Enter opens the day with its entries and events.',

  // Holidays and the selected calendar's date (src/pages/entries/CalendarExtras.tsx, DayPage.tsx, EntryPage.tsx)
  // Day page subtitle: {value} = the full date in that calendar
  'calendar.extras.hebrewDateValue': 'Hebrew date: {value}',
  'calendar.extras.hijriDateValue': 'Hijri (Islamic) date: {value}',
  'calendar.extras.holidaysHeading': 'Holidays and observances',
  // "+N" badge when a cell has more holidays than it can show, and its tooltip
  'calendar.extras.more': '+{count}',
  // {names} = comma-separated holiday names
  'calendar.extras.moreTitle': 'And {count} more: {names}',
  'calendar.extras.legendTitle': 'Holiday legend',
  'calendar.extras.hijriNote': 'Islamic dates and holidays follow the Umm al-Qura calendar and may shift by one day.',
  // Shown when the remembered calendar is unavailable in this browser (the Gregorian calendar is shown instead)
  'calendar.extras.hebrewUnsupported':
    'This browser does not support the Hebrew calendar, so the Hebrew date and the Jewish holidays are not shown.',
  'calendar.extras.hijriUnsupported':
    'This browser does not support the Hijri calendar, so the Hijri date and the Muslim holidays are not shown.',
  // Multi-day holidays: "Day 2 of 8"
  'calendar.extras.dayOf': 'Day {index} of {count}',

  // The reminder choices of a calendar event, in this order (the event form's choice box, the event's lines in the exports)
  'calendar.event.reminder.1w': 'A week before',
  'calendar.event.reminder.3d': '3 days before',
  'calendar.event.reminder.1d': 'A day before',
  'calendar.event.reminder.1h': 'An hour before',
  'calendar.event.reminder.none': 'No reminder',

  // The window of a day (src/pages/calendar/CalendarDayDialog.tsx), opened by a press on a day of the grid.
  // The button to the day summary on a day with entries
  'calendar.day.viewEntries': '{count, plural, one {View the entry written on this day} other {View the # entries written on this day}}',
  'calendar.day.eventsHeading': 'Events on this day',
  'calendar.day.noEvents': 'No events on this day yet.',
  'calendar.day.addEvent': 'Add event',
  // Instead of the list and "Add event" when the diary's server does not know calendar events yet
  'calendar.day.eventsUnavailable': "Events will be available after the diary's server is updated.",
  // The events of the month could not be read (with the existing "Try again")
  'calendar.day.eventsLoadFailed': 'The events of this day could not be loaded.',
  // An event's row in the window: the times in words, so that right-to-left text cannot reverse a range;
  // {start} / {end} = times in the language's own clock ("10:00", "10:00 AM")
  'calendar.event.timeRange': 'From {start} to {end}',
  'calendar.event.timeStart': 'At {start}',
  // {when} = one of the calendar.event.reminder.* choices
  'calendar.event.reminderLine': 'Reminder: {when}',

  // The event form inside the window of a day (src/pages/calendar/CalendarEventForm.tsx): its title when adding / editing
  'calendar.event.addTitle': 'Add event',
  'calendar.event.editTitle': 'Edit event: {name}',
  // The line under the form title: {date} = the civil date without the weekday ("7 September 2026")
  'calendar.event.forDate': 'For {date}',
  // The fields, in the owner's order: name (required), description, start time (required), end time (optional), the reminder choice
  'calendar.event.field.name': 'Event name',
  'calendar.event.field.description': 'Event description',
  'calendar.event.field.start': 'Start time',
  'calendar.event.field.end': 'End time',
  'calendar.event.hint.end': 'You can leave it empty if there is no end time.',
  'calendar.event.field.reminder': 'Reminder about the event',
  'calendar.event.hint.reminder': 'When to get a reminder before the event starts.',
  // Live hints under the reminder choice: the chosen moment is already past; the reminders switch of Settings is off; (computer and browser only) a reminder needs the diary open
  'calendar.event.reminderPassed': 'This reminder time has already passed, so no reminder will be sent.',
  'calendar.event.reminderOff': 'Reminders are turned off in Settings - Reminders. While they are off, no reminder is shown.',
  'calendar.event.reminderWhileOpen': 'On a computer or in a browser, a reminder appears only while the diary is open, or the next time it is opened if the event has not started yet.',
  // The footer: the submit button when adding (editing uses shell.save; Cancel is shell.cancel) and, when editing, the delete button at the start
  'calendar.event.submitAdd': 'Add event',
  'calendar.event.delete': 'Delete event',
  // The delete step inside the same window (buttons shell.cancel and shell.delete)
  'calendar.event.deleteConfirm.title': 'Delete the event "{name}"?',
  'calendar.event.deleteConfirm.message': 'A deleted event cannot be restored. Its reminder is cancelled too.',
  // The step before a form with unsaved changes is dropped (Escape, Cancel, the close button, the phone's Back)
  'calendar.event.discard.title': 'Discard the changes?',
  'calendar.event.discard.message': 'What you typed in this event will not be saved.',
  'calendar.event.discard.keep': 'Keep editing',
  'calendar.event.discard.confirm': "Don't save",
  // The form's own validation messages ({max} = the limit in characters); a badly written time reuses entries.validation.timeInvalid
  'calendar.event.error.name': 'Enter an event name',
  'calendar.event.error.nameTooLong': 'The name can be at most {max} characters',
  'calendar.event.error.descriptionTooLong': 'The description can be at most {max} characters',
  'calendar.event.error.start': 'Choose a start time',
  'calendar.event.error.endAfterStart': 'The end time must be after the start time',
  // Heard in the window after a save or a delete
  'calendar.event.added': 'The event "{name}" was added.',
  'calendar.event.saved': 'The event "{name}" was saved.',
  'calendar.event.deleted': 'The event "{name}" was deleted.',

  // The reminder of a calendar event as a notification (package 4): title, the body with the name, the body without it
  'calendar.event.notify.title': 'Event reminder',
  'calendar.event.notify.named': 'The event "{name}" starts on {date} at {time}.',
  'calendar.event.notify.generic': 'An event in your calendar starts on {date} at {time}.',
};
export default messages;
