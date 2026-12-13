/** bg - settings messages. Keys are prefixed 'settings.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Language card (src/pages/settings/LanguageSection.tsx, src/context/LanguageContext.tsx)
  'settings.language.title': 'Език',
  'settings.language.label': 'Език на интерфейса',
  'settings.language.hint':
    'Целият дневник веднага превключва на избрания език. Преди вход изборът се пази на това устройство, а след вход се запазва в профила ви.',
  'settings.language.changed': 'Езикът е сменен: {language}',
  'settings.language.saveFailed': 'Езикът е сменен на това устройство, но запазването му в профила не успя.',

  // Page titles (src/pages/SettingsPage.tsx, BackupPage.tsx)
  'settings.title': 'Настройки',
  'settings.backup.pageTitle': 'Резервно копие, възстановяване и експорт',
  'settings.actionCancelled': 'Операцията е отменена.',

  // Account card (src/pages/settings/AccountSection.tsx, ProfileEditor.tsx, ChangePasswordDialog.tsx)
  'settings.account.title': 'Профил',
  'settings.account.anonymousText':
    'Настройките на профила, сигурността, напомнянията и данните са достъпни след вход. Настройките на изгледа се пазят на това устройство и без профил.',
  'settings.account.setEmail': 'Задай',
  'settings.account.setEmailTitle': 'Задаване на имейл адрес',
  'settings.account.emailSaved': 'Имейл адресът е запазен.',
  'settings.account.editDetails': 'Редактирай данните',
  'settings.account.editDetailsHint': 'Името се използва и в поздрава в горната част на дневника.',
  'settings.account.emailPassword': 'Паролата на профила ви',
  'settings.account.emailPasswordHint': 'Нужна е, за да смените имейл адреса, защото на него се изпращат имейлите за нулиране на паролата.',
  'settings.account.profileSaved': 'Данните ви са запазени.',
  'settings.account.noChanges': 'Нищо не е променено.',
  'settings.account.changePassword': 'Смяна на паролата',
  'settings.account.logout': 'Изход',
  'settings.account.logoutQuestion':
    'Да излезете ли от дневника? За да се върнете, ще трябва да въведете потребителското си име и паролата.',
  'settings.account.oldPassword': 'Стара парола',
  'settings.account.newPassword': 'Нова парола',
  'settings.account.confirmNewPassword': 'Потвърдете новата парола',
  'settings.account.newPasswordHint': 'Поне {min} знака, с букви и цифри',
  'settings.account.passwordChanged': 'Паролата е сменена успешно',
  'settings.account.wrongOldPassword': 'Старата парола е грешна. Моля, опитайте отново.',
  'settings.account.passwordChangeHint': 'Смяната на паролата шифрова дневника наново и излиза от профила на всички други устройства.',
  // Account ID row (hosted server only): the server owner copies it to turn the owner cards on.
  'settings.account.accountId': 'Идентификатор на профила',
  'settings.account.copyAccountId': 'Копирай идентификатора на профила',
  'settings.account.accountIdCopied': 'Идентификаторът на профила е копиран',
  'settings.account.accountIdCopyFailed': 'Копирането не успя. Маркирайте идентификатора на профила и го копирайте ръчно.',
  'settings.account.accountIdHint': 'Той е нужен само на собственика на сървъра, за да включи разделите на собственика.',

  // Connected devices (src/pages/settings/SessionsList.tsx)
  'settings.devices.title': 'Свързани устройства',
  'settings.devices.hint':
    'Всички устройства, от които в момента е влязъл този профил. Прекъсването на устройство прекратява сесията му веднага.',
  'settings.devices.current': 'Текущо устройство',
  'settings.devices.remembered': 'Запомни ме',
  'settings.devices.unknown': 'Устройство без име',
  'settings.devices.connectedAt': 'Вход',
  'settings.devices.lastSeen': 'Последна активност',
  'settings.devices.revoke': 'Прекъсни',
  'settings.devices.revokeName': 'Прекъсни {device}',
  'settings.devices.none': 'Няма свързани устройства.',
  'settings.devices.revoked': 'Устройството „{device}“ е прекъснато.',

  // Display card (src/pages/settings/DisplaySection.tsx)
  'settings.display.title': 'Изглед',
  'settings.display.theme': 'Тема',
  'settings.display.themeOption.system': 'Като системата',
  'settings.display.themeOption.light': 'Светла',
  'settings.display.themeOption.dark': 'Тъмна',
  'settings.display.themeOption.highContrast': 'Висок контраст',
  'settings.display.themeChanged': 'Темата е сменена: {label}',
  'settings.display.fontScale': 'Размер на текста',
  'settings.display.fontScaleOption.small': 'Малък ({percent}%)',
  'settings.display.fontScaleOption.normal': 'Нормален ({percent}%)',
  'settings.display.fontScaleOption.large': 'Голям ({percent}%)',
  'settings.display.fontScaleOption.veryLarge': 'Много голям ({percent}%)',
  'settings.display.fontScaleOption.huge': 'Огромен ({percent}%)',
  'settings.display.fontScaleOption.custom': 'Потребителски ({percent}%)',
  'settings.display.fontScaleChanged': 'Размерът на текста е сменен: {label}',
  'settings.display.reduceMotion': 'Намаляване на движението',
  'settings.display.reduceMotionHint': 'Изключва анимациите и преходите в интерфейса.',
  'settings.display.reduceMotionOn': 'Намаляването на движението е включено.',
  'settings.display.reduceMotionOff': 'Намаляването на движението е изключено.',
  'settings.display.firstDayOfWeek': 'Първи ден от седмицата',
  'settings.display.sunday': 'Неделя',
  'settings.display.monday': 'Понеделник',
  'settings.display.firstDayChanged': 'Седмицата ще започва от: {label}.',
  'settings.display.anonymousHint': 'Настройките се пазят в този браузър. След вход те се запазват в профила ви.',

  // Security card (src/pages/settings/SecuritySection.tsx)
  'settings.security.title': 'Сигурност',
  'settings.security.autoLock': 'Автоматично заключване при неактивност',
  'settings.security.autoLockHint':
    'След избраното време дневникът показва заключен екран и иска паролата. Оставате влезли в профила.',
  'settings.security.autoLockOff': 'Изключено',
  'settings.security.autoLockChanged': 'Автоматично заключване: {label}',
  'settings.security.lockNow': 'Заключи сега',
  'settings.security.lockNowHint': 'Можете да заключите по всяко време и с Ctrl+L.',

  // Reminders card (src/pages/settings/RemindersSection.tsx)
  'settings.reminders.title': 'Напомняния',
  'settings.reminders.enabled': 'Показвай напомняния',
  'settings.reminders.hint':
    'Напомнянията са само локални известия - на компютъра или в браузъра, където е отворен дневникът. Нищо не се изпраща навън.',
  'settings.reminders.hintPhone':
    'На този телефон напомнянето пристига като известие, дори при затворено приложение. Напомнянията се създават на самия телефон; нищо не се изпраща навън.',
  'settings.reminders.explanation':
    'Часът на напомнянето за навик се задава на страницата с навици, а напомнянето за събитие - в самото събитие в календара. Докато тази опция е изключена, не се показват напомняния.',
  'settings.reminders.on': 'Напомнянията са включени.',
  'settings.reminders.off': 'Напомнянията са изключени.',
  'settings.reminders.habitsLink': 'Към страницата с навици',

  // Privacy card (src/pages/settings/PrivacySection.tsx)
  // Link to the privacy policy page of the diary server (src/components/legal/PrivacyPolicyLink.tsx)
  'settings.privacy.policyLink': 'Политика за поверителност',
  'settings.privacy.termsLink': 'Условия за ползване',
  'settings.privacy.title': 'Поверителност',
  'settings.privacy.offlineLabel': 'Режим на поверителност без мрежа',
  'settings.privacy.offlineHint':
    'Когато е включен, самото приложение не може да отваря мрежови връзки освен към собствения си локален сървър. Изключете го само ако използвате отдалечен достъп.',
  'settings.privacy.offlineOn': 'Режимът на поверителност без мрежа е включен.',
  'settings.privacy.offlineOff': 'Режимът на поверителност без мрежа е изключен.',
  // Data card (src/pages/settings/DataSection.tsx)
  'settings.data.title': 'Данни',
  'settings.data.reassurance':
    'Данните от дневника ви се съхраняват в личния ви профил и са защитени с шифроване от край до край.',
  'settings.data.seedDemo': 'Зареди примерни данни',
  'settings.data.seedDemoTitle': 'Зареждане на примерни данни',
  'settings.data.seedDemoMessage':
    'В момента дневникът е празен. Ще бъдат създадени измислени записи и навици за около {days} дни, за да се запознаете с наблюденията, статистиката и търсенето. Можете да ги редактирате и изтривате като всички останали записи.',
  'settings.data.seedDemoConfirm': 'Зареди',
  'settings.data.seedDemoDone':
    'Заредени са {entries, plural, one {# запис} other {# записа}}, {habits, plural, one {# навик} other {# навика}} и {logs, plural, one {# отбелязване на навик} other {# отбелязвания на навици}}.',

  // Delete account card - the last card of the page (src/pages/settings/DeleteAccountSection.tsx)
  'settings.deleteAccount.title': 'Изтриване на профила',
  'settings.deleteAccount.warning':
    'Изтриването на профила го премахва окончателно заедно с дневника, навиците, събитията в календара и настройките му и прекратява сесиите му на всички устройства. Той не може да бъде възстановен. Файловете с резервни копия, които сте запазили на друго място, не се засягат.',
  'settings.deleteAccount.button': 'Изтрий профила',
  'settings.deleteAccount.dialogTitle': 'Да се изтрие ли профилът „{username}“?',
  'settings.deleteAccount.passwordHint': 'За потвърждение въведете паролата на профила.',
  'settings.deleteAccount.understand': 'Разбирам, че това действие не може да бъде отменено',
  'settings.deleteAccount.confirm': 'Изтрий профила окончателно',
  'settings.deleteAccount.done': 'Всички данни и профилът бяха изтрити.',
  'settings.deleteAccount.wrongPassword': 'Паролата е грешна. Моля, опитайте отново.',
  'settings.deleteAccount.ownerRemote':
    'Вашият профил е собственик на отдалечения достъп на този компютър. При изтриването му отдалеченият достъп се изключва, а настройките му (адрес и токен за DuckDNS, сертификат) се изтриват; собственик става най-старият от останалите профили и може да го настрои отново.',
  'settings.deleteAccount.ownerMail':
    'Вашият профил е собственик на имейла за нулиране на паролата на този компютър. При изтриването му изпращането на имейли се изключва, а настройките (акаунт за изпращане и парола за приложение) се изтриват; собственик става най-старият от останалите профили и може да го настрои отново.',
  'settings.deleteAccount.ownerBoth':
    'Вашият профил е собственик на отдалечения достъп и на имейла за нулиране на паролата на този компютър. При изтриването му и двете се изключват, а настройките им (адрес и токен за DuckDNS, сертификат, акаунт за изпращане и парола за приложение) се изтриват; техен собственик става най-старият от останалите профили и може да ги настрои отново.',
  // The owner line on the Your Personal Diary server (hosted mode): its owner is DIARY_OWNER_ID only, and deleting
  // the owner erases the mail settings and the addresses chosen for the website (the address written on it and the
  // address of its "Contact us" form), and promotes nobody (server/src/hosted/owner.ts, server/src/hosted/site-contact.ts,
  // docs/API.md "בעלות"). It names the page exactly as its title: "Owner settings" (shell.route.ownerSettings). A
  // connected domain is not bound to the owner account, so it keeps working (docs/server-tasks/OWNER-PAGE.md, decision
  // I.17); if the Domain card waits for a later version, the sentence "A connected domain keeps working." is left out.
  'settings.deleteAccount.ownerHosted':
    'Вашият профил е собственик на сървъра на дневника. При изтриването му спират имейлите за нулиране на паролата за всички профили и съобщенията от формата „Свържете се с нас“ на сайта, а настройките на имейла (акаунт за изпращане и парола за приложение) и адресите, които сте избрали за сайта, се изтриват и сайтът отново показва оригиналния си адрес. Свързаният домейн продължава да работи. Никой друг профил не става собственик, затова никой няма да може да отвори страницата „Настройки на собственика“ или да подготви архив на сървъра. Ако се регистрирате отново, новият профил ще получи нов идентификатор на профила, който трябва отново да бъде зададен като DIARY_OWNER_ID на сървъра.',

  // Diagnostics card (src/pages/settings/DiagnosticsSection.tsx, desktop only)
  'settings.diagnostics.title': 'Диагностика',
  'settings.diagnostics.hint':
    'Техническа информация за локалния сървър, който работи във фонов режим. Полезна е, ако нещо не работи.',
  'settings.diagnostics.uiVersion': 'Версия на интерфейса',
  'settings.diagnostics.serverVersion': 'Версия на сървъра',
  'settings.diagnostics.port': 'Порт',
  'settings.diagnostics.lanStatus': 'Мрежов достъп',
  'settings.diagnostics.lanOn': 'Включен',
  'settings.diagnostics.lanOff': 'Изключен',
  'settings.diagnostics.startedAt': 'Стартиран',
  'settings.diagnostics.showServerLog': 'Покажи журнала на сървъра',
  'settings.diagnostics.hideServerLog': 'Скрий журнала на сървъра',
  'settings.diagnostics.serverLog': 'Журнал на сървъра',
  'settings.diagnostics.serverLogEmpty': 'Журналът на сървъра е празен.',
  'settings.diagnostics.serverLogLoaded':
    'Журналът на сървъра е зареден: {count, plural, one {# ред} other {# реда}}.',
  'settings.diagnostics.serverLogFailed': 'Журналът на сървъра не можа да бъде прочетен.',
  'settings.diagnostics.restartServer': 'Рестартирай сървъра',
  'settings.diagnostics.restartTitle': 'Рестартиране на сървъра',
  'settings.diagnostics.restartMessage':
    'Локалният сървър ще бъде затворен и стартиран отново, а интерфейсът ще се презареди, за да се свърже с него. Ако „Запомни ме“ не е било отметнато, може да се наложи да влезете отново.',
  'settings.diagnostics.restartConfirm': 'Рестартирай',
  'settings.diagnostics.restarting': 'Сървърът се рестартира. Интерфейсът ще се презареди след малко.',
  'settings.diagnostics.restartFailed': 'Рестартирането на сървъра не успя.',

  // Data card: phone (LAN) access, desktop only (src/pages/settings/LanAccessSection.tsx)
  'settings.lan.title': 'Достъп от телефона в домашната мрежа',
  'settings.lan.label': 'Достъп от телефона в домашната мрежа',
  'settings.lan.hint':
    'Локалният сървър ще слуша и в домашната Wi-Fi мрежа, така че същият дневник да може да се отвори от телефона. Данните никога не напускат дома.',
  'settings.lan.onlyFromComputer':
    'Достъпът от телефона може да се включва или изключва само от компютъра, на който е инсталиран дневникът.',
  'settings.lan.enabled': 'Достъпът от телефона е включен.',
  'settings.lan.disabled': 'Достъпът от телефона е изключен.',
  'settings.lan.ownerOnly': 'Само профилът, който притежава този компютър (първият създаден на него), може да включва или изключва достъпа от телефон.',
  'settings.lan.statusOn': 'Достъпът от телефон е включен.',
  'settings.lan.statusOff': 'Достъпът от телефон е изключен.',
  'settings.lan.confirmTitle': 'Включване на достъпа от телефон',
  'settings.lan.confirmMessage': 'Телефоните и компютрите в домашната мрежа ще могат да отворят страницата за вход в дневника. За потвърждение въведете паролата на профила си.',
  'settings.lan.urlsTitle': 'Адреси за отваряне на телефона',
  'settings.lan.noUrls': 'Не е намерен мрежов адрес. Уверете се, че компютърът е свързан към Wi-Fi, и опитайте отново.',
  'settings.lan.copy': 'Копирай',
  'settings.lan.copyName': 'Копирай {url}',
  'settings.lan.copied': 'Адресът {url} е копиран.',
  'settings.lan.copyFailed': 'Копирането не успя. Можете да маркирате адреса и да го копирате ръчно.',
  'settings.lan.instructionsTitle': 'Как да се свържете от телефона',
  'settings.lan.instructions.sameNetwork': 'Уверете се, че телефонът е свързан към същата Wi-Fi мрежа като компютъра.',
  'settings.lan.instructions.openUrl':
    'Отворете един от адресите по-горе в браузъра на телефона и влезте със същото потребителско име и парола.',
  'settings.lan.instructions.firewall':
    'Първия път защитната стена на Windows може да поиска разрешение - разрешете достъп само в частни мрежи.',
  'settings.lan.instructions.sameServer':
    'Телефонът вижда точно същото като компютъра, защото и двата работят със същия локален сървър.',

  // Backup page: backup card (src/pages/settings/BackupCreateSection.tsx)
  'settings.backup.title': 'Резервно копие',
  'settings.backup.explanation':
    'Файлът с резервно копие е шифровано копие на целия дневник (записи, навици, събития в календара и настройки) във формат .mpd. Пазете го на сигурно място - например на външен диск. Без паролата не може да бъде отворен.',
  'settings.backup.ownPassword': 'Отделна парола за резервното копие',
  'settings.backup.ownPasswordHint':
    'По подразбиране резервното копие се шифрова с паролата на профила. Можете да изберете друга парола само за този файл.',
  'settings.backup.password': 'Парола за резервното копие',
  'settings.backup.passwordConfirm': 'Потвърдете паролата за резервното копие',
  'settings.backup.create': 'Създай файл с резервно копие',
  'settings.backup.fileFilter': 'Шифрован файл с резервно копие',
  'settings.backup.created': 'Резервното копие е създадено: {fileName} ({size}).',

  // Backup page: restore card (src/pages/settings/RestoreSection.tsx)
  'settings.restore.title': 'Възстановяване от резервно копие',
  'settings.restore.explanation':
    'Възстановяването заменя текущия дневник със съдържанието на файла с резервно копие. Паролата на профила не се променя.',
  'settings.restore.pickFile': 'Изберете файл с резервно копие',
  'settings.restore.fileField': 'Файл с резервно копие',
  'settings.restore.fileHint': 'Файл .mpd, създаден на тази страница.',
  'settings.restore.chosenFile': 'Файл',
  'settings.restore.fileSize': 'Размер',
  'settings.restore.fileStatus': 'Състояние',
  'settings.restore.inspecting': 'Проверка на файла…',
  'settings.restore.action': 'Възстанови от резервното копие',
  'settings.restore.confirmTitle': 'Да възстановим ли от резервното копие?',
  'settings.restore.warning':
    'Текущият дневник - всички записи, навици, събития в календара и настройки - ще бъде заменен със съдържанието на файла с резервно копие. Това не може да бъде отменено. Препоръчваме първо да създадете резервно копие на текущия дневник.',
  'settings.restore.confirm': 'Възстанови',
  'settings.restore.done':
    'Възстановяването завърши: {entries, plural, one {# запис} other {# записа}} и {habits, plural, one {# навик} other {# навика}}.',
  'settings.restore.needFile': 'Изберете файл с резервно копие',
  'settings.restore.invalidFile': 'Избраният файл не е валиден файл с резервно копие',

  // Backup page: export card (src/pages/settings/ExportSection.tsx)
  'settings.export.title': 'Експорт',
  'settings.export.explanation':
    'Експортът създава четим (нешифрован) файл със записите - например за четене, печат или използване в друга програма. Съхранявайте го съответно. Във форматите TXT, JSON и PDF файлът съдържа и събитията в календара.',
  'settings.export.format': 'Формат',
  'settings.export.formatOption.txt': 'TXT - текст',
  'settings.export.formatOption.csv': 'CSV - таблица',
  'settings.export.formatOption.json': 'JSON - всички данни',
  'settings.export.formatOption.pdf': 'PDF - документ',
  'settings.export.formatHint.txt': 'Обикновен текстов файл, който се отваря на всеки компютър и телефон',
  'settings.export.formatHint.csv': 'За отваряне в Excel или друга електронна таблица',
  'settings.export.formatHint.json': 'Всички полета, подходящ за пренасяне в друга програма',
  'settings.export.formatHint.pdf': 'Форматиран документ за четене и печат',
  'settings.export.filter.txt': 'Текстов файл',
  'settings.export.filter.csv': 'CSV файл',
  'settings.export.filter.json': 'JSON файл',
  'settings.export.filter.pdf': 'PDF документ',
  'settings.export.from': 'От дата',
  'settings.export.to': 'До дата',
  'settings.export.rangeHint': 'Оставете празно, за да експортирате целия дневник.',
  'settings.export.rangeError': 'Крайната дата трябва да съвпада с началната или да е след нея',
  'settings.export.includeHabits': 'Включи навиците и отбелязванията',
  'settings.export.includeHabitsCsv': 'CSV файлът съдържа само записите. Навиците се включват във форматите TXT, JSON и PDF.',
  'settings.export.action': 'Експортирай',
  'settings.export.done': 'Експортът завърши: {count, plural, one {# запис} other {# записа}}.',
  'settings.export.doneWithFile': 'Експортът завърши: {count, plural, one {# запис} other {# записа}}. {fileName}',
  'settings.export.downloaded': 'Експортът завърши. Файлът {fileName} е изтеглен.',

  // Remote access card (src/pages/settings/RemoteAccessSection.tsx; the Privacy card's confirmation in PrivacySection.tsx)
  'settings.remote.title': 'Отдалечен достъп',
  'settings.remote.intro':
    'Отваряйте дневника си отвсякъде - от телефона или от друг компютър - на собствения си адрес в DuckDNS. Дневникът остава на този компютър и нищо не се качва в облак: този компютър отговаря по шифрована HTTPS връзка.',
  'settings.remote.switchLabel': 'Разреши достъп от интернет',
  'settings.remote.switchHint':
    "Изключено по подразбиране. Докато е включено, този компютър се свързва с DuckDNS (за да сочи адресът ви тук) и с Let's Encrypt (за сертификата за сигурност), затова режимът на поверителност без мрежа се изключва.",
  'settings.remote.enabled':
    'Отдалеченият достъп е включен. Настройването може да отнеме около две минути; състоянието по-долу се обновява само.',
  'settings.remote.disabled': 'Отдалеченият достъп е изключен. Дневникът вече не може да се отваря от интернет.',
  'settings.remote.offlineTurnedOff':
    "Режимът на поверителност без мрежа е изключен, защото отдалеченият достъп се свързва с DuckDNS и Let's Encrypt.",
  'settings.remote.detailsTitle': 'Данни за връзката',
  'settings.remote.hostname': 'Адрес в DuckDNS',
  'settings.remote.hostnameHint': 'Името, което сте създали в duckdns.org, например yourpersonaldiary.duckdns.org.',
  'settings.remote.hostnameInvalid':
    'Въведете име в DuckDNS, например yourpersonaldiary.duckdns.org (латински букви, цифри и тирета).',
  'settings.remote.token': 'Токен за DuckDNS',
  'settings.remote.tokenHint':
    'Показва се в горната част на страницата ви в duckdns.org след вход. Съхранява се шифрован на този компютър и повече не се показва.',
  'settings.remote.tokenSaved':
    'Има запазен токен. Оставете полето празно, за да го запазите, или въведете нов токен, за да го замените.',
  'settings.remote.tokenMissing': 'Въведете токена си за DuckDNS.',
  'settings.remote.tokenInvalid':
    'Токенът за DuckDNS изглежда така: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx (цифри и латинските букви от a до f).',
  'settings.remote.showToken': 'Покажи токена',
  'settings.remote.publicPort': 'Порт на рутера',
  'settings.remote.publicPortHint':
    'Портът, през който интернет достига до този компютър. 443 е стандартният HTTPS порт; сменяйте го само ако доставчикът ви го блокира.',
  'settings.remote.portInvalid': 'Въведете цяло число от 1 до 65535.',
  'settings.remote.upnp': 'Отвори порта на рутера автоматично (UPnP)',
  'settings.remote.upnpHint':
    'Работи с повечето домашни рутери. Ако не стане, инструкциите по-долу обясняват как да отворите порта ръчно.',
  'settings.remote.save': 'Запази данните',
  'settings.remote.saved': 'Данните за отдалечения достъп са запазени.',
  'settings.remote.test': 'Провери връзката',
  'settings.remote.testTitle': 'Резултати от проверката на връзката',
  'settings.remote.testDone': 'Проверката на връзката завърши: успешни проверки - {passed} от {total}.',
  'settings.remote.statusTitle': 'Състояние',
  'settings.remote.busy':
    'Отдалеченият достъп се настройва. Това може да отнеме около две минути; списъкът се обновява сам.',
  'settings.remote.ready': 'Отдалеченият достъп е готов. Адресът на дневника ви: {url}',
  'settings.remote.failed': 'Отдалеченият достъп не можа да бъде настроен: {message}',
  'settings.remote.lastError': 'Последен проблем: {message}',
  'settings.remote.nextRetry': 'Следващ автоматичен опит: {time}.',
  'settings.remote.stepAt': 'Обновено: {time}',
  'settings.remote.state.idle': 'Не е започнато',
  'settings.remote.state.running': 'В процес',
  'settings.remote.state.ok': 'Готово',
  'settings.remote.state.error': 'Неуспешно',
  'settings.remote.state.warning': 'Предупреждение',
  'settings.remote.state.skipped': 'Пропуснато',
  'settings.remote.step.duckdns': 'Адрес в DuckDNS',
  'settings.remote.step.certificate': "Сертификат за сигурност (Let's Encrypt)",
  'settings.remote.step.listener': 'Защитена връзка (HTTPS)',
  'settings.remote.step.upnp': 'Порт на рутера',
  'settings.remote.check.duckdns': 'Обновяване в DuckDNS',
  'settings.remote.check.upnp': 'Рутер (UPnP)',
  'settings.remote.check.dns': 'Намиране на адреса (DNS)',
  'settings.remote.check.https': 'HTTPS връзка',
  'settings.remote.publicIp': 'Публичен IP адрес',
  'settings.remote.unknown': 'Неизвестно',
  'settings.remote.certificate': 'Сертификат',
  'settings.remote.certificateValid':
    'Валиден до {date} ({days, plural, one {остава # ден} other {остават # дни}}), издаден от {issuer}. Подновява се автоматично.',
  'settings.remote.certificateStaging':
    "Това е тестов сертификат (Let's Encrypt staging); браузърите ще предупреждават за него.",
  'settings.remote.noCertificate': 'Все още няма сертификат.',
  'settings.remote.renew': 'Поднови сертификата',
  'settings.remote.renewStarted': 'Подновяването на сертификата започна. Може да отнеме около две минути.',
  'settings.remote.urlTitle': 'Адресът на дневника ви',
  'settings.remote.urlHint':
    'Отворете този адрес на телефона или на който и да е компютър и влезте с потребителското си име и паролата.',
  'settings.remote.noUrl': 'Адресът ще се появи тук, щом защитената връзка е готова.',
  'settings.remote.qrLabel': 'QR код на адреса {url}',
  'settings.remote.qrHint': 'Сканирайте кода с камерата на телефона, за да отворите адреса.',
  'settings.remote.instructionsTitle': 'Как работи и какво ви трябва',
  'settings.remote.instructions.account':
    'Създайте безплатен профил в duckdns.org, добавете име (например yourpersonaldiary) и копирайте токена, показан на страницата.',
  'settings.remote.instructions.enter':
    'Въведете името и токена по-горе, отметнете „Разреши достъп от интернет“, въведете паролата на профила си и изберете „Запази данните“.',
  'settings.remote.instructions.firstCertificate':
    'Първият сертификат може да отнеме около две минути. Списъкът със състоянието се обновява сам.',
  'settings.remote.instructions.keepOn':
    'Дръжте компютъра включен и приложението на дневника отворено: дневникът е достъпен само докато и двете работят.',
  'settings.remote.instructions.manualForward':
    'Ако портът на рутера не може да се отвори автоматично, отворете настройките на рутера и пренасочете външния порт {publicPort} (TCP) към адреса на този компютър {ip}, порт {port}.',
  'settings.remote.instructions.manualForwardNoIp':
    'Ако портът на рутера не може да се отвори автоматично, отворете настройките на рутера и пренасочете външния порт {publicPort} (TCP) към този компютър (адреса му в домашната мрежа), порт {port}.',
  'settings.remote.instructions.signIn':
    'На телефона отворете адреса и влезте с потребителското си име и паролата - всичко, което сте написали, е там.',
  'settings.remote.instructions.firewall':
    'Ако защитната стена на Windows попита дали да разреши diary-server.exe (част от Your Personal Diary), разрешете (може да е нужно одобрение от администратор). В противен случай връзките от интернет се блокират.',
  'settings.remote.instructions.atHome':
    'У дома, в същата мрежа, интернет адресът може да не се отваря (много рутери не поддържат това). Там използвайте „Достъп от телефона в домашната мрежа“.',
  'settings.remote.privacyNote':
    "Поверителност: записите ви остават на този компютър и се пренасят, шифровани, само до устройствата, от които влизате. DuckDNS научава публичния IP адрес на този компютър, а Let's Encrypt - името на адреса ви. Всеки, който знае адреса, може да стигне до страницата за вход, затова използвайте силна парола; при многократно грешни пароли входът от други устройства се блокира за 15 минути (от този компютър винаги може да се влезе). През интернет не могат да се създават нови профили.",
  'settings.remote.offlineConflictTitle': 'Да включим ли режима на поверителност без мрежа?',
  'settings.remote.offlineConflictMessage':
    "Режимът на поверителност без мрежа не позволява връзките, от които се нуждае отдалеченият достъп (DuckDNS и Let's Encrypt). Включването му изключва и отдалечения достъп и дневникът вече няма да може да се отваря от интернет.",
  'settings.remote.offlineConflictConfirm': 'Изключи отдалечения достъп',
  'settings.remote.disabledByOffline': 'Отдалеченият достъп е изключен.',
  'settings.remote.offlineConflictPassword': 'Въведете паролата на профила си, за да изключите отдалечения достъп.',
  // Ownership and the locked card (only the account that set remote access up can view or change it).
  'settings.remote.ownerNote':
    'Само вашият профил може да вижда и променя тези настройки. Другите профили на този компютър не виждат този раздел.',
  'settings.remote.setupOwnerNote':
    'Профилът, който запази тези настройки, става единственият профил на този компютър, който може да ги вижда и променя.',
  'settings.remote.currentTitle': 'Текущи настройки',
  'settings.remote.summary.state': 'Отдалечен достъп',
  'settings.remote.summary.on': 'Включен',
  'settings.remote.summary.off': 'Изключен',
  'settings.remote.summary.tokenSaved': 'Запазен (шифрован, никога не се показва)',
  'settings.remote.summary.upnp': 'Отваряне на порта на рутера',
  'settings.remote.summary.upnpAuto': 'Автоматично (UPnP)',
  'settings.remote.summary.upnpManual': 'Ръчно, в настройките на рутера',
  'settings.remote.lockedHint':
    'Настройките са заключени. За да ги промените, изберете „Промени настройките“ и въведете паролата на профила си.',
  'settings.remote.change': 'Промени настройките',
  'settings.remote.unlockTitle': 'Промяна на настройките за отдалечен достъп',
  'settings.remote.unlockMessage':
    'За да защитим дневника ви, въведете паролата на профила си, преди да променяте откъде и как може да се достига от интернет.',
  'settings.remote.unlocked': 'Настройките са отключени за редакция. Променете данните и изберете „Запази данните“.',
  'settings.remote.editCancelled': 'Не са направени промени. Настройките отново са заключени.',
  'settings.remote.savedLocked': 'Данните за отдалечения достъп са запазени и отново заключени.',
  'settings.remote.password': 'Паролата на профила ви',
  'settings.remote.passwordHint':
    'Нужна е за запазване. Оттук нататък само този профил може да вижда и променя отдалечения достъп.',
  'settings.remote.passwordMissing': 'Въведете паролата на профила си.',
  'settings.remote.wrongPassword': 'Паролата е грешна.',
  // E-mail for password reset (src/pages/settings/MailSection.tsx; owner-only, locked after setup, like remote access).
  'settings.mail.title': 'Имейл за нулиране на паролата',
  'settings.mail.intro':
    'Когато някой забрави паролата си, дневникът му изпраща по имейл линк и код, с които да избере нова. За целта дневникът се нуждае от имейл акаунт, от който да изпраща – например Gmail адреса, който сте създали за дневника.',
  'settings.mail.ownerNote':
    'Само вашият профил може да вижда и променя тези настройки. Другите профили на този компютър не виждат този раздел.',
  // The Mail card on a hosted server (MailSettingsView.hostedRule; docs/server-tasks/OWNER-PAGE.md B.13): one of these
  // two paragraphs, right after the owner note. Translator note: {address} is the website's original address (an
  // e-mail address, shown left to right): keep it at the end, after the colon.
  'settings.mail.hostedRule':
    'За всяка промяна тук се изпраща имейл до адреса на профила ви и до оригиналния адрес на сайта. На този сървър имейлите се изпращат само чрез Gmail и само от оригиналния адрес на сайта: {address}',
  // The same, when the release has no original address (only the Gmail rule applies)
  'settings.mail.hostedRuleGmail':
    'На този сървър имейлите се изпращат само чрез Gmail. За всяка промяна тук се изпраща имейл до адреса на профила ви.',
  'settings.mail.setupOwnerNote':
    'Профилът, който запази тези настройки, става единственият профил на този компютър, който може да ги вижда и променя.',
  'settings.mail.switchLabel': 'Изпращане на имейли за нулиране на паролата',
  'settings.mail.switchHint':
    'Докато това е включено, дневникът се свързва с пощенския сървър само за да изпраща имейли за нулиране на паролата и тестови имейли.',
  'settings.mail.detailsTitle': 'Акаунт за изпращане',
  'settings.mail.address': 'Gmail адрес',
  'settings.mail.addressHint': 'Имейлите се изпращат от този адрес с име на подателя „Your Personal Diary“.',
  'settings.mail.addressInvalid': 'Въведете валиден имейл адрес.',
  'settings.mail.appPassword': 'Парола за приложение',
  'settings.mail.appPasswordHint':
    'Паролата за приложение от 16 букви, която Google създаде за дневника – не обичайната ви парола за Gmail. Интервалите нямат значение.',
  'settings.mail.appPasswordSaved':
    'Има запазена парола за приложение (шифрована, никога не се показва). Оставете полето празно, за да я запазите.',
  'settings.mail.appPasswordMissing': 'Въведете паролата за приложение.',
  'settings.mail.appPasswordGmail':
    'Паролата за приложение на Gmail има 16 букви. Обичайната ви парола за Gmail не работи тук.',
  'settings.mail.advanced': 'Разширени: пощенски сървър',
  'settings.mail.host': 'Сървър за изходяща поща (SMTP)',
  'settings.mail.hostHint': 'За Gmail: smtp.gmail.com',
  'settings.mail.hostInvalid': 'Въведете името на пощенския сървър, например smtp.gmail.com.',
  'settings.mail.port': 'Порт',
  'settings.mail.portHint': '465 със SSL/TLS, 587 със STARTTLS',
  'settings.mail.portInvalid': 'Въведете номер на порт от 1 до 65535.',
  'settings.mail.security': 'Шифроване',
  'settings.mail.security.tls': 'SSL/TLS (обикновено порт 465)',
  'settings.mail.security.starttls': 'STARTTLS (обикновено порт 587)',
  'settings.mail.password': 'Паролата на профила ви',
  'settings.mail.passwordHint':
    'Паролата на профила ви в дневника. Нужна е за запазване; оттук нататък само този профил може да вижда и променя тези настройки.',
  'settings.mail.passwordMissing': 'Въведете паролата на профила си.',
  'settings.mail.wrongPassword': 'Паролата е грешна.',
  'settings.mail.saved': 'Настройките за имейл са запазени.',
  'settings.mail.savedLocked': 'Настройките за имейл са запазени и заключени.',
  'settings.mail.enabled':
    'Изпращането на имейли за нулиране на паролата е включено. Изберете „Изпрати тестов имейл“, за да го проверите.',
  'settings.mail.disabled': 'Изпращането на имейли за нулиране на паролата е изключено.',
  'settings.mail.notReady':
    'Все още не могат да се изпращат имейли: данните са непълни. Изберете „Промени настройките“, за да ги допълните.',
  'settings.mail.currentTitle': 'Текущи настройки',
  'settings.mail.summary.state': 'Изпращане на имейли за нулиране',
  'settings.mail.summary.on': 'Включено',
  'settings.mail.summary.off': 'Изключено',
  'settings.mail.summary.address': 'Изпраща се от',
  'settings.mail.summary.appPassword': 'Парола за приложение',
  'settings.mail.summary.appPasswordSaved': 'Запазена (шифрована, никога не се показва)',
  'settings.mail.summary.server': 'Пощенски сървър',
  'settings.mail.summary.serverValue': '{host}, порт {port}, {security}',
  'settings.mail.lockedHint':
    'Настройките са заключени. За да ги промените, изберете „Промени настройките“ и въведете паролата на профила си.',
  'settings.mail.change': 'Промени настройките',
  'settings.mail.unlockTitle': 'Промяна на настройките за имейл',
  'settings.mail.unlockMessage':
    'За да защитим дневника ви, въведете паролата на профила си, преди да смените акаунта, от който дневникът изпраща имейли.',
  'settings.mail.unlocked': 'Настройките са отключени за редакция. Променете данните и изберете „Запази данните“.',
  'settings.mail.editCancelled': 'Не са направени промени. Настройките отново са заключени.',
  'settings.mail.test': 'Изпрати тестов имейл',
  'settings.mail.testHint': 'Изпраща кратък имейл до вашия собствен адрес: {email}.',
  'settings.mail.testNoEmail':
    'Профилът ви все още няма имейл адрес. Добавете такъв в Настройки > Профил, за да получите тестовия имейл.',
  'settings.mail.testSent': 'Изпратен е тестов имейл до {email}. Проверете входящата поща (и папката за спам).',
  'settings.mail.testFailed': 'Тестовият имейл не можа да бъде изпратен. {message}',
  'settings.mail.instructionsTitle': 'Как да получите парола за приложение на Gmail',
  'settings.mail.instructions.signIn':
    'Влезте в myaccount.google.com с акаунта в Gmail, от който дневникът ще изпраща имейли.',
  'settings.mail.instructions.twoStep':
    'Отворете „Сигурност“ и включете потвърждаването в две стъпки. Google предлага пароли за приложения само на акаунти с потвърждаване в две стъпки.',
  'settings.mail.instructions.create':
    'Отворете myaccount.google.com/apppasswords (или потърсете „Пароли за приложения“ в профила си в Google), въведете име, например „Your Personal Diary“, и изберете „Създаване“.',
  'settings.mail.instructions.copy':
    'Google показва еднократно парола от 16 букви. Въведете я тук в полето „Парола за приложение“ (интервалите нямат значение), въведете паролата на профила си и изберете „Запази“.',
  'settings.mail.instructions.test': 'Изберете „Изпрати тестов имейл“ и проверете дали пристига във входящата ви поща.',
  'settings.mail.whyAppPassword':
    'Защо парола за приложение? Google отказва обичайната парола за Gmail в пощенски програми, затова тя не работи тук. Паролата за приложение може да се използва само за поща и можете да я отмените по всяко време от профила си в Google.',
  'settings.mail.privacyNote':
    'Паролата за приложение се съхранява шифрована на този компютър и никога повече не се показва. Имейлите съдържат само линка и кода за нулиране – никога нищо от дневника ви.',

  // Your Personal Diary server (src/pages/settings/PrivacySection.tsx; the published apps, the web UI it serves)
  'settings.hosted.reassurance': 'Дневникът ви се съхранява на сървъра Your Personal Diary и е шифрован с вашата парола.',
  'settings.hosted.serverAddress': 'Сървър на дневника: {host}',
  'settings.hosted.offlineHint': 'Когато е включен, самото приложение не може да отваря мрежови връзки освен към сървъра на дневника.',
  // Server card (src/pages/settings/ServerSection.tsx): hosted server, its owner only (docs/android-tasks/SERVER-CARD.md)
  'settings.server.title': 'Сървър',
  'settings.server.intro': 'Състоянието на сървъра на Your Personal Diary. Само вие като собственик виждате тази карта.',
  'settings.server.refresh': 'Опресни',
  'settings.server.refreshed': 'Състоянието на сървъра е обновено.',
  'settings.server.version': 'Версия',
  'settings.server.uptime': 'Време на работа',
  'settings.server.accounts': 'Профили',
  'settings.server.accountsValue': '{count} от най-много {max}',
  'settings.server.registrations': 'Нови профили през последните 24 часа',
  'settings.server.disk': 'Диск',
  'settings.server.diskValue': '{used} заети, {free} свободни ({percent})',
  'settings.server.diskLow':
    'Свободни са само {percent} от диска. Скоро увеличете диска („Размер на диска“, по-долу): когато дискът се запълни, промените вече не могат да се запазват.',
  // "Enough for" row (ServerStatus.capacity, 2026-11-13): {count} picks the plural form; {users}, {atQuota} and {max} arrive formatted with the grouping of the language
  'settings.server.capacity': 'Стига за',
  'settings.server.capacityValue':
    'Около {count, plural, one {{users} потребител} other {{users} потребители}} (които пишат всеки ден в продължение на две-три години); поне {atQuota}, дори ако всеки дневник запълни квотата си от {quota}',
  'settings.server.capacityValueNoQuota':
    'Около {count, plural, one {{users} потребител} other {{users} потребители}} (които пишат всеки ден в продължение на две-три години)',
  'settings.server.capacityHint':
    'Как се изчислява: всеки профил заема на диска около {copies, plural, one {# път} other {# пъти}} повече място от дневника си (самия дневник и резервното му копие, и двете още веднъж във всеки от двата архива на сървъра), {percent} от диска остават свободни, а всеки дневник се брои за {size}. Днес средният дневник е {average}.',
  'settings.server.capacityHintNoDiaries':
    'Как се изчислява: всеки профил заема на диска около {copies, plural, one {# път} other {# пъти}} повече място от дневника си (самия дневник и резервното му копие, и двете още веднъж във всеки от двата архива на сървъра), {percent} от диска остават свободни, а всеки дневник се брои за {size}. Все още няма дневници.',
  'settings.server.capacityNote':
    'Ограничението за профили ({max}) е по-високо от тази оценка. Преди броят на профилите да се доближи до оценката, увеличете диска („Размер на диска“, по-долу) или намалете DIARY_MAX_ACCOUNTS (вижте наръчника за поддръжка).',
  'settings.server.storage': 'Запазване на диска',
  'settings.server.storageOk': 'Наред',
  'settings.server.storageFailed': 'Не е наред - запазването е неуспешно',
  'settings.server.storageAlert':
    'В момента сървърът не може да запазва промени на диска си. Проверете свободното място и дневника (вижте наръчника за поддръжка).',
  'settings.server.lastSave': 'Последно успешно запазване',
  'settings.server.noSaveYet': 'Няма от стартирането на сървъра',
  'settings.server.memory': 'Използвана памет',
  'settings.server.gigabytes': '{value} GB',
  'settings.server.lastArchive': 'Последен архив на сървъра',
  'settings.server.noArchive': 'Още няма',
  'settings.server.archiveDueNone': 'Все още няма архив на сървъра. Подгответе един по-долу и го изтеглете на компютъра си.',
  'settings.server.archiveDueOld':
    'Последният архив на сървъра е по-стар от {days} дни. Подгответе нов по-долу и го изтеглете на компютъра си.',
  'settings.server.archive.title': 'Архив на сървъра',
  'settings.server.archive.intro':
    'Шифровано копие на всички данни на сървъра, за да бъде възстановен след бедствие. Записва се на диска на сървъра, който пази последните 2; след това го изтегляте на компютъра си с команда в собствения си прозорец на PowerShell. Никога не може да се изтегли през уебсайта или приложението.',
  'settings.server.archive.listTitle': 'Архиви на сървъра',
  'settings.server.archive.created': 'Подготвен',
  'settings.server.archive.size': 'Размер',
  'settings.server.archive.download': 'Команда за изтегляне',
  'settings.server.archive.check': 'Команда за проверка',
  'settings.server.archive.copyDownload': 'Копирай командата за изтегляне',
  'settings.server.archive.copyCheck': 'Копирай командата за проверка',
  'settings.server.archive.copied': 'Командата е копирана.',
  'settings.server.archive.copyFailed': 'Копирането не успя. Маркирайте командата и я копирайте ръчно.',
  'settings.server.archive.stepsTitle': 'Как да изтеглите архива',
  'settings.server.archive.step.open': 'На компютъра си отворете PowerShell в папката, в която искате да пазите файла.',
  'settings.server.archive.step.download': 'Поставете командата за изтегляне и натиснете Enter.',
  'settings.server.archive.step.check':
    'Поставете командата за проверка и натиснете Enter. Тя трябва да изведе True; ако не, изтеглете файла отново.',
  'settings.server.archive.step.keep': 'Пазете файла офлайн (например на външен диск), а паролата на архива - на друго сигурно място.',
  'settings.server.archive.prepare': 'Подготви архив на сървъра',
  'settings.server.archive.formTitle': 'Подготовка на нов архив',
  'settings.server.archive.password': 'Паролата на профила ви',
  'settings.server.archive.passphrase': 'Парола на архива',
  'settings.server.archive.passphraseHint': 'Поне {min} знака. Не паролата на профила ви - изберете отделна и я запишете.',
  'settings.server.archive.passphraseRepeat': 'Паролата на архива отново',
  'settings.server.archive.passphraseWarning': 'Паролата на архива е нужна за възстановяването му и не може да бъде възстановена.',
  'settings.server.archive.passwordMissing': 'Въведете паролата на профила си.',
  'settings.server.archive.passphraseShort': 'Паролата на архива трябва да е поне {min} знака.',
  'settings.server.archive.passphraseLong': 'Паролата на архива може да е най-много {max} знака.',
  'settings.server.archive.passphraseMismatch': 'Двете пароли на архива не съвпадат.',
  'settings.server.archive.submit': 'Подготви архива',
  'settings.server.archive.preparing': 'Архивът се подготвя. Може да отнеме минута - оставете тази страница отворена.',
  'settings.server.archive.ready': 'Архивът {name} ({size}) е готов. Изтеглете го сега с командата по-долу.',
  'settings.server.archive.busy': 'В момента се подготвя архив.',
  'settings.server.archive.nextAt': 'Следващият архив може да се подготви от {time}.',
  // Deletion request by e-mail (src/pages/settings/DeletionRequest.tsx, docs/android-tasks/ADMIN-TOOL.md item 3): the card builds two commands and sends nothing
  'settings.server.deletion.title': 'Заявка за изтриване по имейл',
  'settings.server.deletion.intro':
    'За човек, който не може да влезе и моли по имейл профилът му да бъде изтрит. Самото приложение не може да търси или изтрива профили: въведете тук адреса и картата съставя две команди за PowerShell на вашия компютър, които работят само с вашия вход във Fly. Нищо от въведеното тук не се изпраща никъде.',
  'settings.server.deletion.check': 'Проверете дали заявката е дошла от адреса, регистриран в профила.',
  'settings.server.deletion.email': 'Имейл адрес на подателя на заявката',
  'settings.server.deletion.waiting': 'Командите се появяват тук, щом въведете пълен имейл адрес.',
  'settings.server.deletion.encoded':
    'Този адрес съдържа знаци, които PowerShell би променил, затова командите го носят кодиран (b64:...); инструментът го декодира.',
  'settings.server.deletion.find': 'Стъпка 1: намиране на профила',
  'settings.server.deletion.findHint':
    'Поставете я в PowerShell и натиснете Enter. Тя не променя нищо: показва потребителското име на профила, имейл адреса, датата на регистрация и размера на дневника.',
  'settings.server.deletion.copyFind': 'Копирай командата за търсене',
  'settings.server.deletion.username': 'Потребителско име, показано от командата за търсене',
  'settings.server.deletion.usernameHint': 'Въведете го точно както е показано; под него тогава ще се появи командата за изтриване.',
  'settings.server.deletion.usernameInvalid':
    'Това не е потребителско име: потребителското име има от 3 до 32 букви, цифри, точки, тирета или долни черти.',
  'settings.server.deletion.delete': 'Стъпка 2: изтриване на профила',
  'settings.server.deletion.deleteHint':
    'Изпълнете я само след като сте проверили адреса. Тя изтрива окончателно профила и дневника му; това не може да бъде отменено. Запишете в своя регистър датата, която тя показва.',
  'settings.server.deletion.copyDelete': 'Копирай командата за изтриване',
  // Files on the Downloads page, the e-mail lines and Disk size in the Server card (ServerDownloads.tsx, ServerDisk.tsx)
  'settings.server.downloads.title': 'Файлове на страницата „Изтегляния“',
  'settings.server.downloads.intro':
    'Инсталационните файлове, които страницата „Изтегляния“ на сайта предлага за всяка система, първо най-новата версия - тези, дошли с обновяване на сървъра, и тези, които сте качили тук.',
  'settings.server.downloads.platform': 'Система',
  'settings.server.downloads.platform.windows': 'Windows',
  'settings.server.downloads.platform.android': 'Android',
  'settings.server.downloads.platform.mac': 'Mac',
  'settings.server.downloads.version': 'Версия',
  'settings.server.downloads.size': 'Размер',
  'settings.server.downloads.date': 'Дата',
  'settings.server.downloads.source': 'Произход',
  'settings.server.downloads.source.image': 'Дошъл с обновяване на сървъра',
  'settings.server.downloads.source.uploaded': 'Качен тук',
  'settings.server.downloads.empty': 'Все още няма файл за тази система.',
  'settings.server.downloads.remove': 'Премахване',
  'settings.server.downloads.removeName': 'Премахване на версия {version} за {platform}',
  'settings.server.downloads.removeTitle': 'Да се премахне ли версия {version} за {platform}?',
  'settings.server.downloads.removeUploaded': 'Файлът {file} се изтрива от сървъра и вече не се предлага на страницата „Изтегляния“.',
  'settings.server.downloads.removeImage':
    'Файлът {file} е дошъл с обновяване на сървъра. Той вече няма да се предлага на страницата „Изтегляния“, включително след следващи обновявания на сървъра.',
  'settings.server.downloads.removeAgain': 'По-късно можете да публикувате тази версия отново с „Публикуване на нова версия“.',
  'settings.server.downloads.removed': 'Версия {version} за {platform} е премахната от страницата „Изтегляния“.',
  'settings.server.downloads.removeLast':
    'Това е единственият файл за {platform}. След премахването му страницата „Изтегляния“ няма да предлага инсталационен файл за {platform}, докато не публикувате нов. Версиите, премахнати по-рано, не се връщат.',
  'settings.server.downloads.removedLast': 'Страницата „Изтегляния“ вече не предлага инсталационен файл за {platform}, докато не публикувате нов.',
  'settings.server.downloads.emailNotConfigured':
    'При публикуване или премахване на файл не се изпраща имейл: изпращането на имейли не е настроено (картата „Имейл за нулиране на паролата“).',
  'settings.server.downloads.emailNoAddress':
    'При публикуване или премахване на файл не се изпраща имейл: профилът ви няма имейл адрес (Настройки > Профил).',
  'settings.server.downloads.publishTitle': 'Публикуване на нова версия',
  'settings.server.downloads.publishIntro':
    'Сървърът дава на файла публичното му име и проверява дали той наистина е инсталационен файл за избраната система, преди страницата „Изтегляния“ да го предложи.',
  'settings.server.downloads.limits':
    'Най-малко {minMb} MB и най-много {maxMb} MB на файл. Качвания през последните 24 часа: {usedToday} от {perDay}.',
  'settings.server.downloads.versionHint': 'Три числа с точки между тях. Попълнено с версията на това приложение ({version}).',
  'settings.server.downloads.file': 'Инсталационен файл',
  'settings.server.downloads.fileHint': 'Файл {extension}.',
  'settings.server.downloads.fileMissing': 'Изберете инсталационния файл.',
  'settings.server.downloads.fileWrongType': 'Изберете файл {extension} за {platform}.',
  'settings.server.downloads.removeOlder': 'Премахване на по-старите версии на тази система',
  'settings.server.downloads.removeOlderHint':
    'След като новият файл бъде публикуван, страницата „Изтегляния“ вече не предлага по-старите версии на тази система.',
  'settings.server.downloads.upload': 'Качване',
  'settings.server.downloads.progress': 'Напредък на качването',
  'settings.server.downloads.uploading': 'Качване… {percent}',
  'settings.server.downloads.checking': 'Проверка на файла…',
  'settings.server.downloads.cancel': 'Отказ от качването',
  'settings.server.downloads.cancelled': 'Качването е отменено. Нищо не е публикувано.',
  'settings.server.downloads.interrupted': 'Качването е прекъснато. Проверете връзката и опитайте отново.',
  'settings.server.downloads.passwordAgain': 'За да опитате отново, въведете паролата си пак: всяко качване я изисква.',
  'settings.server.downloads.busy': 'В момента се качва друг файл.',
  'settings.server.downloads.published': 'Версия {version} за {platform} вече е на страницата „Изтегляния“.',
  'settings.server.downloads.removedOlder': 'Едновременно с това от страницата са премахнати: {versions}.',
  'settings.server.email.sent': 'За това е изпратен имейл до адреса на профила ви.',
  'settings.server.email.notConfigured': 'За това не е изпратен имейл: изпращането на имейли не е настроено (картата „Имейл за нулиране на паролата“).',
  'settings.server.email.noAddress': 'За това не е изпратен имейл: профилът ви няма имейл адрес (Настройки > Профил).',
  'settings.server.email.failed': 'Имейлът за това не можа да бъде изпратен.',
  'settings.server.diskSize.title': 'Размер на диска',
  'settings.server.diskSize.intro':
    'Дискът на сървъра съдържа всички дневници и архивите на сървъра. Тук можете да го увеличите: първо се прави резервно копие (snapshot) на диска, след това дискът се увеличава. Когато изпращането на имейли е настроено, получавате имейл за всяка промяна.',
  'settings.server.diskSize.sizeNow': 'Размер сега',
  'settings.server.diskSize.used': 'Заето',
  'settings.server.diskSize.usedValue': '{used} от {total} ({percent})',
  'settings.server.diskSize.costNow': 'Месечна цена сега',
  'settings.server.diskSize.changesLeft': 'Оставащи промени днес',
  'settings.server.diskSize.changesLeftValue': '{left} от {max}',
  'settings.server.diskSize.noChangesLeft':
    'Дискът може да се променя най-много {max, plural, one {# път} other {# пъти}} за 24 часа и сега не остава нито една промяна.',
  'settings.server.diskSize.nextChangeAt': 'Следващата промяна може да започне от {time}.',
  'settings.server.diskSize.atMax': 'Дискът вече е с най-големия размер, който този сървър позволява ({max} GB).',
  'settings.server.diskSize.formTitle': 'Увеличаване на диска',
  'settings.server.diskSize.newSize': 'Нов размер (GB)',
  'settings.server.diskSize.newSizeHint': 'Цяло число от {min} до {max}.',
  'settings.server.diskSize.newSizeInvalid': 'Въведете цяло число GB от {min} до {max}.',
  'settings.server.diskSize.cost': 'Месечна цена за {size} GB: около {cost}.',
  'settings.server.diskSize.onlyGrow': 'Дискът може само да се увеличава; не може да бъде намален отново.',
  'settings.server.diskSize.enlarge': 'Увеличаване',
  'settings.server.diskSize.changeTitle': 'Увеличаване от {fromGb} GB на {toGb} GB',
  'settings.server.diskSize.changeStarted': 'Започнато на {time}.',
  'settings.server.diskSize.step.snapshot': 'Резервно копие (snapshot) на диска',
  'settings.server.diskSize.step.extend': 'Увеличаване на диска',
  'settings.server.diskSize.step.use': 'Сървърът използва новия размер',
  'settings.server.diskSize.stepState.done': 'готово',
  'settings.server.diskSize.stepState.current': 'в процес',
  'settings.server.diskSize.stepState.pending': 'още не',
  'settings.server.diskSize.stepState.restart': 'след рестартиране',
  'settings.server.diskSize.stepLine': '{step}: {state}',
  'settings.server.diskSize.state.snapshot':
    'Прави се резервно копие (snapshot) на диска. Това може да отнеме до един час; все още нищо не е променено.',
  'settings.server.diskSize.state.extending': 'Резервното копие е готово. Дискът се увеличава.',
  'settings.server.diskSize.state.waiting': 'Дискът е увеличен. Изчаква се сървърът да види новия размер (най-много 2 минути).',
  'settings.server.diskSize.state.needsRestart': 'Дискът е увеличен на {toGb} GB. Сървърът използва новия размер едва след рестартиране.',
  'settings.server.diskSize.state.restarting':
    'Сървърът се рестартира. Приложението губи връзката за момент; тази карта продължава да пита, докато сървърът отговори отново.',
  'settings.server.diskSize.state.done': 'Готово: дискът е увеличен от {fromGb} GB на {toGb} GB и сървърът използва новия размер.',
  'settings.server.diskSize.state.failed': 'Увеличаването на диска от {fromGb} GB на {toGb} GB не успя.',
  'settings.server.diskSize.restartHint':
    'Сървърът спира за около минута: през това време всички, които ползват дневника, губят връзката. Ако сте влезли без „Запомни ме“, след това ще трябва да влезете отново.',
  'settings.server.diskSize.restart': 'Рестартиране на сървъра сега',
  'settings.server.diskSize.notAnswering': 'Сървърът не отговаря в момента. Картата продължава да пита.',
  'settings.server.diskSize.setupCommand': 'Ред за настройка за PowerShell',
  'settings.server.diskSize.setupHint':
    'Изпълнете го веднъж в PowerShell на собствения си компютър. Той създава ключа за Fly.io, нужен за увеличаването на диска, ограничава го, проверява го и го запазва на сървъра - веднага (сървърът се рестартира за около минута) или със следващото обновяване на сървъра. Ключът може да чете приложението, да прави резервно копие на този диск, да го увеличава и да променя настройките му, както и да стартира, спира и рестартира сървъра; не може да изтрива нищо. Който се сдобие с него, би могъл да увеличи диска над ограничението на тази карта, което повишава месечната сметка.',
  'settings.server.diskSize.copySetup': 'Копиране на реда за настройка',
  'settings.server.diskSize.historyTitle': 'Промени досега',
  'settings.server.diskSize.historyItem': 'От {fromGb} GB на {toGb} GB: {state} ({time})',
  'settings.server.diskSize.status.snapshot': 'прави се резервно копие',
  'settings.server.diskSize.status.extending': 'увеличава се',
  'settings.server.diskSize.status.waiting': 'изчаква новия размер',
  'settings.server.diskSize.status.needsRestart': 'изчаква рестартиране',
  'settings.server.diskSize.status.restarting': 'рестартира се',
  'settings.server.diskSize.status.done': 'готово',
  'settings.server.diskSize.status.failed': 'не успя',
  // Required update (src/pages/settings/ServerAppUpdate.tsx, app version 1.1.0): the owner sets per platform the oldest version that may still be used. {version} = a version a.b.c, {platform} = Android, iPhone, Windows or Mac (never translated)
  'settings.server.update.title': 'Задължителна актуализация',
  'settings.server.update.intro': 'Тук решавате от коя версия нататък приложението трябва да се актуализира. Който има по-стара версия, вижда един екран, който го моли да актуализира, и не може да продължи, докато не го направи.',
  'settings.server.update.warning': 'Включете това едва след като магазинът вече предлага новата версия на всички. Ако го включите по-рано, хората със старата версия ще бъдат блокирани и няма да имат какво да инсталират.',
  'settings.server.update.offline': 'Без връзка приложението продължава да работи; молбата за актуализация се появява, когато то се свърже със сървъра.',
  'settings.server.update.platform.android': 'Android',
  'settings.server.update.platform.ios': 'iPhone',
  'settings.server.update.platform.windows': 'Windows',
  'settings.server.update.platform.mac': 'Mac',
  'settings.server.update.versionLabel': 'Най-старата версия, която още може да се използва',
  'settings.server.update.versionHint': 'Например 1.1.0. Празно: няма задължителна актуализация.',
  'settings.server.update.newestHint': 'Най-новият файл на страницата „Изтегляния“: {version}',
  'settings.server.update.stateOff': 'Няма задължителна актуализация',
  'settings.server.update.stateOn': 'Версиите преди {version} трябва да се актуализират',
  'settings.server.update.save': 'Запази',
  'settings.server.update.saveFor': 'Запази правилото за {platform}',
  'settings.server.update.turnOff': 'Изключи',
  'settings.server.update.turnOffFor': 'Изключи правилото за {platform}',
  'settings.server.update.saved': 'Запазено.',
  'settings.server.update.turnedOff': 'Изключено.',
  'settings.server.update.invalidVersion': 'Въведете версия като 1.1.0.',
  'settings.server.update.tooNew': 'Тази версия е по-нова от версията на сървъра ({version}). Още никой я няма.',
  'settings.server.update.tooOld': 'Най-старата версия, която може да се зададе тук, е {version}.',
  'settings.server.update.emailNotConfigured': 'При промяна на правило не се изпраща имейл: изпращането на имейли не е настроено (картата „Имейл за нулиране на паролата“).',
  'settings.server.update.emailNoAddress': 'При промяна на правило не се изпраща имейл: профилът ви няма имейл адрес (Настройки > Профил).',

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
  'settings.server.siteMoved': 'Файловете от страницата „Изтегляния“ вече са в картата „Сайт“.',
  'settings.site.title': 'Сайт',
  'settings.site.intro':
    'Сайтът на Your Personal Diary: имейл адресът, посочен на него, къде пристигат съобщенията от формата му „Свържете се с нас“, както и файловете на страницата му „Изтегляния“. Само вие, като негов собственик, виждате тази карта.',
  'settings.site.refreshed': 'Данните за сайта са обновени.',
  // The "Contact us" form: where its messages arrive now
  'settings.site.contact.title': 'Формата „Свържете се с нас“',
  'settings.site.contact.arrivesAt': 'Съобщенията от тази форма пристигат на: {address}',
  'settings.site.contact.isPublished': 'Това е адресът, посочен на сайта.',
  'settings.site.contact.isOwn': 'На {date} избрахте този адрес.',
  'settings.site.contact.none':
    'Не е зададен адрес, затова формата не може да доставя съобщения: всеки, който изпрати съобщение, вижда страница, която казва, че то не е изпратено.',
  'settings.site.contact.savedUnreadable':
    'Избраният от вас адрес не можа да бъде прочетен на сървъра, затова съобщенията от тази форма отиват на адреса, посочен на сайта. За да използвате отново своя адрес, сменете го тук.',
  'settings.site.contact.onlyFormNow':
    'Там отиват само съобщенията от тази форма. Сайтът, политиката за поверителност и условията за ползване все още показват адреса, посочен на сайта: {published}',
  'settings.site.contact.keepReading':
    'Хората, които пишат директно на този адрес (например за да изтрият профил или с въпрос за поверителността), продължават да стигат до него, затова продължете да четете и тази пощенска кутия.',
  'settings.site.contact.sendingOff':
    'Формата не може да изпраща съобщения в момента: изпращането на имейли не е настроено (картата „Имейл за нулиране на паролата“). Докато не бъде настроено, всеки, който изпрати съобщение, вижда страница, която казва, че то не е изпратено, а адресът не може да бъде сменен.',
  'settings.site.contact.formOff':
    'Формата е изключена на този сървър: всеки, който изпрати съобщение, вижда страница, която казва, че то не е изпратено, и нищо не се изпраща. Тя се включва отново на самия сървър (DIARY_CONTACT_FORM; вижте наръчника за поддръжка).',
  'settings.site.contact.olderServer': 'За смяна на адреса на тази форма е нужна по-нова версия на сървъра.',
  'settings.site.contact.noAddress':
    'Профилът ви няма имейл адрес (Настройки > Профил), затова имейлът за промяна се изпраща само до оригиналния адрес на сайта.',
  // A new address: the form that sends a code to it
  'settings.site.contact.change': 'Промени адреса на формата',
  'settings.site.contact.formTitle': 'Нов адрес за формата',
  'settings.site.contact.onlyFormNew':
    'На новия адрес ще отиват само съобщенията от тази форма. Сайтът, политиката за поверителност и условията за ползване ще продължат да показват адреса, посочен на сайта: {published}',
  'settings.site.contact.newAddress': 'Нов адрес',
  'settings.site.contact.newAddressHint':
    'Само Gmail адрес (завършващ на @gmail.com). До него се изпраща код и съобщенията започват да пристигат там едва след като въведете кода тук.',
  'settings.site.contact.duty':
    'Изберете пощенска кутия в Gmail, която четете само вие, и не препращайте пощата от нея към друг доставчик: политиката за поверителност обещава това на хората, които пишат. Съобщенията, които вече са пристигнали, остават там, където са; отговаряйте им оттам.',
  'settings.site.contact.repeat': 'Нов адрес отново',
  'settings.site.contact.mismatch': 'Двата адреса не съвпадат.',
  'settings.site.contact.invalid': 'Въведете валиден имейл адрес, например name@gmail.com.',
  'settings.site.contact.latinOnly':
    'Имейл адресът съдържа само английски букви, цифри и няколко знака. Проверете дали клавиатурата е на английски.',
  'settings.site.contact.notGmail':
    'Тук може да се използва само Gmail адрес: политиката за поверителност посочва, че пощенската кутия на сайта е в Gmail. За друг доставчик първо трябва да се промени политиката за поверителност, в нова версия на сайта.',
  'settings.site.contact.sameAsNow': 'Съобщенията от тази форма вече пристигат на този адрес.',
  'settings.site.contact.noticeHint':
    'След всяка промяна се изпраща имейл за нея до адреса на профила ви и до оригиналния адрес на сайта.',
  'settings.site.contact.sendCode': 'Изпрати код до новия адрес',
  'settings.site.contact.cancelled': 'Не е направена промяна.',
  'settings.site.contact.codeFailed': 'Кодът не можа да бъде изпратен, затова нищо не е променено. {message}',
  // The change that waits for its code (on every device of the owner)
  'settings.site.contact.pendingTitle': 'Потвърждаване на новия адрес',
  'settings.site.contact.codeSent': 'До новия адрес е изпратен код: {address}',
  'settings.site.contact.codeUntil': 'Въведете го тук до {time}. Докато не го въведете, съобщенията продължават да пристигат на адреса по-горе.',
  'settings.site.contact.noMail':
    'Няма имейл след няколко минути? Проверете и папката за спам. Ако адресът е грешен, изберете „Отмени промяната“ и започнете отначало.',
  'settings.site.contact.pendingNotYou':
    'Не сте поискали тази промяна? Изберете „Отмени промяната“ и сменете паролата си (Настройки > Профил).',
  'settings.site.contact.resend': 'Изпрати кода отново',
  'settings.site.contact.resent': 'Същият код е изпратен отново. Валиден е до {time}.',
  'settings.site.contact.cancelChange': 'Отмени промяната',
  'settings.site.contact.changeCancelled': 'Промяната е отменена. Съобщенията продължават да пристигат на адреса по-горе.',
  // Results (each followed by the outcome of the e-mail about it: settings.server.email.*, or
  // settings.site.contact.noAddress when the account has no e-mail address and the copy went to the original address
  // of the website)
  'settings.site.contact.changed': 'Готово: съобщенията от тази форма вече пристигат на {address}.',
  'settings.site.contact.checkIt': 'За да видите, че работи, изпратете си съобщение чрез формата „Свържете се с нас“ на сайта.',
  'settings.site.contact.publishedTyped':
    'Това е адресът, посочен на сайта, затова не беше нужен код: съобщенията от тази форма отново пристигат там.',
  // Set the form back to the address written on the website (a confirmation dialog with the account password). The
  // two names differ from the buttons of the address written on the website (settings.site.shown.change and .back):
  // both parts are in one card, and a list of buttons reads them side by side.
  'settings.site.contact.back': 'Върни формата към адреса на сайта',
  'settings.site.contact.backTitle': 'Да се върне ли формата към адреса на сайта?',
  'settings.site.contact.backMessage': 'Съобщенията от тази форма отново ще пристигат на адреса, посочен на сайта: {published}',
  'settings.site.contact.backConfirm': 'Върни',
  'settings.site.contact.backDone': 'Готово: съобщенията от тази форма отново пристигат на адреса, посочен на сайта: {published}',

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
  'settings.owner.intro': 'Настройките на сървъра на дневника и на неговия сайт. Само вие, като собственик, виждате тази страница.',
  'settings.owner.loadFailed': 'Данните на сървъра на дневника не можаха да бъдат прочетени.',
  'settings.owner.notOwnerNow':
    'В момента сървърът на дневника не смята този профил за свой собственик, затова тук няма какво да се покаже. Собственикът се задава на самия сървър (DIARY_OWNER_ID).',
  'settings.ownerPointer.text':
    'Картите „Имейл за нулиране на паролата“, „Сайт“, „Домейн“ и „Сървър“ са на страницата „Настройки на собственика“, която виждате само вие. Тя е веднага след „Настройки“ в менюто.',
  'settings.ownerPointer.open': 'Отвори Настройки на собственика',
  // The Website card: the address written on the website (src/pages/settings/SiteShown.tsx), the first part of the
  // card. "The address written on the website" is the phrase of the card's other part (settings.site.contact.*); "the
  // original address" is the one the release wrote into the pages. Keep {published}, {original} and {address} (e-mail
  // addresses, shown left to right) at the end, after a colon. {time} = a clock time on the device.
  // settings.site.contact.otherWaiting is shown in the part of the "Contact us" form. Reused in this part:
  // settings.site.contact.isOwn, .newAddress, .repeat, .mismatch, .invalid, .latinOnly, .duty, .sendCode,
  // .pendingTitle, .codeSent, .noMail, .resend, .resent, .cancelChange, .backConfirm, and settings.server.email.*.
  'settings.site.shown.title': 'Адресът, посочен на сайта',
  'settings.site.shown.now': 'Сайтът показва този адрес: {published}',
  'settings.site.shown.isOriginal': 'Това е оригиналният адрес на сайта.',
  'settings.site.shown.where':
    'Той е посочен на страниците на сайта, на страницата, която казва, че съобщение не е изпратено, както и в политиката за поверителност, условията за ползване, страницата за поддръжка и страницата за изтриване на профил, на всичките 20 езика.',
  'settings.site.shown.storesKeep':
    'Страниците на приложението в Google Play и Microsoft Store продължават да показват оригиналния адрес, докато не го смените там сами: {original}',
  'settings.site.shown.keepReading':
    'Продължете да четете и оригиналната пощенска кутия: хората, които са писали до нея, може да пишат отново, а за всяка промяна на тези адреси там се изпраща имейл.',
  'settings.site.shown.unreadable':
    'Адресът, който сте избрали за сайта, не можа да бъде прочетен на сървъра, затова сайтът показва оригиналния си адрес. За да се показва отново вашият адрес, сменете го тук.',
  'settings.site.shown.unavailable':
    'Адресът, посочен на сайта, не може да се сменя на този сървър: страниците му не съдържат оригиналния адрес (вижте наръчника за поддръжка).',
  'settings.site.shown.sendingOff':
    'Новият адрес изисква код по имейл, а изпращането на имейли не е настроено (картата „Имейл за нулиране на паролата“). „Обратно към оригиналния адрес“ продължава да работи.',
  'settings.site.shown.otherWaiting':
    'Промяна на адреса на формата „Свържете се с нас“ чака своя код. За да смените адреса, посочен на сайта, първо потвърдете или отменете тази промяна.',
  // Shown in the part of the "Contact us" form while a change of the address written on the website waits for its code
  'settings.site.contact.otherWaiting':
    'Промяна на адреса, посочен на сайта, чака своя код. За да смените адреса на тази форма, първо потвърдете или отменете тази промяна.',
  // Shown in either part of the card in place of its "Change" button while the change form of the other part is open
  // (the card opens one form at a time); the button comes back when that form closes
  'settings.site.otherFormOpen': 'В тази карта е отворена друга промяна. Първо я завършете или отменете.',
  'settings.site.shown.change': 'Промени адреса, посочен на сайта',
  'settings.site.shown.formTitle': 'Нов адрес за сайта',
  'settings.site.shown.hint':
    'Само Gmail адрес, който преди „@“ съдържа само английски букви, цифри и точки. До него се изпраща код и сайтът го показва едва след като въведете кода тук.',
  'settings.site.shown.formFollows': 'Съобщенията от формата „Свържете се с нас“ също ще пристигат на новия адрес.',
  'settings.site.shown.formStays': 'Съобщенията от формата „Свържете се с нас“ продължават да пристигат на адреса, който сте избрали за формата: {address}',
  'settings.site.shown.notGmailName':
    'Преди „@“ Gmail адресът съдържа само английски букви, цифри и точки, без две точки една след друга и без точка в началото или в края.',
  'settings.site.shown.sameAsNow': 'Сайтът вече показва този адрес.',
  'settings.site.shown.codeUntil': 'Въведете го тук до {time}. Докато не го въведете, сайтът продължава да показва адреса по-горе.',
  'settings.site.shown.changeCancelled': 'Промяната е отменена. Сайтът продължава да показва адреса по-горе.',
  // Results (each followed by the outcome of the e-mail about it, as in the part of the form)
  'settings.site.shown.changed': 'Готово: сайтът вече показва този адрес: {address}',
  'settings.site.shown.changedForm': 'Съобщенията от формата „Свържете се с нас“ също пристигат там.',
  'settings.site.shown.changedFormStays': 'Съобщенията от формата „Свържете се с нас“ все още пристигат на адреса, който сте избрали за формата: {address}',
  'settings.site.shown.checkIt': 'За да го видите, отворете отново страница от сайта, например политиката за поверителност: новият адрес е посочен там.',
  'settings.site.shown.originalTyped': 'Това е оригиналният адрес на сайта, затова не беше нужен код: сайтът отново го показва.',
  // Back to the original address (a confirmation dialog with the account password; its button is settings.site.contact.backConfirm)
  'settings.site.shown.back': 'Обратно към оригиналния адрес',
  'settings.site.shown.backTitle': 'Да се върнем ли към оригиналния адрес?',
  'settings.site.shown.backMessage': 'Сайтът отново ще показва оригиналния си адрес: {original}',
  'settings.site.shown.backFormFollows': 'Съобщенията от формата „Свържете се с нас“ също ще пристигат отново там.',
  'settings.site.shown.backDone': 'Готово: сайтът отново показва оригиналния си адрес: {original}',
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
  'settings.domain.title': 'Домейн',
  'settings.domain.intro':
    'Собствен адрес за сайта, например yourpersonaldiary.app. Приложенията и имейлите продължават да използват адреса на сървъра: {host}',
  'settings.domain.olderServer': 'За свързване на домейн е нужна по-нова версия на сървъра.',
  'settings.domain.notOnFly': 'Този сървър не работи на Fly.io, затова от приложението не може да се свърже домейн.',
  'settings.domain.key.missing': 'Сървърът все още няма ключ за домейна. Създайте го с реда по-долу; след това тази карта сама показва следващата стъпка.',
  'settings.domain.key.invalid': 'Ключът за домейна на сървъра не е валиден ключ за Fly.io. Създайте го отново с реда по-долу.',
  'settings.domain.key.refused': 'Fly.io отказа ключа за домейна: може да е бил отменен или да е изтекъл. Създайте го отново с реда по-долу.',
  // The group label, the Copy button and the description of the set-up line (its own, not the disk part's)
  'settings.domain.key.setupCommand': 'Ред за настройка на ключа за домейна',
  'settings.domain.key.copySetup': 'Копирай реда за ключа за домейна',
  'settings.domain.key.hint':
    'Изпълнете го веднъж в PowerShell на собствения си компютър. След това сървърът се рестартира за около минута и тази карта сама показва следващата стъпка.',
  // A paragraph after the set-up line
  'settings.domain.key.risk':
    'Редът създава ключ за Fly.io, ограничава го, проверява го и го запазва на сървъра. Ключът може да чете приложението и да добавя, проверява и изтрива неговите сертификати за сигурност; според тестовете във Fly.io не може да променя нищо друго. Който се сдобие с него, би могъл да изтрие сертификатите на домейна ви (тогава домейнът спира да работи, докато не бъде свързан отново) или да добави сертификати за други имена: първите десет в акаунта ви във Fly.io са безплатни; всеки следващ струва 0,10 щатски долара на месец, а сертификат за всички поддомейни (wildcard) - 1 щатски долар на месец, без ограничение на броя им.',
  // Announced (politely) when the key became ready while the card was open
  'settings.domain.key.readyNow': 'Ключът за домейна е готов.',
  // The form that connects a domain
  'settings.domain.connectTitle': 'Свързване на домейн',
  'settings.domain.before':
    'Първо купете домейна от Cloudflare (Domain Registration) и проверете там, че автоматичното подновяване е включено. След това въведете името му тук.',
  'settings.domain.name': 'Име на домейна',
  'settings.domain.nameHint': 'Без https:// и без www, например yourpersonaldiary.app',
  'settings.domain.www': 'Също и с www отпред',
  'settings.domain.connect': 'Свържи домейна',
  'settings.domain.error.empty': 'Въведете името на домейна.',
  'settings.domain.error.latinOnly': 'Името на домейн съдържа само английски букви, цифри, точки и тирета. Проверете дали клавиатурата е на английски.',
  'settings.domain.error.bad': 'Това не е валидно име на домейн. Сравнете го с името, което сте купили.',
  'settings.domain.error.oneWord': 'Името на домейн има поне две части с точка между тях, например yourpersonaldiary.app',
  'settings.domain.error.ip': 'Въведете името на домейна, а не цифров адрес.',
  'settings.domain.error.ours': 'Това име вече принадлежи на сървъра или не може да бъде купено. Въведете домейна, който сте купили.',
  'settings.domain.error.wildcard': 'Име със * не може да се свърже тук. Въведете самия домейн.',
  // Announced (politely) when the name typed was cleaned (a scheme, a path, a trailing dot or "www." removed)
  'settings.domain.note.cleaned': 'Използва се само името на домейна: {name}',
  // Step 1: the records. connectedNow is only announced (politely): after Connect, once the focus is on the step-1
  // heading, or when the records arrive later.
  'settings.domain.connectedNow': 'Fly.io вече знае домейна ви. Следва: добавете записите по-долу в Cloudflare.',
  'settings.domain.wwwFailed': 'Fly.io все още не е приел името с www. За да опитате отново, изберете „Провери сега“ след няколко минути.',
  'settings.domain.step1Title': 'Стъпка 1: добавете тези записи в Cloudflare',
  'settings.domain.step1Intro':
    'В Cloudflare отворете домейна си, след това DNS, после Records. За всеки запис по-долу изберете „Add record“, попълнете всяко поле, както е показано тук - в Proxy status трябва да пише DNS only - и изберете Save. Всяка стойност има свой бутон за копиране.',
  // Shown in step 1 in place of the list while Fly.io has not given the records yet; after a Connect whose answer has
  // no records it is also announced (politely) in place of connectedNow
  'settings.domain.recordsPending': 'Fly.io все още не е предоставил записите. Картата сама пита отново и ги показва тук.',
  // The heading of each record group, and the names of its rows (the values of Proxy status and TTL are "DNS only" and
  // "Auto", in English)
  'settings.domain.record.label': 'Запис {n} от {count}',
  'settings.domain.record.type': 'Тип (Type)',
  'settings.domain.record.name': 'Име (Name)',
  'settings.domain.record.apex': '@ означава самия домейн: въведете @ така, както е.',
  'settings.domain.record.ipv4': 'IPv4 адрес (IPv4 address)',
  'settings.domain.record.ipv6': 'IPv6 адрес (IPv6 address)',
  'settings.domain.record.target': 'Цел (Target)',
  'settings.domain.record.copyName': 'Копирай името на запис {n}',
  'settings.domain.record.copyValue': 'Копирай стойността на запис {n}',
  'settings.domain.record.proxy': 'Състояние на проксито (Proxy status)',
  'settings.domain.record.ttl': 'TTL',
  'settings.domain.dnsOnly': 'Проверете във всеки запис, че в Proxy status пише DNS only, а не Proxied.',
  // A button after the list: the records as the lines of a zone file, for Cloudflare's Import
  'settings.domain.copyZone': 'Копирай записите като файл на зона (zone file)',
  // Step 2: the certificate and the state of each name
  'settings.domain.step2Title': 'Стъпка 2: изчакайте сертификата за сигурност',
  'settings.domain.step2Intro':
    'След като запазите записите, изберете „Провери сега“. Получаването на сертификатите обикновено отнема няколко минути; докато тази карта е отворена, тя сама ги следи и съобщава за всяка промяна.',
  // Announced only (a name, then its new state)
  'settings.domain.status.announce': '{name}: {state}',
  'settings.domain.state.waitingDns': 'Изчакват се записите. След като ги запазите, изберете „Провери сега“.',
  'settings.domain.state.proxied':
    'Името все още не сочи към сървъра. В Cloudflare задайте Proxy status на всеки запис за това име на DNS only, а не Proxied, и сравнете стойността му със стойността, показана тук.',
  'settings.domain.state.wrongAddress': 'Името сочи към друг адрес. Сравнете всеки запис за това име със стойностите, показани тук.',
  'settings.domain.state.missingAaaa': 'Липсва записът AAAA. Fly.io се нуждае от него, за да види, че домейнът е ваш.',
  'settings.domain.state.issuing': 'Записите са правилни. Fly.io получава сертификата за сигурност, обикновено до няколко минути.',
  'settings.domain.state.ready': 'Готово: името работи с HTTPS.',
  'settings.domain.state.rateLimited': "Let's Encrypt, която издава сертификата, поиска да се изчака до {time}. Не е нужно да правите нищо: Fly.io ще опита отново сам.",
  'settings.domain.state.stalled':
    'Това отнема повече време от обикновено. Проверете записите в Cloudflare и дали Proxy status при тях е DNS only; ако и утре не е готово, вижте наръчника за поддръжка.',
  'settings.domain.state.caa': "CAA запис в Cloudflare не разрешава Let's Encrypt. Изтрийте този запис или добавете към него letsencrypt.org.",
  // Fly.io's own English sentence follows (lang="en")
  'settings.domain.state.flyProblem': 'Fly.io съобщава за проблем с това име. Следват собствените му думи, на английски.',
  'settings.domain.state.notApex':
    'Това име е част от по-голям домейн, затова записите му биха изисквали друго име вместо @. Тази карта свързва само цели домейни: премахнете го и въведете домейна, който сте купили.',
  'settings.domain.state.notAtFly': 'Fly.io не познава това име. Изберете „Провери сега“, за да го добавите отново.',
  'settings.domain.checkedAt': 'Последна проверка: {time}.',
  'settings.domain.checkNow': 'Провери сега',
  // Announced (politely)
  'settings.domain.checkWait': 'Fly.io може да бъде попитан отново за този домейн от {time}.',
  'settings.domain.noChange': 'Проверено: нищо не се е променило.',
  // Ready ({time} of reached: a hint only, with its date when it is not today)
  'settings.domain.works': 'Домейнът ви работи: {address}',
  'settings.domain.copyAddress': 'Копирай адреса',
  'settings.domain.reached': 'Посещение през домейна ви достигна до сървъра: {time}.',
  'settings.domain.rootNote': 'Адресът отваря сайта. Приложенията и имейлите продължават да използват адреса на сървъра.',
  // Removal (a confirmation dialog with the account password)
  'settings.domain.remove': 'Премахни домейна',
  'settings.domain.removeTitle': 'Да се премахне ли домейнът?',
  'settings.domain.removeMessage': 'Сървърът ще спре да обслужва сайта на този домейн, а сертификатите на домейна във Fly.io ще бъдат изтрити: {domain}',
  'settings.domain.removeNote':
    'Домейнът остава ваш в Cloudflare. Свързването на едно и също име повече от пет пъти за една седмица може да забави сертификата му с дни.',
  'settings.domain.removeConfirm': 'Премахни',
  'settings.domain.removed':
    'Готово: домейнът е премахнат. Сега изтрийте записите му в Cloudflare (DNS > Records), за да не може по-късно името да води към адрес, който сървърът вече няма.',
  'settings.domain.removedFlyKept':
    'Готово: сървърът вече не обслужва сайта на домейна. Fly.io не можа да бъде достигнат, за да се изтрият сертификатите на домейна; те не струват нищо и могат да бъдат изтрити по-късно в таблото на Fly.io. Сега изтрийте записите на домейна в Cloudflare (DNS > Records), за да не може по-късно името да води към адрес, който сървърът вече няма.',
  // Trouble (notAnswering is announced politely while the server restarts: the card keeps its last view)
  'settings.domain.notAnswering': 'Сървърът не отговаря в момента; картата продължава да пита.',
  'settings.domain.flyUnavailable': 'Fly.io не отговори, затова състоянието по-долу може да е остаряло. Картата продължава да пита.',
  'settings.domain.flyChanged':
    'Fly.io отговори по начин, който този сървър не познава, затова картата не може да добавя или изтрива сертификати в момента. Домейн, който работи, продължава да работи (вижте наръчника за поддръжка).',
};
export default messages;
