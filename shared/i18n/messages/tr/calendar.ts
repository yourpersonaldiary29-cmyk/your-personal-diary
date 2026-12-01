/** tr - calendar messages. Keys are prefixed 'calendar.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Calendar page (src/pages/CalendarPage.tsx) -------------------------------------------
  'calendar.title': 'Takvim',
  'calendar.nav.previousMonth': 'Önceki ay',
  'calendar.nav.nextMonth': 'Sonraki ay',
  'calendar.nav.label': 'Takvimde gezinme',
  'calendar.select.month': 'Ay',
  'calendar.select.year': 'Yıl',
  // The calendar-system select ("Gregorian / Hebrew / Hijri"); it decides the day numbers and the holidays of the grid
  'calendar.select.system': 'Takvim',
  'calendar.system.gregorian': 'Miladi',
  'calendar.system.hebrew': 'İbrani',
  'calendar.system.hijri': 'Hicri (İslami)',
  // {label} = one of the calendar.system.* names
  'calendar.system.unsupported': '{label} (bu tarayıcıda desteklenmiyor)',
  'calendar.system.legend':
    'Gösterilen takvim: {label}. Gün numaraları ve bayramlar bu takvime göredir; ayın diğer takvimlerdeki karşılığı tablonun üstünde gösterilir.',

  // The month's span in the two calendars that are NOT the selected one: one full sentence each, shown above the table.
  // {month} = the month title ("Tishri 5787", "September 2026"); the "Lead" forms open the line with it.
  // Gregorian span: {from} / {to} = civil dates in the language's numeric form ("12/09/2026"; "12.09.2026" in Hebrew)
  'calendar.span.gregorian': '{month}: {from} - {to}',
  // Hebrew span: {from} / {to} = full Hebrew dates ("19 Elul 5786")
  'calendar.span.hebrewLead': '{month}, İbrani takviminde: {from} - {to}',
  'calendar.span.hebrew': 'İbrani takviminde: {from} - {to}',
  // Hijri span: {from} / {to} = full Hijri dates ("1 Rabiʻ II 1448")
  'calendar.span.hijriLead': '{month}, Hicri takvimde: {from} - {to}',
  'calendar.span.hijri': 'Hicri takvimde: {from} - {to}',

  // Month grid cells ---------------------------------------------------------------------
  // Short metric texts printed in a cell ("Md 7 · En 6"); the legend below explains them
  'calendar.cell.mood': 'RH {value}',
  'calendar.cell.energy': 'En {value}',
  'calendar.cell.habits': 'Alışk. {done}/{total}',
  // Visible marker of a day with entries ("● entry" / "● 3 entries")
  'calendar.cell.entryMarker': '● {count, plural, one {kayıt var} other {# kayıt}}',
  // Accessible name of a cell: "{weekday} {date}" then ": " then the details
  // {weekday} = "Monday", {date} = "7 September" or the full date in the selected calendar ("1 Tishri 5787")
  'calendar.cell.date': '{date} {weekday}',
  // {details} = comma-separated list: the holidays of the selected calendar, mood, energy, habits, entries
  'calendar.cell.aria': '{date}: {details}',
  'calendar.cell.ariaToday': 'Bugün, {date}: {details}',
  'calendar.cell.hasEntry': '{count, plural, one {kayıt var} other {# kayıt}}',
  'calendar.cell.eventMarker': '◆ {count, plural, one {# etkinlik} other {# etkinlik}}',
  'calendar.cell.hasEvent': '{count, plural, one {bir etkinlik} other {# etkinlik}}',
  'calendar.cell.habitsDone': '{total} alışkanlıktan {done} tanesi tamamlandı',
  'calendar.cell.noData': 'veri yok',
  'calendar.legend':
    'Açıklama: RH = ortalama ruh hali, En = ortalama enerji, Alışk. = tamamlanan / tüm alışkanlıklar. ● kayıt olan günü, ◆ etkinlik olan günü gösterir.',
  'calendar.keyboardHint':
    'Klavyeyle gezinme: ok tuşları günler arasında gezinir, Home/End haftanın başına ve sonuna, PageUp/PageDown aylar arasında gider, Enter günü kayıtları ve etkinlikleriyle açar.',

  // Holidays and the selected calendar's date (src/pages/entries/CalendarExtras.tsx, DayPage.tsx, EntryPage.tsx)
  // Day page subtitle: {value} = the full date in that calendar
  'calendar.extras.hebrewDateValue': 'İbrani tarihi: {value}',
  'calendar.extras.hijriDateValue': 'Hicri tarih: {value}',
  'calendar.extras.holidaysHeading': 'Bayramlar ve özel günler',
  // "+N" badge when a cell has more holidays than it can show, and its tooltip
  'calendar.extras.more': '+{count}',
  // {names} = comma-separated holiday names
  'calendar.extras.moreTitle': 'Ve {count} tane daha: {names}',
  'calendar.extras.legendTitle': 'Bayram açıklaması',
  'calendar.extras.hijriNote': 'İslami tarihler ve bayramlar Ümmü’l-Kurâ takvimine göredir ve bir gün kayabilir.',
  // Shown when the remembered calendar is unavailable in this browser (the Gregorian calendar is shown instead)
  'calendar.extras.hebrewUnsupported': 'Bu tarayıcı İbrani takvimini desteklemediği için İbrani tarihi ve Yahudi bayramları gösterilmiyor.',
  'calendar.extras.hijriUnsupported': 'Bu tarayıcı Hicri takvimi desteklemediği için Hicri tarih ve İslami bayramlar gösterilmiyor.',
  // Multi-day holidays: "Day 2 of 8"
  'calendar.extras.dayOf': '{count} günün {index}. günü',

  // The reminder choices of a calendar event, in this order (the event form's choice box, the event's lines in the exports)
  'calendar.event.reminder.1w': 'Bir hafta önce',
  'calendar.event.reminder.3d': '3 gün önce',
  'calendar.event.reminder.1d': 'Bir gün önce',
  'calendar.event.reminder.1h': 'Bir saat önce',
  'calendar.event.reminder.none': 'Hatırlatıcı yok',

  'calendar.day.viewEntries': '{count, plural, one {Bu gün yazılan kaydı görüntüle} other {Bu gün yazılan # kaydı görüntüle}}',
  'calendar.day.eventsHeading': 'Bu günün etkinlikleri',
  'calendar.day.noEvents': 'Bu gün için henüz etkinlik yok.',
  'calendar.day.addEvent': 'Etkinlik ekle',
  'calendar.day.eventsUnavailable': 'Etkinlikler, günlük sunucusu güncellendikten sonra kullanılabilecek.',
  'calendar.day.eventsLoadFailed': 'Bu günün etkinlikleri yüklenemedi.',
  'calendar.event.timeRange': '{start} ile {end} arası',
  'calendar.event.timeStart': 'Saat {start}',
  'calendar.event.reminderLine': 'Hatırlatıcı: {when}',

  'calendar.event.addTitle': 'Etkinlik ekle',
  'calendar.event.editTitle': 'Etkinliği düzenle: {name}',
  'calendar.event.forDate': 'Tarih: {date}',
  'calendar.event.field.name': 'Etkinlik adı',
  'calendar.event.field.description': 'Etkinlik açıklaması',
  'calendar.event.field.start': 'Başlangıç saati',
  'calendar.event.field.end': 'Bitiş saati',
  'calendar.event.hint.end': 'Bitiş saati yoksa boş bırakabilirsiniz.',
  'calendar.event.field.reminder': 'Etkinlik hatırlatıcısı',
  'calendar.event.hint.reminder': 'Etkinlik başlamadan ne zaman hatırlatıcı almak istediğiniz.',
  'calendar.event.reminderPassed': 'Bu hatırlatıcının zamanı geçti, bu yüzden hatırlatıcı gönderilmeyecek.',
  'calendar.event.reminderOff': 'Hatırlatıcılar Ayarlar - Hatırlatıcılar bölümünde kapalı. Kapalı oldukları sürece hiçbir hatırlatıcı gösterilmez.',
  'calendar.event.reminderWhileOpen': 'Bilgisayarda veya tarayıcıda hatırlatıcı yalnızca günlük açıkken ya da etkinlik henüz başlamadıysa günlüğün bir sonraki açılışında görünür.',
  'calendar.event.submitAdd': 'Etkinlik ekle',
  'calendar.event.delete': 'Etkinliği sil',
  'calendar.event.deleteConfirm.title': '"{name}" etkinliği silinsin mi?',
  'calendar.event.deleteConfirm.message': 'Silinen bir etkinlik geri getirilemez. Hatırlatıcısı da iptal edilir.',
  'calendar.event.discard.title': 'Değişiklikler atılsın mı?',
  'calendar.event.discard.message': 'Bu etkinliğe yazdıklarınız kaydedilmeyecek.',
  'calendar.event.discard.keep': 'Düzenlemeye devam et',
  'calendar.event.discard.confirm': 'Kaydetme',
  'calendar.event.error.name': 'Bir etkinlik adı girin',
  'calendar.event.error.nameTooLong': 'Ad en fazla {max} karakter olabilir',
  'calendar.event.error.descriptionTooLong': 'Açıklama en fazla {max} karakter olabilir',
  'calendar.event.error.start': 'Bir başlangıç saati seçin',
  'calendar.event.error.endAfterStart': 'Bitiş saati başlangıç saatinden sonra olmalıdır',
  'calendar.event.added': '"{name}" etkinliği eklendi.',
  'calendar.event.saved': '"{name}" etkinliği kaydedildi.',
  'calendar.event.deleted': '"{name}" etkinliği silindi.',

  // The reminder of a calendar event as a notification (package 4): title, the body with the name, the body without it
  'calendar.event.notify.title': 'Etkinlik hatırlatıcısı',
  'calendar.event.notify.named': '"{name}" etkinliğinin başlangıcı: {date}, saat {time}.',
  'calendar.event.notify.generic': 'Takviminizdeki bir etkinliğin başlangıcı: {date}, saat {time}.',
};
export default messages;
