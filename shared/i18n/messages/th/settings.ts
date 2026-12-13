/** th - settings messages. Keys are prefixed 'settings.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Language card (src/pages/settings/LanguageSection.tsx, src/context/LanguageContext.tsx)
  'settings.language.title': 'ภาษา',
  'settings.language.label': 'ภาษาของอินเทอร์เฟซ',
  'settings.language.hint':
    'ไดอารี่ทั้งหมดจะเปลี่ยนเป็นภาษาที่เลือกทันที ก่อนลงชื่อเข้าใช้ ระบบจะจดจำตัวเลือกไว้บนอุปกรณ์นี้ และหลังจากลงชื่อเข้าใช้จะบันทึกไว้ในบัญชีของคุณ',
  'settings.language.changed': 'เปลี่ยนภาษาแล้ว: {language}',
  'settings.language.saveFailed': 'เปลี่ยนภาษาบนอุปกรณ์นี้แล้ว แต่บันทึกลงในบัญชีไม่สำเร็จ',

  // Page titles (src/pages/SettingsPage.tsx, BackupPage.tsx)
  'settings.title': 'การตั้งค่า',
  'settings.backup.pageTitle': 'สำรองข้อมูล กู้คืน และส่งออก',
  'settings.actionCancelled': 'ยกเลิกการดำเนินการแล้ว',

  // Account card (src/pages/settings/AccountSection.tsx, ProfileEditor.tsx, ChangePasswordDialog.tsx)
  'settings.account.title': 'บัญชี',
  'settings.account.anonymousText':
    'การตั้งค่าบัญชี ความปลอดภัย การแจ้งเตือน และข้อมูลจะใช้ได้หลังจากลงชื่อเข้าใช้ ส่วนการตั้งค่าการแสดงผลจะเก็บไว้บนอุปกรณ์นี้แม้ไม่มีบัญชี',
  'settings.account.setEmail': 'ตั้งค่า',
  'settings.account.setEmailTitle': 'ตั้งค่าที่อยู่อีเมล',
  'settings.account.emailSaved': 'บันทึกที่อยู่อีเมลแล้ว',
  'settings.account.editDetails': 'แก้ไขข้อมูล',
  'settings.account.editDetailsHint': 'ชื่อจะใช้ในคำทักทายที่ด้านบนของไดอารี่ด้วย',
  'settings.account.emailPassword': 'รหัสผ่านบัญชีของคุณ',
  'settings.account.emailPasswordHint': 'จำเป็นสำหรับการเปลี่ยนที่อยู่อีเมล เพราะอีเมลรีเซ็ตรหัสผ่านจะส่งไปที่ที่อยู่นี้',
  'settings.account.profileSaved': 'บันทึกข้อมูลของคุณแล้ว',
  'settings.account.noChanges': 'ไม่มีการเปลี่ยนแปลง',
  'settings.account.changePassword': 'เปลี่ยนรหัสผ่าน',
  'settings.account.logout': 'ออกจากระบบ',
  'settings.account.logoutQuestion': 'ออกจากระบบไดอารี่หรือไม่? หากต้องการกลับมา คุณจะต้องใส่ชื่อผู้ใช้และรหัสผ่านอีกครั้ง',
  'settings.account.oldPassword': 'รหัสผ่านเดิม',
  'settings.account.newPassword': 'รหัสผ่านใหม่',
  'settings.account.confirmNewPassword': 'ยืนยันรหัสผ่านใหม่',
  'settings.account.newPasswordHint': 'อย่างน้อย {min} ตัวอักษร โดยมีทั้งตัวอักษรและตัวเลข',
  'settings.account.passwordChanged': 'เปลี่ยนรหัสผ่านเรียบร้อยแล้ว',
  'settings.account.wrongOldPassword': 'รหัสผ่านเดิมไม่ถูกต้อง โปรดลองอีกครั้ง',
  'settings.account.passwordChangeHint': 'การเปลี่ยนรหัสผ่านจะเข้ารหัสไดอารี่ใหม่และออกจากระบบบนอุปกรณ์อื่นทั้งหมด',
  // Account ID row (hosted server only): the server owner copies it to turn the owner cards on.
  'settings.account.accountId': 'รหัสบัญชี',
  'settings.account.copyAccountId': 'คัดลอกรหัสบัญชี',
  'settings.account.accountIdCopied': 'คัดลอกรหัสบัญชีแล้ว',
  'settings.account.accountIdCopyFailed': 'คัดลอกไม่สำเร็จ โปรดเลือกรหัสบัญชีแล้วคัดลอกเอง',
  'settings.account.accountIdHint': 'เฉพาะเจ้าของเซิร์ฟเวอร์เท่านั้นที่ต้องใช้รหัสนี้ เพื่อเปิดการ์ดสำหรับเจ้าของ',

  // Connected devices (src/pages/settings/SessionsList.tsx)
  'settings.devices.title': 'อุปกรณ์ที่เชื่อมต่อ',
  'settings.devices.hint': 'อุปกรณ์ทั้งหมดที่กำลังลงชื่อเข้าใช้บัญชีนี้อยู่ การยกเลิกการเชื่อมต่ออุปกรณ์จะสิ้นสุดเซสชันของอุปกรณ์นั้นทันที',
  'settings.devices.current': 'อุปกรณ์ปัจจุบัน',
  'settings.devices.remembered': 'จดจำฉันไว้',
  'settings.devices.unknown': 'อุปกรณ์ที่ไม่มีชื่อ',
  'settings.devices.connectedAt': 'ลงชื่อเข้าใช้เมื่อ',
  'settings.devices.lastSeen': 'กิจกรรมล่าสุด',
  'settings.devices.revoke': 'ยกเลิกการเชื่อมต่อ',
  'settings.devices.revokeName': 'ยกเลิกการเชื่อมต่อ {device}',
  'settings.devices.none': 'ไม่มีอุปกรณ์ที่เชื่อมต่อ',
  'settings.devices.revoked': 'ยกเลิกการเชื่อมต่ออุปกรณ์ "{device}" แล้ว',

  // Display card (src/pages/settings/DisplaySection.tsx)
  'settings.display.title': 'การแสดงผล',
  'settings.display.theme': 'ธีม',
  'settings.display.themeOption.system': 'ตามระบบ',
  'settings.display.themeOption.light': 'สว่าง',
  'settings.display.themeOption.dark': 'มืด',
  'settings.display.themeOption.highContrast': 'คอนทราสต์สูง',
  'settings.display.themeChanged': 'เปลี่ยนธีมแล้ว: {label}',
  'settings.display.fontScale': 'ขนาดตัวอักษร',
  'settings.display.fontScaleOption.small': 'เล็ก ({percent}%)',
  'settings.display.fontScaleOption.normal': 'ปกติ ({percent}%)',
  'settings.display.fontScaleOption.large': 'ใหญ่ ({percent}%)',
  'settings.display.fontScaleOption.veryLarge': 'ใหญ่มาก ({percent}%)',
  'settings.display.fontScaleOption.huge': 'ใหญ่พิเศษ ({percent}%)',
  'settings.display.fontScaleOption.custom': 'กำหนดเอง ({percent}%)',
  'settings.display.fontScaleChanged': 'เปลี่ยนขนาดตัวอักษรแล้ว: {label}',
  'settings.display.reduceMotion': 'ลดการเคลื่อนไหว',
  'settings.display.reduceMotionHint': 'ปิดภาพเคลื่อนไหวและเอฟเฟกต์การเปลี่ยนหน้าในอินเทอร์เฟซ',
  'settings.display.reduceMotionOn': 'เปิดการลดการเคลื่อนไหวแล้ว',
  'settings.display.reduceMotionOff': 'ปิดการลดการเคลื่อนไหวแล้ว',
  'settings.display.firstDayOfWeek': 'วันแรกของสัปดาห์',
  'settings.display.sunday': 'วันอาทิตย์',
  'settings.display.monday': 'วันจันทร์',
  'settings.display.firstDayChanged': 'สัปดาห์จะเริ่มต้นด้วย{label}',
  'settings.display.anonymousHint': 'การตั้งค่าจะเก็บไว้ในเบราว์เซอร์นี้ และหลังจากลงชื่อเข้าใช้จะบันทึกไว้ในบัญชีของคุณ',

  // Security card (src/pages/settings/SecuritySection.tsx)
  'settings.security.title': 'ความปลอดภัย',
  'settings.security.autoLock': 'ล็อกอัตโนมัติเมื่อไม่มีการใช้งาน',
  'settings.security.autoLockHint': 'เมื่อครบเวลาที่เลือก ไดอารี่จะแสดงหน้าจอล็อกและขอรหัสผ่าน โดยคุณยังคงลงชื่อเข้าใช้อยู่',
  'settings.security.autoLockOff': 'ปิด',
  'settings.security.autoLockChanged': 'ล็อกอัตโนมัติ: {label}',
  'settings.security.lockNow': 'ล็อกตอนนี้',
  'settings.security.lockNowHint': 'กด Ctrl+L เพื่อล็อกได้ทุกเมื่อ',

  // Reminders card (src/pages/settings/RemindersSection.tsx)
  'settings.reminders.title': 'การแจ้งเตือน',
  'settings.reminders.enabled': 'แสดงการแจ้งเตือน',
  'settings.reminders.hint': 'การแจ้งเตือนเป็นการแจ้งเตือนภายในเครื่องเท่านั้น - บนคอมพิวเตอร์หรือในเบราว์เซอร์ที่เปิดไดอารี่อยู่ ไม่มีสิ่งใดถูกส่งออกไปภายนอก',
  'settings.reminders.hintPhone': 'บนโทรศัพท์เครื่องนี้ การเตือนจะมาถึงเป็นการแจ้งเตือน แม้ปิดแอปอยู่ การเตือนถูกสร้างขึ้นในโทรศัพท์เอง ไม่มีสิ่งใดถูกส่งออกไปภายนอก',
  'settings.reminders.explanation': 'เวลาแจ้งเตือนของนิสัยกำหนดในหน้านิสัย ส่วนการแจ้งเตือนของกิจกรรมกำหนดในตัวกิจกรรมเองในปฏิทิน ขณะที่ตัวเลือกนี้ปิดอยู่ จะไม่มีการแจ้งเตือนใด ๆ',
  'settings.reminders.on': 'เปิดการแจ้งเตือนแล้ว',
  'settings.reminders.off': 'ปิดการแจ้งเตือนแล้ว',
  'settings.reminders.habitsLink': 'ไปที่หน้านิสัย',

  // Privacy card (src/pages/settings/PrivacySection.tsx)
  // Link to the privacy policy page of the diary server (src/components/legal/PrivacyPolicyLink.tsx)
  'settings.privacy.policyLink': 'นโยบายความเป็นส่วนตัว',
  'settings.privacy.termsLink': 'ข้อกำหนดการใช้งาน',
  'settings.privacy.title': 'ความเป็นส่วนตัว',
  'settings.privacy.offlineLabel': 'โหมดความเป็นส่วนตัวแบบออฟไลน์',
  'settings.privacy.offlineHint': 'เมื่อเปิดโหมดนี้ แอปจะไม่เปิดการเชื่อมต่อเครือข่ายใด ๆ ยกเว้นกับเซิร์ฟเวอร์ภายในเครื่องของตัวเอง ปิดโหมดนี้เฉพาะเมื่อคุณใช้การเข้าถึงระยะไกลเท่านั้น',
  'settings.privacy.offlineOn': 'เปิดโหมดความเป็นส่วนตัวแบบออฟไลน์แล้ว',
  'settings.privacy.offlineOff': 'ปิดโหมดความเป็นส่วนตัวแบบออฟไลน์แล้ว',
  // Data card (src/pages/settings/DataSection.tsx)
  'settings.data.title': 'ข้อมูล',
  'settings.data.reassurance': 'ข้อมูลไดอารี่ของคุณถูกเก็บไว้ในบัญชีส่วนตัวของคุณและเข้ารหัสแบบต้นทางถึงปลายทาง',
  'settings.data.seedDemo': 'โหลดข้อมูลตัวอย่าง',
  'settings.data.seedDemoTitle': 'กำลังโหลดข้อมูลตัวอย่าง',
  'settings.data.seedDemoMessage':
    'ขณะนี้ไดอารี่ยังว่างอยู่ ระบบจะสร้างบันทึกและนิสัยสมมติประมาณ {days} วัน เพื่อให้คุณได้ลองใช้ข้อสังเกต สถิติ และการค้นหา คุณแก้ไขและลบข้อมูลเหล่านี้ได้เหมือนบันทึกอื่น ๆ',
  'settings.data.seedDemoConfirm': 'โหลด',
  'settings.data.seedDemoDone':
    'โหลด {entries, plural, other {# บันทึก}} {habits, plural, other {# นิสัย}} และ {logs, plural, other {การบันทึกนิสัย # รายการ}} แล้ว',

  // Delete account card - the last card of the page (src/pages/settings/DeleteAccountSection.tsx)
  'settings.deleteAccount.title': 'ลบบัญชี',
  'settings.deleteAccount.warning':
    'การลบบัญชีจะลบบัญชีนี้อย่างถาวรพร้อมไดอารี่ นิสัย กิจกรรมในปฏิทิน และการตั้งค่าทั้งหมด และออกจากระบบในทุกอุปกรณ์ ไม่สามารถกู้คืนได้ ไฟล์สำรองข้อมูลที่คุณบันทึกไว้ที่อื่นจะไม่ได้รับผลกระทบ',
  'settings.deleteAccount.button': 'ลบบัญชี',
  'settings.deleteAccount.dialogTitle': 'ลบบัญชี "{username}" หรือไม่?',
  'settings.deleteAccount.passwordHint': 'ใส่รหัสผ่านของบัญชีเพื่อยืนยัน',
  'settings.deleteAccount.understand': 'ฉันเข้าใจว่าการดำเนินการนี้ไม่สามารถย้อนกลับได้',
  'settings.deleteAccount.confirm': 'ลบบัญชีอย่างถาวร',
  'settings.deleteAccount.done': 'ลบข้อมูลทั้งหมดและบัญชีแล้ว',
  'settings.deleteAccount.wrongPassword': 'รหัสผ่านไม่ถูกต้อง โปรดลองอีกครั้ง',
  'settings.deleteAccount.ownerRemote':
    'บัญชีของคุณเป็นเจ้าของการเข้าถึงระยะไกลบนคอมพิวเตอร์เครื่องนี้ เมื่อลบบัญชี การเข้าถึงระยะไกลจะถูกปิดและการตั้งค่า (ที่อยู่และโทเค็น DuckDNS, ใบรับรอง) จะถูกลบ บัญชีที่เก่าที่สุดที่เหลืออยู่จะกลายเป็นเจ้าของและตั้งค่าใหม่ได้',
  'settings.deleteAccount.ownerMail':
    'บัญชีของคุณเป็นเจ้าของอีเมลสำหรับรีเซ็ตรหัสผ่านบนคอมพิวเตอร์เครื่องนี้ เมื่อลบบัญชี การส่งอีเมลจะถูกปิดและการตั้งค่า (บัญชีผู้ส่งและรหัสผ่านสำหรับแอป) จะถูกลบ บัญชีที่เก่าที่สุดที่เหลืออยู่จะกลายเป็นเจ้าของและตั้งค่าใหม่ได้',
  'settings.deleteAccount.ownerBoth':
    'บัญชีของคุณเป็นเจ้าของการเข้าถึงระยะไกลและอีเมลสำหรับรีเซ็ตรหัสผ่านบนคอมพิวเตอร์เครื่องนี้ เมื่อลบบัญชี ทั้งสองอย่างจะถูกปิดและการตั้งค่า (ที่อยู่และโทเค็น DuckDNS, ใบรับรอง, บัญชีผู้ส่งและรหัสผ่านสำหรับแอป) จะถูกลบ บัญชีที่เก่าที่สุดที่เหลืออยู่จะกลายเป็นเจ้าของและตั้งค่าใหม่ได้',
  // The owner line on the Your Personal Diary server (hosted mode): its owner is DIARY_OWNER_ID only, and deleting
  // the owner erases the mail settings and the addresses chosen for the website (the address written on it and the
  // address of its "Contact us" form), and promotes nobody (server/src/hosted/owner.ts, server/src/hosted/site-contact.ts,
  // docs/API.md "בעלות"). It names the page exactly as its title: "Owner settings" (shell.route.ownerSettings). A
  // connected domain is not bound to the owner account, so it keeps working (docs/server-tasks/OWNER-PAGE.md, decision
  // I.17); if the Domain card waits for a later version, the sentence "A connected domain keeps working." is left out.
  'settings.deleteAccount.ownerHosted':
    'บัญชีของคุณเป็นเจ้าของเซิร์ฟเวอร์ไดอารี่ เมื่อลบบัญชี อีเมลรีเซ็ตรหัสผ่านของทุกบัญชีและข้อความจากแบบฟอร์ม "ติดต่อเรา" ของเว็บไซต์จะหยุดส่ง และการตั้งค่าอีเมล (บัญชีผู้ส่งและรหัสผ่านสำหรับแอป) รวมถึงที่อยู่ที่คุณเลือกไว้สำหรับเว็บไซต์จะถูกลบ จากนั้นเว็บไซต์จะกลับไปแสดงที่อยู่ดั้งเดิม โดเมนที่เชื่อมต่อไว้จะยังใช้งานได้ต่อไป จะไม่มีบัญชีอื่นกลายเป็นเจ้าของ จึงไม่มีใครเปิดหน้า "การตั้งค่าสำหรับเจ้าของ" หรือเตรียมไฟล์เก็บถาวรของเซิร์ฟเวอร์ได้ หากคุณสมัครใช้งานใหม่ บัญชีใหม่จะได้รหัสบัญชีใหม่ และต้องตั้งค่า DIARY_OWNER_ID บนเซิร์ฟเวอร์เป็นรหัสนั้นอีกครั้ง',

  // Diagnostics card (src/pages/settings/DiagnosticsSection.tsx, desktop only)
  'settings.diagnostics.title': 'การวินิจฉัย',
  'settings.diagnostics.hint': 'ข้อมูลทางเทคนิคของเซิร์ฟเวอร์ภายในเครื่องที่ทำงานอยู่เบื้องหลัง มีประโยชน์เมื่อมีบางอย่างทำงานผิดปกติ',
  'settings.diagnostics.uiVersion': 'เวอร์ชันอินเทอร์เฟซ',
  'settings.diagnostics.serverVersion': 'เวอร์ชันเซิร์ฟเวอร์',
  'settings.diagnostics.port': 'พอร์ต',
  'settings.diagnostics.lanStatus': 'การเข้าถึงผ่านเครือข่าย',
  'settings.diagnostics.lanOn': 'เปิด',
  'settings.diagnostics.lanOff': 'ปิด',
  'settings.diagnostics.startedAt': 'เริ่มทำงานเมื่อ',
  'settings.diagnostics.showServerLog': 'แสดงล็อกของเซิร์ฟเวอร์',
  'settings.diagnostics.hideServerLog': 'ซ่อนล็อกของเซิร์ฟเวอร์',
  'settings.diagnostics.serverLog': 'ล็อกของเซิร์ฟเวอร์',
  'settings.diagnostics.serverLogEmpty': 'ล็อกของเซิร์ฟเวอร์ว่างเปล่า',
  'settings.diagnostics.serverLogLoaded': 'โหลดล็อกของเซิร์ฟเวอร์แล้ว: {count, plural, other {# บรรทัด}}',
  'settings.diagnostics.serverLogFailed': 'ไม่สามารถอ่านล็อกของเซิร์ฟเวอร์ได้',
  'settings.diagnostics.restartServer': 'รีสตาร์ตเซิร์ฟเวอร์',
  'settings.diagnostics.restartTitle': 'กำลังรีสตาร์ตเซิร์ฟเวอร์',
  'settings.diagnostics.restartMessage':
    'เซิร์ฟเวอร์ภายในเครื่องจะถูกปิดและเริ่มใหม่ และอินเทอร์เฟซจะโหลดใหม่เพื่อเชื่อมต่ออีกครั้ง หากไม่ได้เลือก "จดจำฉันไว้" คุณอาจต้องลงชื่อเข้าใช้อีกครั้ง',
  'settings.diagnostics.restartConfirm': 'รีสตาร์ต',
  'settings.diagnostics.restarting': 'เซิร์ฟเวอร์กำลังรีสตาร์ต อินเทอร์เฟซจะโหลดใหม่ในอีกสักครู่',
  'settings.diagnostics.restartFailed': 'รีสตาร์ตเซิร์ฟเวอร์ไม่สำเร็จ',

  // Data card: phone (LAN) access, desktop only (src/pages/settings/LanAccessSection.tsx)
  'settings.lan.title': 'การเข้าถึงจากโทรศัพท์ผ่านเครือข่ายในบ้าน',
  'settings.lan.label': 'การเข้าถึงจากโทรศัพท์ผ่านเครือข่ายในบ้าน',
  'settings.lan.hint': 'เซิร์ฟเวอร์ภายในเครื่องจะรับการเชื่อมต่อผ่านเครือข่าย Wi-Fi ในบ้านด้วย เพื่อให้เปิดไดอารี่เดียวกันจากโทรศัพท์ได้ ข้อมูลจะไม่ออกไปนอกบ้าน',
  'settings.lan.onlyFromComputer': 'เปิดหรือปิดการเข้าถึงจากโทรศัพท์ได้จากคอมพิวเตอร์ที่ติดตั้งไดอารี่เท่านั้น',
  'settings.lan.enabled': 'เปิดการเข้าถึงจากโทรศัพท์แล้ว',
  'settings.lan.disabled': 'ปิดการเข้าถึงจากโทรศัพท์แล้ว',
  'settings.lan.ownerOnly': 'เฉพาะบัญชีเจ้าของคอมพิวเตอร์เครื่องนี้ (บัญชีแรกที่สร้างบนเครื่อง) เท่านั้นที่เปิดหรือปิดการเข้าถึงจากโทรศัพท์ได้',
  'settings.lan.statusOn': 'การเข้าถึงจากโทรศัพท์เปิดอยู่',
  'settings.lan.statusOff': 'การเข้าถึงจากโทรศัพท์ปิดอยู่',
  'settings.lan.confirmTitle': 'เปิดการเข้าถึงจากโทรศัพท์',
  'settings.lan.confirmMessage': 'โทรศัพท์และคอมพิวเตอร์ในเครือข่ายบ้านจะเปิดหน้าเข้าสู่ระบบของไดอารี่ได้ ใส่รหัสผ่านบัญชีของคุณเพื่อยืนยัน',
  'settings.lan.urlsTitle': 'ที่อยู่สำหรับเปิดบนโทรศัพท์',
  'settings.lan.noUrls': 'ไม่พบที่อยู่เครือข่าย โปรดตรวจสอบว่าคอมพิวเตอร์เชื่อมต่อ Wi-Fi อยู่ แล้วลองอีกครั้ง',
  'settings.lan.copy': 'คัดลอก',
  'settings.lan.copyName': 'คัดลอก {url}',
  'settings.lan.copied': 'คัดลอกที่อยู่ {url} แล้ว',
  'settings.lan.copyFailed': 'คัดลอกไม่สำเร็จ คุณเลือกที่อยู่แล้วคัดลอกเองได้',
  'settings.lan.instructionsTitle': 'วิธีเชื่อมต่อจากโทรศัพท์',
  'settings.lan.instructions.sameNetwork': 'ตรวจสอบว่าโทรศัพท์เชื่อมต่อกับเครือข่าย Wi-Fi เดียวกับคอมพิวเตอร์',
  'settings.lan.instructions.openUrl': 'เปิดที่อยู่ใดที่อยู่หนึ่งด้านบนในเบราว์เซอร์ของโทรศัพท์ แล้วลงชื่อเข้าใช้ด้วยชื่อผู้ใช้และรหัสผ่านเดียวกัน',
  'settings.lan.instructions.firewall': 'ในครั้งแรก Windows Firewall อาจขออนุญาต - ให้อนุญาตการเข้าถึงเฉพาะบนเครือข่ายส่วนตัวเท่านั้น',
  'settings.lan.instructions.sameServer': 'โทรศัพท์จะเห็นทุกอย่างตรงกับที่ทำบนคอมพิวเตอร์ เพราะทั้งสองเครื่องทำงานกับเซิร์ฟเวอร์ภายในเครื่องตัวเดียวกัน',

  // Backup page: backup card (src/pages/settings/BackupCreateSection.tsx)
  'settings.backup.title': 'สำรองข้อมูล',
  'settings.backup.explanation':
    'ไฟล์สำรองข้อมูลคือสำเนาที่เข้ารหัสของไดอารี่ทั้งหมด (บันทึก นิสัย กิจกรรมในปฏิทิน และการตั้งค่า) ในรูปแบบ .mpd โปรดเก็บไว้ในที่ปลอดภัย เช่น ในไดรฟ์ภายนอก หากไม่มีรหัสผ่านจะเปิดไฟล์นี้ไม่ได้',
  'settings.backup.ownPassword': 'ใช้รหัสผ่านอื่นสำหรับไฟล์สำรอง',
  'settings.backup.ownPasswordHint': 'โดยค่าเริ่มต้น ไฟล์สำรองจะเข้ารหัสด้วยรหัสผ่านของบัญชี คุณเลือกรหัสผ่านอื่นสำหรับไฟล์นี้โดยเฉพาะได้',
  'settings.backup.password': 'รหัสผ่านไฟล์สำรอง',
  'settings.backup.passwordConfirm': 'ยืนยันรหัสผ่านไฟล์สำรอง',
  'settings.backup.create': 'สร้างไฟล์สำรองข้อมูล',
  'settings.backup.fileFilter': 'ไฟล์สำรองข้อมูลที่เข้ารหัส',
  'settings.backup.created': 'สร้างไฟล์สำรองแล้ว: {fileName} ({size})',

  // Backup page: restore card (src/pages/settings/RestoreSection.tsx)
  'settings.restore.title': 'กู้คืนจากไฟล์สำรอง',
  'settings.restore.explanation': 'การกู้คืนจะแทนที่ไดอารี่ปัจจุบันด้วยเนื้อหาของไฟล์สำรอง รหัสผ่านของบัญชีจะไม่เปลี่ยน',
  'settings.restore.pickFile': 'เลือกไฟล์สำรอง',
  'settings.restore.fileField': 'ไฟล์สำรอง',
  'settings.restore.fileHint': 'ไฟล์ .mpd ที่สร้างจากหน้านี้',
  'settings.restore.chosenFile': 'ไฟล์',
  'settings.restore.fileSize': 'ขนาด',
  'settings.restore.fileStatus': 'สถานะ',
  'settings.restore.inspecting': 'กำลังตรวจสอบไฟล์…',
  'settings.restore.action': 'กู้คืนจากไฟล์สำรอง',
  'settings.restore.confirmTitle': 'กู้คืนจากไฟล์สำรองหรือไม่?',
  'settings.restore.warning':
    'ไดอารี่ปัจจุบัน ทั้งบันทึก นิสัย กิจกรรมในปฏิทิน และการตั้งค่าทั้งหมด จะถูกแทนที่ด้วยเนื้อหาของไฟล์สำรอง และไม่สามารถย้อนกลับได้ แนะนำให้สร้างไฟล์สำรองของไดอารี่ปัจจุบันไว้ก่อน',
  'settings.restore.confirm': 'กู้คืน',
  'settings.restore.done': 'กู้คืนเสร็จสมบูรณ์: {entries, plural, other {# บันทึก}} และ {habits, plural, other {# นิสัย}}',
  'settings.restore.needFile': 'โปรดเลือกไฟล์สำรอง',
  'settings.restore.invalidFile': 'ไฟล์ที่เลือกไม่ใช่ไฟล์สำรองข้อมูลที่ถูกต้อง',

  // Backup page: export card (src/pages/settings/ExportSection.tsx)
  'settings.export.title': 'ส่งออก',
  'settings.export.explanation':
    'การส่งออกจะสร้างไฟล์บันทึกที่อ่านได้ (ไม่เข้ารหัส) เช่น สำหรับอ่าน พิมพ์ หรือใช้ในโปรแกรมอื่น โปรดเก็บรักษาไฟล์นี้อย่างระมัดระวัง ไฟล์ TXT, JSON และ PDF จะมีกิจกรรมในปฏิทินด้วย',
  'settings.export.format': 'รูปแบบ',
  'settings.export.formatOption.txt': 'TXT - ข้อความ',
  'settings.export.formatOption.csv': 'CSV - ตาราง',
  'settings.export.formatOption.json': 'JSON - ข้อมูลครบถ้วน',
  'settings.export.formatOption.pdf': 'PDF - เอกสาร',
  'settings.export.formatHint.txt': 'ไฟล์ข้อความธรรมดาที่เปิดได้บนคอมพิวเตอร์และโทรศัพท์ทุกเครื่อง',
  'settings.export.formatHint.csv': 'สำหรับเปิดใน Excel หรือโปรแกรมสเปรดชีต',
  'settings.export.formatHint.json': 'ครบทุกช่องข้อมูล เหมาะสำหรับย้ายไปใช้ในโปรแกรมอื่น',
  'settings.export.formatHint.pdf': 'เอกสารที่จัดรูปแบบแล้วสำหรับอ่านและพิมพ์',
  'settings.export.filter.txt': 'ไฟล์ข้อความ',
  'settings.export.filter.csv': 'ไฟล์ CSV',
  'settings.export.filter.json': 'ไฟล์ JSON',
  'settings.export.filter.pdf': 'เอกสาร PDF',
  'settings.export.from': 'ตั้งแต่วันที่',
  'settings.export.to': 'ถึงวันที่',
  'settings.export.rangeHint': 'เว้นว่างไว้เพื่อส่งออกไดอารี่ทั้งหมด',
  'settings.export.rangeError': 'วันที่สิ้นสุดต้องเป็นวันเดียวกับวันที่เริ่มต้นหรือหลังจากนั้น',
  'settings.export.includeHabits': 'รวมนิสัยและการบันทึกนิสัย',
  'settings.export.includeHabitsCsv': 'ไฟล์ CSV มีเฉพาะบันทึกเท่านั้น นิสัยจะรวมอยู่ใน TXT, JSON และ PDF',
  'settings.export.action': 'ส่งออก',
  'settings.export.done': 'ส่งออกเสร็จสมบูรณ์: {count, plural, other {# บันทึก}}',
  'settings.export.doneWithFile': 'ส่งออกเสร็จสมบูรณ์: {count, plural, other {# บันทึก}} {fileName}',
  'settings.export.downloaded': 'ส่งออกเสร็จสมบูรณ์ ดาวน์โหลดไฟล์ {fileName} แล้ว',

  // Remote access card (src/pages/settings/RemoteAccessSection.tsx; the Privacy card's confirmation in PrivacySection.tsx)
  'settings.remote.title': 'การเข้าถึงระยะไกล',
  'settings.remote.intro':
    'เปิดไดอารี่ของคุณได้จากทุกที่ ทั้งจากโทรศัพท์หรือคอมพิวเตอร์เครื่องอื่น ผ่านที่อยู่ DuckDNS ของคุณเอง ไดอารี่ยังคงอยู่บนคอมพิวเตอร์เครื่องนี้และไม่มีสิ่งใดถูกอัปโหลดขึ้นคลาวด์: คอมพิวเตอร์เครื่องนี้ตอบกลับผ่านการเชื่อมต่อ HTTPS ที่เข้ารหัส',
  'settings.remote.switchLabel': 'อนุญาตการเข้าถึงจากอินเทอร์เน็ต',
  'settings.remote.switchHint':
    "ปิดไว้โดยค่าเริ่มต้น ขณะที่เปิดอยู่ คอมพิวเตอร์เครื่องนี้จะติดต่อ DuckDNS (เพื่อให้ที่อยู่ของคุณชี้มาที่เครื่องนี้เสมอ) และ Let's Encrypt (สำหรับใบรับรองความปลอดภัย) จึงต้องปิดโหมดความเป็นส่วนตัวแบบออฟไลน์",
  'settings.remote.enabled': 'เปิดการเข้าถึงระยะไกลแล้ว การตั้งค่าอาจใช้เวลาประมาณสองนาที สถานะด้านล่างจะอัปเดตเอง',
  'settings.remote.disabled': 'ปิดการเข้าถึงระยะไกลแล้ว จะเปิดไดอารี่จากอินเทอร์เน็ตไม่ได้อีก',
  'settings.remote.offlineTurnedOff': "ปิดโหมดความเป็นส่วนตัวแบบออฟไลน์แล้ว เนื่องจากการเข้าถึงระยะไกลต้องเชื่อมต่อกับ DuckDNS และ Let's Encrypt",
  'settings.remote.detailsTitle': 'รายละเอียดการเชื่อมต่อ',
  'settings.remote.hostname': 'ที่อยู่ DuckDNS',
  'settings.remote.hostnameHint': 'ชื่อที่คุณสร้างไว้ที่ duckdns.org เช่น yourpersonaldiary.duckdns.org',
  'settings.remote.hostnameInvalid': 'โปรดใส่ชื่อ DuckDNS เช่น yourpersonaldiary.duckdns.org (ตัวอักษรภาษาอังกฤษ ตัวเลข และขีดกลาง)',
  'settings.remote.token': 'โทเค็น DuckDNS',
  'settings.remote.tokenHint':
    'แสดงอยู่ด้านบนของหน้าของคุณที่ duckdns.org หลังจากลงชื่อเข้าใช้ โทเค็นจะถูกเก็บแบบเข้ารหัสบนคอมพิวเตอร์เครื่องนี้และจะไม่แสดงอีก',
  'settings.remote.tokenSaved': 'มีโทเค็นบันทึกไว้แล้ว เว้นช่องนี้ว่างไว้เพื่อใช้โทเค็นเดิม หรือใส่โทเค็นใหม่เพื่อแทนที่',
  'settings.remote.tokenMissing': 'โปรดใส่โทเค็น DuckDNS ของคุณ',
  'settings.remote.tokenInvalid': 'โทเค็น DuckDNS มีลักษณะเป็น xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx (ตัวเลขและตัวอักษร a ถึง f)',
  'settings.remote.showToken': 'แสดงโทเค็น',
  'settings.remote.publicPort': 'พอร์ตบนเราเตอร์',
  'settings.remote.publicPortHint':
    'พอร์ตที่อินเทอร์เน็ตใช้เข้าถึงคอมพิวเตอร์เครื่องนี้ 443 คือพอร์ต HTTPS มาตรฐาน เปลี่ยนเฉพาะเมื่อผู้ให้บริการอินเทอร์เน็ตของคุณบล็อกพอร์ตนี้',
  'settings.remote.portInvalid': 'โปรดใส่จำนวนเต็มระหว่าง 1 ถึง 65535',
  'settings.remote.upnp': 'เปิดพอร์ตบนเราเตอร์โดยอัตโนมัติ (UPnP)',
  'settings.remote.upnpHint': 'ใช้ได้กับเราเตอร์ในบ้านส่วนใหญ่ หากใช้ไม่ได้ คำแนะนำด้านล่างจะอธิบายวิธีเปิดพอร์ตด้วยตนเอง',
  'settings.remote.save': 'บันทึกรายละเอียด',
  'settings.remote.saved': 'บันทึกรายละเอียดการเข้าถึงระยะไกลแล้ว',
  'settings.remote.test': 'ทดสอบการเชื่อมต่อ',
  'settings.remote.testTitle': 'ผลการทดสอบการเชื่อมต่อ',
  'settings.remote.testDone': 'ทดสอบการเชื่อมต่อเสร็จแล้ว: ผ่าน {passed} จาก {total} รายการ',
  'settings.remote.statusTitle': 'สถานะ',
  'settings.remote.busy': 'กำลังตั้งค่าการเข้าถึงระยะไกล อาจใช้เวลาประมาณสองนาที รายการจะอัปเดตเอง',
  'settings.remote.ready': 'การเข้าถึงระยะไกลพร้อมใช้งานแล้ว ที่อยู่ไดอารี่ของคุณ: {url}',
  'settings.remote.failed': 'ไม่สามารถตั้งค่าการเข้าถึงระยะไกลได้: {message}',
  'settings.remote.lastError': 'ปัญหาล่าสุด: {message}',
  'settings.remote.nextRetry': 'จะลองใหม่อัตโนมัติครั้งถัดไป: {time}',
  'settings.remote.stepAt': 'อัปเดตเมื่อ {time}',
  'settings.remote.state.idle': 'ยังไม่เริ่ม',
  'settings.remote.state.running': 'กำลังดำเนินการ',
  'settings.remote.state.ok': 'เสร็จสิ้น',
  'settings.remote.state.error': 'ล้มเหลว',
  'settings.remote.state.warning': 'คำเตือน',
  'settings.remote.state.skipped': 'ข้าม',
  'settings.remote.step.duckdns': 'ที่อยู่ DuckDNS',
  'settings.remote.step.certificate': "ใบรับรองความปลอดภัย (Let's Encrypt)",
  'settings.remote.step.listener': 'การเชื่อมต่อที่ปลอดภัย (HTTPS)',
  'settings.remote.step.upnp': 'พอร์ตบนเราเตอร์',
  'settings.remote.check.duckdns': 'การอัปเดต DuckDNS',
  'settings.remote.check.upnp': 'เราเตอร์ (UPnP)',
  'settings.remote.check.dns': 'การค้นหาที่อยู่ (DNS)',
  'settings.remote.check.https': 'การเชื่อมต่อ HTTPS',
  'settings.remote.publicIp': 'ที่อยู่ IP สาธารณะ',
  'settings.remote.unknown': 'ไม่ทราบ',
  'settings.remote.certificate': 'ใบรับรอง',
  'settings.remote.certificateValid':
    'ใช้ได้ถึง {date} ({days, plural, other {เหลืออีก # วัน}}) ออกโดย {issuer} และจะต่ออายุโดยอัตโนมัติ',
  'settings.remote.certificateStaging': "นี่คือใบรับรองสำหรับทดสอบ (Let's Encrypt staging) เบราว์เซอร์จะแสดงคำเตือน",
  'settings.remote.noCertificate': 'ยังไม่มีใบรับรอง',
  'settings.remote.renew': 'ต่ออายุใบรับรอง',
  'settings.remote.renewStarted': 'เริ่มต่ออายุใบรับรองแล้ว อาจใช้เวลาประมาณสองนาที',
  'settings.remote.urlTitle': 'ที่อยู่ไดอารี่ของคุณ',
  'settings.remote.urlHint': 'เปิดที่อยู่นี้บนโทรศัพท์หรือคอมพิวเตอร์เครื่องใดก็ได้ แล้วลงชื่อเข้าใช้ด้วยชื่อผู้ใช้และรหัสผ่านของคุณ',
  'settings.remote.noUrl': 'ที่อยู่จะแสดงที่นี่เมื่อการเชื่อมต่อที่ปลอดภัยพร้อมใช้งาน',
  'settings.remote.qrLabel': 'คิวอาร์โค้ดของที่อยู่ {url}',
  'settings.remote.qrHint': 'สแกนโค้ดด้วยกล้องโทรศัพท์เพื่อเปิดที่อยู่',
  'settings.remote.instructionsTitle': 'วิธีการทำงานและสิ่งที่ต้องใช้',
  'settings.remote.instructions.account':
    'สร้างบัญชีฟรีที่ duckdns.org เพิ่มชื่อ (เช่น yourpersonaldiary) แล้วคัดลอกโทเค็นที่แสดงบนหน้านั้น',
  'settings.remote.instructions.enter':
    'ใส่ชื่อและโทเค็นด้านบน ทำเครื่องหมายที่ "อนุญาตการเข้าถึงจากอินเทอร์เน็ต" พิมพ์รหัสผ่านบัญชีของคุณ แล้วเลือกบันทึก',
  'settings.remote.instructions.firstCertificate': 'ใบรับรองแรกอาจใช้เวลาประมาณสองนาที รายการสถานะจะอัปเดตเอง',
  'settings.remote.instructions.keepOn': 'เปิดคอมพิวเตอร์เครื่องนี้และแอปไดอารี่ไว้ เพราะจะเข้าถึงไดอารี่ได้เฉพาะเมื่อทั้งสองทำงานอยู่',
  'settings.remote.instructions.manualForward':
    'หากเปิดพอร์ตบนเราเตอร์โดยอัตโนมัติไม่ได้ ให้เปิดการตั้งค่าเราเตอร์ แล้วส่งต่อพอร์ตภายนอก {publicPort} (TCP) ไปยังที่อยู่ {ip} ของคอมพิวเตอร์เครื่องนี้ พอร์ต {port}',
  'settings.remote.instructions.manualForwardNoIp':
    'หากเปิดพอร์ตบนเราเตอร์โดยอัตโนมัติไม่ได้ ให้เปิดการตั้งค่าเราเตอร์ แล้วส่งต่อพอร์ตภายนอก {publicPort} (TCP) ไปยังคอมพิวเตอร์เครื่องนี้ (ตามที่อยู่ในเครือข่ายภายในบ้าน) พอร์ต {port}',
  'settings.remote.instructions.signIn': 'บนโทรศัพท์ ให้เปิดที่อยู่แล้วลงชื่อเข้าใช้ด้วยชื่อผู้ใช้และรหัสผ่านของคุณ ทุกอย่างที่คุณเขียนไว้จะอยู่ที่นั่น',
  'settings.remote.instructions.firewall':
    'หาก Windows Firewall ถามว่าจะอนุญาต diary-server.exe (ส่วนหนึ่งของ Your Personal Diary) หรือไม่ ให้อนุญาต (อาจต้องได้รับการอนุมัติจากผู้ดูแลระบบ) มิฉะนั้นการเชื่อมต่อจากอินเทอร์เน็ตจะถูกบล็อก',
  'settings.remote.instructions.atHome':
    'เมื่ออยู่ที่บ้านบนเครือข่ายเดียวกัน ที่อยู่อินเทอร์เน็ตอาจเปิดไม่ได้ (เราเตอร์หลายรุ่นไม่รองรับ) ในกรณีนั้นให้ใช้ "การเข้าถึงจากโทรศัพท์ผ่านเครือข่ายในบ้าน" แทน',
  'settings.remote.privacyNote':
    "ความเป็นส่วนตัว: บันทึกของคุณอยู่บนคอมพิวเตอร์เครื่องนี้ และจะถูกส่งแบบเข้ารหัสไปยังอุปกรณ์ที่คุณลงชื่อเข้าใช้เท่านั้น DuckDNS จะรู้ที่อยู่ IP สาธารณะของคอมพิวเตอร์เครื่องนี้ และ Let's Encrypt จะรู้ชื่อที่อยู่ของคุณ ใครก็ตามที่รู้ที่อยู่จะเข้าถึงหน้าลงชื่อเข้าใช้ได้ จึงควรใช้รหัสผ่านที่รัดกุม การใส่รหัสผ่านผิดซ้ำหลายครั้งจะล็อกการลงชื่อเข้าใช้จากอุปกรณ์อื่นไว้ 15 นาที (คอมพิวเตอร์เครื่องนี้ลงชื่อเข้าใช้ได้เสมอ) และไม่สามารถสร้างบัญชีใหม่ผ่านอินเทอร์เน็ตได้",
  'settings.remote.offlineConflictTitle': 'เปิดโหมดความเป็นส่วนตัวแบบออฟไลน์หรือไม่?',
  'settings.remote.offlineConflictMessage':
    "โหมดความเป็นส่วนตัวแบบออฟไลน์ไม่อนุญาตการเชื่อมต่อที่การเข้าถึงระยะไกลต้องใช้ (DuckDNS และ Let's Encrypt) การเปิดโหมดนี้จะปิดการเข้าถึงระยะไกลด้วย และจะเปิดไดอารี่จากอินเทอร์เน็ตไม่ได้อีก",
  'settings.remote.offlineConflictConfirm': 'ปิดการเข้าถึงระยะไกล',
  'settings.remote.disabledByOffline': 'ปิดการเข้าถึงระยะไกลแล้ว',
  'settings.remote.offlineConflictPassword': 'ใส่รหัสผ่านบัญชีของคุณเพื่อปิดการเข้าถึงระยะไกล',
  // Ownership and the locked card (only the account that set remote access up can view or change it).
  'settings.remote.ownerNote': 'มีเพียงบัญชีของคุณที่ดูหรือเปลี่ยนการตั้งค่าเหล่านี้ได้ บัญชีอื่นบนคอมพิวเตอร์เครื่องนี้จะไม่เห็นการ์ดนี้',
  'settings.remote.setupOwnerNote': 'บัญชีที่บันทึกการตั้งค่าเหล่านี้จะเป็นบัญชีเดียวบนคอมพิวเตอร์เครื่องนี้ที่ดูหรือเปลี่ยนการตั้งค่าได้',
  'settings.remote.currentTitle': 'การตั้งค่าปัจจุบัน',
  'settings.remote.summary.state': 'การเข้าถึงระยะไกล',
  'settings.remote.summary.on': 'เปิด',
  'settings.remote.summary.off': 'ปิด',
  'settings.remote.summary.tokenSaved': 'บันทึกไว้แล้ว (เข้ารหัสและจะไม่แสดงอีก)',
  'settings.remote.summary.upnp': 'การเปิดพอร์ตบนเราเตอร์',
  'settings.remote.summary.upnpAuto': 'อัตโนมัติ (UPnP)',
  'settings.remote.summary.upnpManual': 'ด้วยตนเองในการตั้งค่าเราเตอร์',
  'settings.remote.lockedHint': 'การตั้งค่าถูกล็อกอยู่ หากต้องการเปลี่ยน ให้เลือก "เปลี่ยนการตั้งค่า" แล้วใส่รหัสผ่านบัญชีของคุณ',
  'settings.remote.change': 'เปลี่ยนการตั้งค่า',
  'settings.remote.unlockTitle': 'เปลี่ยนการตั้งค่าการเข้าถึงระยะไกล',
  'settings.remote.unlockMessage':
    'เพื่อปกป้องไดอารี่ของคุณ โปรดใส่รหัสผ่านบัญชีก่อนเปลี่ยนว่าจะเข้าถึงไดอารี่จากอินเทอร์เน็ตได้ที่ไหนและอย่างไร',
  'settings.remote.unlocked': 'เปิดให้แก้ไขการตั้งค่าแล้ว เปลี่ยนรายละเอียด แล้วเลือกบันทึก',
  'settings.remote.editCancelled': 'ไม่มีการเปลี่ยนแปลง การตั้งค่าถูกล็อกอีกครั้งแล้ว',
  'settings.remote.savedLocked': 'บันทึกการตั้งค่าการเข้าถึงระยะไกลและล็อกอีกครั้งแล้ว',
  'settings.remote.password': 'รหัสผ่านบัญชีของคุณ',
  'settings.remote.passwordHint': 'จำเป็นสำหรับการบันทึก หลังจากนั้นจะมีเพียงบัญชีนี้ที่ดูหรือเปลี่ยนการเข้าถึงระยะไกลได้',
  'settings.remote.passwordMissing': 'โปรดใส่รหัสผ่านบัญชีของคุณ',
  'settings.remote.wrongPassword': 'รหัสผ่านไม่ถูกต้อง',
  // E-mail for password reset (src/pages/settings/MailSection.tsx; owner-only, locked after setup, like remote access).
  'settings.mail.title': 'อีเมลสำหรับรีเซ็ตรหัสผ่าน',
  'settings.mail.intro':
    'เมื่อมีคนลืมรหัสผ่าน ไดอารี่จะส่งลิงก์และรหัสทางอีเมลเพื่อให้ตั้งรหัสผ่านใหม่ ไดอารี่จึงต้องมีบัญชีอีเมลสำหรับส่ง เช่น ที่อยู่ Gmail ที่คุณสร้างไว้สำหรับไดอารี่',
  'settings.mail.ownerNote':
    'มีเพียงบัญชีของคุณที่ดูหรือเปลี่ยนการตั้งค่าเหล่านี้ได้ บัญชีอื่นบนคอมพิวเตอร์เครื่องนี้จะไม่เห็นการ์ดนี้',
  // The Mail card on a hosted server (MailSettingsView.hostedRule; docs/server-tasks/OWNER-PAGE.md B.13): one of these
  // two paragraphs, right after the owner note. Translator note: {address} is the website's original address (an
  // e-mail address, shown left to right): keep it at the end, after the colon.
  'settings.mail.hostedRule':
    'การเปลี่ยนแปลงทุกครั้งที่นี่จะมีอีเมลแจ้งไปที่ที่อยู่ของบัญชีคุณและที่อยู่ดั้งเดิมของเว็บไซต์ บนเซิร์ฟเวอร์นี้ อีเมลจะส่งผ่าน Gmail เท่านั้น และส่งจากที่อยู่ดั้งเดิมของเว็บไซต์เท่านั้น: {address}',
  // The same, when the release has no original address (only the Gmail rule applies)
  'settings.mail.hostedRuleGmail':
    'บนเซิร์ฟเวอร์นี้ อีเมลจะส่งผ่าน Gmail เท่านั้น การเปลี่ยนแปลงทุกครั้งที่นี่จะมีอีเมลแจ้งไปที่ที่อยู่ของบัญชีคุณ',
  'settings.mail.setupOwnerNote':
    'บัญชีที่บันทึกการตั้งค่าเหล่านี้จะเป็นบัญชีเดียวบนคอมพิวเตอร์เครื่องนี้ที่ดูหรือเปลี่ยนการตั้งค่าได้',
  'settings.mail.switchLabel': 'ส่งอีเมลรีเซ็ตรหัสผ่าน',
  'settings.mail.switchHint':
    'ขณะที่เปิดอยู่ ไดอารี่จะเชื่อมต่อกับเซิร์ฟเวอร์อีเมลเฉพาะเพื่อส่งอีเมลรีเซ็ตรหัสผ่านและอีเมลทดสอบเท่านั้น',
  'settings.mail.detailsTitle': 'บัญชีผู้ส่ง',
  'settings.mail.address': 'ที่อยู่ Gmail',
  'settings.mail.addressHint': 'อีเมลจะส่งจากที่อยู่นี้ โดยใช้ชื่อผู้ส่งว่า "Your Personal Diary"',
  'settings.mail.addressInvalid': 'โปรดใส่ที่อยู่อีเมลที่ถูกต้อง',
  'settings.mail.appPassword': 'รหัสผ่านสำหรับแอป',
  'settings.mail.appPasswordHint':
    'รหัสผ่านสำหรับแอป 16 ตัวอักษรที่ Google สร้างให้ไดอารี่ ไม่ใช่รหัสผ่าน Gmail ปกติของคุณ จะมีช่องว่างหรือไม่ก็ได้',
  'settings.mail.appPasswordSaved':
    'มีรหัสผ่านสำหรับแอปบันทึกไว้แล้ว (เข้ารหัสและจะไม่แสดง) หากต้องการใช้ต่อ ให้เว้นช่องนี้ว่างไว้',
  'settings.mail.appPasswordMissing': 'โปรดใส่รหัสผ่านสำหรับแอป',
  'settings.mail.appPasswordGmail':
    'รหัสผ่านสำหรับแอปของ Gmail มี 16 ตัวอักษร รหัสผ่าน Gmail ปกติของคุณใช้ที่นี่ไม่ได้',
  'settings.mail.advanced': 'ขั้นสูง: เซิร์ฟเวอร์อีเมล',
  'settings.mail.host': 'เซิร์ฟเวอร์อีเมลขาออก (SMTP)',
  'settings.mail.hostHint': 'สำหรับ Gmail: smtp.gmail.com',
  'settings.mail.hostInvalid': 'โปรดใส่ชื่อเซิร์ฟเวอร์อีเมล เช่น smtp.gmail.com',
  'settings.mail.port': 'พอร์ต',
  'settings.mail.portHint': '465 กับ SSL/TLS, 587 กับ STARTTLS',
  'settings.mail.portInvalid': 'โปรดใส่หมายเลขพอร์ตตั้งแต่ 1 ถึง 65535',
  'settings.mail.security': 'การเข้ารหัส',
  'settings.mail.security.tls': 'SSL/TLS (โดยปกติคือพอร์ต 465)',
  'settings.mail.security.starttls': 'STARTTLS (โดยปกติคือพอร์ต 587)',
  'settings.mail.password': 'รหัสผ่านบัญชีของคุณ',
  'settings.mail.passwordHint':
    'รหัสผ่านบัญชีไดอารี่ของคุณ จำเป็นสำหรับการบันทึก หลังจากนั้นจะมีเพียงบัญชีนี้ที่ดูหรือเปลี่ยนการตั้งค่าเหล่านี้ได้',
  'settings.mail.passwordMissing': 'โปรดใส่รหัสผ่านบัญชีของคุณ',
  'settings.mail.wrongPassword': 'รหัสผ่านไม่ถูกต้อง',
  'settings.mail.saved': 'บันทึกการตั้งค่าอีเมลแล้ว',
  'settings.mail.savedLocked': 'บันทึกและล็อกการตั้งค่าอีเมลแล้ว',
  'settings.mail.enabled': 'เปิดการส่งอีเมลรีเซ็ตรหัสผ่านแล้ว เลือก "ส่งอีเมลทดสอบ" เพื่อตรวจสอบ',
  'settings.mail.disabled': 'ปิดการส่งอีเมลรีเซ็ตรหัสผ่านแล้ว',
  'settings.mail.notReady': 'ยังส่งอีเมลไม่ได้: ข้อมูลยังไม่ครบ เลือก "เปลี่ยนการตั้งค่า" เพื่อกรอกให้ครบ',
  'settings.mail.currentTitle': 'การตั้งค่าปัจจุบัน',
  'settings.mail.summary.state': 'อีเมลรีเซ็ตรหัสผ่าน',
  'settings.mail.summary.on': 'เปิด',
  'settings.mail.summary.off': 'ปิด',
  'settings.mail.summary.address': 'ส่งจาก',
  'settings.mail.summary.appPassword': 'รหัสผ่านสำหรับแอป',
  'settings.mail.summary.appPasswordSaved': 'บันทึกไว้แล้ว (เข้ารหัสและจะไม่แสดง)',
  'settings.mail.summary.server': 'เซิร์ฟเวอร์อีเมล',
  'settings.mail.summary.serverValue': '{host}, พอร์ต {port}, {security}',
  'settings.mail.lockedHint':
    'การตั้งค่าถูกล็อกอยู่ หากต้องการเปลี่ยน ให้เลือก "เปลี่ยนการตั้งค่า" แล้วใส่รหัสผ่านบัญชีของคุณ',
  'settings.mail.change': 'เปลี่ยนการตั้งค่า',
  'settings.mail.unlockTitle': 'เปลี่ยนการตั้งค่าอีเมล',
  'settings.mail.unlockMessage': 'เพื่อปกป้องไดอารี่ของคุณ โปรดใส่รหัสผ่านบัญชีก่อนเปลี่ยนบัญชีที่ไดอารี่ใช้ส่งอีเมล',
  'settings.mail.unlocked': 'เปิดให้แก้ไขการตั้งค่าแล้ว เปลี่ยนรายละเอียด แล้วเลือกบันทึก',
  'settings.mail.editCancelled': 'ไม่มีการเปลี่ยนแปลง การตั้งค่าถูกล็อกอีกครั้งแล้ว',
  'settings.mail.test': 'ส่งอีเมลทดสอบ',
  'settings.mail.testHint': 'ส่งอีเมลสั้น ๆ ไปยังที่อยู่ของคุณเอง: {email}',
  'settings.mail.testNoEmail': 'บัญชีของคุณยังไม่มีที่อยู่อีเมล โปรดเพิ่มที่อยู่ที่ การตั้งค่า > บัญชี เพื่อรับอีเมลทดสอบ',
  'settings.mail.testSent': 'ส่งอีเมลทดสอบไปที่ {email} แล้ว โปรดตรวจสอบกล่องจดหมาย (และโฟลเดอร์สแปม)',
  'settings.mail.testFailed': 'ส่งอีเมลทดสอบไม่สำเร็จ {message}',
  'settings.mail.instructionsTitle': 'วิธีรับรหัสผ่านสำหรับแอปของ Gmail',
  'settings.mail.instructions.signIn': 'ลงชื่อเข้าใช้ที่ myaccount.google.com ด้วยบัญชี Gmail ที่ไดอารี่จะใช้ส่งอีเมล',
  'settings.mail.instructions.twoStep':
    'เปิด "ความปลอดภัย" แล้วเปิดการยืนยันแบบ 2 ขั้นตอน Google ให้รหัสผ่านสำหรับแอปเฉพาะบัญชีที่เปิดการยืนยันแบบ 2 ขั้นตอนเท่านั้น',
  'settings.mail.instructions.create':
    'เปิด myaccount.google.com/apppasswords (หรือค้นหา "รหัสผ่านสำหรับแอป" ในบัญชี Google) พิมพ์ชื่อ เช่น "Your Personal Diary" แล้วเลือก "สร้าง"',
  'settings.mail.instructions.copy':
    'Google จะแสดงรหัสผ่าน 16 ตัวอักษรเพียงครั้งเดียว พิมพ์รหัสนั้นลงในช่อง "รหัสผ่านสำหรับแอป" ที่นี่ (จะมีช่องว่างหรือไม่ก็ได้) ใส่รหัสผ่านบัญชีของคุณ แล้วเลือก "บันทึก"',
  'settings.mail.instructions.test': 'เลือก "ส่งอีเมลทดสอบ" แล้วตรวจสอบว่าอีเมลเข้ามาในกล่องจดหมายของคุณ',
  'settings.mail.whyAppPassword':
    'ทำไมต้องใช้รหัสผ่านสำหรับแอป? Google ไม่รับรหัสผ่าน Gmail ปกติจากโปรแกรมอีเมล จึงใช้ที่นี่ไม่ได้ รหัสผ่านสำหรับแอปใช้ได้กับอีเมลเท่านั้น และคุณเพิกถอนได้ทุกเมื่อในบัญชี Google',
  'settings.mail.privacyNote':
    'รหัสผ่านสำหรับแอปจะถูกเข้ารหัสและเก็บไว้ในคอมพิวเตอร์เครื่องนี้ และจะไม่แสดงอีก อีเมลมีเพียงลิงก์และรหัสสำหรับรีเซ็ตเท่านั้น ไม่มีเนื้อหาใดจากไดอารี่ของคุณเลย',

  // Your Personal Diary server (src/pages/settings/PrivacySection.tsx; the published apps, the web UI it serves)
  'settings.hosted.reassurance': 'ไดอารี่ของคุณถูกเก็บไว้บนเซิร์ฟเวอร์ Your Personal Diary และเข้ารหัสด้วยรหัสผ่านของคุณ',
  'settings.hosted.serverAddress': 'เซิร์ฟเวอร์ไดอารี่: {host}',
  'settings.hosted.offlineHint': 'เมื่อเปิดโหมดนี้ แอปจะไม่เปิดการเชื่อมต่อเครือข่ายใด ๆ ยกเว้นกับเซิร์ฟเวอร์ไดอารี่',
  // Server card (src/pages/settings/ServerSection.tsx): hosted server, its owner only (docs/android-tasks/SERVER-CARD.md)
  'settings.server.title': 'เซิร์ฟเวอร์',
  'settings.server.intro': 'สถานะของเซิร์ฟเวอร์ Your Personal Diary มีเพียงคุณซึ่งเป็นเจ้าของเซิร์ฟเวอร์เท่านั้นที่เห็นการ์ดนี้',
  'settings.server.refresh': 'รีเฟรช',
  'settings.server.refreshed': 'อัปเดตสถานะเซิร์ฟเวอร์แล้ว',
  'settings.server.version': 'เวอร์ชัน',
  'settings.server.uptime': 'ระยะเวลาที่ทำงาน',
  'settings.server.accounts': 'บัญชี',
  'settings.server.accountsValue': '{count} จากสูงสุด {max}',
  'settings.server.registrations': 'บัญชีใหม่ใน 24 ชั่วโมงที่ผ่านมา',
  'settings.server.disk': 'ดิสก์',
  'settings.server.diskValue': 'ใช้ไป {used} ว่าง {free} ({percent})',
  'settings.server.diskLow':
    'ดิสก์เหลือที่ว่างเพียง {percent} โปรดขยายดิสก์เร็ว ๆ นี้ ("ขนาดดิสก์" ด้านล่าง) เมื่อดิสก์เต็มจะบันทึกการเปลี่ยนแปลงไม่ได้อีก',
  // "Enough for" row (ServerStatus.capacity, 2026-11-13): {count} picks the plural form; {users}, {atQuota} and {max} arrive formatted with the grouping of the language
  'settings.server.capacity': 'รองรับได้',
  'settings.server.capacityValue':
    'ประมาณ {count, plural, other {{users} คน}} (ที่เขียนทุกวันเป็นเวลาสองถึงสามปี) และอย่างน้อย {atQuota} คน แม้ไดอารี่ทุกเล่มจะใช้เต็มโควตา {quota}',
  'settings.server.capacityValueNoQuota': 'ประมาณ {count, plural, other {{users} คน}} (ที่เขียนทุกวันเป็นเวลาสองถึงสามปี)',
  'settings.server.capacityHint':
    'วิธีประมาณ: แต่ละบัญชีใช้พื้นที่ดิสก์ประมาณ {copies} เท่าของขนาดไดอารี่ (ตัวไดอารี่และสำเนาสำรองเพื่อความปลอดภัย และมีทั้งสองอย่างนี้ซ้ำในไฟล์เก็บถาวรทั้งสองไฟล์ของเซิร์ฟเวอร์ ไฟล์ละชุด) เว้นดิสก์ว่างไว้ {percent} และนับไดอารี่แต่ละเล่มเป็น {size} ปัจจุบันไดอารี่มีขนาดเฉลี่ย {average}',
  'settings.server.capacityHintNoDiaries':
    'วิธีประมาณ: แต่ละบัญชีใช้พื้นที่ดิสก์ประมาณ {copies} เท่าของขนาดไดอารี่ (ตัวไดอารี่และสำเนาสำรองเพื่อความปลอดภัย และมีทั้งสองอย่างนี้ซ้ำในไฟล์เก็บถาวรทั้งสองไฟล์ของเซิร์ฟเวอร์ ไฟล์ละชุด) เว้นดิสก์ว่างไว้ {percent} และนับไดอารี่แต่ละเล่มเป็น {size} ขณะนี้ยังไม่มีไดอารี่',
  'settings.server.capacityNote':
    'ขีดจำกัดจำนวนบัญชี ({max}) สูงกว่าค่าประมาณนี้ ก่อนที่จำนวนบัญชีจะเข้าใกล้ค่าประมาณ โปรดขยายดิสก์ ("ขนาดดิสก์" ด้านล่าง) หรือลด DIARY_MAX_ACCOUNTS (ดูคู่มือการดูแลระบบ)',
  'settings.server.storage': 'การบันทึกลงดิสก์',
  'settings.server.storageOk': 'ปกติ',
  'settings.server.storageFailed': 'ไม่ปกติ - การบันทึกล้มเหลว',
  'settings.server.storageAlert':
    'ขณะนี้เซิร์ฟเวอร์บันทึกการเปลี่ยนแปลงลงดิสก์ไม่ได้ โปรดตรวจสอบพื้นที่ว่างและบันทึกการทำงาน (ดูคู่มือการดูแลระบบ)',
  'settings.server.lastSave': 'บันทึกสำเร็จครั้งล่าสุด',
  'settings.server.noSaveYet': 'ยังไม่มีตั้งแต่เซิร์ฟเวอร์เริ่มทำงาน',
  'settings.server.memory': 'หน่วยความจำที่ใช้',
  'settings.server.gigabytes': '{value} GB',
  'settings.server.lastArchive': 'ไฟล์เก็บถาวรของเซิร์ฟเวอร์ล่าสุด',
  'settings.server.noArchive': 'ยังไม่มี',
  'settings.server.archiveDueNone': 'ยังไม่มีไฟล์เก็บถาวรของเซิร์ฟเวอร์ โปรดเตรียมไฟล์ด้านล่างแล้วดาวน์โหลดลงคอมพิวเตอร์ของคุณ',
  'settings.server.archiveDueOld':
    'ไฟล์เก็บถาวรของเซิร์ฟเวอร์ล่าสุดเก่ากว่า {days} วันแล้ว โปรดเตรียมไฟล์ใหม่ด้านล่างแล้วดาวน์โหลดลงคอมพิวเตอร์ของคุณ',
  'settings.server.archive.title': 'ไฟล์เก็บถาวรของเซิร์ฟเวอร์',
  'settings.server.archive.intro':
    'สำเนาที่เข้ารหัสของข้อมูลทั้งหมดบนเซิร์ฟเวอร์ สำหรับกู้คืนหลังเกิดเหตุร้ายแรง ไฟล์จะถูกเขียนลงดิสก์ของเซิร์ฟเวอร์ (เก็บไว้ 2 ไฟล์ล่าสุด) จากนั้นคุณดาวน์โหลดลงคอมพิวเตอร์ด้วยคำสั่งในหน้าต่าง PowerShell ของคุณเอง ไม่สามารถดาวน์โหลดผ่านเว็บไซต์หรือแอปได้เลย',
  'settings.server.archive.listTitle': 'ไฟล์เก็บถาวรบนเซิร์ฟเวอร์',
  'settings.server.archive.created': 'เตรียมเมื่อ',
  'settings.server.archive.size': 'ขนาด',
  'settings.server.archive.download': 'คำสั่งดาวน์โหลด',
  'settings.server.archive.check': 'คำสั่งตรวจสอบ',
  'settings.server.archive.copyDownload': 'คัดลอกคำสั่งดาวน์โหลด',
  'settings.server.archive.copyCheck': 'คัดลอกคำสั่งตรวจสอบ',
  'settings.server.archive.copied': 'คัดลอกคำสั่งแล้ว',
  'settings.server.archive.copyFailed': 'คัดลอกไม่สำเร็จ คุณเลือกคำสั่งแล้วคัดลอกเองได้',
  'settings.server.archive.stepsTitle': 'วิธีดาวน์โหลดไฟล์เก็บถาวร',
  'settings.server.archive.step.open': 'บนคอมพิวเตอร์ของคุณ เปิด PowerShell ในโฟลเดอร์ที่ต้องการเก็บไฟล์',
  'settings.server.archive.step.download': 'วางคำสั่งดาวน์โหลดแล้วกด Enter',
  'settings.server.archive.step.check': 'วางคำสั่งตรวจสอบแล้วกด Enter ต้องแสดงคำว่า True หากไม่ใช่ ให้ดาวน์โหลดไฟล์อีกครั้ง',
  'settings.server.archive.step.keep': 'เก็บไฟล์ไว้แบบออฟไลน์ (เช่น ในไดรฟ์ภายนอก) และเก็บวลีรหัสผ่านไว้ในที่ปลอดภัยอีกแห่งหนึ่ง',
  'settings.server.archive.prepare': 'เตรียมไฟล์เก็บถาวรของเซิร์ฟเวอร์',
  'settings.server.archive.formTitle': 'เตรียมไฟล์เก็บถาวรใหม่',
  'settings.server.archive.password': 'รหัสผ่านบัญชีของคุณ',
  'settings.server.archive.passphrase': 'วลีรหัสผ่านของไฟล์เก็บถาวร',
  'settings.server.archive.passphraseHint': 'อย่างน้อย {min} ตัวอักษร ไม่ใช่รหัสผ่านบัญชี - เลือกวลีแยกต่างหากและจดไว้',
  'settings.server.archive.passphraseRepeat': 'วลีรหัสผ่านของไฟล์เก็บถาวรอีกครั้ง',
  'settings.server.archive.passphraseWarning': 'ต้องใช้วลีรหัสผ่านเพื่อกู้คืนไฟล์เก็บถาวร และหากทำหายจะกู้คืนวลีนี้ไม่ได้',
  'settings.server.archive.passwordMissing': 'โปรดใส่รหัสผ่านบัญชีของคุณ',
  'settings.server.archive.passphraseShort': 'วลีรหัสผ่านของไฟล์เก็บถาวรต้องมีอย่างน้อย {min} ตัวอักษร',
  'settings.server.archive.passphraseLong': 'วลีรหัสผ่านของไฟล์เก็บถาวรมีได้ไม่เกิน {max} ตัวอักษร',
  'settings.server.archive.passphraseMismatch': 'วลีรหัสผ่านทั้งสองไม่ตรงกัน',
  'settings.server.archive.submit': 'เตรียมไฟล์เก็บถาวร',
  'settings.server.archive.preparing': 'กำลังเตรียมไฟล์เก็บถาวร อาจใช้เวลาประมาณหนึ่งนาที - โปรดเปิดหน้านี้ค้างไว้',
  'settings.server.archive.ready': 'ไฟล์เก็บถาวร {name} ({size}) พร้อมแล้ว ดาวน์โหลดได้เลยด้วยคำสั่งด้านล่าง',
  'settings.server.archive.busy': 'กำลังเตรียมไฟล์เก็บถาวรอยู่ในขณะนี้',
  'settings.server.archive.nextAt': 'เตรียมไฟล์เก็บถาวรถัดไปได้ตั้งแต่ {time}',
  // Deletion request by e-mail (src/pages/settings/DeletionRequest.tsx, docs/android-tasks/ADMIN-TOOL.md item 3): the card builds two commands and sends nothing
  'settings.server.deletion.title': 'คำขอลบบัญชีทางอีเมล',
  'settings.server.deletion.intro':
    'สำหรับผู้ที่ลงชื่อเข้าใช้ไม่ได้และขอทางอีเมลให้ลบบัญชีของตน ตัวแอปเองค้นหาหรือลบบัญชีไม่ได้ ให้พิมพ์ที่อยู่อีเมลที่นี่ แล้วการ์ดนี้จะสร้างคำสั่งสองคำสั่งสำหรับ PowerShell บนคอมพิวเตอร์ของคุณ ซึ่งใช้ได้เฉพาะกับการเข้าสู่ระบบ Fly ของคุณเท่านั้น สิ่งที่พิมพ์ที่นี่จะไม่ถูกส่งไปที่ใดเลย',
  'settings.server.deletion.check': 'ตรวจสอบว่าคำขอมาจากที่อยู่อีเมลที่ลงทะเบียนไว้ในบัญชี',
  'settings.server.deletion.email': 'ที่อยู่อีเมลของผู้ขอ',
  'settings.server.deletion.waiting': 'คำสั่งจะแสดงที่นี่เมื่อพิมพ์ที่อยู่อีเมลครบถ้วน',
  'settings.server.deletion.encoded':
    'ที่อยู่นี้มีอักขระที่ PowerShell จะเปลี่ยน คำสั่งจึงส่งที่อยู่ในรูปแบบที่เข้ารหัส (b64:...) และเครื่องมือจะถอดรหัสให้',
  'settings.server.deletion.find': 'ขั้นที่ 1: ค้นหาบัญชี',
  'settings.server.deletion.findHint':
    'วางคำสั่งใน PowerShell แล้วกด Enter คำสั่งนี้ไม่เปลี่ยนแปลงอะไร แค่แสดงชื่อผู้ใช้ ที่อยู่อีเมล วันที่ลงทะเบียน และขนาดไดอารี่ของบัญชี',
  'settings.server.deletion.copyFind': 'คัดลอกคำสั่งค้นหา',
  'settings.server.deletion.username': 'ชื่อผู้ใช้ที่คำสั่งค้นหาแสดง',
  'settings.server.deletion.usernameHint': 'พิมพ์ให้ตรงตามที่แสดงทุกตัวอักษร แล้วคำสั่งลบจะแสดงด้านล่าง',
  'settings.server.deletion.usernameInvalid': 'นี่ไม่ใช่ชื่อผู้ใช้ ชื่อผู้ใช้ประกอบด้วยตัวอักษร ตัวเลข จุด ขีด หรือขีดล่าง 3 ถึง 32 ตัว',
  'settings.server.deletion.delete': 'ขั้นที่ 2: ลบบัญชี',
  'settings.server.deletion.deleteHint':
    'เรียกใช้หลังจากตรวจสอบที่อยู่แล้วเท่านั้น คำสั่งนี้ลบบัญชีและไดอารี่อย่างถาวรและย้อนกลับไม่ได้ จดวันที่ที่คำสั่งแสดงไว้ในบันทึกของคุณ',
  'settings.server.deletion.copyDelete': 'คัดลอกคำสั่งลบ',
  // Files on the Downloads page, the e-mail lines and Disk size in the Server card (ServerDownloads.tsx, ServerDisk.tsx)
  'settings.server.downloads.title': 'ไฟล์ในหน้า "ดาวน์โหลด"',
  'settings.server.downloads.intro':
    'ไฟล์ติดตั้งที่หน้า "ดาวน์โหลด" ของเว็บไซต์มีให้สำหรับแต่ละระบบ เรียงจากเวอร์ชันใหม่ที่สุด - ทั้งไฟล์ที่มากับการอัปเดตเซิร์ฟเวอร์และไฟล์ที่คุณอัปโหลดที่นี่',
  'settings.server.downloads.platform': 'ระบบ',
  'settings.server.downloads.platform.windows': 'Windows',
  'settings.server.downloads.platform.android': 'Android',
  'settings.server.downloads.platform.mac': 'Mac',
  'settings.server.downloads.version': 'เวอร์ชัน',
  'settings.server.downloads.size': 'ขนาด',
  'settings.server.downloads.date': 'วันที่',
  'settings.server.downloads.source': 'ที่มา',
  'settings.server.downloads.source.image': 'มากับการอัปเดตเซิร์ฟเวอร์',
  'settings.server.downloads.source.uploaded': 'อัปโหลดที่นี่',
  'settings.server.downloads.empty': 'ยังไม่มีไฟล์สำหรับระบบนี้',
  'settings.server.downloads.remove': 'นำออก',
  'settings.server.downloads.removeName': 'นำเวอร์ชัน {version} สำหรับ {platform} ออก',
  'settings.server.downloads.removeTitle': 'นำเวอร์ชัน {version} สำหรับ {platform} ออกหรือไม่',
  'settings.server.downloads.removeUploaded': 'ไฟล์ {file} จะถูกลบออกจากเซิร์ฟเวอร์ และหน้า "ดาวน์โหลด" จะไม่มีไฟล์นี้ให้อีก',
  'settings.server.downloads.removeImage':
    'ไฟล์ {file} มากับการอัปเดตเซิร์ฟเวอร์ หน้า "ดาวน์โหลด" จะไม่มีไฟล์นี้ให้อีก แม้หลังการอัปเดตเซิร์ฟเวอร์ครั้งต่อ ๆ ไป',
  'settings.server.downloads.removeAgain': 'คุณเผยแพร่เวอร์ชันนี้อีกครั้งในภายหลังได้ด้วย "เผยแพร่เวอร์ชันใหม่"',
  'settings.server.downloads.removed': 'นำเวอร์ชัน {version} สำหรับ {platform} ออกจากหน้า "ดาวน์โหลด" แล้ว',
  'settings.server.downloads.removeLast':
    'นี่คือไฟล์เดียวสำหรับ {platform} หลังจากนำออกแล้ว หน้า "ดาวน์โหลด" จะไม่มีไฟล์ติดตั้งสำหรับ {platform} ให้ จนกว่าคุณจะเผยแพร่ไฟล์ใหม่ เวอร์ชันที่นำออกไปก่อนหน้านี้จะไม่กลับมา',
  'settings.server.downloads.removedLast': 'ตอนนี้หน้า "ดาวน์โหลด" ไม่มีไฟล์ติดตั้งสำหรับ {platform} ให้ จนกว่าคุณจะเผยแพร่ไฟล์ใหม่',
  'settings.server.downloads.emailNotConfigured':
    'จะไม่มีการส่งอีเมลเมื่อเผยแพร่หรือนำไฟล์ออก: ยังไม่ได้ตั้งค่าการส่งอีเมล (การ์ด "อีเมลสำหรับรีเซ็ตรหัสผ่าน")',
  'settings.server.downloads.emailNoAddress':
    'จะไม่มีการส่งอีเมลเมื่อเผยแพร่หรือนำไฟล์ออก: บัญชีของคุณไม่มีที่อยู่อีเมล (การตั้งค่า > บัญชี)',
  'settings.server.downloads.publishTitle': 'เผยแพร่เวอร์ชันใหม่',
  'settings.server.downloads.publishIntro':
    'เซิร์ฟเวอร์จะตั้งชื่อสาธารณะให้ไฟล์ และตรวจสอบว่าเป็นไฟล์ติดตั้งสำหรับระบบที่เลือกจริง ก่อนที่หน้า "ดาวน์โหลด" จะมีไฟล์นั้นให้',
  'settings.server.downloads.limits': 'อย่างน้อย {minMb} MB และไม่เกิน {maxMb} MB ต่อไฟล์ การอัปโหลดใน 24 ชั่วโมงที่ผ่านมา: {usedToday} จาก {perDay}',
  'settings.server.downloads.versionHint': 'ตัวเลขสามตัวคั่นด้วยจุด กรอกไว้ให้แล้วด้วยเวอร์ชันของแอปนี้ ({version})',
  'settings.server.downloads.file': 'ไฟล์ติดตั้ง',
  'settings.server.downloads.fileHint': 'ไฟล์ {extension}',
  'settings.server.downloads.fileMissing': 'โปรดเลือกไฟล์ติดตั้ง',
  'settings.server.downloads.fileWrongType': 'โปรดเลือกไฟล์ {extension} สำหรับ {platform}',
  'settings.server.downloads.removeOlder': 'นำเวอร์ชันเก่าของระบบนี้ออก',
  'settings.server.downloads.removeOlderHint': 'เมื่อเผยแพร่ไฟล์ใหม่แล้ว หน้า "ดาวน์โหลด" จะไม่มีเวอร์ชันเก่าของระบบนี้ให้อีก',
  'settings.server.downloads.upload': 'อัปโหลด',
  'settings.server.downloads.progress': 'ความคืบหน้าของการอัปโหลด',
  'settings.server.downloads.uploading': 'กำลังอัปโหลด… {percent}',
  'settings.server.downloads.checking': 'กำลังตรวจสอบไฟล์…',
  'settings.server.downloads.cancel': 'ยกเลิกการอัปโหลด',
  'settings.server.downloads.cancelled': 'ยกเลิกการอัปโหลดแล้ว ไม่มีการเผยแพร่สิ่งใด',
  'settings.server.downloads.interrupted': 'การอัปโหลดถูกขัดจังหวะ โปรดตรวจสอบการเชื่อมต่อแล้วลองอีกครั้ง',
  'settings.server.downloads.passwordAgain': 'หากต้องการลองอีกครั้ง โปรดใส่รหัสผ่านอีกครั้ง: การอัปโหลดทุกครั้งต้องใช้รหัสผ่าน',
  'settings.server.downloads.busy': 'กำลังอัปโหลดไฟล์อื่นอยู่ในขณะนี้',
  'settings.server.downloads.published': 'เวอร์ชัน {version} สำหรับ {platform} อยู่ในหน้า "ดาวน์โหลด" แล้ว',
  'settings.server.downloads.removedOlder': 'นำออกจากหน้าในคราวเดียวกัน: {versions}',
  'settings.server.email.sent': 'ส่งอีเมลแจ้งเรื่องนี้ไปยังที่อยู่ของบัญชีคุณแล้ว',
  'settings.server.email.notConfigured': 'ไม่ได้ส่งอีเมลแจ้งเรื่องนี้: ยังไม่ได้ตั้งค่าการส่งอีเมล (การ์ด "อีเมลสำหรับรีเซ็ตรหัสผ่าน")',
  'settings.server.email.noAddress': 'ไม่ได้ส่งอีเมลแจ้งเรื่องนี้: บัญชีของคุณไม่มีที่อยู่อีเมล (การตั้งค่า > บัญชี)',
  'settings.server.email.failed': 'ส่งอีเมลแจ้งเรื่องนี้ไม่ได้',
  'settings.server.diskSize.title': 'ขนาดดิสก์',
  'settings.server.diskSize.intro':
    'ดิสก์ของเซิร์ฟเวอร์เก็บไดอารี่ทุกเล่มและไฟล์เก็บถาวรของเซิร์ฟเวอร์ คุณขยายดิสก์ได้ที่นี่: ระบบจะสร้างสำเนาสำรอง (สแนปช็อต) ของดิสก์ก่อน แล้วจึงขยายดิสก์ เมื่อตั้งค่าการส่งอีเมลไว้ คุณจะได้รับอีเมลแจ้งทุกการเปลี่ยนแปลง',
  'settings.server.diskSize.sizeNow': 'ขนาดปัจจุบัน',
  'settings.server.diskSize.used': 'ใช้อยู่',
  'settings.server.diskSize.usedValue': '{used} จาก {total} ({percent})',
  'settings.server.diskSize.costNow': 'ค่าใช้จ่ายรายเดือนปัจจุบัน',
  'settings.server.diskSize.changesLeft': 'จำนวนครั้งที่เปลี่ยนได้อีกในวันนี้',
  'settings.server.diskSize.changesLeftValue': '{left} จาก {max}',
  'settings.server.diskSize.noChangesLeft': 'เปลี่ยนดิสก์ได้สูงสุด {max, plural, other {# ครั้ง}} ใน 24 ชั่วโมง และขณะนี้ไม่เหลือจำนวนครั้งแล้ว',
  'settings.server.diskSize.nextChangeAt': 'เริ่มการเปลี่ยนครั้งถัดไปได้ตั้งแต่ {time}',
  'settings.server.diskSize.atMax': 'ดิสก์มีขนาดใหญ่ที่สุดที่เซิร์ฟเวอร์นี้อนุญาตแล้ว ({max} GB)',
  'settings.server.diskSize.formTitle': 'ขยายดิสก์',
  'settings.server.diskSize.newSize': 'ขนาดใหม่ (GB)',
  'settings.server.diskSize.newSizeHint': 'จำนวนเต็มตั้งแต่ {min} ถึง {max}',
  'settings.server.diskSize.newSizeInvalid': 'โปรดใส่จำนวนเต็มเป็น GB ตั้งแต่ {min} ถึง {max}',
  'settings.server.diskSize.cost': 'ค่าใช้จ่ายรายเดือนของ {size} GB: ประมาณ {cost}',
  'settings.server.diskSize.onlyGrow': 'ดิสก์ขยายได้อย่างเดียว ทำให้เล็กลงอีกไม่ได้',
  'settings.server.diskSize.enlarge': 'ขยาย',
  'settings.server.diskSize.changeTitle': 'การขยายจาก {fromGb} GB เป็น {toGb} GB',
  'settings.server.diskSize.changeStarted': 'เริ่มเมื่อ {time}',
  'settings.server.diskSize.step.snapshot': 'สำเนาสำรอง (สแนปช็อต) ของดิสก์',
  'settings.server.diskSize.step.extend': 'การขยายดิสก์',
  'settings.server.diskSize.step.use': 'เซิร์ฟเวอร์ใช้ขนาดใหม่',
  'settings.server.diskSize.stepState.done': 'เสร็จแล้ว',
  'settings.server.diskSize.stepState.current': 'กำลังดำเนินการ',
  'settings.server.diskSize.stepState.pending': 'ยังไม่เริ่ม',
  'settings.server.diskSize.stepState.restart': 'หลังรีสตาร์ต',
  'settings.server.diskSize.stepLine': '{step}: {state}',
  'settings.server.diskSize.state.snapshot':
    'กำลังสร้างสำเนาสำรอง (สแนปช็อต) ของดิสก์ อาจใช้เวลานานถึงหนึ่งชั่วโมง ยังไม่มีการเปลี่ยนแปลงใด ๆ',
  'settings.server.diskSize.state.extending': 'สำเนาสำรองพร้อมแล้ว กำลังขยายดิสก์',
  'settings.server.diskSize.state.waiting': 'ขยายดิสก์แล้ว กำลังรอให้เซิร์ฟเวอร์เห็นขนาดใหม่ (ไม่เกิน 2 นาที)',
  'settings.server.diskSize.state.needsRestart': 'ขยายดิสก์เป็น {toGb} GB แล้ว เซิร์ฟเวอร์จะใช้ขนาดใหม่หลังจากรีสตาร์ตเท่านั้น',
  'settings.server.diskSize.state.restarting':
    'เซิร์ฟเวอร์กำลังรีสตาร์ต แอปจะขาดการเชื่อมต่อชั่วครู่ การ์ดนี้จะสอบถามต่อไปจนกว่าเซิร์ฟเวอร์จะตอบกลับอีกครั้ง',
  'settings.server.diskSize.state.done': 'เสร็จแล้ว: ขยายดิสก์จาก {fromGb} GB เป็น {toGb} GB แล้ว และเซิร์ฟเวอร์ใช้ขนาดใหม่อยู่',
  'settings.server.diskSize.state.failed': 'การขยายดิสก์จาก {fromGb} GB เป็น {toGb} GB ไม่สำเร็จ',
  'settings.server.diskSize.restartHint':
    'เซิร์ฟเวอร์จะหยุดทำงานประมาณหนึ่งนาที: ระหว่างนั้นทุกคนที่ใช้ไดอารี่จะขาดการเชื่อมต่อ หากคุณลงชื่อเข้าใช้โดยไม่ได้เลือก "จดจำฉันไว้" คุณจะต้องลงชื่อเข้าใช้อีกครั้งหลังจากนั้น',
  'settings.server.diskSize.restart': 'รีสตาร์ตเซิร์ฟเวอร์ตอนนี้',
  'settings.server.diskSize.notAnswering': 'ขณะนี้เซิร์ฟเวอร์ไม่ตอบสนอง การ์ดจะสอบถามต่อไป',
  'settings.server.diskSize.setupCommand': 'คำสั่งตั้งค่าสำหรับ PowerShell',
  'settings.server.diskSize.setupHint':
    'เรียกใช้หนึ่งครั้งใน PowerShell บนคอมพิวเตอร์ของคุณเอง คำสั่งนี้จะสร้างคีย์ Fly.io ที่จำเป็นสำหรับการขยายดิสก์ จำกัดขอบเขตของคีย์ ตรวจสอบ และเก็บไว้บนเซิร์ฟเวอร์ - ทันที (เซิร์ฟเวอร์จะรีสตาร์ตประมาณหนึ่งนาที) หรือพร้อมกับการอัปเดตเซิร์ฟเวอร์ครั้งถัดไป คีย์นี้อ่านแอปได้ สำรองและขยายดิสก์นี้รวมถึงเปลี่ยนการตั้งค่าของดิสก์ได้ และเริ่ม หยุด หรือรีสตาร์ตเซิร์ฟเวอร์ได้ แต่ลบสิ่งใดไม่ได้ ผู้ที่ได้คีย์นี้ไปอาจขยายดิสก์เกินขีดจำกัดของการ์ดนี้ ซึ่งทำให้ค่าใช้จ่ายรายเดือนสูงขึ้น',
  'settings.server.diskSize.copySetup': 'คัดลอกคำสั่งตั้งค่า',
  'settings.server.diskSize.historyTitle': 'การเปลี่ยนแปลงที่ผ่านมา',
  'settings.server.diskSize.historyItem': '{fromGb} GB เป็น {toGb} GB: {state} ({time})',
  'settings.server.diskSize.status.snapshot': 'กำลังสร้างสำเนาสำรอง',
  'settings.server.diskSize.status.extending': 'กำลังขยาย',
  'settings.server.diskSize.status.waiting': 'กำลังรอขนาดใหม่',
  'settings.server.diskSize.status.needsRestart': 'กำลังรอรีสตาร์ต',
  'settings.server.diskSize.status.restarting': 'กำลังรีสตาร์ต',
  'settings.server.diskSize.status.done': 'เสร็จแล้ว',
  'settings.server.diskSize.status.failed': 'ไม่สำเร็จ',
  // Required update (src/pages/settings/ServerAppUpdate.tsx, app version 1.1.0): the owner sets per platform the oldest version that may still be used. {version} = a version a.b.c, {platform} = Android, iPhone, Windows or Mac (never translated)
  'settings.server.update.title': 'การอัปเดตแบบบังคับ',
  'settings.server.update.intro': 'ที่นี่คุณกำหนดว่าแอปตั้งแต่เวอร์ชันใดต้องอัปเดต ผู้ที่มีเวอร์ชันเก่ากว่าจะเห็นหน้าจอเดียวที่ขอให้อัปเดต และจะใช้งานต่อไม่ได้จนกว่าจะอัปเดต',
  'settings.server.update.warning': 'เปิดใช้สิ่งนี้หลังจากที่สโตร์เสนอเวอร์ชันใหม่ให้ทุกคนแล้วเท่านั้น หากเปิดก่อนหน้านั้น ผู้ที่มีเวอร์ชันเก่าจะถูกล็อกไว้และไม่มีอะไรให้ติดตั้ง',
  'settings.server.update.offline': 'เมื่อไม่มีการเชื่อมต่อ แอปยังทำงานต่อไป คำขอให้อัปเดตจะปรากฏเมื่อแอปติดต่อเซิร์ฟเวอร์ได้',
  'settings.server.update.platform.android': 'Android',
  'settings.server.update.platform.ios': 'iPhone',
  'settings.server.update.platform.windows': 'Windows',
  'settings.server.update.platform.mac': 'Mac',
  'settings.server.update.versionLabel': 'เวอร์ชันเก่าที่สุดที่ยังใช้งานได้',
  'settings.server.update.versionHint': 'เช่น 1.1.0 เว้นว่าง: ไม่บังคับให้อัปเดต',
  'settings.server.update.newestHint': 'ไฟล์ใหม่ล่าสุดในหน้า "ดาวน์โหลด": {version}',
  'settings.server.update.stateOff': 'ไม่บังคับให้อัปเดต',
  'settings.server.update.stateOn': 'เวอร์ชันที่เก่ากว่า {version} ต้องอัปเดต',
  'settings.server.update.save': 'บันทึก',
  'settings.server.update.saveFor': 'บันทึกกฎสำหรับ {platform}',
  'settings.server.update.turnOff': 'ปิด',
  'settings.server.update.turnOffFor': 'ปิดกฎสำหรับ {platform}',
  'settings.server.update.saved': 'บันทึกแล้ว',
  'settings.server.update.turnedOff': 'ปิดแล้ว',
  'settings.server.update.invalidVersion': 'โปรดพิมพ์เวอร์ชัน เช่น 1.1.0',
  'settings.server.update.tooNew': 'เวอร์ชันนี้ใหม่กว่าเวอร์ชันของเซิร์ฟเวอร์ ({version}) ยังไม่มีใครมีเวอร์ชันนี้',
  'settings.server.update.tooOld': 'เวอร์ชันเก่าที่สุดที่ตั้งค่าได้ที่นี่คือ {version}',
  'settings.server.update.emailNotConfigured': 'จะไม่มีการส่งอีเมลเมื่อเปลี่ยนกฎ: ยังไม่ได้ตั้งค่าการส่งอีเมล (การ์ด "อีเมลสำหรับรีเซ็ตรหัสผ่าน")',
  'settings.server.update.emailNoAddress': 'จะไม่มีการส่งอีเมลเมื่อเปลี่ยนกฎ: บัญชีของคุณไม่มีที่อยู่อีเมล (การตั้งค่า > บัญชี)',

  // Website card (src/pages/settings/SiteSection.tsx, docs/server-tasks/SITE-CARD.md): hosted server, its owner only,
  // on the Owner settings page. Three parts: the address written on the website (the settings.site.shown.* keys at the
  // end of this file), where the messages of the website's "Contact us" form arrive, and the files of the Downloads
  // page (the settings.server.downloads.* keys above, shown in this card now). Notes for translators:
  // - "Website" (settings.site.title) is the card's name; the other texts quote it exactly.
  // - "Contact us" is exactly contact.heading of site/content/site-<language>.json: the form's name on the website.
  // - "Files on the Downloads page" is exactly settings.server.downloads.title, and "E-mail for password reset" is
  //   exactly settings.mail.title.
  // - "Cancel the change", quoted inside other sentences, is exactly that button (settings.site.contact.cancelChange).
  //   "Set the form back to the website's address" (settings.site.contact.back) and "Back to the original address"
  //   (settings.site.shown.back) are quoted in server.ts and in settings.site.shown.sendingOff.
  // - "Settings > Account" is settings.title, " > " and settings.account.title: the Account card stays in Settings.
  // - Keep {address} and {published} (e-mail addresses, always shown left to right) at the end of the sentence, after
  //   a colon where the English has one.
  // - In right-to-left languages write "gmail.com", never "@gmail.com", right after a letter of the language: a
  //   leading "@" is a neutral character and jumps to the wrong side.
  // - Address the person as the rest of this catalogue does (the informal form).
  // {date} = a long date; {time} = a clock time on the device; {message} = the server's sentence about a failed e-mail.
  // The Server card's pointer, where the files of the Downloads page used to be (src/pages/settings/ServerSection.tsx)
  'settings.server.siteMoved': 'ไฟล์ของหน้า "ดาวน์โหลด" ย้ายไปอยู่ในการ์ด "เว็บไซต์" แล้ว',
  'settings.site.title': 'เว็บไซต์',
  'settings.site.intro':
    'เว็บไซต์ของ Your Personal Diary: ที่อยู่อีเมลที่ระบุไว้บนเว็บไซต์ ที่อยู่ที่ข้อความจากแบบฟอร์ม "ติดต่อเรา" ส่งไปถึง และไฟล์ในหน้า "ดาวน์โหลด" มีเพียงคุณซึ่งเป็นเจ้าของเว็บไซต์เท่านั้นที่เห็นการ์ดนี้',
  'settings.site.refreshed': 'อัปเดตข้อมูลของเว็บไซต์แล้ว',
  // The "Contact us" form: where its messages arrive now
  'settings.site.contact.title': 'แบบฟอร์ม "ติดต่อเรา"',
  'settings.site.contact.arrivesAt': 'ข้อความจากแบบฟอร์มนี้ส่งไปที่: {address}',
  'settings.site.contact.isPublished': 'นี่คือที่อยู่ที่ระบุไว้บนเว็บไซต์',
  'settings.site.contact.isOwn': 'คุณเลือกที่อยู่นี้เมื่อวันที่ {date}',
  'settings.site.contact.none':
    'ยังไม่ได้ตั้งค่าที่อยู่ แบบฟอร์มจึงส่งต่อข้อความไม่ได้: ทุกคนที่ส่งข้อความจะเห็นหน้าที่แจ้งว่าข้อความไม่ได้ถูกส่ง',
  'settings.site.contact.savedUnreadable':
    'เซิร์ฟเวอร์อ่านที่อยู่ที่คุณเลือกไว้ไม่ได้ ข้อความจากแบบฟอร์มนี้จึงส่งไปที่ที่อยู่ที่ระบุไว้บนเว็บไซต์ หากต้องการใช้ที่อยู่ของคุณอีกครั้ง ให้เปลี่ยนที่อยู่ที่นี่',
  'settings.site.contact.onlyFormNow':
    'เฉพาะข้อความจากแบบฟอร์มนี้เท่านั้นที่ส่งไปที่นั่น เว็บไซต์ นโยบายความเป็นส่วนตัว และข้อกำหนดการใช้งานยังคงแสดงที่อยู่ที่ระบุไว้บนเว็บไซต์: {published}',
  'settings.site.contact.keepReading':
    'ข้อความของผู้ที่เขียนถึงที่อยู่นั้นโดยตรง - เช่น เพื่อขอลบบัญชี หรือถามเรื่องความเป็นส่วนตัว - ยังคงส่งไปที่นั่น ดังนั้นโปรดอ่านกล่องจดหมายนั้นต่อไปด้วย',
  'settings.site.contact.sendingOff':
    'ขณะนี้แบบฟอร์มส่งข้อความไม่ได้: ยังไม่ได้ตั้งค่าการส่งอีเมล (การ์ด "อีเมลสำหรับรีเซ็ตรหัสผ่าน") จนกว่าจะตั้งค่า ทุกคนที่ส่งข้อความจะเห็นหน้าที่แจ้งว่าข้อความไม่ได้ถูกส่ง และเปลี่ยนที่อยู่ไม่ได้',
  'settings.site.contact.formOff':
    'แบบฟอร์มถูกปิดบนเซิร์ฟเวอร์นี้: ทุกคนที่ส่งข้อความจะเห็นหน้าที่แจ้งว่าข้อความไม่ได้ถูกส่ง และไม่มีการส่งสิ่งใด การเปิดอีกครั้งต้องทำบนเซิร์ฟเวอร์เอง (DIARY_CONTACT_FORM; ดูคู่มือการดูแลระบบ)',
  'settings.site.contact.olderServer': 'การเปลี่ยนที่อยู่ของแบบฟอร์มนี้ต้องใช้เซิร์ฟเวอร์เวอร์ชันที่ใหม่กว่า',
  'settings.site.contact.noAddress':
    'บัญชีของคุณไม่มีที่อยู่อีเมล (การตั้งค่า > บัญชี) อีเมลแจ้งการเปลี่ยนแปลงจึงส่งไปที่ที่อยู่ดั้งเดิมของเว็บไซต์เท่านั้น',
  // A new address: the form that sends a code to it
  'settings.site.contact.change': 'เปลี่ยนที่อยู่ของแบบฟอร์ม',
  'settings.site.contact.formTitle': 'ที่อยู่ใหม่สำหรับแบบฟอร์ม',
  'settings.site.contact.onlyFormNew':
    'เฉพาะข้อความจากแบบฟอร์มนี้เท่านั้นที่จะส่งไปที่ที่อยู่ใหม่ เว็บไซต์ นโยบายความเป็นส่วนตัว และข้อกำหนดการใช้งานจะยังคงแสดงที่อยู่ที่ระบุไว้บนเว็บไซต์: {published}',
  'settings.site.contact.newAddress': 'ที่อยู่ใหม่',
  'settings.site.contact.newAddressHint':
    'ต้องเป็นที่อยู่ Gmail เท่านั้น (ลงท้ายด้วย @gmail.com) ระบบจะส่งรหัสไปที่ที่อยู่นั้น และข้อความจะเริ่มส่งไปที่นั่นหลังจากที่คุณพิมพ์รหัสที่นี่แล้วเท่านั้น',
  'settings.site.contact.duty':
    'โปรดเลือกกล่องจดหมาย Gmail ที่มีเพียงคุณอ่าน และอย่าส่งต่อจดหมายจากกล่องนั้นไปยังผู้ให้บริการอื่น: นโยบายความเป็นส่วนตัวสัญญาเรื่องนี้ไว้กับผู้ที่เขียนถึงเรา ข้อความที่มาถึงแล้วจะยังอยู่ที่เดิม โปรดตอบกลับจากที่นั่น',
  'settings.site.contact.repeat': 'ที่อยู่ใหม่อีกครั้ง',
  'settings.site.contact.mismatch': 'ที่อยู่ทั้งสองไม่ตรงกัน',
  'settings.site.contact.invalid': 'โปรดใส่ที่อยู่อีเมลที่ถูกต้อง เช่น name@gmail.com',
  'settings.site.contact.latinOnly':
    'ที่อยู่อีเมลมีได้เฉพาะตัวอักษรภาษาอังกฤษ ตัวเลข และเครื่องหมายบางตัวเท่านั้น โปรดตรวจสอบว่าแป้นพิมพ์เป็นภาษาอังกฤษ',
  'settings.site.contact.notGmail':
    'ที่นี่ใช้ได้เฉพาะที่อยู่ Gmail: นโยบายความเป็นส่วนตัวระบุว่ากล่องจดหมายของเว็บไซต์เป็นกล่องจดหมาย Gmail หากต้องการใช้ผู้ให้บริการอื่น ต้องแก้ไขนโยบายความเป็นส่วนตัวก่อนในเว็บไซต์เวอร์ชันใหม่',
  'settings.site.contact.sameAsNow': 'ข้อความจากแบบฟอร์มนี้ส่งไปที่ที่อยู่นี้อยู่แล้ว',
  'settings.site.contact.noticeHint':
    'หลังการเปลี่ยนแปลงทุกครั้ง จะมีอีเมลแจ้งเรื่องนี้ส่งไปที่ที่อยู่ของบัญชีคุณและที่อยู่ดั้งเดิมของเว็บไซต์',
  'settings.site.contact.sendCode': 'ส่งรหัสไปที่ที่อยู่ใหม่',
  'settings.site.contact.cancelled': 'ไม่มีการเปลี่ยนแปลง',
  'settings.site.contact.codeFailed': 'ส่งรหัสไม่ได้ จึงไม่มีสิ่งใดเปลี่ยนแปลง {message}',
  // The change that waits for its code (on every device of the owner)
  'settings.site.contact.pendingTitle': 'ยืนยันที่อยู่ใหม่',
  'settings.site.contact.codeSent': 'ส่งรหัสไปที่ที่อยู่ใหม่แล้ว: {address}',
  'settings.site.contact.codeUntil': 'โปรดพิมพ์รหัสที่นี่ภายในเวลา {time} จนกว่าคุณจะพิมพ์รหัส ข้อความจะยังคงส่งไปที่ที่อยู่ด้านบน',
  'settings.site.contact.noMail':
    'ผ่านไปสองสามนาทีแล้วยังไม่ได้รับอีเมลใช่ไหม? โปรดดูในโฟลเดอร์สแปมด้วย หากที่อยู่ไม่ถูกต้อง ให้เลือก "ยกเลิกการเปลี่ยนแปลง" แล้วเริ่มใหม่',
  'settings.site.contact.pendingNotYou':
    'คุณไม่ได้ขอการเปลี่ยนแปลงนี้ใช่ไหม? ให้เลือก "ยกเลิกการเปลี่ยนแปลง" และเปลี่ยนรหัสผ่านของคุณ (การตั้งค่า > บัญชี)',
  'settings.site.contact.resend': 'ส่งรหัสอีกครั้ง',
  'settings.site.contact.resent': 'ส่งรหัสเดิมอีกครั้งแล้ว รหัสใช้ได้ถึงเวลา {time}',
  'settings.site.contact.cancelChange': 'ยกเลิกการเปลี่ยนแปลง',
  'settings.site.contact.changeCancelled': 'ยกเลิกการเปลี่ยนแปลงแล้ว ข้อความยังคงส่งไปที่ที่อยู่ด้านบน',
  // Results (each followed by the outcome of the e-mail about it: settings.server.email.*, or
  // settings.site.contact.noAddress when the account has no e-mail address and the copy went to the original address
  // of the website)
  'settings.site.contact.changed': 'เรียบร้อย: ตอนนี้ข้อความจากแบบฟอร์มนี้ส่งไปที่ {address}',
  'settings.site.contact.checkIt': 'หากต้องการดูว่าใช้งานได้ ให้ลองส่งข้อความถึงตัวเองด้วยแบบฟอร์ม "ติดต่อเรา" บนเว็บไซต์',
  'settings.site.contact.publishedTyped':
    'นี่คือที่อยู่ที่ระบุไว้บนเว็บไซต์ จึงไม่ต้องใช้รหัส: ข้อความจากแบบฟอร์มนี้จะส่งไปที่นั่นอีกครั้ง',
  // Set the form back to the address written on the website (a confirmation dialog with the account password). The
  // two names differ from the buttons of the address written on the website (settings.site.shown.change and .back):
  // both parts are in one card, and a list of buttons reads them side by side.
  'settings.site.contact.back': 'ให้แบบฟอร์มกลับไปใช้ที่อยู่ที่ระบุไว้บนเว็บไซต์',
  'settings.site.contact.backTitle': 'ให้แบบฟอร์มกลับไปใช้ที่อยู่ที่ระบุไว้บนเว็บไซต์หรือไม่?',
  'settings.site.contact.backMessage': 'ข้อความจากแบบฟอร์มนี้จะกลับไปส่งที่ที่อยู่ที่ระบุไว้บนเว็บไซต์: {published}',
  'settings.site.contact.backConfirm': 'กลับไปใช้',
  'settings.site.contact.backDone': 'เรียบร้อย: ข้อความจากแบบฟอร์มนี้กลับไปส่งที่ที่อยู่ที่ระบุไว้บนเว็บไซต์แล้ว: {published}',

  // Owner settings (docs/server-tasks/OWNER-PAGE.md) ----------------------------------------------------------------
  // The page of settings that only the hosted server's owner sees, the pointer card in Settings, the address written
  // on the website (a new part of the Website card) and the Domain card. Notes for translators, for every key below:
  // - Quoted names are exact copies of these keys: "Owner settings" = shell.route.ownerSettings; "Settings" (the menu
  //   item) = shell.nav.settings; "Website" = settings.site.title; "Domain" = settings.domain.title; "Server" =
  //   settings.server.title; "E-mail for password reset" = settings.mail.title; "Contact us" = contact.heading of
  //   site/content/site-<language>.json; "Back to the original address" = settings.site.shown.back; "Check now" =
  //   settings.domain.checkNow.
  // - Keep in English in every language: Your Personal Diary, Gmail, gmail.com, Fly.io, Cloudflare, Let's Encrypt,
  //   PowerShell; DNS, HTTPS, IPv4, IPv6, A, AAAA, CNAME, CAA, TTL, www, @, YES and DIARY_OWNER_ID; and Cloudflare's
  //   own screen words: Domain Registration, DNS, Records, Add record, Type, Name, IPv4 address, IPv6 address, Target,
  //   Proxy status, DNS only, Proxied, TTL, Auto, Save, Import and Export. A translation may come before such a screen
  //   word, with the English in parentheses, as the Hebrew does. No text names a setting by a colour ("grey cloud",
  //   "orange cloud"): the texts use the words Proxied and DNS only.
  // - Keep the placeholders that hold an address, a host or a domain ({published}, {original}, {address}, {host},
  //   {domain}, {name}) at the end of the sentence, after a colon.
  // - In right-to-left languages write "gmail.com", never "@gmail.com", right after a letter of the language.
  // - Write the buttons and the sentences in the style of the rest of this catalogue (its form of address, its button
  //   labels and its dash " - ").
  // The Owner settings page (src/pages/OwnerSettingsPage.tsx) and its pointer card in Settings (the card's title is
  // shell.route.ownerSettings). settings.owner.loadFailed is followed by the button shell.retry ("Try again").
  'settings.owner.intro': 'การตั้งค่าของเซิร์ฟเวอร์ไดอารี่และเว็บไซต์ของเซิร์ฟเวอร์ มีเพียงคุณซึ่งเป็นเจ้าของเท่านั้นที่เห็นหน้านี้',
  'settings.owner.loadFailed': 'อ่านรายละเอียดของเซิร์ฟเวอร์ไดอารี่ไม่ได้',
  'settings.owner.notOwnerNow':
    'ขณะนี้เซิร์ฟเวอร์ไดอารี่ไม่ได้ถือว่าบัญชีนี้เป็นเจ้าของ จึงไม่มีอะไรจะแสดงที่นี่ เจ้าของจะกำหนดบนเซิร์ฟเวอร์เอง (DIARY_OWNER_ID)',
  'settings.ownerPointer.text':
    'การ์ด "อีเมลสำหรับรีเซ็ตรหัสผ่าน" "เว็บไซต์" "โดเมน" และ "เซิร์ฟเวอร์" อยู่ในหน้า "การตั้งค่าสำหรับเจ้าของ" ซึ่งมีเพียงคุณที่เห็น หน้านี้อยู่ถัดจาก "การตั้งค่า" ในเมนู',
  'settings.ownerPointer.open': 'เปิดการตั้งค่าสำหรับเจ้าของ',
  // The Website card: the address written on the website (src/pages/settings/SiteShown.tsx), the first part of the
  // card. "The address written on the website" is the phrase of the card's other part (settings.site.contact.*); "the
  // original address" is the one the release wrote into the pages. Keep {published}, {original} and {address} (e-mail
  // addresses, shown left to right) at the end, after a colon. {time} = a clock time on the device.
  // settings.site.contact.otherWaiting is shown in the part of the "Contact us" form. Reused in this part:
  // settings.site.contact.isOwn, .newAddress, .repeat, .mismatch, .invalid, .latinOnly, .duty, .sendCode,
  // .pendingTitle, .codeSent, .noMail, .resend, .resent, .cancelChange, .backConfirm, and settings.server.email.*.
  'settings.site.shown.title': 'ที่อยู่ที่ระบุไว้บนเว็บไซต์',
  'settings.site.shown.now': 'เว็บไซต์แสดงที่อยู่นี้: {published}',
  'settings.site.shown.isOriginal': 'นี่คือที่อยู่ดั้งเดิมของเว็บไซต์',
  'settings.site.shown.where':
    'ที่อยู่นี้ระบุไว้ในหน้าต่างๆ ของเว็บไซต์ ในหน้าที่แจ้งว่าข้อความไม่ได้ถูกส่ง และในนโยบายความเป็นส่วนตัว ข้อกำหนดการใช้งาน หน้าความช่วยเหลือ และหน้าการลบบัญชี ครบทั้ง 20 ภาษา',
  'settings.site.shown.storesKeep':
    'หน้าแอปใน Google Play และ Microsoft Store จะยังคงแสดงที่อยู่ดั้งเดิมจนกว่าคุณจะเปลี่ยนที่นั่นด้วยตัวเอง: {original}',
  'settings.site.shown.keepReading':
    'โปรดอ่านกล่องจดหมายดั้งเดิมต่อไปด้วย: ผู้ที่เคยเขียนถึงกล่องจดหมายนั้นอาจเขียนมาอีก และอีเมลแจ้งการเปลี่ยนแปลงที่อยู่เหล่านี้ทุกครั้งจะส่งไปที่นั่น',
  'settings.site.shown.unreadable':
    'เซิร์ฟเวอร์อ่านที่อยู่ที่คุณเลือกไว้สำหรับเว็บไซต์ไม่ได้ เว็บไซต์จึงแสดงที่อยู่ดั้งเดิม หากต้องการแสดงที่อยู่ของคุณอีกครั้ง ให้เปลี่ยนที่อยู่ที่นี่',
  'settings.site.shown.unavailable':
    'เปลี่ยนที่อยู่ที่ระบุไว้บนเว็บไซต์บนเซิร์ฟเวอร์นี้ไม่ได้: หน้าเว็บของเซิร์ฟเวอร์นี้ไม่มีที่อยู่ดั้งเดิม (ดูคู่มือการดูแลระบบ)',
  'settings.site.shown.sendingOff':
    'ที่อยู่ใหม่ต้องใช้รหัสทางอีเมล และยังไม่ได้ตั้งค่าการส่งอีเมล (การ์ด "อีเมลสำหรับรีเซ็ตรหัสผ่าน") ปุ่ม "กลับไปใช้ที่อยู่ดั้งเดิม" ยังใช้งานได้',
  'settings.site.shown.otherWaiting':
    'การเปลี่ยนที่อยู่ของแบบฟอร์ม "ติดต่อเรา" กำลังรอรหัสอยู่ หากต้องการเปลี่ยนที่อยู่ที่ระบุไว้บนเว็บไซต์ โปรดยืนยันหรือยกเลิกการเปลี่ยนแปลงนั้นก่อน',
  // Shown in the part of the "Contact us" form while a change of the address written on the website waits for its code
  'settings.site.contact.otherWaiting':
    'การเปลี่ยนที่อยู่ที่ระบุไว้บนเว็บไซต์กำลังรอรหัสอยู่ หากต้องการเปลี่ยนที่อยู่ของแบบฟอร์มนี้ โปรดยืนยันหรือยกเลิกการเปลี่ยนแปลงนั้นก่อน',
  // Shown in either part of the card in place of its "Change" button while the change form of the other part is open
  // (the card opens one form at a time); the button comes back when that form closes
  'settings.site.otherFormOpen': 'มีการเปลี่ยนแปลงอื่นเปิดอยู่ในการ์ดนี้ โปรดทำให้เสร็จหรือยกเลิกก่อน',
  'settings.site.shown.change': 'เปลี่ยนที่อยู่ที่ระบุไว้บนเว็บไซต์',
  'settings.site.shown.formTitle': 'ที่อยู่ใหม่สำหรับเว็บไซต์',
  'settings.site.shown.hint':
    'ต้องเป็นที่อยู่ Gmail เท่านั้น และก่อน "@" มีได้เฉพาะตัวอักษรภาษาอังกฤษ ตัวเลข และจุด ระบบจะส่งรหัสไปที่ที่อยู่นั้น และเว็บไซต์จะแสดงที่อยู่นั้นหลังจากที่คุณพิมพ์รหัสที่นี่แล้วเท่านั้น',
  'settings.site.shown.formFollows': 'ข้อความจากแบบฟอร์ม "ติดต่อเรา" จะส่งไปที่ที่อยู่ใหม่ด้วย',
  'settings.site.shown.formStays': 'ข้อความจากแบบฟอร์ม "ติดต่อเรา" จะยังคงส่งไปที่ที่อยู่ที่คุณเลือกไว้สำหรับแบบฟอร์ม: {address}',
  'settings.site.shown.notGmailName':
    'ก่อน "@" ที่อยู่ Gmail มีได้เฉพาะตัวอักษรภาษาอังกฤษ ตัวเลข และจุด โดยไม่มีจุดสองจุดติดกัน และไม่มีจุดที่ต้นหรือท้าย',
  'settings.site.shown.sameAsNow': 'เว็บไซต์แสดงที่อยู่นี้อยู่แล้ว',
  'settings.site.shown.codeUntil': 'โปรดพิมพ์รหัสที่นี่ภายในเวลา {time} จนกว่าคุณจะพิมพ์รหัส เว็บไซต์จะยังคงแสดงที่อยู่ด้านบน',
  'settings.site.shown.changeCancelled': 'ยกเลิกการเปลี่ยนแปลงแล้ว เว็บไซต์ยังคงแสดงที่อยู่ด้านบน',
  // Results (each followed by the outcome of the e-mail about it, as in the part of the form)
  'settings.site.shown.changed': 'เรียบร้อย: ตอนนี้เว็บไซต์แสดงที่อยู่นี้: {address}',
  'settings.site.shown.changedForm': 'ข้อความจากแบบฟอร์ม "ติดต่อเรา" ก็ส่งไปที่นั่นด้วย',
  'settings.site.shown.changedFormStays': 'ข้อความจากแบบฟอร์ม "ติดต่อเรา" ยังคงส่งไปที่ที่อยู่ที่คุณเลือกไว้สำหรับแบบฟอร์ม: {address}',
  'settings.site.shown.checkIt': 'หากต้องการดู ให้เปิดหน้าใดหน้าหนึ่งของเว็บไซต์อีกครั้ง เช่น นโยบายความเป็นส่วนตัว: ที่อยู่ใหม่ระบุไว้ที่นั่น',
  'settings.site.shown.originalTyped': 'นี่คือที่อยู่ดั้งเดิมของเว็บไซต์ จึงไม่ต้องใช้รหัส: เว็บไซต์จะแสดงที่อยู่นี้อีกครั้ง',
  // Back to the original address (a confirmation dialog with the account password; its button is settings.site.contact.backConfirm)
  'settings.site.shown.back': 'กลับไปใช้ที่อยู่ดั้งเดิม',
  'settings.site.shown.backTitle': 'กลับไปใช้ที่อยู่ดั้งเดิมหรือไม่?',
  'settings.site.shown.backMessage': 'เว็บไซต์จะกลับไปแสดงที่อยู่ดั้งเดิม: {original}',
  'settings.site.shown.backFormFollows': 'ข้อความจากแบบฟอร์ม "ติดต่อเรา" ก็จะกลับไปส่งที่นั่นด้วย',
  'settings.site.shown.backDone': 'เรียบร้อย: เว็บไซต์กลับไปแสดงที่อยู่ดั้งเดิมแล้ว: {original}',
  // The Domain card (src/pages/settings/DomainSection.tsx): an address of the owner's own for the website. Keep
  // Cloudflare's English screen words (above); the Hebrew adds a translation before some of them, with the English in
  // parentheses. {host} is the server's own address (yourpersonaldiary.fly.dev); {domain} and {name} are domain names;
  // {address} is "https://" followed by the domain - keep them at the end, after a colon. {time} is a clock time on the
  // device when the moment is today, and a date and a clock time otherwise (for example "12 December 2026, 14:30"):
  // the sentence must read well with both. {n} and {count} are numbers; {state} is one of the settings.domain.state.*
  // sentences. Reused: shell.sync.action.copied and .copyFailed (Copy), server.site.passwordRequired and
  // .wrongPassword, settings.server.email.* (the e-mail outcome) and shell.retry. In a right-to-left language, put a
  // LEFT-TO-RIGHT MARK (U+200E, written \u200E) right after "https://" in settings.domain.nameHint: without it the line
  // shows "//:https".
  // The frame and the domain key
  'settings.domain.title': 'โดเมน',
  'settings.domain.intro':
    'ที่อยู่ของคุณเองสำหรับเว็บไซต์ เช่น yourpersonaldiary.app แอปและอีเมลจะยังคงใช้ที่อยู่ของเซิร์ฟเวอร์: {host}',
  'settings.domain.olderServer': 'การเชื่อมต่อโดเมนต้องใช้เซิร์ฟเวอร์เวอร์ชันที่ใหม่กว่า',
  'settings.domain.notOnFly': 'เซิร์ฟเวอร์นี้ไม่ได้ทำงานบน Fly.io จึงเชื่อมต่อโดเมนจากแอปไม่ได้',
  'settings.domain.key.missing': 'เซิร์ฟเวอร์ยังไม่มีคีย์โดเมน โปรดสร้างคีย์ด้วยคำสั่งด้านล่าง จากนั้นการ์ดนี้จะแสดงขั้นตอนถัดไปเอง',
  'settings.domain.key.invalid': 'คีย์โดเมนบนเซิร์ฟเวอร์ไม่ใช่คีย์ Fly.io ที่ถูกต้อง โปรดสร้างคีย์อีกครั้งด้วยคำสั่งด้านล่าง',
  'settings.domain.key.refused': 'Fly.io ปฏิเสธคีย์โดเมน: คีย์อาจถูกเพิกถอนหรือหมดอายุแล้ว โปรดสร้างคีย์อีกครั้งด้วยคำสั่งด้านล่าง',
  // The group label, the Copy button and the description of the set-up line (its own, not the disk part's)
  'settings.domain.key.setupCommand': 'คำสั่งตั้งค่าคีย์โดเมน',
  'settings.domain.key.copySetup': 'คัดลอกคำสั่งของคีย์โดเมน',
  'settings.domain.key.hint':
    'เรียกใช้หนึ่งครั้งใน PowerShell บนคอมพิวเตอร์ของคุณเอง จากนั้นเซิร์ฟเวอร์จะรีสตาร์ตประมาณหนึ่งนาที และการ์ดนี้จะแสดงขั้นตอนถัดไปเอง',
  // A paragraph after the set-up line
  'settings.domain.key.risk':
    'คำสั่งนี้จะสร้างคีย์ Fly.io จำกัดขอบเขตของคีย์ ตรวจสอบ และเก็บไว้บนเซิร์ฟเวอร์ คีย์นี้อ่านแอปได้ และเพิ่ม ตรวจสอบ และลบใบรับรองความปลอดภัยของแอปได้ ตามการทดสอบที่ Fly.io คีย์นี้เปลี่ยนแปลงสิ่งอื่นไม่ได้ ผู้ที่ได้คีย์นี้ไปอาจลบใบรับรองของโดเมนคุณ (จากนั้นโดเมนจะใช้งานไม่ได้จนกว่าจะเชื่อมต่ออีกครั้ง) หรือเพิ่มใบรับรองสำหรับชื่ออื่น: สิบใบแรกในบัญชี Fly.io ของคุณไม่มีค่าใช้จ่าย ใบต่อไปแต่ละใบมีค่าใช้จ่าย 0.10 ดอลลาร์สหรัฐต่อเดือน และใบรับรองแบบ wildcard 1 ดอลลาร์สหรัฐต่อเดือน โดยไม่จำกัดจำนวน',
  // Announced (politely) when the key became ready while the card was open
  'settings.domain.key.readyNow': 'คีย์โดเมนพร้อมแล้ว',
  // The form that connects a domain
  'settings.domain.connectTitle': 'การเชื่อมต่อโดเมน',
  'settings.domain.before':
    'ก่อนอื่นให้ซื้อโดเมนที่ Cloudflare (Domain Registration) และตรวจสอบที่นั่นว่าเปิดการต่ออายุอัตโนมัติไว้ จากนั้นพิมพ์ชื่อโดเมนที่นี่',
  'settings.domain.name': 'ชื่อโดเมน',
  'settings.domain.nameHint': 'ไม่ต้องมี https:// และไม่ต้องมี www เช่น yourpersonaldiary.app',
  'settings.domain.www': 'รวมชื่อที่มี www นำหน้าด้วย',
  'settings.domain.connect': 'เชื่อมต่อโดเมน',
  'settings.domain.error.empty': 'โปรดพิมพ์ชื่อโดเมน',
  'settings.domain.error.latinOnly': 'ชื่อโดเมนมีได้เฉพาะตัวอักษรภาษาอังกฤษ ตัวเลข จุด และขีดกลางเท่านั้น โปรดตรวจสอบว่าแป้นพิมพ์เป็นภาษาอังกฤษ',
  'settings.domain.error.bad': 'นี่ไม่ใช่ชื่อโดเมนที่ถูกต้อง โปรดเทียบกับชื่อที่คุณซื้อ',
  'settings.domain.error.oneWord': 'ชื่อโดเมนมีอย่างน้อยสองส่วนโดยมีจุดคั่นกลาง เช่น yourpersonaldiary.app',
  'settings.domain.error.ip': 'โปรดพิมพ์ชื่อโดเมน ไม่ใช่ที่อยู่แบบตัวเลข',
  'settings.domain.error.ours': 'ชื่อนี้เป็นของเซิร์ฟเวอร์อยู่แล้ว หรือไม่สามารถซื้อได้ โปรดพิมพ์โดเมนที่คุณซื้อ',
  'settings.domain.error.wildcard': 'เชื่อมต่อชื่อที่มี * ที่นี่ไม่ได้ โปรดพิมพ์ตัวโดเมนเอง',
  // Announced (politely) when the name typed was cleaned (a scheme, a path, a trailing dot or "www." removed)
  'settings.domain.note.cleaned': 'ใช้เฉพาะชื่อโดเมน: {name}',
  // Step 1: the records. connectedNow is only announced (politely): after Connect, once the focus is on the step-1
  // heading, or when the records arrive later.
  'settings.domain.connectedNow': 'ตอนนี้ Fly.io รู้จักโดเมนของคุณแล้ว ขั้นต่อไป ให้เพิ่มระเบียนด้านล่างที่ Cloudflare',
  'settings.domain.wwwFailed': 'Fly.io ยังไม่รับชื่อที่มี www หากต้องการลองอีกครั้ง ให้เลือก "ตรวจสอบตอนนี้" ในอีกไม่กี่นาที',
  'settings.domain.step1Title': 'ขั้นตอนที่ 1: เพิ่มระเบียนเหล่านี้ที่ Cloudflare',
  'settings.domain.step1Intro':
    'ใน Cloudflare ให้เปิดโดเมนของคุณ แล้วเปิด DNS แล้วเปิด Records สำหรับแต่ละระเบียนด้านล่าง ให้เลือก "Add record" กรอกทุกช่องตามที่แสดงที่นี่ - ที่ Proxy status ต้องเป็น DNS only - แล้วเลือก Save ทุกค่ามีปุ่มคัดลอกของตัวเอง',
  // Shown in step 1 in place of the list while Fly.io has not given the records yet; after a Connect whose answer has
  // no records it is also announced (politely) in place of connectedNow
  'settings.domain.recordsPending': 'Fly.io ยังไม่ได้ให้ระเบียน การ์ดจะถามอีกครั้งเองและแสดงระเบียนที่นี่',
  // The heading of each record group, and the names of its rows (the values of Proxy status and TTL are "DNS only" and
  // "Auto", in English)
  'settings.domain.record.label': 'ระเบียนที่ {n} จาก {count}',
  'settings.domain.record.type': 'ประเภท (Type)',
  'settings.domain.record.name': 'ชื่อ (Name)',
  'settings.domain.record.apex': '@ หมายถึงตัวโดเมนเอง: พิมพ์ @ ตามนั้นเลย',
  'settings.domain.record.ipv4': 'ที่อยู่ IPv4 (IPv4 address)',
  'settings.domain.record.ipv6': 'ที่อยู่ IPv6 (IPv6 address)',
  'settings.domain.record.target': 'ปลายทาง (Target)',
  'settings.domain.record.copyName': 'คัดลอกชื่อของระเบียนที่ {n}',
  'settings.domain.record.copyValue': 'คัดลอกค่าของระเบียนที่ {n}',
  'settings.domain.record.proxy': 'สถานะพร็อกซี (Proxy status)',
  'settings.domain.record.ttl': 'TTL',
  'settings.domain.dnsOnly': 'โปรดตรวจสอบในทุกระเบียนว่า Proxy status เป็น DNS only ไม่ใช่ Proxied',
  // A button after the list: the records as the lines of a zone file, for Cloudflare's Import
  'settings.domain.copyZone': 'คัดลอกระเบียนเป็นไฟล์โซน (zone file)',
  // Step 2: the certificate and the state of each name
  'settings.domain.step2Title': 'ขั้นตอนที่ 2: รอใบรับรองความปลอดภัย',
  'settings.domain.step2Intro':
    'หลังจากบันทึกระเบียนแล้ว ให้เลือก "ตรวจสอบตอนนี้" การได้รับใบรับรองมักใช้เวลาไม่กี่นาที ขณะที่การ์ดนี้เปิดอยู่ การ์ดจะติดตามใบรับรองเองและแจ้งทุกการเปลี่ยนแปลง',
  // Announced only (a name, then its new state)
  'settings.domain.status.announce': '{name}: {state}',
  'settings.domain.state.waitingDns': 'กำลังรอระเบียน หลังจากบันทึกระเบียนแล้ว ให้เลือก "ตรวจสอบตอนนี้"',
  'settings.domain.state.proxied':
    'ชื่อนี้ยังไม่ชี้ไปที่เซิร์ฟเวอร์ ใน Cloudflare ให้ตั้ง Proxy status ของทุกระเบียนของชื่อนี้เป็น DNS only ไม่ใช่ Proxied และเทียบค่าของระเบียนกับค่าที่แสดงที่นี่',
  'settings.domain.state.wrongAddress': 'ชื่อนี้ชี้ไปที่ที่อยู่อื่น โปรดเทียบทุกระเบียนของชื่อนี้กับค่าที่แสดงที่นี่',
  'settings.domain.state.missingAaaa': 'ไม่มีระเบียน AAAA ซึ่ง Fly.io ต้องใช้เพื่อดูว่าโดเมนเป็นของคุณ',
  'settings.domain.state.issuing': 'ระเบียนถูกต้องแล้ว Fly.io กำลังขอใบรับรองความปลอดภัย ซึ่งมักใช้เวลาไม่กี่นาที',
  'settings.domain.state.ready': 'พร้อมแล้ว: ชื่อนี้ใช้งานกับ HTTPS ได้',
  'settings.domain.state.rateLimited': "Let's Encrypt ซึ่งเป็นผู้ออกใบรับรอง ขอให้รอจนถึง {time} คุณไม่ต้องทำอะไร: Fly.io จะลองอีกครั้งเอง",
  'settings.domain.state.stalled':
    'ขั้นตอนนี้ใช้เวลานานกว่าปกติ โปรดตรวจสอบระเบียนที่ Cloudflare และตรวจสอบว่า Proxy status ของระเบียนเป็น DNS only หากพรุ่งนี้ยังไม่พร้อม โปรดดูคู่มือการดูแลระบบ',
  'settings.domain.state.caa': "ระเบียน CAA ที่ Cloudflare ไม่อนุญาต Let's Encrypt โปรดลบระเบียนนั้น หรือเพิ่ม letsencrypt.org ลงในระเบียน",
  // Fly.io's own English sentence follows (lang="en")
  'settings.domain.state.flyProblem': 'Fly.io รายงานปัญหาเกี่ยวกับชื่อนี้ ถ้อยคำของ Fly.io เองซึ่งเป็นภาษาอังกฤษแสดงต่อจากนี้',
  'settings.domain.state.notApex':
    'ชื่อนี้เป็นส่วนหนึ่งของโดเมนที่ใหญ่กว่า ระเบียนของชื่อนี้จึงต้องใช้ชื่ออื่นที่ไม่ใช่ @ การ์ดนี้เชื่อมต่อได้เฉพาะโดเมนทั้งโดเมนเท่านั้น: โปรดนำชื่อนี้ออก แล้วพิมพ์โดเมนที่คุณซื้อ',
  'settings.domain.state.notAtFly': 'Fly.io ไม่รู้จักชื่อนี้ หากต้องการเพิ่มอีกครั้ง ให้เลือก "ตรวจสอบตอนนี้"',
  'settings.domain.checkedAt': 'ตรวจสอบล่าสุด: {time}',
  'settings.domain.checkNow': 'ตรวจสอบตอนนี้',
  // Announced (politely)
  'settings.domain.checkWait': 'ถาม Fly.io เกี่ยวกับโดเมนนี้อีกครั้งได้ตั้งแต่ {time}',
  'settings.domain.noChange': 'ตรวจสอบแล้ว: ไม่มีอะไรเปลี่ยนแปลง',
  // Ready ({time} of reached: a hint only, with its date when it is not today)
  'settings.domain.works': 'โดเมนของคุณใช้งานได้: {address}',
  'settings.domain.copyAddress': 'คัดลอกที่อยู่',
  'settings.domain.reached': 'มีการเข้าชมผ่านโดเมนของคุณมาถึงเซิร์ฟเวอร์เมื่อ {time}',
  'settings.domain.rootNote': 'ที่อยู่นี้เปิดเว็บไซต์ แอปและอีเมลจะยังคงใช้ที่อยู่ของเซิร์ฟเวอร์',
  // Removal (a confirmation dialog with the account password)
  'settings.domain.remove': 'นำโดเมนออก',
  'settings.domain.removeTitle': 'นำโดเมนออกหรือไม่?',
  'settings.domain.removeMessage': 'เซิร์ฟเวอร์จะหยุดตอบที่โดเมนนี้ และใบรับรองของโดเมนที่ Fly.io จะถูกลบ: {domain}',
  'settings.domain.removeNote':
    'โดเมนยังคงเป็นของคุณที่ Cloudflare การเชื่อมต่อชื่อเดิมเกินห้าครั้งในหนึ่งสัปดาห์อาจทำให้ใบรับรองของชื่อนั้นล่าช้าหลายวัน',
  'settings.domain.removeConfirm': 'นำออก',
  'settings.domain.removed':
    'เรียบร้อย: นำโดเมนออกแล้ว ตอนนี้โปรดลบระเบียนของโดเมนที่ Cloudflare (DNS > Records) เพื่อไม่ให้ชื่อนี้พาไปยังที่อยู่ที่เซิร์ฟเวอร์ไม่มีแล้วในภายหลัง',
  'settings.domain.removedFlyKept':
    'เรียบร้อย: เซิร์ฟเวอร์ไม่ตอบที่โดเมนนี้แล้ว ติดต่อ Fly.io เพื่อลบใบรับรองของโดเมนไม่ได้ ใบรับรองเหล่านี้ไม่มีค่าใช้จ่าย และลบภายหลังได้ในแดชบอร์ดของ Fly.io ตอนนี้โปรดลบระเบียนของโดเมนที่ Cloudflare (DNS > Records) เพื่อไม่ให้ชื่อนี้พาไปยังที่อยู่ที่เซิร์ฟเวอร์ไม่มีแล้วในภายหลัง',
  // Trouble (notAnswering is announced politely while the server restarts: the card keeps its last view)
  'settings.domain.notAnswering': 'ขณะนี้เซิร์ฟเวอร์ไม่ตอบ การ์ดจะถามต่อไปเรื่อยๆ',
  'settings.domain.flyUnavailable': 'Fly.io ไม่ตอบ สถานะด้านล่างจึงอาจไม่เป็นปัจจุบัน การ์ดจะถามต่อไปเรื่อยๆ',
  'settings.domain.flyChanged':
    'Fly.io ตอบกลับในรูปแบบที่เซิร์ฟเวอร์นี้ไม่รู้จัก การ์ดจึงเพิ่มหรือลบใบรับรองไม่ได้ในตอนนี้ โดเมนที่ใช้งานได้จะยังใช้งานได้ต่อไป (ดูคู่มือการดูแลระบบ)',
};
export default messages;
