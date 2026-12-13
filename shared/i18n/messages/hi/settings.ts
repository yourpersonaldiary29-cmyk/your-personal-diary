/** hi - settings messages. Keys are prefixed 'settings.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Language card (src/pages/settings/LanguageSection.tsx, src/context/LanguageContext.tsx)
  'settings.language.title': 'भाषा',
  'settings.language.label': 'इंटरफ़ेस की भाषा',
  'settings.language.hint':
    'पूरी डायरी तुरंत चुनी गई भाषा में बदल जाती है। साइन इन से पहले यह चुनाव इसी डिवाइस पर रखा जाता है; साइन इन के बाद यह आपके खाते में सहेजा जाता है।',
  'settings.language.changed': 'भाषा बदली गई: {language}',
  'settings.language.saveFailed': 'भाषा इस डिवाइस पर बदल दी गई, लेकिन उसे खाते में सहेजा नहीं जा सका।',

  // Page titles (src/pages/SettingsPage.tsx, BackupPage.tsx)
  'settings.title': 'सेटिंग्स',
  'settings.backup.pageTitle': 'बैकअप, बहाली और निर्यात',
  'settings.actionCancelled': 'कार्रवाई रद्द कर दी गई।',

  // Account card (src/pages/settings/AccountSection.tsx, ProfileEditor.tsx, ChangePasswordDialog.tsx)
  'settings.account.title': 'खाता',
  'settings.account.anonymousText':
    'खाता, सुरक्षा, रिमाइंडर और डेटा की सेटिंग्स साइन इन के बाद उपलब्ध होती हैं। डिस्प्ले से जुड़ी पसंद बिना खाते के भी इसी डिवाइस पर रखी जाती है।',
  'settings.account.setEmail': 'सेट करें',
  'settings.account.setEmailTitle': 'ई-मेल पता सेट करें',
  'settings.account.emailSaved': 'ई-मेल पता सहेज लिया गया।',
  'settings.account.editDetails': 'विवरण संपादित करें',
  'settings.account.editDetailsHint': 'पहला नाम डायरी के ऊपर दिखने वाले अभिवादन में भी इस्तेमाल होता है।',
  'settings.account.emailPassword': 'आपके खाते का पासवर्ड',
  'settings.account.emailPasswordHint': 'ई-मेल पता बदलने के लिए ज़रूरी है, क्योंकि पासवर्ड रीसेट के ई-मेल इसी पते पर भेजे जाते हैं।',
  'settings.account.profileSaved': 'आपका विवरण सहेज लिया गया।',
  'settings.account.noChanges': 'कुछ भी नहीं बदला गया।',
  'settings.account.changePassword': 'पासवर्ड बदलें',
  'settings.account.logout': 'लॉग आउट करें',
  'settings.account.logoutQuestion': 'डायरी से लॉग आउट करें? वापस आने के लिए अपना यूज़रनेम और पासवर्ड दर्ज करना होगा।',
  'settings.account.oldPassword': 'पुराना पासवर्ड',
  'settings.account.newPassword': 'नया पासवर्ड',
  'settings.account.confirmNewPassword': 'नए पासवर्ड की पुष्टि करें',
  'settings.account.newPasswordHint': 'कम से कम {min} वर्ण, जिनमें अक्षर और अंक दोनों हों',
  'settings.account.passwordChanged': 'पासवर्ड सफलतापूर्वक बदल दिया गया',
  'settings.account.wrongOldPassword': 'पुराना पासवर्ड गलत है। कृपया फिर से कोशिश करें।',
  'settings.account.passwordChangeHint': 'पासवर्ड बदलने पर डायरी फिर से एन्क्रिप्ट की जाती है और बाकी सभी डिवाइस साइन आउट हो जाते हैं।',
  // Account ID row (hosted server only): the server owner copies it to turn the owner cards on.
  'settings.account.accountId': 'खाता आईडी',
  'settings.account.copyAccountId': 'खाता आईडी कॉपी करें',
  'settings.account.accountIdCopied': 'खाता आईडी कॉपी हो गई',
  'settings.account.accountIdCopyFailed': 'कॉपी नहीं हो सका। खाता आईडी को चुनकर हाथ से कॉपी करें।',
  'settings.account.accountIdHint': 'इसकी ज़रूरत केवल सर्वर के मालिक को है, ताकि वह मालिक वाले कार्ड चालू कर सके।',

  // Connected devices (src/pages/settings/SessionsList.tsx)
  'settings.devices.title': 'कनेक्टेड डिवाइस',
  'settings.devices.hint': 'वे सभी डिवाइस जो इस समय इस खाते में साइन इन हैं। किसी डिवाइस को डिस्कनेक्ट करने पर उसका सत्र तुरंत समाप्त हो जाता है।',
  'settings.devices.current': 'मौजूदा डिवाइस',
  'settings.devices.remembered': 'मुझे याद रखें',
  'settings.devices.unknown': 'बिना नाम का डिवाइस',
  'settings.devices.connectedAt': 'साइन इन हुआ',
  'settings.devices.lastSeen': 'आख़िरी गतिविधि',
  'settings.devices.revoke': 'डिस्कनेक्ट करें',
  'settings.devices.revokeName': '{device} डिस्कनेक्ट करें',
  'settings.devices.none': 'कोई कनेक्टेड डिवाइस नहीं।',
  'settings.devices.revoked': 'डिवाइस "{device}" डिस्कनेक्ट कर दिया गया।',

  // Display card (src/pages/settings/DisplaySection.tsx)
  'settings.display.title': 'डिस्प्ले',
  'settings.display.theme': 'थीम',
  'settings.display.themeOption.system': 'सिस्टम के अनुसार',
  'settings.display.themeOption.light': 'लाइट',
  'settings.display.themeOption.dark': 'डार्क',
  'settings.display.themeOption.highContrast': 'हाई कंट्रास्ट',
  'settings.display.themeChanged': 'थीम बदली गई: {label}',
  'settings.display.fontScale': 'टेक्स्ट का आकार',
  'settings.display.fontScaleOption.small': 'छोटा ({percent}%)',
  'settings.display.fontScaleOption.normal': 'सामान्य ({percent}%)',
  'settings.display.fontScaleOption.large': 'बड़ा ({percent}%)',
  'settings.display.fontScaleOption.veryLarge': 'बहुत बड़ा ({percent}%)',
  'settings.display.fontScaleOption.huge': 'विशाल ({percent}%)',
  'settings.display.fontScaleOption.custom': 'कस्टम ({percent}%)',
  'settings.display.fontScaleChanged': 'टेक्स्ट का आकार बदला गया: {label}',
  'settings.display.reduceMotion': 'एनिमेशन कम करें',
  'settings.display.reduceMotionHint': 'इंटरफ़ेस में एनिमेशन और ट्रांज़िशन बंद कर देता है।',
  'settings.display.reduceMotionOn': 'एनिमेशन कम करना चालू किया गया।',
  'settings.display.reduceMotionOff': 'एनिमेशन कम करना बंद किया गया।',
  'settings.display.firstDayOfWeek': 'सप्ताह का पहला दिन',
  'settings.display.sunday': 'रविवार',
  'settings.display.monday': 'सोमवार',
  'settings.display.firstDayChanged': 'सप्ताह {label} से शुरू होगा।',
  'settings.display.anonymousHint': 'पसंद इसी ब्राउज़र में रखी जाती है। साइन इन के बाद यह आपके खाते में सहेजी जाती है।',

  // Security card (src/pages/settings/SecuritySection.tsx)
  'settings.security.title': 'सुरक्षा',
  'settings.security.autoLock': 'निष्क्रियता के बाद अपने आप लॉक',
  'settings.security.autoLockHint': 'चुने गए समय के बाद डायरी लॉक स्क्रीन दिखाती है और पासवर्ड माँगती है। आपका साइन इन बना रहता है।',
  'settings.security.autoLockOff': 'बंद',
  'settings.security.autoLockChanged': 'अपने आप लॉक: {label}',
  'settings.security.lockNow': 'अभी लॉक करें',
  'settings.security.lockNowHint': 'Ctrl+L दबाकर भी किसी भी समय लॉक किया जा सकता है।',

  // Reminders card (src/pages/settings/RemindersSection.tsx)
  'settings.reminders.title': 'रिमाइंडर',
  'settings.reminders.enabled': 'रिमाइंडर दिखाएँ',
  'settings.reminders.hint': 'रिमाइंडर केवल स्थानीय सूचनाएँ हैं - उसी कंप्यूटर या ब्राउज़र में जहाँ डायरी खुली है। बाहर कुछ भी नहीं भेजा जाता।',
  'settings.reminders.hintPhone': 'इस फ़ोन पर रिमाइंडर सूचना के रूप में आता है, ऐप बंद होने पर भी। रिमाइंडर फ़ोन में ही बनते हैं; बाहर कुछ भी नहीं भेजा जाता।',
  'settings.reminders.explanation': 'किसी आदत के रिमाइंडर का समय आदतों के पेज पर तय किया जाता है, और किसी कार्यक्रम का रिमाइंडर कैलेंडर में उसी कार्यक्रम में। जब तक यह विकल्प बंद है, कोई रिमाइंडर नहीं दिखाया जाता।',
  'settings.reminders.on': 'रिमाइंडर चालू किए गए।',
  'settings.reminders.off': 'रिमाइंडर बंद किए गए।',
  'settings.reminders.habitsLink': 'आदतों के पेज पर जाएँ',

  // Privacy card (src/pages/settings/PrivacySection.tsx)
  // Link to the privacy policy page of the diary server (src/components/legal/PrivacyPolicyLink.tsx)
  'settings.privacy.policyLink': 'गोपनीयता नीति',
  'settings.privacy.termsLink': 'उपयोग की शर्तें',
  'settings.privacy.title': 'गोपनीयता',
  'settings.privacy.offlineLabel': 'ऑफ़लाइन गोपनीयता मोड',
  'settings.privacy.offlineHint': 'यह चालू होने पर ऐप अपने स्थानीय सर्वर के अलावा कोई भी नेटवर्क कनेक्शन नहीं खोल सकता। इसे केवल तभी बंद करें जब आप रिमोट एक्सेस का उपयोग करते हों।',
  'settings.privacy.offlineOn': 'ऑफ़लाइन गोपनीयता मोड चालू किया गया।',
  'settings.privacy.offlineOff': 'ऑफ़लाइन गोपनीयता मोड बंद किया गया।',
  // Data card (src/pages/settings/DataSection.tsx)
  'settings.data.title': 'डेटा',
  'settings.data.reassurance': 'आपकी डायरी का डेटा आपके निजी खाते में सहेजा जाता है और शुरू से अंत तक एन्क्रिप्टेड रहता है।',
  'settings.data.seedDemo': 'नमूना डेटा लोड करें',
  'settings.data.seedDemoTitle': 'नमूना डेटा लोड किया जा रहा है',
  'settings.data.seedDemoMessage':
    'डायरी अभी खाली है। लगभग {days} दिनों की काल्पनिक प्रविष्टियाँ और आदतें बनाई जाएँगी, ताकि अंतर्दृष्टियों, आँकड़ों और खोज को आज़माकर देखा जा सके। इन्हें किसी भी दूसरी प्रविष्टि की तरह संपादित किया और हटाया जा सकता है।',
  'settings.data.seedDemoConfirm': 'लोड करें',
  'settings.data.seedDemoDone':
    '{entries, plural, one {# प्रविष्टि} other {# प्रविष्टियाँ}}, {habits, plural, one {# आदत} other {# आदतें}} और {logs, plural, one {आदत का # रिकॉर्ड} other {आदतों के # रिकॉर्ड}} लोड किए गए।',

  // Delete account card - the last card of the page (src/pages/settings/DeleteAccountSection.tsx)
  'settings.deleteAccount.title': 'खाता हटाएँ',
  'settings.deleteAccount.warning':
    'खाता हटाने पर वह अपनी डायरी, आदतों, कैलेंडर के कार्यक्रमों और सेटिंग्स सहित हमेशा के लिए मिट जाता है और हर डिवाइस से लॉग आउट हो जाता है। उसे वापस नहीं लाया जा सकता। कहीं और सहेजी गई आपकी बैकअप फ़ाइलों पर इसका कोई असर नहीं पड़ता।',
  'settings.deleteAccount.button': 'खाता हटाएँ',
  'settings.deleteAccount.dialogTitle': 'खाता "{username}" हटाएँ?',
  'settings.deleteAccount.passwordHint': 'पुष्टि करने के लिए खाते का पासवर्ड दर्ज करें।',
  'settings.deleteAccount.understand': 'मुझे पता है कि इसे पूर्ववत नहीं किया जा सकता',
  'settings.deleteAccount.confirm': 'खाता हमेशा के लिए हटाएँ',
  'settings.deleteAccount.done': 'सारा डेटा और खाता हटा दिया गया।',
  'settings.deleteAccount.wrongPassword': 'पासवर्ड गलत है। कृपया फिर से कोशिश करें।',
  'settings.deleteAccount.ownerRemote':
    'आपका खाता इस कंप्यूटर पर रिमोट एक्सेस का मालिक है। इसे हटाने पर रिमोट एक्सेस बंद हो जाता है और उसकी सेटिंग्स (DuckDNS पता और टोकन, प्रमाणपत्र) मिटा दी जाती हैं; बचे हुए खातों में सबसे पुराना खाता मालिक बन जाता है और इसे फिर से सेट कर सकता है।',
  'settings.deleteAccount.ownerMail':
    'आपका खाता इस कंप्यूटर पर पासवर्ड रीसेट के लिए ई-मेल का मालिक है। इसे हटाने पर ई-मेल भेजना बंद हो जाता है और उसकी सेटिंग्स (भेजने वाला खाता और ऐप पासवर्ड) मिटा दी जाती हैं; बचे हुए खातों में सबसे पुराना खाता मालिक बन जाता है और इसे फिर से सेट कर सकता है।',
  'settings.deleteAccount.ownerBoth':
    'आपका खाता इस कंप्यूटर पर रिमोट एक्सेस और पासवर्ड रीसेट के लिए ई-मेल का मालिक है। इसे हटाने पर दोनों बंद हो जाते हैं और उनकी सेटिंग्स (DuckDNS पता और टोकन, प्रमाणपत्र, भेजने वाला खाता और ऐप पासवर्ड) मिटा दी जाती हैं; बचे हुए खातों में सबसे पुराना खाता उनका मालिक बन जाता है और उन्हें फिर से सेट कर सकता है।',
  // The owner line on the Your Personal Diary server (hosted mode): its owner is DIARY_OWNER_ID only, and deleting
  // the owner erases the mail settings and the addresses chosen for the website (the address written on it and the
  // address of its "Contact us" form), and promotes nobody (server/src/hosted/owner.ts, server/src/hosted/site-contact.ts,
  // docs/API.md "בעלות"). It names the page exactly as its title: "Owner settings" (shell.route.ownerSettings). A
  // connected domain is not bound to the owner account, so it keeps working (docs/server-tasks/OWNER-PAGE.md, decision
  // I.17); if the Domain card waits for a later version, the sentence "A connected domain keeps working." is left out.
  'settings.deleteAccount.ownerHosted':
    'आपका खाता डायरी सर्वर का मालिक है। इसे हटाने पर सभी खातों के लिए पासवर्ड रीसेट ई-मेल और वेबसाइट के "संपर्क करें" फ़ॉर्म के संदेश बंद हो जाते हैं, और ई-मेल की सेटिंग्स (भेजने वाला खाता और ऐप पासवर्ड) और वेबसाइट के लिए आपके चुने हुए पते मिटा दिए जाते हैं, जिसके बाद वेबसाइट फिर से अपना मूल पता दिखाती है। जुड़ा हुआ डोमेन काम करता रहता है। कोई दूसरा खाता मालिक नहीं बनता, इसलिए कोई भी "मालिक की सेटिंग्स" पेज नहीं खोल पाएगा और न ही सर्वर आर्काइव तैयार कर पाएगा। अगर आप फिर से साइन अप करते हैं, तो आपके नए खाते को नई खाता आईडी मिलती है, और सर्वर पर DIARY_OWNER_ID को फिर से उस आईडी पर सेट करना होगा।',

  // Diagnostics card (src/pages/settings/DiagnosticsSection.tsx, desktop only)
  'settings.diagnostics.title': 'निदान',
  'settings.diagnostics.hint': 'पृष्ठभूमि में चल रहे स्थानीय सर्वर की तकनीकी जानकारी। कुछ ठीक से काम न करे, तो यह उपयोगी है।',
  'settings.diagnostics.uiVersion': 'इंटरफ़ेस संस्करण',
  'settings.diagnostics.serverVersion': 'सर्वर संस्करण',
  'settings.diagnostics.port': 'पोर्ट',
  'settings.diagnostics.lanStatus': 'नेटवर्क एक्सेस',
  'settings.diagnostics.lanOn': 'चालू',
  'settings.diagnostics.lanOff': 'बंद',
  'settings.diagnostics.startedAt': 'शुरू हुआ',
  'settings.diagnostics.showServerLog': 'सर्वर लॉग दिखाएँ',
  'settings.diagnostics.hideServerLog': 'सर्वर लॉग छिपाएँ',
  'settings.diagnostics.serverLog': 'सर्वर लॉग',
  'settings.diagnostics.serverLogEmpty': 'सर्वर लॉग खाली है।',
  'settings.diagnostics.serverLogLoaded': 'सर्वर लॉग लोड हुआ: {count, plural, one {# पंक्ति} other {# पंक्तियाँ}}।',
  'settings.diagnostics.serverLogFailed': 'सर्वर लॉग पढ़ा नहीं जा सका।',
  'settings.diagnostics.restartServer': 'सर्वर रीस्टार्ट करें',
  'settings.diagnostics.restartTitle': 'सर्वर रीस्टार्ट हो रहा है',
  'settings.diagnostics.restartMessage':
    'स्थानीय सर्वर बंद करके फिर से शुरू किया जाएगा, और उससे दोबारा जुड़ने के लिए इंटरफ़ेस रीलोड होगा। अगर "मुझे याद रखें" नहीं चुना गया था, तो फिर से साइन इन करना पड़ सकता है।',
  'settings.diagnostics.restartConfirm': 'रीस्टार्ट करें',
  'settings.diagnostics.restarting': 'सर्वर रीस्टार्ट हो रहा है। इंटरफ़ेस कुछ ही पल में रीलोड होगा।',
  'settings.diagnostics.restartFailed': 'सर्वर रीस्टार्ट नहीं हो सका।',

  // Data card: phone (LAN) access, desktop only (src/pages/settings/LanAccessSection.tsx)
  'settings.lan.title': 'घर के नेटवर्क पर फ़ोन से एक्सेस',
  'settings.lan.label': 'घर के नेटवर्क पर फ़ोन से एक्सेस',
  'settings.lan.hint': 'स्थानीय सर्वर घर के Wi-Fi नेटवर्क पर भी उपलब्ध होगा, ताकि वही डायरी फ़ोन से खोली जा सके। डेटा कभी घर से बाहर नहीं जाता।',
  'settings.lan.onlyFromComputer': 'फ़ोन से एक्सेस केवल उसी कंप्यूटर से चालू या बंद किया जा सकता है जिस पर डायरी इंस्टॉल है।',
  'settings.lan.enabled': 'फ़ोन से एक्सेस चालू किया गया।',
  'settings.lan.disabled': 'फ़ोन से एक्सेस बंद किया गया।',
  'settings.lan.ownerOnly': 'फ़ोन से पहुँच को केवल वही खाता चालू या बंद कर सकता है जिसका यह कंप्यूटर है (इस पर बनाया गया पहला खाता)।',
  'settings.lan.statusOn': 'फ़ोन से पहुँच चालू है।',
  'settings.lan.statusOff': 'फ़ोन से पहुँच बंद है।',
  'settings.lan.confirmTitle': 'फ़ोन से पहुँच चालू करें',
  'settings.lan.confirmMessage': 'घर के नेटवर्क पर फ़ोन और कंप्यूटर डायरी का लॉग-इन पेज खोल सकेंगे। पुष्टि के लिए अपने खाते का पासवर्ड डालें।',
  'settings.lan.urlsTitle': 'फ़ोन पर खोलने के लिए पते',
  'settings.lan.noUrls': 'कोई नेटवर्क पता नहीं मिला। जाँच लें कि कंप्यूटर Wi-Fi से जुड़ा है, फिर दोबारा कोशिश करें।',
  'settings.lan.copy': 'कॉपी करें',
  'settings.lan.copyName': '{url} कॉपी करें',
  'settings.lan.copied': 'पता {url} कॉपी हो गया।',
  'settings.lan.copyFailed': 'कॉपी नहीं हो सका। पते को चुनकर हाथ से कॉपी किया जा सकता है।',
  'settings.lan.instructionsTitle': 'फ़ोन से कैसे जुड़ें',
  'settings.lan.instructions.sameNetwork': 'जाँच लें कि फ़ोन उसी Wi-Fi नेटवर्क से जुड़ा है जिससे कंप्यूटर जुड़ा है।',
  'settings.lan.instructions.openUrl': 'फ़ोन के ब्राउज़र में ऊपर दिए गए पतों में से कोई एक खोलें और उसी यूज़रनेम और पासवर्ड से साइन इन करें।',
  'settings.lan.instructions.firewall': 'पहली बार Windows फ़ायरवॉल अनुमति माँग सकता है - केवल निजी नेटवर्क पर एक्सेस की अनुमति दें।',
  'settings.lan.instructions.sameServer': 'फ़ोन पर ठीक वही दिखता है जो कंप्यूटर पर किया जाता है, क्योंकि दोनों एक ही स्थानीय सर्वर से जुड़े हैं।',

  // Backup page: backup card (src/pages/settings/BackupCreateSection.tsx)
  'settings.backup.title': 'बैकअप',
  'settings.backup.explanation':
    'बैकअप फ़ाइल पूरी डायरी (प्रविष्टियाँ, आदतें, कैलेंडर के कार्यक्रम और सेटिंग्स) की .mpd प्रारूप में एन्क्रिप्टेड प्रति है। इसे किसी सुरक्षित जगह रखें - उदाहरण के लिए किसी बाहरी ड्राइव पर। पासवर्ड के बिना इसे खोला नहीं जा सकता।',
  'settings.backup.ownPassword': 'बैकअप के लिए अलग पासवर्ड',
  'settings.backup.ownPasswordHint': 'डिफ़ॉल्ट रूप से बैकअप खाते के पासवर्ड से एन्क्रिप्ट होता है। केवल इस फ़ाइल के लिए अलग पासवर्ड चुना जा सकता है।',
  'settings.backup.password': 'बैकअप पासवर्ड',
  'settings.backup.passwordConfirm': 'बैकअप पासवर्ड की पुष्टि करें',
  'settings.backup.create': 'बैकअप फ़ाइल बनाएँ',
  'settings.backup.fileFilter': 'एन्क्रिप्टेड बैकअप फ़ाइल',
  'settings.backup.created': 'बैकअप बन गया: {fileName} ({size})।',

  // Backup page: restore card (src/pages/settings/RestoreSection.tsx)
  'settings.restore.title': 'बैकअप से बहाल करें',
  'settings.restore.explanation': 'बहाल करने पर मौजूदा डायरी की जगह बैकअप फ़ाइल की सामग्री आ जाती है। खाते का पासवर्ड नहीं बदलता।',
  'settings.restore.pickFile': 'बैकअप फ़ाइल चुनें',
  'settings.restore.fileField': 'बैकअप फ़ाइल',
  'settings.restore.fileHint': 'इसी पेज पर बनाई गई .mpd फ़ाइल।',
  'settings.restore.chosenFile': 'फ़ाइल',
  'settings.restore.fileSize': 'आकार',
  'settings.restore.fileStatus': 'स्थिति',
  'settings.restore.inspecting': 'फ़ाइल जाँची जा रही है…',
  'settings.restore.action': 'बैकअप से बहाल करें',
  'settings.restore.confirmTitle': 'बैकअप से बहाल करें?',
  'settings.restore.warning':
    'मौजूदा डायरी - सभी प्रविष्टियाँ, आदतें, कैलेंडर के कार्यक्रम और सेटिंग्स - बैकअप फ़ाइल की सामग्री से बदल दी जाएगी। इसे पूर्ववत नहीं किया जा सकता। सलाह है कि पहले मौजूदा डायरी का बैकअप बना लें।',
  'settings.restore.confirm': 'बहाल करें',
  'settings.restore.done': 'बहाली पूरी हुई: {entries, plural, one {# प्रविष्टि} other {# प्रविष्टियाँ}} और {habits, plural, one {# आदत} other {# आदतें}}।',
  'settings.restore.needFile': 'बैकअप फ़ाइल चुनें',
  'settings.restore.invalidFile': 'चुनी गई फ़ाइल मान्य बैकअप फ़ाइल नहीं है',

  // Backup page: export card (src/pages/settings/ExportSection.tsx)
  'settings.export.title': 'निर्यात',
  'settings.export.explanation':
    'निर्यात से प्रविष्टियों की एक पढ़ने योग्य (बिना एन्क्रिप्शन वाली) फ़ाइल बनती है, जैसे पढ़ने, प्रिंट करने या किसी दूसरे प्रोग्राम में इस्तेमाल के लिए। इसे उसी हिसाब से सँभालकर रखें। TXT, JSON और PDF फ़ाइल में कैलेंडर के कार्यक्रम भी शामिल होते हैं।',
  'settings.export.format': 'प्रारूप',
  'settings.export.formatOption.txt': 'TXT - टेक्स्ट',
  'settings.export.formatOption.csv': 'CSV - तालिका',
  'settings.export.formatOption.json': 'JSON - पूरा डेटा',
  'settings.export.formatOption.pdf': 'PDF - दस्तावेज़',
  'settings.export.formatHint.txt': 'एक साधारण टेक्स्ट फ़ाइल, जो किसी भी कंप्यूटर और फ़ोन पर खुलती है',
  'settings.export.formatHint.csv': 'Excel या किसी स्प्रेडशीट में खोलने के लिए',
  'settings.export.formatHint.json': 'हर फ़ील्ड, किसी दूसरे प्रोग्राम में ले जाने के लिए उपयुक्त',
  'settings.export.formatHint.pdf': 'पढ़ने और प्रिंट करने के लिए फ़ॉर्मैट किया गया दस्तावेज़',
  'settings.export.filter.txt': 'टेक्स्ट फ़ाइल',
  'settings.export.filter.csv': 'CSV फ़ाइल',
  'settings.export.filter.json': 'JSON फ़ाइल',
  'settings.export.filter.pdf': 'PDF दस्तावेज़',
  'settings.export.from': 'इस तारीख से',
  'settings.export.to': 'इस तारीख तक',
  'settings.export.rangeHint': 'पूरी डायरी निर्यात करने के लिए खाली छोड़ें।',
  'settings.export.rangeError': 'अंतिम तारीख शुरुआती तारीख के बराबर या उसके बाद की होनी चाहिए',
  'settings.export.includeHabits': 'आदतें और उनके रिकॉर्ड शामिल करें',
  'settings.export.includeHabitsCsv': 'CSV फ़ाइल में केवल प्रविष्टियाँ होती हैं। आदतें TXT, JSON और PDF में शामिल होती हैं।',
  'settings.export.action': 'निर्यात करें',
  'settings.export.done': 'निर्यात पूरा हुआ: {count, plural, one {# प्रविष्टि} other {# प्रविष्टियाँ}}।',
  'settings.export.doneWithFile': 'निर्यात पूरा हुआ: {count, plural, one {# प्रविष्टि} other {# प्रविष्टियाँ}}। {fileName}',
  'settings.export.downloaded': 'निर्यात पूरा हुआ। फ़ाइल {fileName} डाउनलोड हो गई।',

  // Remote access card (src/pages/settings/RemoteAccessSection.tsx; the Privacy card's confirmation in PrivacySection.tsx)
  'settings.remote.title': 'रिमोट एक्सेस',
  'settings.remote.intro':
    'अपनी डायरी कहीं से भी खोलें - अपने फ़ोन या किसी दूसरे कंप्यूटर से - अपने DuckDNS पते पर। डायरी इसी कंप्यूटर पर रहती है और क्लाउड पर कुछ भी अपलोड नहीं होता: यही कंप्यूटर एन्क्रिप्टेड HTTPS कनेक्शन पर जवाब देता है।',
  'settings.remote.switchLabel': 'इंटरनेट से एक्सेस की अनुमति दें',
  'settings.remote.switchHint':
    "डिफ़ॉल्ट रूप से बंद। चालू रहने पर यह कंप्यूटर DuckDNS (ताकि आपका पता यहीं की ओर इशारा करता रहे) और Let's Encrypt (सुरक्षा प्रमाणपत्र के लिए) से संपर्क करता है, इसलिए ऑफ़लाइन गोपनीयता मोड बंद कर दिया जाता है।",
  'settings.remote.enabled': 'रिमोट एक्सेस चालू कर दिया गया। इसे सेट होने में लगभग दो मिनट लग सकते हैं; नीचे दी गई स्थिति अपने आप अपडेट होती है।',
  'settings.remote.disabled': 'रिमोट एक्सेस बंद कर दिया गया। डायरी अब इंटरनेट से नहीं खोली जा सकती।',
  'settings.remote.offlineTurnedOff': "ऑफ़लाइन गोपनीयता मोड बंद कर दिया गया, क्योंकि रिमोट एक्सेस DuckDNS और Let's Encrypt से जुड़ता है।",
  'settings.remote.detailsTitle': 'कनेक्शन का विवरण',
  'settings.remote.hostname': 'DuckDNS पता',
  'settings.remote.hostnameHint': 'वह नाम जो आपने duckdns.org पर बनाया है, जैसे yourpersonaldiary.duckdns.org।',
  'settings.remote.hostnameInvalid': 'yourpersonaldiary.duckdns.org जैसा DuckDNS नाम दर्ज करें (अंग्रेज़ी अक्षर, अंक और हाइफ़न)।',
  'settings.remote.token': 'DuckDNS टोकन',
  'settings.remote.tokenHint':
    'duckdns.org पर साइन इन करने के बाद आपके पेज के ऊपर दिखाया जाता है। यह इस कंप्यूटर पर एन्क्रिप्ट करके रखा जाता है और फिर कभी नहीं दिखाया जाता।',
  'settings.remote.tokenSaved': 'एक टोकन सहेजा हुआ है। उसे बनाए रखने के लिए फ़ील्ड खाली छोड़ें, या बदलने के लिए नया टोकन दर्ज करें।',
  'settings.remote.tokenMissing': 'अपना DuckDNS टोकन दर्ज करें।',
  'settings.remote.tokenInvalid': 'DuckDNS टोकन xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx जैसा दिखता है (अंक और a से f तक के अक्षर)।',
  'settings.remote.showToken': 'टोकन दिखाएँ',
  'settings.remote.publicPort': 'राउटर पर पोर्ट',
  'settings.remote.publicPortHint':
    'वह पोर्ट जिससे इंटरनेट इस कंप्यूटर तक पहुँचता है। 443 मानक HTTPS पोर्ट है; इसे तभी बदलें जब आपका इंटरनेट प्रदाता इसे ब्लॉक करता हो।',
  'settings.remote.portInvalid': '1 से 65535 के बीच की पूर्ण संख्या दर्ज करें।',
  'settings.remote.upnp': 'राउटर पोर्ट अपने आप खोलें (UPnP)',
  'settings.remote.upnpHint': 'ज़्यादातर घरेलू राउटर के साथ काम करता है। अगर काम न करे, तो नीचे दिए निर्देश बताते हैं कि पोर्ट हाथ से कैसे खोलें।',
  'settings.remote.save': 'विवरण सहेजें',
  'settings.remote.saved': 'रिमोट एक्सेस का विवरण सहेज लिया गया।',
  'settings.remote.test': 'कनेक्शन जाँचें',
  'settings.remote.testTitle': 'कनेक्शन जाँच के परिणाम',
  'settings.remote.testDone': 'कनेक्शन जाँच पूरी हुई: {total} में से {passed} जाँचें सफल रहीं।',
  'settings.remote.statusTitle': 'स्थिति',
  'settings.remote.busy': 'रिमोट एक्सेस सेट किया जा रहा है। इसमें लगभग दो मिनट लग सकते हैं; सूची अपने आप अपडेट होती है।',
  'settings.remote.ready': 'रिमोट एक्सेस तैयार है। आपकी डायरी का पता: {url}',
  'settings.remote.failed': 'रिमोट एक्सेस सेट नहीं हो सका: {message}',
  'settings.remote.lastError': 'पिछली समस्या: {message}',
  'settings.remote.nextRetry': 'अगला स्वचालित प्रयास: {time}।',
  'settings.remote.stepAt': '{time} पर अपडेट किया गया',
  'settings.remote.state.idle': 'शुरू नहीं हुआ',
  'settings.remote.state.running': 'जारी है',
  'settings.remote.state.ok': 'पूरा हुआ',
  'settings.remote.state.error': 'विफल',
  'settings.remote.state.warning': 'चेतावनी',
  'settings.remote.state.skipped': 'छोड़ दिया गया',
  'settings.remote.step.duckdns': 'DuckDNS पता',
  'settings.remote.step.certificate': "सुरक्षा प्रमाणपत्र (Let's Encrypt)",
  'settings.remote.step.listener': 'सुरक्षित कनेक्शन (HTTPS)',
  'settings.remote.step.upnp': 'राउटर पोर्ट',
  'settings.remote.check.duckdns': 'DuckDNS अपडेट',
  'settings.remote.check.upnp': 'राउटर (UPnP)',
  'settings.remote.check.dns': 'पते की खोज (DNS)',
  'settings.remote.check.https': 'HTTPS कनेक्शन',
  'settings.remote.publicIp': 'सार्वजनिक IP पता',
  'settings.remote.unknown': 'अज्ञात',
  'settings.remote.certificate': 'प्रमाणपत्र',
  'settings.remote.certificateValid':
    '{date} तक मान्य ({days, plural, one {# दिन बाकी} other {# दिन बाकी}}), {issuer} द्वारा जारी। यह अपने आप नवीनीकृत होता है।',
  'settings.remote.certificateStaging': "यह एक परीक्षण प्रमाणपत्र है (Let's Encrypt staging); ब्राउज़र इसके बारे में चेतावनी देंगे।",
  'settings.remote.noCertificate': 'अभी कोई प्रमाणपत्र नहीं।',
  'settings.remote.renew': 'प्रमाणपत्र नवीनीकृत करें',
  'settings.remote.renewStarted': 'प्रमाणपत्र का नवीनीकरण शुरू हो गया। इसमें लगभग दो मिनट लग सकते हैं।',
  'settings.remote.urlTitle': 'आपकी डायरी का पता',
  'settings.remote.urlHint': 'यह पता अपने फ़ोन या किसी भी कंप्यूटर पर खोलें, फिर अपने यूज़रनेम और पासवर्ड से साइन इन करें।',
  'settings.remote.noUrl': 'सुरक्षित कनेक्शन तैयार होते ही पता यहाँ दिखाई देगा।',
  'settings.remote.qrLabel': 'पते {url} का QR कोड',
  'settings.remote.qrHint': 'पता खोलने के लिए फ़ोन के कैमरे से कोड स्कैन करें।',
  'settings.remote.instructionsTitle': 'यह कैसे काम करता है और क्या चाहिए',
  'settings.remote.instructions.account':
    'duckdns.org पर एक मुफ़्त खाता बनाएँ, एक नाम जोड़ें (जैसे yourpersonaldiary) और पेज पर दिखाया गया टोकन कॉपी करें।',
  'settings.remote.instructions.enter':
    'ऊपर नाम और टोकन दर्ज करें, "इंटरनेट से एक्सेस की अनुमति दें" पर टिक करें, अपने खाते का पासवर्ड लिखें और सहेजें चुनें।',
  'settings.remote.instructions.firstCertificate': 'पहले प्रमाणपत्र में लगभग दो मिनट लग सकते हैं। स्थिति की सूची अपने आप अपडेट होती है।',
  'settings.remote.instructions.keepOn': 'इस कंप्यूटर को चालू और डायरी ऐप को खुला रखें: डायरी तक तभी पहुँचा जा सकता है जब दोनों चल रहे हों।',
  'settings.remote.instructions.manualForward':
    'अगर राउटर पोर्ट अपने आप नहीं खुल पाता, तो अपने राउटर की सेटिंग्स खोलें और बाहरी पोर्ट {publicPort} (TCP) को इस कंप्यूटर के पते {ip}, पोर्ट {port} पर फ़ॉरवर्ड करें।',
  'settings.remote.instructions.manualForwardNoIp':
    'अगर राउटर पोर्ट अपने आप नहीं खुल पाता, तो अपने राउटर की सेटिंग्स खोलें और बाहरी पोर्ट {publicPort} (TCP) को इस कंप्यूटर (घर के नेटवर्क पर उसके पते), पोर्ट {port} पर फ़ॉरवर्ड करें।',
  'settings.remote.instructions.signIn': 'फ़ोन पर पता खोलें और अपने यूज़रनेम और पासवर्ड से साइन इन करें - आपने जो कुछ भी लिखा है, सब वहाँ मौजूद है।',
  'settings.remote.instructions.firewall':
    'अगर Windows फ़ायरवॉल पूछे कि diary-server.exe (Your Personal Diary का हिस्सा) को अनुमति दी जाए या नहीं, तो अनुमति दें (इसके लिए व्यवस्थापक की स्वीकृति लग सकती है)। वरना इंटरनेट से आने वाले कनेक्शन रुक जाएँगे।',
  'settings.remote.instructions.atHome':
    'घर पर, उसी नेटवर्क से, इंटरनेट वाला पता शायद न खुले (कई राउटर यह सुविधा नहीं देते)। वहाँ इसकी जगह "घर के नेटवर्क पर फ़ोन से एक्सेस" का उपयोग करें।',
  'settings.remote.privacyNote':
    "गोपनीयता: आपकी प्रविष्टियाँ इसी कंप्यूटर पर रहती हैं और केवल एन्क्रिप्टेड रूप में उन डिवाइस तक जाती हैं जिनसे आप साइन इन करते हैं। DuckDNS को इस कंप्यूटर का सार्वजनिक IP पता मालूम होता है और Let's Encrypt को आपके पते का नाम। जिसे भी यह पता मालूम हो, वह साइन-इन पेज तक पहुँच सकता है, इसलिए मज़बूत पासवर्ड इस्तेमाल करें; बार-बार गलत पासवर्ड डालने पर दूसरे डिवाइस से साइन इन 15 मिनट के लिए लॉक हो जाता है (यह कंप्यूटर हमेशा साइन इन कर सकता है)। इंटरनेट के ज़रिए नए खाते नहीं बनाए जा सकते।",
  'settings.remote.offlineConflictTitle': 'ऑफ़लाइन गोपनीयता मोड चालू करें?',
  'settings.remote.offlineConflictMessage':
    "ऑफ़लाइन गोपनीयता मोड उन कनेक्शनों की अनुमति नहीं देता जिनकी रिमोट एक्सेस को ज़रूरत होती है (DuckDNS और Let's Encrypt)। इसे चालू करने से रिमोट एक्सेस भी बंद हो जाता है, और फिर डायरी इंटरनेट से नहीं खोली जा सकेगी।",
  'settings.remote.offlineConflictConfirm': 'रिमोट एक्सेस बंद करें',
  'settings.remote.disabledByOffline': 'रिमोट एक्सेस बंद कर दिया गया।',
  'settings.remote.offlineConflictPassword': 'रिमोट एक्सेस बंद करने के लिए अपने खाते का पासवर्ड दर्ज करें।',
  // Ownership and the locked card (only the account that set remote access up can view or change it).
  'settings.remote.ownerNote': 'इन सेटिंग्स को केवल आपका खाता देख या बदल सकता है। इस कंप्यूटर के दूसरे खातों को यह कार्ड नहीं दिखता।',
  'settings.remote.setupOwnerNote': 'जो खाता ये सेटिंग्स सहेजेगा, वही इस कंप्यूटर पर इन्हें देखने या बदलने वाला एकमात्र खाता होगा।',
  'settings.remote.currentTitle': 'मौजूदा सेटिंग्स',
  'settings.remote.summary.state': 'रिमोट एक्सेस',
  'settings.remote.summary.on': 'चालू',
  'settings.remote.summary.off': 'बंद',
  'settings.remote.summary.tokenSaved': 'सहेजा हुआ (एन्क्रिप्टेड, कभी दिखाया नहीं जाता)',
  'settings.remote.summary.upnp': 'राउटर पोर्ट खोलना',
  'settings.remote.summary.upnpAuto': 'अपने आप (UPnP)',
  'settings.remote.summary.upnpManual': 'हाथ से, राउटर की सेटिंग्स में',
  'settings.remote.lockedHint': 'सेटिंग्स लॉक हैं। इन्हें बदलने के लिए "सेटिंग्स बदलें" चुनें और अपने खाते का पासवर्ड दर्ज करें।',
  'settings.remote.change': 'सेटिंग्स बदलें',
  'settings.remote.unlockTitle': 'रिमोट एक्सेस की सेटिंग्स बदलें',
  'settings.remote.unlockMessage':
    'आपकी डायरी की सुरक्षा के लिए, इंटरनेट से उस तक कहाँ और कैसे पहुँचा जा सकता है - यह बदलने से पहले अपने खाते का पासवर्ड दर्ज करें।',
  'settings.remote.unlocked': 'सेटिंग्स संपादन के लिए खुली हैं। विवरण बदलें, फिर सहेजें चुनें।',
  'settings.remote.editCancelled': 'कोई बदलाव नहीं किया गया। सेटिंग्स फिर से लॉक हैं।',
  'settings.remote.savedLocked': 'रिमोट एक्सेस की सेटिंग्स सहेज ली गईं और फिर से लॉक कर दी गईं।',
  'settings.remote.password': 'आपके खाते का पासवर्ड',
  'settings.remote.passwordHint': 'सहेजने के लिए ज़रूरी। उसके बाद केवल यही खाता रिमोट एक्सेस को देख या बदल सकेगा।',
  'settings.remote.passwordMissing': 'अपने खाते का पासवर्ड दर्ज करें।',
  'settings.remote.wrongPassword': 'पासवर्ड गलत है।',
  // E-mail for password reset (src/pages/settings/MailSection.tsx; owner-only, locked after setup, like remote access).
  'settings.mail.title': 'पासवर्ड रीसेट के लिए ई-मेल',
  'settings.mail.intro':
    'जब कोई अपना पासवर्ड भूल जाता है, तो डायरी उसे नया पासवर्ड चुनने के लिए ई-मेल पर एक लिंक और एक कोड भेजती है। इसके लिए डायरी को भेजने के लिए एक ई-मेल खाते की ज़रूरत होती है - जैसे वह Gmail पता जो आपने डायरी के लिए बनाया है।',
  'settings.mail.ownerNote':
    'इन सेटिंग्स को केवल आपका खाता देख या बदल सकता है। इस कंप्यूटर के दूसरे खातों को यह कार्ड नहीं दिखता।',
  // The Mail card on a hosted server (MailSettingsView.hostedRule; docs/server-tasks/OWNER-PAGE.md B.13): one of these
  // two paragraphs, right after the owner note. Translator note: {address} is the website's original address (an
  // e-mail address, shown left to right): keep it at the end, after the colon.
  'settings.mail.hostedRule':
    'यहाँ किए गए हर बदलाव की सूचना ई-मेल से आपके खाते के पते पर और वेबसाइट के मूल पते पर दी जाती है। इस सर्वर पर ई-मेल सिर्फ़ Gmail से भेजा जाता है, और सिर्फ़ वेबसाइट के मूल पते से: {address}',
  // The same, when the release has no original address (only the Gmail rule applies)
  'settings.mail.hostedRuleGmail':
    'इस सर्वर पर ई-मेल सिर्फ़ Gmail से भेजा जाता है। यहाँ किए गए हर बदलाव की सूचना ई-मेल से आपके खाते के पते पर दी जाती है।',
  'settings.mail.setupOwnerNote':
    'जो खाता ये सेटिंग्स सहेजेगा, वही इस कंप्यूटर पर इन्हें देखने या बदलने वाला एकमात्र खाता होगा।',
  'settings.mail.switchLabel': 'पासवर्ड रीसेट ई-मेल भेजें',
  'settings.mail.switchHint':
    'जब तक यह चालू है, डायरी मेल सर्वर से केवल पासवर्ड रीसेट ई-मेल और टेस्ट ई-मेल भेजने के लिए जुड़ती है।',
  'settings.mail.detailsTitle': 'भेजने वाला खाता',
  'settings.mail.address': 'Gmail पता',
  'settings.mail.addressHint': 'ई-मेल इसी पते से "Your Personal Diary" प्रेषक नाम के साथ भेजे जाते हैं।',
  'settings.mail.addressInvalid': 'मान्य ई-मेल पता दर्ज करें।',
  'settings.mail.appPassword': 'ऐप पासवर्ड',
  'settings.mail.appPasswordHint':
    'Google द्वारा डायरी के लिए बनाया गया 16 अक्षरों का ऐप पासवर्ड - आपका सामान्य Gmail पासवर्ड नहीं। स्पेस से फ़र्क नहीं पड़ता।',
  'settings.mail.appPasswordSaved':
    'एक ऐप पासवर्ड सहेजा हुआ है (एन्क्रिप्टेड, कभी दिखाया नहीं जाता)। उसे बनाए रखने के लिए फ़ील्ड खाली छोड़ दें।',
  'settings.mail.appPasswordMissing': 'ऐप पासवर्ड दर्ज करें।',
  'settings.mail.appPasswordGmail':
    'Gmail ऐप पासवर्ड में 16 अक्षर होते हैं। आपका सामान्य Gmail पासवर्ड यहाँ काम नहीं करता।',
  'settings.mail.advanced': 'उन्नत: मेल सर्वर',
  'settings.mail.host': 'आउटगोइंग मेल सर्वर (SMTP)',
  'settings.mail.hostHint': 'Gmail के लिए: smtp.gmail.com',
  'settings.mail.hostInvalid': 'मेल सर्वर का नाम दर्ज करें, जैसे smtp.gmail.com.',
  'settings.mail.port': 'पोर्ट',
  'settings.mail.portHint': 'SSL/TLS के साथ 465, STARTTLS के साथ 587',
  'settings.mail.portInvalid': '1 से 65535 तक का पोर्ट नंबर दर्ज करें।',
  'settings.mail.security': 'एन्क्रिप्शन',
  'settings.mail.security.tls': 'SSL/TLS (आमतौर पर पोर्ट 465)',
  'settings.mail.security.starttls': 'STARTTLS (आमतौर पर पोर्ट 587)',
  'settings.mail.password': 'आपके खाते का पासवर्ड',
  'settings.mail.passwordHint':
    'डायरी में आपके खाते का पासवर्ड। सहेजने के लिए ज़रूरी; उसके बाद केवल यही खाता इन सेटिंग्स को देख या बदल सकेगा।',
  'settings.mail.passwordMissing': 'अपने खाते का पासवर्ड दर्ज करें।',
  'settings.mail.wrongPassword': 'पासवर्ड गलत है।',
  'settings.mail.saved': 'ई-मेल सेटिंग्स सहेज दी गईं।',
  'settings.mail.savedLocked': 'ई-मेल सेटिंग्स सहेज दी गईं और लॉक कर दी गईं।',
  'settings.mail.enabled': 'पासवर्ड रीसेट ई-मेल चालू हैं। जाँचने के लिए "टेस्ट ई-मेल भेजें" चुनें।',
  'settings.mail.disabled': 'पासवर्ड रीसेट ई-मेल बंद हैं।',
  'settings.mail.notReady':
    'अभी ई-मेल नहीं भेजे जा सकते: जानकारी अधूरी है। इसे पूरा करने के लिए "सेटिंग्स बदलें" चुनें।',
  'settings.mail.currentTitle': 'मौजूदा सेटिंग्स',
  'settings.mail.summary.state': 'पासवर्ड रीसेट ई-मेल',
  'settings.mail.summary.on': 'चालू',
  'settings.mail.summary.off': 'बंद',
  'settings.mail.summary.address': 'भेजने वाला पता',
  'settings.mail.summary.appPassword': 'ऐप पासवर्ड',
  'settings.mail.summary.appPasswordSaved': 'सहेजा हुआ (एन्क्रिप्टेड, कभी दिखाया नहीं जाता)',
  'settings.mail.summary.server': 'मेल सर्वर',
  'settings.mail.summary.serverValue': '{host}, पोर्ट {port}, {security}',
  'settings.mail.lockedHint':
    'सेटिंग्स लॉक हैं। इन्हें बदलने के लिए "सेटिंग्स बदलें" चुनें और अपने खाते का पासवर्ड दर्ज करें।',
  'settings.mail.change': 'सेटिंग्स बदलें',
  'settings.mail.unlockTitle': 'ई-मेल सेटिंग्स बदलें',
  'settings.mail.unlockMessage':
    'आपकी डायरी की सुरक्षा के लिए, जिस खाते से डायरी ई-मेल भेजती है उसे बदलने से पहले अपने खाते का पासवर्ड दर्ज करें।',
  'settings.mail.unlocked': 'सेटिंग्स संपादन के लिए खुली हैं। विवरण बदलें, फिर सहेजें चुनें।',
  'settings.mail.editCancelled': 'कोई बदलाव नहीं किया गया। सेटिंग्स फिर से लॉक हैं।',
  'settings.mail.test': 'टेस्ट ई-मेल भेजें',
  'settings.mail.testHint': 'आपके अपने पते पर एक छोटा ई-मेल भेजता है: {email}.',
  'settings.mail.testNoEmail':
    'आपके खाते में अभी कोई ई-मेल पता नहीं है। टेस्ट ई-मेल पाने के लिए सेटिंग्स > खाता में पता जोड़ें।',
  'settings.mail.testSent': '{email} पर टेस्ट ई-मेल भेज दिया गया है। इनबॉक्स (और स्पैम फ़ोल्डर) देखें।',
  'settings.mail.testFailed': 'टेस्ट ई-मेल नहीं भेजा जा सका। {message}',
  'settings.mail.instructionsTitle': 'Gmail ऐप पासवर्ड कैसे पाएँ',
  'settings.mail.instructions.signIn':
    'myaccount.google.com पर उस Gmail खाते में साइन इन करें जिससे डायरी ई-मेल भेजेगी।',
  'settings.mail.instructions.twoStep':
    '"सुरक्षा" खोलें और 2-चरणों में पुष्टि (2-Step Verification) चालू करें। Google केवल 2-चरणों में पुष्टि वाले खातों को ऐप पासवर्ड देता है।',
  'settings.mail.instructions.create':
    'myaccount.google.com/apppasswords खोलें (या अपने Google खाते में "ऐप पासवर्ड" खोजें), "Your Personal Diary" जैसा कोई नाम लिखें और "बनाएँ" चुनें।',
  'settings.mail.instructions.copy':
    'Google एक बार 16 अक्षरों का पासवर्ड दिखाता है। उसे यहाँ "ऐप पासवर्ड" फ़ील्ड में लिखें (स्पेस से फ़र्क नहीं पड़ता), अपने खाते का पासवर्ड दर्ज करें और "सहेजें" चुनें।',
  'settings.mail.instructions.test': '"टेस्ट ई-मेल भेजें" चुनें और देखें कि वह आपके इनबॉक्स में पहुँचता है।',
  'settings.mail.whyAppPassword':
    'ऐप पासवर्ड क्यों? Google मेल प्रोग्राम में सामान्य Gmail पासवर्ड स्वीकार नहीं करता, इसलिए वह यहाँ काम नहीं करता। ऐप पासवर्ड केवल मेल के लिए इस्तेमाल हो सकता है, और आप उसे कभी भी अपने Google खाते में रद्द कर सकते हैं।',
  'settings.mail.privacyNote':
    'ऐप पासवर्ड इस कंप्यूटर पर एन्क्रिप्ट करके सहेजा जाता है और फिर कभी नहीं दिखाया जाता। ई-मेल में केवल रीसेट लिंक और कोड होता है - आपकी डायरी की कोई भी बात कभी नहीं।',

  // Your Personal Diary server (src/pages/settings/PrivacySection.tsx; the published apps, the web UI it serves)
  'settings.hosted.reassurance': 'आपकी डायरी Your Personal Diary सर्वर पर सहेजी जाती है और आपके पासवर्ड से एन्क्रिप्टेड रहती है।',
  'settings.hosted.serverAddress': 'डायरी सर्वर: {host}',
  'settings.hosted.offlineHint': 'यह चालू होने पर ऐप स्वयं डायरी सर्वर के अलावा कोई भी नेटवर्क कनेक्शन नहीं खोल सकता।',
  // Server card (src/pages/settings/ServerSection.tsx): hosted server, its owner only (docs/android-tasks/SERVER-CARD.md)
  'settings.server.title': 'सर्वर',
  'settings.server.intro': 'Your Personal Diary सर्वर की स्थिति। यह कार्ड सिर्फ़ आपको, सर्वर के मालिक को, दिखता है।',
  'settings.server.refresh': 'रीफ़्रेश करें',
  'settings.server.refreshed': 'सर्वर की स्थिति अपडेट हो गई।',
  'settings.server.version': 'संस्करण',
  'settings.server.uptime': 'चलने का समय',
  'settings.server.accounts': 'खाते',
  'settings.server.accountsValue': 'अधिकतम {max} में से {count}',
  'settings.server.registrations': 'पिछले 24 घंटों में नए खाते',
  'settings.server.disk': 'डिस्क',
  'settings.server.diskValue': '{used} इस्तेमाल में, {free} खाली ({percent})',
  'settings.server.diskLow':
    'डिस्क में सिर्फ़ {percent} जगह खाली है। जल्द ही डिस्क बड़ी करें (नीचे "डिस्क का आकार"): डिस्क भर जाने पर बदलाव सहेजे नहीं जा सकते।',
  // "Enough for" row (ServerStatus.capacity, 2026-11-13): {count} picks the plural form; {users}, {atQuota} and {max} arrive formatted with the grouping of the language
  'settings.server.capacity': 'अनुमानित क्षमता',
  'settings.server.capacityValue':
    'लगभग {count, plural, one {{users} उपयोगकर्ता} other {{users} उपयोगकर्ता}} (जो दो से तीन साल तक रोज़ लिखें); कम से कम {atQuota}, भले ही हर डायरी अपनी {quota} की सीमा तक भर जाए',
  'settings.server.capacityValueNoQuota':
    'लगभग {count, plural, one {{users} उपयोगकर्ता} other {{users} उपयोगकर्ता}} (जो दो से तीन साल तक रोज़ लिखें)',
  'settings.server.capacityHint':
    'अनुमान कैसे लगाया गया: हर खाता डिस्क पर अपनी डायरी के आकार की लगभग {copies} गुना जगह लेता है (डायरी और उसकी सुरक्षा कॉपी, और सर्वर के दोनों आर्काइव में से हर एक में ये दोनों फिर से), डिस्क का {percent} खाली रखा जाता है, और हर डायरी को {size} गिना जाता है। आज औसत डायरी {average} की है।',
  'settings.server.capacityHintNoDiaries':
    'अनुमान कैसे लगाया गया: हर खाता डिस्क पर अपनी डायरी के आकार की लगभग {copies} गुना जगह लेता है (डायरी और उसकी सुरक्षा कॉपी, और सर्वर के दोनों आर्काइव में से हर एक में ये दोनों फिर से), डिस्क का {percent} खाली रखा जाता है, और हर डायरी को {size} गिना जाता है। अभी कोई डायरी नहीं है।',
  'settings.server.capacityNote':
    'खातों की सीमा ({max}) इस अनुमान से ज़्यादा है। खातों की संख्या अनुमान के क़रीब पहुँचने से पहले डिस्क बड़ी करें (नीचे "डिस्क का आकार") या DIARY_MAX_ACCOUNTS घटाएँ (रनबुक देखें)।',
  'settings.server.storage': 'डिस्क पर सहेजना',
  'settings.server.storageOk': 'ठीक है',
  'settings.server.storageFailed': 'ठीक नहीं - सहेजना विफल हो रहा है',
  'settings.server.storageAlert': 'सर्वर अभी बदलावों को अपनी डिस्क पर सहेज नहीं पा रहा है। खाली जगह और लॉग जाँचें (रनबुक देखें)।',
  'settings.server.lastSave': 'आख़िरी सफल सहेजना',
  'settings.server.noSaveYet': 'सर्वर शुरू होने के बाद से कोई नहीं',
  'settings.server.memory': 'इस्तेमाल में मेमोरी',
  'settings.server.gigabytes': '{value} GB',
  'settings.server.lastArchive': 'आख़िरी सर्वर आर्काइव',
  'settings.server.noArchive': 'अभी कोई नहीं',
  'settings.server.archiveDueNone': 'अभी तक कोई सर्वर आर्काइव नहीं है। नीचे एक तैयार करें और उसे अपने कंप्यूटर पर डाउनलोड करें।',
  'settings.server.archiveDueOld':
    'आख़िरी सर्वर आर्काइव {days} दिन से ज़्यादा पुराना है। नीचे नया आर्काइव तैयार करें और उसे अपने कंप्यूटर पर डाउनलोड करें।',
  'settings.server.archive.title': 'सर्वर आर्काइव',
  'settings.server.archive.intro':
    'सर्वर के सारे डेटा की एन्क्रिप्ट की हुई कॉपी, किसी आपदा के बाद उसे बहाल करने के लिए। यह सर्वर की डिस्क पर लिखी जाती है (सबसे नई 2 रखी जाती हैं), फिर आप अपनी PowerShell विंडो में एक कमांड से इसे अपने कंप्यूटर पर डाउनलोड करते हैं। इसे वेबसाइट या ऐप से कभी डाउनलोड नहीं किया जा सकता।',
  'settings.server.archive.listTitle': 'सर्वर पर आर्काइव',
  'settings.server.archive.created': 'तैयार किया गया',
  'settings.server.archive.size': 'आकार',
  'settings.server.archive.download': 'डाउनलोड कमांड',
  'settings.server.archive.check': 'जाँच कमांड',
  'settings.server.archive.copyDownload': 'डाउनलोड कमांड कॉपी करें',
  'settings.server.archive.copyCheck': 'जाँच कमांड कॉपी करें',
  'settings.server.archive.copied': 'कमांड कॉपी हो गई।',
  'settings.server.archive.copyFailed': 'कॉपी नहीं हो सका। कमांड को चुनकर हाथ से कॉपी करें।',
  'settings.server.archive.stepsTitle': 'आर्काइव कैसे डाउनलोड करें',
  'settings.server.archive.step.open': 'अपने कंप्यूटर पर, उस फ़ोल्डर में PowerShell खोलें जहाँ आप फ़ाइल रखना चाहते हैं।',
  'settings.server.archive.step.download': 'डाउनलोड कमांड पेस्ट करें और Enter दबाएँ।',
  'settings.server.archive.step.check': 'जाँच कमांड पेस्ट करें और Enter दबाएँ। इसे True दिखाना चाहिए; नहीं तो फ़ाइल फिर से डाउनलोड करें।',
  'settings.server.archive.step.keep': 'फ़ाइल को ऑफ़लाइन रखें (जैसे किसी बाहरी ड्राइव पर) और पासफ़्रेज़ को किसी अलग सुरक्षित जगह पर।',
  'settings.server.archive.prepare': 'सर्वर आर्काइव तैयार करें',
  'settings.server.archive.formTitle': 'नया आर्काइव तैयार करना',
  'settings.server.archive.password': 'आपके खाते का पासवर्ड',
  'settings.server.archive.passphrase': 'आर्काइव का पासफ़्रेज़',
  'settings.server.archive.passphraseHint':
    'कम से कम {min} अक्षर। यह आपके खाते का पासवर्ड नहीं है - एक अलग पासफ़्रेज़ चुनें और उसे लिख लें।',
  'settings.server.archive.passphraseRepeat': 'आर्काइव का पासफ़्रेज़ दोबारा',
  'settings.server.archive.passphraseWarning':
    'आर्काइव को बहाल करने के लिए पासफ़्रेज़ ज़रूरी है, और खो जाने पर उसे वापस नहीं पाया जा सकता।',
  'settings.server.archive.passwordMissing': 'अपने खाते का पासवर्ड दर्ज करें।',
  'settings.server.archive.passphraseShort': 'आर्काइव का पासफ़्रेज़ कम से कम {min} अक्षरों का होना चाहिए।',
  'settings.server.archive.passphraseLong': 'आर्काइव का पासफ़्रेज़ ज़्यादा से ज़्यादा {max} अक्षरों का हो सकता है।',
  'settings.server.archive.passphraseMismatch': 'दोनों पासफ़्रेज़ एक जैसे नहीं हैं।',
  'settings.server.archive.submit': 'आर्काइव तैयार करें',
  'settings.server.archive.preparing': 'आर्काइव तैयार हो रहा है। इसमें एक मिनट लग सकता है - यह पेज खुला रखें।',
  'settings.server.archive.ready': 'आर्काइव {name} ({size}) तैयार है। नीचे दी गई कमांड से इसे अभी डाउनलोड करें।',
  'settings.server.archive.busy': 'इस समय एक आर्काइव तैयार हो रहा है।',
  'settings.server.archive.nextAt': 'अगला आर्काइव {time} से तैयार किया जा सकता है।',
  // Deletion request by e-mail (src/pages/settings/DeletionRequest.tsx, docs/android-tasks/ADMIN-TOOL.md item 3): the card builds two commands and sends nothing
  'settings.server.deletion.title': 'ई-मेल से हटाने का अनुरोध',
  'settings.server.deletion.intro':
    'उस व्यक्ति के लिए जो साइन इन नहीं कर सकता और ई-मेल से अपना खाता हटाने का अनुरोध करता है। ऐप खुद खाते खोज या हटा नहीं सकता: यहाँ पता लिखें, और यह कार्ड आपके कंप्यूटर के PowerShell के लिए दो कमांड बनाता है, जो सिर्फ़ आपके Fly लॉगिन से चलती हैं। यहाँ लिखी कोई भी चीज़ कहीं नहीं भेजी जाती।',
  'settings.server.deletion.check': 'जाँच लें कि अनुरोध खाते में दर्ज पते से ही आया है।',
  'settings.server.deletion.email': 'अनुरोध करने वाले का ई-मेल पता',
  'settings.server.deletion.waiting': 'पूरा ई-मेल पता लिखते ही कमांड यहाँ दिखेंगी।',
  'settings.server.deletion.encoded':
    'इस पते में ऐसे अक्षर हैं जिन्हें PowerShell बदल देता, इसलिए कमांड इसे एन्कोड करके (b64:...) ले जाती हैं; टूल इसे डिकोड कर लेता है।',
  'settings.server.deletion.find': 'चरण 1: खाता ढूँढें',
  'settings.server.deletion.findHint':
    'इसे PowerShell में पेस्ट करें और Enter दबाएँ। यह कुछ नहीं बदलती: बस खाते का यूज़रनेम, ई-मेल पता, रजिस्ट्रेशन की तारीख और डायरी का आकार दिखाती है।',
  'settings.server.deletion.copyFind': 'खोज कमांड कॉपी करें',
  'settings.server.deletion.username': 'खोज कमांड द्वारा दिखाया गया यूज़रनेम',
  'settings.server.deletion.usernameHint': 'इसे ठीक वैसे ही लिखें जैसा दिखाया गया है; तब हटाने की कमांड नीचे दिखेगी।',
  'settings.server.deletion.usernameInvalid': 'यह यूज़रनेम नहीं है: यूज़रनेम में 3 से 32 अक्षर, अंक, बिंदु, हाइफ़न या अंडरस्कोर होते हैं।',
  'settings.server.deletion.delete': 'चरण 2: खाता हटाएँ',
  'settings.server.deletion.deleteHint':
    'इसे पता जाँचने के बाद ही चलाएँ। यह खाते और उसकी डायरी को हमेशा के लिए हटा देती है; इसे पूर्ववत नहीं किया जा सकता। यह जो तारीख दिखाए, उसे अपने रिकॉर्ड में लिख लें।',
  'settings.server.deletion.copyDelete': 'हटाने की कमांड कॉपी करें',
  // Files on the Downloads page, the e-mail lines and Disk size in the Server card (ServerDownloads.tsx, ServerDisk.tsx)
  'settings.server.downloads.title': '"डाउनलोड" पेज की फ़ाइलें',
  'settings.server.downloads.intro':
    'वेबसाइट का "डाउनलोड" पेज हर सिस्टम के लिए जो इंस्टॉलेशन फ़ाइलें देता है, सबसे नए संस्करण से शुरू करके - वे जो सर्वर अपडेट के साथ आईं और वे जो आपने यहाँ अपलोड कीं।',
  'settings.server.downloads.platform': 'सिस्टम',
  'settings.server.downloads.platform.windows': 'Windows',
  'settings.server.downloads.platform.android': 'Android',
  'settings.server.downloads.platform.mac': 'Mac',
  'settings.server.downloads.version': 'संस्करण',
  'settings.server.downloads.size': 'आकार',
  'settings.server.downloads.date': 'तारीख',
  'settings.server.downloads.source': 'कहाँ से आई',
  'settings.server.downloads.source.image': 'सर्वर अपडेट के साथ आई',
  'settings.server.downloads.source.uploaded': 'अपलोड की गई',
  'settings.server.downloads.empty': 'इस सिस्टम के लिए अभी कोई फ़ाइल नहीं है।',
  'settings.server.downloads.remove': 'हटाएँ',
  'settings.server.downloads.removeName': '{platform} के लिए संस्करण {version} हटाएँ',
  'settings.server.downloads.removeTitle': '{platform} के लिए संस्करण {version} हटाएँ?',
  'settings.server.downloads.removeUploaded': 'फ़ाइल {file} सर्वर से हटा दी जाती है और "डाउनलोड" पेज पर अब नहीं दी जाती।',
  'settings.server.downloads.removeImage':
    'फ़ाइल {file} सर्वर अपडेट के साथ आई थी। "डाउनलोड" पेज पर इसे अब नहीं दिया जाता, आगे के सर्वर अपडेट के बाद भी नहीं।',
  'settings.server.downloads.removeAgain': 'आप इस संस्करण को बाद में "नया संस्करण प्रकाशित करें" से फिर से प्रकाशित कर सकते हैं।',
  'settings.server.downloads.removed': '{platform} के लिए संस्करण {version} "डाउनलोड" पेज से हटा दिया गया।',
  'settings.server.downloads.removeLast':
    'यह {platform} के लिए एकमात्र फ़ाइल है। इसे हटाने के बाद "डाउनलोड" पेज {platform} के लिए कोई इंस्टॉलेशन फ़ाइल नहीं देगा, जब तक आप नई फ़ाइल प्रकाशित नहीं करते। पहले हटाए गए संस्करण वापस नहीं आते।',
  'settings.server.downloads.removedLast': '"डाउनलोड" पेज अब {platform} के लिए कोई इंस्टॉलेशन फ़ाइल नहीं देता, जब तक आप नई फ़ाइल प्रकाशित नहीं करते।',
  'settings.server.downloads.emailNotConfigured':
    'फ़ाइल प्रकाशित करने या हटाने पर कोई ई-मेल नहीं भेजा जाता: ई-मेल भेजना सेट नहीं है ("पासवर्ड रीसेट के लिए ई-मेल" कार्ड)।',
  'settings.server.downloads.emailNoAddress':
    'फ़ाइल प्रकाशित करने या हटाने पर कोई ई-मेल नहीं भेजा जाता: आपके खाते में कोई ई-मेल पता नहीं है (सेटिंग्स > खाता)।',
  'settings.server.downloads.publishTitle': 'नया संस्करण प्रकाशित करें',
  'settings.server.downloads.publishIntro':
    '"डाउनलोड" पेज पर फ़ाइल देने से पहले सर्वर फ़ाइल को उसका सार्वजनिक नाम देता है और जाँचता है कि वह सचमुच चुने गए सिस्टम की इंस्टॉलेशन फ़ाइल है।',
  'settings.server.downloads.limits': 'हर फ़ाइल कम से कम {minMb} MB और ज़्यादा से ज़्यादा {maxMb} MB। पिछले 24 घंटों में अपलोड: {perDay} में से {usedToday}।',
  'settings.server.downloads.versionHint': 'तीन संख्याएँ, बीच में बिंदु के साथ। इसमें इस ऐप का संस्करण ({version}) भरा गया है।',
  'settings.server.downloads.file': 'इंस्टॉलेशन फ़ाइल',
  'settings.server.downloads.fileHint': '{extension} फ़ाइल।',
  'settings.server.downloads.fileMissing': 'इंस्टॉलेशन फ़ाइल चुनें।',
  'settings.server.downloads.fileWrongType': '{platform} के लिए {extension} फ़ाइल चुनें।',
  'settings.server.downloads.removeOlder': 'इस सिस्टम के पुराने संस्करण हटाएँ',
  'settings.server.downloads.removeOlderHint': 'नई फ़ाइल प्रकाशित होते ही "डाउनलोड" पेज इस सिस्टम के पुराने संस्करण नहीं देगा।',
  'settings.server.downloads.upload': 'अपलोड करें',
  'settings.server.downloads.progress': 'अपलोड की प्रगति',
  'settings.server.downloads.uploading': 'अपलोड हो रहा है… {percent}',
  'settings.server.downloads.checking': 'फ़ाइल की जाँच हो रही है…',
  'settings.server.downloads.cancel': 'अपलोड रद्द करें',
  'settings.server.downloads.cancelled': 'अपलोड रद्द कर दिया गया। कुछ भी प्रकाशित नहीं हुआ।',
  'settings.server.downloads.interrupted': 'अपलोड बीच में रुक गया। कनेक्शन जाँचें और फिर से कोशिश करें।',
  'settings.server.downloads.passwordAgain': 'फिर से कोशिश करने के लिए अपना पासवर्ड दोबारा दर्ज करें: हर अपलोड के लिए यह ज़रूरी है।',
  'settings.server.downloads.busy': 'इस समय एक दूसरी फ़ाइल अपलोड हो रही है।',
  'settings.server.downloads.published': '{platform} के लिए संस्करण {version} अब "डाउनलोड" पेज पर है।',
  'settings.server.downloads.removedOlder': 'साथ ही पेज से हटाए गए: {versions}।',
  'settings.server.email.sent': 'इसके बारे में आपके खाते के पते पर एक ई-मेल भेजा गया।',
  'settings.server.email.notConfigured': 'इसके बारे में कोई ई-मेल नहीं भेजा गया: ई-मेल भेजना सेट नहीं है ("पासवर्ड रीसेट के लिए ई-मेल" कार्ड)।',
  'settings.server.email.noAddress': 'इसके बारे में कोई ई-मेल नहीं भेजा गया: आपके खाते में कोई ई-मेल पता नहीं है (सेटिंग्स > खाता)।',
  'settings.server.email.failed': 'इसके बारे में ई-मेल भेजा नहीं जा सका।',
  'settings.server.diskSize.title': 'डिस्क का आकार',
  'settings.server.diskSize.intro':
    'सर्वर की डिस्क में हर डायरी और सर्वर आर्काइव रहते हैं। आप इसे यहाँ बड़ा कर सकते हैं: पहले डिस्क की बैकअप कॉपी (स्नैपशॉट) बनती है, फिर डिस्क बड़ी की जाती है। ई-मेल भेजना सेट हो, तो हर बदलाव के बारे में आपको ई-मेल मिलता है।',
  'settings.server.diskSize.sizeNow': 'अभी का आकार',
  'settings.server.diskSize.used': 'इस्तेमाल में',
  'settings.server.diskSize.usedValue': '{total} में से {used} ({percent})',
  'settings.server.diskSize.costNow': 'अभी का मासिक ख़र्च',
  'settings.server.diskSize.changesLeft': 'आज बाकी बदलाव',
  'settings.server.diskSize.changesLeftValue': '{max} में से {left}',
  'settings.server.diskSize.noChangesLeft': 'डिस्क को 24 घंटों में ज़्यादा से ज़्यादा {max, plural, one {# बार} other {# बार}} बदला जा सकता है, और अभी कोई बदलाव बाकी नहीं है।',
  'settings.server.diskSize.nextChangeAt': 'अगला बदलाव {time} से शुरू किया जा सकता है।',
  'settings.server.diskSize.atMax': 'डिस्क पहले से ही उस सबसे बड़े आकार की है जिसकी यह सर्वर अनुमति देता है ({max} GB)।',
  'settings.server.diskSize.formTitle': 'डिस्क बड़ी करें',
  'settings.server.diskSize.newSize': 'नया आकार (GB)',
  'settings.server.diskSize.newSizeHint': '{min} से {max} तक की पूर्ण संख्या।',
  'settings.server.diskSize.newSizeInvalid': '{min} से {max} तक GB की पूर्ण संख्या दर्ज करें।',
  'settings.server.diskSize.cost': '{size} GB का मासिक ख़र्च: लगभग {cost}।',
  'settings.server.diskSize.onlyGrow': 'डिस्क सिर्फ़ बड़ी हो सकती है; इसे फिर से छोटा नहीं किया जा सकता।',
  'settings.server.diskSize.enlarge': 'बड़ा करें',
  'settings.server.diskSize.changeTitle': '{fromGb} GB से {toGb} GB तक बड़ा करना',
  'settings.server.diskSize.changeStarted': '{time} को शुरू हुआ।',
  'settings.server.diskSize.step.snapshot': 'डिस्क की बैकअप कॉपी (स्नैपशॉट)',
  'settings.server.diskSize.step.extend': 'डिस्क बड़ी करना',
  'settings.server.diskSize.step.use': 'सर्वर नए आकार का इस्तेमाल करता है',
  'settings.server.diskSize.stepState.done': 'पूरा',
  'settings.server.diskSize.stepState.current': 'चल रहा है',
  'settings.server.diskSize.stepState.pending': 'अभी नहीं',
  'settings.server.diskSize.stepState.restart': 'रीस्टार्ट के बाद',
  'settings.server.diskSize.stepLine': '{step}: {state}',
  'settings.server.diskSize.state.snapshot':
    'डिस्क की बैकअप कॉपी (स्नैपशॉट) बन रही है। इसमें एक घंटे तक लग सकता है; अभी तक कुछ नहीं बदला गया है।',
  'settings.server.diskSize.state.extending': 'बैकअप कॉपी तैयार है। डिस्क बड़ी की जा रही है।',
  'settings.server.diskSize.state.waiting': 'डिस्क बड़ी कर दी गई। सर्वर के नया आकार देखने का इंतज़ार हो रहा है (ज़्यादा से ज़्यादा 2 मिनट)।',
  'settings.server.diskSize.state.needsRestart': 'डिस्क {toGb} GB तक बड़ी कर दी गई। सर्वर नए आकार का इस्तेमाल रीस्टार्ट के बाद ही करता है।',
  'settings.server.diskSize.state.restarting':
    'सर्वर रीस्टार्ट हो रहा है। ऐप का कनेक्शन कुछ पल के लिए टूट जाता है; यह कार्ड तब तक पूछता रहता है जब तक सर्वर फिर से जवाब नहीं देता।',
  'settings.server.diskSize.state.done': 'हो गया: डिस्क {fromGb} GB से {toGb} GB तक बड़ी कर दी गई, और सर्वर नए आकार का इस्तेमाल कर रहा है।',
  'settings.server.diskSize.state.failed': 'डिस्क को {fromGb} GB से {toGb} GB तक बड़ा करना सफल नहीं हुआ।',
  'settings.server.diskSize.restartHint':
    'सर्वर लगभग एक मिनट के लिए रुकता है: इस दौरान डायरी का इस्तेमाल करने वाले सभी लोगों का कनेक्शन टूट जाता है। अगर आपने "मुझे याद रखें" के बिना साइन इन किया था, तो बाद में आपको फिर से साइन इन करना होगा।',
  'settings.server.diskSize.restart': 'सर्वर अभी रीस्टार्ट करें',
  'settings.server.diskSize.notAnswering': 'सर्वर अभी जवाब नहीं दे रहा है। कार्ड पूछता रहता है।',
  'settings.server.diskSize.setupCommand': 'PowerShell के लिए सेट-अप कमांड',
  'settings.server.diskSize.setupHint':
    'इसे अपने कंप्यूटर पर PowerShell में एक बार चलाएँ। यह वह Fly.io कुंजी बनाती है जिसकी डिस्क बड़ी करने के लिए ज़रूरत है, उसे सीमित करती है, जाँचती है और सर्वर पर सहेजती है - तुरंत (सर्वर लगभग एक मिनट के लिए रीस्टार्ट होता है) या सर्वर के अगले अपडेट के साथ। यह कुंजी ऐप को पढ़ सकती है, इस डिस्क का बैकअप ले सकती है, उसे बड़ा कर सकती है और उसकी सेटिंग्स बदल सकती है, और सर्वर को शुरू, बंद या रीस्टार्ट कर सकती है; यह कुछ भी हटा नहीं सकती। जिसके हाथ यह लग जाए, वह डिस्क को इस कार्ड की सीमा से ज़्यादा बड़ा कर सकता है, जिससे मासिक बिल बढ़ता है।',
  'settings.server.diskSize.copySetup': 'सेट-अप कमांड कॉपी करें',
  'settings.server.diskSize.historyTitle': 'अब तक के बदलाव',
  'settings.server.diskSize.historyItem': '{fromGb} GB से {toGb} GB: {state} ({time})',
  'settings.server.diskSize.status.snapshot': 'बैकअप कॉपी बन रही है',
  'settings.server.diskSize.status.extending': 'बड़ी की जा रही है',
  'settings.server.diskSize.status.waiting': 'नए आकार का इंतज़ार',
  'settings.server.diskSize.status.needsRestart': 'रीस्टार्ट का इंतज़ार',
  'settings.server.diskSize.status.restarting': 'रीस्टार्ट हो रहा है',
  'settings.server.diskSize.status.done': 'पूरा',
  'settings.server.diskSize.status.failed': 'सफल नहीं हुआ',
  // Required update (src/pages/settings/ServerAppUpdate.tsx, app version 1.1.0): the owner sets per platform the oldest version that may still be used. {version} = a version a.b.c, {platform} = Android, iPhone, Windows or Mac (never translated)
  'settings.server.update.title': 'ज़रूरी अपडेट',
  'settings.server.update.intro': 'यहाँ आप तय करते हैं कि किस संस्करण से ऐप को अपडेट करना ज़रूरी है। जिसके पास पुराना संस्करण है, उसे एक ही स्क्रीन दिखती है जो अपडेट करने को कहती है, और अपडेट करने तक वह आगे नहीं बढ़ सकता।',
  'settings.server.update.warning': 'इसे तभी चालू करें जब स्टोर नया संस्करण पहले से सभी को दे रहा हो। अगर आप इसे पहले चालू करते हैं, तो पुराने संस्करण वाले लोग बाहर रह जाते हैं और उनके पास इंस्टॉल करने के लिए कुछ नहीं होता।',
  'settings.server.update.offline': 'कनेक्शन के बिना ऐप काम करता रहता है; अपडेट का अनुरोध तब दिखता है जब ऐप सर्वर तक पहुँचता है।',
  'settings.server.update.platform.android': 'Android',
  'settings.server.update.platform.ios': 'iPhone',
  'settings.server.update.platform.windows': 'Windows',
  'settings.server.update.platform.mac': 'Mac',
  'settings.server.update.versionLabel': 'सबसे पुराना संस्करण जिसका अब भी उपयोग किया जा सकता है',
  'settings.server.update.versionHint': 'उदाहरण के लिए 1.1.0। खाली: कोई अपडेट ज़रूरी नहीं।',
  'settings.server.update.newestHint': '"डाउनलोड" पेज पर सबसे नई फ़ाइल: {version}',
  'settings.server.update.stateOff': 'कोई अपडेट ज़रूरी नहीं',
  'settings.server.update.stateOn': '{version} से पुराने संस्करणों को अपडेट करना ज़रूरी है',
  'settings.server.update.save': 'सहेजें',
  'settings.server.update.saveFor': '{platform} के लिए नियम सहेजें',
  'settings.server.update.turnOff': 'बंद करें',
  'settings.server.update.turnOffFor': '{platform} के लिए नियम बंद करें',
  'settings.server.update.saved': 'सहेजा गया।',
  'settings.server.update.turnedOff': 'बंद किया गया।',
  'settings.server.update.invalidVersion': '1.1.0 जैसा संस्करण लिखें।',
  'settings.server.update.tooNew': 'यह संस्करण सर्वर के अपने संस्करण ({version}) से नया है। यह अभी किसी के पास नहीं है।',
  'settings.server.update.tooOld': 'यहाँ तय किया जा सकने वाला सबसे पुराना संस्करण {version} है।',
  'settings.server.update.emailNotConfigured': 'नियम बदलने पर कोई ई-मेल नहीं भेजा जाता: ई-मेल भेजना सेट नहीं है ("पासवर्ड रीसेट के लिए ई-मेल" कार्ड)।',
  'settings.server.update.emailNoAddress': 'नियम बदलने पर कोई ई-मेल नहीं भेजा जाता: आपके खाते में कोई ई-मेल पता नहीं है (सेटिंग्स > खाता)।',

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
  'settings.server.siteMoved': '"डाउनलोड" पेज की फ़ाइलें अब "वेबसाइट" कार्ड में हैं।',
  'settings.site.title': 'वेबसाइट',
  'settings.site.intro':
    'Your Personal Diary की वेबसाइट: इस पर लिखा ई-मेल पता, इसके "संपर्क करें" फ़ॉर्म के संदेश कहाँ पहुँचते हैं, और इसके "डाउनलोड" पेज की फ़ाइलें। यह कार्ड सिर्फ़ आपको, वेबसाइट के मालिक को, दिखता है।',
  'settings.site.refreshed': 'वेबसाइट की जानकारी अपडेट हो गई।',
  // The "Contact us" form: where its messages arrive now
  'settings.site.contact.title': '"संपर्क करें" फ़ॉर्म',
  'settings.site.contact.arrivesAt': 'इस फ़ॉर्म के संदेश इस पते पर पहुँचते हैं: {address}',
  'settings.site.contact.isPublished': 'यह वही पता है जो वेबसाइट पर लिखा है।',
  'settings.site.contact.isOwn': 'आपने यह पता {date} को चुना।',
  'settings.site.contact.none':
    'कोई पता सेट नहीं है, इसलिए फ़ॉर्म संदेश नहीं पहुँचा सकता: संदेश भेजने वाले हर व्यक्ति को एक पेज दिखता है जिसमें लिखा होता है कि संदेश नहीं भेजा गया।',
  'settings.site.contact.savedUnreadable':
    'आपका चुना हुआ पता सर्वर पर पढ़ा नहीं जा सका, इसलिए इस फ़ॉर्म के संदेश वेबसाइट पर लिखे पते पर जाते हैं। अपना पता फिर से इस्तेमाल करने के लिए, उसे यहाँ बदलें।',
  'settings.site.contact.onlyFormNow':
    'वहाँ सिर्फ़ इस फ़ॉर्म के संदेश जाते हैं। वेबसाइट, गोपनीयता नीति और उपयोग की शर्तें अब भी वेबसाइट पर लिखा पता दिखाती हैं: {published}',
  'settings.site.contact.keepReading':
    'जो लोग सीधे उस पते पर लिखते हैं - उदाहरण के लिए कोई खाता हटाने के लिए, या गोपनीयता से जुड़े किसी सवाल के साथ - उनके संदेश अब भी वहीं पहुँचते हैं, इसलिए वह मेलबॉक्स भी पढ़ते रहें।',
  'settings.site.contact.sendingOff':
    'फ़ॉर्म अभी संदेश नहीं भेज सकता: ई-मेल भेजना सेट नहीं है ("पासवर्ड रीसेट के लिए ई-मेल" कार्ड)। जब तक यह सेट नहीं होता, संदेश भेजने वाले हर व्यक्ति को एक पेज दिखता है जिसमें लिखा होता है कि संदेश नहीं भेजा गया, और पता बदला नहीं जा सकता।',
  'settings.site.contact.formOff':
    'इस सर्वर पर फ़ॉर्म बंद है: संदेश भेजने वाले हर व्यक्ति को एक पेज दिखता है जिसमें लिखा होता है कि संदेश नहीं भेजा गया, और कुछ भी नहीं भेजा जाता। इसे सर्वर पर ही फिर से चालू किया जाता है (DIARY_CONTACT_FORM; रनबुक देखें)।',
  'settings.site.contact.olderServer': 'इस फ़ॉर्म का पता बदलने के लिए सर्वर का नया संस्करण चाहिए।',
  'settings.site.contact.noAddress':
    'आपके खाते में कोई ई-मेल पता नहीं है (सेटिंग्स > खाता), इसलिए बदलाव के बारे में ई-मेल सिर्फ़ वेबसाइट के मूल पते पर जाता है।',
  // A new address: the form that sends a code to it
  'settings.site.contact.change': 'फ़ॉर्म का पता बदलें',
  'settings.site.contact.formTitle': 'फ़ॉर्म के लिए नया पता',
  'settings.site.contact.onlyFormNew':
    'नए पते पर सिर्फ़ इस फ़ॉर्म के संदेश जाएँगे। वेबसाइट, गोपनीयता नीति और उपयोग की शर्तें वेबसाइट पर लिखा पता ही दिखाती रहेंगी: {published}',
  'settings.site.contact.newAddress': 'नया पता',
  'settings.site.contact.newAddressHint':
    'सिर्फ़ Gmail पता (जिसके अंत में @gmail.com हो)। उस पर एक कोड भेजा जाता है, और संदेश वहाँ तभी पहुँचने लगते हैं जब आप वह कोड यहाँ लिख देते हैं।',
  'settings.site.contact.duty':
    'ऐसा Gmail मेलबॉक्स चुनें जिसे सिर्फ़ आप पढ़ते हों, और उसके ई-मेल किसी दूसरी ई-मेल सेवा पर फ़ॉरवर्ड न करें: गोपनीयता नीति लिखने वालों से यही वादा करती है। जो संदेश पहले ही आ चुके हैं, वे जहाँ हैं वहीं रहते हैं; उनका जवाब वहीं से दें।',
  'settings.site.contact.repeat': 'नया पता दोबारा',
  'settings.site.contact.mismatch': 'दोनों पते एक जैसे नहीं हैं।',
  'settings.site.contact.invalid': 'मान्य ई-मेल पता दर्ज करें, उदाहरण के लिए name@gmail.com।',
  'settings.site.contact.latinOnly':
    'ई-मेल पते में सिर्फ़ अंग्रेज़ी अक्षर, अंक और कुछ चिह्न होते हैं। जाँचें कि कीबोर्ड अंग्रेज़ी पर सेट है।',
  'settings.site.contact.notGmail':
    'यहाँ सिर्फ़ Gmail पता इस्तेमाल किया जा सकता है: गोपनीयता नीति में लिखा है कि वेबसाइट का मेलबॉक्स एक Gmail मेलबॉक्स है। किसी दूसरी ई-मेल सेवा के लिए पहले गोपनीयता नीति बदलनी होगी, वेबसाइट के नए संस्करण में।',
  'settings.site.contact.sameAsNow': 'इस फ़ॉर्म के संदेश पहले से इसी पते पर पहुँचते हैं।',
  'settings.site.contact.noticeHint':
    'हर बदलाव के बाद, उसके बारे में एक ई-मेल आपके खाते के पते पर और वेबसाइट के मूल पते पर जाता है।',
  'settings.site.contact.sendCode': 'नए पते पर कोड भेजें',
  'settings.site.contact.cancelled': 'कोई बदलाव नहीं किया गया।',
  'settings.site.contact.codeFailed': 'कोड भेजा नहीं जा सका, इसलिए कुछ नहीं बदला। {message}',
  // The change that waits for its code (on every device of the owner)
  'settings.site.contact.pendingTitle': 'नए पते की पुष्टि करें',
  'settings.site.contact.codeSent': 'नए पते पर एक कोड भेजा गया: {address}',
  'settings.site.contact.codeUntil': 'इसे {time} तक यहाँ लिखें। जब तक आप ऐसा नहीं करते, संदेश ऊपर वाले पते पर ही पहुँचते रहेंगे।',
  'settings.site.contact.noMail':
    'कुछ मिनट बाद भी ई-मेल नहीं आया? स्पैम फ़ोल्डर भी देखें। अगर पता गलत है, तो "बदलाव रद्द करें" चुनें और फिर से शुरू करें।',
  'settings.site.contact.pendingNotYou':
    'यह बदलाव आपने नहीं माँगा? "बदलाव रद्द करें" चुनें और अपना पासवर्ड बदलें (सेटिंग्स > खाता)।',
  'settings.site.contact.resend': 'कोड फिर से भेजें',
  'settings.site.contact.resent': 'वही कोड फिर से भेजा गया। यह {time} तक काम करेगा।',
  'settings.site.contact.cancelChange': 'बदलाव रद्द करें',
  'settings.site.contact.changeCancelled': 'बदलाव रद्द कर दिया गया। संदेश अब भी ऊपर वाले पते पर पहुँचते हैं।',
  // Results (each followed by the outcome of the e-mail about it: settings.server.email.*, or
  // settings.site.contact.noAddress when the account has no e-mail address and the copy went to the original address
  // of the website)
  'settings.site.contact.changed': 'हो गया: इस फ़ॉर्म के संदेश अब इस पते पर पहुँचते हैं: {address}',
  'settings.site.contact.checkIt': 'यह देखने के लिए कि यह काम करता है, वेबसाइट के "संपर्क करें" फ़ॉर्म से खुद को एक संदेश भेजें।',
  'settings.site.contact.publishedTyped':
    'यह वही पता है जो वेबसाइट पर लिखा है, इसलिए किसी कोड की ज़रूरत नहीं पड़ी: इस फ़ॉर्म के संदेश फिर से वहीं पहुँचते हैं।',
  // Set the form back to the address written on the website (a confirmation dialog with the account password). The
  // two names differ from the buttons of the address written on the website (settings.site.shown.change and .back):
  // both parts are in one card, and a list of buttons reads them side by side.
  'settings.site.contact.back': 'फ़ॉर्म को फिर से वेबसाइट के पते पर सेट करें',
  'settings.site.contact.backTitle': 'फ़ॉर्म को फिर से वेबसाइट के पते पर सेट करें?',
  'settings.site.contact.backMessage': 'इस फ़ॉर्म के संदेश फिर से वेबसाइट पर लिखे पते पर पहुँचेंगे: {published}',
  'settings.site.contact.backConfirm': 'लौटें',
  'settings.site.contact.backDone': 'हो गया: इस फ़ॉर्म के संदेश फिर से वेबसाइट पर लिखे पते पर पहुँचते हैं: {published}',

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
  'settings.owner.intro': 'डायरी सर्वर और उसकी वेबसाइट की सेटिंग्स। यह पेज सिर्फ़ आपको, मालिक को, दिखता है।',
  'settings.owner.loadFailed': 'डायरी सर्वर की जानकारी पढ़ी नहीं जा सकी।',
  'settings.owner.notOwnerNow':
    'डायरी सर्वर अभी इस खाते को अपना मालिक नहीं मानता, इसलिए यहाँ दिखाने के लिए कुछ नहीं है। मालिक सर्वर पर ही सेट किया जाता है (DIARY_OWNER_ID)।',
  'settings.ownerPointer.text':
    '"पासवर्ड रीसेट के लिए ई-मेल", "वेबसाइट", "डोमेन" और "सर्वर" कार्ड "मालिक की सेटिंग्स" पेज पर हैं, जो सिर्फ़ आपको दिखता है। मेनू में यह "सेटिंग्स" के ठीक बाद है।',
  'settings.ownerPointer.open': 'मालिक की सेटिंग्स खोलें',
  // The Website card: the address written on the website (src/pages/settings/SiteShown.tsx), the first part of the
  // card. "The address written on the website" is the phrase of the card's other part (settings.site.contact.*); "the
  // original address" is the one the release wrote into the pages. Keep {published}, {original} and {address} (e-mail
  // addresses, shown left to right) at the end, after a colon. {time} = a clock time on the device.
  // settings.site.contact.otherWaiting is shown in the part of the "Contact us" form. Reused in this part:
  // settings.site.contact.isOwn, .newAddress, .repeat, .mismatch, .invalid, .latinOnly, .duty, .sendCode,
  // .pendingTitle, .codeSent, .noMail, .resend, .resent, .cancelChange, .backConfirm, and settings.server.email.*.
  'settings.site.shown.title': 'वेबसाइट पर लिखा पता',
  'settings.site.shown.now': 'वेबसाइट यह पता दिखाती है: {published}',
  'settings.site.shown.isOriginal': 'यह वेबसाइट का मूल पता है।',
  'settings.site.shown.where':
    'यह वेबसाइट के पेजों पर, उस पेज पर जो बताता है कि संदेश नहीं भेजा गया, और गोपनीयता नीति, उपयोग की शर्तों, सहायता पेज और खाता हटाने वाले पेज पर, सभी 20 भाषाओं में लिखा है।',
  'settings.site.shown.storesKeep':
    'Google Play और Microsoft Store में ऐप के पेज तब तक मूल पता दिखाते रहेंगे, जब तक आप उसे वहाँ खुद नहीं बदलते: {original}',
  'settings.site.shown.keepReading':
    'मूल मेलबॉक्स भी पढ़ते रहें: जिन लोगों ने पहले उस पर लिखा है, वे फिर से लिख सकते हैं, और इन पतों के हर बदलाव के बारे में एक ई-मेल वहाँ जाता है।',
  'settings.site.shown.unreadable':
    'वेबसाइट के लिए आपका चुना हुआ पता सर्वर पर पढ़ा नहीं जा सका, इसलिए वेबसाइट अपना मूल पता दिखाती है। अपना पता फिर से दिखाने के लिए, उसे यहाँ बदलें।',
  'settings.site.shown.unavailable':
    'इस सर्वर पर वेबसाइट पर लिखा पता नहीं बदला जा सकता: इसके पेजों में मूल पता नहीं है (रनबुक देखें)।',
  'settings.site.shown.sendingOff':
    'नए पते के लिए ई-मेल से भेजा गया कोड चाहिए, और ई-मेल भेजना सेट नहीं है ("पासवर्ड रीसेट के लिए ई-मेल" कार्ड)। "मूल पते पर लौटें" अब भी काम करता है।',
  'settings.site.shown.otherWaiting':
    '"संपर्क करें" फ़ॉर्म के पते का एक बदलाव अपने कोड का इंतज़ार कर रहा है। वेबसाइट पर लिखा पता बदलने के लिए, पहले उस बदलाव की पुष्टि करें या उसे रद्द करें।',
  // Shown in the part of the "Contact us" form while a change of the address written on the website waits for its code
  'settings.site.contact.otherWaiting':
    'वेबसाइट पर लिखे पते का एक बदलाव अपने कोड का इंतज़ार कर रहा है। इस फ़ॉर्म का पता बदलने के लिए, पहले उस बदलाव की पुष्टि करें या उसे रद्द करें।',
  // Shown in either part of the card in place of its "Change" button while the change form of the other part is open
  // (the card opens one form at a time); the button comes back when that form closes
  'settings.site.otherFormOpen': 'इस कार्ड में एक दूसरा बदलाव खुला है। पहले उसे पूरा करें या रद्द करें।',
  'settings.site.shown.change': 'वेबसाइट पर लिखा पता बदलें',
  'settings.site.shown.formTitle': 'वेबसाइट के लिए नया पता',
  'settings.site.shown.hint':
    'सिर्फ़ Gmail पता, जिसमें "@" से पहले सिर्फ़ अंग्रेज़ी अक्षर, अंक और बिंदु हों। उस पर एक कोड भेजा जाता है, और वेबसाइट उसे तभी दिखाती है जब आप वह कोड यहाँ लिख देते हैं।',
  'settings.site.shown.formFollows': '"संपर्क करें" फ़ॉर्म के संदेश भी नए पते पर पहुँचेंगे।',
  'settings.site.shown.formStays': '"संपर्क करें" फ़ॉर्म के संदेश उसी पते पर पहुँचते रहेंगे जो आपने फ़ॉर्म के लिए चुना है: {address}',
  'settings.site.shown.notGmailName':
    '"@" से पहले, Gmail पते में सिर्फ़ अंग्रेज़ी अक्षर, अंक और बिंदु होते हैं, लगातार दो बिंदु नहीं होते, और शुरुआत या अंत में बिंदु नहीं होता।',
  'settings.site.shown.sameAsNow': 'वेबसाइट पहले से यही पता दिखाती है।',
  'settings.site.shown.codeUntil': 'इसे {time} तक यहाँ लिखें। जब तक आप ऐसा नहीं करते, वेबसाइट ऊपर वाला पता ही दिखाती रहेगी।',
  'settings.site.shown.changeCancelled': 'बदलाव रद्द कर दिया गया। वेबसाइट ऊपर वाला पता ही दिखाती रहती है।',
  // Results (each followed by the outcome of the e-mail about it, as in the part of the form)
  'settings.site.shown.changed': 'हो गया: वेबसाइट अब यह पता दिखाती है: {address}',
  'settings.site.shown.changedForm': '"संपर्क करें" फ़ॉर्म के संदेश भी वहीं पहुँचते हैं।',
  'settings.site.shown.changedFormStays': '"संपर्क करें" फ़ॉर्म के संदेश अब भी उसी पते पर पहुँचते हैं जो आपने फ़ॉर्म के लिए चुना है: {address}',
  'settings.site.shown.checkIt': 'इसे देखने के लिए, वेबसाइट का कोई पेज फिर से खोलें, जैसे गोपनीयता नीति: वहाँ नया पता लिखा है।',
  'settings.site.shown.originalTyped': 'यह वेबसाइट का मूल पता है, इसलिए किसी कोड की ज़रूरत नहीं पड़ी: वेबसाइट इसे फिर से दिखाती है।',
  // Back to the original address (a confirmation dialog with the account password; its button is settings.site.contact.backConfirm)
  'settings.site.shown.back': 'मूल पते पर लौटें',
  'settings.site.shown.backTitle': 'मूल पते पर लौटें?',
  'settings.site.shown.backMessage': 'वेबसाइट फिर से अपना मूल पता दिखाएगी: {original}',
  'settings.site.shown.backFormFollows': '"संपर्क करें" फ़ॉर्म के संदेश भी फिर से वहीं पहुँचेंगे।',
  'settings.site.shown.backDone': 'हो गया: वेबसाइट फिर से अपना मूल पता दिखाती है: {original}',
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
  'settings.domain.title': 'डोमेन',
  'settings.domain.intro':
    'वेबसाइट के लिए आपका अपना पता, जैसे yourpersonaldiary.app। ऐप और ई-मेल सर्वर के पते का ही इस्तेमाल करते रहेंगे: {host}',
  'settings.domain.olderServer': 'डोमेन जोड़ने के लिए सर्वर का नया संस्करण चाहिए।',
  'settings.domain.notOnFly': 'यह सर्वर Fly.io पर नहीं चलता, इसलिए ऐप से डोमेन नहीं जोड़ा जा सकता।',
  'settings.domain.key.missing': 'सर्वर के पास अभी कोई डोमेन कुंजी नहीं है। इसे नीचे दी गई कमांड से बनाएँ; इसके बाद यह कार्ड अगला चरण अपने आप दिखाएगा।',
  'settings.domain.key.invalid': 'सर्वर पर सहेजी गई डोमेन कुंजी मान्य Fly.io कुंजी नहीं है। इसे नीचे दी गई कमांड से फिर से बनाएँ।',
  'settings.domain.key.refused': 'Fly.io ने डोमेन कुंजी को अस्वीकार कर दिया: हो सकता है उसे रद्द कर दिया गया हो या उसकी अवधि ख़त्म हो गई हो। इसे नीचे दी गई कमांड से फिर से बनाएँ।',
  // The group label, the Copy button and the description of the set-up line (its own, not the disk part's)
  'settings.domain.key.setupCommand': 'डोमेन कुंजी के लिए सेट-अप कमांड',
  'settings.domain.key.copySetup': 'डोमेन कुंजी की कमांड कॉपी करें',
  'settings.domain.key.hint':
    'इसे अपने कंप्यूटर पर PowerShell में एक बार चलाएँ। इसके बाद सर्वर लगभग एक मिनट के लिए रीस्टार्ट होता है, और यह कार्ड अगला चरण अपने आप दिखाता है।',
  // A paragraph after the set-up line
  'settings.domain.key.risk':
    'यह कमांड एक Fly.io कुंजी बनाती है, उसे सीमित करती है, जाँचती है और सर्वर पर सहेजती है। यह कुंजी ऐप को पढ़ सकती है और उसके सुरक्षा प्रमाणपत्र जोड़, जाँच और हटा सकती है; Fly.io पर किए गए परीक्षणों के अनुसार, यह और कुछ नहीं बदल सकती। जिसके हाथ यह लग जाए, वह आपके डोमेन के प्रमाणपत्र हटा सकता है (तब डोमेन तब तक काम नहीं करता जब तक उसे फिर से नहीं जोड़ा जाता) या दूसरे नामों के लिए प्रमाणपत्र जोड़ सकता है: आपके Fly.io खाते में पहले दस मुफ़्त हैं; उसके बाद हर एक का ख़र्च 0.10 अमेरिकी डॉलर प्रति माह है, और वाइल्डकार्ड (wildcard) प्रमाणपत्र का 1 अमेरिकी डॉलर प्रति माह, और उनकी संख्या की कोई सीमा नहीं है।',
  // Announced (politely) when the key became ready while the card was open
  'settings.domain.key.readyNow': 'डोमेन कुंजी तैयार है।',
  // The form that connects a domain
  'settings.domain.connectTitle': 'एक डोमेन जोड़ें',
  'settings.domain.before':
    'पहले Cloudflare पर डोमेन ख़रीदें (Domain Registration), और वहाँ जाँचें कि स्वचालित नवीनीकरण चालू है। फिर उसका नाम यहाँ लिखें।',
  'settings.domain.name': 'डोमेन का नाम',
  'settings.domain.nameHint': 'https:// और www के बिना, जैसे yourpersonaldiary.app',
  'settings.domain.www': 'आगे www के साथ भी',
  'settings.domain.connect': 'डोमेन जोड़ें',
  'settings.domain.error.empty': 'डोमेन का नाम लिखें।',
  'settings.domain.error.latinOnly': 'डोमेन के नाम में सिर्फ़ अंग्रेज़ी अक्षर, अंक, बिंदु और हाइफ़न होते हैं। जाँचें कि कीबोर्ड अंग्रेज़ी पर सेट है।',
  'settings.domain.error.bad': 'यह मान्य डोमेन नाम नहीं है। इसे उस नाम से मिलाएँ जो आपने ख़रीदा है।',
  'settings.domain.error.oneWord': 'डोमेन के नाम में कम से कम दो हिस्से होते हैं जिनके बीच बिंदु होता है, जैसे yourpersonaldiary.app',
  'settings.domain.error.ip': 'डोमेन का नाम लिखें, कोई संख्या वाला पता नहीं।',
  'settings.domain.error.ours': 'यह नाम पहले से सर्वर का है या इसे ख़रीदा नहीं जा सकता। वह डोमेन लिखें जो आपने ख़रीदा है।',
  'settings.domain.error.wildcard': '* वाला नाम यहाँ नहीं जोड़ा जा सकता। डोमेन ही लिखें।',
  // Announced (politely) when the name typed was cleaned (a scheme, a path, a trailing dot or "www." removed)
  'settings.domain.note.cleaned': 'सिर्फ़ डोमेन का नाम इस्तेमाल होता है: {name}',
  // Step 1: the records. connectedNow is only announced (politely): after Connect, once the focus is on the step-1
  // heading, or when the records arrive later.
  'settings.domain.connectedNow': 'Fly.io अब आपके डोमेन को जानता है। आगे, नीचे दिए गए रिकॉर्ड Cloudflare पर जोड़ें।',
  'settings.domain.wwwFailed': 'Fly.io ने www वाला नाम अभी स्वीकार नहीं किया। फिर से कोशिश करने के लिए कुछ मिनट बाद "अभी जाँचें" चुनें।',
  'settings.domain.step1Title': 'चरण 1: ये रिकॉर्ड Cloudflare पर जोड़ें',
  'settings.domain.step1Intro':
    'Cloudflare में अपना डोमेन खोलें, फिर DNS, फिर Records। नीचे दिए गए हर रिकॉर्ड के लिए "Add record" चुनें, हर फ़ील्ड को यहाँ दिखाए अनुसार भरें - Proxy status में DNS only होना चाहिए - और Save चुनें। हर मान का अपना कॉपी बटन है।',
  // Shown in step 1 in place of the list while Fly.io has not given the records yet; after a Connect whose answer has
  // no records it is also announced (politely) in place of connectedNow
  'settings.domain.recordsPending': 'Fly.io ने अभी तक रिकॉर्ड नहीं दिए हैं। कार्ड अपने आप फिर से पूछता है और उन्हें यहाँ दिखाएगा।',
  // The heading of each record group, and the names of its rows (the values of Proxy status and TTL are "DNS only" and
  // "Auto", in English)
  'settings.domain.record.label': '{count} में से रिकॉर्ड {n}',
  'settings.domain.record.type': 'प्रकार (Type)',
  'settings.domain.record.name': 'नाम (Name)',
  'settings.domain.record.apex': '@ का मतलब है डोमेन ख़ुद: @ को जैसा है वैसा ही लिखें।',
  'settings.domain.record.ipv4': 'IPv4 पता (IPv4 address)',
  'settings.domain.record.ipv6': 'IPv6 पता (IPv6 address)',
  'settings.domain.record.target': 'लक्ष्य (Target)',
  'settings.domain.record.copyName': 'रिकॉर्ड {n} का नाम कॉपी करें',
  'settings.domain.record.copyValue': 'रिकॉर्ड {n} का मान कॉपी करें',
  'settings.domain.record.proxy': 'प्रॉक्सी स्थिति (Proxy status)',
  'settings.domain.record.ttl': 'TTL',
  'settings.domain.dnsOnly': 'हर रिकॉर्ड में जाँचें कि Proxy status में DNS only है, Proxied नहीं।',
  // A button after the list: the records as the lines of a zone file, for Cloudflare's Import
  'settings.domain.copyZone': 'रिकॉर्ड को ज़ोन फ़ाइल के रूप में कॉपी करें',
  // Step 2: the certificate and the state of each name
  'settings.domain.step2Title': 'चरण 2: सुरक्षा प्रमाणपत्र का इंतज़ार करें',
  'settings.domain.step2Intro':
    'रिकॉर्ड सहेजने के बाद, "अभी जाँचें" चुनें। प्रमाणपत्र मिलने में आम तौर पर कुछ मिनट लगते हैं; जब तक यह कार्ड खुला है, यह अपने आप उन पर नज़र रखता है और हर बदलाव बताता है।',
  // Announced only (a name, then its new state)
  'settings.domain.status.announce': '{name}: {state}',
  'settings.domain.state.waitingDns': 'रिकॉर्ड का इंतज़ार हो रहा है। उन्हें सहेजने के बाद, "अभी जाँचें" चुनें।',
  'settings.domain.state.proxied':
    'नाम अभी सर्वर की ओर इशारा नहीं करता। Cloudflare में इस नाम के हर रिकॉर्ड का Proxy status DNS only पर सेट करें, Proxied पर नहीं, और उसके मान को यहाँ दिखाए गए मान से मिलाएँ।',
  'settings.domain.state.wrongAddress': 'नाम किसी दूसरे पते की ओर इशारा करता है। इस नाम के हर रिकॉर्ड को यहाँ दिखाए गए मानों से मिलाएँ।',
  'settings.domain.state.missingAaaa': 'AAAA रिकॉर्ड नहीं है। Fly.io को यह देखने के लिए इसकी ज़रूरत है कि डोमेन आपका है।',
  'settings.domain.state.issuing': 'रिकॉर्ड सही हैं। Fly.io सुरक्षा प्रमाणपत्र ले रहा है, आम तौर पर कुछ ही मिनटों में।',
  'settings.domain.state.ready': 'तैयार: नाम HTTPS के साथ काम करता है।',
  'settings.domain.state.rateLimited': "Let's Encrypt ने, जो प्रमाणपत्र जारी करता है, {time} तक इंतज़ार करने को कहा है। आपको कुछ नहीं करना है: Fly.io अपने आप फिर से कोशिश करेगा।",
  'settings.domain.state.stalled':
    'इसमें सामान्य से ज़्यादा समय लग रहा है। Cloudflare पर रिकॉर्ड जाँचें, और यह भी कि उनका Proxy status DNS only है; अगर कल तक भी तैयार न हो, तो रनबुक देखें।',
  'settings.domain.state.caa': "Cloudflare पर एक CAA रिकॉर्ड Let's Encrypt की अनुमति नहीं देता। वह रिकॉर्ड हटाएँ, या उसमें letsencrypt.org जोड़ें।",
  // Fly.io's own English sentence follows (lang="en")
  'settings.domain.state.flyProblem': 'Fly.io इस नाम में एक समस्या बता रहा है। उसके अपने शब्द, अंग्रेज़ी में, नीचे दिए गए हैं।',
  'settings.domain.state.notApex':
    'यह नाम किसी बड़े डोमेन का हिस्सा है, इसलिए इसके रिकॉर्ड को @ के बजाय किसी दूसरे नाम की ज़रूरत होगी। यह कार्ड सिर्फ़ पूरे डोमेन जोड़ता है: इसे हटाएँ और वह डोमेन लिखें जो आपने ख़रीदा है।',
  'settings.domain.state.notAtFly': 'Fly.io इस नाम को नहीं जानता। इसे फिर से जोड़ने के लिए "अभी जाँचें" चुनें।',
  'settings.domain.checkedAt': 'आख़िरी बार {time} पर जाँचा गया।',
  'settings.domain.checkNow': 'अभी जाँचें',
  // Announced (politely)
  'settings.domain.checkWait': 'Fly.io से इस डोमेन के बारे में {time} पर फिर से पूछा जा सकता है।',
  'settings.domain.noChange': 'जाँचा गया: कुछ नहीं बदला।',
  // Ready ({time} of reached: a hint only, with its date when it is not today)
  'settings.domain.works': 'आपका डोमेन काम करता है: {address}',
  'settings.domain.copyAddress': 'पता कॉपी करें',
  'settings.domain.reached': 'आपके डोमेन से आई एक विज़िट {time} पर सर्वर तक पहुँची।',
  'settings.domain.rootNote': 'यह पता वेबसाइट खोलता है। ऐप और ई-मेल सर्वर के पते का ही इस्तेमाल करते रहेंगे।',
  // Removal (a confirmation dialog with the account password)
  'settings.domain.remove': 'डोमेन हटाएँ',
  'settings.domain.removeTitle': 'डोमेन हटाएँ?',
  'settings.domain.removeMessage': 'सर्वर इस डोमेन पर जवाब देना बंद कर देगा, और Fly.io पर इसके प्रमाणपत्र हटा दिए जाएँगे: {domain}',
  'settings.domain.removeNote':
    'Cloudflare पर डोमेन आपका ही रहता है। एक ही नाम को एक हफ़्ते में पाँच से ज़्यादा बार जोड़ने से उसके प्रमाणपत्र में कई दिनों की देर हो सकती है।',
  'settings.domain.removeConfirm': 'हटाएँ',
  'settings.domain.removed':
    'हो गया: डोमेन हटा दिया गया। अब Cloudflare पर इसके रिकॉर्ड हटाएँ (DNS > Records), ताकि बाद में यह नाम किसी ऐसे पते पर न ले जा सके जो अब सर्वर के पास नहीं है।',
  'settings.domain.removedFlyKept':
    'हो गया: सर्वर अब इस डोमेन पर जवाब नहीं देता। इसके प्रमाणपत्र हटाने के लिए Fly.io तक पहुँचा नहीं जा सका; उनका कोई ख़र्च नहीं है, और उन्हें बाद में Fly.io डैशबोर्ड में हटाया जा सकता है। अब Cloudflare पर डोमेन के रिकॉर्ड हटाएँ (DNS > Records), ताकि बाद में यह नाम किसी ऐसे पते पर न ले जा सके जो अब सर्वर के पास नहीं है।',
  // Trouble (notAnswering is announced politely while the server restarts: the card keeps its last view)
  'settings.domain.notAnswering': 'सर्वर अभी जवाब नहीं दे रहा है; कार्ड पूछता रहता है।',
  'settings.domain.flyUnavailable': 'Fly.io ने जवाब नहीं दिया, इसलिए नीचे दी गई स्थिति पुरानी हो सकती है। कार्ड पूछता रहता है।',
  'settings.domain.flyChanged':
    'Fly.io ने इस तरह जवाब दिया जिसे यह सर्वर नहीं जानता, इसलिए कार्ड अभी प्रमाणपत्र जोड़ या हटा नहीं सकता। जो डोमेन काम करता है, वह काम करता रहता है (रनबुक देखें)।',
};
export default messages;
