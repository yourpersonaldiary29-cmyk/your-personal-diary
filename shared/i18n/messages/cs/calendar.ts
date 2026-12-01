/** cs - calendar messages. Keys are prefixed 'calendar.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Calendar page (src/pages/CalendarPage.tsx) -------------------------------------------
  'calendar.title': 'Kalendář',
  'calendar.nav.previousMonth': 'Předchozí měsíc',
  'calendar.nav.nextMonth': 'Další měsíc',
  'calendar.nav.label': 'Navigace v kalendáři',
  'calendar.select.month': 'Měsíc',
  'calendar.select.year': 'Rok',
  'calendar.select.system': 'Kalendář',
  'calendar.system.gregorian': 'Gregoriánský',
  'calendar.system.hebrew': 'Židovský',
  'calendar.system.hijri': 'Hidžra (islámský)',
  'calendar.system.unsupported': '{label} (v tomto prohlížeči nepodporováno)',
  'calendar.system.legend':
    'Zobrazený kalendář: {label}. Čísla dnů a svátky se řídí tímto kalendářem; rozsah měsíce v ostatních kalendářích je uveden nad tabulkou.',

  // The month's span in the two calendars that are NOT the selected one
  'calendar.span.gregorian': '{month} trvá od {from} do {to}',
  'calendar.span.hebrewLead': '{month} v židovském kalendáři: od {from} do {to}',
  'calendar.span.hebrew': 'V židovském kalendáři: od {from} do {to}',
  'calendar.span.hijriLead': '{month} v islámském kalendáři: od {from} do {to}',
  'calendar.span.hijri': 'V islámském kalendáři: od {from} do {to}',

  // Month grid cells ---------------------------------------------------------------------
  'calendar.cell.mood': 'Nál {value}',
  'calendar.cell.energy': 'En {value}',
  'calendar.cell.habits': 'Návyky {done}/{total}',
  'calendar.cell.entryMarker': '● {count, plural, one {# záznam} few {# záznamy} many {# záznamu} other {# záznamů}}',
  'calendar.cell.date': '{weekday} {date}',
  'calendar.cell.aria': '{date}: {details}',
  'calendar.cell.ariaToday': 'Dnes, {date}: {details}',
  'calendar.cell.hasEntry': '{count, plural, one {je tu záznam} few {# záznamy} many {# záznamu} other {# záznamů}}',
  'calendar.cell.eventMarker': '◆ {count, plural, one {# událost} few {# události} many {# události} other {# událostí}}',
  'calendar.cell.hasEvent': '{count, plural, one {jedna událost} few {# události} many {# události} other {# událostí}}',
  'calendar.cell.habitsDone': 'návyky: splněno {done} z {total}',
  'calendar.cell.noData': 'žádná data',
  'calendar.legend': 'Legenda: Nál = průměrná nálada, En = průměrná energie, Návyky = splněné ze všech návyků. ● označuje den se záznamem, ◆ den s událostmi.',
  'calendar.keyboardHint':
    'Ovládání klávesnicí: šipky přecházejí mezi dny, Home/End na začátek a konec týdne, PageUp/PageDown mezi měsíci, Enter otevře den s jeho záznamy a událostmi.',

  // Holidays and the selected calendar's date (src/pages/entries/CalendarExtras.tsx, DayPage.tsx, EntryPage.tsx)
  'calendar.extras.hebrewDateValue': 'Židovské datum: {value}',
  'calendar.extras.hijriDateValue': 'Islámské datum (hidžra): {value}',
  'calendar.extras.holidaysHeading': 'Svátky a významné dny',
  'calendar.extras.more': '+{count}',
  'calendar.extras.moreTitle': 'A ještě {count}: {names}',
  'calendar.extras.legendTitle': 'Legenda svátků',
  'calendar.extras.hijriNote': 'Islámská data a svátky se řídí kalendářem Umm al-Kurá a mohou se posunout o jeden den.',
  'calendar.extras.hebrewUnsupported':
    'Tento prohlížeč nepodporuje židovský kalendář, proto se židovské datum ani židovské svátky nezobrazují.',
  'calendar.extras.hijriUnsupported':
    'Tento prohlížeč nepodporuje islámský kalendář, proto se islámské datum ani muslimské svátky nezobrazují.',
  'calendar.extras.dayOf': 'Den {index} z {count}',

  // The reminder choices of a calendar event, in this order (the event form's choice box, the event's lines in the exports)
  'calendar.event.reminder.1w': 'Týden předem',
  'calendar.event.reminder.3d': '3 dny předem',
  'calendar.event.reminder.1d': 'Den předem',
  'calendar.event.reminder.1h': 'Hodinu předem',
  'calendar.event.reminder.none': 'Bez připomínky',

  'calendar.day.viewEntries': '{count, plural, one {Zobrazit záznam napsaný v tento den} few {Zobrazit # záznamy napsané v tento den} many {Zobrazit # záznamu napsaného v tento den} other {Zobrazit # záznamů napsaných v tento den}}',
  'calendar.day.eventsHeading': 'Události v tento den',
  'calendar.day.noEvents': 'V tento den zatím nejsou žádné události.',
  'calendar.day.addEvent': 'Přidat událost',
  'calendar.day.eventsUnavailable': 'Události budou k dispozici po aktualizaci serveru deníku.',
  'calendar.day.eventsLoadFailed': 'Události tohoto dne se nepodařilo načíst.',
  'calendar.event.timeRange': 'Od {start} do {end}',
  'calendar.event.timeStart': 'V {start}',
  'calendar.event.reminderLine': 'Připomenutí: {when}',

  'calendar.event.addTitle': 'Přidat událost',
  'calendar.event.editTitle': 'Úprava události: {name}',
  'calendar.event.forDate': 'Na den {date}',
  'calendar.event.field.name': 'Název události',
  'calendar.event.field.description': 'Popis události',
  'calendar.event.field.start': 'Čas začátku',
  'calendar.event.field.end': 'Čas konce',
  'calendar.event.hint.end': 'Pokud událost nemá čas konce, můžeš pole nechat prázdné.',
  'calendar.event.field.reminder': 'Připomenutí události',
  'calendar.event.hint.reminder': 'Kdy dostaneš připomenutí před začátkem události.',
  'calendar.event.reminderPassed': 'Čas tohoto připomenutí už uplynul, proto žádné připomenutí nepřijde.',
  'calendar.event.reminderOff': 'Připomínky jsou vypnuté v Nastavení - Připomínky. Dokud jsou vypnuté, žádné připomenutí se nezobrazí.',
  'calendar.event.reminderWhileOpen': 'V počítači nebo v prohlížeči se připomenutí zobrazí jen tehdy, když je deník otevřený, nebo při jeho dalším otevření, pokud událost ještě nezačala.',
  'calendar.event.submitAdd': 'Přidat událost',
  'calendar.event.delete': 'Smazat událost',
  'calendar.event.deleteConfirm.title': 'Smazat událost „{name}“?',
  'calendar.event.deleteConfirm.message': 'Smazanou událost nelze obnovit. Zruší se i její připomenutí.',
  'calendar.event.discard.title': 'Zahodit změny?',
  'calendar.event.discard.message': 'To, co je v této události napsané, se neuloží.',
  'calendar.event.discard.keep': 'Pokračovat v úpravách',
  'calendar.event.discard.confirm': 'Neukládat',
  'calendar.event.error.name': 'Zadej název události',
  'calendar.event.error.nameTooLong': 'Název může mít nejvýše {max} znaků',
  'calendar.event.error.descriptionTooLong': 'Popis může mít nejvýše {max} znaků',
  'calendar.event.error.start': 'Vyber čas začátku',
  'calendar.event.error.endAfterStart': 'Čas konce musí být později než čas začátku',
  'calendar.event.added': 'Událost „{name}“ byla přidána.',
  'calendar.event.saved': 'Událost „{name}“ byla uložena.',
  'calendar.event.deleted': 'Událost „{name}“ byla smazána.',

  // The reminder of a calendar event as a notification (package 4): title, the body with the name, the body without it
  'calendar.event.notify.title': 'Připomenutí události',
  'calendar.event.notify.named': 'Událost „{name}“ začíná {date} v {time}.',
  'calendar.event.notify.generic': 'Událost ve vašem kalendáři začíná {date} v {time}.',
};
export default messages;
