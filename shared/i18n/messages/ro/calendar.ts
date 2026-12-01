/** ro - calendar messages. Keys are prefixed 'calendar.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Calendar page (src/pages/CalendarPage.tsx) -------------------------------------------
  'calendar.title': 'Calendar',
  'calendar.nav.previousMonth': 'Luna anterioară',
  'calendar.nav.nextMonth': 'Luna următoare',
  'calendar.nav.label': 'Navigare în calendar',
  'calendar.select.month': 'Luna',
  'calendar.select.year': 'Anul',
  'calendar.select.system': 'Calendar',
  'calendar.system.gregorian': 'Gregorian',
  'calendar.system.hebrew': 'Ebraic',
  'calendar.system.hijri': 'Hijri (islamic)',
  'calendar.system.unsupported': '{label} (nu este acceptat în acest browser)',
  'calendar.system.legend':
    'Calendar afișat: {label}. Numerele zilelor și sărbătorile urmează acest calendar; intervalul lunii în celelalte calendare apare deasupra tabelului.',

  // The month's span in the two calendars that are NOT the selected one
  'calendar.span.gregorian': '{month} se întinde de la {from} până la {to}',
  'calendar.span.hebrewLead': '{month} în calendarul ebraic: de la {from} până la {to}',
  'calendar.span.hebrew': 'În calendarul ebraic: de la {from} până la {to}',
  'calendar.span.hijriLead': '{month} în calendarul hijri: de la {from} până la {to}',
  'calendar.span.hijri': 'În calendarul hijri: de la {from} până la {to}',

  // Month grid cells ---------------------------------------------------------------------
  'calendar.cell.mood': 'Dp {value}',
  'calendar.cell.energy': 'En {value}',
  'calendar.cell.habits': 'Ob. {done}/{total}',
  'calendar.cell.entryMarker': '● {count, plural, one {# însemnare} few {# însemnări} other {# de însemnări}}',
  'calendar.cell.date': '{weekday}, {date}',
  'calendar.cell.aria': '{date}: {details}',
  'calendar.cell.ariaToday': 'Astăzi, {date}: {details}',
  'calendar.cell.hasEntry': '{count, plural, one {are o însemnare} few {# însemnări} other {# de însemnări}}',
  'calendar.cell.eventMarker': '◆ {count, plural, one {# eveniment} few {# evenimente} other {# de evenimente}}',
  'calendar.cell.hasEvent': '{count, plural, one {un eveniment} few {# evenimente} other {# de evenimente}}',
  'calendar.cell.habitsDone':
    '{done} din {total, plural, one {# obicei îndeplinit} few {# obiceiuri îndeplinite} other {# de obiceiuri îndeplinite}}',
  'calendar.cell.noData': 'fără date',
  'calendar.legend':
    'Legendă: Dp = dispoziția medie, En = energia medie, Ob. = obiceiuri îndeplinite din total. ● marchează o zi cu însemnare, iar ◆ o zi cu evenimente.',
  'calendar.keyboardHint':
    'Navigare cu tastatura: săgețile te mută de la o zi la alta, Home/End la începutul și sfârșitul săptămânii, PageUp/PageDown de la o lună la alta, iar Enter deschide ziua cu însemnările și evenimentele ei.',

  // Holidays and the selected calendar's date (src/pages/entries/CalendarExtras.tsx, DayPage.tsx, EntryPage.tsx)
  'calendar.extras.hebrewDateValue': 'Data ebraică: {value}',
  'calendar.extras.hijriDateValue': 'Data hijri (islamică): {value}',
  'calendar.extras.holidaysHeading': 'Sărbători și zile speciale',
  'calendar.extras.more': '+{count}',
  'calendar.extras.moreTitle': 'Încă {count}: {names}',
  'calendar.extras.legendTitle': 'Legenda sărbătorilor',
  'calendar.extras.hijriNote': 'Datele și sărbătorile islamice urmează calendarul Umm al-Qura și pot varia cu o zi.',
  'calendar.extras.hebrewUnsupported':
    'Acest browser nu acceptă calendarul ebraic, de aceea data ebraică și sărbătorile evreiești nu sunt afișate.',
  'calendar.extras.hijriUnsupported':
    'Acest browser nu acceptă calendarul hijri, de aceea data hijri și sărbătorile musulmane nu sunt afișate.',
  'calendar.extras.dayOf': 'Ziua {index} din {count}',

  // The reminder choices of a calendar event, in this order (the event form's choice box, the event's lines in the exports)
  'calendar.event.reminder.1w': 'Cu o săptămână înainte',
  'calendar.event.reminder.3d': 'Cu 3 zile înainte',
  'calendar.event.reminder.1d': 'Cu o zi înainte',
  'calendar.event.reminder.1h': 'Cu o oră înainte',
  'calendar.event.reminder.none': 'Fără memento',

  'calendar.day.viewEntries': '{count, plural, one {Vezi însemnarea scrisă în această zi} few {Vezi cele # însemnări scrise în această zi} other {Vezi cele # de însemnări scrise în această zi}}',
  'calendar.day.eventsHeading': 'Evenimentele acestei zile',
  'calendar.day.noEvents': 'Încă nu există evenimente în această zi.',
  'calendar.day.addEvent': 'Adaugă un eveniment',
  'calendar.day.eventsUnavailable': 'Evenimentele vor fi disponibile după actualizarea serverului jurnalului.',
  'calendar.day.eventsLoadFailed': 'Evenimentele acestei zile nu au putut fi încărcate.',
  'calendar.event.timeRange': 'De la {start} până la {end}',
  'calendar.event.timeStart': 'La {start}',
  'calendar.event.reminderLine': 'Memento: {when}',

  'calendar.event.addTitle': 'Adaugă un eveniment',
  'calendar.event.editTitle': 'Editează evenimentul: {name}',
  'calendar.event.forDate': 'Pentru {date}',
  'calendar.event.field.name': 'Numele evenimentului',
  'calendar.event.field.description': 'Descrierea evenimentului',
  'calendar.event.field.start': 'Ora de început',
  'calendar.event.field.end': 'Ora de sfârșit',
  'calendar.event.hint.end': 'Poți lăsa câmpul gol dacă nu există o oră de sfârșit.',
  'calendar.event.field.reminder': 'Memento pentru eveniment',
  'calendar.event.hint.reminder': 'Când să primești un memento înainte de începerea evenimentului.',
  'calendar.event.reminderPassed': 'Momentul acestui memento a trecut deja, așa că nu va fi trimis niciun memento.',
  'calendar.event.reminderOff': 'Mementourile sunt dezactivate în Setări - Mementouri. Cât timp sunt dezactivate, nu este afișat niciun memento.',
  'calendar.event.reminderWhileOpen': 'Pe un computer sau într-un browser, mementoul apare doar cât timp jurnalul este deschis sau la următoarea deschidere, dacă evenimentul nu a început încă.',
  'calendar.event.submitAdd': 'Adaugă un eveniment',
  'calendar.event.delete': 'Șterge evenimentul',
  'calendar.event.deleteConfirm.title': 'Ștergi evenimentul „{name}”?',
  'calendar.event.deleteConfirm.message': 'Un eveniment șters nu poate fi recuperat. Mementoul lui este anulat și el.',
  'calendar.event.discard.title': 'Renunți la modificări?',
  'calendar.event.discard.message': 'Ce ai scris în acest eveniment nu va fi salvat.',
  'calendar.event.discard.keep': 'Continuă editarea',
  'calendar.event.discard.confirm': 'Nu salva',
  'calendar.event.error.name': 'Introdu numele evenimentului',
  'calendar.event.error.nameTooLong': 'Numele poate avea cel mult {max} de caractere',
  'calendar.event.error.descriptionTooLong': 'Descrierea poate avea cel mult {max} de caractere',
  'calendar.event.error.start': 'Alege ora de început',
  'calendar.event.error.endAfterStart': 'Ora de sfârșit trebuie să fie după ora de început',
  'calendar.event.added': 'Evenimentul „{name}” a fost adăugat.',
  'calendar.event.saved': 'Evenimentul „{name}” a fost salvat.',
  'calendar.event.deleted': 'Evenimentul „{name}” a fost șters.',

  // The reminder of a calendar event as a notification (package 4): title, the body with the name, the body without it
  'calendar.event.notify.title': 'Memento pentru un eveniment',
  'calendar.event.notify.named': 'Evenimentul „{name}” începe pe {date} la ora {time}.',
  'calendar.event.notify.generic': 'Un eveniment din calendarul dvs. începe pe {date} la ora {time}.',
};
export default messages;
