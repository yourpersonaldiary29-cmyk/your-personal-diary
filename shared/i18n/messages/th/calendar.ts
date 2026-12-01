/** th - calendar messages. Keys are prefixed 'calendar.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Calendar page (src/pages/CalendarPage.tsx) -------------------------------------------
  'calendar.title': 'ปฏิทิน',
  'calendar.nav.previousMonth': 'เดือนก่อนหน้า',
  'calendar.nav.nextMonth': 'เดือนถัดไป',
  'calendar.nav.label': 'การนำทางปฏิทิน',
  'calendar.select.month': 'เดือน',
  'calendar.select.year': 'ปี',
  // The calendar-system select ("Gregorian / Hebrew / Hijri"); it decides the day numbers and the holidays of the grid
  'calendar.select.system': 'ปฏิทิน',
  'calendar.system.gregorian': 'เกรกอเรียน',
  'calendar.system.hebrew': 'ฮีบรู',
  'calendar.system.hijri': 'ฮิจเราะห์ (อิสลาม)',
  // {label} = one of the calendar.system.* names
  'calendar.system.unsupported': '{label} (เบราว์เซอร์นี้ไม่รองรับ)',
  'calendar.system.legend':
    'ปฏิทินที่แสดง: {label} ตัวเลขวันและวันหยุดเป็นไปตามปฏิทินนี้ ส่วนช่วงของเดือนนี้ในปฏิทินอื่นจะแสดงอยู่เหนือตาราง',

  // The month's span in the two calendars that are NOT the selected one: one full sentence each, shown above the table.
  // {month} = the month title ("Tishri 5787", "September 2026"); the "Lead" forms open the line with it.
  // Gregorian span: {from} / {to} = civil dates in the language's numeric form ("12/09/2026"; "12.09.2026" in Hebrew)
  'calendar.span.gregorian': '{month} ตั้งแต่ {from} ถึง {to}',
  // Hebrew span: {from} / {to} = full Hebrew dates ("19 Elul 5786")
  'calendar.span.hebrewLead': '{month} ในปฏิทินฮีบรู: ตั้งแต่ {from} ถึง {to}',
  'calendar.span.hebrew': 'ในปฏิทินฮีบรู: ตั้งแต่ {from} ถึง {to}',
  // Hijri span: {from} / {to} = full Hijri dates ("1 Rabiʻ II 1448")
  'calendar.span.hijriLead': '{month} ในปฏิทินฮิจเราะห์: ตั้งแต่ {from} ถึง {to}',
  'calendar.span.hijri': 'ในปฏิทินฮิจเราะห์: ตั้งแต่ {from} ถึง {to}',

  // Month grid cells ---------------------------------------------------------------------
  // Short metric texts printed in a cell ("Md 7 · En 6"); the legend below explains them
  'calendar.cell.mood': 'อารมณ์ {value}',
  'calendar.cell.energy': 'พลัง {value}',
  'calendar.cell.habits': 'นิสัย {done}/{total}',
  // Visible marker of a day with entries ("● entry" / "● 3 entries")
  'calendar.cell.entryMarker': '● {count, plural, other {# บันทึก}}',
  // Accessible name of a cell: "{weekday} {date}" then ": " then the details
  // {weekday} = "Monday", {date} = "7 September" or the full date in the selected calendar ("1 Tishri 5787")
  'calendar.cell.date': '{weekday} {date}',
  // {details} = comma-separated list: the holidays of the selected calendar, mood, energy, habits, entries
  'calendar.cell.aria': '{date}: {details}',
  'calendar.cell.ariaToday': 'วันนี้ {date}: {details}',
  'calendar.cell.hasEntry': '{count, plural, other {มีบันทึก # รายการ}}',
  'calendar.cell.eventMarker': '◆ {count, plural, other {# กิจกรรม}}',
  'calendar.cell.hasEvent': '{count, plural, other {มีกิจกรรม # รายการ}}',
  'calendar.cell.habitsDone': 'ทำนิสัยสำเร็จ {done} จาก {total} รายการ',
  'calendar.cell.noData': 'ไม่มีข้อมูล',
  'calendar.legend': 'คำอธิบาย: อารมณ์ = อารมณ์เฉลี่ย, พลัง = พลังงานเฉลี่ย, นิสัย = จำนวนที่ทำสำเร็จจากนิสัยทั้งหมด ● หมายถึงวันที่มีบันทึก และ ◆ หมายถึงวันที่มีกิจกรรม',
  'calendar.keyboardHint':
    'การนำทางด้วยแป้นพิมพ์: ใช้ปุ่มลูกศรเลื่อนระหว่างวัน Home/End ไปยังต้นและท้ายสัปดาห์ PageUp/PageDown เลื่อนระหว่างเดือน และ Enter เพื่อเปิดวันนั้นพร้อมบันทึกและกิจกรรม',

  // Holidays and the selected calendar's date (src/pages/entries/CalendarExtras.tsx, DayPage.tsx, EntryPage.tsx)
  // Day page subtitle: {value} = the full date in that calendar
  'calendar.extras.hebrewDateValue': 'วันที่ตามปฏิทินฮีบรู: {value}',
  'calendar.extras.hijriDateValue': 'วันที่ตามปฏิทินฮิจเราะห์ (อิสลาม): {value}',
  'calendar.extras.holidaysHeading': 'วันหยุดและวันสำคัญ',
  // "+N" badge when a cell has more holidays than it can show, and its tooltip
  'calendar.extras.more': '+{count}',
  // {names} = comma-separated holiday names
  'calendar.extras.moreTitle': 'และอีก {count} รายการ: {names}',
  'calendar.extras.legendTitle': 'คำอธิบายวันหยุด',
  'calendar.extras.hijriNote': 'วันที่และวันหยุดทางศาสนาอิสลามเป็นไปตามปฏิทินอุมม์ อัลกุรอ และอาจคลาดเคลื่อนได้หนึ่งวัน',
  // Shown when the remembered calendar is unavailable in this browser (the Gregorian calendar is shown instead)
  'calendar.extras.hebrewUnsupported':
    'เบราว์เซอร์นี้ไม่รองรับปฏิทินฮีบรู จึงไม่แสดงวันที่ตามปฏิทินฮีบรูและวันหยุดของชาวยิว',
  'calendar.extras.hijriUnsupported':
    'เบราว์เซอร์นี้ไม่รองรับปฏิทินฮิจเราะห์ จึงไม่แสดงวันที่ตามปฏิทินฮิจเราะห์และวันหยุดของชาวมุสลิม',
  // Multi-day holidays: "Day 2 of 8"
  'calendar.extras.dayOf': 'วันที่ {index} จาก {count} วัน',

  // The reminder choices of a calendar event, in this order (the event form's choice box, the event's lines in the exports)
  'calendar.event.reminder.1w': '1 สัปดาห์ก่อน',
  'calendar.event.reminder.3d': '3 วันก่อน',
  'calendar.event.reminder.1d': '1 วันก่อน',
  'calendar.event.reminder.1h': '1 ชั่วโมงก่อน',
  'calendar.event.reminder.none': 'ไม่มีการแจ้งเตือน',

  'calendar.day.viewEntries': '{count, plural, =1 {ดูบันทึกที่เขียนในวันนี้} other {ดูบันทึก # รายการที่เขียนในวันนี้}}',
  'calendar.day.eventsHeading': 'กิจกรรมในวันนี้',
  'calendar.day.noEvents': 'ยังไม่มีกิจกรรมในวันนี้',
  'calendar.day.addEvent': 'เพิ่มกิจกรรม',
  'calendar.day.eventsUnavailable': 'กิจกรรมจะใช้งานได้หลังจากอัปเดตเซิร์ฟเวอร์ไดอารี่แล้ว',
  'calendar.day.eventsLoadFailed': 'โหลดกิจกรรมของวันนี้ไม่ได้',
  'calendar.event.timeRange': 'ตั้งแต่ {start} ถึง {end}',
  'calendar.event.timeStart': 'เวลา {start}',
  'calendar.event.reminderLine': 'การแจ้งเตือน: {when}',

  'calendar.event.addTitle': 'เพิ่มกิจกรรม',
  'calendar.event.editTitle': 'แก้ไขกิจกรรม: {name}',
  'calendar.event.forDate': 'สำหรับวันที่ {date}',
  'calendar.event.field.name': 'ชื่อกิจกรรม',
  'calendar.event.field.description': 'คำอธิบายกิจกรรม',
  'calendar.event.field.start': 'เวลาเริ่ม',
  'calendar.event.field.end': 'เวลาสิ้นสุด',
  'calendar.event.hint.end': 'เว้นว่างไว้ได้หากไม่มีเวลาสิ้นสุด',
  'calendar.event.field.reminder': 'การแจ้งเตือนกิจกรรม',
  'calendar.event.hint.reminder': 'เวลาที่ต้องการรับการแจ้งเตือนก่อนกิจกรรมเริ่ม',
  'calendar.event.reminderPassed': 'เวลาของการแจ้งเตือนนี้ผ่านไปแล้ว จึงจะไม่มีการส่งการแจ้งเตือน',
  'calendar.event.reminderOff': 'การแจ้งเตือนปิดอยู่ใน การตั้งค่า - การแจ้งเตือน ระหว่างที่ปิดอยู่จะไม่แสดงการแจ้งเตือน',
  'calendar.event.reminderWhileOpen': 'บนคอมพิวเตอร์หรือในเบราว์เซอร์ การแจ้งเตือนจะปรากฏเฉพาะตอนที่ไดอารี่เปิดอยู่ หรือเมื่อเปิดไดอารี่ครั้งถัดไปหากกิจกรรมยังไม่เริ่ม',
  'calendar.event.submitAdd': 'เพิ่มกิจกรรม',
  'calendar.event.delete': 'ลบกิจกรรม',
  'calendar.event.deleteConfirm.title': 'ลบกิจกรรม "{name}" หรือไม่?',
  'calendar.event.deleteConfirm.message': 'กิจกรรมที่ลบแล้วจะกู้คืนไม่ได้ และการแจ้งเตือนของกิจกรรมนั้นจะถูกยกเลิกด้วย',
  'calendar.event.discard.title': 'ยกเลิกการเปลี่ยนแปลงหรือไม่?',
  'calendar.event.discard.message': 'สิ่งที่คุณพิมพ์ในกิจกรรมนี้จะไม่ถูกบันทึก',
  'calendar.event.discard.keep': 'แก้ไขต่อ',
  'calendar.event.discard.confirm': 'ไม่บันทึก',
  'calendar.event.error.name': 'โปรดระบุชื่อกิจกรรม',
  'calendar.event.error.nameTooLong': 'ชื่อมีได้ไม่เกิน {max} ตัวอักษร',
  'calendar.event.error.descriptionTooLong': 'คำอธิบายมีได้ไม่เกิน {max} ตัวอักษร',
  'calendar.event.error.start': 'โปรดเลือกเวลาเริ่ม',
  'calendar.event.error.endAfterStart': 'เวลาสิ้นสุดต้องอยู่หลังเวลาเริ่ม',
  'calendar.event.added': 'เพิ่มกิจกรรม "{name}" แล้ว',
  'calendar.event.saved': 'บันทึกกิจกรรม "{name}" แล้ว',
  'calendar.event.deleted': 'ลบกิจกรรม "{name}" แล้ว',

  // The reminder of a calendar event as a notification (package 4): title, the body with the name, the body without it
  'calendar.event.notify.title': 'การแจ้งเตือนกิจกรรม',
  'calendar.event.notify.named': 'กิจกรรม "{name}" จะเริ่มในวันที่ {date} เวลา {time}',
  'calendar.event.notify.generic': 'กิจกรรมในปฏิทินของคุณจะเริ่มในวันที่ {date} เวลา {time}',
};
export default messages;
