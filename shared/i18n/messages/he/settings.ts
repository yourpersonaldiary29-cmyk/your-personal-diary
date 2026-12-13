/** he - settings messages. Keys are prefixed 'settings.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Language card (src/pages/settings/LanguageSection.tsx, src/context/LanguageContext.tsx)
  'settings.language.title': 'שפה',
  'settings.language.label': 'שפת הממשק',
  'settings.language.hint':
    'היומן כולו עובר לשפה שנבחרה מיד. לפני ההתחברות הבחירה נשמרת במכשיר זה; אחרי ההתחברות היא נשמרת בחשבון.',
  'settings.language.changed': 'השפה עודכנה: {language}',
  'settings.language.saveFailed': 'השפה שונתה במכשיר זה, אך שמירתה בחשבון נכשלה.',

  // Page titles (src/pages/SettingsPage.tsx, BackupPage.tsx)
  'settings.title': 'הגדרות',
  'settings.backup.pageTitle': 'גיבוי, שחזור וייצוא',
  'settings.actionCancelled': 'הפעולה בוטלה.',

  // Account card (src/pages/settings/AccountSection.tsx, ProfileEditor.tsx, ChangePasswordDialog.tsx)
  'settings.account.title': 'חשבון',
  'settings.account.anonymousText': 'הגדרות החשבון, האבטחה, התזכורות והנתונים זמינות לאחר התחברות. העדפות התצוגה נשמרות במכשיר זה גם בלי חשבון.',
  'settings.account.setEmail': 'הגדר',
  'settings.account.setEmailTitle': 'הגדרת כתובת דוא״ל',
  'settings.account.emailSaved': 'כתובת הדוא״ל נשמרה.',
  'settings.account.editDetails': 'עריכת פרטים',
  'settings.account.editDetailsHint': 'השם הפרטי משמש גם בברכה שבראש היומן.',
  'settings.account.emailPassword': 'סיסמת החשבון',
  'settings.account.emailPasswordHint': 'נדרשת כדי לשנות את כתובת המייל, כי מיילים לאיפוס סיסמה נשלחים אליה.',
  'settings.account.profileSaved': 'הפרטים נשמרו.',
  'settings.account.noChanges': 'לא בוצע שינוי.',
  'settings.account.changePassword': 'שינוי סיסמה',
  'settings.account.logout': 'התנתקות',
  'settings.account.logoutQuestion': 'להתנתק מהיומן? כדי לחזור יהיה צורך להזין שם משתמש וסיסמה.',
  'settings.account.oldPassword': 'סיסמה ישנה',
  'settings.account.newPassword': 'סיסמה חדשה',
  'settings.account.confirmNewPassword': 'אישור סיסמה חדשה',
  'settings.account.newPasswordHint': 'לפחות {min} תווים, עם אותיות וספרות',
  'settings.account.passwordChanged': 'הסיסמה שונתה בהצלחה',
  'settings.account.wrongOldPassword': 'הסיסמה הישנה שגויה. נסו שוב.',
  'settings.account.passwordChangeHint': 'שינוי הסיסמה מצפין מחדש את היומן ומנתק את כל המכשירים האחרים.',
  // Account ID row (hosted server only): the server owner copies it to turn the owner cards on.
  'settings.account.accountId': 'מזהה חשבון',
  'settings.account.copyAccountId': 'העתק את מזהה החשבון',
  'settings.account.accountIdCopied': 'מזהה החשבון הועתק',
  'settings.account.accountIdCopyFailed': 'ההעתקה נכשלה. אפשר לסמן את מזהה החשבון ולהעתיק ידנית.',
  'settings.account.accountIdHint': 'רק בעל השרת צריך את זה, כדי להפעיל את כרטיסי הבעלים.',

  // Connected devices (src/pages/settings/SessionsList.tsx)
  'settings.devices.title': 'מכשירים מחוברים',
  'settings.devices.hint': 'כל המכשירים שמחוברים כרגע לחשבון הזה. ניתוק מכשיר מסיים את ההתחברות שלו מיד.',
  'settings.devices.current': 'המכשיר הנוכחי',
  'settings.devices.remembered': 'זכור אותי',
  'settings.devices.unknown': 'מכשיר ללא שם',
  'settings.devices.connectedAt': 'התחבר',
  'settings.devices.lastSeen': 'פעילות אחרונה',
  'settings.devices.revoke': 'נתק',
  'settings.devices.revokeName': 'נתק {device}',
  'settings.devices.none': 'אין מכשירים מחוברים.',
  'settings.devices.revoked': 'המכשיר "{device}" נותק.',

  // Display card (src/pages/settings/DisplaySection.tsx)
  'settings.display.title': 'תצוגה',
  'settings.display.theme': 'ערכת נושא',
  'settings.display.themeOption.system': 'לפי המערכת',
  'settings.display.themeOption.light': 'בהיר',
  'settings.display.themeOption.dark': 'כהה',
  'settings.display.themeOption.highContrast': 'ניגודיות גבוהה',
  'settings.display.themeChanged': 'ערכת הנושא עודכנה: {label}',
  'settings.display.fontScale': 'גודל הטקסט',
  'settings.display.fontScaleOption.small': 'קטן ({percent}%)',
  'settings.display.fontScaleOption.normal': 'רגיל ({percent}%)',
  'settings.display.fontScaleOption.large': 'גדול ({percent}%)',
  'settings.display.fontScaleOption.veryLarge': 'גדול מאוד ({percent}%)',
  'settings.display.fontScaleOption.huge': 'ענק ({percent}%)',
  'settings.display.fontScaleOption.custom': 'מותאם אישית ({percent}%)',
  'settings.display.fontScaleChanged': 'גודל הטקסט עודכן: {label}',
  'settings.display.reduceMotion': 'הפחתת תנועה',
  'settings.display.reduceMotionHint': 'מבטל אנימציות ומעברים בממשק.',
  'settings.display.reduceMotionOn': 'הפחתת תנועה הופעלה.',
  'settings.display.reduceMotionOff': 'הפחתת תנועה כובתה.',
  'settings.display.firstDayOfWeek': 'היום הראשון בשבוע',
  'settings.display.sunday': 'ראשון',
  'settings.display.monday': 'שני',
  'settings.display.firstDayChanged': 'השבוע יתחיל ביום {label}.',
  'settings.display.anonymousHint': 'ההעדפות נשמרות בדפדפן זה. לאחר התחברות הן נשמרות בחשבון.',

  // Security card (src/pages/settings/SecuritySection.tsx)
  'settings.security.title': 'אבטחה',
  'settings.security.autoLock': 'נעילה אוטומטית לאחר חוסר פעילות',
  'settings.security.autoLockHint': 'לאחר הזמן שנבחר היומן מציג מסך נעילה ודורש סיסמה. ההתחברות עצמה נשמרת.',
  'settings.security.autoLockOff': 'כבוי',
  'settings.security.autoLockChanged': 'נעילה אוטומטית: {label}',
  'settings.security.lockNow': 'נעל עכשיו',
  'settings.security.lockNowHint': 'אפשר לנעול בכל רגע גם עם Ctrl+L.',

  // Reminders card (src/pages/settings/RemindersSection.tsx)
  'settings.reminders.title': 'תזכורות',
  'settings.reminders.enabled': 'הצג תזכורות',
  'settings.reminders.hint': 'התזכורות הן התראות מקומיות בלבד - במחשב או בדפדפן שבו היומן פתוח. שום דבר לא נשלח החוצה.',
  'settings.reminders.hintPhone': 'בטלפון הזה תזכורת מגיעה כהתראה, גם כשהאפליקציה סגורה. התזכורות נוצרות בטלפון עצמו; שום דבר לא נשלח החוצה.',
  'settings.reminders.explanation': 'שעת התזכורת של הרגל נקבעת בעמוד ההרגלים, והתזכורת של אירוע נקבעת באירוע עצמו בלוח השנה. כשהאפשרות כבויה, לא מוצגת שום תזכורת.',
  'settings.reminders.on': 'התזכורות הופעלו.',
  'settings.reminders.off': 'התזכורות כובו.',
  'settings.reminders.habitsLink': 'לעמוד ההרגלים',

  // Privacy card (src/pages/settings/PrivacySection.tsx)
  // Link to the privacy policy page of the diary server (src/components/legal/PrivacyPolicyLink.tsx)
  'settings.privacy.policyLink': 'מדיניות הפרטיות',
  'settings.privacy.termsLink': 'תנאי השימוש',
  'settings.privacy.title': 'פרטיות',
  'settings.privacy.offlineLabel': 'מצב פרטיות לא מקוון',
  'settings.privacy.offlineHint': 'כשהמצב מופעל, התוכנה עצמה אינה מורשית לבצע חיבורי רשת, מלבד לשרת המקומי שלה. כבו אותו רק אם אתם משתמשים בגישה מרחוק.',
  'settings.privacy.offlineOn': 'מצב פרטיות לא מקוון הופעל.',
  'settings.privacy.offlineOff': 'מצב פרטיות לא מקוון כובה.',
  // Data card (src/pages/settings/DataSection.tsx)
  'settings.data.title': 'נתונים',
  'settings.data.reassurance': 'נתוני היומן שלך נשמרים בחשבון האישי שלך ומוצפנים מקצה לקצה.',
  'settings.data.seedDemo': 'טען נתוני דוגמה',
  'settings.data.seedDemoTitle': 'טעינת נתוני דוגמה',
  'settings.data.seedDemoMessage':
    'היומן ריק כרגע. ייווצרו כ-{days} ימים של רשומות והרגלים דמיוניים, כדי להתרשם מהתובנות, מהסטטיסטיקות ומהחיפוש. אפשר לערוך ולמחוק אותם כמו כל רשומה אחרת.',
  'settings.data.seedDemoConfirm': 'טען',
  'settings.data.seedDemoDone':
    'נטענו {entries, plural, one {רשומה אחת} two {שתי רשומות} other {# רשומות}}, {habits, plural, one {הרגל אחד} two {שני הרגלים} other {# הרגלים}} {logs, plural, one {ודיווח הרגל אחד} two {ושני דיווחי הרגלים} other {ו-# דיווחי הרגלים}}.',

  // Delete account card - the last card of the page (src/pages/settings/DeleteAccountSection.tsx)
  'settings.deleteAccount.title': 'מחיקת חשבון',
  'settings.deleteAccount.warning':
    'מחיקת החשבון מוחקת אותו לצמיתות יחד עם היומן, ההרגלים, האירועים בלוח השנה וההגדרות שלו, ומנתקת אותו מכל המכשירים. לא ניתן לשחזר אותו. קובצי גיבוי ששמרת במקום אחר לא יושפעו.',
  'settings.deleteAccount.button': 'מחיקת חשבון',
  'settings.deleteAccount.dialogTitle': 'למחוק את החשבון "{username}"?',
  'settings.deleteAccount.passwordHint': 'כדי לאשר, יש להזין את סיסמת החשבון.',
  'settings.deleteAccount.understand': 'ידוע לי שלא ניתן לבטל את הפעולה הזו',
  'settings.deleteAccount.confirm': 'מחק את החשבון לצמיתות',
  'settings.deleteAccount.done': 'כל הנתונים והחשבון נמחקו.',
  'settings.deleteAccount.wrongPassword': 'הסיסמה שגויה. נסו שוב.',
  'settings.deleteAccount.ownerRemote':
    'החשבון שלך הוא הבעלים של הגישה מרחוק במחשב הזה. מחיקתו מכבה את הגישה מרחוק ומוחקת את ההגדרות שלה (כתובת ואסימון DuckDNS, תעודה); החשבון הוותיק ביותר שיישאר יהפוך לבעלים ויוכל להגדיר אותה מחדש.',
  'settings.deleteAccount.ownerMail':
    'החשבון שלך הוא הבעלים של הדואר האלקטרוני לאיפוס סיסמה במחשב הזה. מחיקתו מפסיקה את שליחת המיילים ומוחקת את ההגדרות שלו (חשבון השליחה וסיסמת האפליקציה); החשבון הוותיק ביותר שיישאר יהפוך לבעלים ויוכל להגדיר אותו מחדש.',
  'settings.deleteAccount.ownerBoth':
    'החשבון שלך הוא הבעלים של הגישה מרחוק ושל הדואר האלקטרוני לאיפוס סיסמה במחשב הזה. מחיקתו מכבה את שניהם ומוחקת את ההגדרות שלהם (כתובת ואסימון DuckDNS, תעודה, חשבון השליחה וסיסמת האפליקציה); החשבון הוותיק ביותר שיישאר יהפוך לבעלים שלהם ויוכל להגדיר אותם מחדש.',
  // The owner line on the Your Personal Diary server (hosted mode): its owner is DIARY_OWNER_ID only, and deleting
  // the owner erases the mail settings and the addresses chosen for the website (the address written on it and the
  // address of its "Contact us" form), and promotes nobody (server/src/hosted/owner.ts, server/src/hosted/site-contact.ts,
  // docs/API.md "בעלות"). It names the page exactly as its title: "Owner settings" (shell.route.ownerSettings). A
  // connected domain is not bound to the owner account, so it keeps working (docs/server-tasks/OWNER-PAGE.md, decision
  // I.17); if the Domain card waits for a later version, the sentence "A connected domain keeps working." is left out.
  'settings.deleteAccount.ownerHosted':
    'החשבון שלך הוא הבעלים של שרת היומן. מחיקתו מפסיקה את שליחת המיילים לאיפוס סיסמה לכל החשבונות ואת הפניות מהטופס "צרו קשר" באתר, ומוחקת את הגדרות הדואר (חשבון השליחה וסיסמת האפליקציה) ואת הכתובות שבחרת לאתר, ואז כתובה בו שוב הכתובת המקורית שלו. דומיין שחובר ממשיך לעבוד. אף חשבון אחר לא הופך לבעלים, ולכן איש לא יוכל לפתוח את הדף "הגדרות בעלים" או להכין ארכיון שרת. בהרשמה מחדש לחשבון החדש יהיה מזהה חשבון חדש, וצריך להגדיר אותו שוב בשרת ב-DIARY_OWNER_ID.',

  // Diagnostics card (src/pages/settings/DiagnosticsSection.tsx, desktop only)
  'settings.diagnostics.title': 'אבחון',
  'settings.diagnostics.hint': 'מידע טכני על השרת המקומי שרץ ברקע. שימושי אם משהו לא עובד.',
  'settings.diagnostics.uiVersion': 'גרסת הממשק',
  'settings.diagnostics.serverVersion': 'גרסת השרת',
  'settings.diagnostics.port': 'פורט',
  'settings.diagnostics.lanStatus': 'גישה מהרשת',
  'settings.diagnostics.lanOn': 'מופעלת',
  'settings.diagnostics.lanOff': 'כבויה',
  'settings.diagnostics.startedAt': 'הופעל',
  'settings.diagnostics.showServerLog': 'הצג יומן שרת',
  'settings.diagnostics.hideServerLog': 'הסתר יומן שרת',
  'settings.diagnostics.serverLog': 'יומן השרת',
  'settings.diagnostics.serverLogEmpty': 'יומן השרת ריק.',
  'settings.diagnostics.serverLogLoaded': 'יומן השרת נטען: {count, plural, one {שורה אחת} two {שתי שורות} other {# שורות}}.',
  'settings.diagnostics.serverLogFailed': 'לא ניתן לקרוא את יומן השרת.',
  'settings.diagnostics.restartServer': 'הפעל מחדש את השרת',
  'settings.diagnostics.restartTitle': 'הפעלה מחדש של השרת',
  'settings.diagnostics.restartMessage':
    'השרת המקומי ייסגר ויופעל מחדש, והממשק ייטען מחדש כדי להתחבר אליו. אם לא סומן "זכור אותי", ייתכן שיהיה צורך להתחבר שוב.',
  'settings.diagnostics.restartConfirm': 'הפעל מחדש',
  'settings.diagnostics.restarting': 'השרת מופעל מחדש. הממשק ייטען מחדש בעוד רגע.',
  'settings.diagnostics.restartFailed': 'הפעלת השרת מחדש נכשלה.',

  // Data card: phone (LAN) access, desktop only (src/pages/settings/LanAccessSection.tsx)
  'settings.lan.title': 'גישה מהטלפון ברשת הביתית',
  'settings.lan.label': 'גישה מהטלפון ברשת הביתית',
  'settings.lan.hint': 'השרת המקומי יאזין גם ברשת ה-Wi-Fi הביתית, כדי לפתוח את אותו יומן מהטלפון. הנתונים לא יוצאים מהבית.',
  'settings.lan.onlyFromComputer': 'את הגישה מהטלפון אפשר להפעיל או לכבות רק מהמחשב שבו מותקן היומן.',
  'settings.lan.enabled': 'הגישה מהטלפון הופעלה.',
  'settings.lan.disabled': 'הגישה מהטלפון כובתה.',
  'settings.lan.ownerOnly': 'רק החשבון שמנהל את המחשב הזה (החשבון הראשון שנוצר בו) יכול להפעיל או לכבות את הגישה מהטלפון.',
  'settings.lan.statusOn': 'הגישה מהטלפון פעילה.',
  'settings.lan.statusOff': 'הגישה מהטלפון כבויה.',
  'settings.lan.confirmTitle': 'הפעלת גישה מהטלפון',
  'settings.lan.confirmMessage': 'טלפונים ומחשבים ברשת הביתית יוכלו לפתוח את דף הכניסה ליומן. לאישור יש להזין את סיסמת החשבון.',
  'settings.lan.urlsTitle': 'כתובות לפתיחה בטלפון',
  'settings.lan.noUrls': 'לא נמצאה כתובת רשת. ודאו שהמחשב מחובר ל-Wi-Fi ונסו שוב.',
  'settings.lan.copy': 'העתק',
  'settings.lan.copyName': 'העתק {url}',
  'settings.lan.copied': 'הכתובת {url} הועתקה.',
  'settings.lan.copyFailed': 'ההעתקה נכשלה. אפשר לסמן את הכתובת ולהעתיק ידנית.',
  'settings.lan.instructionsTitle': 'איך מתחברים מהטלפון',
  'settings.lan.instructions.sameNetwork': 'ודאו שהטלפון מחובר לאותה רשת Wi-Fi כמו המחשב.',
  'settings.lan.instructions.openUrl': 'פתחו בדפדפן של הטלפון את אחת הכתובות שלמעלה והתחברו עם אותם שם משתמש וסיסמה.',
  'settings.lan.instructions.firewall': 'בפעם הראשונה Windows Firewall עשוי לבקש אישור - יש לאשר גישה ברשתות פרטיות בלבד.',
  'settings.lan.instructions.sameServer': 'הטלפון רואה בדיוק את מה שנעשה במחשב, כי שניהם עובדים מול אותו שרת מקומי.',

  // Backup page: backup card (src/pages/settings/BackupCreateSection.tsx)
  'settings.backup.title': 'גיבוי',
  'settings.backup.explanation':
    'קובץ הגיבוי הוא עותק מוצפן של היומן כולו (רשומות, הרגלים, אירועים בלוח השנה והגדרות) בפורמט .mpd. שמרו אותו במקום בטוח - למשל בכונן חיצוני. בלי הסיסמה אי אפשר לפתוח אותו.',
  'settings.backup.ownPassword': 'סיסמה שונה לגיבוי',
  'settings.backup.ownPasswordHint': 'כברירת מחדל הגיבוי מוצפן בסיסמת החשבון. אפשר לבחור סיסמה אחרת רק לקובץ הזה.',
  'settings.backup.password': 'סיסמת הגיבוי',
  'settings.backup.passwordConfirm': 'אישור סיסמת הגיבוי',
  'settings.backup.create': 'צור קובץ גיבוי',
  'settings.backup.fileFilter': 'קובץ גיבוי מוצפן',
  'settings.backup.created': 'הגיבוי נוצר: {fileName} ({size}).',

  // Backup page: restore card (src/pages/settings/RestoreSection.tsx)
  'settings.restore.title': 'שחזור מגיבוי',
  'settings.restore.explanation': 'השחזור מחליף את היומן הנוכחי בתוכן קובץ הגיבוי. סיסמת החשבון לא משתנה.',
  'settings.restore.pickFile': 'בחר קובץ גיבוי',
  'settings.restore.fileField': 'קובץ גיבוי',
  'settings.restore.fileHint': 'קובץ .mpd שנוצר בעמוד זה.',
  'settings.restore.chosenFile': 'קובץ',
  'settings.restore.fileSize': 'גודל',
  'settings.restore.fileStatus': 'מצב',
  'settings.restore.inspecting': 'בודק את הקובץ…',
  'settings.restore.action': 'שחזר מהגיבוי',
  'settings.restore.confirmTitle': 'לשחזר מהגיבוי?',
  'settings.restore.warning':
    'היומן הנוכחי - כל הרשומות, ההרגלים, האירועים בלוח השנה וההגדרות - יוחלף בתוכן קובץ הגיבוי. הפעולה אינה הפיכה. מומלץ ליצור קודם גיבוי של היומן הנוכחי.',
  'settings.restore.confirm': 'שחזר',
  'settings.restore.done':
    'השחזור הושלם: {entries, plural, one {רשומה אחת} two {שתי רשומות} other {# רשומות}} {habits, plural, one {והרגל אחד} two {ושני הרגלים} other {ו-# הרגלים}}.',
  'settings.restore.needFile': 'יש לבחור קובץ גיבוי',
  'settings.restore.invalidFile': 'הקובץ שנבחר אינו קובץ גיבוי תקין',

  // Backup page: export card (src/pages/settings/ExportSection.tsx)
  'settings.export.title': 'ייצוא',
  'settings.export.explanation': 'ייצוא יוצר קובץ קריא (לא מוצפן) של הרשומות, למשל לקריאה, להדפסה או לשימוש בתוכנה אחרת. שמרו אותו בהתאם. ב-TXT, ב-JSON וב-PDF הקובץ כולל גם את האירועים בלוח השנה.',
  'settings.export.format': 'פורמט',
  'settings.export.formatOption.txt': 'TXT - טקסט',
  'settings.export.formatOption.csv': 'CSV - טבלה',
  'settings.export.formatOption.json': 'JSON - נתונים מלאים',
  'settings.export.formatOption.pdf': 'PDF - מסמך',
  'settings.export.formatHint.txt': 'קובץ טקסט פשוט שנפתח בכל מחשב וטלפון',
  'settings.export.formatHint.csv': 'לפתיחה באקסל או בגיליון אלקטרוני',
  'settings.export.formatHint.json': 'כל השדות, מתאים למעבר לתוכנה אחרת',
  'settings.export.formatHint.pdf': 'מסמך מעוצב לקריאה ולהדפסה',
  'settings.export.filter.txt': 'קובץ טקסט',
  'settings.export.filter.csv': 'קובץ CSV',
  'settings.export.filter.json': 'קובץ JSON',
  'settings.export.filter.pdf': 'מסמך PDF',
  'settings.export.from': 'מתאריך',
  'settings.export.to': 'עד תאריך',
  'settings.export.rangeHint': 'אפשר להשאיר ריק כדי לייצא את כל היומן.',
  'settings.export.rangeError': 'תאריך הסיום חייב להיות אחרי תאריך ההתחלה או שווה לו',
  'settings.export.includeHabits': 'כלול הרגלים ודיווחים',
  'settings.export.includeHabitsCsv': 'קובץ CSV כולל רק את הרשומות. הרגלים נכללים ב-TXT, ב-JSON וב-PDF.',
  'settings.export.action': 'ייצא',
  'settings.export.done': 'הייצוא הושלם: {count, plural, one {רשומה אחת} two {שתי רשומות} other {# רשומות}}.',
  'settings.export.doneWithFile': 'הייצוא הושלם: {count, plural, one {רשומה אחת} two {שתי רשומות} other {# רשומות}}. {fileName}',
  'settings.export.downloaded': 'הייצוא הושלם. הקובץ {fileName} הורד.',

  // Remote access card (src/pages/settings/RemoteAccessSection.tsx; the Privacy card's confirmation in PrivacySection.tsx)
  'settings.remote.title': 'גישה מרחוק',
  'settings.remote.intro':
    'אפשר לפתוח את היומן מכל מקום - מהטלפון או ממחשב אחר - בכתובת DuckDNS משלכם. היומן נשאר במחשב הזה ושום דבר לא מועלה לענן: המחשב הזה עונה בחיבור HTTPS מוצפן.',
  'settings.remote.switchLabel': 'אפשר גישה מהאינטרנט',
  'settings.remote.switchHint':
    "כבוי כברירת מחדל. כשהוא מופעל, המחשב הזה פונה ל-DuckDNS (כדי שהכתובת שלכם תפנה לכאן) ול-Let's Encrypt (בשביל תעודת האבטחה), ולכן מצב פרטיות לא מקוון יכובה.",
  'settings.remote.enabled': 'הגישה מרחוק הופעלה. ההגדרה עשויה להימשך כשתי דקות; המצב שלמטה מתעדכן מעצמו.',
  'settings.remote.disabled': 'הגישה מרחוק כובתה. כבר אי אפשר לפתוח את היומן מהאינטרנט.',
  'settings.remote.offlineTurnedOff': "מצב פרטיות לא מקוון כובה, כי גישה מרחוק מתחברת ל-DuckDNS ול-Let's Encrypt.",
  'settings.remote.detailsTitle': 'פרטי החיבור',
  'settings.remote.hostname': 'כתובת DuckDNS',
  'settings.remote.hostnameHint': 'השם שיצרתם באתר duckdns.org, לדוגמה yourpersonaldiary.duckdns.org.',
  'settings.remote.hostnameInvalid': 'יש להזין שם DuckDNS כמו yourpersonaldiary.duckdns.org (אותיות באנגלית, ספרות ומקפים).',
  'settings.remote.token': 'אסימון DuckDNS',
  'settings.remote.tokenHint': 'מופיע בראש הדף שלכם באתר duckdns.org אחרי ההתחברות. הוא נשמר מוצפן במחשב הזה ולא מוצג שוב.',
  'settings.remote.tokenSaved': 'אסימון כבר שמור. השאירו את השדה ריק כדי לשמור עליו, או הזינו אסימון חדש כדי להחליף אותו.',
  'settings.remote.tokenMissing': 'יש להזין את אסימון ה-DuckDNS.',
  'settings.remote.tokenInvalid': 'אסימון DuckDNS נראה כך: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx (ספרות והאותיות a עד f).',
  'settings.remote.showToken': 'הצג אסימון',
  'settings.remote.publicPort': 'פורט בנתב',
  'settings.remote.publicPortHint':
    'הפורט שדרכו האינטרנט מגיע למחשב הזה. 443 הוא הפורט הרגיל של HTTPS; שנו אותו רק אם ספק האינטרנט חוסם אותו.',
  'settings.remote.portInvalid': 'יש להזין מספר שלם בין 1 ל-65535.',
  'settings.remote.upnp': 'פתח את הפורט בנתב אוטומטית (UPnP)',
  'settings.remote.upnpHint': 'עובד ברוב הנתבים הביתיים. אם זה לא מצליח, ההוראות שלמטה מסבירות איך לפתוח את הפורט ידנית.',
  'settings.remote.save': 'שמור פרטים',
  'settings.remote.saved': 'פרטי הגישה מרחוק נשמרו.',
  'settings.remote.test': 'בדוק חיבור',
  'settings.remote.testTitle': 'תוצאות בדיקת החיבור',
  'settings.remote.testDone': 'בדיקת החיבור הסתיימה: {passed} מתוך {total} בדיקות עברו בהצלחה.',
  'settings.remote.statusTitle': 'מצב',
  'settings.remote.busy': 'הגישה מרחוק מוגדרת כעת. זה עשוי להימשך כשתי דקות; הרשימה מתעדכנת מעצמה.',
  'settings.remote.ready': 'הגישה מרחוק מוכנה. כתובת היומן שלכם: {url}',
  'settings.remote.failed': 'לא ניתן היה להגדיר את הגישה מרחוק: {message}',
  'settings.remote.lastError': 'הבעיה האחרונה: {message}',
  'settings.remote.nextRetry': 'הניסיון האוטומטי הבא: {time}.',
  'settings.remote.stepAt': 'עודכן {time}',
  'settings.remote.state.idle': 'טרם התחיל',
  'settings.remote.state.running': 'בתהליך',
  'settings.remote.state.ok': 'הושלם',
  'settings.remote.state.error': 'נכשל',
  'settings.remote.state.warning': 'אזהרה',
  'settings.remote.state.skipped': 'דולג',
  'settings.remote.step.duckdns': 'כתובת DuckDNS',
  'settings.remote.step.certificate': "תעודת אבטחה (Let's Encrypt)",
  'settings.remote.step.listener': 'חיבור מאובטח (HTTPS)',
  'settings.remote.step.upnp': 'פורט בנתב',
  'settings.remote.check.duckdns': 'עדכון DuckDNS',
  'settings.remote.check.upnp': 'נתב (UPnP)',
  'settings.remote.check.dns': 'איתור הכתובת (DNS)',
  'settings.remote.check.https': 'חיבור HTTPS',
  'settings.remote.publicIp': 'כתובת IP ציבורית',
  'settings.remote.unknown': 'לא ידועה',
  'settings.remote.certificate': 'תעודה',
  'settings.remote.certificateValid':
    'בתוקף עד {date} ({days, plural, one {נותר יום אחד} two {נותרו יומיים} other {נותרו # ימים}}), הונפקה על ידי {issuer}. היא מתחדשת אוטומטית.',
  'settings.remote.certificateStaging': "זו תעודת ניסיון (Let's Encrypt staging); הדפדפנים יציגו עליה אזהרה.",
  'settings.remote.noCertificate': 'עדיין אין תעודה.',
  'settings.remote.renew': 'חדש תעודה',
  'settings.remote.renewStarted': 'חידוש התעודה התחיל. זה עשוי להימשך כשתי דקות.',
  'settings.remote.urlTitle': 'כתובת היומן שלכם',
  'settings.remote.urlHint': 'פתחו את הכתובת הזו בטלפון או בכל מחשב, והתחברו עם שם המשתמש והסיסמה שלכם.',
  'settings.remote.noUrl': 'הכתובת תופיע כאן כשהחיבור המאובטח יהיה מוכן.',
  'settings.remote.qrLabel': 'קוד QR של הכתובת {url}',
  'settings.remote.qrHint': 'סרקו את הקוד במצלמת הטלפון כדי לפתוח את הכתובת.',
  'settings.remote.instructionsTitle': 'איך זה עובד ומה צריך',
  'settings.remote.instructions.account':
    'פתחו חשבון חינמי באתר duckdns.org, הוסיפו שם (לדוגמה yourpersonaldiary) והעתיקו את האסימון שמופיע בדף.',
  'settings.remote.instructions.enter': 'הזינו למעלה את השם ואת האסימון, סמנו "אפשר גישה מהאינטרנט", הקלידו את סיסמת החשבון ובחרו "שמירה".',
  'settings.remote.instructions.firstCertificate': 'הנפקת התעודה הראשונה עשויה להימשך כשתי דקות. רשימת המצב מתעדכנת מעצמה.',
  'settings.remote.instructions.keepOn': 'השאירו את המחשב הזה דלוק ואת אפליקציית היומן פתוחה: אפשר להגיע ליומן רק כששניהם פועלים.',
  'settings.remote.instructions.manualForward':
    'אם לא ניתן לפתוח את הפורט בנתב אוטומטית, היכנסו להגדרות הנתב והפנו את הפורט החיצוני {publicPort} (TCP) לכתובת של המחשב הזה {ip}, פורט {port}.',
  'settings.remote.instructions.manualForwardNoIp':
    'אם לא ניתן לפתוח את הפורט בנתב אוטומטית, היכנסו להגדרות הנתב והפנו את הפורט החיצוני {publicPort} (TCP) למחשב הזה (לכתובת שלו ברשת הביתית), פורט {port}.',
  'settings.remote.instructions.signIn': 'בטלפון, פתחו את הכתובת והתחברו עם שם המשתמש והסיסמה שלכם - כל מה שכתבתם נמצא שם.',
  'settings.remote.instructions.firewall':
    'אם חומת האש של Windows שואלת אם לאפשר את diary-server.exe (חלק מ-Your Personal Diary), אשרו זאת (ייתכן שיידרש אישור של מנהל המחשב). אחרת חיבורים מהאינטרנט ייחסמו.',
  'settings.remote.instructions.atHome':
    'בבית, באותה רשת, ייתכן שכתובת האינטרנט לא תיפתח (נתבים רבים אינם תומכים בכך). שם השתמשו במקום זאת ב"גישה מהטלפון ברשת הביתית".',
  'settings.remote.privacyNote':
    "פרטיות: הרשומות שלכם נשארות במחשב הזה ועוברות, מוצפנות, רק למכשירים שמהם אתם מתחברים. DuckDNS יודע את כתובת ה-IP הציבורית של המחשב הזה ו-Let's Encrypt יודע את שם הכתובת שלכם. כל מי שיודע את הכתובת יכול להגיע לדף הכניסה, לכן בחרו סיסמה חזקה; סיסמאות שגויות חוזרות נועלות ל-15 דקות את ההתחברות ממכשירים אחרים (מהמחשב הזה תמיד אפשר להתחבר). דרך האינטרנט אי אפשר ליצור חשבונות חדשים.",
  'settings.remote.offlineConflictTitle': 'להפעיל מצב פרטיות לא מקוון?',
  'settings.remote.offlineConflictMessage':
    "מצב פרטיות לא מקוון אינו מאפשר את החיבורים שהגישה מרחוק צריכה (DuckDNS ו-Let's Encrypt). הפעלתו מכבה גם את הגישה מרחוק, ואז כבר אי אפשר לפתוח את היומן מהאינטרנט.",
  'settings.remote.offlineConflictConfirm': 'כבה גישה מרחוק',
  'settings.remote.disabledByOffline': 'הגישה מרחוק כובתה.',
  'settings.remote.offlineConflictPassword': 'כדי לכבות את הגישה מרחוק יש להזין את סיסמת החשבון.',
  // Ownership and the locked card (only the account that set remote access up can view or change it).
  'settings.remote.ownerNote': 'רק החשבון שלך יכול לראות או לשנות את ההגדרות האלה. חשבונות אחרים במחשב הזה לא רואים את הכרטיס הזה.',
  'settings.remote.setupOwnerNote': 'החשבון ששומר את ההגדרות האלה יהיה החשבון היחיד במחשב הזה שיכול לראות או לשנות אותן.',
  'settings.remote.currentTitle': 'ההגדרות הנוכחיות',
  'settings.remote.summary.state': 'גישה מרחוק',
  'settings.remote.summary.on': 'פעילה',
  'settings.remote.summary.off': 'כבויה',
  'settings.remote.summary.tokenSaved': 'שמור (מוצפן, לא מוצג)',
  'settings.remote.summary.upnp': 'פתיחת הפורט בנתב',
  'settings.remote.summary.upnpAuto': 'אוטומטית (UPnP)',
  'settings.remote.summary.upnpManual': 'ידנית, בהגדרות הנתב',
  'settings.remote.lockedHint': 'ההגדרות נעולות. כדי לשנות אותן, בחרו "שינוי הגדרות" והזינו את סיסמת החשבון.',
  'settings.remote.change': 'שינוי הגדרות',
  'settings.remote.unlockTitle': 'שינוי הגדרות הגישה מרחוק',
  'settings.remote.unlockMessage': 'כדי להגן על היומן, הזינו את סיסמת החשבון לפני שמשנים איך ומאיפה אפשר להגיע אליו מהאינטרנט.',
  'settings.remote.unlocked': 'ההגדרות פתוחות לעריכה. שנו את הפרטים ובחרו "שמירה".',
  'settings.remote.editCancelled': 'לא בוצעו שינויים. ההגדרות נעולות שוב.',
  'settings.remote.savedLocked': 'הגדרות הגישה מרחוק נשמרו וננעלו שוב.',
  'settings.remote.password': 'סיסמת החשבון שלך',
  'settings.remote.passwordHint': 'נדרשת לשמירה. מעכשיו רק החשבון הזה יוכל לראות או לשנות את הגישה מרחוק.',
  'settings.remote.passwordMissing': 'יש להזין את סיסמת החשבון.',
  'settings.remote.wrongPassword': 'הסיסמה שגויה.',
  // E-mail for password reset (src/pages/settings/MailSection.tsx; owner-only, locked after setup, like remote access).
  'settings.mail.title': 'דואר אלקטרוני לאיפוס סיסמה',
  'settings.mail.intro':
    'כשמישהו שוכח את הסיסמה, היומן שולח אליו במייל קישור וקוד לבחירת סיסמה חדשה. לשם כך היומן צריך חשבון דואר לשלוח ממנו - למשל כתובת ה-Gmail שיצרת בשביל היומן.',
  'settings.mail.ownerNote': 'רק החשבון שלך יכול לראות או לשנות את ההגדרות האלה. חשבונות אחרים במחשב הזה לא רואים את הכרטיס.',
  // The Mail card on a hosted server (MailSettingsView.hostedRule; docs/server-tasks/OWNER-PAGE.md B.13): one of these
  // two paragraphs, right after the owner note. Translator note: {address} is the website's original address (an
  // e-mail address, shown left to right): keep it at the end, after the colon.
  'settings.mail.hostedRule':
    'על כל שינוי כאן נשלח מייל לכתובת של החשבון שלך ולכתובת המקורית של האתר. בשרת הזה מיילים נשלחים רק דרך Gmail, ורק מהכתובת המקורית של האתר: {address}',
  // The same, when the release has no original address (only the Gmail rule applies)
  'settings.mail.hostedRuleGmail': 'בשרת הזה מיילים נשלחים רק דרך Gmail. על כל שינוי כאן נשלח מייל לכתובת של החשבון שלך.',
  'settings.mail.setupOwnerNote': 'החשבון ששומר את ההגדרות האלה יהיה החשבון היחיד במחשב הזה שיכול לראות או לשנות אותן.',
  'settings.mail.switchLabel': 'שליחת מיילים לאיפוס סיסמה',
  'settings.mail.switchHint': 'כל עוד האפשרות מופעלת, היומן מתחבר לשרת הדואר רק כדי לשלוח מיילים לאיפוס סיסמה ומיילי בדיקה.',
  'settings.mail.detailsTitle': 'חשבון השליחה',
  'settings.mail.address': 'כתובת Gmail',
  'settings.mail.addressHint': 'המיילים נשלחים מהכתובת הזו, בשם השולח "Your Personal Diary".',
  'settings.mail.addressInvalid': 'יש להזין כתובת דוא״ל תקינה.',
  'settings.mail.appPassword': 'סיסמת אפליקציה (App Password)',
  'settings.mail.appPasswordHint': 'סיסמת האפליקציה בת 16 האותיות שגוגל יצרה בשביל היומן - לא הסיסמה הרגילה של Gmail. רווחים לא משנים.',
  'settings.mail.appPasswordSaved': 'סיסמת אפליקציה שמורה (מוצפנת, לעולם לא מוצגת). כדי לשמור עליה אפשר להשאיר את השדה ריק.',
  'settings.mail.appPasswordMissing': 'יש להזין את סיסמת האפליקציה.',
  'settings.mail.appPasswordGmail': 'לסיסמת אפליקציה של Gmail יש 16 אותיות. הסיסמה הרגילה של Gmail לא עובדת כאן.',
  'settings.mail.advanced': 'מתקדם: שרת הדואר',
  'settings.mail.host': 'שרת דואר יוצא (SMTP)',
  'settings.mail.hostHint': 'ל-Gmail: smtp.gmail.com',
  'settings.mail.hostInvalid': 'יש להזין את שם שרת הדואר, למשל smtp.gmail.com.',
  'settings.mail.port': 'פורט',
  'settings.mail.portHint': '465 עם SSL/TLS, 587 עם STARTTLS',
  'settings.mail.portInvalid': 'יש להזין מספר פורט בין 1 ל-65535.',
  'settings.mail.security': 'הצפנה',
  'settings.mail.security.tls': 'SSL/TLS (בדרך כלל פורט 465)',
  'settings.mail.security.starttls': 'STARTTLS (בדרך כלל פורט 587)',
  'settings.mail.password': 'סיסמת החשבון שלך',
  'settings.mail.passwordHint':
    'הסיסמה של החשבון שלך ביומן. נדרשת לשמירה; מאותו רגע רק החשבון הזה יכול לראות או לשנות את ההגדרות האלה.',
  'settings.mail.passwordMissing': 'יש להזין את סיסמת החשבון.',
  'settings.mail.wrongPassword': 'הסיסמה שגויה.',
  'settings.mail.saved': 'הגדרות הדואר נשמרו.',
  'settings.mail.savedLocked': 'הגדרות הדואר נשמרו וננעלו.',
  'settings.mail.enabled': 'שליחת מיילים לאיפוס סיסמה הופעלה. כדי לבדוק אותה יש לבחור "שליחת מייל בדיקה".',
  'settings.mail.disabled': 'שליחת מיילים לאיפוס סיסמה כובתה.',
  'settings.mail.notReady': 'עדיין אי אפשר לשלוח מיילים: הפרטים לא מלאים. כדי להשלים אותם יש לבחור "שינוי הגדרות".',
  'settings.mail.currentTitle': 'ההגדרות הנוכחיות',
  'settings.mail.summary.state': 'מיילים לאיפוס סיסמה',
  'settings.mail.summary.on': 'מופעל',
  'settings.mail.summary.off': 'כבוי',
  'settings.mail.summary.address': 'כתובת השולח',
  'settings.mail.summary.appPassword': 'סיסמת אפליקציה',
  'settings.mail.summary.appPasswordSaved': 'שמורה (מוצפנת, לעולם לא מוצגת)',
  'settings.mail.summary.server': 'שרת הדואר',
  'settings.mail.summary.serverValue': '{host}, פורט {port}, {security}',
  'settings.mail.lockedHint': 'ההגדרות נעולות. כדי לשנות אותן יש לבחור "שינוי הגדרות" ולהזין את סיסמת החשבון.',
  'settings.mail.change': 'שינוי הגדרות',
  'settings.mail.unlockTitle': 'שינוי הגדרות הדואר',
  'settings.mail.unlockMessage': 'כדי להגן על היומן שלך, יש להזין את סיסמת החשבון לפני שמשנים את החשבון שממנו היומן שולח מיילים.',
  'settings.mail.unlocked': 'ההגדרות פתוחות לעריכה. אפשר לשנות את הפרטים ואז לבחור "שמירה".',
  'settings.mail.editCancelled': 'לא בוצעו שינויים. ההגדרות ננעלו שוב.',
  'settings.mail.test': 'שליחת מייל בדיקה',
  'settings.mail.testHint': 'נשלח מייל קצר לכתובת שלך: {email}.',
  'settings.mail.testNoEmail': 'לחשבון שלך עדיין אין כתובת דוא״ל. כדי לקבל את מייל הבדיקה אפשר להוסיף כתובת בהגדרות > חשבון.',
  'settings.mail.testSent': 'מייל בדיקה נשלח אל {email}. כדאי לבדוק את תיבת הדואר הנכנס (וגם את תיקיית הספאם).',
  'settings.mail.testFailed': 'לא ניתן היה לשלוח את מייל הבדיקה. {message}',
  'settings.mail.instructionsTitle': 'איך מקבלים סיסמת אפליקציה של Gmail',
  'settings.mail.instructions.signIn': 'יש להתחבר לחשבון ה-Gmail שממנו היומן ישלח מיילים, בכתובת myaccount.google.com.',
  'settings.mail.instructions.twoStep': 'יש לפתוח את "אבטחה" ולהפעיל אימות דו-שלבי. גוגל מאפשרת סיסמאות אפליקציה רק בחשבונות עם אימות דו-שלבי.',
  'settings.mail.instructions.create':
    'יש לפתוח את myaccount.google.com/apppasswords (או לחפש "סיסמאות לאפליקציות" בחשבון Google), להקליד שם כמו "Your Personal Diary" ולבחור "יצירה".',
  'settings.mail.instructions.copy':
    'גוגל מציגה פעם אחת סיסמה בת 16 אותיות. יש להקליד אותה בשדה "סיסמת אפליקציה" כאן (רווחים לא משנים), להזין את סיסמת החשבון שלך ולבחור "שמירה".',
  'settings.mail.instructions.test': 'יש לבחור "שליחת מייל בדיקה" ולוודא שהמייל מגיע לתיבת הדואר.',
  'settings.mail.whyAppPassword':
    'למה סיסמת אפליקציה? גוגל לא מקבלת מתוכנות דואר את הסיסמה הרגילה של Gmail, ולכן היא לא עובדת כאן. סיסמת אפליקציה משמשת רק לדואר, ואפשר לבטל אותה בחשבון Google בכל עת.',
  'settings.mail.privacyNote':
    'סיסמת האפליקציה נשמרת מוצפנת במחשב הזה ולא מוצגת שוב. המיילים מכילים רק את הקישור והקוד לאיפוס - אף פעם לא תוכן מהיומן שלך.',

  // Your Personal Diary server (src/pages/settings/PrivacySection.tsx; the published apps, the web UI it serves)
  'settings.hosted.reassurance': 'היומן שלך נשמר בשרת Your Personal Diary ומוצפן בסיסמה שלך.',
  'settings.hosted.serverAddress': 'שרת היומן: {host}',
  'settings.hosted.offlineHint': 'כשהמצב מופעל, התוכנה עצמה אינה מורשית לבצע חיבורי רשת, מלבד לשרת היומן.',
  // Server card (src/pages/settings/ServerSection.tsx): hosted server, its owner only (docs/android-tasks/SERVER-CARD.md)
  'settings.server.title': 'שרת',
  'settings.server.intro': 'מצב השרת של Your Personal Diary. רק אתה, בעל השרת, רואה את הכרטיס הזה.',
  'settings.server.refresh': 'רענון',
  'settings.server.refreshed': 'מצב השרת עודכן.',
  'settings.server.version': 'גרסה',
  'settings.server.uptime': 'זמן פעולה',
  'settings.server.accounts': 'חשבונות',
  'settings.server.accountsValue': '{count} מתוך {max} לכל היותר',
  'settings.server.registrations': 'חשבונות חדשים ב-24 השעות האחרונות',
  'settings.server.disk': 'דיסק',
  'settings.server.diskValue': '{used} בשימוש, {free} פנויים ({percent})',
  'settings.server.diskLow':
    'רק {percent} מהדיסק פנויים. יש להגדיל את הדיסק בקרוב ("גודל הדיסק", למטה): כשהדיסק מלא, שינויים כבר לא נשמרים.',
  // "Enough for" row (ServerStatus.capacity, 2026-11-13): {count} picks the plural form; {users}, {atQuota} and {max} arrive formatted with the grouping of the language
  'settings.server.capacity': 'מספיק עבור',
  'settings.server.capacityValue':
    'בערך {count, plural, one {משתמש אחד} two {שני משתמשים} other {{users} משתמשים}} (שכותבים כל יום במשך שנתיים-שלוש); לפחות {atQuota} גם אם כל יומן יתמלא עד המכסה של {quota}',
  'settings.server.capacityValueNoQuota':
    'בערך {count, plural, one {משתמש אחד} two {שני משתמשים} other {{users} משתמשים}} (שכותבים כל יום במשך שנתיים-שלוש)',
  'settings.server.capacityHint':
    'איך זה מחושב: כל חשבון תופס בדיסק בערך פי {copies} מגודל היומן שלו (היומן ועותק הביטחון שלו, ושניהם שוב בכל אחד משני ארכיוני השרת), {percent} מהדיסק נשארים פנויים, וכל יומן נספר כ-{size}. גודל יומן ממוצע היום: {average}.',
  'settings.server.capacityHintNoDiaries':
    'איך זה מחושב: כל חשבון תופס בדיסק בערך פי {copies} מגודל היומן שלו (היומן ועותק הביטחון שלו, ושניהם שוב בכל אחד משני ארכיוני השרת), {percent} מהדיסק נשארים פנויים, וכל יומן נספר כ-{size}. עדיין אין יומנים.',
  'settings.server.capacityNote':
    'תקרת החשבונות ({max}) גבוהה מההערכה הזו. לפני שמספר החשבונות מתקרב להערכה, כדאי להגדיל את הדיסק ("גודל הדיסק", למטה) או להוריד את DIARY_MAX_ACCOUNTS (ראו ספר התפעול).',
  'settings.server.storage': 'שמירה לדיסק',
  'settings.server.storageOk': 'תקינה',
  'settings.server.storageFailed': 'לא תקינה - השמירה נכשלת',
  'settings.server.storageAlert': 'השרת לא מצליח לשמור שינויים לדיסק כרגע. יש לבדוק את המקום הפנוי ואת הלוג (ראו ספר התפעול).',
  'settings.server.lastSave': 'שמירה מוצלחת אחרונה',
  'settings.server.noSaveYet': 'אין מאז שהשרת עלה',
  'settings.server.memory': 'זיכרון בשימוש',
  'settings.server.gigabytes': '{value} GB',
  'settings.server.lastArchive': 'ארכיון שרת אחרון',
  'settings.server.noArchive': 'עדיין אין',
  'settings.server.archiveDueNone': 'עדיין אין ארכיון שרת. אפשר להכין אחד למטה ולהוריד אותו למחשב שלך.',
  'settings.server.archiveDueOld': 'ארכיון השרת האחרון הוכן לפני יותר מ-{days} ימים. כדאי להכין ארכיון חדש למטה ולהוריד אותו למחשב שלך.',
  'settings.server.archive.title': 'ארכיון שרת',
  'settings.server.archive.intro':
    'עותק מוצפן של כל הנתונים שבשרת, לשחזור אחרי אסון. הוא נכתב לדיסק של השרת, שם נשמרים 2 האחרונים, ומשם מורידים אותו למחשב שלך בפקודה בחלון PowerShell שלך. אי אפשר להוריד אותו דרך האתר או האפליקציה.',
  'settings.server.archive.listTitle': 'ארכיונים בשרת',
  'settings.server.archive.created': 'הוכן',
  'settings.server.archive.size': 'גודל',
  'settings.server.archive.download': 'פקודת הורדה',
  'settings.server.archive.check': 'פקודת בדיקה',
  'settings.server.archive.copyDownload': 'העתקת פקודת ההורדה',
  'settings.server.archive.copyCheck': 'העתקת פקודת הבדיקה',
  'settings.server.archive.copied': 'הפקודה הועתקה.',
  'settings.server.archive.copyFailed': 'ההעתקה נכשלה. אפשר לסמן את הפקודה ולהעתיק ידנית.',
  'settings.server.archive.stepsTitle': 'איך מורידים את הארכיון',
  'settings.server.archive.step.open': 'במחשב שלך, יש לפתוח PowerShell בתיקייה שבה רוצים לשמור את הקובץ.',
  'settings.server.archive.step.download': 'יש להדביק את פקודת ההורדה ולהקיש Enter.',
  'settings.server.archive.step.check': 'יש להדביק את פקודת הבדיקה ולהקיש Enter. היא חייבת להדפיס True; אחרת יש להוריד את הקובץ שוב.',
  'settings.server.archive.step.keep': 'את הקובץ שומרים מחוץ לרשת (למשל בכונן חיצוני), ואת סיסמת הארכיון - במקום בטוח אחר.',
  'settings.server.archive.prepare': 'הכנת ארכיון שרת',
  'settings.server.archive.formTitle': 'הכנת ארכיון חדש',
  'settings.server.archive.password': 'סיסמת החשבון שלך',
  'settings.server.archive.passphrase': 'סיסמת הארכיון',
  'settings.server.archive.passphraseHint': 'לפחות {min} תווים. לא סיסמת החשבון - סיסמה נפרדת, שכדאי לרשום.',
  'settings.server.archive.passphraseRepeat': 'סיסמת הארכיון שוב',
  'settings.server.archive.passphraseWarning': 'סיסמת הארכיון נחוצה כדי לשחזר את הארכיון, ואין דרך לשחזר אותה אם היא אובדת.',
  'settings.server.archive.passwordMissing': 'יש להזין את סיסמת החשבון.',
  'settings.server.archive.passphraseShort': 'סיסמת הארכיון חייבת להכיל לפחות {min} תווים.',
  'settings.server.archive.passphraseLong': 'סיסמת הארכיון יכולה להכיל לכל היותר {max} תווים.',
  'settings.server.archive.passphraseMismatch': 'שתי סיסמאות הארכיון אינן זהות.',
  'settings.server.archive.submit': 'הכנת הארכיון',
  'settings.server.archive.preparing': 'הארכיון בהכנה. זה יכול לקחת דקה - נא להשאיר את הדף פתוח.',
  'settings.server.archive.ready': 'הארכיון {name} ({size}) מוכן. עכשיו מורידים אותו בפקודה שלמטה.',
  'settings.server.archive.busy': 'ארכיון נמצא בהכנה ממש עכשיו.',
  'settings.server.archive.nextAt': 'אפשר להכין את הארכיון הבא החל מהשעה {time}.',
  // Deletion request by e-mail (src/pages/settings/DeletionRequest.tsx, docs/android-tasks/ADMIN-TOOL.md item 3): the card builds two commands and sends nothing
  'settings.server.deletion.title': 'בקשת מחיקה במייל',
  'settings.server.deletion.intro':
    'למי שלא יכול להיכנס ומבקש במייל למחוק את החשבון שלו. האפליקציה עצמה לא יכולה לחפש או למחוק חשבונות: מקלידים כאן את הכתובת, והכרטיס בונה שתי פקודות ל-PowerShell במחשב שלך, שעובדות רק עם הכניסה שלך ל-Fly. שום דבר שמוקלד כאן לא נשלח לשום מקום.',
  'settings.server.deletion.check': 'יש לוודא שהבקשה הגיעה מהכתובת הרשומה בחשבון.',
  'settings.server.deletion.email': 'כתובת המייל של מגיש הבקשה',
  'settings.server.deletion.waiting': 'הפקודות יופיעו כאן אחרי שתוקלד כתובת מייל שלמה.',
  'settings.server.deletion.encoded': 'בכתובת הזו יש תווים ש-PowerShell היה משנה, ולכן הפקודות נושאות אותה מקודדת (b64:...); הכלי מפענח אותה.',
  'settings.server.deletion.find': 'שלב 1: איתור החשבון',
  'settings.server.deletion.findHint':
    'יש להדביק אותה ב-PowerShell ולהקיש Enter. היא לא משנה דבר: היא מציגה את שם המשתמש של החשבון, את כתובת המייל, את תאריך ההרשמה ואת גודל היומן.',
  'settings.server.deletion.copyFind': 'העתקת פקודת האיתור',
  'settings.server.deletion.username': 'שם המשתמש שפקודת האיתור הציגה',
  'settings.server.deletion.usernameHint': 'יש להקליד אותו בדיוק כפי שהוצג; פקודת המחיקה תופיע אז מתחתיו.',
  'settings.server.deletion.usernameInvalid': 'זה לא שם משתמש: שם משתמש הוא 3 עד 32 אותיות, ספרות, נקודות, מקפים או קווים תחתונים.',
  'settings.server.deletion.delete': 'שלב 2: מחיקת החשבון',
  'settings.server.deletion.deleteHint':
    'מריצים אותה רק אחרי שבדקת את הכתובת. היא מוחקת את החשבון ואת היומן שלו לצמיתות, ואי אפשר לבטל זאת. את התאריך שהיא מדפיסה כדאי לרשום אצלך.',
  'settings.server.deletion.copyDelete': 'העתקת פקודת המחיקה',
  // Files on the Downloads page, the e-mail lines and Disk size in the Server card (ServerDownloads.tsx, ServerDisk.tsx)
  'settings.server.downloads.title': 'הקבצים שבדף ההורדות',
  'settings.server.downloads.intro':
    'קובצי ההתקנה שדף ההורדות באתר מציע לכל מערכת, מהגרסה החדשה ביותר - אלה שהגיעו עם עדכון של השרת ואלה שהעלית כאן.',
  'settings.server.downloads.platform': 'מערכת',
  'settings.server.downloads.platform.windows': 'Windows',
  'settings.server.downloads.platform.android': 'Android',
  'settings.server.downloads.platform.mac': 'Mac',
  'settings.server.downloads.version': 'גרסה',
  'settings.server.downloads.size': 'גודל',
  'settings.server.downloads.date': 'תאריך',
  'settings.server.downloads.source': 'מאיפה הקובץ',
  'settings.server.downloads.source.image': 'הגיע עם עדכון של השרת',
  'settings.server.downloads.source.uploaded': 'הועלה',
  'settings.server.downloads.empty': 'עדיין אין קובץ למערכת הזו.',
  'settings.server.downloads.remove': 'הסרה',
  'settings.server.downloads.removeName': 'הסרת גרסה {version} ל-{platform}',
  'settings.server.downloads.removeTitle': 'להסיר את גרסה {version} ל-{platform}?',
  'settings.server.downloads.removeUploaded': 'הקובץ {file} יימחק מהשרת, ודף ההורדות כבר לא יציע אותו.',
  'settings.server.downloads.removeImage':
    'הקובץ {file} הגיע עם עדכון של השרת. דף ההורדות כבר לא יציע אותו, גם אחרי עדכונים מאוחרים יותר של השרת.',
  'settings.server.downloads.removeAgain': 'אפשר לפרסם את הגרסה הזו שוב מאוחר יותר דרך "פרסום גרסה חדשה".',
  'settings.server.downloads.removed': 'גרסה {version} ל-{platform} הוסרה מדף ההורדות.',
  'settings.server.downloads.removeLast':
    'זה הקובץ היחיד ל-{platform}. אחרי ההסרה דף ההורדות לא יציע שום קובץ התקנה ל-{platform}, עד שיתפרסם קובץ חדש. גרסאות שהוסרו קודם לא חוזרות.',
  'settings.server.downloads.removedLast': 'עכשיו דף ההורדות לא מציע שום קובץ התקנה ל-{platform}, עד שיתפרסם קובץ חדש.',
  'settings.server.downloads.emailNotConfigured':
    'כשקובץ מתפרסם או מוסר לא נשלח מייל: שליחת מיילים לא הוגדרה (הכרטיס "דואר אלקטרוני לאיפוס סיסמה").',
  'settings.server.downloads.emailNoAddress':
    'כשקובץ מתפרסם או מוסר לא נשלח מייל: בחשבון שלך אין כתובת מייל (הגדרות > חשבון).',
  'settings.server.downloads.publishTitle': 'פרסום גרסה חדשה',
  'settings.server.downloads.publishIntro':
    'השרת נותן לקובץ את השם הציבורי שלו ובודק שהוא באמת קובץ התקנה של המערכת שנבחרה, לפני שדף ההורדות מציע אותו.',
  'settings.server.downloads.limits': 'לפחות {minMb} MB ולכל היותר {maxMb} MB לקובץ. העלאות ב-24 השעות האחרונות: {usedToday} מתוך {perDay}.',
  'settings.server.downloads.versionHint': 'שלושה מספרים עם נקודות ביניהם. מולא מראש בגרסה של האפליקציה הזו ({version}).',
  'settings.server.downloads.file': 'קובץ התקנה',
  'settings.server.downloads.fileHint': 'קובץ {extension}.',
  'settings.server.downloads.fileMissing': 'יש לבחור את קובץ ההתקנה.',
  'settings.server.downloads.fileWrongType': 'יש לבחור קובץ {extension} עבור {platform}.',
  'settings.server.downloads.removeOlder': 'להסיר את הגרסאות הישנות של המערכת הזו',
  'settings.server.downloads.removeOlderHint': 'אחרי שהקובץ החדש מתפרסם, דף ההורדות כבר לא מציע את הגרסאות הישנות של המערכת הזו.',
  'settings.server.downloads.upload': 'העלאה',
  'settings.server.downloads.progress': 'התקדמות ההעלאה',
  'settings.server.downloads.uploading': 'בהעלאה… {percent}',
  'settings.server.downloads.checking': 'הקובץ בבדיקה…',
  'settings.server.downloads.cancel': 'ביטול ההעלאה',
  'settings.server.downloads.cancelled': 'ההעלאה בוטלה. שום דבר לא פורסם.',
  'settings.server.downloads.interrupted': 'ההעלאה נקטעה. יש לבדוק את החיבור ולנסות שוב.',
  'settings.server.downloads.passwordAgain': 'כדי לנסות שוב, יש להזין את הסיסמה שוב: כל העלאה דורשת אותה.',
  'settings.server.downloads.busy': 'קובץ אחר נמצא בהעלאה ממש עכשיו.',
  'settings.server.downloads.published': 'גרסה {version} ל-{platform} נמצאת עכשיו בדף ההורדות.',
  'settings.server.downloads.removedOlder': 'באותו זמן הוסרו מהדף: {versions}.',
  'settings.server.email.sent': 'נשלח על כך מייל לכתובת של החשבון שלך.',
  'settings.server.email.notConfigured': 'לא נשלח על כך מייל: שליחת מיילים לא הוגדרה (הכרטיס "דואר אלקטרוני לאיפוס סיסמה").',
  'settings.server.email.noAddress': 'לא נשלח על כך מייל: בחשבון שלך אין כתובת מייל (הגדרות > חשבון).',
  'settings.server.email.failed': 'לא ניתן היה לשלוח את המייל על כך.',
  'settings.server.diskSize.title': 'גודל הדיסק',
  'settings.server.diskSize.intro':
    'הדיסק של השרת מחזיק את כל היומנים ואת ארכיוני השרת. אפשר להגדיל אותו כאן: קודם נעשה עותק גיבוי (snapshot) של הדיסק, ואז הדיסק מוגדל. כששליחת מיילים מוגדרת, מקבלים מייל על כל שינוי.',
  'settings.server.diskSize.sizeNow': 'הגודל עכשיו',
  'settings.server.diskSize.used': 'בשימוש',
  'settings.server.diskSize.usedValue': '{used} מתוך {total} ({percent})',
  'settings.server.diskSize.costNow': 'העלות החודשית עכשיו',
  'settings.server.diskSize.changesLeft': 'שינויים שנותרו היום',
  'settings.server.diskSize.changesLeftValue': '{left} מתוך {max}',
  'settings.server.diskSize.noChangesLeft':
    'אפשר לשנות את הדיסק לכל היותר {max, plural, one {פעם אחת} two {פעמיים} other {# פעמים}} ב-24 שעות, ולא נותר עכשיו אף שינוי.',
  'settings.server.diskSize.nextChangeAt': 'אפשר להתחיל את השינוי הבא ב{time}.',
  'settings.server.diskSize.atMax': 'לדיסק כבר יש הגודל הגדול ביותר שהשרת הזה מאפשר ({max} GB).',
  'settings.server.diskSize.formTitle': 'הגדלת הדיסק',
  'settings.server.diskSize.newSize': 'גודל חדש (GB)',
  'settings.server.diskSize.newSizeHint': 'מספר שלם מ-{min} עד {max}.',
  'settings.server.diskSize.newSizeInvalid': 'יש להזין מספר שלם של GB מ-{min} עד {max}.',
  'settings.server.diskSize.cost': 'העלות החודשית של {size} GB: בערך {cost}.',
  'settings.server.diskSize.onlyGrow': 'אפשר רק להגדיל את הדיסק; אי אפשר להקטין אותו שוב.',
  'settings.server.diskSize.enlarge': 'הגדלה',
  'settings.server.diskSize.changeTitle': 'הגדלה מ-{fromGb} GB ל-{toGb} GB',
  'settings.server.diskSize.changeStarted': 'התחילה ב{time}.',
  'settings.server.diskSize.step.snapshot': 'עותק גיבוי (snapshot) של הדיסק',
  'settings.server.diskSize.step.extend': 'הגדלת הדיסק',
  'settings.server.diskSize.step.use': 'השרת משתמש בגודל החדש',
  'settings.server.diskSize.stepState.done': 'הושלם',
  'settings.server.diskSize.stepState.current': 'בתהליך',
  'settings.server.diskSize.stepState.pending': 'עדיין לא',
  'settings.server.diskSize.stepState.restart': 'אחרי הפעלה מחדש',
  'settings.server.diskSize.stepLine': '{step}: {state}',
  'settings.server.diskSize.state.snapshot':
    'עותק גיבוי (snapshot) של הדיסק נמצא בהכנה. זה יכול לקחת עד שעה; עדיין לא שונה דבר.',
  'settings.server.diskSize.state.extending': 'עותק הגיבוי מוכן. הדיסק מוגדל עכשיו.',
  'settings.server.diskSize.state.waiting': 'הדיסק הוגדל. ממתינים עד שהשרת יראה את הגודל החדש (לכל היותר 2 דקות).',
  'settings.server.diskSize.state.needsRestart': 'הדיסק הוגדל ל-{toGb} GB. השרת משתמש בגודל החדש רק אחרי הפעלה מחדש.',
  'settings.server.diskSize.state.restarting':
    'השרת מופעל מחדש. האפליקציה מאבדת את החיבור לרגע; הכרטיס הזה ממשיך לשאול עד שהשרת עונה שוב.',
  'settings.server.diskSize.state.done': 'הסתיים: הדיסק הוגדל מ-{fromGb} GB ל-{toGb} GB, והשרת משתמש בגודל החדש.',
  'settings.server.diskSize.state.failed': 'הגדלת הדיסק מ-{fromGb} GB ל-{toGb} GB לא הצליחה.',
  'settings.server.diskSize.restartHint':
    'השרת נעצר לכדקה: כל מי שמשתמש ביומן מאבד בינתיים את החיבור. אם נכנסת בלי "זכור אותי", צריך יהיה להיכנס שוב אחר כך.',
  'settings.server.diskSize.restart': 'הפעלה מחדש של השרת עכשיו',
  'settings.server.diskSize.notAnswering': 'השרת לא עונה כרגע. הכרטיס ממשיך לשאול.',
  'settings.server.diskSize.setupCommand': 'שורת הגדרה ל-PowerShell',
  'settings.server.diskSize.setupHint':
    'מריצים אותה פעם אחת ב-PowerShell במחשב שלך. היא יוצרת את מפתח Fly.io שהגדלת הדיסק צריכה, מגבילה אותו, בודקת אותו ושומרת אותו בשרת - מיד (השרת מופעל מחדש לכדקה) או עם העדכון הבא של השרת. המפתח יכול לקרוא את האפליקציה, לגבות ולהגדיל את הדיסק הזה ולשנות את ההגדרות שלו, ולהפעיל, לעצור או להפעיל מחדש את השרת; הוא לא יכול למחוק שום דבר. מי שישיג אותו יוכל להגדיל את הדיסק מעבר למגבלה של הכרטיס הזה, וזה מעלה את החשבון החודשי.',
  'settings.server.diskSize.copySetup': 'העתקת שורת ההגדרה',
  'settings.server.diskSize.historyTitle': 'השינויים עד עכשיו',
  'settings.server.diskSize.historyItem': 'מ-{fromGb} GB ל-{toGb} GB: {state} ({time})',
  'settings.server.diskSize.status.snapshot': 'עותק גיבוי בהכנה',
  'settings.server.diskSize.status.extending': 'בהגדלה',
  'settings.server.diskSize.status.waiting': 'ממתין לגודל החדש',
  'settings.server.diskSize.status.needsRestart': 'ממתין להפעלה מחדש',
  'settings.server.diskSize.status.restarting': 'מופעל מחדש',
  'settings.server.diskSize.status.done': 'הסתיים',
  'settings.server.diskSize.status.failed': 'לא הצליח',
  // Required update (src/pages/settings/ServerAppUpdate.tsx, app version 1.1.0): the owner sets per platform the oldest version that may still be used. {version} = a version a.b.c, {platform} = Android, iPhone, Windows or Mac (never translated)
  'settings.server.update.title': 'עדכון חובה',
  'settings.server.update.intro': 'כאן קובעים מאיזו גרסה חובה לעדכן את האפליקציה. מי שיש לו גרסה ישנה יותר רואה מסך אחד שמבקש לעדכן, ולא יכול להמשיך עד שיעדכן.',
  'settings.server.update.warning': 'מדליקים את זה רק אחרי שהחנות כבר מציעה את הגרסה החדשה לכולם. אם מדליקים קודם, מי שיש לו גרסה ישנה נחסם ואין לו מה להתקין.',
  'settings.server.update.offline': 'בלי חיבור לאינטרנט האפליקציה ממשיכה לעבוד; הבקשה לעדכן מופיעה כשהיא מגיעה לשרת.',
  'settings.server.update.platform.android': 'Android',
  'settings.server.update.platform.ios': 'iPhone',
  'settings.server.update.platform.windows': 'Windows',
  'settings.server.update.platform.mac': 'Mac',
  'settings.server.update.versionLabel': 'הגרסה הישנה ביותר שעוד מותר להשתמש בה',
  'settings.server.update.versionHint': 'למשל 1.1.0. ריק: אין עדכון חובה.',
  'settings.server.update.newestHint': 'הקובץ החדש ביותר בדף ההורדות: {version}',
  'settings.server.update.stateOff': 'אין עדכון חובה',
  'settings.server.update.stateOn': 'גרסאות ישנות מ-{version} חייבות לעדכן',
  'settings.server.update.save': 'שמירה',
  'settings.server.update.saveFor': 'שמירה של הכלל ל-{platform}',
  'settings.server.update.turnOff': 'כיבוי',
  'settings.server.update.turnOffFor': 'כיבוי הכלל ל-{platform}',
  'settings.server.update.saved': 'נשמר.',
  'settings.server.update.turnedOff': 'כובה.',
  'settings.server.update.invalidVersion': 'כתבו גרסה כמו 1.1.0.',
  'settings.server.update.tooNew': 'הגרסה הזאת חדשה יותר מהגרסה של השרת ({version}). לאף אחד אין אותה עדיין.',
  'settings.server.update.tooOld': 'הגרסה הישנה ביותר שאפשר לקבוע כאן היא {version}.',
  'settings.server.update.emailNotConfigured': 'כשכלל משתנה לא נשלח מייל: שליחת מיילים לא הוגדרה (הכרטיס "דואר אלקטרוני לאיפוס סיסמה").',
  'settings.server.update.emailNoAddress': 'כשכלל משתנה לא נשלח מייל: בחשבון שלך אין כתובת מייל (הגדרות > חשבון).',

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
  'settings.server.siteMoved': 'הקבצים שבדף ההורדות נמצאים עכשיו בכרטיס "אתר".',
  'settings.site.title': 'אתר',
  'settings.site.intro':
    'האתר של Your Personal Diary: כתובת המייל שכתובה בו, לאן מגיעות הפניות מהטופס "צרו קשר", והקבצים שבדף ההורדות. רק אתה, בעל האתר, רואה את הכרטיס הזה.',
  'settings.site.refreshed': 'פרטי האתר עודכנו.',
  // The "Contact us" form: where its messages arrive now
  'settings.site.contact.title': 'הטופס "צרו קשר"',
  'settings.site.contact.arrivesAt': 'הפניות מהטופס הזה מגיעות אל: {address}',
  'settings.site.contact.isPublished': 'זו הכתובת שכתובה באתר.',
  'settings.site.contact.isOwn': 'בחרת בכתובת הזו ב-{date}.',
  'settings.site.contact.none':
    'לא מוגדרת כתובת, ולכן הטופס לא יכול להעביר פניות: כל מי ששולח פנייה רואה דף שאומר שהיא לא נשלחה.',
  'settings.site.contact.savedUnreadable':
    'לא ניתן היה לקרוא בשרת את הכתובת שבחרת, ולכן הפניות מהטופס הזה מגיעות לכתובת שכתובה באתר. כדי להשתמש שוב בכתובת שלך, יש לשנות אותה כאן.',
  'settings.site.contact.onlyFormNow':
    'רק הפניות מהטופס הזה מגיעות לשם. האתר, מדיניות הפרטיות ותנאי השימוש עדיין מציגים את הכתובת שכתובה באתר: {published}',
  'settings.site.contact.keepReading':
    'הפניות של מי שכותב לכתובת הזו ישירות - למשל כדי למחוק חשבון, או עם שאלה על פרטיות - ממשיכות להגיע אליה, ולכן צריך להמשיך לקרוא גם את תיבת הדואר הזו.',
  'settings.site.contact.sendingOff':
    'הטופס לא יכול לשלוח פניות עכשיו: שליחת מיילים לא הוגדרה (הכרטיס "דואר אלקטרוני לאיפוס סיסמה"). עד שהיא תוגדר, כל מי ששולח פנייה רואה דף שאומר שהיא לא נשלחה, ואי אפשר לשנות את הכתובת.',
  'settings.site.contact.formOff':
    'הטופס כבוי בשרת הזה: כל מי ששולח פנייה רואה דף שאומר שהיא לא נשלחה, ושום דבר לא נשלח. מדליקים אותו שוב בשרת עצמו (DIARY_CONTACT_FORM; הפרטים בספר התפעול).',
  'settings.site.contact.olderServer': 'כדי לשנות את הכתובת של הטופס הזה צריך גרסה חדשה יותר של השרת.',
  'settings.site.contact.noAddress':
    'בחשבון שלך אין כתובת מייל (הגדרות > חשבון), ולכן המייל על שינוי נשלח רק לכתובת המקורית של האתר.',
  // A new address: the form that sends a code to it
  'settings.site.contact.change': 'שינוי הכתובת של הטופס',
  'settings.site.contact.formTitle': 'כתובת חדשה לטופס',
  'settings.site.contact.onlyFormNew':
    'רק הפניות מהטופס הזה יגיעו לכתובת החדשה. האתר, מדיניות הפרטיות ותנאי השימוש ממשיכים להציג את הכתובת שכתובה באתר: {published}',
  'settings.site.contact.newAddress': 'הכתובת החדשה',
  'settings.site.contact.newAddressHint':
    'רק כתובת Gmail (שמסתיימת ב-gmail.com). נשלח אליה קוד, והפניות מתחילות להגיע אליה רק אחרי שמקלידים את הקוד כאן.',
  'settings.site.contact.duty':
    'יש לבחור תיבת Gmail שרק אתה קורא, ולא להעביר ממנה דואר לספק אחר: מדיניות הפרטיות מבטיחה זאת למי שכותב. פניות שכבר הגיעו נשארות היכן שהן, ועונים עליהן משם.',
  'settings.site.contact.repeat': 'הכתובת החדשה שוב',
  'settings.site.contact.mismatch': 'שתי הכתובות אינן זהות.',
  'settings.site.contact.invalid': 'יש להזין כתובת מייל תקינה, למשל name@gmail.com.',
  'settings.site.contact.latinOnly': 'בכתובת מייל יש רק אותיות באנגלית, ספרות וכמה סימנים. כדאי לבדוק שהמקלדת באנגלית.',
  'settings.site.contact.notGmail':
    'אפשר להשתמש כאן רק בכתובת Gmail: במדיניות הפרטיות כתוב שתיבת הדואר של האתר היא תיבה של Gmail. ספק אחר מחייב קודם שינוי של מדיניות הפרטיות, בגרסה חדשה של האתר.',
  'settings.site.contact.sameAsNow': 'הפניות מהטופס הזה כבר מגיעות לכתובת הזו.',
  'settings.site.contact.noticeHint': 'אחרי כל שינוי נשלח על כך מייל לכתובת של החשבון שלך ולכתובת המקורית של האתר.',
  'settings.site.contact.sendCode': 'שליחת קוד לכתובת החדשה',
  'settings.site.contact.cancelled': 'לא בוצע שינוי.',
  'settings.site.contact.codeFailed': 'לא ניתן היה לשלוח את הקוד, ולכן שום דבר לא השתנה. {message}',
  // The change that waits for its code (on every device of the owner)
  'settings.site.contact.pendingTitle': 'אישור הכתובת החדשה',
  'settings.site.contact.codeSent': 'נשלח קוד לכתובת החדשה: {address}',
  'settings.site.contact.codeUntil': 'יש להקליד אותו כאן עד {time}. עד שמקלידים אותו, הפניות ממשיכות להגיע לכתובת שלמעלה.',
  'settings.site.contact.noMail':
    'המייל לא הגיע אחרי כמה דקות? כדאי לחפש גם בתיקיית הספאם. אם הכתובת שגויה, יש לבחור "ביטול השינוי" ולהתחיל מחדש.',
  'settings.site.contact.pendingNotYou': 'לא ביקשת את השינוי הזה? יש לבחור "ביטול השינוי" ולהחליף את הסיסמה (הגדרות > חשבון).',
  'settings.site.contact.resend': 'שליחת הקוד שוב',
  'settings.site.contact.resent': 'אותו קוד נשלח שוב. הוא עובד עד {time}.',
  'settings.site.contact.cancelChange': 'ביטול השינוי',
  'settings.site.contact.changeCancelled': 'השינוי בוטל. הפניות ממשיכות להגיע לכתובת שלמעלה.',
  // Results (each followed by the outcome of the e-mail about it: settings.server.email.*, or
  // settings.site.contact.noAddress when the account has no e-mail address and the copy went to the original address
  // of the website)
  'settings.site.contact.changed': 'בוצע: הפניות מהטופס הזה מגיעות עכשיו אל {address}.',
  'settings.site.contact.checkIt': 'כדי לראות שזה עובד, אפשר לשלוח לעצמך פנייה בטופס "צרו קשר" שבאתר.',
  'settings.site.contact.publishedTyped': 'זו הכתובת שכתובה באתר, ולכן לא היה צורך בקוד: הפניות מהטופס הזה מגיעות אליה שוב.',
  // Set the form back to the address written on the website (a confirmation dialog with the account password). The
  // two names differ from the buttons of the address written on the website (settings.site.shown.change and .back):
  // both parts are in one card, and a list of buttons reads them side by side.
  'settings.site.contact.back': 'החזרת הטופס לכתובת שכתובה באתר',
  'settings.site.contact.backTitle': 'להחזיר את הטופס לכתובת שכתובה באתר?',
  'settings.site.contact.backMessage': 'הפניות מהטופס הזה יגיעו שוב לכתובת שכתובה באתר: {published}',
  'settings.site.contact.backConfirm': 'חזרה',
  'settings.site.contact.backDone': 'בוצע: הפניות מהטופס הזה מגיעות שוב לכתובת שכתובה באתר: {published}',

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
  'settings.owner.intro': 'ההגדרות של שרת היומן ושל האתר שלו. רק אתה, הבעלים, רואה את הדף הזה.',
  'settings.owner.loadFailed': 'לא ניתן היה לקרוא את הפרטים של שרת היומן.',
  'settings.owner.notOwnerNow':
    'שרת היומן לא מחשיב כרגע את החשבון הזה כבעלים שלו, ולכן אין כאן מה להציג. את הבעלים מגדירים בשרת עצמו (DIARY_OWNER_ID).',
  'settings.ownerPointer.text':
    'הכרטיסים "דואר אלקטרוני לאיפוס סיסמה", "אתר", "דומיין" ו"שרת" נמצאים בדף "הגדרות בעלים", שרק אתה רואה. הוא מופיע מיד אחרי "הגדרות" בתפריט.',
  'settings.ownerPointer.open': 'פתיחת הגדרות בעלים',
  // The Website card: the address written on the website (src/pages/settings/SiteShown.tsx), the first part of the
  // card. "The address written on the website" is the phrase of the card's other part (settings.site.contact.*); "the
  // original address" is the one the release wrote into the pages. Keep {published}, {original} and {address} (e-mail
  // addresses, shown left to right) at the end, after a colon. {time} = a clock time on the device.
  // settings.site.contact.otherWaiting is shown in the part of the "Contact us" form. Reused in this part:
  // settings.site.contact.isOwn, .newAddress, .repeat, .mismatch, .invalid, .latinOnly, .duty, .sendCode,
  // .pendingTitle, .codeSent, .noMail, .resend, .resent, .cancelChange, .backConfirm, and settings.server.email.*.
  'settings.site.shown.title': 'הכתובת שכתובה באתר',
  'settings.site.shown.now': 'באתר כתובה הכתובת הזו: {published}',
  'settings.site.shown.isOriginal': 'זו הכתובת המקורית של האתר.',
  'settings.site.shown.where':
    'היא כתובה בדפי האתר, בדף שאומר שפנייה לא נשלחה, ובמדיניות הפרטיות, בתנאי השימוש, בדף התמיכה ובדף מחיקת החשבון, בכל 20 השפות.',
  'settings.site.shown.storesKeep':
    'דפי האפליקציה ב-Google Play וב-Microsoft Store ממשיכים להציג את הכתובת המקורית עד שתשנה אותה שם בעצמך: {original}',
  'settings.site.shown.keepReading':
    'כדאי להמשיך לקרוא גם את תיבת הדואר המקורית: מי שכתב אליה בעבר עשוי לכתוב אליה שוב, ועל כל שינוי של הכתובות האלה נשלח אליה מייל.',
  'settings.site.shown.unreadable':
    'לא ניתן היה לקרוא בשרת את הכתובת שבחרת לאתר, ולכן באתר כתובה הכתובת המקורית שלו. כדי להציג שוב את הכתובת שלך, יש לשנות אותה כאן.',
  'settings.site.shown.unavailable':
    'אי אפשר לשנות בשרת הזה את הכתובת שכתובה באתר: הדפים שלו לא מכילים את הכתובת המקורית (הפרטים בספר התפעול).',
  'settings.site.shown.sendingOff':
    'כתובת חדשה מחייבת קוד במייל, ושליחת מיילים לא הוגדרה (הכרטיס "דואר אלקטרוני לאיפוס סיסמה"). "חזרה לכתובת המקורית" עדיין עובדת.',
  'settings.site.shown.otherWaiting':
    'שינוי של הכתובת של הטופס "צרו קשר" ממתין לקוד. כדי לשנות את הכתובת שכתובה באתר, יש קודם לאשר את השינוי הזה או לבטל אותו.',
  // Shown in the part of the "Contact us" form while a change of the address written on the website waits for its code
  'settings.site.contact.otherWaiting':
    'שינוי של הכתובת שכתובה באתר ממתין לקוד. כדי לשנות את הכתובת של הטופס הזה, יש קודם לאשר את השינוי הזה או לבטל אותו.',
  // Shown in either part of the card in place of its "Change" button while the change form of the other part is open
  // (the card opens one form at a time); the button comes back when that form closes
  'settings.site.otherFormOpen': 'בכרטיס הזה כבר פתוח שינוי אחר. יש לסיים אותו או לבטל אותו קודם.',
  'settings.site.shown.change': 'שינוי הכתובת שכתובה באתר',
  'settings.site.shown.formTitle': 'כתובת חדשה לאתר',
  'settings.site.shown.hint':
    'רק כתובת Gmail, ולפני הסימן @ יש בה רק אותיות באנגלית, ספרות ונקודות. נשלח אליה קוד, והאתר מציג אותה רק אחרי שמקלידים את הקוד כאן.',
  'settings.site.shown.formFollows': 'גם הפניות מהטופס "צרו קשר" יגיעו לכתובת החדשה.',
  'settings.site.shown.formStays': 'הפניות מהטופס "צרו קשר" ממשיכות להגיע לכתובת שבחרת לטופס: {address}',
  'settings.site.shown.notGmailName':
    'בכתובת Gmail יש לפני הסימן @ רק אותיות באנגלית, ספרות ונקודות, בלי שתי נקודות ברצף ובלי נקודה בהתחלה או בסוף.',
  'settings.site.shown.sameAsNow': 'האתר כבר מציג את הכתובת הזו.',
  'settings.site.shown.codeUntil': 'יש להקליד אותו כאן עד {time}. עד שמקלידים אותו, האתר ממשיך להציג את הכתובת שלמעלה.',
  'settings.site.shown.changeCancelled': 'השינוי בוטל. האתר ממשיך להציג את הכתובת שלמעלה.',
  // Results (each followed by the outcome of the e-mail about it, as in the part of the form)
  'settings.site.shown.changed': 'בוצע: מעכשיו כתובה באתר הכתובת הזו: {address}',
  'settings.site.shown.changedForm': 'גם הפניות מהטופס "צרו קשר" מגיעות אליה.',
  'settings.site.shown.changedFormStays': 'הפניות מהטופס "צרו קשר" עדיין מגיעות לכתובת שבחרת לטופס: {address}',
  'settings.site.shown.checkIt': 'כדי לראות את זה, אפשר לפתוח שוב דף באתר, למשל את מדיניות הפרטיות: הכתובת החדשה כתובה שם.',
  'settings.site.shown.originalTyped': 'זו הכתובת המקורית של האתר, ולכן לא היה צורך בקוד: האתר מציג אותה שוב.',
  // Back to the original address (a confirmation dialog with the account password; its button is settings.site.contact.backConfirm)
  'settings.site.shown.back': 'חזרה לכתובת המקורית',
  'settings.site.shown.backTitle': 'לחזור לכתובת המקורית?',
  'settings.site.shown.backMessage': 'באתר תיכתב שוב הכתובת המקורית שלו: {original}',
  'settings.site.shown.backFormFollows': 'גם הפניות מהטופס "צרו קשר" יגיעו אליה שוב.',
  'settings.site.shown.backDone': 'בוצע: באתר כתובה שוב הכתובת המקורית שלו: {original}',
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
  'settings.domain.title': 'דומיין',
  'settings.domain.intro': 'כתובת משלך לאתר, למשל yourpersonaldiary.app. האפליקציות והמיילים ממשיכים להשתמש בכתובת של השרת: {host}',
  'settings.domain.olderServer': 'כדי לחבר דומיין צריך גרסה חדשה יותר של השרת.',
  'settings.domain.notOnFly': 'השרת הזה לא רץ ב-Fly.io, ולכן אי אפשר לחבר דומיין מהאפליקציה.',
  'settings.domain.key.missing': 'לשרת עדיין אין מפתח דומיין. יוצרים אותו עם השורה שלמטה, ואז הכרטיס הזה מציג את השלב הבא בעצמו.',
  'settings.domain.key.invalid': 'מפתח הדומיין שבשרת אינו מפתח תקין של Fly.io. יש ליצור אותו שוב עם השורה שלמטה.',
  'settings.domain.key.refused': 'Fly.io סירב למפתח הדומיין: ייתכן שהוא בוטל או שפג תוקפו. יש ליצור אותו שוב עם השורה שלמטה.',
  // The group label, the Copy button and the description of the set-up line (its own, not the disk part's)
  'settings.domain.key.setupCommand': 'שורת ההגדרה של מפתח הדומיין',
  'settings.domain.key.copySetup': 'העתקת השורה של מפתח הדומיין',
  'settings.domain.key.hint':
    'מריצים אותה פעם אחת ב-PowerShell במחשב שלך. אחר כך השרת מופעל מחדש לכדקה, והכרטיס הזה מציג בעצמו את השלב הבא.',
  // A paragraph after the set-up line
  'settings.domain.key.risk':
    'השורה יוצרת מפתח של Fly.io, מגבילה אותו, בודקת אותו ושומרת אותו בשרת. המפתח יכול לקרוא את האפליקציה ולהוסיף, לבדוק ולמחוק את תעודות האבטחה שלה; לפי הבדיקות ב-Fly.io, הוא לא יכול לשנות שום דבר אחר. מי שישיג אותו יוכל למחוק את התעודות של הדומיין שלך (אז הדומיין מפסיק לעבוד עד שמחברים אותו שוב) או להוסיף תעודות לשמות אחרים: עשר הראשונות בחשבון Fly.io שלך בחינם; כל אחת נוספת עולה 0.10 דולר לחודש, ותעודה לכל תת-השמות (wildcard) עולה 1 דולר לחודש, בלי הגבלה על המספר שלהן.',
  // Announced (politely) when the key became ready while the card was open
  'settings.domain.key.readyNow': 'מפתח הדומיין מוכן.',
  // The form that connects a domain
  'settings.domain.connectTitle': 'חיבור דומיין',
  'settings.domain.before':
    'קודם קונים את הדומיין ב-Cloudflare (Domain Registration), ובודקים שם שהחידוש האוטומטי מופעל. אחר כך מקלידים כאן את השם שלו.',
  'settings.domain.name': 'שם הדומיין',
  'settings.domain.nameHint': 'בלי https://\u200E ובלי www, למשל yourpersonaldiary.app',
  'settings.domain.www': 'גם עם www בהתחלה',
  'settings.domain.connect': 'חיבור הדומיין',
  'settings.domain.error.empty': 'יש להקליד את שם הדומיין.',
  'settings.domain.error.latinOnly': 'בשם דומיין יש רק אותיות באנגלית, ספרות, נקודות ומקפים. כדאי לבדוק שהמקלדת באנגלית.',
  'settings.domain.error.bad': 'זה לא שם דומיין תקין. כדאי להשוות אותו לשם שקנית.',
  'settings.domain.error.oneWord': 'בשם דומיין יש לפחות שני חלקים עם נקודה ביניהם, למשל yourpersonaldiary.app',
  'settings.domain.error.ip': 'יש להקליד את שם הדומיין, לא כתובת מספרית.',
  'settings.domain.error.ours': 'השם הזה כבר שייך לשרת או שאי אפשר לקנות אותו. יש להקליד את הדומיין שקנית.',
  'settings.domain.error.wildcard': 'אי אפשר לחבר כאן שם עם *. יש להקליד את הדומיין עצמו.',
  // Announced (politely) when the name typed was cleaned (a scheme, a path, a trailing dot or "www." removed)
  'settings.domain.note.cleaned': 'משתמשים רק בשם הדומיין: {name}',
  // Step 1: the records. connectedNow is only announced (politely): after Connect, once the focus is on the step-1
  // heading, or when the records arrive later.
  'settings.domain.connectedNow': 'Fly.io מכיר עכשיו את הדומיין שלך. השלב הבא: להוסיף ב-Cloudflare את הרשומות שלמטה.',
  'settings.domain.wwwFailed': 'Fly.io עדיין לא קיבל את השם עם www. כדי לנסות שוב, יש לבחור "בדיקה עכשיו" בעוד כמה דקות.',
  'settings.domain.step1Title': 'שלב 1: הוספת הרשומות האלה ב-Cloudflare',
  'settings.domain.step1Intro':
    'ב-Cloudflare פותחים את הדומיין, אחר כך DNS ואחר כך Records. לכל רשומה שלמטה בוחרים "Add record", ממלאים את כל השדות כמו שמופיע כאן - ב-Proxy status צריך להיות DNS only - ובוחרים Save. לכל ערך יש כפתור העתקה משלו.',
  // Shown in step 1 in place of the list while Fly.io has not given the records yet; after a Connect whose answer has
  // no records it is also announced (politely) in place of connectedNow
  'settings.domain.recordsPending': 'Fly.io עדיין לא מסר את הרשומות. הכרטיס שואל שוב בעצמו ומציג אותן כאן.',
  // The heading of each record group, and the names of its rows (the values of Proxy status and TTL are "DNS only" and
  // "Auto", in English)
  'settings.domain.record.label': 'רשומה {n} מתוך {count}',
  'settings.domain.record.type': 'סוג (Type)',
  'settings.domain.record.name': 'שם (Name)',
  'settings.domain.record.apex': 'הסימן @ פירושו הדומיין עצמו: מקלידים @ כמו שהוא.',
  'settings.domain.record.ipv4': 'כתובת IPv4 (IPv4 address)',
  'settings.domain.record.ipv6': 'כתובת IPv6 (IPv6 address)',
  'settings.domain.record.target': 'יעד (Target)',
  'settings.domain.record.copyName': 'העתקת השם של רשומה {n}',
  'settings.domain.record.copyValue': 'העתקת הערך של רשומה {n}',
  'settings.domain.record.proxy': 'מצב פרוקסי (Proxy status)',
  'settings.domain.record.ttl': 'TTL',
  'settings.domain.dnsOnly': 'כדאי לבדוק בכל רשומה ש-Proxy status הוא DNS only ולא Proxied.',
  // A button after the list: the records as the lines of a zone file, for Cloudflare's Import
  'settings.domain.copyZone': 'העתקת הרשומות כקובץ אזור (zone file)',
  // Step 2: the certificate and the state of each name
  'settings.domain.step2Title': 'שלב 2: המתנה לתעודת האבטחה',
  'settings.domain.step2Intro':
    'אחרי שמירת הרשומות בוחרים "בדיקה עכשיו". הוצאת התעודות לוקחת בדרך כלל כמה דקות; כל עוד הכרטיס הזה פתוח, הוא עוקב אחריהן בעצמו ומודיע על כל שינוי.',
  // Announced only (a name, then its new state)
  'settings.domain.status.announce': '{name}: {state}',
  'settings.domain.state.waitingDns': 'מחכה לרשומות. אחרי ששומרים אותן, בוחרים "בדיקה עכשיו".',
  'settings.domain.state.proxied':
    'השם עדיין לא מפנה לשרת. ב-Cloudflare יש להעביר את Proxy status של כל רשומה של השם הזה ל-DNS only, לא Proxied, ולהשוות את הערך שלה לערך שמופיע כאן.',
  'settings.domain.state.wrongAddress': 'השם מפנה לכתובת אחרת. כדאי להשוות כל רשומה של השם הזה לערכים שמופיעים כאן.',
  'settings.domain.state.missingAaaa': 'חסרה רשומת AAAA. Fly.io צריך אותה כדי לוודא שהדומיין שייך לך.',
  'settings.domain.state.issuing': 'הרשומות נכונות. Fly.io מוציא את תעודת האבטחה, בדרך כלל תוך כמה דקות.',
  'settings.domain.state.ready': 'מוכן: השם עובד עם HTTPS.',
  'settings.domain.state.rateLimited': "Let's Encrypt, שמנפיקה את התעודה, ביקשה לחכות עד {time}. אין צורך לעשות דבר: Fly.io ינסה שוב בעצמו.",
  'settings.domain.state.stalled':
    'זה לוקח יותר מהרגיל. כדאי לבדוק ב-Cloudflare את הרשומות, ושה-Proxy status שלהן הוא DNS only; אם מחר זה עדיין לא מוכן, הפרטים בספר התפעול.',
  'settings.domain.state.caa': "רשומת CAA ב-Cloudflare לא מרשה את Let's Encrypt. יש למחוק את הרשומה הזו, או להוסיף לה את letsencrypt.org.",
  // Fly.io's own English sentence follows (lang="en")
  'settings.domain.state.flyProblem': 'Fly.io מדווח על בעיה בשם הזה. המילים שלו, באנגלית, מופיעות מיד אחרי זה.',
  'settings.domain.state.notApex':
    'השם הזה הוא חלק מדומיין גדול יותר, ולכן הרשומות שלו היו צריכות שם אחר מ-@. הכרטיס הזה מחבר רק דומיין שלם: יש להסיר אותו ולהקליד את הדומיין שקנית.',
  'settings.domain.state.notAtFly': 'Fly.io לא מכיר את השם הזה. כדי להוסיף אותו שוב, יש לבחור "בדיקה עכשיו".',
  'settings.domain.checkedAt': 'נבדק לאחרונה ב-{time}.',
  'settings.domain.checkNow': 'בדיקה עכשיו',
  // Announced (politely)
  'settings.domain.checkWait': 'אפשר לשאול שוב את Fly.io על הדומיין הזה ב-{time}.',
  'settings.domain.noChange': 'נבדק: שום דבר לא השתנה.',
  // Ready ({time} of reached: a hint only, with its date when it is not today)
  'settings.domain.works': 'הדומיין שלך עובד: {address}',
  'settings.domain.copyAddress': 'העתקת הכתובת',
  'settings.domain.reached': 'ביקור דרך הדומיין שלך הגיע לשרת ב-{time}.',
  'settings.domain.rootNote': 'הכתובת פותחת את האתר. האפליקציות והמיילים ממשיכים להשתמש בכתובת של השרת.',
  // Removal (a confirmation dialog with the account password)
  'settings.domain.remove': 'הסרת הדומיין',
  'settings.domain.removeTitle': 'להסיר את הדומיין?',
  'settings.domain.removeMessage': 'השרת יפסיק לענות בדומיין הזה, והתעודות שלו ב-Fly.io יימחקו: {domain}',
  'settings.domain.removeNote': 'הדומיין נשאר שלך ב-Cloudflare. חיבור של אותו שם יותר מחמש פעמים בשבוע אחד עלול לעכב את התעודה שלו בכמה ימים.',
  'settings.domain.removeConfirm': 'הסרה',
  'settings.domain.removed':
    'בוצע: הדומיין הוסר. עכשיו כדאי למחוק את הרשומות שלו ב-Cloudflare (DNS > Records), כדי שהשם לא יוביל בעתיד לכתובת שכבר לא שייכת לשרת.',
  'settings.domain.removedFlyKept':
    'בוצע: השרת כבר לא עונה בדומיין. לא ניתן היה להגיע ל-Fly.io כדי למחוק את התעודות שלו; הן לא עולות כסף, ואפשר למחוק אותן מאוחר יותר בלוח הבקרה של Fly.io. עכשיו כדאי למחוק את הרשומות של הדומיין ב-Cloudflare (DNS > Records), כדי שהשם לא יוביל בעתיד לכתובת שכבר לא שייכת לשרת.',
  // Trouble (notAnswering is announced politely while the server restarts: the card keeps its last view)
  'settings.domain.notAnswering': 'השרת לא עונה כרגע; הכרטיס ממשיך לשאול.',
  'settings.domain.flyUnavailable': 'Fly.io לא ענה, ולכן ייתכן שהמצב שלמטה ישן. הכרטיס ממשיך לשאול.',
  'settings.domain.flyChanged':
    'Fly.io ענה בצורה שהשרת הזה לא מכיר, ולכן הכרטיס לא יכול עכשיו להוסיף או למחוק תעודות. דומיין שעובד ממשיך לעבוד (הפרטים בספר התפעול).',
};
export default messages;
