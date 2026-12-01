/** pl - calendar messages. Keys are prefixed 'calendar.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Calendar page (src/pages/CalendarPage.tsx) -------------------------------------------
  'calendar.title': 'Kalendarz',
  'calendar.nav.previousMonth': 'Poprzedni miesiąc',
  'calendar.nav.nextMonth': 'Następny miesiąc',
  'calendar.nav.label': 'Nawigacja kalendarza',
  'calendar.select.month': 'Miesiąc',
  'calendar.select.year': 'Rok',
  // The calendar-system select ("Gregorian / Hebrew / Hijri"); it decides the day numbers and the holidays of the grid
  'calendar.select.system': 'Kalendarz',
  'calendar.system.gregorian': 'Gregoriański',
  'calendar.system.hebrew': 'Hebrajski',
  'calendar.system.hijri': 'Hidżry (muzułmański)',
  // {label} = one of the calendar.system.* names
  'calendar.system.unsupported': '{label} (nieobsługiwany w tej przeglądarce)',
  'calendar.system.legend':
    'Wyświetlany kalendarz: {label}. Numery dni i święta są zgodne z tym kalendarzem; zakres miesiąca w pozostałych kalendarzach widać nad tabelą.',

  // The month's span in the two calendars that are NOT the selected one: one full sentence each, shown above the table.
  // {month} = the month title ("Tishri 5787", "September 2026"); the "Lead" forms open the line with it.
  'calendar.span.gregorian': '{month} trwa od {from} do {to}',
  'calendar.span.hebrewLead': '{month} w kalendarzu hebrajskim: od {from} do {to}',
  'calendar.span.hebrew': 'W kalendarzu hebrajskim: od {from} do {to}',
  'calendar.span.hijriLead': '{month} w kalendarzu hidżry: od {from} do {to}',
  'calendar.span.hijri': 'W kalendarzu hidżry: od {from} do {to}',

  // Month grid cells ---------------------------------------------------------------------
  // Short metric texts printed in a cell ("Ns 7 · En 6"); the legend below explains them
  'calendar.cell.mood': 'Ns {value}',
  'calendar.cell.energy': 'En {value}',
  'calendar.cell.habits': 'Nawyki {done}/{total}',
  'calendar.cell.entryMarker': '● {count, plural, one {# wpis} few {# wpisy} many {# wpisów} other {# wpisu}}',
  'calendar.cell.date': '{weekday}, {date}',
  'calendar.cell.aria': '{date}: {details}',
  'calendar.cell.ariaToday': 'Dzisiaj, {date}: {details}',
  'calendar.cell.hasEntry': '{count, plural, one {jest wpis} few {# wpisy} many {# wpisów} other {# wpisu}}',
  'calendar.cell.eventMarker': '◆ {count, plural, one {# wydarzenie} few {# wydarzenia} many {# wydarzeń} other {# wydarzenia}}',
  'calendar.cell.hasEvent': '{count, plural, one {jedno wydarzenie} few {# wydarzenia} many {# wydarzeń} other {# wydarzenia}}',
  'calendar.cell.habitsDone': 'wykonane nawyki: {done} z {total}',
  'calendar.cell.noData': 'brak danych',
  'calendar.legend':
    'Legenda: Ns = średni nastrój, En = średnia energia, Nawyki = wykonane spośród wszystkich nawyków. ● oznacza dzień z wpisem, ◆ – dzień z wydarzeniami.',
  'calendar.keyboardHint':
    'Nawigacja klawiaturą: strzałki przenoszą między dniami, Home/End – na początek i koniec tygodnia, PageUp/PageDown – między miesiącami, Enter otwiera dzień z jego wpisami i wydarzeniami.',

  // Holidays and the selected calendar's date (src/pages/entries/CalendarExtras.tsx, DayPage.tsx, EntryPage.tsx)
  'calendar.extras.hebrewDateValue': 'Data hebrajska: {value}',
  'calendar.extras.hijriDateValue': 'Data według kalendarza hidżry: {value}',
  'calendar.extras.holidaysHeading': 'Święta i dni szczególne',
  'calendar.extras.more': '+{count}',
  'calendar.extras.moreTitle': 'I jeszcze {count}: {names}',
  'calendar.extras.legendTitle': 'Legenda świąt',
  'calendar.extras.hijriNote': 'Daty i święta muzułmańskie są zgodne z kalendarzem Umm al-Kura i mogą się przesunąć o jeden dzień.',
  'calendar.extras.hebrewUnsupported':
    'Ta przeglądarka nie obsługuje kalendarza hebrajskiego, dlatego data hebrajska i święta żydowskie nie są wyświetlane.',
  'calendar.extras.hijriUnsupported':
    'Ta przeglądarka nie obsługuje kalendarza hidżry, dlatego data hidżry i święta muzułmańskie nie są wyświetlane.',
  // Multi-day holidays: "Day 2 of 8"
  'calendar.extras.dayOf': 'Dzień {index} z {count}',

  // The reminder choices of a calendar event, in this order (the event form's choice box, the event's lines in the exports)
  'calendar.event.reminder.1w': 'Tydzień wcześniej',
  'calendar.event.reminder.3d': '3 dni wcześniej',
  'calendar.event.reminder.1d': 'Dzień wcześniej',
  'calendar.event.reminder.1h': 'Godzinę wcześniej',
  'calendar.event.reminder.none': 'Bez przypomnienia',

  'calendar.day.viewEntries': '{count, plural, one {Zobacz wpis napisany tego dnia} few {Zobacz # wpisy napisane tego dnia} many {Zobacz # wpisów napisanych tego dnia} other {Zobacz # wpisu napisanego tego dnia}}',
  'calendar.day.eventsHeading': 'Wydarzenia tego dnia',
  'calendar.day.noEvents': 'Tego dnia nie ma jeszcze wydarzeń.',
  'calendar.day.addEvent': 'Dodaj wydarzenie',
  'calendar.day.eventsUnavailable': 'Wydarzenia będą dostępne po aktualizacji serwera dziennika.',
  'calendar.day.eventsLoadFailed': 'Nie udało się wczytać wydarzeń tego dnia.',
  'calendar.event.timeRange': 'Od {start} do {end}',
  'calendar.event.timeStart': 'O {start}',
  'calendar.event.reminderLine': 'Przypomnienie: {when}',

  'calendar.event.addTitle': 'Dodaj wydarzenie',
  'calendar.event.editTitle': 'Edycja wydarzenia: {name}',
  'calendar.event.forDate': 'Na dzień {date}',
  'calendar.event.field.name': 'Nazwa wydarzenia',
  'calendar.event.field.description': 'Opis wydarzenia',
  'calendar.event.field.start': 'Godzina rozpoczęcia',
  'calendar.event.field.end': 'Godzina zakończenia',
  'calendar.event.hint.end': 'Możesz zostawić to pole puste, jeśli nie ma godziny zakończenia.',
  'calendar.event.field.reminder': 'Przypomnienie o wydarzeniu',
  'calendar.event.hint.reminder': 'Kiedy dostać przypomnienie przed rozpoczęciem wydarzenia.',
  'calendar.event.reminderPassed': 'Pora tego przypomnienia już minęła, więc przypomnienie nie zostanie wysłane.',
  'calendar.event.reminderOff': 'Przypomnienia są wyłączone w Ustawienia - Przypomnienia. Dopóki są wyłączone, żadne przypomnienie się nie pojawia.',
  'calendar.event.reminderWhileOpen': 'Na komputerze lub w przeglądarce przypomnienie pojawia się tylko wtedy, gdy dziennik jest otwarty, albo przy jego następnym otwarciu, jeśli wydarzenie jeszcze się nie rozpoczęło.',
  'calendar.event.submitAdd': 'Dodaj wydarzenie',
  'calendar.event.delete': 'Usuń wydarzenie',
  'calendar.event.deleteConfirm.title': 'Usunąć wydarzenie „{name}”?',
  'calendar.event.deleteConfirm.message': 'Usuniętego wydarzenia nie można przywrócić. Jego przypomnienie też zostanie anulowane.',
  'calendar.event.discard.title': 'Odrzucić zmiany?',
  'calendar.event.discard.message': 'To, co wpisano w tym wydarzeniu, nie zostanie zapisane.',
  'calendar.event.discard.keep': 'Edytuj dalej',
  'calendar.event.discard.confirm': 'Nie zapisuj',
  'calendar.event.error.name': 'Podaj nazwę wydarzenia',
  'calendar.event.error.nameTooLong': 'Nazwa może mieć najwyżej {max} znaków',
  'calendar.event.error.descriptionTooLong': 'Opis może mieć najwyżej {max} znaków',
  'calendar.event.error.start': 'Wybierz godzinę rozpoczęcia',
  'calendar.event.error.endAfterStart': 'Godzina zakończenia musi być późniejsza niż godzina rozpoczęcia',
  'calendar.event.added': 'Dodano wydarzenie „{name}”.',
  'calendar.event.saved': 'Zapisano wydarzenie „{name}”.',
  'calendar.event.deleted': 'Usunięto wydarzenie „{name}”.',

  // The reminder of a calendar event as a notification (package 4): title, the body with the name, the body without it
  'calendar.event.notify.title': 'Przypomnienie o wydarzeniu',
  'calendar.event.notify.named': 'Wydarzenie „{name}” zaczyna się {date} o {time}.',
  'calendar.event.notify.generic': 'Wydarzenie z Twojego kalendarza zaczyna się {date} o {time}.',
};
export default messages;
