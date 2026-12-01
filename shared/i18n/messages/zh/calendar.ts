/** zh - calendar messages. Keys are prefixed 'calendar.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Calendar page (src/pages/CalendarPage.tsx) -------------------------------------------
  'calendar.title': '日历',
  'calendar.nav.previousMonth': '上个月',
  'calendar.nav.nextMonth': '下个月',
  'calendar.nav.label': '日历导航',
  'calendar.select.month': '月',
  'calendar.select.year': '年',
  // The calendar-system select ("Gregorian / Hebrew / Hijri"); it decides the day numbers and the holidays of the grid
  'calendar.select.system': '历法',
  'calendar.system.gregorian': '公历',
  'calendar.system.hebrew': '希伯来历',
  'calendar.system.hijri': '伊斯兰历（希吉来历）',
  // {label} = one of the calendar.system.* names
  'calendar.system.unsupported': '{label}（此浏览器不支持）',
  'calendar.system.legend':
    '当前显示的历法：{label}。日期数字和节日均按此历法显示；本月在其他历法中对应的时间范围显示在表格上方。',

  // The month's span in the two calendars that are NOT the selected one: one full sentence each, shown above the table.
  // {month} = the month title ("Tishri 5787", "September 2026"); the "Lead" forms open the line with it.
  // Gregorian span: {from} / {to} = civil dates in the language's numeric form ("12/09/2026"; "12.09.2026" in Hebrew)
  'calendar.span.gregorian': '{month}的时间范围为 {from} 至 {to}',
  // Hebrew span: {from} / {to} = full Hebrew dates ("19 Elul 5786")
  'calendar.span.hebrewLead': '{month}在希伯来历中：从 {from} 到 {to}',
  'calendar.span.hebrew': '在希伯来历中：从 {from} 到 {to}',
  // Hijri span: {from} / {to} = full Hijri dates ("1 Rabiʻ II 1448")
  'calendar.span.hijriLead': '{month}在伊斯兰历中：从 {from} 到 {to}',
  'calendar.span.hijri': '在伊斯兰历中：从 {from} 到 {to}',

  // Month grid cells ---------------------------------------------------------------------
  // Short metric texts printed in a cell ("Md 7 · En 6"); the legend below explains them
  'calendar.cell.mood': '心情 {value}',
  'calendar.cell.energy': '精力 {value}',
  'calendar.cell.habits': '习惯 {done}/{total}',
  // Visible marker of a day with entries ("● entry" / "● 3 entries")
  'calendar.cell.entryMarker': '● {count, plural, other {# 条记录}}',
  // Accessible name of a cell: "{weekday} {date}" then ": " then the details
  // {weekday} = "Monday", {date} = "7 September" or the full date in the selected calendar ("1 Tishri 5787")
  'calendar.cell.date': '{date} {weekday}',
  // {details} = comma-separated list: the holidays of the selected calendar, mood, energy, habits, entries
  'calendar.cell.aria': '{date}：{details}',
  'calendar.cell.ariaToday': '今天，{date}：{details}',
  'calendar.cell.hasEntry': '{count, plural, other {有 # 条记录}}',
  'calendar.cell.eventMarker': '◆ {count, plural, other {# 个日程}}',
  'calendar.cell.hasEvent': '{count, plural, other {有 # 个日程}}',
  'calendar.cell.habitsDone': '已完成 {done}/{total} 个习惯',
  'calendar.cell.noData': '无数据',
  'calendar.legend': '图例：心情 = 平均心情，精力 = 平均精力，习惯 = 已完成数/习惯总数。● 表示当天有记录，◆ 表示当天有日程。',
  'calendar.keyboardHint':
    '键盘导航：方向键在日期之间移动，Home/End 跳到本周的第一天和最后一天，PageUp/PageDown 切换月份，Enter 打开当天的记录和日程。',

  // Holidays and the selected calendar's date (src/pages/entries/CalendarExtras.tsx, DayPage.tsx, EntryPage.tsx)
  // Day page subtitle: {value} = the full date in that calendar
  'calendar.extras.hebrewDateValue': '希伯来历日期：{value}',
  'calendar.extras.hijriDateValue': '伊斯兰历日期：{value}',
  'calendar.extras.holidaysHeading': '节日与纪念日',
  // "+N" badge when a cell has more holidays than it can show, and its tooltip
  'calendar.extras.more': '+{count}',
  // {names} = comma-separated holiday names
  'calendar.extras.moreTitle': '另外还有 {count} 个：{names}',
  'calendar.extras.legendTitle': '节日图例',
  'calendar.extras.hijriNote': '伊斯兰历日期和节日依据乌姆古拉历（Umm al-Qura），可能相差一天。',
  // Shown when the remembered calendar is unavailable in this browser (the Gregorian calendar is shown instead)
  'calendar.extras.hebrewUnsupported':
    '此浏览器不支持希伯来历，因此不显示希伯来历日期和犹太节日。',
  'calendar.extras.hijriUnsupported':
    '此浏览器不支持伊斯兰历，因此不显示伊斯兰历日期和穆斯林节日。',
  // Multi-day holidays: "Day 2 of 8"
  'calendar.extras.dayOf': '第 {index} 天（共 {count} 天）',

  // The reminder choices of a calendar event, in this order (the event form's choice box, the event's lines in the exports)
  'calendar.event.reminder.1w': '提前一周',
  'calendar.event.reminder.3d': '提前 3 天',
  'calendar.event.reminder.1d': '提前一天',
  'calendar.event.reminder.1h': '提前一小时',
  'calendar.event.reminder.none': '不提醒',

  'calendar.day.viewEntries': '{count, plural, =1 {查看这一天写的记录} other {查看这一天写的 # 条记录}}',
  'calendar.day.eventsHeading': '这一天的日程',
  'calendar.day.noEvents': '这一天还没有日程。',
  'calendar.day.addEvent': '添加日程',
  'calendar.day.eventsUnavailable': '日记服务器更新后即可使用日程。',
  'calendar.day.eventsLoadFailed': '无法加载这一天的日程。',
  'calendar.event.timeRange': '从 {start} 到 {end}',
  'calendar.event.timeStart': '{start} 开始',
  'calendar.event.reminderLine': '提醒：{when}',

  'calendar.event.addTitle': '添加日程',
  'calendar.event.editTitle': '编辑日程：{name}',
  'calendar.event.forDate': '日期：{date}',
  'calendar.event.field.name': '日程名称',
  'calendar.event.field.description': '日程描述',
  'calendar.event.field.start': '开始时间',
  'calendar.event.field.end': '结束时间',
  'calendar.event.hint.end': '如果没有结束时间，可以留空。',
  'calendar.event.field.reminder': '日程提醒',
  'calendar.event.hint.reminder': '在日程开始前多久收到提醒。',
  'calendar.event.reminderPassed': '此提醒的时间已过，因此不会发送提醒。',
  'calendar.event.reminderOff': '提醒已在“设置 - 提醒”中关闭。关闭期间不会显示任何提醒。',
  'calendar.event.reminderWhileOpen': '在电脑或浏览器上，只有日记打开时才会显示提醒；如果日程尚未开始，下次打开日记时也会显示。',
  'calendar.event.submitAdd': '添加日程',
  'calendar.event.delete': '删除日程',
  'calendar.event.deleteConfirm.title': '要删除日程“{name}”吗？',
  'calendar.event.deleteConfirm.message': '删除的日程无法恢复，其提醒也会一并取消。',
  'calendar.event.discard.title': '要放弃更改吗？',
  'calendar.event.discard.message': '您在此日程中输入的内容将不会保存。',
  'calendar.event.discard.keep': '继续编辑',
  'calendar.event.discard.confirm': '不保存',
  'calendar.event.error.name': '请输入日程名称',
  'calendar.event.error.nameTooLong': '名称最多 {max} 个字符',
  'calendar.event.error.descriptionTooLong': '描述最多 {max} 个字符',
  'calendar.event.error.start': '请选择开始时间',
  'calendar.event.error.endAfterStart': '结束时间必须晚于开始时间',
  'calendar.event.added': '已添加日程“{name}”。',
  'calendar.event.saved': '已保存日程“{name}”。',
  'calendar.event.deleted': '已删除日程“{name}”。',

  // The reminder of a calendar event as a notification (package 4): title, the body with the name, the body without it
  'calendar.event.notify.title': '日程提醒',
  'calendar.event.notify.named': '日程“{name}”将于 {date} {time} 开始。',
  'calendar.event.notify.generic': '您日历中的一个日程将于 {date} {time} 开始。',
};
export default messages;
