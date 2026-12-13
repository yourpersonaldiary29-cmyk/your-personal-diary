/** ru - settings messages. Keys are prefixed 'settings.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Language card (src/pages/settings/LanguageSection.tsx, src/context/LanguageContext.tsx)
  'settings.language.title': 'Язык',
  'settings.language.label': 'Язык интерфейса',
  'settings.language.hint':
    'Весь дневник сразу переключится на выбранный язык. До входа выбор хранится на этом устройстве, после входа - сохраняется в вашем аккаунте.',
  'settings.language.changed': 'Язык изменён: {language}',
  'settings.language.saveFailed': 'Язык изменён на этом устройстве, но сохранить его в аккаунте не удалось.',

  // Page titles (src/pages/SettingsPage.tsx, BackupPage.tsx)
  'settings.title': 'Настройки',
  'settings.backup.pageTitle': 'Резервное копирование, восстановление и экспорт',
  'settings.actionCancelled': 'Операция отменена.',

  // Account card (src/pages/settings/AccountSection.tsx, ProfileEditor.tsx, ChangePasswordDialog.tsx)
  'settings.account.title': 'Аккаунт',
  'settings.account.anonymousText':
    'Настройки аккаунта, безопасности, напоминаний и данных доступны после входа. Настройки отображения сохраняются на этом устройстве и без аккаунта.',
  'settings.account.setEmail': 'Указать',
  'settings.account.setEmailTitle': 'Адрес электронной почты',
  'settings.account.emailSaved': 'Адрес электронной почты сохранён.',
  'settings.account.editDetails': 'Изменить данные',
  'settings.account.editDetailsHint': 'Имя также используется в приветствии в верхней части дневника.',
  'settings.account.emailPassword': 'Пароль вашего аккаунта',
  'settings.account.emailPasswordHint': 'Нужен, чтобы изменить адрес электронной почты: на него приходят письма для сброса пароля.',
  'settings.account.profileSaved': 'Ваши данные сохранены.',
  'settings.account.noChanges': 'Ничего не изменилось.',
  'settings.account.changePassword': 'Сменить пароль',
  'settings.account.logout': 'Выйти',
  'settings.account.logoutQuestion': 'Выйти из дневника? Чтобы вернуться, нужно будет ввести имя пользователя и пароль.',
  'settings.account.oldPassword': 'Текущий пароль',
  'settings.account.newPassword': 'Новый пароль',
  'settings.account.confirmNewPassword': 'Подтверждение нового пароля',
  'settings.account.newPasswordHint': 'Не менее {min} символов, буквы и цифры',
  'settings.account.passwordChanged': 'Пароль успешно изменён',
  'settings.account.wrongOldPassword': 'Текущий пароль неверен. Попробуйте ещё раз.',
  'settings.account.passwordChangeHint': 'При смене пароля дневник шифруется заново, а на всех других устройствах выполняется выход.',
  // Account ID row (hosted server only): the server owner copies it to turn the owner cards on.
  'settings.account.accountId': 'ID аккаунта',
  'settings.account.copyAccountId': 'Копировать ID аккаунта',
  'settings.account.accountIdCopied': 'ID аккаунта скопирован',
  'settings.account.accountIdCopyFailed': 'Не удалось скопировать. Выделите ID аккаунта и скопируйте его вручную.',
  'settings.account.accountIdHint': 'Он нужен только владельцу сервера, чтобы включить разделы владельца.',

  // Connected devices (src/pages/settings/SessionsList.tsx)
  'settings.devices.title': 'Подключённые устройства',
  'settings.devices.hint':
    'Все устройства, на которых сейчас выполнен вход в этот аккаунт. При отключении устройства его сеанс сразу завершается.',
  'settings.devices.current': 'Это устройство',
  'settings.devices.remembered': 'Запомнить меня',
  'settings.devices.unknown': 'Устройство без названия',
  'settings.devices.connectedAt': 'Вход выполнен',
  'settings.devices.lastSeen': 'Последняя активность',
  'settings.devices.revoke': 'Отключить',
  'settings.devices.revokeName': 'Отключить {device}',
  'settings.devices.none': 'Нет подключённых устройств.',
  'settings.devices.revoked': 'Устройство «{device}» отключено.',

  // Display card (src/pages/settings/DisplaySection.tsx)
  'settings.display.title': 'Отображение',
  'settings.display.theme': 'Тема',
  'settings.display.themeOption.system': 'Как в системе',
  'settings.display.themeOption.light': 'Светлая',
  'settings.display.themeOption.dark': 'Тёмная',
  'settings.display.themeOption.highContrast': 'Высокая контрастность',
  'settings.display.themeChanged': 'Тема изменена: {label}',
  'settings.display.fontScale': 'Размер текста',
  'settings.display.fontScaleOption.small': 'Мелкий ({percent}%)',
  'settings.display.fontScaleOption.normal': 'Обычный ({percent}%)',
  'settings.display.fontScaleOption.large': 'Крупный ({percent}%)',
  'settings.display.fontScaleOption.veryLarge': 'Очень крупный ({percent}%)',
  'settings.display.fontScaleOption.huge': 'Огромный ({percent}%)',
  'settings.display.fontScaleOption.custom': 'Свой ({percent}%)',
  'settings.display.fontScaleChanged': 'Размер текста изменён: {label}',
  'settings.display.reduceMotion': 'Уменьшить движение',
  'settings.display.reduceMotionHint': 'Отключает анимации и переходы в интерфейсе.',
  'settings.display.reduceMotionOn': 'Уменьшение движения включено.',
  'settings.display.reduceMotionOff': 'Уменьшение движения выключено.',
  'settings.display.firstDayOfWeek': 'Первый день недели',
  'settings.display.sunday': 'Воскресенье',
  'settings.display.monday': 'Понедельник',
  'settings.display.firstDayChanged': 'Первый день недели: {label}.',
  'settings.display.anonymousHint': 'Настройки хранятся в этом браузере. После входа они сохранятся в вашем аккаунте.',

  // Security card (src/pages/settings/SecuritySection.tsx)
  'settings.security.title': 'Безопасность',
  'settings.security.autoLock': 'Автоблокировка при бездействии',
  'settings.security.autoLockHint':
    'По истечении выбранного времени дневник покажет экран блокировки и запросит пароль. Вход при этом сохраняется.',
  'settings.security.autoLockOff': 'Выключена',
  'settings.security.autoLockChanged': 'Автоблокировка: {label}',
  'settings.security.lockNow': 'Заблокировать сейчас',
  'settings.security.lockNowHint': 'Заблокировать дневник можно в любой момент сочетанием Ctrl+L.',

  // Reminders card (src/pages/settings/RemindersSection.tsx)
  'settings.reminders.title': 'Напоминания',
  'settings.reminders.enabled': 'Показывать напоминания',
  'settings.reminders.hint':
    'Напоминания - это только локальные уведомления на компьютере или в браузере, где открыт дневник. Ничего никуда не отправляется.',
  'settings.reminders.hintPhone':
    'На этом телефоне напоминание приходит как уведомление, даже при закрытом приложении. Напоминания создаются на самом телефоне; ничего никуда не отправляется.',
  'settings.reminders.explanation':
    'Время напоминания о привычке задаётся на странице привычек, а напоминание о событии - в самом событии в календаре. Пока этот параметр выключен, напоминания не показываются.',
  'settings.reminders.on': 'Напоминания включены.',
  'settings.reminders.off': 'Напоминания выключены.',
  'settings.reminders.habitsLink': 'Перейти к привычкам',

  // Privacy card (src/pages/settings/PrivacySection.tsx)
  // Link to the privacy policy page of the diary server (src/components/legal/PrivacyPolicyLink.tsx)
  'settings.privacy.policyLink': 'Политика конфиденциальности',
  'settings.privacy.termsLink': 'Условия использования',
  'settings.privacy.title': 'Конфиденциальность',
  'settings.privacy.offlineLabel': 'Автономный режим конфиденциальности',
  'settings.privacy.offlineHint':
    'Когда режим включён, приложение не открывает никаких сетевых подключений, кроме подключения к собственному локальному серверу. Выключайте его, только если пользуетесь удалённым доступом.',
  'settings.privacy.offlineOn': 'Автономный режим конфиденциальности включён.',
  'settings.privacy.offlineOff': 'Автономный режим конфиденциальности выключен.',
  // Data card (src/pages/settings/DataSection.tsx)
  'settings.data.title': 'Данные',
  'settings.data.reassurance': 'Данные вашего дневника хранятся в вашем личном аккаунте и защищены сквозным шифрованием.',
  'settings.data.seedDemo': 'Загрузить пример данных',
  'settings.data.seedDemoTitle': 'Загрузка примера данных',
  'settings.data.seedDemoMessage':
    'Сейчас дневник пуст. Будут созданы вымышленные записи и привычки примерно за {days} дней, чтобы вы могли познакомиться с наблюдениями, статистикой и поиском. Их можно изменять и удалять, как любые другие записи.',
  'settings.data.seedDemoConfirm': 'Загрузить',
  'settings.data.seedDemoDone':
    'Загружено: {entries, plural, one {# запись} few {# записи} many {# записей} other {# записи}}, {habits, plural, one {# привычка} few {# привычки} many {# привычек} other {# привычки}} и {logs, plural, one {# отметка привычек} few {# отметки привычек} many {# отметок привычек} other {# отметки привычек}}.',

  // Delete account card - the last card of the page (src/pages/settings/DeleteAccountSection.tsx)
  'settings.deleteAccount.title': 'Удаление аккаунта',
  'settings.deleteAccount.warning':
    'При удалении аккаунт безвозвратно стирается вместе с дневником, привычками, событиями календаря и настройками, а сеансы на всех устройствах завершаются. Восстановить его невозможно. Файлы резервных копий, сохранённые в другом месте, не затрагиваются.',
  'settings.deleteAccount.button': 'Удалить аккаунт',
  'settings.deleteAccount.dialogTitle': 'Удалить аккаунт «{username}»?',
  'settings.deleteAccount.passwordHint': 'Для подтверждения введите пароль аккаунта.',
  'settings.deleteAccount.understand': 'Я понимаю, что это действие нельзя отменить',
  'settings.deleteAccount.confirm': 'Удалить аккаунт навсегда',
  'settings.deleteAccount.done': 'Все данные и аккаунт удалены.',
  'settings.deleteAccount.wrongPassword': 'Неверный пароль. Попробуйте ещё раз.',
  'settings.deleteAccount.ownerRemote':
    'Ваш аккаунт - владелец удалённого доступа на этом компьютере. При его удалении удалённый доступ отключается, а его настройки (адрес и токен DuckDNS, сертификат) стираются; владельцем становится самый старый из оставшихся аккаунтов, который сможет настроить его заново.',
  'settings.deleteAccount.ownerMail':
    'Ваш аккаунт - владелец почты для сброса пароля на этом компьютере. При его удалении отправка писем отключается, а её настройки (аккаунт отправителя и пароль приложения) стираются; владельцем становится самый старый из оставшихся аккаунтов, который сможет настроить её заново.',
  'settings.deleteAccount.ownerBoth':
    'Ваш аккаунт - владелец удалённого доступа и почты для сброса пароля на этом компьютере. При его удалении обе функции отключаются, а их настройки (адрес и токен DuckDNS, сертификат, аккаунт отправителя и пароль приложения) стираются; их владельцем становится самый старый из оставшихся аккаунтов, который сможет настроить их заново.',
  // The owner line on the Your Personal Diary server (hosted mode): its owner is DIARY_OWNER_ID only, and deleting
  // the owner erases the mail settings and the addresses chosen for the website (the address written on it and the
  // address of its "Contact us" form), and promotes nobody (server/src/hosted/owner.ts, server/src/hosted/site-contact.ts,
  // docs/API.md "בעלות"). It names the page exactly as its title: "Owner settings" (shell.route.ownerSettings). A
  // connected domain is not bound to the owner account, so it keeps working (docs/server-tasks/OWNER-PAGE.md, decision
  // I.17); if the Domain card waits for a later version, the sentence "A connected domain keeps working." is left out.
  'settings.deleteAccount.ownerHosted':
    'Ваш аккаунт - владелец сервера дневника. При его удалении перестают отправляться письма для сброса пароля для всех аккаунтов и сообщения из формы «Связаться с нами» на сайте, а настройки почты (аккаунт отправителя и пароль приложения) и выбранные вами для сайта адреса стираются, и сайт снова показывает свой исходный адрес. Подключённый домен продолжает работать. Другой аккаунт владельцем не становится, поэтому никто не сможет открыть страницу «Настройки владельца» или подготовить архив сервера. Если вы зарегистрируетесь снова, у нового аккаунта будет новый ID аккаунта, и его нужно будет снова указать на сервере в DIARY_OWNER_ID.',

  // Diagnostics card (src/pages/settings/DiagnosticsSection.tsx, desktop only)
  'settings.diagnostics.title': 'Диагностика',
  'settings.diagnostics.hint':
    'Техническая информация о локальном сервере, работающем в фоне. Пригодится, если что-то не работает.',
  'settings.diagnostics.uiVersion': 'Версия интерфейса',
  'settings.diagnostics.serverVersion': 'Версия сервера',
  'settings.diagnostics.port': 'Порт',
  'settings.diagnostics.lanStatus': 'Доступ по сети',
  'settings.diagnostics.lanOn': 'Включён',
  'settings.diagnostics.lanOff': 'Выключен',
  'settings.diagnostics.startedAt': 'Запущен',
  'settings.diagnostics.showServerLog': 'Показать журнал сервера',
  'settings.diagnostics.hideServerLog': 'Скрыть журнал сервера',
  'settings.diagnostics.serverLog': 'Журнал сервера',
  'settings.diagnostics.serverLogEmpty': 'Журнал сервера пуст.',
  'settings.diagnostics.serverLogLoaded':
    'Журнал сервера загружен: {count, plural, one {# строка} few {# строки} many {# строк} other {# строки}}.',
  'settings.diagnostics.serverLogFailed': 'Не удалось прочитать журнал сервера.',
  'settings.diagnostics.restartServer': 'Перезапустить сервер',
  'settings.diagnostics.restartTitle': 'Перезапуск сервера',
  'settings.diagnostics.restartMessage':
    'Локальный сервер будет закрыт и запущен снова, а интерфейс перезагрузится, чтобы переподключиться к нему. Если флажок «Запомнить меня» не был установлен, возможно, придётся войти снова.',
  'settings.diagnostics.restartConfirm': 'Перезапустить',
  'settings.diagnostics.restarting': 'Сервер перезапускается. Интерфейс сейчас перезагрузится.',
  'settings.diagnostics.restartFailed': 'Не удалось перезапустить сервер.',

  // Data card: phone (LAN) access, desktop only (src/pages/settings/LanAccessSection.tsx)
  'settings.lan.title': 'Доступ с телефона в домашней сети',
  'settings.lan.label': 'Доступ с телефона в домашней сети',
  'settings.lan.hint':
    'Локальный сервер будет доступен и в домашней сети Wi-Fi, чтобы тот же дневник можно было открыть с телефона. Данные не покидают дом.',
  'settings.lan.onlyFromComputer': 'Включить или выключить доступ с телефона можно только на компьютере, где установлен дневник.',
  'settings.lan.enabled': 'Доступ с телефона включён.',
  'settings.lan.disabled': 'Доступ с телефона выключен.',
  'settings.lan.ownerOnly': 'Включать и выключать доступ с телефона может только аккаунт владельца этого компьютера (первый созданный на нём аккаунт).',
  'settings.lan.statusOn': 'Доступ с телефона включён.',
  'settings.lan.statusOff': 'Доступ с телефона выключен.',
  'settings.lan.confirmTitle': 'Включить доступ с телефона',
  'settings.lan.confirmMessage': 'Телефоны и компьютеры в домашней сети смогут открыть страницу входа в дневник. Для подтверждения введите пароль аккаунта.',
  'settings.lan.urlsTitle': 'Адреса для открытия на телефоне',
  'settings.lan.noUrls': 'Сетевой адрес не найден. Убедитесь, что компьютер подключён к Wi-Fi, и попробуйте снова.',
  'settings.lan.copy': 'Копировать',
  'settings.lan.copyName': 'Копировать {url}',
  'settings.lan.copied': 'Адрес {url} скопирован.',
  'settings.lan.copyFailed': 'Не удалось скопировать. Можно выделить адрес и скопировать его вручную.',
  'settings.lan.instructionsTitle': 'Как подключиться с телефона',
  'settings.lan.instructions.sameNetwork': 'Убедитесь, что телефон подключён к той же сети Wi-Fi, что и компьютер.',
  'settings.lan.instructions.openUrl':
    'Откройте один из адресов выше в браузере телефона и войдите с теми же именем пользователя и паролем.',
  'settings.lan.instructions.firewall':
    'При первом подключении брандмауэр Windows может запросить разрешение - разрешите доступ только в частных сетях.',
  'settings.lan.instructions.sameServer':
    'На телефоне видно ровно то же, что и на компьютере, потому что оба работают с одним и тем же локальным сервером.',

  // Backup page: backup card (src/pages/settings/BackupCreateSection.tsx)
  'settings.backup.title': 'Резервная копия',
  'settings.backup.explanation':
    'Файл резервной копии - это зашифрованная копия всего дневника (записи, привычки, события календаря и настройки) в формате .mpd. Храните его в надёжном месте, например на внешнем диске. Без пароля его невозможно открыть.',
  'settings.backup.ownPassword': 'Отдельный пароль для резервной копии',
  'settings.backup.ownPasswordHint':
    'По умолчанию резервная копия шифруется паролем аккаунта. Можно задать другой пароль только для этого файла.',
  'settings.backup.password': 'Пароль резервной копии',
  'settings.backup.passwordConfirm': 'Подтверждение пароля резервной копии',
  'settings.backup.create': 'Создать файл резервной копии',
  'settings.backup.fileFilter': 'Зашифрованный файл резервной копии',
  'settings.backup.created': 'Резервная копия создана: {fileName} ({size}).',

  // Backup page: restore card (src/pages/settings/RestoreSection.tsx)
  'settings.restore.title': 'Восстановление из резервной копии',
  'settings.restore.explanation':
    'При восстановлении текущий дневник заменяется содержимым файла резервной копии. Пароль аккаунта не меняется.',
  'settings.restore.pickFile': 'Выбрать файл резервной копии',
  'settings.restore.fileField': 'Файл резервной копии',
  'settings.restore.fileHint': 'Файл .mpd, созданный на этой странице.',
  'settings.restore.chosenFile': 'Файл',
  'settings.restore.fileSize': 'Размер',
  'settings.restore.fileStatus': 'Состояние',
  'settings.restore.inspecting': 'Проверяем файл…',
  'settings.restore.action': 'Восстановить из резервной копии',
  'settings.restore.confirmTitle': 'Восстановить из резервной копии?',
  'settings.restore.warning':
    'Текущий дневник - все записи, привычки, события календаря и настройки - будет заменён содержимым файла резервной копии. Это действие нельзя отменить. Рекомендуем сначала создать резервную копию текущего дневника.',
  'settings.restore.confirm': 'Восстановить',
  'settings.restore.done':
    'Восстановление завершено: {entries, plural, one {# запись} few {# записи} many {# записей} other {# записи}} и {habits, plural, one {# привычка} few {# привычки} many {# привычек} other {# привычки}}.',
  'settings.restore.needFile': 'Выберите файл резервной копии',
  'settings.restore.invalidFile': 'Выбранный файл не является корректным файлом резервной копии',

  // Backup page: export card (src/pages/settings/ExportSection.tsx)
  'settings.export.title': 'Экспорт',
  'settings.export.explanation':
    'Экспорт создаёт читаемый (незашифрованный) файл с записями - например, для чтения, печати или использования в другой программе. Храните его с соответствующей осторожностью. В форматах TXT, JSON и PDF файл содержит и события календаря.',
  'settings.export.format': 'Формат',
  'settings.export.formatOption.txt': 'TXT - текст',
  'settings.export.formatOption.csv': 'CSV - таблица',
  'settings.export.formatOption.json': 'JSON - все данные',
  'settings.export.formatOption.pdf': 'PDF - документ',
  'settings.export.formatHint.txt': 'Обычный текстовый файл, который откроется на любом компьютере и телефоне',
  'settings.export.formatHint.csv': 'Для открытия в Excel или другой электронной таблице',
  'settings.export.formatHint.json': 'Все поля; подходит для переноса в другую программу',
  'settings.export.formatHint.pdf': 'Оформленный документ для чтения и печати',
  'settings.export.filter.txt': 'Текстовый файл',
  'settings.export.filter.csv': 'Файл CSV',
  'settings.export.filter.json': 'Файл JSON',
  'settings.export.filter.pdf': 'Документ PDF',
  'settings.export.from': 'С даты',
  'settings.export.to': 'По дату',
  'settings.export.rangeHint': 'Оставьте пустым, чтобы экспортировать весь дневник.',
  'settings.export.rangeError': 'Конечная дата должна совпадать с начальной или быть позже неё',
  'settings.export.includeHabits': 'Включить привычки и отметки',
  'settings.export.includeHabitsCsv': 'Файл CSV содержит только записи. Привычки включаются в форматы TXT, JSON и PDF.',
  'settings.export.action': 'Экспортировать',
  'settings.export.done':
    'Экспорт завершён: {count, plural, one {# запись} few {# записи} many {# записей} other {# записи}}.',
  'settings.export.doneWithFile':
    'Экспорт завершён: {count, plural, one {# запись} few {# записи} many {# записей} other {# записи}}. {fileName}',
  'settings.export.downloaded': 'Экспорт завершён. Файл {fileName} скачан.',

  // Remote access card (src/pages/settings/RemoteAccessSection.tsx; the Privacy card's confirmation in PrivacySection.tsx)
  'settings.remote.title': 'Удалённый доступ',
  'settings.remote.intro':
    'Открывайте дневник откуда угодно - с телефона или другого компьютера - по собственному адресу DuckDNS. Дневник остаётся на этом компьютере и ничего не загружается в облако: этот компьютер отвечает по зашифрованному соединению HTTPS.',
  'settings.remote.switchLabel': 'Разрешить доступ из интернета',
  'settings.remote.switchHint':
    "По умолчанию выключено. Пока доступ включён, этот компьютер обращается к DuckDNS (чтобы ваш адрес указывал сюда) и к Let's Encrypt (за сертификатом безопасности), поэтому автономный режим конфиденциальности отключается.",
  'settings.remote.enabled':
    'Удалённый доступ включён. Настройка может занять около двух минут; состояние ниже обновляется само.',
  'settings.remote.disabled': 'Удалённый доступ выключен. Дневник больше нельзя открыть из интернета.',
  'settings.remote.offlineTurnedOff':
    "Автономный режим конфиденциальности выключен, потому что удалённый доступ подключается к DuckDNS и Let's Encrypt.",
  'settings.remote.detailsTitle': 'Параметры подключения',
  'settings.remote.hostname': 'Адрес DuckDNS',
  'settings.remote.hostnameHint': 'Имя, которое вы создали на duckdns.org, например yourpersonaldiary.duckdns.org.',
  'settings.remote.hostnameInvalid':
    'Введите имя DuckDNS, например yourpersonaldiary.duckdns.org (латинские буквы, цифры и дефисы).',
  'settings.remote.token': 'Токен DuckDNS',
  'settings.remote.tokenHint':
    'Отображается в верхней части вашей страницы на duckdns.org после входа. Хранится в зашифрованном виде на этом компьютере и больше не показывается.',
  'settings.remote.tokenSaved': 'Токен сохранён. Оставьте поле пустым, чтобы сохранить его, или введите новый токен для замены.',
  'settings.remote.tokenMissing': 'Введите токен DuckDNS.',
  'settings.remote.tokenInvalid':
    'Токен DuckDNS выглядит так: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx (цифры и латинские буквы от a до f).',
  'settings.remote.showToken': 'Показать токен',
  'settings.remote.publicPort': 'Порт на роутере',
  'settings.remote.publicPortHint':
    'Порт, через который интернет обращается к этому компьютеру. 443 - стандартный порт HTTPS; меняйте его, только если провайдер его блокирует.',
  'settings.remote.portInvalid': 'Введите целое число от 1 до 65535.',
  'settings.remote.upnp': 'Открыть порт на роутере автоматически (UPnP)',
  'settings.remote.upnpHint':
    'Работает с большинством домашних роутеров. Если не получится, в инструкции ниже описано, как открыть порт вручную.',
  'settings.remote.save': 'Сохранить параметры',
  'settings.remote.saved': 'Параметры удалённого доступа сохранены.',
  'settings.remote.test': 'Проверить подключение',
  'settings.remote.testTitle': 'Результаты проверки подключения',
  'settings.remote.testDone': 'Проверка подключения завершена: пройдено проверок - {passed} из {total}.',
  'settings.remote.statusTitle': 'Состояние',
  'settings.remote.busy': 'Идёт настройка удалённого доступа. Это может занять около двух минут; список обновляется сам.',
  'settings.remote.ready': 'Удалённый доступ готов. Адрес вашего дневника: {url}',
  'settings.remote.failed': 'Не удалось настроить удалённый доступ: {message}',
  'settings.remote.lastError': 'Последняя проблема: {message}',
  'settings.remote.nextRetry': 'Следующая автоматическая попытка: {time}.',
  'settings.remote.stepAt': 'Обновлено: {time}',
  'settings.remote.state.idle': 'Не начато',
  'settings.remote.state.running': 'Выполняется',
  'settings.remote.state.ok': 'Готово',
  'settings.remote.state.error': 'Ошибка',
  'settings.remote.state.warning': 'Предупреждение',
  'settings.remote.state.skipped': 'Пропущено',
  'settings.remote.step.duckdns': 'Адрес DuckDNS',
  'settings.remote.step.certificate': "Сертификат безопасности (Let's Encrypt)",
  'settings.remote.step.listener': 'Защищённое соединение (HTTPS)',
  'settings.remote.step.upnp': 'Порт на роутере',
  'settings.remote.check.duckdns': 'Обновление DuckDNS',
  'settings.remote.check.upnp': 'Роутер (UPnP)',
  'settings.remote.check.dns': 'Поиск адреса (DNS)',
  'settings.remote.check.https': 'Соединение HTTPS',
  'settings.remote.publicIp': 'Внешний IP-адрес',
  'settings.remote.unknown': 'Неизвестно',
  'settings.remote.certificate': 'Сертификат',
  'settings.remote.certificateValid':
    'Действителен до {date} ({days, plural, one {остался # день} few {осталось # дня} many {осталось # дней} other {осталось # дня}}), издатель: {issuer}. Продлевается автоматически.',
  'settings.remote.certificateStaging':
    "Это тестовый сертификат (Let's Encrypt staging); браузеры будут показывать о нём предупреждение.",
  'settings.remote.noCertificate': 'Сертификата пока нет.',
  'settings.remote.renew': 'Продлить сертификат',
  'settings.remote.renewStarted': 'Продление сертификата запущено. Это может занять около двух минут.',
  'settings.remote.urlTitle': 'Адрес вашего дневника',
  'settings.remote.urlHint':
    'Откройте этот адрес на телефоне или на любом компьютере и войдите со своими именем пользователя и паролем.',
  'settings.remote.noUrl': 'Адрес появится здесь, когда защищённое соединение будет готово.',
  'settings.remote.qrLabel': 'QR-код адреса {url}',
  'settings.remote.qrHint': 'Отсканируйте код камерой телефона, чтобы открыть адрес.',
  'settings.remote.instructionsTitle': 'Как это работает и что нужно',
  'settings.remote.instructions.account':
    'Создайте бесплатный аккаунт на duckdns.org, добавьте имя (например, yourpersonaldiary) и скопируйте токен, показанный на странице.',
  'settings.remote.instructions.enter':
    'Введите имя и токен выше, отметьте «Разрешить доступ из интернета», введите пароль аккаунта и нажмите «Сохранить параметры».',
  'settings.remote.instructions.firstCertificate':
    'Получение первого сертификата может занять около двух минут. Список состояний обновляется сам.',
  'settings.remote.instructions.keepOn':
    'Не выключайте компьютер и не закрывайте приложение дневника: дневник доступен, только пока работают оба.',
  'settings.remote.instructions.manualForward':
    'Если порт на роутере не удаётся открыть автоматически, откройте настройки роутера и перенаправьте внешний порт {publicPort} (TCP) на адрес этого компьютера {ip}, порт {port}.',
  'settings.remote.instructions.manualForwardNoIp':
    'Если порт на роутере не удаётся открыть автоматически, откройте настройки роутера и перенаправьте внешний порт {publicPort} (TCP) на этот компьютер (его адрес в домашней сети), порт {port}.',
  'settings.remote.instructions.signIn':
    'На телефоне откройте адрес и войдите со своими именем пользователя и паролем - всё, что вы написали, будет там.',
  'settings.remote.instructions.firewall':
    'Если брандмауэр Windows спросит, разрешить ли diary-server.exe (часть Your Personal Diary), разрешите (может понадобиться подтверждение администратора). Иначе подключения из интернета будут заблокированы.',
  'settings.remote.instructions.atHome':
    'Дома, в той же сети, интернет-адрес может не открываться (многие роутеры этого не поддерживают). В этом случае используйте «Доступ с телефона в домашней сети».',
  'settings.remote.privacyNote':
    "Конфиденциальность: ваши записи остаются на этом компьютере и передаются, в зашифрованном виде, только на устройства, с которых вы входите. DuckDNS узнаёт внешний IP-адрес этого компьютера, а Let's Encrypt - имя вашего адреса. Любой, кто знает адрес, может открыть страницу входа, поэтому используйте надёжный пароль; после нескольких неверных попыток вход с других устройств блокируется на 15 минут (с этого компьютера войти можно всегда). Создавать новые аккаунты через интернет нельзя.",
  'settings.remote.offlineConflictTitle': 'Включить автономный режим конфиденциальности?',
  'settings.remote.offlineConflictMessage':
    "Автономный режим конфиденциальности не допускает подключений, необходимых для удалённого доступа (DuckDNS и Let's Encrypt). Его включение также выключит удалённый доступ, и дневник больше нельзя будет открыть из интернета.",
  'settings.remote.offlineConflictConfirm': 'Выключить удалённый доступ',
  'settings.remote.disabledByOffline': 'Удалённый доступ выключен.',
  'settings.remote.offlineConflictPassword': 'Введите пароль аккаунта, чтобы выключить удалённый доступ.',
  // Ownership and the locked card (only the account that set remote access up can view or change it).
  'settings.remote.ownerNote':
    'Просматривать и изменять эти настройки может только ваш аккаунт. Другие аккаунты на этом компьютере этот раздел не видят.',
  'settings.remote.setupOwnerNote':
    'Аккаунт, который сохранит эти настройки, станет единственным аккаунтом на этом компьютере, которому доступны их просмотр и изменение.',
  'settings.remote.currentTitle': 'Текущие настройки',
  'settings.remote.summary.state': 'Удалённый доступ',
  'settings.remote.summary.on': 'Включён',
  'settings.remote.summary.off': 'Выключен',
  'settings.remote.summary.tokenSaved': 'Сохранён (зашифрован, не показывается)',
  'settings.remote.summary.upnp': 'Открытие порта на роутере',
  'settings.remote.summary.upnpAuto': 'Автоматически (UPnP)',
  'settings.remote.summary.upnpManual': 'Вручную, в настройках роутера',
  'settings.remote.lockedHint':
    'Настройки заблокированы. Чтобы изменить их, нажмите «Изменить настройки» и введите пароль аккаунта.',
  'settings.remote.change': 'Изменить настройки',
  'settings.remote.unlockTitle': 'Изменение настроек удалённого доступа',
  'settings.remote.unlockMessage':
    'Чтобы защитить ваш дневник, введите пароль аккаунта, прежде чем менять, где и как его можно открыть из интернета.',
  'settings.remote.unlocked': 'Настройки открыты для изменения. Измените параметры и нажмите «Сохранить параметры».',
  'settings.remote.editCancelled': 'Изменения не внесены. Настройки снова заблокированы.',
  'settings.remote.savedLocked': 'Параметры удалённого доступа сохранены и снова заблокированы.',
  'settings.remote.password': 'Пароль вашего аккаунта',
  'settings.remote.passwordHint':
    'Нужен для сохранения. После этого просматривать и изменять удалённый доступ сможет только этот аккаунт.',
  'settings.remote.passwordMissing': 'Введите пароль аккаунта.',
  'settings.remote.wrongPassword': 'Неверный пароль.',
  // E-mail for password reset (src/pages/settings/MailSection.tsx; owner-only, locked after setup, like remote access).
  'settings.mail.title': 'Почта для сброса пароля',
  'settings.mail.intro':
    'Если кто-то забудет пароль, дневник пришлёт ему по почте ссылку и код для выбора нового. Для этого дневнику нужен почтовый аккаунт, с которого он будет отправлять письма, например адрес Gmail, созданный специально для дневника.',
  'settings.mail.ownerNote':
    'Просматривать и изменять эти настройки может только ваш аккаунт. Другие аккаунты на этом компьютере этот раздел не видят.',
  // The Mail card on a hosted server (MailSettingsView.hostedRule; docs/server-tasks/OWNER-PAGE.md B.13): one of these
  // two paragraphs, right after the owner note. Translator note: {address} is the website's original address (an
  // e-mail address, shown left to right): keep it at the end, after the colon.
  'settings.mail.hostedRule':
    'О каждом изменении здесь сообщается письмом на адрес вашего аккаунта и на исходный адрес сайта. На этом сервере почта отправляется только через Gmail и только с исходного адреса сайта: {address}',
  // The same, when the release has no original address (only the Gmail rule applies)
  'settings.mail.hostedRuleGmail':
    'На этом сервере почта отправляется только через Gmail. О каждом изменении здесь сообщается письмом на адрес вашего аккаунта.',
  'settings.mail.setupOwnerNote':
    'Аккаунт, который сохранит эти настройки, станет единственным аккаунтом на этом компьютере, которому доступны их просмотр и изменение.',
  'settings.mail.switchLabel': 'Отправлять письма для сброса пароля',
  'settings.mail.switchHint':
    'Пока эта функция включена, дневник подключается к почтовому серверу только для отправки писем для сброса пароля и тестовых писем.',
  'settings.mail.detailsTitle': 'Аккаунт отправителя',
  'settings.mail.address': 'Адрес Gmail',
  'settings.mail.addressHint': 'Письма отправляются с этого адреса от имени «Your Personal Diary».',
  'settings.mail.addressInvalid': 'Введите правильный адрес электронной почты.',
  'settings.mail.appPassword': 'Пароль приложения',
  'settings.mail.appPasswordHint':
    'Пароль приложения из 16 букв, который Google создал для дневника, а не ваш обычный пароль Gmail. Пробелы не важны.',
  'settings.mail.appPasswordSaved':
    'Пароль приложения сохранён (зашифрован, не показывается). Оставьте поле пустым, чтобы сохранить его.',
  'settings.mail.appPasswordMissing': 'Введите пароль приложения.',
  'settings.mail.appPasswordGmail':
    'Пароль приложения Gmail состоит из 16 букв. Ваш обычный пароль Gmail здесь не подойдёт.',
  'settings.mail.advanced': 'Дополнительно: почтовый сервер',
  'settings.mail.host': 'Сервер исходящей почты (SMTP)',
  'settings.mail.hostHint': 'Для Gmail: smtp.gmail.com',
  'settings.mail.hostInvalid': 'Введите имя почтового сервера, например smtp.gmail.com.',
  'settings.mail.port': 'Порт',
  'settings.mail.portHint': '465 с SSL/TLS, 587 со STARTTLS',
  'settings.mail.portInvalid': 'Введите номер порта от 1 до 65535.',
  'settings.mail.security': 'Шифрование',
  'settings.mail.security.tls': 'SSL/TLS (обычно порт 465)',
  'settings.mail.security.starttls': 'STARTTLS (обычно порт 587)',
  'settings.mail.password': 'Пароль вашего аккаунта',
  'settings.mail.passwordHint':
    'Пароль вашего аккаунта в дневнике. Нужен для сохранения; после этого просматривать и изменять эти настройки сможет только этот аккаунт.',
  'settings.mail.passwordMissing': 'Введите пароль аккаунта.',
  'settings.mail.wrongPassword': 'Неверный пароль.',
  'settings.mail.saved': 'Настройки почты сохранены.',
  'settings.mail.savedLocked': 'Настройки почты сохранены и заблокированы.',
  'settings.mail.enabled':
    'Отправка писем для сброса пароля включена. Чтобы проверить её, нажмите «Отправить тестовое письмо».',
  'settings.mail.disabled': 'Отправка писем для сброса пароля выключена.',
  'settings.mail.notReady':
    'Письма пока нельзя отправлять: данные заполнены не полностью. Чтобы дополнить их, нажмите «Изменить настройки».',
  'settings.mail.currentTitle': 'Текущие настройки',
  'settings.mail.summary.state': 'Отправка писем для сброса пароля',
  'settings.mail.summary.on': 'Включена',
  'settings.mail.summary.off': 'Выключена',
  'settings.mail.summary.address': 'Отправитель',
  'settings.mail.summary.appPassword': 'Пароль приложения',
  'settings.mail.summary.appPasswordSaved': 'Сохранён (зашифрован, не показывается)',
  'settings.mail.summary.server': 'Почтовый сервер',
  'settings.mail.summary.serverValue': '{host}, порт {port}, {security}',
  'settings.mail.lockedHint':
    'Настройки заблокированы. Чтобы изменить их, нажмите «Изменить настройки» и введите пароль аккаунта.',
  'settings.mail.change': 'Изменить настройки',
  'settings.mail.unlockTitle': 'Изменение настроек почты',
  'settings.mail.unlockMessage':
    'Чтобы защитить ваш дневник, введите пароль аккаунта, прежде чем менять аккаунт, с которого дневник отправляет письма.',
  'settings.mail.unlocked': 'Настройки открыты для изменения. Измените параметры и нажмите «Сохранить параметры».',
  'settings.mail.editCancelled': 'Изменения не внесены. Настройки снова заблокированы.',
  'settings.mail.test': 'Отправить тестовое письмо',
  'settings.mail.testHint': 'Отправляет короткое письмо на ваш собственный адрес: {email}.',
  'settings.mail.testNoEmail':
    'У вашего аккаунта пока нет адреса электронной почты. Чтобы получить тестовое письмо, добавьте адрес в разделе «Настройки > Аккаунт».',
  'settings.mail.testSent': 'Тестовое письмо отправлено на {email}. Проверьте входящие (и папку «Спам»).',
  'settings.mail.testFailed': 'Не удалось отправить тестовое письмо. {message}',
  'settings.mail.instructionsTitle': 'Как получить пароль приложения Gmail',
  'settings.mail.instructions.signIn':
    'Войдите на myaccount.google.com в аккаунт Gmail, с которого дневник будет отправлять письма.',
  'settings.mail.instructions.twoStep':
    'Откройте раздел «Безопасность» и включите двухэтапную аутентификацию. Google выдаёт пароли приложений только аккаунтам с двухэтапной аутентификацией.',
  'settings.mail.instructions.create':
    'Откройте myaccount.google.com/apppasswords (или найдите «Пароли приложений» в аккаунте Google), введите название, например «Your Personal Diary», и нажмите «Создать».',
  'settings.mail.instructions.copy':
    'Google один раз покажет пароль из 16 букв. Введите его здесь в поле «Пароль приложения» (пробелы не важны), введите пароль своего аккаунта и нажмите «Сохранить».',
  'settings.mail.instructions.test': 'Нажмите «Отправить тестовое письмо» и проверьте, что оно пришло во входящие.',
  'settings.mail.whyAppPassword':
    'Зачем пароль приложения? Google не принимает обычный пароль Gmail от почтовых программ, поэтому здесь он не работает. Пароль приложения подходит только для почты, и его можно в любой момент отозвать в аккаунте Google.',
  'settings.mail.privacyNote':
    'Пароль приложения хранится на этом компьютере в зашифрованном виде и больше никогда не показывается. Письма содержат только ссылку и код для сброса, но ничего из вашего дневника.',

  // Your Personal Diary server (src/pages/settings/PrivacySection.tsx; the published apps, the web UI it serves)
  'settings.hosted.reassurance': 'Ваш дневник хранится на сервере Your Personal Diary и зашифрован вашим паролем.',
  'settings.hosted.serverAddress': 'Сервер дневника: {host}',
  'settings.hosted.offlineHint': 'Когда режим включён, приложение не открывает никаких сетевых подключений, кроме подключения к серверу дневника.',
  // Server card (src/pages/settings/ServerSection.tsx): hosted server, its owner only (docs/android-tasks/SERVER-CARD.md)
  'settings.server.title': 'Сервер',
  'settings.server.intro': 'Состояние сервера Your Personal Diary. Эту карточку видите только вы как владелец.',
  'settings.server.refresh': 'Обновить',
  'settings.server.refreshed': 'Состояние сервера обновлено.',
  'settings.server.version': 'Версия',
  'settings.server.uptime': 'Время работы',
  'settings.server.accounts': 'Аккаунты',
  'settings.server.accountsValue': '{count} (максимум {max})',
  'settings.server.registrations': 'Новые аккаунты за последние 24 часа',
  'settings.server.disk': 'Диск',
  'settings.server.diskValue': 'занято {used}, свободно {free} ({percent})',
  'settings.server.diskLow':
    'На диске свободно только {percent}. Скоро увеличьте диск («Размер диска», ниже): когда диск заполнится, изменения больше нельзя будет сохранить.',
  // "Enough for" row (ServerStatus.capacity, 2026-11-13): {count} picks the plural form; {users}, {atQuota} and {max} arrive formatted with the grouping of the language
  'settings.server.capacity': 'Вместимость',
  'settings.server.capacityValue':
    'Примерно {count, plural, one {{users} пользователь} few {{users} пользователя} many {{users} пользователей} other {{users} пользователя}} (при ежедневных записях в течение двух-трёх лет); не меньше {atQuota}, даже если каждый дневник заполнит свою квоту {quota}',
  'settings.server.capacityValueNoQuota':
    'Примерно {count, plural, one {{users} пользователь} few {{users} пользователя} many {{users} пользователей} other {{users} пользователя}} (при ежедневных записях в течение двух-трёх лет)',
  'settings.server.capacityHint':
    'Как это считается: каждый аккаунт занимает на диске примерно в {copies, plural, one {# раз} few {# раза} many {# раз} other {# раза}} больше места, чем его дневник (сам дневник и его страховочная копия, и оба ещё раз в каждом из двух архивов сервера), {percent} диска остаётся свободным, а каждый дневник засчитывается как {size}. Сейчас средний дневник занимает {average}.',
  'settings.server.capacityHintNoDiaries':
    'Как это считается: каждый аккаунт занимает на диске примерно в {copies, plural, one {# раз} few {# раза} many {# раз} other {# раза}} больше места, чем его дневник (сам дневник и его страховочная копия, и оба ещё раз в каждом из двух архивов сервера), {percent} диска остаётся свободным, а каждый дневник засчитывается как {size}. Дневников пока нет.',
  'settings.server.capacityNote':
    'Лимит аккаунтов ({max}) выше этой оценки. Прежде чем число аккаунтов приблизится к оценке, увеличьте диск («Размер диска», ниже) или уменьшите DIARY_MAX_ACCOUNTS (см. руководство по эксплуатации).',
  'settings.server.storage': 'Сохранение на диск',
  'settings.server.storageOk': 'В порядке',
  'settings.server.storageFailed': 'Не в порядке - сохранение не удаётся',
  'settings.server.storageAlert':
    'Сейчас сервер не может сохранять изменения на свой диск. Проверьте свободное место и журнал (см. руководство по эксплуатации).',
  'settings.server.lastSave': 'Последнее успешное сохранение',
  'settings.server.noSaveYet': 'Не было с момента запуска сервера',
  'settings.server.memory': 'Используемая память',
  'settings.server.gigabytes': '{value} ГБ',
  'settings.server.lastArchive': 'Последний архив сервера',
  'settings.server.noArchive': 'Пока нет',
  'settings.server.archiveDueNone': 'Архива сервера пока нет. Подготовьте его ниже и скачайте на свой компьютер.',
  'settings.server.archiveDueOld': 'Последнему архиву сервера больше {days} дней. Подготовьте новый ниже и скачайте его на свой компьютер.',
  'settings.server.archive.title': 'Архив сервера',
  'settings.server.archive.intro':
    'Зашифрованная копия всех данных на сервере, чтобы восстановить его после аварии. Она записывается на диск сервера, где хранятся 2 самых новых архива; затем вы скачиваете её на свой компьютер командой в собственном окне PowerShell. Скачать её через сайт или приложение невозможно.',
  'settings.server.archive.listTitle': 'Архивы на сервере',
  'settings.server.archive.created': 'Подготовлен',
  'settings.server.archive.size': 'Размер',
  'settings.server.archive.download': 'Команда скачивания',
  'settings.server.archive.check': 'Команда проверки',
  'settings.server.archive.copyDownload': 'Копировать команду скачивания',
  'settings.server.archive.copyCheck': 'Копировать команду проверки',
  'settings.server.archive.copied': 'Команда скопирована.',
  'settings.server.archive.copyFailed': 'Не удалось скопировать. Выделите команду и скопируйте её вручную.',
  'settings.server.archive.stepsTitle': 'Как скачать архив',
  'settings.server.archive.step.open': 'На своём компьютере откройте PowerShell в папке, где хотите хранить файл.',
  'settings.server.archive.step.download': 'Вставьте команду скачивания и нажмите Enter.',
  'settings.server.archive.step.check':
    'Вставьте команду проверки и нажмите Enter. Она должна вывести True; если нет, скачайте файл снова.',
  'settings.server.archive.step.keep': 'Храните файл офлайн (например, на внешнем диске), а парольную фразу - в другом надёжном месте.',
  'settings.server.archive.prepare': 'Подготовить архив сервера',
  'settings.server.archive.formTitle': 'Подготовка нового архива',
  'settings.server.archive.password': 'Пароль вашего аккаунта',
  'settings.server.archive.passphrase': 'Парольная фраза архива',
  'settings.server.archive.passphraseHint': 'Не менее {min} символов. Не пароль аккаунта - выберите отдельную фразу и запишите её.',
  'settings.server.archive.passphraseRepeat': 'Парольная фраза архива ещё раз',
  'settings.server.archive.passphraseWarning': 'Парольная фраза нужна для восстановления архива, и восстановить её саму невозможно.',
  'settings.server.archive.passwordMissing': 'Введите пароль аккаунта.',
  'settings.server.archive.passphraseShort': 'Парольная фраза архива должна содержать не менее {min} символов.',
  'settings.server.archive.passphraseLong': 'Парольная фраза архива может содержать не более {max} символов.',
  'settings.server.archive.passphraseMismatch': 'Парольные фразы не совпадают.',
  'settings.server.archive.submit': 'Подготовить архив',
  'settings.server.archive.preparing': 'Архив готовится. Это может занять минуту - не закрывайте эту страницу.',
  'settings.server.archive.ready': 'Архив {name} ({size}) готов. Скачайте его сейчас командой ниже.',
  'settings.server.archive.busy': 'Сейчас готовится архив.',
  'settings.server.archive.nextAt': 'Следующий архив можно подготовить с {time}.',
  // Deletion request by e-mail (src/pages/settings/DeletionRequest.tsx, docs/android-tasks/ADMIN-TOOL.md item 3): the card builds two commands and sends nothing
  'settings.server.deletion.title': 'Запрос на удаление по электронной почте',
  'settings.server.deletion.intro':
    'Для того, кто не может войти и просит по электронной почте удалить свой аккаунт. Само приложение не может искать или удалять аккаунты: введите здесь адрес, и карточка составит две команды для PowerShell на вашем компьютере, которые работают только с вашим входом в Fly. Ничего из введённого здесь никуда не отправляется.',
  'settings.server.deletion.check': 'Убедитесь, что запрос пришёл с адреса, указанного в аккаунте.',
  'settings.server.deletion.email': 'Адрес эл. почты автора запроса',
  'settings.server.deletion.waiting': 'Команды появятся здесь, как только вы введёте полный адрес электронной почты.',
  'settings.server.deletion.encoded':
    'В этом адресе есть символы, которые PowerShell изменил бы, поэтому команды передают его в закодированном виде (b64:...); инструмент его раскодирует.',
  'settings.server.deletion.find': 'Шаг 1: найти аккаунт',
  'settings.server.deletion.findHint':
    'Вставьте её в PowerShell и нажмите Enter. Она ничего не меняет: показывает имя пользователя аккаунта, адрес эл. почты, дату регистрации и размер дневника.',
  'settings.server.deletion.copyFind': 'Копировать команду поиска',
  'settings.server.deletion.username': 'Имя пользователя, показанное командой поиска',
  'settings.server.deletion.usernameHint': 'Введите его точно так, как оно показано; под ним появится команда удаления.',
  'settings.server.deletion.usernameInvalid':
    'Это не имя пользователя: имя пользователя состоит из 3–32 букв, цифр, точек, дефисов или подчёркиваний.',
  'settings.server.deletion.delete': 'Шаг 2: удалить аккаунт',
  'settings.server.deletion.deleteHint':
    'Запускайте её только после проверки адреса. Она безвозвратно удаляет аккаунт и его дневник; отменить это нельзя. Запишите в свой журнал дату, которую она выведет.',
  'settings.server.deletion.copyDelete': 'Копировать команду удаления',
  // Files on the Downloads page, the e-mail lines and Disk size in the Server card (ServerDownloads.tsx, ServerDisk.tsx)
  'settings.server.downloads.title': 'Файлы на странице «Загрузки»',
  'settings.server.downloads.intro':
    'Установочные файлы, которые страница «Загрузки» на сайте предлагает для каждой системы, начиная с самой новой версии: и пришедшие с обновлением сервера, и загруженные вами здесь.',
  'settings.server.downloads.platform': 'Система',
  'settings.server.downloads.platform.windows': 'Windows',
  'settings.server.downloads.platform.android': 'Android',
  'settings.server.downloads.platform.mac': 'Mac',
  'settings.server.downloads.version': 'Версия',
  'settings.server.downloads.size': 'Размер',
  'settings.server.downloads.date': 'Дата',
  'settings.server.downloads.source': 'Откуда',
  'settings.server.downloads.source.image': 'Пришёл с обновлением сервера',
  'settings.server.downloads.source.uploaded': 'Загружен здесь',
  'settings.server.downloads.empty': 'Для этой системы пока нет файла.',
  'settings.server.downloads.remove': 'Удалить',
  'settings.server.downloads.removeName': 'Удалить версию {version} для {platform}',
  'settings.server.downloads.removeTitle': 'Удалить версию {version} для {platform}?',
  'settings.server.downloads.removeUploaded': 'Файл {file} удаляется с сервера и больше не предлагается на странице «Загрузки».',
  'settings.server.downloads.removeImage':
    'Файл {file} пришёл с обновлением сервера. Он больше не будет предлагаться на странице «Загрузки», в том числе после следующих обновлений сервера.',
  'settings.server.downloads.removeAgain': 'Позже эту версию можно опубликовать снова через «Опубликовать новую версию».',
  'settings.server.downloads.removed': 'Версия {version} для {platform} удалена со страницы «Загрузки».',
  'settings.server.downloads.removeLast':
    'Это единственный файл для {platform}. После его удаления страница «Загрузки» не будет предлагать установочный файл для {platform}, пока не будет опубликован новый. Удалённые ранее версии не вернутся.',
  'settings.server.downloads.removedLast': 'Теперь страница «Загрузки» не предлагает установочный файл для {platform}, пока не будет опубликован новый.',
  'settings.server.downloads.emailNotConfigured':
    'При публикации или удалении файла письмо не отправляется: отправка почты не настроена (карточка «Почта для сброса пароля»).',
  'settings.server.downloads.emailNoAddress':
    'При публикации или удалении файла письмо не отправляется: у вашего аккаунта нет адреса электронной почты (раздел «Настройки > Аккаунт»).',
  'settings.server.downloads.publishTitle': 'Опубликовать новую версию',
  'settings.server.downloads.publishIntro':
    'Сервер даёт файлу публичное имя и проверяет, что это действительно установочный файл для выбранной системы, прежде чем страница «Загрузки» начнёт его предлагать.',
  'settings.server.downloads.limits': 'Не менее {minMb} МБ и не более {maxMb} МБ на файл. Загрузок за последние 24 часа: {usedToday} из {perDay}.',
  'settings.server.downloads.versionHint': 'Три числа, разделённые точками. Заполнено версией этого приложения ({version}).',
  'settings.server.downloads.file': 'Установочный файл',
  'settings.server.downloads.fileHint': 'Файл {extension}.',
  'settings.server.downloads.fileMissing': 'Выберите установочный файл.',
  'settings.server.downloads.fileWrongType': 'Выберите файл {extension} для {platform}.',
  'settings.server.downloads.removeOlder': 'Удалить старые версии этой системы',
  'settings.server.downloads.removeOlderHint': 'Как только новый файл будет опубликован, страница «Загрузки» перестанет предлагать старые версии этой системы.',
  'settings.server.downloads.upload': 'Загрузить',
  'settings.server.downloads.progress': 'Ход загрузки',
  'settings.server.downloads.uploading': 'Загрузка… {percent}',
  'settings.server.downloads.checking': 'Проверка файла…',
  'settings.server.downloads.cancel': 'Отменить загрузку',
  'settings.server.downloads.cancelled': 'Загрузка отменена. Ничего не опубликовано.',
  'settings.server.downloads.interrupted': 'Загрузка прервалась. Проверьте подключение и попробуйте снова.',
  'settings.server.downloads.passwordAgain': 'Чтобы попробовать снова, введите пароль ещё раз: он нужен для каждой загрузки.',
  'settings.server.downloads.busy': 'Сейчас загружается другой файл.',
  'settings.server.downloads.published': 'Версия {version} для {platform} теперь на странице «Загрузки».',
  'settings.server.downloads.removedOlder': 'Одновременно со страницы удалены: {versions}.',
  'settings.server.email.sent': 'Об этом отправлено письмо на адрес вашего аккаунта.',
  'settings.server.email.notConfigured': 'Письмо об этом не отправлено: отправка почты не настроена (карточка «Почта для сброса пароля»).',
  'settings.server.email.noAddress': 'Письмо об этом не отправлено: у вашего аккаунта нет адреса электронной почты (раздел «Настройки > Аккаунт»).',
  'settings.server.email.failed': 'Не удалось отправить письмо об этом.',
  'settings.server.diskSize.title': 'Размер диска',
  'settings.server.diskSize.intro':
    'На диске сервера хранятся все дневники и архивы сервера. Здесь его можно увеличить: сначала делается резервная копия (snapshot) диска, затем диск увеличивается. Если отправка почты настроена, вы получаете письмо о каждом изменении.',
  'settings.server.diskSize.sizeNow': 'Размер сейчас',
  'settings.server.diskSize.used': 'Занято',
  'settings.server.diskSize.usedValue': '{used} из {total} ({percent})',
  'settings.server.diskSize.costNow': 'Стоимость в месяц сейчас',
  'settings.server.diskSize.changesLeft': 'Осталось изменений на сегодня',
  'settings.server.diskSize.changesLeftValue': '{left} из {max}',
  'settings.server.diskSize.noChangesLeft':
    'Диск можно изменить не более {max, plural, one {# раза} few {# раз} many {# раз} other {# раза}} за 24 часа, и сейчас изменений не осталось.',
  'settings.server.diskSize.nextChangeAt': 'Следующее изменение можно начать с {time}.',
  'settings.server.diskSize.atMax': 'У диска уже наибольший размер, который допускает этот сервер ({max} ГБ).',
  'settings.server.diskSize.formTitle': 'Увеличить диск',
  'settings.server.diskSize.newSize': 'Новый размер (ГБ)',
  'settings.server.diskSize.newSizeHint': 'Целое число от {min} до {max}.',
  'settings.server.diskSize.newSizeInvalid': 'Введите целое число ГБ от {min} до {max}.',
  'settings.server.diskSize.cost': 'Стоимость {size} ГБ в месяц: около {cost}.',
  'settings.server.diskSize.onlyGrow': 'Диск можно только увеличить; уменьшить его снова нельзя.',
  'settings.server.diskSize.enlarge': 'Увеличить',
  'settings.server.diskSize.changeTitle': 'Увеличение с {fromGb} ГБ до {toGb} ГБ',
  'settings.server.diskSize.changeStarted': 'Начато {time}.',
  'settings.server.diskSize.step.snapshot': 'Резервная копия (snapshot) диска',
  'settings.server.diskSize.step.extend': 'Увеличение диска',
  'settings.server.diskSize.step.use': 'Сервер использует новый размер',
  'settings.server.diskSize.stepState.done': 'готово',
  'settings.server.diskSize.stepState.current': 'выполняется',
  'settings.server.diskSize.stepState.pending': 'ещё нет',
  'settings.server.diskSize.stepState.restart': 'после перезапуска',
  'settings.server.diskSize.stepLine': '{step}: {state}',
  'settings.server.diskSize.state.snapshot':
    'Делается резервная копия (snapshot) диска. Это может занять до часа; пока ничего не изменено.',
  'settings.server.diskSize.state.extending': 'Резервная копия готова. Диск увеличивается.',
  'settings.server.diskSize.state.waiting': 'Диск увеличен. Ожидание, пока сервер увидит новый размер (не более 2 минут).',
  'settings.server.diskSize.state.needsRestart': 'Диск увеличен до {toGb} ГБ. Сервер использует новый размер только после перезапуска.',
  'settings.server.diskSize.state.restarting':
    'Сервер перезапускается. Приложение ненадолго теряет соединение; эта карточка продолжает опрашивать сервер, пока он снова не ответит.',
  'settings.server.diskSize.state.done': 'Готово: диск увеличен с {fromGb} ГБ до {toGb} ГБ, и сервер использует новый размер.',
  'settings.server.diskSize.state.failed': 'Увеличить диск с {fromGb} ГБ до {toGb} ГБ не удалось.',
  'settings.server.diskSize.restartHint':
    'Сервер останавливается примерно на минуту: все, кто пользуется дневником, на это время теряют соединение. Если вы вошли без «Запомнить меня», после этого нужно будет войти снова.',
  'settings.server.diskSize.restart': 'Перезапустить сервер сейчас',
  'settings.server.diskSize.notAnswering': 'Сервер сейчас не отвечает. Карточка продолжает опрашивать его.',
  'settings.server.diskSize.setupCommand': 'Строка настройки для PowerShell',
  'settings.server.diskSize.setupHint':
    'Выполните её один раз в PowerShell на своём компьютере. Она создаёт ключ Fly.io, нужный для увеличения диска, ограничивает его, проверяет и сохраняет на сервере - сразу (сервер перезапускается примерно на минуту) или при следующем обновлении сервера. Ключ может читать приложение, делать резервную копию этого диска, увеличивать его и менять его настройки, а также запускать, останавливать и перезапускать сервер; удалить что-либо он не может. Тот, кто им завладеет, сможет увеличить диск сверх лимита этой карточки, а это повышает ежемесячный счёт.',
  'settings.server.diskSize.copySetup': 'Скопировать строку настройки',
  'settings.server.diskSize.historyTitle': 'Изменения на данный момент',
  'settings.server.diskSize.historyItem': 'С {fromGb} ГБ до {toGb} ГБ: {state} ({time})',
  'settings.server.diskSize.status.snapshot': 'делается резервная копия',
  'settings.server.diskSize.status.extending': 'увеличивается',
  'settings.server.diskSize.status.waiting': 'ожидание нового размера',
  'settings.server.diskSize.status.needsRestart': 'ожидание перезапуска',
  'settings.server.diskSize.status.restarting': 'перезапускается',
  'settings.server.diskSize.status.done': 'готово',
  'settings.server.diskSize.status.failed': 'не удалось',
  // Required update (src/pages/settings/ServerAppUpdate.tsx, app version 1.1.0): the owner sets per platform the oldest version that may still be used. {version} = a version a.b.c, {platform} = Android, iPhone, Windows or Mac (never translated)
  'settings.server.update.title': 'Обязательное обновление',
  'settings.server.update.intro': 'Здесь вы решаете, начиная с какой версии приложение нужно обновить. Тот, у кого более старая версия, видит один экран с просьбой обновить приложение и не может продолжить, пока не обновит.',
  'settings.server.update.warning': 'Включайте это только после того, как магазин уже предлагает новую версию всем. Если включить это раньше, пользователи старой версии будут заблокированы, и им нечего будет установить.',
  'settings.server.update.offline': 'Без подключения приложение продолжает работать; просьба обновить появляется, когда оно связывается с сервером.',
  'settings.server.update.platform.android': 'Android',
  'settings.server.update.platform.ios': 'iPhone',
  'settings.server.update.platform.windows': 'Windows',
  'settings.server.update.platform.mac': 'Mac',
  'settings.server.update.versionLabel': 'Самая старая версия, которой ещё можно пользоваться',
  'settings.server.update.versionHint': 'Например, 1.1.0. Пусто: обновление не обязательно.',
  'settings.server.update.newestHint': 'Самый новый файл на странице «Загрузки»: {version}',
  'settings.server.update.stateOff': 'Обновление не обязательно',
  'settings.server.update.stateOn': 'Версии ниже {version} нужно обновить',
  'settings.server.update.save': 'Сохранить',
  'settings.server.update.saveFor': 'Сохранить правило для {platform}',
  'settings.server.update.turnOff': 'Выключить',
  'settings.server.update.turnOffFor': 'Выключить правило для {platform}',
  'settings.server.update.saved': 'Сохранено.',
  'settings.server.update.turnedOff': 'Выключено.',
  'settings.server.update.invalidVersion': 'Введите версию, например 1.1.0.',
  'settings.server.update.tooNew': 'Эта версия новее версии сервера ({version}). Её ещё ни у кого нет.',
  'settings.server.update.tooOld': 'Самая старая версия, которую можно здесь задать, — {version}.',
  'settings.server.update.emailNotConfigured': 'При изменении правила письмо не отправляется: отправка почты не настроена (карточка «Почта для сброса пароля»).',
  'settings.server.update.emailNoAddress': 'При изменении правила письмо не отправляется: у вашего аккаунта нет адреса электронной почты (раздел «Настройки > Аккаунт»).',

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
  'settings.server.siteMoved': 'Файлы страницы «Загрузки» теперь находятся в карточке «Сайт».',
  'settings.site.title': 'Сайт',
  'settings.site.intro':
    'Сайт Your Personal Diary: адрес электронной почты, указанный на нём, адрес, на который приходят сообщения из формы «Связаться с нами», и файлы страницы «Загрузки». Эту карточку видите только вы как владелец.',
  'settings.site.refreshed': 'Данные сайта обновлены.',
  // The "Contact us" form: where its messages arrive now
  'settings.site.contact.title': 'Форма «Связаться с нами»',
  'settings.site.contact.arrivesAt': 'Сообщения из этой формы приходят на адрес: {address}',
  'settings.site.contact.isPublished': 'Это адрес, указанный на сайте.',
  'settings.site.contact.isOwn': '{date} вы выбрали этот адрес.',
  'settings.site.contact.none':
    'Адрес не задан, поэтому форма не может доставлять сообщения: каждый, кто отправляет сообщение, видит страницу о том, что оно не отправлено.',
  'settings.site.contact.savedUnreadable':
    'Не удалось прочитать на сервере выбранный вами адрес, поэтому сообщения из этой формы приходят на адрес, указанный на сайте. Чтобы снова использовать свой адрес, измените его здесь.',
  'settings.site.contact.onlyFormNow':
    'Туда приходят только сообщения из этой формы. Сайт, политика конфиденциальности и условия использования по-прежнему показывают адрес, указанный на сайте: {published}',
  'settings.site.contact.keepReading':
    'Письма тех, кто пишет на этот адрес напрямую - например, чтобы удалить аккаунт, или с вопросом о конфиденциальности, - по-прежнему приходят туда, поэтому продолжайте читать и этот почтовый ящик.',
  'settings.site.contact.sendingOff':
    'Форма сейчас не может отправлять сообщения: отправка почты не настроена (карточка «Почта для сброса пароля»). Пока она не настроена, каждый, кто отправляет сообщение, видит страницу о том, что оно не отправлено, а адрес изменить нельзя.',
  'settings.site.contact.formOff':
    'Форма выключена на этом сервере: каждый, кто отправляет сообщение, видит страницу о том, что оно не отправлено, и ничего не отправляется. Снова включить её можно только на самом сервере (DIARY_CONTACT_FORM; см. руководство по эксплуатации).',
  'settings.site.contact.olderServer': 'Чтобы изменить адрес этой формы, нужна более новая версия сервера.',
  'settings.site.contact.noAddress':
    'У вашего аккаунта нет адреса электронной почты (раздел «Настройки > Аккаунт»), поэтому письмо об изменении отправляется только на исходный адрес сайта.',
  // A new address: the form that sends a code to it
  'settings.site.contact.change': 'Изменить адрес формы',
  'settings.site.contact.formTitle': 'Новый адрес для формы',
  'settings.site.contact.onlyFormNew':
    'На новый адрес будут приходить только сообщения из этой формы. Сайт, политика конфиденциальности и условия использования по-прежнему показывают адрес, указанный на сайте: {published}',
  'settings.site.contact.newAddress': 'Новый адрес',
  'settings.site.contact.newAddressHint':
    'Только адрес Gmail (оканчивается на @gmail.com). На него отправляется код, и сообщения начинают приходить туда только после того, как вы введёте код здесь.',
  'settings.site.contact.duty':
    'Выберите ящик Gmail, который читаете только вы, и не пересылайте из него почту другому провайдеру: политика конфиденциальности обещает это тем, кто пишет. Сообщения, которые уже пришли, остаются там, где они есть; отвечайте на них оттуда.',
  'settings.site.contact.repeat': 'Новый адрес ещё раз',
  'settings.site.contact.mismatch': 'Адреса не совпадают.',
  'settings.site.contact.invalid': 'Введите правильный адрес электронной почты, например name@gmail.com.',
  'settings.site.contact.latinOnly':
    'Адрес электронной почты содержит только латинские буквы, цифры и несколько знаков. Проверьте, что включена английская раскладка клавиатуры.',
  'settings.site.contact.notGmail':
    'Здесь можно использовать только адрес Gmail: в политике конфиденциальности сказано, что почтовый ящик сайта - это ящик Gmail. Для другого провайдера сначала нужно изменить политику конфиденциальности в новой версии сайта.',
  'settings.site.contact.sameAsNow': 'Сообщения из этой формы уже приходят на этот адрес.',
  'settings.site.contact.noticeHint':
    'После каждого изменения письмо о нём отправляется на адрес вашего аккаунта и на исходный адрес сайта.',
  'settings.site.contact.sendCode': 'Отправить код на новый адрес',
  'settings.site.contact.cancelled': 'Ничего не изменено.',
  'settings.site.contact.codeFailed': 'Не удалось отправить код, поэтому ничего не изменилось. {message}',
  // The change that waits for its code (on every device of the owner)
  'settings.site.contact.pendingTitle': 'Подтверждение нового адреса',
  'settings.site.contact.codeSent': 'Код отправлен на новый адрес: {address}',
  'settings.site.contact.codeUntil': 'Введите его здесь до {time}. Пока код не введён, сообщения по-прежнему приходят на указанный выше адрес.',
  'settings.site.contact.noMail':
    'Письмо не пришло через несколько минут? Проверьте и папку «Спам». Если адрес неверный, нажмите «Отменить изменение» и начните заново.',
  'settings.site.contact.pendingNotYou':
    'Вы не запрашивали это изменение? Нажмите «Отменить изменение» и смените пароль (раздел «Настройки > Аккаунт»).',
  'settings.site.contact.resend': 'Отправить код ещё раз',
  'settings.site.contact.resent': 'Тот же код отправлен ещё раз. Он действует до {time}.',
  'settings.site.contact.cancelChange': 'Отменить изменение',
  'settings.site.contact.changeCancelled': 'Изменение отменено. Сообщения по-прежнему приходят на указанный выше адрес.',
  // Results (each followed by the outcome of the e-mail about it: settings.server.email.*, or
  // settings.site.contact.noAddress when the account has no e-mail address and the copy went to the original address
  // of the website)
  'settings.site.contact.changed': 'Готово: теперь сообщения из этой формы приходят на адрес {address}.',
  'settings.site.contact.checkIt': 'Чтобы проверить, что всё работает, отправьте себе сообщение через форму «Связаться с нами» на сайте.',
  'settings.site.contact.publishedTyped':
    'Это адрес, указанный на сайте, поэтому код не понадобился: сообщения из этой формы снова приходят на него.',
  // Set the form back to the address written on the website (a confirmation dialog with the account password). The
  // two names differ from the buttons of the address written on the website (settings.site.shown.change and .back):
  // both parts are in one card, and a list of buttons reads them side by side.
  'settings.site.contact.back': 'Вернуть форме адрес, указанный на сайте',
  'settings.site.contact.backTitle': 'Вернуть форме адрес, указанный на сайте?',
  'settings.site.contact.backMessage': 'Сообщения из этой формы снова будут приходить на адрес, указанный на сайте: {published}',
  'settings.site.contact.backConfirm': 'Вернуться',
  'settings.site.contact.backDone': 'Готово: сообщения из этой формы снова приходят на адрес, указанный на сайте: {published}',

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
  'settings.owner.intro': 'Настройки сервера дневника и его сайта. Эту страницу видите только вы как владелец.',
  'settings.owner.loadFailed': 'Не удалось прочитать данные сервера дневника.',
  'settings.owner.notOwnerNow':
    'Сейчас сервер дневника не считает этот аккаунт своим владельцем, поэтому здесь нечего показать. Владелец задаётся на самом сервере (DIARY_OWNER_ID).',
  'settings.ownerPointer.text':
    'Карточки «Почта для сброса пароля», «Сайт», «Домен» и «Сервер» находятся на странице «Настройки владельца», которую видите только вы. В меню она идёт сразу после пункта «Настройки».',
  'settings.ownerPointer.open': 'Открыть страницу «Настройки владельца»',
  // The Website card: the address written on the website (src/pages/settings/SiteShown.tsx), the first part of the
  // card. "The address written on the website" is the phrase of the card's other part (settings.site.contact.*); "the
  // original address" is the one the release wrote into the pages. Keep {published}, {original} and {address} (e-mail
  // addresses, shown left to right) at the end, after a colon. {time} = a clock time on the device.
  // settings.site.contact.otherWaiting is shown in the part of the "Contact us" form. Reused in this part:
  // settings.site.contact.isOwn, .newAddress, .repeat, .mismatch, .invalid, .latinOnly, .duty, .sendCode,
  // .pendingTitle, .codeSent, .noMail, .resend, .resent, .cancelChange, .backConfirm, and settings.server.email.*.
  'settings.site.shown.title': 'Адрес, указанный на сайте',
  'settings.site.shown.now': 'Сайт показывает этот адрес: {published}',
  'settings.site.shown.isOriginal': 'Это исходный адрес сайта.',
  'settings.site.shown.where':
    'Он указан на страницах сайта, на странице о том, что сообщение не отправлено, а также в политике конфиденциальности, условиях использования, на странице поддержки и на странице удаления аккаунта - на всех 20 языках.',
  'settings.site.shown.storesKeep':
    'Страницы приложения в Google Play и Microsoft Store продолжают показывать исходный адрес, пока вы сами не измените его там: {original}',
  'settings.site.shown.keepReading':
    'Продолжайте читать и исходный почтовый ящик: те, кто писал туда раньше, могут написать снова, а ещё туда приходит письмо о каждом изменении этих адресов.',
  'settings.site.shown.unreadable':
    'Не удалось прочитать на сервере адрес, выбранный вами для сайта, поэтому сайт показывает свой исходный адрес. Чтобы снова показать свой адрес, измените его здесь.',
  'settings.site.shown.unavailable':
    'Адрес, указанный на сайте, нельзя изменить на этом сервере: страницы сайта на нём не содержат исходного адреса (см. руководство по эксплуатации).',
  'settings.site.shown.sendingOff':
    'Для нового адреса нужен код по электронной почте, а отправка почты не настроена (карточка «Почта для сброса пароля»). Кнопка «Вернуться к исходному адресу» по-прежнему работает.',
  'settings.site.shown.otherWaiting':
    'Изменение адреса формы «Связаться с нами» ждёт своего кода. Чтобы изменить адрес, указанный на сайте, сначала подтвердите или отмените это изменение.',
  // Shown in the part of the "Contact us" form while a change of the address written on the website waits for its code
  'settings.site.contact.otherWaiting':
    'Изменение адреса, указанного на сайте, ждёт своего кода. Чтобы изменить адрес этой формы, сначала подтвердите или отмените это изменение.',
  // Shown in either part of the card in place of its "Change" button while the change form of the other part is open
  // (the card opens one form at a time); the button comes back when that form closes
  'settings.site.otherFormOpen': 'В этой карточке уже открыто другое изменение. Сначала завершите или отмените его.',
  'settings.site.shown.change': 'Изменить адрес, указанный на сайте',
  'settings.site.shown.formTitle': 'Новый адрес для сайта',
  'settings.site.shown.hint':
    'Только адрес Gmail, где до «@» есть только латинские буквы, цифры и точки. На него отправляется код, и сайт покажет его только после того, как вы введёте код здесь.',
  'settings.site.shown.formFollows': 'Сообщения из формы «Связаться с нами» тоже будут приходить на новый адрес.',
  'settings.site.shown.formStays': 'Сообщения из формы «Связаться с нами» по-прежнему будут приходить на адрес, выбранный вами для формы: {address}',
  'settings.site.shown.notGmailName':
    'До «@» в адресе Gmail есть только латинские буквы, цифры и точки, без двух точек подряд и без точки в начале или в конце.',
  'settings.site.shown.sameAsNow': 'Сайт уже показывает этот адрес.',
  'settings.site.shown.codeUntil': 'Введите его здесь до {time}. Пока код не введён, сайт по-прежнему показывает указанный выше адрес.',
  'settings.site.shown.changeCancelled': 'Изменение отменено. Сайт по-прежнему показывает указанный выше адрес.',
  // Results (each followed by the outcome of the e-mail about it, as in the part of the form)
  'settings.site.shown.changed': 'Готово: теперь сайт показывает этот адрес: {address}',
  'settings.site.shown.changedForm': 'Сообщения из формы «Связаться с нами» тоже приходят туда.',
  'settings.site.shown.changedFormStays': 'Сообщения из формы «Связаться с нами» по-прежнему приходят на адрес, выбранный вами для формы: {address}',
  'settings.site.shown.checkIt': 'Чтобы увидеть это, снова откройте страницу сайта, например политику конфиденциальности: там указан новый адрес.',
  'settings.site.shown.originalTyped': 'Это исходный адрес сайта, поэтому код не понадобился: сайт снова показывает его.',
  // Back to the original address (a confirmation dialog with the account password; its button is settings.site.contact.backConfirm)
  'settings.site.shown.back': 'Вернуться к исходному адресу',
  'settings.site.shown.backTitle': 'Вернуться к исходному адресу?',
  'settings.site.shown.backMessage': 'Сайт снова будет показывать свой исходный адрес: {original}',
  'settings.site.shown.backFormFollows': 'Сообщения из формы «Связаться с нами» тоже снова будут приходить туда.',
  'settings.site.shown.backDone': 'Готово: сайт снова показывает свой исходный адрес: {original}',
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
  'settings.domain.title': 'Домен',
  'settings.domain.intro':
    'Собственный адрес для сайта, например yourpersonaldiary.app. Приложения и письма по-прежнему используют адрес сервера: {host}',
  'settings.domain.olderServer': 'Чтобы подключить домен, нужна более новая версия сервера.',
  'settings.domain.notOnFly': 'Этот сервер работает не на Fly.io, поэтому подключить домен из приложения нельзя.',
  'settings.domain.key.missing': 'У сервера пока нет ключа домена. Создайте его с помощью строки ниже; после этого карточка сама покажет следующий шаг.',
  'settings.domain.key.invalid': 'Ключ домена на сервере не является действительным ключом Fly.io. Создайте его заново с помощью строки ниже.',
  'settings.domain.key.refused': 'Fly.io отклонил ключ домена: возможно, он был отозван или истёк. Создайте его заново с помощью строки ниже.',
  // The group label, the Copy button and the description of the set-up line (its own, not the disk part's)
  'settings.domain.key.setupCommand': 'Строка настройки ключа домена',
  'settings.domain.key.copySetup': 'Скопировать строку ключа домена',
  'settings.domain.key.hint':
    'Выполните её один раз в PowerShell на своём компьютере. Затем сервер перезапустится примерно на минуту, и карточка сама покажет следующий шаг.',
  // A paragraph after the set-up line
  'settings.domain.key.risk':
    'Строка создаёт ключ Fly.io, ограничивает его, проверяет и сохраняет на сервере. Ключ может читать приложение и добавлять, проверять и удалять его сертификаты безопасности; по результатам проверок на Fly.io, ничего другого он изменить не может. Тот, кто им завладеет, сможет удалить сертификаты вашего домена (тогда домен перестанет работать, пока его не подключат снова) или добавить сертификаты для других имён: первые десять в вашем аккаунте Fly.io бесплатны; каждый следующий стоит 0,10 доллара США в месяц, а сертификат с подстановочным знаком (wildcard) - 1 доллар США в месяц, без ограничения их числа.',
  // Announced (politely) when the key became ready while the card was open
  'settings.domain.key.readyNow': 'Ключ домена готов.',
  // The form that connects a domain
  'settings.domain.connectTitle': 'Подключение домена',
  'settings.domain.before':
    'Сначала купите домен в Cloudflare (Domain Registration) и проверьте там, что автоматическое продление включено. Затем введите здесь его имя.',
  'settings.domain.name': 'Имя домена',
  'settings.domain.nameHint': 'Без https:// и без www, например yourpersonaldiary.app',
  'settings.domain.www': 'Также с www в начале',
  'settings.domain.connect': 'Подключить домен',
  'settings.domain.error.empty': 'Введите имя домена.',
  'settings.domain.error.latinOnly': 'Имя домена содержит только латинские буквы, цифры, точки и дефисы. Проверьте, что включена английская раскладка клавиатуры.',
  'settings.domain.error.bad': 'Это недопустимое имя домена. Сравните его с купленным именем.',
  'settings.domain.error.oneWord': 'Имя домена состоит минимум из двух частей с точкой между ними, например yourpersonaldiary.app',
  'settings.domain.error.ip': 'Введите имя домена, а не числовой адрес.',
  'settings.domain.error.ours': 'Это имя уже принадлежит серверу или не может быть куплено. Введите купленный домен.',
  'settings.domain.error.wildcard': 'Имя со знаком * здесь подключить нельзя. Введите сам домен.',
  // Announced (politely) when the name typed was cleaned (a scheme, a path, a trailing dot or "www." removed)
  'settings.domain.note.cleaned': 'Используется только имя домена: {name}',
  // Step 1: the records. connectedNow is only announced (politely): after Connect, once the focus is on the step-1
  // heading, or when the records arrive later.
  'settings.domain.connectedNow': 'Теперь Fly.io знает ваш домен. Далее добавьте в Cloudflare записи, указанные ниже.',
  'settings.domain.wwwFailed': 'Fly.io пока не принял имя с www. Чтобы попробовать снова, через несколько минут нажмите «Проверить сейчас».',
  'settings.domain.step1Title': 'Шаг 1: добавьте эти записи в Cloudflare',
  'settings.domain.step1Intro':
    'В Cloudflare откройте свой домен, затем DNS, затем Records. Для каждой записи ниже нажмите «Add record», заполните все поля, как показано здесь (в Proxy status должно быть DNS only), и нажмите Save. У каждого значения есть своя кнопка копирования.',
  // Shown in step 1 in place of the list while Fly.io has not given the records yet; after a Connect whose answer has
  // no records it is also announced (politely) in place of connectedNow
  'settings.domain.recordsPending': 'Fly.io пока не выдал записи. Карточка сама спросит снова и покажет их здесь.',
  // The heading of each record group, and the names of its rows (the values of Proxy status and TTL are "DNS only" and
  // "Auto", in English)
  'settings.domain.record.label': 'Запись {n} из {count}',
  'settings.domain.record.type': 'Тип (Type)',
  'settings.domain.record.name': 'Имя (Name)',
  'settings.domain.record.apex': '@ означает сам домен: введите @ как есть.',
  'settings.domain.record.ipv4': 'Адрес IPv4 (IPv4 address)',
  'settings.domain.record.ipv6': 'Адрес IPv6 (IPv6 address)',
  'settings.domain.record.target': 'Цель (Target)',
  'settings.domain.record.copyName': 'Скопировать имя записи {n}',
  'settings.domain.record.copyValue': 'Скопировать значение записи {n}',
  'settings.domain.record.proxy': 'Статус прокси (Proxy status)',
  'settings.domain.record.ttl': 'TTL',
  'settings.domain.dnsOnly': 'Проверьте в каждой записи, что в Proxy status указано DNS only, а не Proxied.',
  // A button after the list: the records as the lines of a zone file, for Cloudflare's Import
  'settings.domain.copyZone': 'Скопировать записи как файл зоны (zone file)',
  // Step 2: the certificate and the state of each name
  'settings.domain.step2Title': 'Шаг 2: дождитесь сертификата безопасности',
  'settings.domain.step2Intro':
    'Сохранив записи, нажмите «Проверить сейчас». Получение сертификатов обычно занимает несколько минут; пока эта карточка открыта, она сама следит за ними и сообщает о каждом изменении.',
  // Announced only (a name, then its new state)
  'settings.domain.status.announce': '{name}: {state}',
  'settings.domain.state.waitingDns': 'Ожидание записей. Сохранив их, нажмите «Проверить сейчас».',
  'settings.domain.state.proxied':
    'Имя пока не указывает на сервер. В Cloudflare установите для каждой записи этого имени Proxy status в значение DNS only, а не Proxied, и сравните её значение со значением, показанным здесь.',
  'settings.domain.state.wrongAddress': 'Имя указывает на другой адрес. Сравните каждую запись этого имени со значениями, показанными здесь.',
  'settings.domain.state.missingAaaa': 'Нет записи AAAA. Она нужна Fly.io, чтобы убедиться, что домен принадлежит вам.',
  'settings.domain.state.issuing': 'Записи верны. Fly.io получает сертификат безопасности - обычно это занимает несколько минут.',
  'settings.domain.state.ready': 'Готово: имя работает с HTTPS.',
  'settings.domain.state.rateLimited': "Let's Encrypt, выпускающий сертификат, попросил подождать до {time}. Ничего делать не нужно: Fly.io сам попробует снова.",
  'settings.domain.state.stalled':
    'Это занимает больше времени, чем обычно. Проверьте записи в Cloudflare и то, что их Proxy status - DNS only; если завтра всё ещё не будет готово, см. руководство по эксплуатации.',
  'settings.domain.state.caa': "Запись CAA в Cloudflare не разрешает Let's Encrypt. Удалите эту запись или добавьте в неё letsencrypt.org.",
  // Fly.io's own English sentence follows (lang="en")
  'settings.domain.state.flyProblem': 'Fly.io сообщает о проблеме с этим именем. Ниже - его собственные слова на английском.',
  'settings.domain.state.notApex':
    'Это имя - часть более крупного домена, поэтому его записям понадобилось бы другое имя, а не @. Эта карточка подключает только целые домены: удалите это имя и введите купленный домен.',
  'settings.domain.state.notAtFly': 'Fly.io не знает это имя. Чтобы добавить его снова, нажмите «Проверить сейчас».',
  'settings.domain.checkedAt': 'Последняя проверка: {time}.',
  'settings.domain.checkNow': 'Проверить сейчас',
  // Announced (politely)
  'settings.domain.checkWait': 'Снова спросить Fly.io об этом домене можно с {time}.',
  'settings.domain.noChange': 'Проверено: ничего не изменилось.',
  // Ready ({time} of reached: a hint only, with its date when it is not today)
  'settings.domain.works': 'Ваш домен работает: {address}',
  'settings.domain.copyAddress': 'Скопировать адрес',
  'settings.domain.reached': 'Посещение сайта через ваш домен дошло до сервера: {time}.',
  'settings.domain.rootNote': 'Этот адрес открывает сайт. Приложения и письма по-прежнему используют адрес сервера.',
  // Removal (a confirmation dialog with the account password)
  'settings.domain.remove': 'Удалить домен',
  'settings.domain.removeTitle': 'Удалить домен?',
  'settings.domain.removeMessage': 'Сервер перестанет отвечать на этом домене, а его сертификаты на Fly.io будут удалены: {domain}',
  'settings.domain.removeNote':
    'Домен остаётся вашим в Cloudflare. Если подключить одно и то же имя больше пяти раз за неделю, выпуск его сертификата может задержаться на несколько дней.',
  'settings.domain.removeConfirm': 'Удалить',
  'settings.domain.removed':
    'Готово: домен удалён. Теперь удалите его записи в Cloudflare (DNS > Records), чтобы имя потом не могло вести на адрес, которого у сервера больше нет.',
  'settings.domain.removedFlyKept':
    'Готово: сервер больше не отвечает на этом домене. Не удалось связаться с Fly.io, чтобы удалить его сертификаты; они ничего не стоят, и их можно удалить позже в панели управления Fly.io. Теперь удалите записи домена в Cloudflare (DNS > Records), чтобы имя потом не могло вести на адрес, которого у сервера больше нет.',
  // Trouble (notAnswering is announced politely while the server restarts: the card keeps its last view)
  'settings.domain.notAnswering': 'Сервер сейчас не отвечает; карточка продолжает спрашивать.',
  'settings.domain.flyUnavailable': 'Fly.io не ответил, поэтому состояние ниже может быть устаревшим. Карточка продолжает спрашивать.',
  'settings.domain.flyChanged':
    'Fly.io ответил так, как этот сервер не понимает, поэтому сейчас карточка не может добавлять или удалять сертификаты. Работающий домен продолжает работать (см. руководство по эксплуатации).',
};
export default messages;
