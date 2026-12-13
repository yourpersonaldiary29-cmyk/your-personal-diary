/** ar - settings messages. Keys are prefixed 'settings.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Language card (src/pages/settings/LanguageSection.tsx, src/context/LanguageContext.tsx)
  'settings.language.title': 'اللغة',
  'settings.language.label': 'لغة الواجهة',
  'settings.language.hint':
    'تتحول اليوميات بالكامل إلى اللغة المختارة فورًا. قبل تسجيل الدخول يُحفظ الاختيار على هذا الجهاز، وبعد تسجيل الدخول يُحفظ في حسابك.',
  'settings.language.changed': 'تم تحديث اللغة: {language}',
  'settings.language.saveFailed': 'تم تغيير اللغة على هذا الجهاز، لكن تعذّر حفظها في الحساب.',

  // Page titles (src/pages/SettingsPage.tsx, BackupPage.tsx)
  'settings.title': 'الإعدادات',
  'settings.backup.pageTitle': 'النسخ الاحتياطي والاستعادة والتصدير',
  'settings.actionCancelled': 'تم إلغاء العملية.',

  // Account card (src/pages/settings/AccountSection.tsx, ProfileEditor.tsx, ChangePasswordDialog.tsx)
  'settings.account.title': 'الحساب',
  'settings.account.anonymousText':
    'تتوفر إعدادات الحساب والأمان والتذكيرات والبيانات بعد تسجيل الدخول. أما تفضيلات العرض فتُحفظ على هذا الجهاز حتى من دون حساب.',
  'settings.account.setEmail': 'تعيين',
  'settings.account.setEmailTitle': 'تعيين عنوان البريد الإلكتروني',
  'settings.account.emailSaved': 'تم حفظ عنوان البريد الإلكتروني.',
  'settings.account.editDetails': 'تعديل البيانات',
  'settings.account.editDetailsHint': 'يُستخدم الاسم الأول أيضًا في التحية أعلى اليوميات.',
  'settings.account.emailPassword': 'كلمة مرور حسابك',
  'settings.account.emailPasswordHint': 'مطلوبة لتغيير عنوان البريد الإلكتروني، لأن رسائل إعادة تعيين كلمة المرور تُرسل إليه.',
  'settings.account.profileSaved': 'تم حفظ بياناتك.',
  'settings.account.noChanges': 'لم يتغير شيء.',
  'settings.account.changePassword': 'تغيير كلمة المرور',
  'settings.account.logout': 'تسجيل الخروج',
  'settings.account.logoutQuestion': 'تسجيل الخروج من اليوميات؟ للعودة سيلزم إدخال اسم المستخدم وكلمة المرور.',
  'settings.account.oldPassword': 'كلمة المرور القديمة',
  'settings.account.newPassword': 'كلمة المرور الجديدة',
  'settings.account.confirmNewPassword': 'تأكيد كلمة المرور الجديدة',
  'settings.account.newPasswordHint': '{min} أحرف على الأقل، تجمع بين الحروف والأرقام',
  'settings.account.passwordChanged': 'تم تغيير كلمة المرور بنجاح',
  'settings.account.wrongOldPassword': 'كلمة المرور القديمة غير صحيحة. يُرجى المحاولة مرة أخرى.',
  'settings.account.passwordChangeHint': 'يؤدي تغيير كلمة المرور إلى إعادة تشفير اليوميات وتسجيل الخروج من جميع الأجهزة الأخرى.',
  // Account ID row (hosted server only): the server owner copies it to turn the owner cards on.
  'settings.account.accountId': 'معرّف الحساب',
  'settings.account.copyAccountId': 'نسخ معرّف الحساب',
  'settings.account.accountIdCopied': 'تم نسخ معرّف الحساب',
  'settings.account.accountIdCopyFailed': 'فشل النسخ. يمكن تحديد معرّف الحساب ونسخه يدويًا.',
  'settings.account.accountIdHint': 'لا يحتاج إلى هذا إلا مالك الخادم، لتفعيل بطاقات المالك.',

  // Connected devices (src/pages/settings/SessionsList.tsx)
  'settings.devices.title': 'الأجهزة المتصلة',
  'settings.devices.hint': 'جميع الأجهزة المسجّل دخولها حاليًا إلى هذا الحساب. فصل جهاز ينهي جلسته فورًا.',
  'settings.devices.current': 'الجهاز الحالي',
  'settings.devices.remembered': 'تذكّرني',
  'settings.devices.unknown': 'جهاز بلا اسم',
  'settings.devices.connectedAt': 'تسجيل الدخول',
  'settings.devices.lastSeen': 'آخر نشاط',
  'settings.devices.revoke': 'فصل',
  'settings.devices.revokeName': 'فصل {device}',
  'settings.devices.none': 'لا توجد أجهزة متصلة.',
  'settings.devices.revoked': 'تم فصل الجهاز «{device}».',

  // Display card (src/pages/settings/DisplaySection.tsx)
  'settings.display.title': 'العرض',
  'settings.display.theme': 'المظهر',
  'settings.display.themeOption.system': 'حسب النظام',
  'settings.display.themeOption.light': 'فاتح',
  'settings.display.themeOption.dark': 'داكن',
  'settings.display.themeOption.highContrast': 'تباين عالٍ',
  'settings.display.themeChanged': 'تم تحديث المظهر: {label}',
  'settings.display.fontScale': 'حجم النص',
  'settings.display.fontScaleOption.small': 'صغير ({percent}%)',
  'settings.display.fontScaleOption.normal': 'عادي ({percent}%)',
  'settings.display.fontScaleOption.large': 'كبير ({percent}%)',
  'settings.display.fontScaleOption.veryLarge': 'كبير جدًا ({percent}%)',
  'settings.display.fontScaleOption.huge': 'ضخم ({percent}%)',
  'settings.display.fontScaleOption.custom': 'مخصص ({percent}%)',
  'settings.display.fontScaleChanged': 'تم تحديث حجم النص: {label}',
  'settings.display.reduceMotion': 'تقليل الحركة',
  'settings.display.reduceMotionHint': 'يوقف الرسوم المتحركة والانتقالات في الواجهة.',
  'settings.display.reduceMotionOn': 'تم تشغيل تقليل الحركة.',
  'settings.display.reduceMotionOff': 'تم إيقاف تقليل الحركة.',
  'settings.display.firstDayOfWeek': 'أول أيام الأسبوع',
  'settings.display.sunday': 'الأحد',
  'settings.display.monday': 'الاثنين',
  'settings.display.firstDayChanged': 'سيبدأ الأسبوع يوم {label}.',
  'settings.display.anonymousHint': 'تُحفظ التفضيلات في هذا المتصفح، وبعد تسجيل الدخول تُحفظ في حسابك.',

  // Security card (src/pages/settings/SecuritySection.tsx)
  'settings.security.title': 'الأمان',
  'settings.security.autoLock': 'القفل التلقائي بعد عدم النشاط',
  'settings.security.autoLockHint': 'بعد المدة المختارة تعرض اليوميات شاشة القفل وتطلب كلمة المرور، مع بقاء تسجيل الدخول.',
  'settings.security.autoLockOff': 'متوقف',
  'settings.security.autoLockChanged': 'القفل التلقائي: {label}',
  'settings.security.lockNow': 'القفل الآن',
  'settings.security.lockNowHint': 'يمكن أيضًا القفل في أي لحظة باستخدام Ctrl+L.',

  // Reminders card (src/pages/settings/RemindersSection.tsx)
  'settings.reminders.title': 'التذكيرات',
  'settings.reminders.enabled': 'عرض التذكيرات',
  'settings.reminders.hint': 'التذكيرات إشعارات محلية فقط - على الحاسوب أو في المتصفح المفتوحة فيه اليوميات. لا يُرسل أي شيء إلى الخارج.',
  'settings.reminders.hintPhone': 'على هذا الهاتف يصل التذكير كإشعار، حتى عندما يكون التطبيق مغلقًا. تُنشأ التذكيرات على الهاتف نفسه؛ ولا يُرسل أي شيء إلى الخارج.',
  'settings.reminders.explanation': 'يُحدَّد وقت تذكير العادة في صفحة العادات، ويُحدَّد تذكير الحدث في الحدث نفسه في التقويم. وما دام هذا الخيار متوقفًا فلن يظهر أي تذكير.',
  'settings.reminders.on': 'تم تشغيل التذكيرات.',
  'settings.reminders.off': 'تم إيقاف التذكيرات.',
  'settings.reminders.habitsLink': 'الانتقال إلى صفحة العادات',

  // Privacy card (src/pages/settings/PrivacySection.tsx)
  // Link to the privacy policy page of the diary server (src/components/legal/PrivacyPolicyLink.tsx)
  'settings.privacy.policyLink': 'سياسة الخصوصية',
  'settings.privacy.termsLink': 'شروط الاستخدام',
  'settings.privacy.title': 'الخصوصية',
  'settings.privacy.offlineLabel': 'وضع الخصوصية دون اتصال',
  'settings.privacy.offlineHint':
    'عند تشغيل هذا الوضع لا يُسمح للتطبيق نفسه بفتح أي اتصال بالشبكة سوى بخادمه المحلي. لا يُنصح بإيقافه إلا عند استخدام الوصول عن بُعد.',
  'settings.privacy.offlineOn': 'تم تشغيل وضع الخصوصية دون اتصال.',
  'settings.privacy.offlineOff': 'تم إيقاف وضع الخصوصية دون اتصال.',
  // Data card (src/pages/settings/DataSection.tsx)
  'settings.data.title': 'البيانات',
  'settings.data.reassurance': 'تُحفَظ بيانات يومياتك في حسابك الشخصي وتُشفَّر من طرف إلى طرف.',
  'settings.data.seedDemo': 'تحميل بيانات تجريبية',
  'settings.data.seedDemoTitle': 'تحميل بيانات تجريبية',
  'settings.data.seedDemoMessage':
    'اليوميات فارغة حاليًا. ستُنشأ تدوينات وعادات خيالية لنحو {days} يومًا، للتعرّف على الرؤى والإحصاءات والبحث. ويمكن تعديلها وحذفها مثل أي تدوينة أخرى.',
  'settings.data.seedDemoConfirm': 'تحميل',
  'settings.data.seedDemoDone':
    'تم تحميل {entries, plural, zero {# تدوينة} one {تدوينة واحدة} two {تدوينتين} few {# تدوينات} many {# تدوينة} other {# تدوينة}} و{habits, plural, zero {# عادة} one {عادة واحدة} two {عادتين} few {# عادات} many {# عادة} other {# عادة}} و{logs, plural, zero {# تسجيل عادة} one {تسجيل عادة واحد} two {تسجيلَي عادة} few {# تسجيلات عادات} many {# تسجيلًا للعادات} other {# تسجيل للعادات}}.',

  // Delete account card - the last card of the page (src/pages/settings/DeleteAccountSection.tsx)
  'settings.deleteAccount.title': 'حذف الحساب',
  'settings.deleteAccount.warning':
    'يؤدي حذف حسابك إلى مسحه نهائيًا مع يومياته وعاداته وأحداث التقويم فيه وإعداداته، وتسجيل خروجه من جميع الأجهزة. لا يمكن استعادته. ملفات النسخ الاحتياطية التي حفظتها في مكان آخر لا تتأثر.',
  'settings.deleteAccount.button': 'حذف الحساب',
  'settings.deleteAccount.dialogTitle': 'حذف الحساب «{username}»؟',
  'settings.deleteAccount.passwordHint': 'للتأكيد، يُرجى إدخال كلمة مرور الحساب.',
  'settings.deleteAccount.understand': 'أفهم أنه لا يمكن التراجع عن هذا الإجراء',
  'settings.deleteAccount.confirm': 'حذف الحساب نهائيًا',
  'settings.deleteAccount.done': 'تم حذف جميع البيانات والحساب.',
  'settings.deleteAccount.wrongPassword': 'كلمة المرور غير صحيحة. يُرجى المحاولة مرة أخرى.',
  'settings.deleteAccount.ownerRemote':
    'حسابك هو مالك الوصول عن بُعد على هذا الحاسوب. يؤدي حذفه إلى إيقاف الوصول عن بُعد ومسح إعداداته (عنوان DuckDNS ورمزه المميز، والشهادة)؛ ويصبح أقدم حساب متبقٍّ هو المالك ويمكنه إعداده من جديد.',
  'settings.deleteAccount.ownerMail':
    'حسابك هو مالك البريد الإلكتروني لإعادة تعيين كلمة المرور على هذا الحاسوب. يؤدي حذفه إلى إيقاف إرسال الرسائل ومسح إعداداته (حساب الإرسال وكلمة مرور التطبيق)؛ ويصبح أقدم حساب متبقٍّ هو المالك ويمكنه إعداده من جديد.',
  'settings.deleteAccount.ownerBoth':
    'حسابك هو مالك الوصول عن بُعد والبريد الإلكتروني لإعادة تعيين كلمة المرور على هذا الحاسوب. يؤدي حذفه إلى إيقاف كليهما ومسح إعداداتهما (عنوان DuckDNS ورمزه المميز، والشهادة، وحساب الإرسال وكلمة مرور التطبيق)؛ ويصبح أقدم حساب متبقٍّ هو مالكهما ويمكنه إعدادهما من جديد.',
  // The owner line on the Your Personal Diary server (hosted mode): its owner is DIARY_OWNER_ID only, and deleting
  // the owner erases the mail settings and the addresses chosen for the website (the address written on it and the
  // address of its "Contact us" form), and promotes nobody (server/src/hosted/owner.ts, server/src/hosted/site-contact.ts,
  // docs/API.md "בעלות"). It names the page exactly as its title: "Owner settings" (shell.route.ownerSettings). A
  // connected domain is not bound to the owner account, so it keeps working (docs/server-tasks/OWNER-PAGE.md, decision
  // I.17); if the Domain card waits for a later version, the sentence "A connected domain keeps working." is left out.
  'settings.deleteAccount.ownerHosted':
    'حسابك هو مالك خادم اليوميات. يؤدي حذفه إلى إيقاف رسائل إعادة تعيين كلمة المرور لجميع الحسابات ورسائل نموذج «اتصل بنا» في الموقع، ومسح إعدادات البريد (حساب الإرسال وكلمة مرور التطبيق) والعناوين التي اخترتها للموقع، فيعود الموقع إلى عرض عنوانه الأصلي. أما النطاق المربوط فيظل يعمل. لن يصبح أي حساب آخر هو المالك، لذلك لن يتمكن أحد من فتح صفحة «إعدادات المالك» أو إعداد أرشيف للخادم. إذا سجّلت من جديد فسيحصل حسابك الجديد على معرّف حساب جديد، ويجب تعيين DIARY_OWNER_ID عليه في الخادم مرة أخرى.',

  // Diagnostics card (src/pages/settings/DiagnosticsSection.tsx, desktop only)
  'settings.diagnostics.title': 'التشخيص',
  'settings.diagnostics.hint': 'معلومات تقنية عن الخادم المحلي الذي يعمل في الخلفية. مفيدة إذا كان هناك شيء لا يعمل.',
  'settings.diagnostics.uiVersion': 'إصدار الواجهة',
  'settings.diagnostics.serverVersion': 'إصدار الخادم',
  'settings.diagnostics.port': 'المنفذ',
  'settings.diagnostics.lanStatus': 'الوصول عبر الشبكة',
  'settings.diagnostics.lanOn': 'مفعّل',
  'settings.diagnostics.lanOff': 'متوقف',
  'settings.diagnostics.startedAt': 'وقت التشغيل',
  'settings.diagnostics.showServerLog': 'عرض سجل الخادم',
  'settings.diagnostics.hideServerLog': 'إخفاء سجل الخادم',
  'settings.diagnostics.serverLog': 'سجل الخادم',
  'settings.diagnostics.serverLogEmpty': 'سجل الخادم فارغ.',
  'settings.diagnostics.serverLogLoaded':
    'تم تحميل سجل الخادم: {count, plural, zero {# سطر} one {سطر واحد} two {سطران} few {# أسطر} many {# سطرًا} other {# سطر}}.',
  'settings.diagnostics.serverLogFailed': 'تعذّرت قراءة سجل الخادم.',
  'settings.diagnostics.restartServer': 'إعادة تشغيل الخادم',
  'settings.diagnostics.restartTitle': 'إعادة تشغيل الخادم',
  'settings.diagnostics.restartMessage':
    'سيُغلق الخادم المحلي ثم يُشغَّل من جديد، وستُعاد تحميل الواجهة لتتصل به مجددًا. إذا لم يكن خيار «تذكّرني» محددًا، فقد يلزم تسجيل الدخول مرة أخرى.',
  'settings.diagnostics.restartConfirm': 'إعادة التشغيل',
  'settings.diagnostics.restarting': 'تجري إعادة تشغيل الخادم. ستُعاد تحميل الواجهة بعد لحظات.',
  'settings.diagnostics.restartFailed': 'فشلت إعادة تشغيل الخادم.',

  // Data card: phone (LAN) access, desktop only (src/pages/settings/LanAccessSection.tsx)
  'settings.lan.title': 'الوصول من الهاتف عبر الشبكة المنزلية',
  'settings.lan.label': 'الوصول من الهاتف عبر الشبكة المنزلية',
  'settings.lan.hint': 'سيستمع الخادم المحلي أيضًا على شبكة Wi-Fi المنزلية، ليمكن فتح اليوميات نفسها من الهاتف. ولا تغادر البيانات المنزل أبدًا.',
  'settings.lan.onlyFromComputer': 'لا يمكن تشغيل الوصول من الهاتف أو إيقافه إلا من الحاسوب المثبَّتة عليه اليوميات.',
  'settings.lan.enabled': 'تم تشغيل الوصول من الهاتف.',
  'settings.lan.disabled': 'تم إيقاف الوصول من الهاتف.',
  'settings.lan.ownerOnly': 'لا يمكن تشغيل الوصول من الهاتف أو إيقافه إلا للحساب الذي يملك هذا الحاسوب (أول حساب أُنشئ عليه).',
  'settings.lan.statusOn': 'الوصول من الهاتف مُفعّل.',
  'settings.lan.statusOff': 'الوصول من الهاتف مُعطّل.',
  'settings.lan.confirmTitle': 'تشغيل الوصول من الهاتف',
  'settings.lan.confirmMessage': 'ستتمكن الهواتف والحواسيب على الشبكة المنزلية من فتح صفحة تسجيل الدخول إلى اليوميات. للتأكيد، أدخل كلمة مرور حسابك.',
  'settings.lan.urlsTitle': 'العناوين التي تُفتح على الهاتف',
  'settings.lan.noUrls': 'لم يُعثر على عنوان شبكة. يُرجى التأكد من اتصال الحاسوب بشبكة Wi-Fi ثم المحاولة مرة أخرى.',
  'settings.lan.copy': 'نسخ',
  'settings.lan.copyName': 'نسخ {url}',
  'settings.lan.copied': 'تم نسخ العنوان {url}.',
  'settings.lan.copyFailed': 'فشل النسخ. يمكن تحديد العنوان ونسخه يدويًا.',
  'settings.lan.instructionsTitle': 'كيفية الاتصال من الهاتف',
  'settings.lan.instructions.sameNetwork': 'التأكد من أن الهاتف متصل بشبكة Wi-Fi نفسها المتصل بها الحاسوب.',
  'settings.lan.instructions.openUrl': 'فتح أحد العناوين أعلاه في متصفح الهاتف وتسجيل الدخول باسم المستخدم وكلمة المرور نفسيهما.',
  'settings.lan.instructions.firewall': 'في المرة الأولى قد يطلب جدار حماية Windows إذنًا - يُسمح بالوصول على الشبكات الخاصة فقط.',
  'settings.lan.instructions.sameServer': 'يرى الهاتف تمامًا ما يجري على الحاسوب، لأن كليهما يعمل مع الخادم المحلي نفسه.',

  // Backup page: backup card (src/pages/settings/BackupCreateSection.tsx)
  'settings.backup.title': 'النسخ الاحتياطي',
  'settings.backup.explanation':
    'ملف النسخة الاحتياطية نسخة مشفّرة من اليوميات كاملة (التدوينات والعادات وأحداث التقويم والإعدادات) بصيغة ‎.mpd. يُنصح بحفظه في مكان آمن - مثل قرص خارجي. ولا يمكن فتحه دون كلمة المرور.',
  'settings.backup.ownPassword': 'كلمة مرور مختلفة للنسخة الاحتياطية',
  'settings.backup.ownPasswordHint': 'افتراضيًا تُشفَّر النسخة الاحتياطية بكلمة مرور الحساب. ويمكن اختيار كلمة مرور مختلفة لهذا الملف فقط.',
  'settings.backup.password': 'كلمة مرور النسخة الاحتياطية',
  'settings.backup.passwordConfirm': 'تأكيد كلمة مرور النسخة الاحتياطية',
  'settings.backup.create': 'إنشاء ملف نسخة احتياطية',
  'settings.backup.fileFilter': 'ملف نسخة احتياطية مشفّر',
  'settings.backup.created': 'تم إنشاء النسخة الاحتياطية: {fileName} ({size}).',

  // Backup page: restore card (src/pages/settings/RestoreSection.tsx)
  'settings.restore.title': 'الاستعادة من نسخة احتياطية',
  'settings.restore.explanation': 'تستبدل الاستعادة اليوميات الحالية بمحتوى ملف النسخة الاحتياطية. ولا تتغير كلمة مرور الحساب.',
  'settings.restore.pickFile': 'اختيار ملف نسخة احتياطية',
  'settings.restore.fileField': 'ملف النسخة الاحتياطية',
  'settings.restore.fileHint': 'ملف ‎.mpd أُنشئ في هذه الصفحة.',
  'settings.restore.chosenFile': 'الملف',
  'settings.restore.fileSize': 'الحجم',
  'settings.restore.fileStatus': 'الحالة',
  'settings.restore.inspecting': 'جارٍ فحص الملف…',
  'settings.restore.action': 'الاستعادة من النسخة الاحتياطية',
  'settings.restore.confirmTitle': 'الاستعادة من النسخة الاحتياطية؟',
  'settings.restore.warning':
    'ستُستبدل اليوميات الحالية - بكل تدويناتها وعاداتها وأحداث التقويم فيها وإعداداتها - بمحتوى ملف النسخة الاحتياطية، ولا يمكن التراجع عن ذلك. يُنصح بإنشاء نسخة احتياطية من اليوميات الحالية أولًا.',
  'settings.restore.confirm': 'استعادة',
  'settings.restore.done':
    'اكتملت الاستعادة: {entries, plural, zero {# تدوينة} one {تدوينة واحدة} two {تدوينتان} few {# تدوينات} many {# تدوينة} other {# تدوينة}} و{habits, plural, zero {# عادة} one {عادة واحدة} two {عادتان} few {# عادات} many {# عادة} other {# عادة}}.',
  'settings.restore.needFile': 'يُرجى اختيار ملف نسخة احتياطية',
  'settings.restore.invalidFile': 'الملف المختار ليس ملف نسخة احتياطية صالحًا',

  // Backup page: export card (src/pages/settings/ExportSection.tsx)
  'settings.export.title': 'التصدير',
  'settings.export.explanation':
    'ينشئ التصدير ملفًا مقروءًا (غير مشفّر) من التدوينات، مثلًا للقراءة أو الطباعة أو الاستخدام في برنامج آخر. لذا يُنصح بحفظه بعناية. وتتضمّن ملفات TXT وJSON وPDF أيضًا أحداث التقويم.',
  'settings.export.format': 'الصيغة',
  'settings.export.formatOption.txt': 'TXT - نص',
  'settings.export.formatOption.csv': 'CSV - جدول',
  'settings.export.formatOption.json': 'JSON - بيانات كاملة',
  'settings.export.formatOption.pdf': 'PDF - مستند',
  'settings.export.formatHint.txt': 'ملف نصي بسيط يُفتح على أي حاسوب أو هاتف',
  'settings.export.formatHint.csv': 'للفتح في Excel أو في جدول بيانات',
  'settings.export.formatHint.json': 'كل الحقول، مناسب للنقل إلى برنامج آخر',
  'settings.export.formatHint.pdf': 'مستند منسَّق للقراءة والطباعة',
  'settings.export.filter.txt': 'ملف نصي',
  'settings.export.filter.csv': 'ملف CSV',
  'settings.export.filter.json': 'ملف JSON',
  'settings.export.filter.pdf': 'مستند PDF',
  'settings.export.from': 'من تاريخ',
  'settings.export.to': 'إلى تاريخ',
  'settings.export.rangeHint': 'يُترك الحقلان فارغين لتصدير اليوميات كاملة.',
  'settings.export.rangeError': 'يجب أن يكون تاريخ الانتهاء مساويًا لتاريخ البدء أو بعده',
  'settings.export.includeHabits': 'تضمين العادات والتسجيلات',
  'settings.export.includeHabitsCsv': 'يحتوي ملف CSV على التدوينات فقط. تُضمَّن العادات في TXT وJSON وPDF.',
  'settings.export.action': 'تصدير',
  'settings.export.done':
    'اكتمل التصدير: {count, plural, zero {# تدوينة} one {تدوينة واحدة} two {تدوينتان} few {# تدوينات} many {# تدوينة} other {# تدوينة}}.',
  'settings.export.doneWithFile':
    'اكتمل التصدير: {count, plural, zero {# تدوينة} one {تدوينة واحدة} two {تدوينتان} few {# تدوينات} many {# تدوينة} other {# تدوينة}}. {fileName}',
  'settings.export.downloaded': 'اكتمل التصدير. تم تنزيل الملف {fileName}.',

  // Remote access card (src/pages/settings/RemoteAccessSection.tsx; the Privacy card's confirmation in PrivacySection.tsx)
  'settings.remote.title': 'الوصول عن بُعد',
  'settings.remote.intro':
    'يمكنك فتح يومياتك من أي مكان - من هاتفك أو من حاسوب آخر - عبر عنوان DuckDNS الخاص بك. تبقى اليوميات على هذا الحاسوب ولا يُرفع أي شيء إلى سحابة: هذا الحاسوب هو الذي يجيب عبر اتصال HTTPS مشفّر.',
  'settings.remote.switchLabel': 'السماح بالوصول من الإنترنت',
  'settings.remote.switchHint':
    'متوقف افتراضيًا. أثناء تشغيله يتصل هذا الحاسوب بخدمة DuckDNS (ليبقى عنوانك مشيرًا إليه) وبخدمة Let’s Encrypt (لشهادة الأمان)، لذلك يُوقَف وضع الخصوصية دون اتصال.',
  'settings.remote.enabled': 'تم تشغيل الوصول عن بُعد. قد يستغرق الإعداد نحو دقيقتين؛ وتتحدث الحالة أدناه تلقائيًا.',
  'settings.remote.disabled': 'تم إيقاف الوصول عن بُعد. لم يعد من الممكن فتح اليوميات من الإنترنت.',
  'settings.remote.offlineTurnedOff': 'تم إيقاف وضع الخصوصية دون اتصال، لأن الوصول عن بُعد يتصل بـDuckDNS وLet’s Encrypt.',
  'settings.remote.detailsTitle': 'تفاصيل الاتصال',
  'settings.remote.hostname': 'عنوان DuckDNS',
  'settings.remote.hostnameHint': 'الاسم الذي أنشأته في duckdns.org، مثل yourpersonaldiary.duckdns.org.',
  'settings.remote.hostnameInvalid': 'يُرجى إدخال اسم DuckDNS مثل yourpersonaldiary.duckdns.org (أحرف إنجليزية وأرقام وشرطات).',
  'settings.remote.token': 'رمز DuckDNS المميز (token)',
  'settings.remote.tokenHint':
    'يظهر أعلى صفحتك في duckdns.org بعد تسجيل الدخول. يُحفظ مشفّرًا على هذا الحاسوب ولن يُعرض مرة أخرى.',
  'settings.remote.tokenSaved': 'هناك رمز محفوظ. يُترك الحقل فارغًا للإبقاء عليه، أو يُدخَل رمز جديد لاستبداله.',
  'settings.remote.tokenMissing': 'يُرجى إدخال رمز DuckDNS.',
  'settings.remote.tokenInvalid': 'يبدو رمز DuckDNS هكذا: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx (أرقام وأحرف من a إلى f).',
  'settings.remote.showToken': 'إظهار الرمز',
  'settings.remote.publicPort': 'المنفذ على جهاز التوجيه (الراوتر)',
  'settings.remote.publicPortHint':
    'المنفذ الذي يصل عبره الإنترنت إلى هذا الحاسوب. المنفذ 443 هو منفذ HTTPS القياسي؛ لا يُنصح بتغييره إلا إذا كان مزوّد الإنترنت يحجبه.',
  'settings.remote.portInvalid': 'يُرجى إدخال عدد صحيح بين 1 و65535.',
  'settings.remote.upnp': 'فتح منفذ الراوتر تلقائيًا (UPnP)',
  'settings.remote.upnpHint': 'يعمل مع معظم أجهزة الراوتر المنزلية. وإن لم ينجح، فالتعليمات أدناه تشرح كيفية فتح المنفذ يدويًا.',
  'settings.remote.save': 'حفظ التفاصيل',
  'settings.remote.saved': 'تم حفظ تفاصيل الوصول عن بُعد.',
  'settings.remote.test': 'اختبار الاتصال',
  'settings.remote.testTitle': 'نتائج اختبار الاتصال',
  'settings.remote.testDone': 'انتهى اختبار الاتصال: نجح {passed} من أصل {total} من الفحوص.',
  'settings.remote.statusTitle': 'الحالة',
  'settings.remote.busy': 'جارٍ إعداد الوصول عن بُعد. قد يستغرق ذلك نحو دقيقتين؛ وتتحدث القائمة تلقائيًا.',
  'settings.remote.ready': 'الوصول عن بُعد جاهز. عنوان يومياتك: {url}',
  'settings.remote.failed': 'تعذّر إعداد الوصول عن بُعد: {message}',
  'settings.remote.lastError': 'آخر مشكلة: {message}',
  'settings.remote.nextRetry': 'المحاولة التلقائية التالية: {time}.',
  'settings.remote.stepAt': 'آخر تحديث {time}',
  'settings.remote.state.idle': 'لم يبدأ',
  'settings.remote.state.running': 'قيد التنفيذ',
  'settings.remote.state.ok': 'تم',
  'settings.remote.state.error': 'فشل',
  'settings.remote.state.warning': 'تحذير',
  'settings.remote.state.skipped': 'تم التخطي',
  'settings.remote.step.duckdns': 'عنوان DuckDNS',
  'settings.remote.step.certificate': 'شهادة الأمان (Let’s Encrypt)',
  'settings.remote.step.listener': 'الاتصال الآمن (HTTPS)',
  'settings.remote.step.upnp': 'منفذ الراوتر',
  'settings.remote.check.duckdns': 'تحديث DuckDNS',
  'settings.remote.check.upnp': 'الراوتر (UPnP)',
  'settings.remote.check.dns': 'البحث عن العنوان (DNS)',
  'settings.remote.check.https': 'اتصال HTTPS',
  'settings.remote.publicIp': 'عنوان IP العام',
  'settings.remote.unknown': 'غير معروف',
  'settings.remote.certificate': 'الشهادة',
  'settings.remote.certificateValid':
    'صالحة حتى {date} ({days, plural, zero {لم يتبقَّ أي يوم} one {يتبقى يوم واحد} two {يتبقى يومان} few {تتبقى # أيام} many {يتبقى # يومًا} other {يتبقى # يوم}})، صادرة عن {issuer}. وتُجدَّد تلقائيًا.',
  'settings.remote.certificateStaging': 'هذه شهادة تجريبية (Let’s Encrypt staging)؛ وستُظهر المتصفحات تحذيرًا بشأنها.',
  'settings.remote.noCertificate': 'لا توجد شهادة بعد.',
  'settings.remote.renew': 'تجديد الشهادة',
  'settings.remote.renewStarted': 'بدأ تجديد الشهادة. قد يستغرق ذلك نحو دقيقتين.',
  'settings.remote.urlTitle': 'عنوان يومياتك',
  'settings.remote.urlHint': 'يمكن فتح هذا العنوان على هاتفك أو على أي حاسوب، ثم تسجيل الدخول باسم المستخدم وكلمة المرور.',
  'settings.remote.noUrl': 'سيظهر العنوان هنا عندما يصبح الاتصال الآمن جاهزًا.',
  'settings.remote.qrLabel': 'رمز QR للعنوان {url}',
  'settings.remote.qrHint': 'يمكن مسح الرمز بكاميرا الهاتف لفتح العنوان.',
  'settings.remote.instructionsTitle': 'كيف يعمل وما المطلوب',
  'settings.remote.instructions.account':
    'إنشاء حساب مجاني في duckdns.org، وإضافة اسم (مثل yourpersonaldiary) ونسخ الرمز المميز الظاهر في الصفحة.',
  'settings.remote.instructions.enter':
    'إدخال الاسم والرمز أعلاه، وتحديد «السماح بالوصول من الإنترنت»، ثم كتابة كلمة مرور حسابك واختيار «حفظ».',
  'settings.remote.instructions.firstCertificate': 'قد تستغرق الشهادة الأولى نحو دقيقتين. وتتحدث قائمة الحالة تلقائيًا.',
  'settings.remote.instructions.keepOn': 'إبقاء هذا الحاسوب قيد التشغيل وتطبيق اليوميات مفتوحًا: لا يمكن الوصول إلى اليوميات إلا أثناء عمل الاثنين.',
  'settings.remote.instructions.manualForward':
    'إذا تعذّر فتح منفذ الراوتر تلقائيًا، فيمكن فتح إعدادات الراوتر وتوجيه المنفذ الخارجي {publicPort} (TCP) إلى عنوان هذا الحاسوب {ip}، المنفذ {port}.',
  'settings.remote.instructions.manualForwardNoIp':
    'إذا تعذّر فتح منفذ الراوتر تلقائيًا، فيمكن فتح إعدادات الراوتر وتوجيه المنفذ الخارجي {publicPort} (TCP) إلى هذا الحاسوب (عنوانه على الشبكة المنزلية)، المنفذ {port}.',
  'settings.remote.instructions.signIn': 'على الهاتف: فتح العنوان وتسجيل الدخول باسم المستخدم وكلمة المرور - وكل ما كتبته موجود هناك.',
  'settings.remote.instructions.firewall':
    'إذا سأل جدار حماية Windows عن السماح للملف diary-server.exe (وهو جزء من Your Personal Diary)، فيجب السماح بذلك (وقد يتطلب ذلك موافقة المسؤول). وإلا فستُحظر الاتصالات القادمة من الإنترنت.',
  'settings.remote.instructions.atHome':
    'في المنزل، على الشبكة نفسها، قد لا يُفتح عنوان الإنترنت (لا تدعم أجهزة راوتر كثيرة ذلك). في هذه الحالة يُستخدم خيار «الوصول من الهاتف عبر الشبكة المنزلية» بدلًا منه.',
  'settings.remote.privacyNote':
    'الخصوصية: تبقى تدويناتك على هذا الحاسوب ولا تنتقل - مشفّرة - إلا إلى الأجهزة التي يُسجَّل الدخول منها. تعرف خدمة DuckDNS عنوان IP العام لهذا الحاسوب، وتعرف Let’s Encrypt اسم عنوانك. يستطيع كل من يعرف العنوان الوصول إلى صفحة تسجيل الدخول، لذا يُنصح باستخدام كلمة مرور قوية؛ وتكرار كلمات المرور الخاطئة يمنع تسجيل الدخول من الأجهزة الأخرى لمدة 15 دقيقة (ويمكن دائمًا تسجيل الدخول من هذا الحاسوب). ولا يمكن إنشاء حسابات جديدة عبر الإنترنت.',
  'settings.remote.offlineConflictTitle': 'تشغيل وضع الخصوصية دون اتصال؟',
  'settings.remote.offlineConflictMessage':
    'لا يسمح وضع الخصوصية دون اتصال بالاتصالات التي يحتاج إليها الوصول عن بُعد (DuckDNS وLet’s Encrypt). تشغيله يوقف الوصول عن بُعد أيضًا، ولن يعود من الممكن فتح اليوميات من الإنترنت.',
  'settings.remote.offlineConflictConfirm': 'إيقاف الوصول عن بُعد',
  'settings.remote.disabledByOffline': 'تم إيقاف الوصول عن بُعد.',
  'settings.remote.offlineConflictPassword': 'يُرجى إدخال كلمة مرور حسابك لإيقاف الوصول عن بُعد.',
  // Ownership and the locked card (only the account that set remote access up can view or change it).
  'settings.remote.ownerNote': 'حسابك وحده يمكنه عرض هذه الإعدادات أو تغييرها. ولا ترى الحسابات الأخرى على هذا الحاسوب هذه البطاقة.',
  'settings.remote.setupOwnerNote': 'الحساب الذي يحفظ هذه الإعدادات يصبح الحساب الوحيد على هذا الحاسوب الذي يمكنه عرضها أو تغييرها.',
  'settings.remote.currentTitle': 'الإعدادات الحالية',
  'settings.remote.summary.state': 'الوصول عن بُعد',
  'settings.remote.summary.on': 'مفعّل',
  'settings.remote.summary.off': 'متوقف',
  'settings.remote.summary.tokenSaved': 'محفوظ (مشفّر، ولا يُعرض أبدًا)',
  'settings.remote.summary.upnp': 'فتح منفذ الراوتر',
  'settings.remote.summary.upnpAuto': 'تلقائيًا (UPnP)',
  'settings.remote.summary.upnpManual': 'يدويًا، في إعدادات الراوتر',
  'settings.remote.lockedHint': 'الإعدادات مقفلة. لتغييرها، يُرجى اختيار «تغيير الإعدادات» وإدخال كلمة مرور حسابك.',
  'settings.remote.change': 'تغيير الإعدادات',
  'settings.remote.unlockTitle': 'تغيير إعدادات الوصول عن بُعد',
  'settings.remote.unlockMessage':
    'لحماية يومياتك، يُرجى إدخال كلمة مرور حسابك قبل تغيير مكان الوصول إليها من الإنترنت وطريقته.',
  'settings.remote.unlocked': 'الإعدادات مفتوحة للتعديل. يمكن تغيير التفاصيل ثم اختيار «حفظ».',
  'settings.remote.editCancelled': 'لم تُجرَ أي تغييرات. وقد قُفلت الإعدادات مجددًا.',
  'settings.remote.savedLocked': 'تم حفظ إعدادات الوصول عن بُعد وقفلها مجددًا.',
  'settings.remote.password': 'كلمة مرور حسابك',
  'settings.remote.passwordHint': 'مطلوبة للحفظ. ومنذ ذلك الحين لن يتمكن من عرض الوصول عن بُعد أو تغييره إلا هذا الحساب.',
  'settings.remote.passwordMissing': 'يُرجى إدخال كلمة مرور حسابك.',
  'settings.remote.wrongPassword': 'كلمة المرور غير صحيحة.',
  // E-mail for password reset (src/pages/settings/MailSection.tsx; owner-only, locked after setup, like remote access).
  'settings.mail.title': 'البريد الإلكتروني لإعادة تعيين كلمة المرور',
  'settings.mail.intro':
    'عندما ينسى أحدٌ كلمة مروره، ترسل إليه اليوميات عبر البريد الإلكتروني رابطًا ورمزًا لاختيار كلمة مرور جديدة. ولهذا تحتاج اليوميات إلى حساب بريد إلكتروني ترسل منه، مثل عنوان Gmail الذي أُنشئ خصيصًا لليوميات.',
  'settings.mail.ownerNote':
    'حسابك وحده يمكنه عرض هذه الإعدادات أو تغييرها. ولا ترى الحسابات الأخرى على هذا الحاسوب هذه البطاقة.',
  // The Mail card on a hosted server (MailSettingsView.hostedRule; docs/server-tasks/OWNER-PAGE.md B.13): one of these
  // two paragraphs, right after the owner note. Translator note: {address} is the website's original address (an
  // e-mail address, shown left to right): keep it at the end, after the colon.
  'settings.mail.hostedRule':
    'يُبلَّغ عن كل تغيير هنا برسالة بريد إلكتروني إلى عنوان حسابك وإلى العنوان الأصلي للموقع. على هذا الخادم، لا يُرسَل البريد الإلكتروني إلا عبر Gmail، ومن العنوان الأصلي للموقع فقط: {address}',
  // The same, when the release has no original address (only the Gmail rule applies)
  'settings.mail.hostedRuleGmail':
    'على هذا الخادم، لا يُرسَل البريد الإلكتروني إلا عبر Gmail. ويُبلَّغ عن كل تغيير هنا برسالة بريد إلكتروني إلى عنوان حسابك.',
  'settings.mail.setupOwnerNote':
    'الحساب الذي يحفظ هذه الإعدادات يصبح الحساب الوحيد على هذا الحاسوب الذي يمكنه عرضها أو تغييرها.',
  'settings.mail.switchLabel': 'إرسال رسائل إعادة تعيين كلمة المرور',
  'settings.mail.switchHint':
    'ما دام هذا الخيار مفعّلًا، لا تتصل اليوميات بخادم البريد إلا لإرسال رسائل إعادة تعيين كلمة المرور والرسائل التجريبية.',
  'settings.mail.detailsTitle': 'حساب الإرسال',
  'settings.mail.address': 'عنوان Gmail',
  'settings.mail.addressHint': 'تُرسَل الرسائل من هذا العنوان باسم المرسِل «Your Personal Diary».',
  'settings.mail.addressInvalid': 'يُرجى إدخال عنوان بريد إلكتروني صالح.',
  'settings.mail.appPassword': 'كلمة مرور التطبيق',
  'settings.mail.appPasswordHint':
    'كلمة مرور التطبيق المكوّنة من 16 حرفًا التي أنشأتها Google لليوميات، وليست كلمة مرور Gmail المعتادة. المسافات لا تهم.',
  'settings.mail.appPasswordSaved':
    'توجد كلمة مرور تطبيق محفوظة (مشفّرة، ولا تُعرض أبدًا). للإبقاء عليها، يُرجى ترك الحقل فارغًا.',
  'settings.mail.appPasswordMissing': 'يُرجى إدخال كلمة مرور التطبيق.',
  'settings.mail.appPasswordGmail':
    'تتكوّن كلمة مرور التطبيق في Gmail من 16 حرفًا. كلمة مرور Gmail المعتادة لا تعمل هنا.',
  'settings.mail.advanced': 'خيارات متقدمة: خادم البريد',
  'settings.mail.host': 'خادم البريد الصادر (SMTP)',
  'settings.mail.hostHint': 'لـ Gmail: smtp.gmail.com',
  'settings.mail.hostInvalid': 'يُرجى إدخال اسم خادم البريد، مثل smtp.gmail.com.',
  'settings.mail.port': 'المنفذ',
  'settings.mail.portHint': '465 مع SSL/TLS، و587 مع STARTTLS',
  'settings.mail.portInvalid': 'يُرجى إدخال رقم منفذ من 1 إلى 65535.',
  'settings.mail.security': 'التشفير',
  'settings.mail.security.tls': 'SSL/TLS (عادةً المنفذ 465)',
  'settings.mail.security.starttls': 'STARTTLS (عادةً المنفذ 587)',
  'settings.mail.password': 'كلمة مرور حسابك',
  'settings.mail.passwordHint':
    'كلمة مرور حسابك في اليوميات. مطلوبة للحفظ، ومنذ ذلك الحين لن يتمكن من عرض هذه الإعدادات أو تغييرها إلا هذا الحساب.',
  'settings.mail.passwordMissing': 'يُرجى إدخال كلمة مرور حسابك.',
  'settings.mail.wrongPassword': 'كلمة المرور غير صحيحة.',
  'settings.mail.saved': 'تم حفظ إعدادات البريد الإلكتروني.',
  'settings.mail.savedLocked': 'تم حفظ إعدادات البريد الإلكتروني وقفلها.',
  'settings.mail.enabled': 'إرسال رسائل إعادة تعيين كلمة المرور مفعّل. للتحقق منه، يُرجى اختيار «إرسال رسالة تجريبية».',
  'settings.mail.disabled': 'إرسال رسائل إعادة تعيين كلمة المرور متوقف.',
  'settings.mail.notReady': 'لا يمكن إرسال الرسائل بعد: البيانات غير مكتملة. لإكمالها، يُرجى اختيار «تغيير الإعدادات».',
  'settings.mail.currentTitle': 'الإعدادات الحالية',
  'settings.mail.summary.state': 'إرسال رسائل إعادة التعيين',
  'settings.mail.summary.on': 'مفعّل',
  'settings.mail.summary.off': 'متوقف',
  'settings.mail.summary.address': 'يُرسَل من',
  'settings.mail.summary.appPassword': 'كلمة مرور التطبيق',
  'settings.mail.summary.appPasswordSaved': 'محفوظة (مشفّرة، ولا تُعرض أبدًا)',
  'settings.mail.summary.server': 'خادم البريد',
  'settings.mail.summary.serverValue': '{host}، المنفذ {port}، {security}',
  'settings.mail.lockedHint': 'الإعدادات مقفلة. لتغييرها، يُرجى اختيار «تغيير الإعدادات» وإدخال كلمة مرور حسابك.',
  'settings.mail.change': 'تغيير الإعدادات',
  'settings.mail.unlockTitle': 'تغيير إعدادات البريد الإلكتروني',
  'settings.mail.unlockMessage':
    'لحماية يومياتك، يُرجى إدخال كلمة مرور حسابك قبل تغيير الحساب الذي ترسل منه اليوميات الرسائل.',
  'settings.mail.unlocked': 'الإعدادات مفتوحة للتعديل. يمكن تغيير التفاصيل ثم اختيار «حفظ».',
  'settings.mail.editCancelled': 'لم تُجرَ أي تغييرات. وقد قُفلت الإعدادات مجددًا.',
  'settings.mail.test': 'إرسال رسالة تجريبية',
  'settings.mail.testHint': 'تُرسَل رسالة قصيرة إلى عنوانك: {email}.',
  'settings.mail.testNoEmail':
    'لا يوجد لحسابك عنوان بريد إلكتروني بعد. لاستلام الرسالة التجريبية، يُرجى إضافة عنوان في الإعدادات > الحساب.',
  'settings.mail.testSent':
    'أُرسلت رسالة تجريبية إلى {email}. يُرجى التحقق من البريد الوارد (ومن مجلد الرسائل غير المرغوب فيها).',
  'settings.mail.testFailed': 'تعذّر إرسال الرسالة التجريبية. {message}',
  'settings.mail.instructionsTitle': 'كيفية الحصول على كلمة مرور تطبيق من Gmail',
  'settings.mail.instructions.signIn': 'تسجيل الدخول في myaccount.google.com إلى حساب Gmail الذي سترسل منه اليوميات.',
  'settings.mail.instructions.twoStep':
    'فتح «الأمان» وتفعيل التحقق بخطوتين. لا توفّر Google كلمات مرور التطبيقات إلا للحسابات التي فُعِّل فيها التحقق بخطوتين.',
  'settings.mail.instructions.create':
    'فتح myaccount.google.com/apppasswords (أو البحث عن «كلمات مرور التطبيقات» في حساب Google)، وكتابة اسم مثل «Your Personal Diary»، ثم اختيار «إنشاء».',
  'settings.mail.instructions.copy':
    'تعرض Google كلمة مرور من 16 حرفًا مرة واحدة فقط. تُكتب هنا في حقل «كلمة مرور التطبيق» (المسافات لا تهم)، ثم تُدخَل كلمة مرور حسابك ويُختار «حفظ».',
  'settings.mail.instructions.test': 'اختيار «إرسال رسالة تجريبية» والتأكد من وصولها إلى البريد الوارد.',
  'settings.mail.whyAppPassword':
    'لماذا كلمة مرور تطبيق؟ ترفض Google كلمة مرور Gmail المعتادة في برامج البريد، لذا لا تعمل هنا. أما كلمة مرور التطبيق فلا تُستخدم إلا للبريد، ويمكن إلغاؤها من حساب Google في أي وقت.',
  'settings.mail.privacyNote':
    'تُحفَظ كلمة مرور التطبيق مشفّرةً على هذا الحاسوب ولا تُعرض مرة أخرى. لا تحتوي الرسائل إلا على رابط إعادة التعيين ورمزها، ولا شيء من يومياتك أبدًا.',

  // Your Personal Diary server (src/pages/settings/PrivacySection.tsx; the published apps, the web UI it serves)
  'settings.hosted.reassurance': 'تُخزَّن يومياتك على خادم Your Personal Diary وتُشفَّر بكلمة مرورك.',
  'settings.hosted.serverAddress': 'خادم اليوميات: {host}',
  'settings.hosted.offlineHint': 'عند تشغيل هذا الوضع لا يُسمح للتطبيق نفسه بفتح أي اتصال بالشبكة سوى بخادم اليوميات.',
  // Server card (src/pages/settings/ServerSection.tsx): hosted server, its owner only (docs/android-tasks/SERVER-CARD.md)
  'settings.server.title': 'الخادم',
  'settings.server.intro': 'حالة خادم Your Personal Diary. لا يرى هذه البطاقة غيرك بصفتك مالك الخادم.',
  'settings.server.refresh': 'تحديث',
  'settings.server.refreshed': 'تم تحديث حالة الخادم.',
  'settings.server.version': 'الإصدار',
  'settings.server.uptime': 'مدة التشغيل',
  'settings.server.accounts': 'الحسابات',
  'settings.server.accountsValue': '{count} من {max} كحد أقصى',
  'settings.server.registrations': 'حسابات جديدة خلال آخر 24 ساعة',
  'settings.server.disk': 'القرص',
  'settings.server.diskValue': '{used} مستخدمة، {free} متاحة ({percent})',
  'settings.server.diskLow':
    'المساحة المتاحة على القرص {percent} فقط. يُرجى توسيع القرص قريبًا («حجم القرص»، أدناه): عندما يمتلئ القرص لا يمكن حفظ التغييرات بعد ذلك.',
  // "Enough for" row (ServerStatus.capacity, 2026-11-13): {count} picks the plural form; {users}, {atQuota} and {max} arrive formatted with the grouping of the language
  'settings.server.capacity': 'السعة التقديرية',
  'settings.server.capacityValue':
    'نحو {count, plural, zero {{users} مستخدم} one {مستخدم واحد} two {مستخدمَين} few {{users} مستخدمين} many {{users} مستخدمًا} other {{users} مستخدم}} (يكتبون كل يوم لمدة سنتين إلى ثلاث سنوات)؛ و{atQuota} على الأقل حتى لو بلغت يوميات كل مستخدم حدها الأقصى البالغ {quota}',
  'settings.server.capacityValueNoQuota':
    'نحو {count, plural, zero {{users} مستخدم} one {مستخدم واحد} two {مستخدمَين} few {{users} مستخدمين} many {{users} مستخدمًا} other {{users} مستخدم}} (يكتبون كل يوم لمدة سنتين إلى ثلاث سنوات)',
  'settings.server.capacityHint':
    'طريقة التقدير: يشغل كل حساب على القرص نحو {copies, plural, zero {# ضعف} one {# ضعف} two {ضعفَي} few {# أضعاف} many {# ضعفًا} other {# ضعف}} حجم يومياته (اليوميات ونسختها الاحتياطية، وكلتاهما مرة أخرى في كلٍّ من أرشيفَي الخادم)، ويبقى {percent} من القرص فارغًا، وتُحتسب يوميات كل حساب بحجم {size}. متوسط حجم اليوميات اليوم {average}.',
  'settings.server.capacityHintNoDiaries':
    'طريقة التقدير: يشغل كل حساب على القرص نحو {copies, plural, zero {# ضعف} one {# ضعف} two {ضعفَي} few {# أضعاف} many {# ضعفًا} other {# ضعف}} حجم يومياته (اليوميات ونسختها الاحتياطية، وكلتاهما مرة أخرى في كلٍّ من أرشيفَي الخادم)، ويبقى {percent} من القرص فارغًا، وتُحتسب يوميات كل حساب بحجم {size}. لا توجد يوميات بعد.',
  'settings.server.capacityNote':
    'حد الحسابات ({max}) أعلى من هذا التقدير. قبل أن يقترب عدد الحسابات من التقدير، يُرجى توسيع القرص («حجم القرص»، أدناه) أو خفض DIARY_MAX_ACCOUNTS (راجع دليل التشغيل).',
  'settings.server.storage': 'الحفظ على القرص',
  'settings.server.storageOk': 'سليم',
  'settings.server.storageFailed': 'غير سليم - الحفظ يفشل',
  'settings.server.storageAlert':
    'لا يستطيع الخادم حفظ التغييرات على قرصه الآن. يُرجى التحقق من المساحة المتاحة ومن السجل (راجع دليل التشغيل).',
  'settings.server.lastSave': 'آخر حفظ ناجح',
  'settings.server.noSaveYet': 'لا يوجد منذ بدء تشغيل الخادم',
  'settings.server.memory': 'الذاكرة المستخدمة',
  'settings.server.gigabytes': '{value} غيغابايت',
  'settings.server.lastArchive': 'آخر أرشيف للخادم',
  'settings.server.noArchive': 'لا يوجد بعد',
  'settings.server.archiveDueNone': 'لا يوجد أرشيف للخادم بعد. أعِدّ أرشيفًا أدناه ونزّله إلى حاسوبك.',
  'settings.server.archiveDueOld': 'مضى على آخر أرشيف للخادم أكثر من {days} يومًا. أعِدّ أرشيفًا جديدًا أدناه ونزّله إلى حاسوبك.',
  'settings.server.archive.title': 'أرشيف الخادم',
  'settings.server.archive.intro':
    'نسخة مشفّرة من جميع البيانات الموجودة على الخادم، لاستعادته بعد كارثة. تُكتب على قرص الخادم الذي يحتفظ بأحدث نسختين، ثم تنزّلها إلى حاسوبك بأمر في نافذة PowerShell الخاصة بك. لا يمكن تنزيلها أبدًا عبر الموقع أو التطبيق.',
  'settings.server.archive.listTitle': 'الأرشيفات على الخادم',
  'settings.server.archive.created': 'تاريخ الإعداد',
  'settings.server.archive.size': 'الحجم',
  'settings.server.archive.download': 'أمر التنزيل',
  'settings.server.archive.check': 'أمر التحقق',
  'settings.server.archive.copyDownload': 'نسخ أمر التنزيل',
  'settings.server.archive.copyCheck': 'نسخ أمر التحقق',
  'settings.server.archive.copied': 'تم نسخ الأمر.',
  'settings.server.archive.copyFailed': 'فشل النسخ. يمكن تحديد الأمر ونسخه يدويًا.',
  'settings.server.archive.stepsTitle': 'كيفية تنزيل الأرشيف',
  'settings.server.archive.step.open': 'افتح PowerShell على حاسوبك في المجلد الذي تريد حفظ الملف فيه.',
  'settings.server.archive.step.download': 'الصق أمر التنزيل واضغط Enter.',
  'settings.server.archive.step.check': 'الصق أمر التحقق واضغط Enter. يجب أن يطبع True، وإلا فنزّل الملف مرة أخرى.',
  'settings.server.archive.step.keep': 'احفظ الملف دون اتصال بالإنترنت (على قرص خارجي مثلًا)، واحفظ عبارة المرور في مكان آمن منفصل.',
  'settings.server.archive.prepare': 'إعداد أرشيف للخادم',
  'settings.server.archive.formTitle': 'إعداد أرشيف جديد',
  'settings.server.archive.password': 'كلمة مرور حسابك',
  'settings.server.archive.passphrase': 'عبارة مرور الأرشيف',
  'settings.server.archive.passphraseHint': '{min} حرفًا على الأقل. ليست كلمة مرور حسابك - اختر عبارة منفصلة ودوّنها.',
  'settings.server.archive.passphraseRepeat': 'عبارة مرور الأرشيف مرة أخرى',
  'settings.server.archive.passphraseWarning': 'عبارة المرور ضرورية لاستعادة الأرشيف، ولا يمكن استرجاعها إذا ضاعت.',
  'settings.server.archive.passwordMissing': 'يُرجى إدخال كلمة مرور حسابك.',
  'settings.server.archive.passphraseShort': 'يجب أن تتكوّن عبارة مرور الأرشيف من {min} حرفًا على الأقل.',
  'settings.server.archive.passphraseLong': 'يجب ألا تزيد عبارة مرور الأرشيف على {max} حرف.',
  'settings.server.archive.passphraseMismatch': 'عبارتا المرور غير متطابقتين.',
  'settings.server.archive.submit': 'إعداد الأرشيف',
  'settings.server.archive.preparing': 'جارٍ إعداد الأرشيف. قد يستغرق ذلك دقيقة - أبقِ هذه الصفحة مفتوحة.',
  'settings.server.archive.ready': 'الأرشيف {name} ({size}) جاهز. نزّله الآن بالأمر أدناه.',
  'settings.server.archive.busy': 'يجري إعداد أرشيف الآن.',
  'settings.server.archive.nextAt': 'يمكن إعداد الأرشيف التالي ابتداءً من الساعة {time}.',
  // Deletion request by e-mail (src/pages/settings/DeletionRequest.tsx, docs/android-tasks/ADMIN-TOOL.md item 3): the card builds two commands and sends nothing
  'settings.server.deletion.title': 'طلب حذف عبر البريد الإلكتروني',
  'settings.server.deletion.intro':
    'لمن لا يستطيع تسجيل الدخول ويطلب بالبريد الإلكتروني حذف حسابه. لا يستطيع التطبيق نفسه البحث عن الحسابات أو حذفها: اكتب العنوان هنا، فتُعدّ البطاقة أمرين لـ PowerShell على حاسوبك، لا يعملان إلا بتسجيل دخولك إلى Fly. لا يُرسَل أي شيء تكتبه هنا إلى أي مكان.',
  'settings.server.deletion.check': 'تحقّق من أن الطلب وصل من العنوان المسجَّل في الحساب.',
  'settings.server.deletion.email': 'عنوان البريد الإلكتروني لصاحب الطلب',
  'settings.server.deletion.waiting': 'تظهر الأوامر هنا بعد أن تكتب عنوان بريد إلكتروني كاملًا.',
  'settings.server.deletion.encoded':
    'يحتوي هذا العنوان على أحرف كان PowerShell سيغيّرها، لذلك تحمله الأوامر مُرمَّزًا (b64:...)؛ وتفكّ الأداة ترميزه.',
  'settings.server.deletion.find': 'الخطوة 1: العثور على الحساب',
  'settings.server.deletion.findHint':
    'الصقه في PowerShell واضغط Enter. لا يغيّر شيئًا: يعرض اسم المستخدم للحساب وعنوان بريده الإلكتروني وتاريخ تسجيله وحجم يومياته.',
  'settings.server.deletion.copyFind': 'نسخ أمر البحث',
  'settings.server.deletion.username': 'اسم المستخدم الذي عرضه أمر البحث',
  'settings.server.deletion.usernameHint': 'اكتبه تمامًا كما ظهر؛ عندها يظهر أمر الحذف في الأسفل.',
  'settings.server.deletion.usernameInvalid': 'هذا ليس اسم مستخدم: يتكوّن اسم المستخدم من 3 إلى 32 حرفًا أو رقمًا أو نقطة أو شرطة أو شرطة سفلية.',
  'settings.server.deletion.delete': 'الخطوة 2: حذف الحساب',
  'settings.server.deletion.deleteHint':
    'لا تشغّله إلا بعد التحقق من العنوان. يحذف الحساب ويومياته نهائيًا، ولا يمكن التراجع عن ذلك. دوِّن في سجلّك التاريخ الذي يطبعه.',
  'settings.server.deletion.copyDelete': 'نسخ أمر الحذف',
  // Files on the Downloads page, the e-mail lines and Disk size in the Server card (ServerDownloads.tsx, ServerDisk.tsx)
  'settings.server.downloads.title': 'الملفات في صفحة التنزيلات',
  'settings.server.downloads.intro':
    'ملفات التثبيت التي تعرضها صفحة التنزيلات في الموقع لكل نظام، الإصدار الأحدث أولًا - الملفات التي جاءت مع تحديث للخادم والملفات التي رفعتها هنا.',
  'settings.server.downloads.platform': 'النظام',
  'settings.server.downloads.platform.windows': 'Windows',
  'settings.server.downloads.platform.android': 'Android',
  'settings.server.downloads.platform.mac': 'Mac',
  'settings.server.downloads.version': 'الإصدار',
  'settings.server.downloads.size': 'الحجم',
  'settings.server.downloads.date': 'التاريخ',
  'settings.server.downloads.source': 'المصدر',
  'settings.server.downloads.source.image': 'جاء مع تحديث للخادم',
  'settings.server.downloads.source.uploaded': 'مرفوع',
  'settings.server.downloads.empty': 'لا يوجد ملف لهذا النظام بعد.',
  'settings.server.downloads.remove': 'إزالة',
  'settings.server.downloads.removeName': 'إزالة الإصدار {version} لـ {platform}',
  'settings.server.downloads.removeTitle': 'إزالة الإصدار {version} لـ {platform}؟',
  'settings.server.downloads.removeUploaded': 'يُحذف الملف {file} من الخادم ولا تعود صفحة التنزيلات تعرضه.',
  'settings.server.downloads.removeImage':
    'جاء الملف {file} مع تحديث للخادم. لن تعرضه صفحة التنزيلات بعد الآن، حتى بعد تحديثات الخادم اللاحقة.',
  'settings.server.downloads.removeAgain': 'يمكنك نشر هذا الإصدار مرة أخرى لاحقًا من «نشر إصدار جديد».',
  'settings.server.downloads.removed': 'أُزيل الإصدار {version} لـ {platform} من صفحة التنزيلات.',
  'settings.server.downloads.removeLast':
    'هذا هو الملف الوحيد لـ {platform}. بعد إزالته لن تعرض صفحة التنزيلات أي ملف تثبيت لـ {platform} حتى تنشر ملفًا جديدًا. الإصدارات التي أُزيلت من قبل لا تعود.',
  'settings.server.downloads.removedLast': 'لا تعرض صفحة التنزيلات الآن أي ملف تثبيت لـ {platform} حتى تنشر ملفًا جديدًا.',
  'settings.server.downloads.emailNotConfigured':
    'لا تُرسَل رسالة بريد إلكتروني عند نشر ملف أو إزالته: إرسال البريد الإلكتروني غير مُعدّ (بطاقة «البريد الإلكتروني لإعادة تعيين كلمة المرور»).',
  'settings.server.downloads.emailNoAddress':
    'لا تُرسَل رسالة بريد إلكتروني عند نشر ملف أو إزالته: لا يوجد عنوان بريد إلكتروني في حسابك (الإعدادات > الحساب).',
  'settings.server.downloads.publishTitle': 'نشر إصدار جديد',
  'settings.server.downloads.publishIntro':
    'يمنح الخادم الملف اسمه العام ويتحقق من أنه فعلًا ملف تثبيت للنظام المختار قبل أن تعرضه صفحة التنزيلات.',
  'settings.server.downloads.limits':
    '{minMb} ميغابايت على الأقل و{maxMb} ميغابايت على الأكثر لكل ملف. عمليات الرفع في آخر 24 ساعة: {usedToday} من {perDay}.',
  'settings.server.downloads.versionHint': 'ثلاثة أرقام بينها نقاط. مملوء مسبقًا بإصدار هذا التطبيق ({version}).',
  'settings.server.downloads.file': 'ملف التثبيت',
  'settings.server.downloads.fileHint': 'ملف {extension}.',
  'settings.server.downloads.fileMissing': 'يُرجى اختيار ملف التثبيت.',
  'settings.server.downloads.fileWrongType': 'يُرجى اختيار ملف {extension} لـ {platform}.',
  'settings.server.downloads.removeOlder': 'إزالة الإصدارات الأقدم لهذا النظام',
  'settings.server.downloads.removeOlderHint': 'بعد نشر الملف الجديد، لا تعود صفحة التنزيلات تعرض الإصدارات الأقدم لهذا النظام.',
  'settings.server.downloads.upload': 'رفع',
  'settings.server.downloads.progress': 'تقدّم الرفع',
  'settings.server.downloads.uploading': 'جارٍ الرفع… {percent}',
  'settings.server.downloads.checking': 'جارٍ فحص الملف…',
  'settings.server.downloads.cancel': 'إلغاء الرفع',
  'settings.server.downloads.cancelled': 'أُلغي الرفع. لم يُنشر أي شيء.',
  'settings.server.downloads.interrupted': 'انقطع الرفع. تحقّق من الاتصال وحاول مرة أخرى.',
  'settings.server.downloads.passwordAgain': 'للمحاولة مرة أخرى، أدخل كلمة المرور من جديد: كل عملية رفع تحتاج إليها.',
  'settings.server.downloads.busy': 'يجري رفع ملف آخر الآن.',
  'settings.server.downloads.published': 'أصبح الإصدار {version} لـ {platform} الآن في صفحة التنزيلات.',
  'settings.server.downloads.removedOlder': 'أُزيل من الصفحة في الوقت نفسه: {versions}.',
  'settings.server.email.sent': 'أُرسلت رسالة بريد إلكتروني بشأن ذلك إلى عنوان حسابك.',
  'settings.server.email.notConfigured':
    'لم تُرسَل رسالة بريد إلكتروني بشأن ذلك: إرسال البريد الإلكتروني غير مُعدّ (بطاقة «البريد الإلكتروني لإعادة تعيين كلمة المرور»).',
  'settings.server.email.noAddress': 'لم تُرسَل رسالة بريد إلكتروني بشأن ذلك: لا يوجد عنوان بريد إلكتروني في حسابك (الإعدادات > الحساب).',
  'settings.server.email.failed': 'تعذّر إرسال رسالة البريد الإلكتروني بشأن ذلك.',
  'settings.server.diskSize.title': 'حجم القرص',
  'settings.server.diskSize.intro':
    'يحفظ قرص الخادم كل اليوميات وأرشيفات الخادم. يمكنك توسيعه هنا: أولًا تُنشأ نسخة احتياطية (snapshot) من القرص، ثم يُوسَّع القرص. عندما يكون إرسال البريد الإلكتروني مُعدًّا، تصلك رسالة بريد إلكتروني عن كل تغيير.',
  'settings.server.diskSize.sizeNow': 'الحجم الآن',
  'settings.server.diskSize.used': 'المستخدَم',
  'settings.server.diskSize.usedValue': '{used} من {total} ({percent})',
  'settings.server.diskSize.costNow': 'التكلفة الشهرية الآن',
  'settings.server.diskSize.changesLeft': 'التغييرات المتبقية اليوم',
  'settings.server.diskSize.changesLeftValue': '{left} من {max}',
  'settings.server.diskSize.noChangesLeft':
    'يمكن تغيير القرص {max, plural, zero {# مرة} one {مرة واحدة} two {مرتين} few {# مرات} many {# مرة} other {# مرة}} على الأكثر خلال 24 ساعة، ولم يتبقَّ الآن أي تغيير.',
  'settings.server.diskSize.nextChangeAt': 'يمكن أن يبدأ التغيير التالي في {time}.',
  'settings.server.diskSize.atMax': 'القرص بالفعل بأكبر حجم يسمح به هذا الخادم ({max} غيغابايت).',
  'settings.server.diskSize.formTitle': 'توسيع القرص',
  'settings.server.diskSize.newSize': 'الحجم الجديد (غيغابايت)',
  'settings.server.diskSize.newSizeHint': 'عدد صحيح من {min} إلى {max}.',
  'settings.server.diskSize.newSizeInvalid': 'يُرجى إدخال عدد صحيح من الغيغابايت من {min} إلى {max}.',
  'settings.server.diskSize.cost': 'التكلفة الشهرية لـ {size} غيغابايت: نحو {cost}.',
  'settings.server.diskSize.onlyGrow': 'يمكن توسيع القرص فقط؛ لا يمكن تصغيره مرة أخرى.',
  'settings.server.diskSize.enlarge': 'توسيع',
  'settings.server.diskSize.changeTitle': 'التوسيع من {fromGb} غيغابايت إلى {toGb} غيغابايت',
  'settings.server.diskSize.changeStarted': 'بدأ في {time}.',
  'settings.server.diskSize.step.snapshot': 'نسخة احتياطية (snapshot) من القرص',
  'settings.server.diskSize.step.extend': 'توسيع القرص',
  'settings.server.diskSize.step.use': 'الخادم يستخدم الحجم الجديد',
  'settings.server.diskSize.stepState.done': 'تم',
  'settings.server.diskSize.stepState.current': 'قيد التنفيذ',
  'settings.server.diskSize.stepState.pending': 'لم يبدأ بعد',
  'settings.server.diskSize.stepState.restart': 'بعد إعادة التشغيل',
  'settings.server.diskSize.stepLine': '{step}: {state}',
  'settings.server.diskSize.state.snapshot':
    'تُنشأ الآن نسخة احتياطية (snapshot) من القرص. قد يستغرق ذلك حتى ساعة؛ لم يتغير أي شيء بعد.',
  'settings.server.diskSize.state.extending': 'النسخة الاحتياطية جاهزة. يجري توسيع القرص.',
  'settings.server.diskSize.state.waiting': 'تم توسيع القرص. بانتظار أن يرى الخادم الحجم الجديد (دقيقتان على الأكثر).',
  'settings.server.diskSize.state.needsRestart': 'تم توسيع القرص إلى {toGb} غيغابايت. لا يستخدم الخادم الحجم الجديد إلا بعد إعادة التشغيل.',
  'settings.server.diskSize.state.restarting':
    'تجري إعادة تشغيل الخادم. يفقد التطبيق الاتصال للحظة؛ تواصل هذه البطاقة السؤال حتى يجيب الخادم من جديد.',
  'settings.server.diskSize.state.done': 'تم: وُسِّع القرص من {fromGb} غيغابايت إلى {toGb} غيغابايت، والخادم يستخدم الحجم الجديد.',
  'settings.server.diskSize.state.failed': 'لم ينجح توسيع القرص من {fromGb} غيغابايت إلى {toGb} غيغابايت.',
  'settings.server.diskSize.restartHint':
    'يتوقف الخادم نحو دقيقة: يفقد كل من يستخدم اليوميات الاتصال خلالها. إذا سجّلت الدخول دون «تذكّرني»، فستحتاج إلى تسجيل الدخول مرة أخرى بعد ذلك.',
  'settings.server.diskSize.restart': 'إعادة تشغيل الخادم الآن',
  'settings.server.diskSize.notAnswering': 'الخادم لا يجيب الآن. تواصل البطاقة السؤال.',
  'settings.server.diskSize.setupCommand': 'سطر الإعداد لـ PowerShell',
  'settings.server.diskSize.setupHint':
    'شغّله مرة واحدة في PowerShell على حاسوبك. ينشئ مفتاح Fly.io الذي يحتاج إليه توسيع القرص، ويقيّده، ويتحقق منه، ويخزّنه على الخادم - فورًا (يُعاد تشغيل الخادم نحو دقيقة) أو مع التحديث التالي للخادم. يستطيع المفتاح قراءة التطبيق، ونسخ هذا القرص احتياطيًا وتوسيعه وتغيير إعداداته، وتشغيل الخادم وإيقافه وإعادة تشغيله؛ ولا يستطيع حذف أي شيء. ومن يحصل عليه يستطيع توسيع القرص إلى ما يتجاوز حد هذه البطاقة، مما يرفع الفاتورة الشهرية.',
  'settings.server.diskSize.copySetup': 'نسخ سطر الإعداد',
  'settings.server.diskSize.historyTitle': 'التغييرات حتى الآن',
  'settings.server.diskSize.historyItem': 'من {fromGb} غيغابايت إلى {toGb} غيغابايت: {state} ({time})',
  'settings.server.diskSize.status.snapshot': 'تُنشأ نسخة احتياطية',
  'settings.server.diskSize.status.extending': 'يجري التوسيع',
  'settings.server.diskSize.status.waiting': 'بانتظار الحجم الجديد',
  'settings.server.diskSize.status.needsRestart': 'بانتظار إعادة التشغيل',
  'settings.server.diskSize.status.restarting': 'تجري إعادة التشغيل',
  'settings.server.diskSize.status.done': 'تم',
  'settings.server.diskSize.status.failed': 'لم ينجح',
  // Required update (src/pages/settings/ServerAppUpdate.tsx, app version 1.1.0): the owner sets per platform the oldest version that may still be used. {version} = a version a.b.c, {platform} = Android, iPhone, Windows or Mac (never translated)
  'settings.server.update.title': 'تحديث إلزامي',
  'settings.server.update.intro': 'هنا تحدد الإصدار الذي يجب تحديث التطبيق ابتداءً منه. من لديه إصدار أقدم يرى شاشة واحدة تطلب التحديث، ولا يمكنه المتابعة حتى يحدّث.',
  'settings.server.update.warning': 'لا تفعّل هذا إلا بعد أن يعرض المتجر الإصدار الجديد على الجميع. إذا فعّلته قبل ذلك، يُمنع أصحاب الإصدار القديم من الدخول ولا يكون لديهم ما يثبّتونه.',
  'settings.server.update.offline': 'من دون اتصال يواصل التطبيق العمل؛ ويظهر طلب التحديث عندما يصل التطبيق إلى الخادم.',
  'settings.server.update.platform.android': 'Android',
  'settings.server.update.platform.ios': 'iPhone',
  'settings.server.update.platform.windows': 'Windows',
  'settings.server.update.platform.mac': 'Mac',
  'settings.server.update.versionLabel': 'أقدم إصدار لا يزال مسموحًا باستخدامه',
  'settings.server.update.versionHint': 'مثلًا 1.1.0. فارغ: لا يوجد تحديث إلزامي.',
  'settings.server.update.newestHint': 'أحدث ملف في صفحة التنزيلات: {version}',
  'settings.server.update.stateOff': 'لا يوجد تحديث إلزامي',
  'settings.server.update.stateOn': 'يجب تحديث الإصدارات الأقدم من {version}',
  'settings.server.update.save': 'حفظ',
  'settings.server.update.saveFor': 'حفظ القاعدة لـ {platform}',
  'settings.server.update.turnOff': 'إيقاف',
  'settings.server.update.turnOffFor': 'إيقاف القاعدة لـ {platform}',
  'settings.server.update.saved': 'تم الحفظ.',
  'settings.server.update.turnedOff': 'تم الإيقاف.',
  'settings.server.update.invalidVersion': 'اكتب إصدارًا مثل 1.1.0.',
  'settings.server.update.tooNew': 'هذا الإصدار أحدث من إصدار الخادم ({version}). لا أحد يملكه بعد.',
  'settings.server.update.tooOld': 'أقدم إصدار يمكن تحديده هنا هو {version}.',
  'settings.server.update.emailNotConfigured': 'لا تُرسَل رسالة بريد إلكتروني عند تغيير قاعدة: إرسال البريد الإلكتروني غير مُعدّ (بطاقة «البريد الإلكتروني لإعادة تعيين كلمة المرور»).',
  'settings.server.update.emailNoAddress': 'لا تُرسَل رسالة بريد إلكتروني عند تغيير قاعدة: لا يوجد عنوان بريد إلكتروني في حسابك (الإعدادات > الحساب).',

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
  'settings.server.siteMoved': 'ملفات صفحة التنزيلات موجودة الآن في بطاقة «الموقع».',
  'settings.site.title': 'الموقع',
  'settings.site.intro':
    'موقع Your Personal Diary: عنوان البريد الإلكتروني المكتوب عليه، والمكان الذي تصل إليه رسائل نموذج «اتصل بنا» فيه، وملفات صفحة التنزيلات. أنت وحدك، بصفتك مالكه، ترى هذه البطاقة.',
  'settings.site.refreshed': 'حُدِّثت بيانات الموقع.',
  // The "Contact us" form: where its messages arrive now
  'settings.site.contact.title': 'نموذج «اتصل بنا»',
  'settings.site.contact.arrivesAt': 'تصل رسائل هذا النموذج إلى: {address}',
  'settings.site.contact.isPublished': 'هذا هو العنوان المكتوب على الموقع.',
  'settings.site.contact.isOwn': 'اخترت هذا العنوان في {date}.',
  'settings.site.contact.none':
    'لم يُحدَّد أي عنوان، لذلك لا يستطيع النموذج إيصال الرسائل: كل من يرسل رسالة يرى صفحة تقول إنها لم تُرسَل.',
  'settings.site.contact.savedUnreadable':
    'تعذّرت قراءة العنوان الذي اخترته على الخادم، لذلك تذهب رسائل هذا النموذج إلى العنوان المكتوب على الموقع. لاستخدام عنوانك مرة أخرى، غيّره هنا.',
  'settings.site.contact.onlyFormNow':
    'رسائل هذا النموذج فقط هي التي تذهب إلى هناك. لا يزال الموقع وسياسة الخصوصية وشروط الاستخدام تعرض العنوان المكتوب على الموقع: {published}',
  'settings.site.contact.keepReading':
    'من يكتب إلى ذلك العنوان مباشرةً - مثلًا لحذف حساب، أو بسؤال عن الخصوصية - تظل رسائله تصل إليه، لذا واصل قراءة صندوق البريد ذلك أيضًا.',
  'settings.site.contact.sendingOff':
    'لا يستطيع النموذج إرسال الرسائل الآن: إرسال البريد الإلكتروني غير مُعدّ (بطاقة «البريد الإلكتروني لإعادة تعيين كلمة المرور»). وإلى أن يُعَدّ، يرى كل من يرسل رسالة صفحة تقول إنها لم تُرسَل، ولا يمكن تغيير العنوان.',
  'settings.site.contact.formOff':
    'النموذج متوقف على هذا الخادم: كل من يرسل رسالة يرى صفحة تقول إنها لم تُرسَل، ولا يُرسَل أي شيء. ويُعاد تشغيله على الخادم نفسه (DIARY_CONTACT_FORM؛ راجع دليل التشغيل).',
  'settings.site.contact.olderServer': 'يتطلب تغيير عنوان هذا النموذج إصدارًا أحدث من الخادم.',
  'settings.site.contact.noAddress':
    'لا يوجد عنوان بريد إلكتروني في حسابك (الإعدادات > الحساب)، لذلك لا تُرسَل رسالة البريد الإلكتروني عن أي تغيير إلا إلى العنوان الأصلي للموقع.',
  // A new address: the form that sends a code to it
  'settings.site.contact.change': 'تغيير عنوان النموذج',
  'settings.site.contact.formTitle': 'عنوان جديد للنموذج',
  'settings.site.contact.onlyFormNew':
    'رسائل هذا النموذج فقط هي التي ستذهب إلى العنوان الجديد. سيواصل الموقع وسياسة الخصوصية وشروط الاستخدام عرض العنوان المكتوب على الموقع: {published}',
  'settings.site.contact.newAddress': 'العنوان الجديد',
  'settings.site.contact.newAddressHint':
    'عنوان Gmail فقط (ينتهي بـ gmail.com). يُرسَل إليه رمز، ولا تبدأ الرسائل بالوصول إليه إلا بعد أن تكتب الرمز هنا.',
  'settings.site.contact.duty':
    'اختر صندوق بريد Gmail لا يقرؤه أحد غيرك، ولا تحوّل بريده إلى مزوّد آخر: فهذا ما تَعِد به سياسة الخصوصية من يكتبون. الرسائل التي وصلت من قبل تبقى حيث هي؛ أجب عنها من هناك.',
  'settings.site.contact.repeat': 'العنوان الجديد مرة أخرى',
  'settings.site.contact.mismatch': 'العنوانان غير متطابقين.',
  'settings.site.contact.invalid': 'يُرجى إدخال عنوان بريد إلكتروني صالح، مثل name@gmail.com.',
  'settings.site.contact.latinOnly':
    'يتكوّن عنوان البريد الإلكتروني من أحرف إنجليزية وأرقام وبعض العلامات فقط. تحقّق من أن لوحة المفاتيح مضبوطة على الإنجليزية.',
  'settings.site.contact.notGmail':
    'يمكن استخدام عنوان Gmail فقط هنا: فسياسة الخصوصية تقول إن صندوق بريد الموقع هو صندوق بريد في Gmail. استخدام مزوّد آخر يتطلب أولًا تغيير سياسة الخصوصية، في إصدار جديد من الموقع.',
  'settings.site.contact.sameAsNow': 'رسائل هذا النموذج تصل بالفعل إلى هذا العنوان.',
  'settings.site.contact.noticeHint':
    'بعد كل تغيير، تُرسَل رسالة بريد إلكتروني بشأنه إلى عنوان حسابك وإلى العنوان الأصلي للموقع.',
  'settings.site.contact.sendCode': 'إرسال رمز إلى العنوان الجديد',
  'settings.site.contact.cancelled': 'لم يُجرَ أي تغيير.',
  'settings.site.contact.codeFailed': 'تعذّر إرسال الرمز، لذلك لم يتغيّر أي شيء. {message}',
  // The change that waits for its code (on every device of the owner)
  'settings.site.contact.pendingTitle': 'تأكيد العنوان الجديد',
  'settings.site.contact.codeSent': 'أُرسل رمز إلى العنوان الجديد: {address}',
  'settings.site.contact.codeUntil': 'اكتبه هنا قبل الساعة {time}. وإلى أن تفعل، تظل الرسائل تصل إلى العنوان أعلاه.',
  'settings.site.contact.noMail':
    'لم تصل رسالة بعد بضع دقائق؟ ابحث في مجلد الرسائل غير المرغوب فيها أيضًا. إذا كان العنوان خاطئًا، فاختر «إلغاء التغيير» وابدأ من جديد.',
  'settings.site.contact.pendingNotYou':
    'لم تطلب هذا التغيير؟ اختر «إلغاء التغيير» وغيّر كلمة المرور (الإعدادات > الحساب).',
  'settings.site.contact.resend': 'إرسال الرمز مرة أخرى',
  'settings.site.contact.resent': 'أُرسل الرمز نفسه مرة أخرى. وهو صالح حتى الساعة {time}.',
  'settings.site.contact.cancelChange': 'إلغاء التغيير',
  'settings.site.contact.changeCancelled': 'أُلغي التغيير. لا تزال الرسائل تصل إلى العنوان أعلاه.',
  // Results (each followed by the outcome of the e-mail about it: settings.server.email.*, or
  // settings.site.contact.noAddress when the account has no e-mail address and the copy went to the original address
  // of the website)
  'settings.site.contact.changed': 'تم: تصل رسائل هذا النموذج الآن إلى: {address}',
  'settings.site.contact.checkIt': 'للتأكد من أنه يعمل، أرسل إلى نفسك رسالة عبر نموذج «اتصل بنا» على الموقع.',
  'settings.site.contact.publishedTyped':
    'هذا هو العنوان المكتوب على الموقع، لذلك لم تكن هناك حاجة إلى رمز: تصل رسائل هذا النموذج إليه من جديد.',
  // Set the form back to the address written on the website (a confirmation dialog with the account password). The
  // two names differ from the buttons of the address written on the website (settings.site.shown.change and .back):
  // both parts are in one card, and a list of buttons reads them side by side.
  'settings.site.contact.back': 'إعادة النموذج إلى عنوان الموقع',
  'settings.site.contact.backTitle': 'إعادة النموذج إلى عنوان الموقع؟',
  'settings.site.contact.backMessage': 'ستصل رسائل هذا النموذج من جديد إلى العنوان المكتوب على الموقع: {published}',
  'settings.site.contact.backConfirm': 'العودة',
  'settings.site.contact.backDone': 'تم: تصل رسائل هذا النموذج من جديد إلى العنوان المكتوب على الموقع: {published}',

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
  'settings.owner.intro': 'إعدادات خادم اليوميات وموقعه. أنت وحدك، بصفتك المالك، ترى هذه الصفحة.',
  'settings.owner.loadFailed': 'تعذّرت قراءة بيانات خادم اليوميات.',
  'settings.owner.notOwnerNow':
    'لا يَعُدّ خادم اليوميات هذا الحساب مالكًا له الآن، لذلك لا يوجد ما يُعرض هنا. يُحدَّد المالك على الخادم نفسه (DIARY_OWNER_ID).',
  'settings.ownerPointer.text':
    'بطاقات «البريد الإلكتروني لإعادة تعيين كلمة المرور» و«الموقع» و«النطاق» و«الخادم» موجودة في صفحة «إعدادات المالك»، التي لا يراها أحد غيرك. وهي تأتي مباشرةً بعد «الإعدادات» في القائمة.',
  'settings.ownerPointer.open': 'فتح إعدادات المالك',
  // The Website card: the address written on the website (src/pages/settings/SiteShown.tsx), the first part of the
  // card. "The address written on the website" is the phrase of the card's other part (settings.site.contact.*); "the
  // original address" is the one the release wrote into the pages. Keep {published}, {original} and {address} (e-mail
  // addresses, shown left to right) at the end, after a colon. {time} = a clock time on the device.
  // settings.site.contact.otherWaiting is shown in the part of the "Contact us" form. Reused in this part:
  // settings.site.contact.isOwn, .newAddress, .repeat, .mismatch, .invalid, .latinOnly, .duty, .sendCode,
  // .pendingTitle, .codeSent, .noMail, .resend, .resent, .cancelChange, .backConfirm, and settings.server.email.*.
  'settings.site.shown.title': 'العنوان المكتوب على الموقع',
  'settings.site.shown.now': 'يعرض الموقع هذا العنوان: {published}',
  'settings.site.shown.isOriginal': 'هذا هو العنوان الأصلي للموقع.',
  'settings.site.shown.where':
    'وهو مكتوب في صفحات الموقع، وفي الصفحة التي تفيد بأن رسالة لم تُرسَل، وفي سياسة الخصوصية وشروط الاستخدام وصفحة الدعم وصفحة حذف الحساب، باللغات العشرين كلها.',
  'settings.site.shown.storesKeep':
    'تواصل صفحات التطبيق في Google Play وفي Microsoft Store عرض العنوان الأصلي إلى أن تغيّره هناك بنفسك: {original}',
  'settings.site.shown.keepReading':
    'واصل قراءة صندوق البريد الأصلي أيضًا: فمن كتبوا إليه من قبل قد يكتبون إليه مرة أخرى، وتُرسَل إليه رسالة بريد إلكتروني عن كل تغيير لهذه العناوين.',
  'settings.site.shown.unreadable':
    'تعذّرت قراءة العنوان الذي اخترته للموقع على الخادم، لذلك يعرض الموقع عنوانه الأصلي. لعرض عنوانك مرة أخرى، غيّره هنا.',
  'settings.site.shown.unavailable':
    'لا يمكن تغيير العنوان المكتوب على الموقع على هذا الخادم: فصفحاته لا تتضمن العنوان الأصلي (راجع دليل التشغيل).',
  'settings.site.shown.sendingOff':
    'يتطلب العنوان الجديد رمزًا عبر البريد الإلكتروني، وإرسال البريد الإلكتروني غير مُعدّ (بطاقة «البريد الإلكتروني لإعادة تعيين كلمة المرور»). أما «العودة إلى العنوان الأصلي» فلا يزال يعمل.',
  'settings.site.shown.otherWaiting':
    'هناك تغيير لعنوان نموذج «اتصل بنا» ينتظر رمزه. لتغيير العنوان المكتوب على الموقع، أكّد ذلك التغيير أو ألغِه أولًا.',
  // Shown in the part of the "Contact us" form while a change of the address written on the website waits for its code
  'settings.site.contact.otherWaiting':
    'هناك تغيير للعنوان المكتوب على الموقع ينتظر رمزه. لتغيير عنوان هذا النموذج، أكّد ذلك التغيير أو ألغِه أولًا.',
  // Shown in either part of the card in place of its "Change" button while the change form of the other part is open
  // (the card opens one form at a time); the button comes back when that form closes
  'settings.site.otherFormOpen': 'هناك تغيير آخر مفتوح في هذه البطاقة. أكمِله أو ألغِه أولًا.',
  'settings.site.shown.change': 'تغيير العنوان المكتوب على الموقع',
  'settings.site.shown.formTitle': 'عنوان جديد للموقع',
  'settings.site.shown.hint':
    'عنوان Gmail فقط، لا يحتوي قبل العلامة «@» إلا على أحرف إنجليزية وأرقام ونقاط. يُرسَل إليه رمز، ولا يعرضه الموقع إلا بعد أن تكتب الرمز هنا.',
  'settings.site.shown.formFollows': 'ستصل رسائل نموذج «اتصل بنا» أيضًا إلى العنوان الجديد.',
  'settings.site.shown.formStays': 'تظل رسائل نموذج «اتصل بنا» تصل إلى العنوان الذي اخترته للنموذج: {address}',
  'settings.site.shown.notGmailName':
    'لا يحتوي عنوان Gmail قبل العلامة «@» إلا على أحرف إنجليزية وأرقام ونقاط، من دون نقطتين متتاليتين ومن دون نقطة في البداية أو النهاية.',
  'settings.site.shown.sameAsNow': 'يعرض الموقع هذا العنوان بالفعل.',
  'settings.site.shown.codeUntil': 'اكتبه هنا قبل الساعة {time}. وإلى أن تفعل، يظل الموقع يعرض العنوان أعلاه.',
  'settings.site.shown.changeCancelled': 'أُلغي التغيير. يظل الموقع يعرض العنوان أعلاه.',
  // Results (each followed by the outcome of the e-mail about it, as in the part of the form)
  'settings.site.shown.changed': 'تم: يعرض الموقع الآن هذا العنوان: {address}',
  'settings.site.shown.changedForm': 'وتصل رسائل نموذج «اتصل بنا» إليه أيضًا.',
  'settings.site.shown.changedFormStays': 'لا تزال رسائل نموذج «اتصل بنا» تصل إلى العنوان الذي اخترته للنموذج: {address}',
  'settings.site.shown.checkIt': 'لرؤية ذلك، افتح صفحة من الموقع مرة أخرى، مثل سياسة الخصوصية: العنوان الجديد مكتوب فيها.',
  'settings.site.shown.originalTyped': 'هذا هو العنوان الأصلي للموقع، لذلك لم تكن هناك حاجة إلى رمز: يعرضه الموقع من جديد.',
  // Back to the original address (a confirmation dialog with the account password; its button is settings.site.contact.backConfirm)
  'settings.site.shown.back': 'العودة إلى العنوان الأصلي',
  'settings.site.shown.backTitle': 'العودة إلى العنوان الأصلي؟',
  'settings.site.shown.backMessage': 'سيعرض الموقع عنوانه الأصلي من جديد: {original}',
  'settings.site.shown.backFormFollows': 'وستصل رسائل نموذج «اتصل بنا» إليه من جديد أيضًا.',
  'settings.site.shown.backDone': 'تم: يعرض الموقع عنوانه الأصلي من جديد: {original}',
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
  'settings.domain.title': 'النطاق',
  'settings.domain.intro':
    'عنوان خاص بك للموقع، مثل yourpersonaldiary.app. تواصل التطبيقات ورسائل البريد الإلكتروني استخدام عنوان الخادم: {host}',
  'settings.domain.olderServer': 'يتطلب ربط نطاق إصدارًا أحدث من الخادم.',
  'settings.domain.notOnFly': 'لا يعمل هذا الخادم على Fly.io، لذلك لا يمكن ربط نطاق من التطبيق.',
  'settings.domain.key.missing': 'لا يوجد لدى الخادم مفتاح نطاق بعد. أنشئه بالسطر أدناه؛ وبعد ذلك تعرض هذه البطاقة الخطوة التالية تلقائيًا.',
  'settings.domain.key.invalid': 'مفتاح النطاق الموجود على الخادم ليس مفتاح Fly.io صالحًا. أنشئه من جديد بالسطر أدناه.',
  'settings.domain.key.refused': 'رفض Fly.io مفتاح النطاق: ربما أُلغي أو انتهت صلاحيته. أنشئه من جديد بالسطر أدناه.',
  // The group label, the Copy button and the description of the set-up line (its own, not the disk part's)
  'settings.domain.key.setupCommand': 'سطر إعداد مفتاح النطاق',
  'settings.domain.key.copySetup': 'نسخ سطر مفتاح النطاق',
  'settings.domain.key.hint':
    'شغّله مرة واحدة في PowerShell على حاسوبك. بعد ذلك يُعاد تشغيل الخادم لمدة دقيقة تقريبًا، وتعرض هذه البطاقة الخطوة التالية تلقائيًا.',
  // A paragraph after the set-up line
  'settings.domain.key.risk':
    'ينشئ هذا السطر مفتاح Fly.io، ويقيّده، ويتحقق منه، ويخزّنه على الخادم. يستطيع المفتاح قراءة التطبيق وإضافة شهادات الأمان الخاصة به والتحقق منها وحذفها؛ ووفقًا للاختبارات على Fly.io، لا يستطيع تغيير أي شيء آخر. ومن يحصل عليه يستطيع حذف شهادات نطاقك (فيتوقف النطاق عن العمل إلى أن يُربط من جديد) أو إضافة شهادات لأسماء أخرى: الشهادات العشر الأولى في حسابك على Fly.io مجانية؛ وكل شهادة إضافية تكلّف 0.10 دولار أمريكي شهريًا، والشهادة الشاملة (wildcard) دولارًا أمريكيًا واحدًا شهريًا، بلا حد لعددها.',
  // Announced (politely) when the key became ready while the card was open
  'settings.domain.key.readyNow': 'مفتاح النطاق جاهز.',
  // The form that connects a domain
  'settings.domain.connectTitle': 'ربط نطاق',
  'settings.domain.before':
    'اشترِ النطاق أولًا من Cloudflare (Domain Registration)، وتحقّق هناك من أن التجديد التلقائي مفعّل. ثم اكتب اسمه هنا.',
  'settings.domain.name': 'اسم النطاق',
  'settings.domain.nameHint': 'من دون https://\u200E ومن دون www، مثل yourpersonaldiary.app',
  'settings.domain.www': 'مع www في البداية أيضًا',
  'settings.domain.connect': 'ربط النطاق',
  'settings.domain.error.empty': 'يُرجى كتابة اسم النطاق.',
  'settings.domain.error.latinOnly': 'يتكوّن اسم النطاق من أحرف إنجليزية وأرقام ونقاط وشرطات فقط. تحقّق من أن لوحة المفاتيح مضبوطة على الإنجليزية.',
  'settings.domain.error.bad': 'هذا ليس اسم نطاق صالحًا. قارنه بالاسم الذي اشتريته.',
  'settings.domain.error.oneWord': 'يتكوّن اسم النطاق من جزأين على الأقل بينهما نقطة، مثل yourpersonaldiary.app',
  'settings.domain.error.ip': 'يُرجى كتابة اسم النطاق، لا عنوان رقمي.',
  'settings.domain.error.ours': 'هذا الاسم يخص الخادم بالفعل أو لا يمكن شراؤه. يُرجى كتابة النطاق الذي اشتريته.',
  'settings.domain.error.wildcard': 'لا يمكن ربط اسم يحتوي على * هنا. يُرجى كتابة النطاق نفسه.',
  // Announced (politely) when the name typed was cleaned (a scheme, a path, a trailing dot or "www." removed)
  'settings.domain.note.cleaned': 'يُستخدم اسم النطاق فقط: {name}',
  // Step 1: the records. connectedNow is only announced (politely): after Connect, once the focus is on the step-1
  // heading, or when the records arrive later.
  'settings.domain.connectedNow': 'أصبح Fly.io يعرف نطاقك الآن. الخطوة التالية: أضِف السجلات أدناه في Cloudflare.',
  'settings.domain.wwwFailed': 'لم يقبل Fly.io الاسم مع www بعد. للمحاولة مرة أخرى، اختر «التحقق الآن» بعد بضع دقائق.',
  'settings.domain.step1Title': 'الخطوة 1: إضافة هذه السجلات في Cloudflare',
  'settings.domain.step1Intro':
    'في Cloudflare، افتح نطاقك، ثم DNS، ثم Records. لكل سجل أدناه، اختر «Add record»، واملأ كل حقل كما هو معروض هنا - ويجب أن تكون Proxy status هي DNS only - ثم اختر Save. لكل قيمة زر نسخ خاص بها.',
  // Shown in step 1 in place of the list while Fly.io has not given the records yet; after a Connect whose answer has
  // no records it is also announced (politely) in place of connectedNow
  'settings.domain.recordsPending': 'لم يُقدّم Fly.io السجلات بعد. تسأل البطاقة مرة أخرى تلقائيًا وتعرضها هنا.',
  // The heading of each record group, and the names of its rows (the values of Proxy status and TTL are "DNS only" and
  // "Auto", in English)
  'settings.domain.record.label': 'السجل {n} من {count}',
  'settings.domain.record.type': 'النوع (Type)',
  'settings.domain.record.name': 'الاسم (Name)',
  'settings.domain.record.apex': 'العلامة @ تعني النطاق نفسه: اكتب @ كما هي.',
  'settings.domain.record.ipv4': 'عنوان IPv4 (IPv4 address)',
  'settings.domain.record.ipv6': 'عنوان IPv6 (IPv6 address)',
  'settings.domain.record.target': 'الهدف (Target)',
  'settings.domain.record.copyName': 'نسخ اسم السجل {n}',
  'settings.domain.record.copyValue': 'نسخ قيمة السجل {n}',
  'settings.domain.record.proxy': 'حالة الوكيل (Proxy status)',
  'settings.domain.record.ttl': 'TTL',
  'settings.domain.dnsOnly': 'تحقّق في كل سجل من أن Proxy status هي DNS only، لا Proxied.',
  // A button after the list: the records as the lines of a zone file, for Cloudflare's Import
  'settings.domain.copyZone': 'نسخ السجلات كملف منطقة (zone file)',
  // Step 2: the certificate and the state of each name
  'settings.domain.step2Title': 'الخطوة 2: انتظار شهادة الأمان',
  'settings.domain.step2Intro':
    'بعد حفظ السجلات، اختر «التحقق الآن». يستغرق الحصول على الشهادات عادةً بضع دقائق؛ وما دامت هذه البطاقة مفتوحة، فإنها تتابعها تلقائيًا وتُعلن كل تغيير.',
  // Announced only (a name, then its new state)
  'settings.domain.status.announce': '{name}: {state}',
  'settings.domain.state.waitingDns': 'في انتظار السجلات. بعد حفظها، اختر «التحقق الآن».',
  'settings.domain.state.proxied':
    'لا يشير الاسم إلى الخادم بعد. في Cloudflare، اضبط Proxy status لكل سجل من سجلات هذا الاسم على DNS only، لا Proxied، وقارن قيمته بالقيمة المعروضة هنا.',
  'settings.domain.state.wrongAddress': 'يشير الاسم إلى عنوان آخر. قارن كل سجل من سجلات هذا الاسم بالقيم المعروضة هنا.',
  'settings.domain.state.missingAaaa': 'سجل AAAA مفقود. يحتاج إليه Fly.io ليتأكد من أن النطاق ملكك.',
  'settings.domain.state.issuing': 'السجلات صحيحة. يحصل Fly.io الآن على شهادة الأمان، عادةً في غضون بضع دقائق.',
  'settings.domain.state.ready': 'جاهز: الاسم يعمل مع HTTPS.',
  'settings.domain.state.rateLimited': 'طلبت Let’s Encrypt، التي تُصدر الشهادة، الانتظار حتى {time}. لا حاجة إلى فعل أي شيء: سيحاول Fly.io مرة أخرى تلقائيًا.',
  'settings.domain.state.stalled':
    'يستغرق هذا وقتًا أطول من المعتاد. تحقّق من السجلات في Cloudflare، ومن أن Proxy status لها هي DNS only؛ وإذا ظل غير جاهز غدًا، فراجع دليل التشغيل.',
  'settings.domain.state.caa': 'يوجد في Cloudflare سجل CAA لا يسمح لـ Let’s Encrypt. احذف ذلك السجل، أو أضِف إليه letsencrypt.org.',
  // Fly.io's own English sentence follows (lang="en")
  'settings.domain.state.flyProblem': 'يُبلغ Fly.io عن مشكلة في هذا الاسم. وفيما يلي كلماته هو، بالإنجليزية.',
  'settings.domain.state.notApex':
    'هذا الاسم جزء من نطاق أكبر، لذلك ستحتاج سجلاته إلى اسم غير @. هذه البطاقة تربط النطاقات الكاملة فقط: أزِله واكتب النطاق الذي اشتريته.',
  'settings.domain.state.notAtFly': 'لا يعرف Fly.io هذا الاسم. لإضافته من جديد، اختر «التحقق الآن».',
  'settings.domain.checkedAt': 'آخر تحقق: {time}.',
  'settings.domain.checkNow': 'التحقق الآن',
  // Announced (politely)
  'settings.domain.checkWait': 'يمكن سؤال Fly.io عن هذا النطاق مرة أخرى ابتداءً من {time}.',
  'settings.domain.noChange': 'تم التحقق: لم يتغيّر أي شيء.',
  // Ready ({time} of reached: a hint only, with its date when it is not today)
  'settings.domain.works': 'نطاقك يعمل: {address}',
  'settings.domain.copyAddress': 'نسخ العنوان',
  'settings.domain.reached': 'وصلت زيارة عبر نطاقك إلى الخادم في {time}.',
  'settings.domain.rootNote': 'يفتح هذا العنوان الموقع. وتواصل التطبيقات ورسائل البريد الإلكتروني استخدام عنوان الخادم.',
  // Removal (a confirmation dialog with the account password)
  'settings.domain.remove': 'إزالة النطاق',
  'settings.domain.removeTitle': 'إزالة النطاق؟',
  'settings.domain.removeMessage': 'سيتوقف الخادم عن الاستجابة على هذا النطاق، وستُحذف شهاداته على Fly.io: {domain}',
  'settings.domain.removeNote':
    'يبقى النطاق ملكك في Cloudflare. وربط الاسم نفسه أكثر من خمس مرات في أسبوع واحد قد يؤخر شهادته أيامًا.',
  'settings.domain.removeConfirm': 'إزالة',
  'settings.domain.removed':
    'تم: أُزيل النطاق. احذف الآن سجلاته في Cloudflare (DNS > Records)، حتى لا يؤدي الاسم لاحقًا إلى عنوان لم يعد للخادم.',
  'settings.domain.removedFlyKept':
    'تم: لم يعد الخادم يستجيب على النطاق. تعذّر الوصول إلى Fly.io لحذف شهاداته؛ وهي لا تكلّف شيئًا، ويمكن حذفها لاحقًا من لوحة تحكم Fly.io. احذف الآن سجلات النطاق في Cloudflare (DNS > Records)، حتى لا يؤدي الاسم لاحقًا إلى عنوان لم يعد للخادم.',
  // Trouble (notAnswering is announced politely while the server restarts: the card keeps its last view)
  'settings.domain.notAnswering': 'لا يستجيب الخادم الآن؛ وتواصل البطاقة السؤال.',
  'settings.domain.flyUnavailable': 'لم يستجب Fly.io، لذلك قد تكون الحالة أدناه قديمة. وتواصل البطاقة السؤال.',
  'settings.domain.flyChanged':
    'أجاب Fly.io بطريقة لا يعرفها هذا الخادم، لذلك لا تستطيع البطاقة إضافة الشهادات أو حذفها الآن. والنطاق الذي يعمل يظل يعمل (راجع دليل التشغيل).',
};
export default messages;
