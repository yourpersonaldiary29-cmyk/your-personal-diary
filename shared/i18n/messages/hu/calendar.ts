/** hu - calendar messages. Keys are prefixed 'calendar.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Calendar page (src/pages/CalendarPage.tsx) -------------------------------------------
  'calendar.title': 'Naptár',
  'calendar.nav.previousMonth': 'Előző hónap',
  'calendar.nav.nextMonth': 'Következő hónap',
  'calendar.nav.label': 'Navigálás a naptárban',
  'calendar.select.month': 'Hónap',
  'calendar.select.year': 'Év',
  'calendar.select.system': 'Naptár',
  'calendar.system.gregorian': 'Gergely-naptár',
  'calendar.system.hebrew': 'Zsidó naptár',
  'calendar.system.hijri': 'Hidzsra (iszlám naptár)',
  'calendar.system.unsupported': '{label} (ebben a böngészőben nem támogatott)',
  'calendar.system.legend':
    'Megjelenített naptár: {label}. A napok számozása és az ünnepek ezt a naptárt követik; a hónap időtartama a másik két naptárban a táblázat fölött látható.',

  // The month's span in the two calendars that are NOT the selected one
  'calendar.span.gregorian': '{month} időtartama: {from} – {to}',
  'calendar.span.hebrewLead': '{month} a zsidó naptárban: {from} – {to}',
  'calendar.span.hebrew': 'A zsidó naptárban: {from} – {to}',
  'calendar.span.hijriLead': '{month} a hidzsra naptárban: {from} – {to}',
  'calendar.span.hijri': 'A hidzsra naptárban: {from} – {to}',

  // Month grid cells ---------------------------------------------------------------------
  'calendar.cell.mood': 'Hang {value}',
  'calendar.cell.energy': 'En {value}',
  'calendar.cell.habits': 'Szokás {done}/{total}',
  'calendar.cell.entryMarker': '● {count, plural, one {# bejegyzés} other {# bejegyzés}}',
  'calendar.cell.date': '{date}, {weekday}',
  'calendar.cell.aria': '{date}: {details}',
  'calendar.cell.ariaToday': 'Ma, {date}: {details}',
  'calendar.cell.hasEntry': '{count, plural, one {van bejegyzés} other {# bejegyzés}}',
  'calendar.cell.eventMarker': '◆ {count, plural, one {# esemény} other {# esemény}}',
  'calendar.cell.hasEvent': '{count, plural, one {egy esemény} other {# esemény}}',
  'calendar.cell.habitsDone': 'szokások: {done}/{total} teljesítve',
  'calendar.cell.noData': 'nincs adat',
  'calendar.legend':
    'Jelmagyarázat: Hang = átlagos hangulat, En = átlagos energia, Szokás = teljesített / összes szokás. A ● bejegyzéssel rendelkező napot, a ◆ eseményekkel rendelkező napot jelöl.',
  'calendar.keyboardHint':
    'Billentyűzetes navigáció: a nyilak a napok között mozognak, a Home/End a hét elejére és végére ugrik, a PageUp/PageDown hónapot vált, az Enter megnyitja a napot a bejegyzéseivel és eseményeivel.',

  // Holidays and the selected calendar's date (src/pages/entries/CalendarExtras.tsx, DayPage.tsx, EntryPage.tsx)
  'calendar.extras.hebrewDateValue': 'Zsidó naptár szerinti dátum: {value}',
  'calendar.extras.hijriDateValue': 'Hidzsra (iszlám) dátum: {value}',
  'calendar.extras.holidaysHeading': 'Ünnepek és emléknapok',
  'calendar.extras.more': '+{count}',
  'calendar.extras.moreTitle': 'És még {count}: {names}',
  'calendar.extras.legendTitle': 'Az ünnepek jelmagyarázata',
  'calendar.extras.hijriNote': 'Az iszlám dátumok és ünnepek az Umm al-Kura naptárt követik, és egy nappal eltolódhatnak.',
  'calendar.extras.hebrewUnsupported':
    'Ez a böngésző nem támogatja a zsidó naptárt, ezért a zsidó naptár szerinti dátum és a zsidó ünnepek nem jelennek meg.',
  'calendar.extras.hijriUnsupported':
    'Ez a böngésző nem támogatja a hidzsra naptárt, ezért a hidzsra dátum és a muszlim ünnepek nem jelennek meg.',
  'calendar.extras.dayOf': '{index}. nap ({count} napból)',

  // The reminder choices of a calendar event, in this order (the event form's choice box, the event's lines in the exports)
  'calendar.event.reminder.1w': 'Egy héttel előtte',
  'calendar.event.reminder.3d': '3 nappal előtte',
  'calendar.event.reminder.1d': 'Egy nappal előtte',
  'calendar.event.reminder.1h': 'Egy órával előtte',
  'calendar.event.reminder.none': 'Nincs emlékeztető',

  'calendar.day.viewEntries': '{count, plural, one {Az ezen a napon írt bejegyzés megtekintése} other {Az ezen a napon írt # bejegyzés megtekintése}}',
  'calendar.day.eventsHeading': 'Események ezen a napon',
  'calendar.day.noEvents': 'Ezen a napon még nincs esemény.',
  'calendar.day.addEvent': 'Esemény hozzáadása',
  'calendar.day.eventsUnavailable': 'Az események a napló szerverének frissítése után lesznek elérhetők.',
  'calendar.day.eventsLoadFailed': 'Nem sikerült betölteni a nap eseményeit.',
  'calendar.event.timeRange': '{start} és {end} között',
  'calendar.event.timeStart': 'Kezdés: {start}',
  'calendar.event.reminderLine': 'Emlékeztető: {when}',

  'calendar.event.addTitle': 'Esemény hozzáadása',
  'calendar.event.editTitle': 'Esemény szerkesztése: {name}',
  'calendar.event.forDate': 'Dátum: {date}',
  'calendar.event.field.name': 'Az esemény neve',
  'calendar.event.field.description': 'Az esemény leírása',
  'calendar.event.field.start': 'Kezdés időpontja',
  'calendar.event.field.end': 'Befejezés időpontja',
  'calendar.event.hint.end': 'Üresen hagyhatod, ha nincs befejezési időpont.',
  'calendar.event.field.reminder': 'Emlékeztető az eseményről',
  'calendar.event.hint.reminder': 'Mikor kapj emlékeztetőt az esemény kezdete előtt.',
  'calendar.event.reminderPassed': 'Ennek az emlékeztetőnek az időpontja már elmúlt, ezért nem érkezik emlékeztető.',
  'calendar.event.reminderOff': 'Az emlékeztetők ki vannak kapcsolva a Beállítások - Emlékeztetők részben. Amíg ki vannak kapcsolva, nem jelenik meg emlékeztető.',
  'calendar.event.reminderWhileOpen': 'Számítógépen vagy böngészőben az emlékeztető csak akkor jelenik meg, ha a napló nyitva van, vagy a következő megnyitáskor, ha az esemény még nem kezdődött el.',
  'calendar.event.submitAdd': 'Esemény hozzáadása',
  'calendar.event.delete': 'Esemény törlése',
  'calendar.event.deleteConfirm.title': 'Törlöd ezt az eseményt: „{name}”?',
  'calendar.event.deleteConfirm.message': 'A törölt esemény nem állítható vissza. Az emlékeztetője is megszűnik.',
  'calendar.event.discard.title': 'Elveted a módosításokat?',
  'calendar.event.discard.message': 'Amit ebbe az eseménybe írtál, nem lesz mentve.',
  'calendar.event.discard.keep': 'Szerkesztés folytatása',
  'calendar.event.discard.confirm': 'Nem mentem',
  'calendar.event.error.name': 'Add meg az esemény nevét',
  'calendar.event.error.nameTooLong': 'A név legfeljebb {max} karakter lehet',
  'calendar.event.error.descriptionTooLong': 'A leírás legfeljebb {max} karakter lehet',
  'calendar.event.error.start': 'Válaszd ki a kezdés időpontját',
  'calendar.event.error.endAfterStart': 'A befejezés időpontja a kezdés utáni legyen',
  'calendar.event.added': 'Az esemény hozzáadva: „{name}”.',
  'calendar.event.saved': 'Az esemény mentve: „{name}”.',
  'calendar.event.deleted': 'Az esemény törölve: „{name}”.',

  // The reminder of a calendar event as a notification (package 4): title, the body with the name, the body without it
  'calendar.event.notify.title': 'Eseményemlékeztető',
  'calendar.event.notify.named': 'Esemény kezdete: „{name}”, {date}, {time}.',
  'calendar.event.notify.generic': 'Egy naptáresemény kezdete: {date}, {time}.',
};
export default messages;
