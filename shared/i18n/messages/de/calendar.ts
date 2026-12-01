/** de - calendar messages. Keys are prefixed 'calendar.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Calendar page (src/pages/CalendarPage.tsx) -------------------------------------------
  'calendar.title': 'Kalender',
  'calendar.nav.previousMonth': 'Vorheriger Monat',
  'calendar.nav.nextMonth': 'Nächster Monat',
  'calendar.nav.label': 'Kalendernavigation',
  'calendar.select.month': 'Monat',
  'calendar.select.year': 'Jahr',
  'calendar.select.system': 'Kalender',
  'calendar.system.gregorian': 'Gregorianisch',
  'calendar.system.hebrew': 'Hebräisch',
  'calendar.system.hijri': 'Hidschri (islamisch)',
  'calendar.system.unsupported': '{label} (in diesem Browser nicht unterstützt)',
  'calendar.system.legend':
    'Angezeigter Kalender: {label}. Tageszahlen und Feiertage richten sich nach diesem Kalender; der Zeitraum des Monats in den anderen Kalendern steht über der Tabelle.',

  // The month's span in the two calendars that are NOT the selected one
  'calendar.span.gregorian': '{month} reicht vom {from} bis zum {to}',
  'calendar.span.hebrewLead': '{month} im hebräischen Kalender: von {from} bis {to}',
  'calendar.span.hebrew': 'Im hebräischen Kalender: von {from} bis {to}',
  'calendar.span.hijriLead': '{month} im Hidschri-Kalender: von {from} bis {to}',
  'calendar.span.hijri': 'Im Hidschri-Kalender: von {from} bis {to}',

  // Month grid cells ---------------------------------------------------------------------
  'calendar.cell.mood': 'St {value}',
  'calendar.cell.energy': 'En {value}',
  'calendar.cell.habits': 'Gew. {done}/{total}',
  'calendar.cell.entryMarker': '● {count, plural, one {# Eintrag} other {# Einträge}}',
  'calendar.cell.date': '{weekday}, {date}',
  'calendar.cell.aria': '{date}: {details}',
  'calendar.cell.ariaToday': 'Heute, {date}: {details}',
  'calendar.cell.hasEntry': '{count, plural, one {hat einen Eintrag} other {# Einträge}}',
  'calendar.cell.eventMarker': '◆ {count, plural, one {# Termin} other {# Termine}}',
  'calendar.cell.hasEvent': '{count, plural, one {ein Termin} other {# Termine}}',
  'calendar.cell.habitsDone': '{done} von {total} Gewohnheiten erledigt',
  'calendar.cell.noData': 'keine Daten',
  'calendar.legend':
    'Legende: St = durchschnittliche Stimmung, En = durchschnittliche Energie, Gew. = erledigte von allen Gewohnheiten. ● markiert einen Tag mit Eintrag, ◆ einen Tag mit Terminen.',
  'calendar.keyboardHint':
    'Tastaturnavigation: Pfeiltasten wechseln zwischen den Tagen, Pos1/Ende springen zum Anfang und Ende der Woche, Bild auf/Bild ab wechseln den Monat, die Eingabetaste öffnet den Tag mit seinen Einträgen und Terminen.',

  // Holidays and the selected calendar's date (src/pages/entries/CalendarExtras.tsx, DayPage.tsx, EntryPage.tsx)
  'calendar.extras.hebrewDateValue': 'Hebräisches Datum: {value}',
  'calendar.extras.hijriDateValue': 'Hidschri-Datum (islamisch): {value}',
  'calendar.extras.holidaysHeading': 'Feier- und Gedenktage',
  'calendar.extras.more': '+{count}',
  'calendar.extras.moreTitle': 'Und {count} weitere: {names}',
  'calendar.extras.legendTitle': 'Legende der Feiertage',
  'calendar.extras.hijriNote': 'Islamische Daten und Feiertage folgen dem Umm-al-Qura-Kalender und können um einen Tag abweichen.',
  'calendar.extras.hebrewUnsupported':
    'Dieser Browser unterstützt den hebräischen Kalender nicht. Das hebräische Datum und die jüdischen Feiertage werden daher nicht angezeigt.',
  'calendar.extras.hijriUnsupported':
    'Dieser Browser unterstützt den Hidschri-Kalender nicht. Das Hidschri-Datum und die islamischen Feiertage werden daher nicht angezeigt.',
  'calendar.extras.dayOf': 'Tag {index} von {count}',

  // The reminder choices of a calendar event, in this order (the event form's choice box, the event's lines in the exports)
  'calendar.event.reminder.1w': 'Eine Woche vorher',
  'calendar.event.reminder.3d': '3 Tage vorher',
  'calendar.event.reminder.1d': 'Einen Tag vorher',
  'calendar.event.reminder.1h': 'Eine Stunde vorher',
  'calendar.event.reminder.none': 'Keine Erinnerung',

  'calendar.day.viewEntries': '{count, plural, one {Den Eintrag dieses Tages ansehen} other {Die # Einträge dieses Tages ansehen}}',
  'calendar.day.eventsHeading': 'Termine an diesem Tag',
  'calendar.day.noEvents': 'An diesem Tag gibt es noch keine Termine.',
  'calendar.day.addEvent': 'Termin hinzufügen',
  'calendar.day.eventsUnavailable': 'Termine sind verfügbar, sobald der Server des Tagebuchs aktualisiert ist.',
  'calendar.day.eventsLoadFailed': 'Die Termine dieses Tages konnten nicht geladen werden.',
  'calendar.event.timeRange': 'Von {start} bis {end}',
  'calendar.event.timeStart': 'Um {start}',
  'calendar.event.reminderLine': 'Erinnerung: {when}',

  'calendar.event.addTitle': 'Termin hinzufügen',
  'calendar.event.editTitle': 'Termin bearbeiten: {name}',
  'calendar.event.forDate': 'Für den {date}',
  'calendar.event.field.name': 'Name des Termins',
  'calendar.event.field.description': 'Beschreibung des Termins',
  'calendar.event.field.start': 'Startzeit',
  'calendar.event.field.end': 'Endzeit',
  'calendar.event.hint.end': 'Du kannst das Feld leer lassen, wenn es keine Endzeit gibt.',
  'calendar.event.field.reminder': 'Erinnerung an den Termin',
  'calendar.event.hint.reminder': 'Wann du vor Beginn des Termins erinnert werden möchtest.',
  'calendar.event.reminderPassed': 'Der Zeitpunkt dieser Erinnerung ist schon vorbei, deshalb wird keine Erinnerung gesendet.',
  'calendar.event.reminderOff': 'Erinnerungen sind unter Einstellungen - Erinnerungen ausgeschaltet. Solange sie ausgeschaltet sind, wird keine Erinnerung angezeigt.',
  'calendar.event.reminderWhileOpen': 'Auf einem Computer oder im Browser erscheint eine Erinnerung nur, solange das Tagebuch geöffnet ist, oder beim nächsten Öffnen, wenn der Termin noch nicht begonnen hat.',
  'calendar.event.submitAdd': 'Termin hinzufügen',
  'calendar.event.delete': 'Termin löschen',
  'calendar.event.deleteConfirm.title': 'Den Termin „{name}“ löschen?',
  'calendar.event.deleteConfirm.message': 'Ein gelöschter Termin kann nicht wiederhergestellt werden. Auch seine Erinnerung entfällt.',
  'calendar.event.discard.title': 'Änderungen verwerfen?',
  'calendar.event.discard.message': 'Was du in diesem Termin eingegeben hast, wird nicht gespeichert.',
  'calendar.event.discard.keep': 'Weiter bearbeiten',
  'calendar.event.discard.confirm': 'Nicht speichern',
  'calendar.event.error.name': 'Gib einen Namen für den Termin ein',
  'calendar.event.error.nameTooLong': 'Der Name darf höchstens {max} Zeichen lang sein',
  'calendar.event.error.descriptionTooLong': 'Die Beschreibung darf höchstens {max} Zeichen lang sein',
  'calendar.event.error.start': 'Wähle eine Startzeit',
  'calendar.event.error.endAfterStart': 'Die Endzeit muss nach der Startzeit liegen',
  'calendar.event.added': 'Der Termin „{name}“ wurde hinzugefügt.',
  'calendar.event.saved': 'Der Termin „{name}“ wurde gespeichert.',
  'calendar.event.deleted': 'Der Termin „{name}“ wurde gelöscht.',

  // The reminder of a calendar event as a notification (package 4): title, the body with the name, the body without it
  'calendar.event.notify.title': 'Erinnerung an einen Termin',
  'calendar.event.notify.named': 'Der Termin „{name}“ beginnt am {date} um {time}.',
  'calendar.event.notify.generic': 'Ein Termin in deinem Kalender beginnt am {date} um {time}.',
};
export default messages;
