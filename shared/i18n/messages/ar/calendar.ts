/** ar - calendar messages. Keys are prefixed 'calendar.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Calendar page (src/pages/CalendarPage.tsx) -------------------------------------------
  'calendar.title': 'التقويم',
  'calendar.nav.previousMonth': 'الشهر السابق',
  'calendar.nav.nextMonth': 'الشهر التالي',
  'calendar.nav.label': 'التنقل في التقويم',
  'calendar.select.month': 'الشهر',
  'calendar.select.year': 'السنة',
  // The calendar-system select ("Gregorian / Hebrew / Hijri"); it decides the day numbers and the holidays of the grid
  'calendar.select.system': 'التقويم',
  'calendar.system.gregorian': 'الميلادي',
  'calendar.system.hebrew': 'العبري',
  'calendar.system.hijri': 'الهجري',
  // {label} = one of the calendar.system.* names
  'calendar.system.unsupported': '{label} (غير مدعوم في هذا المتصفح)',
  'calendar.system.legend':
    'التقويم المعروض: {label}. أرقام الأيام والأعياد تتبع هذا التقويم؛ ويظهر امتداد الشهر في التقويمين الآخرين فوق الجدول.',

  // The month's span in the two calendars that are NOT the selected one: one full sentence each, shown above the table.
  // {month} = the month title ("Tishri 5787", "September 2026"); the "Lead" forms open the line with it.
  // Gregorian span: {from} / {to} = civil dates in the language's numeric form ("12/09/2026"; "12.09.2026" in Hebrew)
  'calendar.span.gregorian': 'يمتد {month} من {from} إلى {to}',
  // Hebrew span: {from} / {to} = full Hebrew dates ("19 Elul 5786")
  'calendar.span.hebrewLead': '{month} في التقويم العبري: من {from} إلى {to}',
  'calendar.span.hebrew': 'في التقويم العبري: من {from} إلى {to}',
  // Hijri span: {from} / {to} = full Hijri dates ("1 Rabiʻ II 1448")
  'calendar.span.hijriLead': '{month} في التقويم الهجري: من {from} إلى {to}',
  'calendar.span.hijri': 'في التقويم الهجري: من {from} إلى {to}',

  // Month grid cells ---------------------------------------------------------------------
  // Short metric texts printed in a cell ("Md 7 · En 6"); the legend below explains them
  'calendar.cell.mood': 'م {value}',
  'calendar.cell.energy': 'ط {value}',
  'calendar.cell.habits': 'عادات {done}/{total}',
  // Visible marker of a day with entries ("● entry" / "● 3 entries")
  'calendar.cell.entryMarker':
    '● {count, plural, zero {# تدوينة} one {تدوينة} two {تدوينتان} few {# تدوينات} many {# تدوينة} other {# تدوينة}}',
  // Accessible name of a cell: "{weekday} {date}" then ": " then the details
  // {weekday} = "Monday", {date} = "7 September" or the full date in the selected calendar ("1 Tishri 5787")
  'calendar.cell.date': '{weekday} {date}',
  // {details} = comma-separated list: the holidays of the selected calendar, mood, energy, habits, entries
  'calendar.cell.aria': '{date}: {details}',
  'calendar.cell.ariaToday': 'اليوم، {date}: {details}',
  'calendar.cell.hasEntry':
    '{count, plural, zero {لا توجد تدوينات} one {توجد تدوينة} two {تدوينتان} few {# تدوينات} many {# تدوينة} other {# تدوينة}}',
  'calendar.cell.eventMarker': '◆ {count, plural, zero {# حدث} one {حدث} two {حدثان} few {# أحداث} many {# حدثًا} other {# حدث}}',
  'calendar.cell.hasEvent': '{count, plural, zero {لا أحداث} one {حدث واحد} two {حدثان} few {# أحداث} many {# حدثًا} other {# حدث}}',
  'calendar.cell.habitsDone': 'اكتمل {done} من أصل {total} من العادات',
  'calendar.cell.noData': 'لا توجد بيانات',
  'calendar.legend': 'مفتاح الرموز: م = متوسط المزاج، ط = متوسط الطاقة، عادات = المكتملة من إجمالي العادات. ● يشير إلى يوم فيه تدوينة، و◆ إلى يوم فيه أحداث.',
  'calendar.keyboardHint':
    'التنقل بلوحة المفاتيح: مفاتيح الأسهم للتنقل بين الأيام، وHome/End لبداية الأسبوع ونهايته، وPageUp/PageDown للتنقل بين الأشهر، وEnter لفتح اليوم بتدويناته وأحداثه.',

  // Holidays and the selected calendar's date (src/pages/entries/CalendarExtras.tsx, DayPage.tsx, EntryPage.tsx)
  // Day page subtitle: {value} = the full date in that calendar
  'calendar.extras.hebrewDateValue': 'التاريخ العبري: {value}',
  'calendar.extras.hijriDateValue': 'التاريخ الهجري: {value}',
  'calendar.extras.holidaysHeading': 'الأعياد والمناسبات',
  // "+N" badge when a cell has more holidays than it can show, and its tooltip
  'calendar.extras.more': '+{count}',
  // {names} = comma-separated holiday names
  'calendar.extras.moreTitle': 'و{count} غيرها: {names}',
  'calendar.extras.legendTitle': 'مفتاح الأعياد',
  'calendar.extras.hijriNote': 'تتبع التواريخ والأعياد الإسلامية تقويم أم القرى، وقد تختلف بيوم واحد.',
  // Shown when the remembered calendar is unavailable in this browser (the Gregorian calendar is shown instead)
  'calendar.extras.hebrewUnsupported': 'لا يدعم هذا المتصفح التقويم العبري، لذلك لا يُعرض التاريخ العبري ولا الأعياد اليهودية.',
  'calendar.extras.hijriUnsupported': 'لا يدعم هذا المتصفح التقويم الهجري، لذلك لا يُعرض التاريخ الهجري ولا الأعياد الإسلامية.',
  // Multi-day holidays: "Day 2 of 8"
  'calendar.extras.dayOf': 'اليوم {index} من {count}',

  // The reminder choices of a calendar event, in this order (the event form's choice box, the event's lines in the exports)
  'calendar.event.reminder.1w': 'قبل أسبوع',
  'calendar.event.reminder.3d': 'قبل 3 أيام',
  'calendar.event.reminder.1d': 'قبل يوم',
  'calendar.event.reminder.1h': 'قبل ساعة',
  'calendar.event.reminder.none': 'بدون تذكير',

  'calendar.day.viewEntries': '{count, plural, zero {عرض تدوينات هذا اليوم} one {عرض التدوينة المكتوبة في هذا اليوم} two {عرض التدوينتين المكتوبتين في هذا اليوم} few {عرض التدوينات الـ# المكتوبة في هذا اليوم} many {عرض التدوينات الـ# المكتوبة في هذا اليوم} other {عرض التدوينات الـ# المكتوبة في هذا اليوم}}',
  'calendar.day.eventsHeading': 'أحداث هذا اليوم',
  'calendar.day.noEvents': 'لا توجد أحداث في هذا اليوم بعد.',
  'calendar.day.addEvent': 'إضافة حدث',
  'calendar.day.eventsUnavailable': 'ستتوفر الأحداث بعد تحديث خادم اليوميات.',
  'calendar.day.eventsLoadFailed': 'تعذّر تحميل أحداث هذا اليوم.',
  'calendar.event.timeRange': 'من {start} إلى {end}',
  'calendar.event.timeStart': 'في الساعة {start}',
  'calendar.event.reminderLine': 'تذكير: {when}',

  'calendar.event.addTitle': 'إضافة حدث',
  'calendar.event.editTitle': 'تعديل الحدث: {name}',
  'calendar.event.forDate': 'ليوم {date}',
  'calendar.event.field.name': 'اسم الحدث',
  'calendar.event.field.description': 'وصف الحدث',
  'calendar.event.field.start': 'وقت البدء',
  'calendar.event.field.end': 'وقت الانتهاء',
  'calendar.event.hint.end': 'يمكنك تركه فارغًا إن لم يكن هناك وقت انتهاء.',
  'calendar.event.field.reminder': 'تذكير بالحدث',
  'calendar.event.hint.reminder': 'متى تتلقى تذكيرًا قبل بدء الحدث.',
  'calendar.event.reminderPassed': 'لقد مضى موعد هذا التذكير، لذلك لن يُرسَل أي تذكير.',
  'calendar.event.reminderOff': 'التذكيرات متوقفة في الإعدادات - التذكيرات. ما دامت متوقفة، لا يظهر أي تذكير.',
  'calendar.event.reminderWhileOpen': 'على الحاسوب وفي المتصفح لا يظهر التذكير إلا عندما تكون اليوميات مفتوحة، أو عند فتحها في المرة التالية إذا لم يكن الحدث قد بدأ بعد.',
  'calendar.event.submitAdd': 'إضافة حدث',
  'calendar.event.delete': 'حذف الحدث',
  'calendar.event.deleteConfirm.title': 'حذف الحدث «{name}»؟',
  'calendar.event.deleteConfirm.message': 'لا يمكن استعادة الحدث المحذوف. ويُلغى تذكيره أيضًا.',
  'calendar.event.discard.title': 'تجاهل التغييرات؟',
  'calendar.event.discard.message': 'لن يُحفظ ما كتبته في هذا الحدث.',
  'calendar.event.discard.keep': 'متابعة التعديل',
  'calendar.event.discard.confirm': 'عدم الحفظ',
  'calendar.event.error.name': 'يُرجى إدخال اسم الحدث',
  'calendar.event.error.nameTooLong': 'يمكن أن يتكون الاسم من {max} حرف على الأكثر',
  'calendar.event.error.descriptionTooLong': 'يمكن أن يتكون الوصف من {max} حرف على الأكثر',
  'calendar.event.error.start': 'يُرجى اختيار وقت البدء',
  'calendar.event.error.endAfterStart': 'يجب أن يكون وقت الانتهاء بعد وقت البدء',
  'calendar.event.added': 'أُضيف الحدث «{name}».',
  'calendar.event.saved': 'حُفظ الحدث «{name}».',
  'calendar.event.deleted': 'حُذف الحدث «{name}».',

  // The reminder of a calendar event as a notification (package 4): title, the body with the name, the body without it
  'calendar.event.notify.title': 'تذكير بحدث',
  'calendar.event.notify.named': 'يبدأ الحدث «{name}» في {date} الساعة {time}.',
  'calendar.event.notify.generic': 'يبدأ حدث في تقويمك في {date} الساعة {time}.',
};
export default messages;
