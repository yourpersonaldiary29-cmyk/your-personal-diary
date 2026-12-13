/** hu - settings messages. Keys are prefixed 'settings.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Language card (src/pages/settings/LanguageSection.tsx, src/context/LanguageContext.tsx)
  'settings.language.title': 'Nyelv',
  'settings.language.label': 'A felület nyelve',
  'settings.language.hint':
    'Az egész napló azonnal a választott nyelvre vált. Bejelentkezés előtt a választás ezen az eszközön marad meg, bejelentkezés után a fiókodba mentődik.',
  'settings.language.changed': 'Nyelv módosítva: {language}',
  'settings.language.saveFailed': 'A nyelv ezen az eszközön módosult, de a fiókba mentés nem sikerült.',

  // Page titles (src/pages/SettingsPage.tsx, BackupPage.tsx)
  'settings.title': 'Beállítások',
  'settings.backup.pageTitle': 'Biztonsági mentés, visszaállítás és exportálás',
  'settings.actionCancelled': 'A művelet megszakadt.',

  // Account card (src/pages/settings/AccountSection.tsx, ProfileEditor.tsx, ChangePasswordDialog.tsx)
  'settings.account.title': 'Fiók',
  'settings.account.anonymousText':
    'A fiók-, biztonsági, emlékeztető- és adatbeállítások bejelentkezés után érhetők el. A megjelenítési beállítások fiók nélkül is megmaradnak ezen az eszközön.',
  'settings.account.setEmail': 'Megadás',
  'settings.account.setEmailTitle': 'E-mail-cím megadása',
  'settings.account.emailSaved': 'Az e-mail-cím mentve.',
  'settings.account.editDetails': 'Adatok szerkesztése',
  'settings.account.editDetailsHint': 'A keresztneved a napló tetején lévő üdvözlésben is megjelenik.',
  'settings.account.emailPassword': 'A fiókod jelszava',
  'settings.account.emailPasswordHint': 'Az e-mail-cím módosításához szükséges, mert a jelszó-visszaállító e-mailek erre a címre mennek.',
  'settings.account.profileSaved': 'Az adataid mentve.',
  'settings.account.noChanges': 'Nem történt módosítás.',
  'settings.account.changePassword': 'Jelszó módosítása',
  'settings.account.logout': 'Kijelentkezés',
  'settings.account.logoutQuestion': 'Kijelentkezel a naplóból? A visszatéréshez meg kell adnod a felhasználónevedet és a jelszavadat.',
  'settings.account.oldPassword': 'Régi jelszó',
  'settings.account.newPassword': 'Új jelszó',
  'settings.account.confirmNewPassword': 'Új jelszó megerősítése',
  'settings.account.newPasswordHint': 'Legalább {min} karakter, betűkkel és számjegyekkel',
  'settings.account.passwordChanged': 'A jelszó sikeresen módosult',
  'settings.account.wrongOldPassword': 'A régi jelszó hibás. Kérlek, próbáld újra.',
  'settings.account.passwordChangeHint': 'A jelszó módosítása újratitkosítja a naplót, és minden más eszközön kijelentkeztet.',
  // Account ID row (hosted server only): the server owner copies it to turn the owner cards on.
  'settings.account.accountId': 'Fiókazonosító',
  'settings.account.copyAccountId': 'Fiókazonosító másolása',
  'settings.account.accountIdCopied': 'Fiókazonosító kimásolva',
  'settings.account.accountIdCopyFailed': 'A másolás nem sikerült. Jelöld ki a fiókazonosítót, és másold ki kézzel.',
  'settings.account.accountIdHint': 'Erre csak a szerver tulajdonosának van szüksége, hogy bekapcsolja a tulajdonosi kártyákat.',

  // Connected devices (src/pages/settings/SessionsList.tsx)
  'settings.devices.title': 'Csatlakoztatott eszközök',
  'settings.devices.hint':
    'Az összes eszköz, amely jelenleg be van jelentkezve ebbe a fiókba. Egy eszköz leválasztása azonnal véget vet a munkamenetének.',
  'settings.devices.current': 'Ez az eszköz',
  'settings.devices.remembered': 'Emlékezz rám',
  'settings.devices.unknown': 'Névtelen eszköz',
  'settings.devices.connectedAt': 'Bejelentkezés',
  'settings.devices.lastSeen': 'Utolsó tevékenység',
  'settings.devices.revoke': 'Leválasztás',
  'settings.devices.revokeName': '{device} leválasztása',
  'settings.devices.none': 'Nincsenek csatlakoztatott eszközök.',
  'settings.devices.revoked': 'Eszköz leválasztva: „{device}”.',

  // Display card (src/pages/settings/DisplaySection.tsx)
  'settings.display.title': 'Megjelenítés',
  'settings.display.theme': 'Téma',
  'settings.display.themeOption.system': 'A rendszer beállítása szerint',
  'settings.display.themeOption.light': 'Világos',
  'settings.display.themeOption.dark': 'Sötét',
  'settings.display.themeOption.highContrast': 'Nagy kontraszt',
  'settings.display.themeChanged': 'Téma módosítva: {label}',
  'settings.display.fontScale': 'Szövegméret',
  'settings.display.fontScaleOption.small': 'Kicsi ({percent}%)',
  'settings.display.fontScaleOption.normal': 'Normál ({percent}%)',
  'settings.display.fontScaleOption.large': 'Nagy ({percent}%)',
  'settings.display.fontScaleOption.veryLarge': 'Nagyon nagy ({percent}%)',
  'settings.display.fontScaleOption.huge': 'Óriási ({percent}%)',
  'settings.display.fontScaleOption.custom': 'Egyéni ({percent}%)',
  'settings.display.fontScaleChanged': 'Szövegméret módosítva: {label}',
  'settings.display.reduceMotion': 'Kevesebb animáció',
  'settings.display.reduceMotionHint': 'Kikapcsolja az animációkat és az áttűnéseket a felületen.',
  'settings.display.reduceMotionOn': 'Kevesebb animáció: bekapcsolva.',
  'settings.display.reduceMotionOff': 'Kevesebb animáció: kikapcsolva.',
  'settings.display.firstDayOfWeek': 'A hét első napja',
  'settings.display.sunday': 'Vasárnap',
  'settings.display.monday': 'Hétfő',
  'settings.display.firstDayChanged': 'A hét első napja mostantól: {label}.',
  'settings.display.anonymousHint': 'A beállítások ebben a böngészőben maradnak meg. Bejelentkezés után a fiókodba mentődnek.',

  // Security card (src/pages/settings/SecuritySection.tsx)
  'settings.security.title': 'Biztonság',
  'settings.security.autoLock': 'Automatikus zárolás tétlenség után',
  'settings.security.autoLockHint':
    'A megadott idő után a napló zárolási képernyőt jelenít meg, és kéri a jelszót. Közben bejelentkezve maradsz.',
  'settings.security.autoLockOff': 'Ki',
  'settings.security.autoLockChanged': 'Automatikus zárolás: {label}',
  'settings.security.lockNow': 'Zárolás most',
  'settings.security.lockNowHint': 'Bármikor zárolhatod a naplót a Ctrl+L billentyűkombinációval is.',

  // Reminders card (src/pages/settings/RemindersSection.tsx)
  'settings.reminders.title': 'Emlékeztetők',
  'settings.reminders.enabled': 'Emlékeztetők megjelenítése',
  'settings.reminders.hint':
    'Az emlékeztetők csak helyi értesítések – azon a számítógépen vagy abban a böngészőben, ahol a napló nyitva van. Semmi nem kerül ki innen.',
  'settings.reminders.hintPhone':
    'Ezen a telefonon az emlékeztető értesítésként érkezik, zárt alkalmazás mellett is. Az emlékeztetők magán a telefonon jönnek létre; semmi nem kerül ki innen.',
  'settings.reminders.explanation':
    'A szokások emlékeztetőjének időpontja a szokások oldalán állítható be, az események emlékeztetője pedig magában az eseményben, a naptárban. Amíg ez a beállítás ki van kapcsolva, nem jelenik meg emlékeztető.',
  'settings.reminders.on': 'Emlékeztetők bekapcsolva.',
  'settings.reminders.off': 'Emlékeztetők kikapcsolva.',
  'settings.reminders.habitsLink': 'Ugrás a szokások oldalára',

  // Privacy card (src/pages/settings/PrivacySection.tsx)
  // Link to the privacy policy page of the diary server (src/components/legal/PrivacyPolicyLink.tsx)
  'settings.privacy.policyLink': 'Adatvédelmi irányelvek',
  'settings.privacy.termsLink': 'Felhasználási feltételek',
  'settings.privacy.title': 'Adatvédelem',
  'settings.privacy.offlineLabel': 'Offline adatvédelmi mód',
  'settings.privacy.offlineHint':
    'Ha be van kapcsolva, maga az alkalmazás semmilyen hálózati kapcsolatot nem nyithat, csak a saját helyi szerverével. Csak akkor kapcsold ki, ha távoli hozzáférést használsz.',
  'settings.privacy.offlineOn': 'Offline adatvédelmi mód bekapcsolva.',
  'settings.privacy.offlineOff': 'Offline adatvédelmi mód kikapcsolva.',
  // Data card (src/pages/settings/DataSection.tsx)
  'settings.data.title': 'Adatok',
  'settings.data.reassurance': 'A naplód adatai a személyes fiókodban tárolódnak, végponttól végpontig titkosítva.',
  'settings.data.seedDemo': 'Mintaadatok betöltése',
  'settings.data.seedDemoTitle': 'Mintaadatok betöltése',
  'settings.data.seedDemoMessage':
    'A napló jelenleg üres. Körülbelül {days} napnyi kitalált bejegyzés és szokás jön létre, hogy kipróbálhasd a meglátásokat, a statisztikát és a keresést. Ezeket ugyanúgy szerkesztheted és törölheted, mint bármely más bejegyzést.',
  'settings.data.seedDemoConfirm': 'Betöltés',
  'settings.data.seedDemoDone':
    'Betöltve: {entries, plural, one {# bejegyzés} other {# bejegyzés}}, {habits, plural, one {# szokás} other {# szokás}} és {logs, plural, one {# szokásrögzítés} other {# szokásrögzítés}}.',

  // Delete account card - the last card of the page (src/pages/settings/DeleteAccountSection.tsx)
  'settings.deleteAccount.title': 'Fiók törlése',
  'settings.deleteAccount.warning':
    'A fiók törlése véglegesen eltávolítja a fiókot a naplójával, szokásaival, naptáreseményeivel és beállításaival együtt, és minden eszközön kijelentkezteti. Nem állítható vissza. A máshová mentett biztonsági mentéseidet ez nem érinti.',
  'settings.deleteAccount.button': 'Fiók törlése',
  'settings.deleteAccount.dialogTitle': 'Törlöd a(z) „{username}” fiókot?',
  'settings.deleteAccount.passwordHint': 'A megerősítéshez add meg a fiók jelszavát.',
  'settings.deleteAccount.understand': 'Tudomásul veszem, hogy ez nem vonható vissza',
  'settings.deleteAccount.confirm': 'Fiók végleges törlése',
  'settings.deleteAccount.done': 'Minden adat és a fiók törölve.',
  'settings.deleteAccount.wrongPassword': 'Hibás jelszó. Kérlek, próbáld újra.',
  'settings.deleteAccount.ownerRemote':
    'A fiókod a távoli hozzáférés tulajdonosa ezen a számítógépen. Törlésekor a távoli hozzáférés kikapcsol, a beállításai (DuckDNS-cím és -token, tanúsítvány) pedig törlődnek; a megmaradt fiókok közül a legrégebbi lesz a tulajdonos, és újra beállíthatja.',
  'settings.deleteAccount.ownerMail':
    'A fiókod a jelszó-visszaállító e-mail tulajdonosa ezen a számítógépen. Törlésekor az e-mailek küldése kikapcsol, a beállításai (küldő fiók és alkalmazásjelszó) pedig törlődnek; a megmaradt fiókok közül a legrégebbi lesz a tulajdonos, és újra beállíthatja.',
  'settings.deleteAccount.ownerBoth':
    'A fiókod a távoli hozzáférés és a jelszó-visszaállító e-mail tulajdonosa ezen a számítógépen. Törlésekor mindkettő kikapcsol, a beállításaik (DuckDNS-cím és -token, tanúsítvány, küldő fiók és alkalmazásjelszó) pedig törlődnek; a megmaradt fiókok közül a legrégebbi lesz a tulajdonosuk, és újra beállíthatja őket.',
  // The owner line on the Your Personal Diary server (hosted mode): its owner is DIARY_OWNER_ID only, and deleting
  // the owner erases the mail settings and the addresses chosen for the website (the address written on it and the
  // address of its "Contact us" form), and promotes nobody (server/src/hosted/owner.ts, server/src/hosted/site-contact.ts,
  // docs/API.md "בעלות"). It names the page exactly as its title: "Owner settings" (shell.route.ownerSettings). A
  // connected domain is not bound to the owner account, so it keeps working (docs/server-tasks/OWNER-PAGE.md, decision
  // I.17); if the Domain card waits for a later version, the sentence "A connected domain keeps working." is left out.
  'settings.deleteAccount.ownerHosted':
    'A fiókod a napló szerverének tulajdonosa. Törlésekor leáll a jelszó-visszaállító e-mailek küldése minden fiók számára, és a weboldal „Írj nekünk” űrlapjának üzenetei sem érkeznek meg többé; az e-mail beállításai (küldő fiók és alkalmazásjelszó) és a weboldalhoz választott címeid törlődnek, így a weboldal újra az eredeti címét mutatja. A csatlakoztatott domain tovább működik. Egyetlen másik fiók sem lesz tulajdonos, így senki sem tudja majd megnyitni a „Tulajdonosi beállítások” oldalt, és szerverarchívumot sem lehet készíteni. Ha újra regisztrálsz, az új fiókod új fiókazonosítót kap, és a szerveren újra erre kell állítani a DIARY_OWNER_ID értékét.',

  // Diagnostics card (src/pages/settings/DiagnosticsSection.tsx, desktop only)
  'settings.diagnostics.title': 'Diagnosztika',
  'settings.diagnostics.hint': 'Műszaki információk a háttérben futó helyi szerverről. Hasznos, ha valami nem működik.',
  'settings.diagnostics.uiVersion': 'A felület verziója',
  'settings.diagnostics.serverVersion': 'A szerver verziója',
  'settings.diagnostics.port': 'Port',
  'settings.diagnostics.lanStatus': 'Hálózati hozzáférés',
  'settings.diagnostics.lanOn': 'Be',
  'settings.diagnostics.lanOff': 'Ki',
  'settings.diagnostics.startedAt': 'Indítás ideje',
  'settings.diagnostics.showServerLog': 'Szervernapló megjelenítése',
  'settings.diagnostics.hideServerLog': 'Szervernapló elrejtése',
  'settings.diagnostics.serverLog': 'Szervernapló',
  'settings.diagnostics.serverLogEmpty': 'A szervernapló üres.',
  'settings.diagnostics.serverLogLoaded': 'Szervernapló betöltve: {count, plural, one {# sor} other {# sor}}.',
  'settings.diagnostics.serverLogFailed': 'A szervernaplót nem sikerült beolvasni.',
  'settings.diagnostics.restartServer': 'A szerver újraindítása',
  'settings.diagnostics.restartTitle': 'A szerver újraindítása',
  'settings.diagnostics.restartMessage':
    'A helyi szerver leáll, majd újraindul, a felület pedig újratöltődik, hogy újra csatlakozzon hozzá. Ha az „Emlékezz rám” nem volt bejelölve, lehet, hogy újra be kell jelentkezned.',
  'settings.diagnostics.restartConfirm': 'Újraindítás',
  'settings.diagnostics.restarting': 'A szerver újraindul. A felület hamarosan újratöltődik.',
  'settings.diagnostics.restartFailed': 'A szerver újraindítása nem sikerült.',

  // Data card: phone (LAN) access, desktop only (src/pages/settings/LanAccessSection.tsx)
  'settings.lan.title': 'Telefonos hozzáférés az otthoni hálózaton',
  'settings.lan.label': 'Telefonos hozzáférés az otthoni hálózaton',
  'settings.lan.hint':
    'A helyi szerver az otthoni Wi-Fi-hálózaton is elérhető lesz, így ugyanazt a naplót a telefonodon is megnyithatod. Az adatok soha nem hagyják el az otthonodat.',
  'settings.lan.onlyFromComputer': 'A telefonos hozzáférést csak azon a számítógépen lehet be- vagy kikapcsolni, amelyre a napló telepítve van.',
  'settings.lan.enabled': 'Telefonos hozzáférés bekapcsolva.',
  'settings.lan.disabled': 'Telefonos hozzáférés kikapcsolva.',
  'settings.lan.ownerOnly': 'A telefonos hozzáférést csak a számítógép tulajdonosának fiókja (az elsőként létrehozott fiók) kapcsolhatja be vagy ki.',
  'settings.lan.statusOn': 'A telefonos hozzáférés be van kapcsolva.',
  'settings.lan.statusOff': 'A telefonos hozzáférés ki van kapcsolva.',
  'settings.lan.confirmTitle': 'Telefonos hozzáférés bekapcsolása',
  'settings.lan.confirmMessage': 'Az otthoni hálózat telefonjai és számítógépei megnyithatják a napló bejelentkezési oldalát. A megerősítéshez add meg a fiókod jelszavát.',
  'settings.lan.urlsTitle': 'A telefonon megnyitható címek',
  'settings.lan.noUrls': 'Nem található hálózati cím. Ellenőrizd, hogy a számítógép csatlakozik-e a Wi-Fi-hez, majd próbáld újra.',
  'settings.lan.copy': 'Másolás',
  'settings.lan.copyName': '{url} másolása',
  'settings.lan.copied': 'Cím kimásolva: {url}',
  'settings.lan.copyFailed': 'A másolás nem sikerült. A címet kijelölheted és kézzel is kimásolhatod.',
  'settings.lan.instructionsTitle': 'Csatlakozás a telefonról',
  'settings.lan.instructions.sameNetwork': 'Győződj meg róla, hogy a telefon ugyanahhoz a Wi-Fi-hálózathoz csatlakozik, mint a számítógép.',
  'settings.lan.instructions.openUrl':
    'Nyisd meg a fenti címek egyikét a telefon böngészőjében, és jelentkezz be ugyanazzal a felhasználónévvel és jelszóval.',
  'settings.lan.instructions.firewall':
    'Az első alkalommal a Windows tűzfal engedélyt kérhet – csak magánhálózatokon engedélyezd a hozzáférést.',
  'settings.lan.instructions.sameServer':
    'A telefon pontosan azt látja, ami a számítógépen történik, mert mindkettő ugyanazzal a helyi szerverrel dolgozik.',

  // Backup page: backup card (src/pages/settings/BackupCreateSection.tsx)
  'settings.backup.title': 'Biztonsági mentés',
  'settings.backup.explanation':
    'A mentési fájl a teljes napló (bejegyzések, szokások, naptáresemények és beállítások) titkosított másolata .mpd formátumban. Tartsd biztonságos helyen – például külső meghajtón. Jelszó nélkül nem nyitható meg.',
  'settings.backup.ownPassword': 'Külön jelszó a mentéshez',
  'settings.backup.ownPasswordHint':
    'Alapértelmezés szerint a mentést a fiók jelszava titkosítja. Csak ehhez a fájlhoz választhatsz másik jelszót is.',
  'settings.backup.password': 'A mentés jelszava',
  'settings.backup.passwordConfirm': 'A mentés jelszavának megerősítése',
  'settings.backup.create': 'Mentési fájl létrehozása',
  'settings.backup.fileFilter': 'Titkosított mentési fájl',
  'settings.backup.created': 'A biztonsági mentés elkészült: {fileName} ({size}).',

  // Backup page: restore card (src/pages/settings/RestoreSection.tsx)
  'settings.restore.title': 'Visszaállítás biztonsági mentésből',
  'settings.restore.explanation': 'A visszaállítás a jelenlegi naplót a mentési fájl tartalmára cseréli. A fiók jelszava nem változik.',
  'settings.restore.pickFile': 'Mentési fájl kiválasztása',
  'settings.restore.fileField': 'Mentési fájl',
  'settings.restore.fileHint': 'Ezen az oldalon létrehozott .mpd fájl.',
  'settings.restore.chosenFile': 'Fájl',
  'settings.restore.fileSize': 'Méret',
  'settings.restore.fileStatus': 'Állapot',
  'settings.restore.inspecting': 'A fájl ellenőrzése…',
  'settings.restore.action': 'Visszaállítás a mentésből',
  'settings.restore.confirmTitle': 'Visszaállítod a mentést?',
  'settings.restore.warning':
    'A jelenlegi napló – az összes bejegyzés, szokás, naptáresemény és beállítás – a mentési fájl tartalmára cserélődik. Ez nem vonható vissza. Érdemes előbb biztonsági mentést készíteni a jelenlegi naplóról.',
  'settings.restore.confirm': 'Visszaállítás',
  'settings.restore.done':
    'A visszaállítás kész: {entries, plural, one {# bejegyzés} other {# bejegyzés}} és {habits, plural, one {# szokás} other {# szokás}}.',
  'settings.restore.needFile': 'Válassz ki egy mentési fájlt',
  'settings.restore.invalidFile': 'A kiválasztott fájl nem érvényes mentési fájl',

  // Backup page: export card (src/pages/settings/ExportSection.tsx)
  'settings.export.title': 'Exportálás',
  'settings.export.explanation':
    'Az exportálás olvasható (titkosítatlan) fájlt készít a bejegyzésekből, például olvasáshoz, nyomtatáshoz vagy más programban való felhasználáshoz. Ennek megfelelően tárold. A TXT, a JSON és a PDF formátumú fájl a naptáreseményeket is tartalmazza.',
  'settings.export.format': 'Formátum',
  'settings.export.formatOption.txt': 'TXT – szöveg',
  'settings.export.formatOption.csv': 'CSV – táblázat',
  'settings.export.formatOption.json': 'JSON – teljes adatok',
  'settings.export.formatOption.pdf': 'PDF – dokumentum',
  'settings.export.formatHint.txt': 'Egyszerű szövegfájl, amely bármely számítógépen és telefonon megnyílik',
  'settings.export.formatHint.csv': 'Excelben vagy más táblázatkezelőben való megnyitáshoz',
  'settings.export.formatHint.json': 'Minden mező, más programba való átvitelhez',
  'settings.export.formatHint.pdf': 'Formázott dokumentum olvasáshoz és nyomtatáshoz',
  'settings.export.filter.txt': 'Szövegfájl',
  'settings.export.filter.csv': 'CSV-fájl',
  'settings.export.filter.json': 'JSON-fájl',
  'settings.export.filter.pdf': 'PDF-dokumentum',
  'settings.export.from': 'Kezdő dátum',
  'settings.export.to': 'Záró dátum',
  'settings.export.rangeHint': 'A teljes napló exportálásához hagyd üresen.',
  'settings.export.rangeError': 'A záró dátum nem lehet korábbi a kezdő dátumnál',
  'settings.export.includeHabits': 'A szokások és rögzítéseik hozzáadása',
  'settings.export.includeHabitsCsv': 'A CSV-fájl csak a bejegyzéseket tartalmazza. A szokások a TXT, a JSON és a PDF formátumba kerülnek bele.',
  'settings.export.action': 'Exportálás',
  'settings.export.done': 'Az exportálás kész: {count, plural, one {# bejegyzés} other {# bejegyzés}}.',
  'settings.export.doneWithFile': 'Az exportálás kész: {count, plural, one {# bejegyzés} other {# bejegyzés}}. {fileName}',
  'settings.export.downloaded': 'Az exportálás kész. Letöltött fájl: {fileName}',

  // Remote access card (src/pages/settings/RemoteAccessSection.tsx; the Privacy card's confirmation in PrivacySection.tsx)
  'settings.remote.title': 'Távoli hozzáférés',
  'settings.remote.intro':
    'Nyisd meg a naplódat bárhonnan – a telefonodról vagy egy másik számítógépről – a saját DuckDNS-címeden. A napló ezen a számítógépen marad, és semmi nem kerül felhőbe: ez a számítógép titkosított HTTPS-kapcsolaton keresztül válaszol.',
  'settings.remote.switchLabel': 'Hozzáférés engedélyezése az internetről',
  'settings.remote.switchHint':
    "Alapértelmezés szerint ki van kapcsolva. Amíg be van kapcsolva, ez a számítógép kapcsolatba lép a DuckDNS-szel (hogy a címed ide mutasson) és a Let's Encrypttel (a biztonsági tanúsítvány miatt), ezért az offline adatvédelmi mód kikapcsol.",
  'settings.remote.enabled': 'A távoli hozzáférés bekapcsolva. A beállítás körülbelül két percig tarthat; az alábbi állapot magától frissül.',
  'settings.remote.disabled': 'A távoli hozzáférés kikapcsolva. A napló már nem nyitható meg az internetről.',
  'settings.remote.offlineTurnedOff':
    "Az offline adatvédelmi mód kikapcsolt, mert a távoli hozzáférés a DuckDNS-hez és a Let's Encrypthez kapcsolódik.",
  'settings.remote.detailsTitle': 'Kapcsolati adatok',
  'settings.remote.hostname': 'DuckDNS-cím',
  'settings.remote.hostnameHint': 'A duckdns.org oldalon létrehozott név, például yourpersonaldiary.duckdns.org.',
  'settings.remote.hostnameInvalid':
    'Adj meg egy DuckDNS-nevet, például yourpersonaldiary.duckdns.org (angol betűk, számjegyek és kötőjelek).',
  'settings.remote.token': 'DuckDNS-token',
  'settings.remote.tokenHint':
    'Bejelentkezés után a duckdns.org oldalon, a saját oldalad tetején látható. Titkosítva tárolódik ezen a számítógépen, és soha többé nem jelenik meg.',
  'settings.remote.tokenSaved': 'Van mentett token. Hagyd üresen a mezőt, ha megtartanád, vagy adj meg új tokent a cseréjéhez.',
  'settings.remote.tokenMissing': 'Add meg a DuckDNS-tokenedet.',
  'settings.remote.tokenInvalid': 'A DuckDNS-token így néz ki: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx (számjegyek és a–f betűk).',
  'settings.remote.showToken': 'Token megjelenítése',
  'settings.remote.publicPort': 'Port a routeren',
  'settings.remote.publicPortHint':
    'Az a port, amelyen keresztül az internet eléri ezt a számítógépet. A 443 a szabványos HTTPS-port; csak akkor változtasd meg, ha az internetszolgáltatód letiltja.',
  'settings.remote.portInvalid': 'Adj meg egy 1 és 65535 közötti egész számot.',
  'settings.remote.upnp': 'A routerport automatikus megnyitása (UPnP)',
  'settings.remote.upnpHint':
    'A legtöbb otthoni routerrel működik. Ha mégsem, az alábbi útmutató leírja, hogyan nyithatod meg a portot kézzel.',
  'settings.remote.save': 'Adatok mentése',
  'settings.remote.saved': 'A távoli hozzáférés adatai mentve.',
  'settings.remote.test': 'Kapcsolat tesztelése',
  'settings.remote.testTitle': 'A kapcsolatteszt eredménye',
  'settings.remote.testDone': 'A kapcsolatteszt befejeződött: sikeres ellenőrzések: {passed}/{total}.',
  'settings.remote.statusTitle': 'Állapot',
  'settings.remote.busy': 'A távoli hozzáférés beállítása folyamatban. Körülbelül két percig tarthat; a lista magától frissül.',
  'settings.remote.ready': 'A távoli hozzáférés kész. A naplód címe: {url}',
  'settings.remote.failed': 'A távoli hozzáférést nem sikerült beállítani: {message}',
  'settings.remote.lastError': 'Utolsó probléma: {message}',
  'settings.remote.nextRetry': 'Következő automatikus próbálkozás: {time}.',
  'settings.remote.stepAt': 'Frissítve: {time}',
  'settings.remote.state.idle': 'Nem indult el',
  'settings.remote.state.running': 'Folyamatban',
  'settings.remote.state.ok': 'Kész',
  'settings.remote.state.error': 'Sikertelen',
  'settings.remote.state.warning': 'Figyelmeztetés',
  'settings.remote.state.skipped': 'Kihagyva',
  'settings.remote.step.duckdns': 'DuckDNS-cím',
  'settings.remote.step.certificate': "Biztonsági tanúsítvány (Let's Encrypt)",
  'settings.remote.step.listener': 'Biztonságos kapcsolat (HTTPS)',
  'settings.remote.step.upnp': 'Routerport',
  'settings.remote.check.duckdns': 'DuckDNS-frissítés',
  'settings.remote.check.upnp': 'Router (UPnP)',
  'settings.remote.check.dns': 'Címfeloldás (DNS)',
  'settings.remote.check.https': 'HTTPS-kapcsolat',
  'settings.remote.publicIp': 'Nyilvános IP-cím',
  'settings.remote.unknown': 'Ismeretlen',
  'settings.remote.certificate': 'Tanúsítvány',
  'settings.remote.certificateValid':
    'Érvényes eddig: {date} ({days, plural, one {# nap van hátra} other {# nap van hátra}}), kiállító: {issuer}. Automatikusan megújul.',
  'settings.remote.certificateStaging': "Ez egy teszttanúsítvány (Let's Encrypt staging); a böngészők figyelmeztetni fognak miatta.",
  'settings.remote.noCertificate': 'Még nincs tanúsítvány.',
  'settings.remote.renew': 'Tanúsítvány megújítása',
  'settings.remote.renewStarted': 'A tanúsítvány megújítása elindult. Körülbelül két percig tarthat.',
  'settings.remote.urlTitle': 'A naplód címe',
  'settings.remote.urlHint':
    'Nyisd meg ezt a címet a telefonodon vagy bármely számítógépen, majd jelentkezz be a felhasználóneveddel és a jelszavaddal.',
  'settings.remote.noUrl': 'A cím itt jelenik meg, amint a biztonságos kapcsolat elkészült.',
  'settings.remote.qrLabel': 'QR-kód ehhez a címhez: {url}',
  'settings.remote.qrHint': 'Olvasd be a kódot a telefon kamerájával a cím megnyitásához.',
  'settings.remote.instructionsTitle': 'Hogyan működik, és mire van szükséged?',
  'settings.remote.instructions.account':
    'Hozz létre egy ingyenes fiókot a duckdns.org oldalon, adj hozzá egy nevet (például yourpersonaldiary), és másold ki az oldalon megjelenő tokent.',
  'settings.remote.instructions.enter':
    'Írd be fent a nevet és a tokent, jelöld be a „Hozzáférés engedélyezése az internetről” lehetőséget, add meg a fiókod jelszavát, és válaszd a Mentés gombot.',
  'settings.remote.instructions.firstCertificate':
    'Az első tanúsítvány kiállítása körülbelül két percig tarthat. Az állapotlista magától frissül.',
  'settings.remote.instructions.keepOn':
    'Hagyd bekapcsolva ezt a számítógépet, és tartsd nyitva a napló alkalmazást: a napló csak akkor érhető el, ha mindkettő fut.',
  'settings.remote.instructions.manualForward':
    'Ha a routerportot nem sikerül automatikusan megnyitni, nyisd meg a router beállításait, és irányítsd át a külső portot ({publicPort}, TCP) erre a számítógépre – cím: {ip}, port: {port}.',
  'settings.remote.instructions.manualForwardNoIp':
    'Ha a routerportot nem sikerül automatikusan megnyitni, nyisd meg a router beállításait, és irányítsd át a külső portot ({publicPort}, TCP) erre a számítógépre (az otthoni hálózaton használt címére) – port: {port}.',
  'settings.remote.instructions.signIn':
    'A telefonon nyisd meg a címet, és jelentkezz be a felhasználóneveddel és a jelszavaddal – ott lesz minden, amit írtál.',
  'settings.remote.instructions.firewall':
    'Ha a Windows tűzfal megkérdezi, engedélyezze-e a diary-server.exe programot (a Your Personal Diary része), engedélyezd (ehhez rendszergazdai jóváhagyás is kellhet). Ellenkező esetben az internetről érkező kapcsolatok le lesznek tiltva.',
  'settings.remote.instructions.atHome':
    'Otthon, ugyanazon a hálózaton az internetes cím nem mindig nyílik meg (sok router ezt nem támogatja). Ott inkább a „Telefonos hozzáférés az otthoni hálózaton” lehetőséget használd.',
  'settings.remote.privacyNote':
    "Adatvédelem: a bejegyzéseid ezen a számítógépen maradnak, és csak titkosítva jutnak el azokra az eszközökre, amelyekről bejelentkezel. A DuckDNS megismeri ennek a számítógépnek a nyilvános IP-címét, a Let's Encrypt pedig a címed nevét. Aki ismeri a címet, eljuthat a bejelentkezési oldalig, ezért használj erős jelszót; az ismételten hibás jelszavak 15 percre letiltják a más eszközökről történő bejelentkezést (erről a számítógépről mindig be lehet jelentkezni). Az interneten keresztül nem hozhatók létre új fiókok.",
  'settings.remote.offlineConflictTitle': 'Bekapcsolod az offline adatvédelmi módot?',
  'settings.remote.offlineConflictMessage':
    "Az offline adatvédelmi mód nem engedi a távoli hozzáféréshez szükséges kapcsolatokat (DuckDNS és Let's Encrypt). A bekapcsolása a távoli hozzáférést is kikapcsolja, és a napló többé nem nyitható meg az internetről.",
  'settings.remote.offlineConflictConfirm': 'Távoli hozzáférés kikapcsolása',
  'settings.remote.disabledByOffline': 'A távoli hozzáférés kikapcsolva.',
  'settings.remote.offlineConflictPassword': 'A távoli hozzáférés kikapcsolásához add meg a fiókod jelszavát.',
  // Ownership and the locked card (only the account that set remote access up can view or change it).
  'settings.remote.ownerNote':
    'Ezeket a beállításokat csak a te fiókod láthatja és módosíthatja. A számítógép többi fiókja nem látja ezt a kártyát.',
  'settings.remote.setupOwnerNote':
    'Az a fiók, amelyik elmenti ezeket a beállításokat, lesz az egyetlen fiók ezen a számítógépen, amely láthatja és módosíthatja őket.',
  'settings.remote.currentTitle': 'Jelenlegi beállítások',
  'settings.remote.summary.state': 'Távoli hozzáférés',
  'settings.remote.summary.on': 'Be',
  'settings.remote.summary.off': 'Ki',
  'settings.remote.summary.tokenSaved': 'Mentve (titkosítva, soha nem jelenik meg)',
  'settings.remote.summary.upnp': 'A routerport megnyitása',
  'settings.remote.summary.upnpAuto': 'Automatikus (UPnP)',
  'settings.remote.summary.upnpManual': 'Kézzel, a router beállításaiban',
  'settings.remote.lockedHint':
    'A beállítások zárolva vannak. A módosításhoz válaszd a „Beállítások módosítása” lehetőséget, és add meg a fiókod jelszavát.',
  'settings.remote.change': 'Beállítások módosítása',
  'settings.remote.unlockTitle': 'A távoli hozzáférés beállításainak módosítása',
  'settings.remote.unlockMessage':
    'A naplód védelme érdekében add meg a fiókod jelszavát, mielőtt módosítod, hol és hogyan érhető el az internetről.',
  'settings.remote.unlocked': 'A beállítások szerkeszthetők. Módosítsd az adatokat, majd válaszd a Mentés gombot.',
  'settings.remote.editCancelled': 'Nem történt módosítás. A beállítások ismét zárolva vannak.',
  'settings.remote.savedLocked': 'A távoli hozzáférés beállításai mentve és ismét zárolva.',
  'settings.remote.password': 'A fiókod jelszava',
  'settings.remote.passwordHint': 'A mentéshez szükséges. Ettől kezdve csak ez a fiók láthatja és módosíthatja a távoli hozzáférést.',
  'settings.remote.passwordMissing': 'Add meg a fiókod jelszavát.',
  'settings.remote.wrongPassword': 'Hibás jelszó.',
  // E-mail for password reset (src/pages/settings/MailSection.tsx; owner-only, locked after setup, like remote access).
  'settings.mail.title': 'A jelszó visszaállításához használt e-mail',
  'settings.mail.intro':
    'Ha valaki elfelejti a jelszavát, a napló e-mailben küld neki egy linket és egy kódot, amellyel újat választhat. Ehhez a naplónak szüksége van egy e-mail-fiókra, amelyről küldhet – például arra a Gmail-címre, amelyet a naplóhoz hoztál létre.',
  'settings.mail.ownerNote':
    'Ezeket a beállításokat csak a te fiókod láthatja és módosíthatja. A számítógép többi fiókja nem látja ezt a kártyát.',
  // The Mail card on a hosted server (MailSettingsView.hostedRule; docs/server-tasks/OWNER-PAGE.md B.13): one of these
  // two paragraphs, right after the owner note. Translator note: {address} is the website's original address (an
  // e-mail address, shown left to right): keep it at the end, after the colon.
  'settings.mail.hostedRule':
    'Minden itt végzett módosításról e-mail megy a fiókod címére és a weboldal eredeti címére. Ezen a szerveren e-mail csak a Gmailen keresztül küldhető, és csak a weboldal eredeti címéről: {address}',
  // The same, when the release has no original address (only the Gmail rule applies)
  'settings.mail.hostedRuleGmail':
    'Ezen a szerveren e-mail csak a Gmailen keresztül küldhető. Minden itt végzett módosításról e-mail megy a fiókod címére.',
  'settings.mail.setupOwnerNote':
    'Az a fiók, amelyik elmenti ezeket a beállításokat, lesz az egyetlen fiók ezen a számítógépen, amely láthatja és módosíthatja őket.',
  'settings.mail.switchLabel': 'Jelszó-visszaállító e-mailek küldése',
  'settings.mail.switchHint':
    'Amíg ez be van kapcsolva, a napló csak jelszó-visszaállító és teszt e-mailek küldéséhez kapcsolódik a levelezőszerverhez.',
  'settings.mail.detailsTitle': 'Küldő fiók',
  'settings.mail.address': 'Gmail-cím',
  'settings.mail.addressHint': 'Az e-maileket erről a címről küldjük, „Your Personal Diary” feladónévvel.',
  'settings.mail.addressInvalid': 'Adj meg egy érvényes e-mail-címet.',
  'settings.mail.appPassword': 'Alkalmazásjelszó',
  'settings.mail.appPasswordHint':
    'A 16 betűs alkalmazásjelszó, amelyet a Google a naplóhoz hozott létre – nem a szokásos Gmail-jelszavad. A szóközök nem számítanak.',
  'settings.mail.appPasswordSaved':
    'Van mentett alkalmazásjelszó (titkosítva, soha nem jelenik meg). Ha meg akarod tartani, hagyd üresen a mezőt.',
  'settings.mail.appPasswordMissing': 'Add meg az alkalmazásjelszót.',
  'settings.mail.appPasswordGmail':
    'A Gmail-alkalmazásjelszó 16 betűből áll. A szokásos Gmail-jelszavad itt nem működik.',
  'settings.mail.advanced': 'Speciális: levelezőszerver',
  'settings.mail.host': 'Kimenő levelek kiszolgálója (SMTP)',
  'settings.mail.hostHint': 'Gmail esetén: smtp.gmail.com',
  'settings.mail.hostInvalid': 'Add meg a levelezőszerver nevét, például: smtp.gmail.com.',
  'settings.mail.port': 'Port',
  'settings.mail.portHint': '465 SSL/TLS-sel, 587 STARTTLS-sel',
  'settings.mail.portInvalid': 'Adj meg egy portszámot 1 és 65535 között.',
  'settings.mail.security': 'Titkosítás',
  'settings.mail.security.tls': 'SSL/TLS (általában a 465-ös port)',
  'settings.mail.security.starttls': 'STARTTLS (általában az 587-es port)',
  'settings.mail.password': 'A fiókod jelszava',
  'settings.mail.passwordHint':
    'A naplófiókod jelszava. A mentéshez szükséges; ettől kezdve csak ez a fiók láthatja és módosíthatja ezeket a beállításokat.',
  'settings.mail.passwordMissing': 'Add meg a fiókod jelszavát.',
  'settings.mail.wrongPassword': 'Hibás jelszó.',
  'settings.mail.saved': 'Az e-mail-beállítások mentve.',
  'settings.mail.savedLocked': 'Az e-mail-beállítások mentve és zárolva.',
  'settings.mail.enabled':
    'A jelszó-visszaállító e-mailek küldése be van kapcsolva. Az ellenőrzéshez válaszd a „Teszt e-mail küldése” lehetőséget.',
  'settings.mail.disabled': 'A jelszó-visszaállító e-mailek küldése ki van kapcsolva.',
  'settings.mail.notReady':
    'Még nem lehet e-mailt küldeni: hiányosak az adatok. A kiegészítésükhöz válaszd a „Beállítások módosítása” lehetőséget.',
  'settings.mail.currentTitle': 'Jelenlegi beállítások',
  'settings.mail.summary.state': 'Jelszó-visszaállító e-mailek',
  'settings.mail.summary.on': 'Be',
  'settings.mail.summary.off': 'Ki',
  'settings.mail.summary.address': 'Feladó',
  'settings.mail.summary.appPassword': 'Alkalmazásjelszó',
  'settings.mail.summary.appPasswordSaved': 'Mentve (titkosítva, soha nem jelenik meg)',
  'settings.mail.summary.server': 'Levelezőszerver',
  'settings.mail.summary.serverValue': '{host}, port: {port}, {security}',
  'settings.mail.lockedHint':
    'A beállítások zárolva vannak. A módosításhoz válaszd a „Beállítások módosítása” lehetőséget, és add meg a fiókod jelszavát.',
  'settings.mail.change': 'Beállítások módosítása',
  'settings.mail.unlockTitle': 'Az e-mail-beállítások módosítása',
  'settings.mail.unlockMessage':
    'A naplód védelme érdekében add meg a fiókod jelszavát, mielőtt módosítod, melyik fiókról küld e-maileket a napló.',
  'settings.mail.unlocked': 'A beállítások szerkeszthetők. Módosítsd az adatokat, majd válaszd a Mentés gombot.',
  'settings.mail.editCancelled': 'Nem történt módosítás. A beállítások ismét zárolva vannak.',
  'settings.mail.test': 'Teszt e-mail küldése',
  'settings.mail.testHint': 'Rövid e-mailt küld a saját címedre: {email}.',
  'settings.mail.testNoEmail':
    'A fiókodnak még nincs e-mail-címe. A teszt e-mail fogadásához adj meg egyet itt: Beállítások > Fiók.',
  'settings.mail.testSent':
    'Teszt e-mail elküldve ide: {email}. Nézd meg a beérkezett leveleket (és a levélszemét mappát is).',
  'settings.mail.testFailed': 'Nem sikerült elküldeni a teszt e-mailt. {message}',
  'settings.mail.instructionsTitle': 'Így kaphatsz Gmail-alkalmazásjelszót',
  'settings.mail.instructions.signIn':
    'Jelentkezz be a myaccount.google.com oldalon abba a Gmail-fiókba, amelyről a napló küldeni fog.',
  'settings.mail.instructions.twoStep':
    'Nyisd meg a „Biztonság” részt, és kapcsold be a kétlépcsős azonosítást. A Google csak kétlépcsős azonosítással védett fiókoknak ad alkalmazásjelszót.',
  'settings.mail.instructions.create':
    'Nyisd meg a myaccount.google.com/apppasswords oldalt (vagy keress rá az „Alkalmazásjelszavak” kifejezésre a Google-fiókodban), írj be egy nevet, például „Your Personal Diary”, és válaszd a „Létrehozás” lehetőséget.',
  'settings.mail.instructions.copy':
    'A Google egyszer megjelenít egy 16 betűs jelszót. Írd be ide, az „Alkalmazásjelszó” mezőbe (a szóközök nem számítanak), add meg a fiókod jelszavát, és válaszd a „Mentés” lehetőséget.',
  'settings.mail.instructions.test':
    'Válaszd a „Teszt e-mail küldése” lehetőséget, és ellenőrizd, hogy megérkezik-e a postafiókodba.',
  'settings.mail.whyAppPassword':
    'Miért kell alkalmazásjelszó? A Google a levelezőprogramoktól nem fogadja el a szokásos Gmail-jelszót, ezért az itt nem működik. Az alkalmazásjelszó csak levelezésre használható, és a Google-fiókodban bármikor visszavonhatod.',
  'settings.mail.privacyNote':
    'Az alkalmazásjelszót titkosítva tároljuk ezen a számítógépen, és soha többé nem jelenik meg. Az e-mailek csak a visszaállító linket és kódot tartalmazzák – soha semmit a naplódból.',

  // Your Personal Diary server (src/pages/settings/PrivacySection.tsx; the published apps, the web UI it serves)
  'settings.hosted.reassurance': 'A naplód a Your Personal Diary szerveren tárolódik, a jelszavaddal titkosítva.',
  'settings.hosted.serverAddress': 'A napló szervere: {host}',
  'settings.hosted.offlineHint': 'Ha be van kapcsolva, maga az alkalmazás semmilyen hálózati kapcsolatot nem nyithat, csak a napló szerverével.',
  // Server card (src/pages/settings/ServerSection.tsx): hosted server, its owner only (docs/android-tasks/SERVER-CARD.md)
  'settings.server.title': 'Szerver',
  'settings.server.intro': 'A Your Personal Diary szerver állapota. Ezt a kártyát csak te látod, a szerver tulajdonosa.',
  'settings.server.refresh': 'Frissítés',
  'settings.server.refreshed': 'A szerver állapota frissült.',
  'settings.server.version': 'Verzió',
  'settings.server.uptime': 'Üzemidő',
  'settings.server.accounts': 'Fiókok',
  'settings.server.accountsValue': '{count} / legfeljebb {max}',
  'settings.server.registrations': 'Új fiókok az elmúlt 24 órában',
  'settings.server.disk': 'Lemez',
  'settings.server.diskValue': '{used} foglalt, {free} szabad ({percent})',
  'settings.server.diskLow':
    'A lemeznek már csak {percent} része szabad. Hamarosan növeld meg a lemezt (lent: „Lemezméret”): ha a lemez megtelik, a módosításokat nem lehet többé menteni.',
  // "Enough for" row (ServerStatus.capacity, 2026-11-13): {count} picks the plural form; {users}, {atQuota} and {max} arrive formatted with the grouping of the language
  'settings.server.capacity': 'Becsült kapacitás',
  'settings.server.capacityValue':
    'Körülbelül {count, plural, one {{users} felhasználó} other {{users} felhasználó}} (akik két-három évig minden nap írnak); legalább {atQuota} akkor is, ha minden napló eléri a kvótát ({quota})',
  'settings.server.capacityValueNoQuota':
    'Körülbelül {count, plural, one {{users} felhasználó} other {{users} felhasználó}} (akik két-három évig minden nap írnak)',
  'settings.server.capacityHint':
    'Így becsüljük: minden fiók naplója nagyjából {copies} példányban foglal helyet a lemezen (maga a napló és a biztonsági másolata, majd mindkettő még egyszer a két szerverarchívum mindegyikében), a lemez {percent} része szabadon marad, és minden naplót {size} méretűnek számolunk. Ma egy napló átlagosan {average}.',
  'settings.server.capacityHintNoDiaries':
    'Így becsüljük: minden fiók naplója nagyjából {copies} példányban foglal helyet a lemezen (maga a napló és a biztonsági másolata, majd mindkettő még egyszer a két szerverarchívum mindegyikében), a lemez {percent} része szabadon marad, és minden naplót {size} méretűnek számolunk. Még nincs egy napló sem.',
  'settings.server.capacityNote':
    'A fiókok felső határa ({max}) magasabb ennél a becslésnél. Mielőtt a fiókok száma megközelítené a becslést, növeld meg a lemezt (lent: „Lemezméret”), vagy csökkentsd a DIARY_MAX_ACCOUNTS értékét (lásd az üzemeltetési kézikönyvet).',
  'settings.server.storage': 'Mentés a lemezre',
  'settings.server.storageOk': 'Rendben',
  'settings.server.storageFailed': 'Nincs rendben - a mentés nem sikerül',
  'settings.server.storageAlert':
    'A szerver most nem tudja a lemezére menteni a módosításokat. Ellenőrizd a szabad helyet és a naplót (lásd az üzemeltetési kézikönyvet).',
  'settings.server.lastSave': 'Utolsó sikeres mentés',
  'settings.server.noSaveYet': 'Nincs a szerver indítása óta',
  'settings.server.memory': 'Használt memória',
  'settings.server.gigabytes': '{value} GB',
  'settings.server.lastArchive': 'Utolsó szerverarchívum',
  'settings.server.noArchive': 'Még nincs',
  'settings.server.archiveDueNone': 'Még nincs szerverarchívum. Készíts egyet lent, és töltsd le a számítógépedre.',
  'settings.server.archiveDueOld':
    'Az utolsó szerverarchívum több mint {days} napos. Készíts lent egy újat, és töltsd le a számítógépedre.',
  'settings.server.archive.title': 'Szerverarchívum',
  'settings.server.archive.intro':
    'A szerver összes adatának titkosított másolata, hogy egy katasztrófa után vissza lehessen állítani. A szerver lemezére íródik, amely a 2 legújabbat őrzi meg; utána a saját PowerShell-ablakodban egy paranccsal töltöd le a számítógépedre. A weboldalon vagy az alkalmazáson keresztül soha nem tölthető le.',
  'settings.server.archive.listTitle': 'Archívumok a szerveren',
  'settings.server.archive.created': 'Elkészült',
  'settings.server.archive.size': 'Méret',
  'settings.server.archive.download': 'Letöltési parancs',
  'settings.server.archive.check': 'Ellenőrző parancs',
  'settings.server.archive.copyDownload': 'A letöltési parancs másolása',
  'settings.server.archive.copyCheck': 'Az ellenőrző parancs másolása',
  'settings.server.archive.copied': 'A parancs a vágólapra került.',
  'settings.server.archive.copyFailed': 'A másolás nem sikerült. Jelöld ki a parancsot, és másold ki kézzel.',
  'settings.server.archive.stepsTitle': 'Az archívum letöltése',
  'settings.server.archive.step.open': 'A számítógépeden nyisd meg a PowerShellt abban a mappában, ahol a fájlt tartani szeretnéd.',
  'settings.server.archive.step.download': 'Illeszd be a letöltési parancsot, és nyomd meg az Entert.',
  'settings.server.archive.step.check':
    'Illeszd be az ellenőrző parancsot, és nyomd meg az Entert. True-t kell kiírnia; ha nem, töltsd le újra a fájlt.',
  'settings.server.archive.step.keep':
    'A fájlt offline tárold (például külső meghajtón), a jelmondatot pedig egy másik biztonságos helyen.',
  'settings.server.archive.prepare': 'Szerverarchívum készítése',
  'settings.server.archive.formTitle': 'Új archívum készítése',
  'settings.server.archive.password': 'A fiókod jelszava',
  'settings.server.archive.passphrase': 'Az archívum jelmondata',
  'settings.server.archive.passphraseHint': 'Legalább {min} karakter. Nem a fiókod jelszava - válassz egy külön jelmondatot, és írd fel.',
  'settings.server.archive.passphraseRepeat': 'Az archívum jelmondata újra',
  'settings.server.archive.passphraseWarning': 'A jelmondat az archívum visszaállításához kell, és nem lehet visszaszerezni.',
  'settings.server.archive.passwordMissing': 'Add meg a fiókod jelszavát.',
  'settings.server.archive.passphraseShort': 'Az archívum jelmondatának legalább {min} karakterből kell állnia.',
  'settings.server.archive.passphraseLong': 'Az archívum jelmondata legfeljebb {max} karakterből állhat.',
  'settings.server.archive.passphraseMismatch': 'A két jelmondat nem egyezik.',
  'settings.server.archive.submit': 'Archívum készítése',
  'settings.server.archive.preparing': 'Az archívum készül. Ez egy percig is eltarthat - hagyd nyitva ezt az oldalt.',
  'settings.server.archive.ready': 'Az archívum elkészült: {name} ({size}). Töltsd le most az alábbi paranccsal.',
  'settings.server.archive.busy': 'Éppen készül egy archívum.',
  'settings.server.archive.nextAt': 'A következő archívum ettől az időponttól készíthető: {time}.',
  // Deletion request by e-mail (src/pages/settings/DeletionRequest.tsx, docs/android-tasks/ADMIN-TOOL.md item 3): the card builds two commands and sends nothing
  'settings.server.deletion.title': 'Törlési kérés e-mailben',
  'settings.server.deletion.intro':
    'Annak, aki nem tud bejelentkezni, és e-mailben kéri a fiókja törlését. Maga az alkalmazás nem tud fiókokat keresni vagy törölni: írd be ide a címet, és a kártya két parancsot készít a számítógéped PowerShelljéhez, amelyek csak a Fly-bejelentkezéseddel működnek. Semmi, amit ide írsz, nem kerül el sehová.',
  'settings.server.deletion.check': 'Ellenőrizd, hogy a kérés a fiókban regisztrált címről érkezett-e.',
  'settings.server.deletion.email': 'A kérelmező e-mail-címe',
  'settings.server.deletion.waiting': 'A parancsok itt jelennek meg, amint beírsz egy teljes e-mail-címet.',
  'settings.server.deletion.encoded':
    'Ebben a címben olyan karakterek vannak, amelyeket a PowerShell megváltoztatna, ezért a parancsok kódolva tartalmazzák (b64:...); az eszköz visszafejti.',
  'settings.server.deletion.find': '1. lépés: a fiók megkeresése',
  'settings.server.deletion.findHint':
    'Illeszd be a PowerShellbe, és nyomd meg az Entert. Semmit sem változtat: megmutatja a fiók felhasználónevét, e-mail-címét, a regisztráció dátumát és a napló méretét.',
  'settings.server.deletion.copyFind': 'A keresési parancs másolása',
  'settings.server.deletion.username': 'A keresési parancs által mutatott felhasználónév',
  'settings.server.deletion.usernameHint': 'Írd be pontosan úgy, ahogy megjelent; alatta ekkor megjelenik a törlési parancs.',
  'settings.server.deletion.usernameInvalid':
    'Ez nem felhasználónév: a felhasználónév 3–32 betűből, számjegyből, pontból, kötőjelből vagy aláhúzásjelből áll.',
  'settings.server.deletion.delete': '2. lépés: a fiók törlése',
  'settings.server.deletion.deleteHint':
    'Csak akkor futtasd, ha ellenőrizted a címet. Véglegesen törli a fiókot és a naplóját; ez nem vonható vissza. Jegyezd fel a nyilvántartásodba a dátumot, amelyet kiír.',
  'settings.server.deletion.copyDelete': 'A törlési parancs másolása',
  // Files on the Downloads page, the e-mail lines and Disk size in the Server card (ServerDownloads.tsx, ServerDisk.tsx)
  'settings.server.downloads.title': 'Fájlok a Letöltések oldalon',
  'settings.server.downloads.intro':
    'A telepítőfájlok, amelyeket a weboldal Letöltések oldala rendszerenként kínál, a legújabb verzióval kezdve - azok, amelyek egy szerverfrissítéssel érkeztek, és azok, amelyeket itt töltöttél fel.',
  'settings.server.downloads.platform': 'Rendszer',
  'settings.server.downloads.platform.windows': 'Windows',
  'settings.server.downloads.platform.android': 'Android',
  'settings.server.downloads.platform.mac': 'Mac',
  'settings.server.downloads.version': 'Verzió',
  'settings.server.downloads.size': 'Méret',
  'settings.server.downloads.date': 'Dátum',
  'settings.server.downloads.source': 'Eredet',
  'settings.server.downloads.source.image': 'Szerverfrissítéssel érkezett',
  'settings.server.downloads.source.uploaded': 'Feltöltve',
  'settings.server.downloads.empty': 'Ehhez a rendszerhez még nincs fájl.',
  'settings.server.downloads.remove': 'Eltávolítás',
  'settings.server.downloads.removeName': 'A(z) {version} verzió ({platform}) eltávolítása',
  'settings.server.downloads.removeTitle': 'Eltávolítod a(z) {version} verziót ({platform})?',
  'settings.server.downloads.removeUploaded': 'A(z) {file} fájl törlődik a szerverről, és a Letöltések oldal többé nem kínálja.',
  'settings.server.downloads.removeImage':
    'A(z) {file} fájl egy szerverfrissítéssel érkezett. A Letöltések oldal többé nem kínálja, a későbbi szerverfrissítések után sem.',
  'settings.server.downloads.removeAgain': 'Ezt a verziót később újra közzéteheted az „Új verzió közzététele” résszel.',
  'settings.server.downloads.removed': 'A(z) {version} verzió ({platform}) lekerült a Letöltések oldalról.',
  'settings.server.downloads.removeLast':
    'Ez az egyetlen {platform}-fájl. Az eltávolítása után a Letöltések oldal nem kínál {platform}-telepítőfájlt, amíg nem teszel közzé újat. A korábban eltávolított verziók nem kerülnek vissza.',
  'settings.server.downloads.removedLast': 'A Letöltések oldal most nem kínál {platform}-telepítőfájlt, amíg nem teszel közzé újat.',
  'settings.server.downloads.emailNotConfigured':
    'Fájl közzétételekor vagy eltávolításakor nem megy e-mail: az e-mail-küldés nincs beállítva („A jelszó visszaállításához használt e-mail” kártya).',
  'settings.server.downloads.emailNoAddress':
    'Fájl közzétételekor vagy eltávolításakor nem megy e-mail: a fiókodhoz nincs e-mail-cím (Beállítások > Fiók).',
  'settings.server.downloads.publishTitle': 'Új verzió közzététele',
  'settings.server.downloads.publishIntro':
    'A szerver megadja a fájl nyilvános nevét, és ellenőrzi, hogy valóban a választott rendszer telepítőfájlja-e, mielőtt a Letöltések oldal felkínálja.',
  'settings.server.downloads.limits': 'Fájlonként legalább {minMb} MB és legfeljebb {maxMb} MB. Feltöltések az elmúlt 24 órában: {usedToday} / {perDay}.',
  'settings.server.downloads.versionHint': 'Három szám, közöttük pontokkal. Előre kitöltve ennek az alkalmazásnak a verziójával ({version}).',
  'settings.server.downloads.file': 'Telepítőfájl',
  'settings.server.downloads.fileHint': '{extension} kiterjesztésű fájl.',
  'settings.server.downloads.fileMissing': 'Válaszd ki a telepítőfájlt.',
  'settings.server.downloads.fileWrongType': 'Válassz egy {extension} kiterjesztésű fájlt ehhez: {platform}.',
  'settings.server.downloads.removeOlder': 'A rendszer régebbi verzióinak eltávolítása',
  'settings.server.downloads.removeOlderHint': 'Amint az új fájl megjelenik, a Letöltések oldal már nem kínálja ennek a rendszernek a régebbi verzióit.',
  'settings.server.downloads.upload': 'Feltöltés',
  'settings.server.downloads.progress': 'A feltöltés állapota',
  'settings.server.downloads.uploading': 'Feltöltés… {percent}',
  'settings.server.downloads.checking': 'A fájl ellenőrzése…',
  'settings.server.downloads.cancel': 'A feltöltés megszakítása',
  'settings.server.downloads.cancelled': 'A feltöltést megszakítottad. Semmi sem lett közzétéve.',
  'settings.server.downloads.interrupted': 'A feltöltés megszakadt. Ellenőrizd a kapcsolatot, és próbáld újra.',
  'settings.server.downloads.passwordAgain': 'Az újrapróbálkozáshoz add meg ismét a jelszavadat: minden feltöltéshez szükség van rá.',
  'settings.server.downloads.busy': 'Éppen egy másik fájl feltöltése folyik.',
  'settings.server.downloads.published': 'A(z) {version} verzió ({platform}) mostantól a Letöltések oldalon van.',
  'settings.server.downloads.removedOlder': 'Ezzel egy időben lekerült az oldalról: {versions}.',
  'settings.server.email.sent': 'Erről e-mailt küldtünk a fiókod címére.',
  'settings.server.email.notConfigured': 'Erről nem ment e-mail: az e-mail-küldés nincs beállítva („A jelszó visszaállításához használt e-mail” kártya).',
  'settings.server.email.noAddress': 'Erről nem ment e-mail: a fiókodhoz nincs e-mail-cím (Beállítások > Fiók).',
  'settings.server.email.failed': 'Az erről szóló e-mailt nem sikerült elküldeni.',
  'settings.server.diskSize.title': 'Lemezméret',
  'settings.server.diskSize.intro':
    'A szerver lemeze tárolja az összes naplót és a szerverarchívumokat. Itt megnövelheted: először biztonsági másolat (snapshot) készül a lemezről, aztán megnő a lemez. Ha az e-mail-küldés be van állítva, minden változásról e-mailt kapsz.',
  'settings.server.diskSize.sizeNow': 'Jelenlegi méret',
  'settings.server.diskSize.used': 'Foglalt',
  'settings.server.diskSize.usedValue': '{used} / {total} ({percent})',
  'settings.server.diskSize.costNow': 'Jelenlegi havi költség',
  'settings.server.diskSize.changesLeft': 'Mára hátralévő módosítások',
  'settings.server.diskSize.changesLeftValue': '{left} / {max}',
  'settings.server.diskSize.noChangesLeft': 'A lemez 24 órán belül legfeljebb {max, plural, one {# alkalommal} other {# alkalommal}} módosítható, és most már nem maradt több módosítás.',
  'settings.server.diskSize.nextChangeAt': 'A következő módosítás ettől az időponttól indítható: {time}.',
  'settings.server.diskSize.atMax': 'A lemez már akkora, amekkorát ez a szerver legfeljebb megenged ({max} GB).',
  'settings.server.diskSize.formTitle': 'A lemez megnövelése',
  'settings.server.diskSize.newSize': 'Új méret (GB)',
  'settings.server.diskSize.newSizeHint': 'Egész szám {min} és {max} között.',
  'settings.server.diskSize.newSizeInvalid': 'Adj meg egy egész számot GB-ban {min} és {max} között.',
  'settings.server.diskSize.cost': '{size} GB havi költsége: körülbelül {cost}.',
  'settings.server.diskSize.onlyGrow': 'A lemez csak nőhet; később nem lehet újra kisebbre venni.',
  'settings.server.diskSize.enlarge': 'Megnövelés',
  'settings.server.diskSize.changeTitle': 'Megnövelés {fromGb} GB-ról {toGb} GB-ra',
  'settings.server.diskSize.changeStarted': 'Indítva: {time}.',
  'settings.server.diskSize.step.snapshot': 'Biztonsági másolat (snapshot) a lemezről',
  'settings.server.diskSize.step.extend': 'A lemez megnövelése',
  'settings.server.diskSize.step.use': 'A szerver az új méretet használja',
  'settings.server.diskSize.stepState.done': 'kész',
  'settings.server.diskSize.stepState.current': 'folyamatban',
  'settings.server.diskSize.stepState.pending': 'még nem',
  'settings.server.diskSize.stepState.restart': 'újraindítás után',
  'settings.server.diskSize.stepLine': '{step}: {state}',
  'settings.server.diskSize.state.snapshot':
    'Biztonsági másolat (snapshot) készül a lemezről. Ez akár egy óráig is eltarthat; még semmi sem változott.',
  'settings.server.diskSize.state.extending': 'A biztonsági másolat elkészült. A lemez megnövelése folyamatban.',
  'settings.server.diskSize.state.waiting': 'A lemez megnőtt. Várakozás, amíg a szerver észleli az új méretet (legfeljebb 2 perc).',
  'settings.server.diskSize.state.needsRestart': 'A lemez {toGb} GB-ra nőtt. A szerver csak újraindítás után használja az új méretet.',
  'settings.server.diskSize.state.restarting':
    'A szerver újraindul. Az alkalmazás egy pillanatra elveszíti a kapcsolatot; ez a kártya addig kérdezi, amíg a szerver újra nem válaszol.',
  'settings.server.diskSize.state.done': 'Kész: a lemez {fromGb} GB-ról {toGb} GB-ra nőtt, és a szerver az új méretet használja.',
  'settings.server.diskSize.state.failed': 'A lemez megnövelése {fromGb} GB-ról {toGb} GB-ra nem sikerült.',
  'settings.server.diskSize.restartHint':
    'A szerver körülbelül egy percre leáll: közben mindenki, aki a naplót használja, elveszíti a kapcsolatot. Ha az „Emlékezz rám” nélkül jelentkeztél be, utána újra be kell jelentkezned.',
  'settings.server.diskSize.restart': 'Szerver újraindítása most',
  'settings.server.diskSize.notAnswering': 'A szerver most nem válaszol. A kártya tovább kérdezi.',
  'settings.server.diskSize.setupCommand': 'Beállító parancs a PowerShellhez',
  'settings.server.diskSize.setupHint':
    'Futtasd egyszer a PowerShellben a saját számítógépeden. Létrehozza a Fly.io-kulcsot, amelyre a lemez megnöveléséhez szükség van, korlátozza, ellenőrzi és eltárolja a szerveren - azonnal (a szerver körülbelül egy percre újraindul) vagy a szerver következő frissítésével. A kulcs olvashatja az alkalmazást, biztonsági másolatot készíthet erről a lemezről, megnövelheti és módosíthatja a beállításait, valamint elindíthatja, leállíthatja vagy újraindíthatja a szervert; törölni semmit sem tud. Aki megszerezné, a kártya korlátján túl is megnövelhetné a lemezt, ami megemeli a havi számlát.',
  'settings.server.diskSize.copySetup': 'A beállító parancs másolása',
  'settings.server.diskSize.historyTitle': 'Eddigi módosítások',
  'settings.server.diskSize.historyItem': '{fromGb} GB-ról {toGb} GB-ra: {state} ({time})',
  'settings.server.diskSize.status.snapshot': 'biztonsági másolat készül',
  'settings.server.diskSize.status.extending': 'megnövelés folyamatban',
  'settings.server.diskSize.status.waiting': 'várakozás az új méretre',
  'settings.server.diskSize.status.needsRestart': 'újraindításra vár',
  'settings.server.diskSize.status.restarting': 'újraindul',
  'settings.server.diskSize.status.done': 'kész',
  'settings.server.diskSize.status.failed': 'nem sikerült',
  // Required update (src/pages/settings/ServerAppUpdate.tsx, app version 1.1.0): the owner sets per platform the oldest version that may still be used. {version} = a version a.b.c, {platform} = Android, iPhone, Windows or Mac (never translated)
  'settings.server.update.title': 'Kötelező frissítés',
  'settings.server.update.intro': 'Itt döntheted el, melyik verziótól kell frissíteni egy alkalmazást. Akinek régebbi verziója van, egyetlen képernyőt lát, amely frissítést kér, és addig nem tud továbblépni.',
  'settings.server.update.warning': 'Csak akkor kapcsold be, ha az áruház már mindenkinek kínálja az új verziót. Ha korábban kapcsolod be, a régi verzió használói kizáródnak, és nincs mit telepíteniük.',
  'settings.server.update.offline': 'Kapcsolat nélkül az alkalmazás tovább működik; a frissítési kérés akkor jelenik meg, amikor eléri a szervert.',
  'settings.server.update.platform.android': 'Android',
  'settings.server.update.platform.ios': 'iPhone',
  'settings.server.update.platform.windows': 'Windows',
  'settings.server.update.platform.mac': 'Mac',
  'settings.server.update.versionLabel': 'A legrégebbi verzió, amely még használható',
  'settings.server.update.versionHint': 'Például 1.1.0. Üres: nincs kötelező frissítés.',
  'settings.server.update.newestHint': 'A legújabb fájl a Letöltések oldalon: {version}',
  'settings.server.update.stateOff': 'Nincs kötelező frissítés',
  'settings.server.update.stateOn': 'A(z) {version} verziónál régebbieket frissíteni kell',
  'settings.server.update.save': 'Mentés',
  'settings.server.update.saveFor': 'Szabály mentése: {platform}',
  'settings.server.update.turnOff': 'Kikapcsolás',
  'settings.server.update.turnOffFor': 'Szabály kikapcsolása: {platform}',
  'settings.server.update.saved': 'Mentve.',
  'settings.server.update.turnedOff': 'Kikapcsolva.',
  'settings.server.update.invalidVersion': 'Írj be egy verziót, például 1.1.0.',
  'settings.server.update.tooNew': 'Ez a verzió újabb, mint a szerver saját verziója ({version}). Még senkinek sincs meg.',
  'settings.server.update.tooOld': 'Az itt beállítható legrégebbi verzió: {version}.',
  'settings.server.update.emailNotConfigured': 'Szabály módosításakor nem megy e-mail: az e-mail-küldés nincs beállítva („A jelszó visszaállításához használt e-mail” kártya).',
  'settings.server.update.emailNoAddress': 'Szabály módosításakor nem megy e-mail: a fiókodhoz nincs e-mail-cím (Beállítások > Fiók).',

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
  'settings.server.siteMoved': 'A Letöltések oldal fájljai mostantól a „Weboldal” kártyán vannak.',
  'settings.site.title': 'Weboldal',
  'settings.site.intro':
    'A Your Personal Diary weboldala: a rajta szereplő e-mail-cím, az, hogy hová érkeznek az „Írj nekünk” űrlap üzenetei, és a Letöltések oldal fájljai. Ezt a kártyát csak te látod, a weboldal tulajdonosa.',
  'settings.site.refreshed': 'A weboldal adatai frissültek.',
  // The "Contact us" form: where its messages arrive now
  'settings.site.contact.title': 'Az „Írj nekünk” űrlap',
  'settings.site.contact.arrivesAt': 'Az űrlap üzenetei erre a címre érkeznek: {address}',
  'settings.site.contact.isPublished': 'Ez a weboldalon szereplő cím.',
  'settings.site.contact.isOwn': 'Ezt a címet te választottad. Dátum: {date}',
  'settings.site.contact.none':
    'Nincs beállítva cím, ezért az űrlap nem tudja kézbesíteni az üzeneteket: aki üzenetet küld, egy oldalt lát arról, hogy az üzenet nem ment el.',
  'settings.site.contact.savedUnreadable':
    'Az általad választott címet nem sikerült beolvasni a szerveren, ezért az űrlap üzenetei a weboldalon szereplő címre mennek. Ha újra a saját címedet szeretnéd használni, módosítsd itt.',
  'settings.site.contact.onlyFormNow':
    'Csak ennek az űrlapnak az üzenetei mennek oda. A weboldal, az adatvédelmi irányelvek és a felhasználási feltételek továbbra is a weboldalon szereplő címet mutatják: {published}',
  'settings.site.contact.keepReading':
    'Aki közvetlenül arra a címre ír (például egy fiók törlése miatt vagy adatvédelmi kérdéssel), annak az üzenetei továbbra is oda érkeznek, ezért azt a postafiókot is olvasd tovább.',
  'settings.site.contact.sendingOff':
    'Az űrlap most nem tud üzeneteket küldeni: az e-mail-küldés nincs beállítva („A jelszó visszaállításához használt e-mail” kártya). Amíg nincs beállítva, aki üzenetet küld, egy oldalt lát arról, hogy az üzenet nem ment el, és a cím sem módosítható.',
  'settings.site.contact.formOff':
    'Az űrlap ki van kapcsolva ezen a szerveren: aki üzenetet küld, egy oldalt lát arról, hogy az üzenet nem ment el, és semmi sem megy el. Visszakapcsolni magán a szerveren lehet (DIARY_CONTACT_FORM; lásd az üzemeltetési kézikönyvet).',
  'settings.site.contact.olderServer': 'Az űrlap címének módosításához a szerver újabb verziója szükséges.',
  'settings.site.contact.noAddress':
    'A fiókodhoz nincs e-mail-cím (Beállítások > Fiók), ezért a módosításról szóló e-mail csak a weboldal eredeti címére megy el.',
  // A new address: the form that sends a code to it
  'settings.site.contact.change': 'Az űrlap címének módosítása',
  'settings.site.contact.formTitle': 'Új cím az űrlaphoz',
  'settings.site.contact.onlyFormNew':
    'Az új címre csak ennek az űrlapnak az üzenetei mennek. A weboldal, az adatvédelmi irányelvek és a felhasználási feltételek továbbra is a weboldalon szereplő címet mutatják: {published}',
  'settings.site.contact.newAddress': 'Új cím',
  'settings.site.contact.newAddressHint':
    'Csak Gmail-cím (amely @gmail.com végződésű). Kódot küldünk rá, és az üzenetek csak azután kezdenek oda érkezni, hogy itt beírtad a kódot.',
  'settings.site.contact.duty':
    'Olyan Gmail-postafiókot válassz, amelyet csak te olvasol, és ne továbbítsd a leveleit más szolgáltatóhoz: ezt ígérik az adatvédelmi irányelvek azoknak, akik írnak. A már megérkezett üzenetek ott maradnak, ahol vannak; onnan válaszolj rájuk.',
  'settings.site.contact.repeat': 'Új cím újra',
  'settings.site.contact.mismatch': 'A két cím nem egyezik.',
  'settings.site.contact.invalid': 'Adj meg egy érvényes e-mail-címet, például name@gmail.com.',
  'settings.site.contact.latinOnly':
    'Az e-mail-cím csak angol betűket, számjegyeket és néhány jelet tartalmazhat. Ellenőrizd, hogy a billentyűzet angolra van-e állítva.',
  'settings.site.contact.notGmail':
    'Itt csak Gmail-cím használható: az adatvédelmi irányelvek szerint a weboldal postafiókja egy Gmail-postafiók. Más szolgáltatóhoz előbb az adatvédelmi irányelveket kell módosítani, a weboldal egy új verziójában.',
  'settings.site.contact.sameAsNow': 'Az űrlap üzenetei már erre a címre érkeznek.',
  'settings.site.contact.noticeHint':
    'Minden módosítás után e-mail megy erről a fiókod címére és a weboldal eredeti címére.',
  'settings.site.contact.sendCode': 'Kód küldése az új címre',
  'settings.site.contact.cancelled': 'Nem történt módosítás.',
  'settings.site.contact.codeFailed': 'A kódot nem sikerült elküldeni, ezért semmi sem változott. {message}',
  // The change that waits for its code (on every device of the owner)
  'settings.site.contact.pendingTitle': 'Az új cím megerősítése',
  'settings.site.contact.codeSent': 'Kódot küldtünk az új címre: {address}',
  'settings.site.contact.codeUntil': 'Írd be ide, legkésőbb ekkor: {time}. Amíg nem írod be, az üzenetek továbbra is a fenti címre érkeznek.',
  'settings.site.contact.noMail':
    'Néhány perc múlva sem jött e-mail? Nézd meg a levélszemét mappát is. Ha a cím hibás, válaszd a „Módosítás visszavonása” lehetőséget, és kezdd újra.',
  'settings.site.contact.pendingNotYou':
    'Nem te kérted ezt a módosítást? Válaszd a „Módosítás visszavonása” lehetőséget, és változtasd meg a jelszavad (Beállítások > Fiók).',
  'settings.site.contact.resend': 'Kód újraküldése',
  'settings.site.contact.resent': 'Ugyanazt a kódot újra elküldtük. Eddig érvényes: {time}.',
  'settings.site.contact.cancelChange': 'Módosítás visszavonása',
  'settings.site.contact.changeCancelled': 'A módosítás visszavonva. Az üzenetek továbbra is a fenti címre érkeznek.',
  // Results (each followed by the outcome of the e-mail about it: settings.server.email.*, or
  // settings.site.contact.noAddress when the account has no e-mail address and the copy went to the original address
  // of the website)
  'settings.site.contact.changed': 'Kész: az űrlap üzenetei mostantól erre a címre érkeznek: {address}',
  'settings.site.contact.checkIt': 'Ha látni szeretnéd, hogy működik, küldj magadnak egy üzenetet a weboldal „Írj nekünk” űrlapjával.',
  'settings.site.contact.publishedTyped':
    'Ez a weboldalon szereplő cím, ezért nem kellett kód: az űrlap üzenetei újra oda érkeznek.',
  // Set the form back to the address written on the website (a confirmation dialog with the account password). The
  // two names differ from the buttons of the address written on the website (settings.site.shown.change and .back):
  // both parts are in one card, and a list of buttons reads them side by side.
  'settings.site.contact.back': 'Az űrlap visszaállítása a weboldal címére',
  'settings.site.contact.backTitle': 'Visszaállítod az űrlapot a weboldal címére?',
  'settings.site.contact.backMessage': 'Az űrlap üzenetei újra a weboldalon szereplő címre fognak érkezni: {published}',
  'settings.site.contact.backConfirm': 'Visszatérés',
  'settings.site.contact.backDone': 'Kész: az űrlap üzenetei újra a weboldalon szereplő címre érkeznek: {published}',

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
  'settings.owner.intro': 'A naplószerver és a weboldala beállításai. Ezt az oldalt csak te látod, a tulajdonos.',
  'settings.owner.loadFailed': 'A naplószerver adatait nem sikerült beolvasni.',
  'settings.owner.notOwnerNow':
    'A naplószerver jelenleg nem tekinti ezt a fiókot a tulajdonosának, ezért itt nincs mit megjeleníteni. A tulajdonost magán a szerveren lehet beállítani (DIARY_OWNER_ID).',
  'settings.ownerPointer.text':
    '„A jelszó visszaállításához használt e-mail”, a „Weboldal”, a „Domain” és a „Szerver” kártya a „Tulajdonosi beállítások” oldalon található, amelyet csak te látsz. A menüben közvetlenül a „Beállítások” után következik.',
  'settings.ownerPointer.open': 'Tulajdonosi beállítások megnyitása',
  // The Website card: the address written on the website (src/pages/settings/SiteShown.tsx), the first part of the
  // card. "The address written on the website" is the phrase of the card's other part (settings.site.contact.*); "the
  // original address" is the one the release wrote into the pages. Keep {published}, {original} and {address} (e-mail
  // addresses, shown left to right) at the end, after a colon. {time} = a clock time on the device.
  // settings.site.contact.otherWaiting is shown in the part of the "Contact us" form. Reused in this part:
  // settings.site.contact.isOwn, .newAddress, .repeat, .mismatch, .invalid, .latinOnly, .duty, .sendCode,
  // .pendingTitle, .codeSent, .noMail, .resend, .resent, .cancelChange, .backConfirm, and settings.server.email.*.
  'settings.site.shown.title': 'A weboldalon szereplő cím',
  'settings.site.shown.now': 'A weboldal ezt a címet mutatja: {published}',
  'settings.site.shown.isOriginal': 'Ez a weboldal eredeti címe.',
  'settings.site.shown.where':
    'Szerepel a weboldal oldalain, azon az oldalon, amely jelzi, hogy egy üzenet nem ment el, valamint az adatvédelmi irányelvekben, a felhasználási feltételekben, a támogatási oldalon és a fióktörlési oldalon, mind a 20 nyelven.',
  'settings.site.shown.storesKeep':
    'Az alkalmazás oldalai a Google Playen és a Microsoft Store-ban továbbra is az eredeti címet mutatják, amíg ott saját magad meg nem változtatod: {original}',
  'settings.site.shown.keepReading':
    'Az eredeti postafiókot is olvasd tovább: akik korábban oda írtak, újra írhatnak oda, és ezeknek a címeknek minden módosításáról oda is megy egy e-mail.',
  'settings.site.shown.unreadable':
    'A weboldalhoz választott címedet nem sikerült beolvasni a szerveren, ezért a weboldal az eredeti címét mutatja. Ha újra a saját címedet szeretnéd mutatni, módosítsd itt.',
  'settings.site.shown.unavailable':
    'A weboldalon szereplő cím ezen a szerveren nem módosítható: az oldalai nem tartalmazzák az eredeti címet (lásd az üzemeltetési kézikönyvet).',
  'settings.site.shown.sendingOff':
    'Az új címhez e-mailben küldött kód kell, az e-mail-küldés pedig nincs beállítva („A jelszó visszaállításához használt e-mail” kártya). A „Vissza az eredeti címre” továbbra is működik.',
  'settings.site.shown.otherWaiting':
    'Az „Írj nekünk” űrlap címének módosítása a kódjára vár. A weboldalon szereplő cím módosításához előbb erősítsd meg vagy vond vissza azt a módosítást.',
  // Shown in the part of the "Contact us" form while a change of the address written on the website waits for its code
  'settings.site.contact.otherWaiting':
    'A weboldalon szereplő cím módosítása a kódjára vár. Az űrlap címének módosításához előbb erősítsd meg vagy vond vissza azt a módosítást.',
  // Shown in either part of the card in place of its "Change" button while the change form of the other part is open
  // (the card opens one form at a time); the button comes back when that form closes
  'settings.site.otherFormOpen': 'Ezen a kártyán egy másik módosítás van nyitva. Előbb fejezd be vagy vond vissza.',
  'settings.site.shown.change': 'A weboldalon szereplő cím módosítása',
  'settings.site.shown.formTitle': 'Új cím a weboldalhoz',
  'settings.site.shown.hint':
    'Csak Gmail-cím, a „@” előtt csak angol betűkkel, számjegyekkel és pontokkal. Kódot küldünk rá, és a weboldal csak azután mutatja, hogy itt beírtad a kódot.',
  'settings.site.shown.formFollows': 'Az „Írj nekünk” űrlap üzenetei is az új címre fognak érkezni.',
  'settings.site.shown.formStays': 'Az „Írj nekünk” űrlap üzenetei továbbra is az űrlaphoz választott címre érkeznek: {address}',
  'settings.site.shown.notGmailName':
    'A „@” előtt a Gmail-cím csak angol betűket, számjegyeket és pontokat tartalmaz, két pont nem állhat egymás után, és pont nem lehet az elején vagy a végén.',
  'settings.site.shown.sameAsNow': 'A weboldal már ezt a címet mutatja.',
  'settings.site.shown.codeUntil': 'Írd be ide, legkésőbb ekkor: {time}. Amíg nem írod be, a weboldal továbbra is a fenti címet mutatja.',
  'settings.site.shown.changeCancelled': 'A módosítás visszavonva. A weboldal továbbra is a fenti címet mutatja.',
  // Results (each followed by the outcome of the e-mail about it, as in the part of the form)
  'settings.site.shown.changed': 'Kész: a weboldal mostantól ezt a címet mutatja: {address}',
  'settings.site.shown.changedForm': 'Az „Írj nekünk” űrlap üzenetei is oda érkeznek.',
  'settings.site.shown.changedFormStays': 'Az „Írj nekünk” űrlap üzenetei továbbra is az űrlaphoz választott címre érkeznek: {address}',
  'settings.site.shown.checkIt': 'Ha látni szeretnéd, nyisd meg újra a weboldal egyik oldalát, például az adatvédelmi irányelveket: ott szerepel az új cím.',
  'settings.site.shown.originalTyped': 'Ez a weboldal eredeti címe, ezért nem kellett kód: a weboldal újra ezt mutatja.',
  // Back to the original address (a confirmation dialog with the account password; its button is settings.site.contact.backConfirm)
  'settings.site.shown.back': 'Vissza az eredeti címre',
  'settings.site.shown.backTitle': 'Visszatérsz az eredeti címre?',
  'settings.site.shown.backMessage': 'A weboldal újra az eredeti címét fogja mutatni: {original}',
  'settings.site.shown.backFormFollows': 'Az „Írj nekünk” űrlap üzenetei is újra oda fognak érkezni.',
  'settings.site.shown.backDone': 'Kész: a weboldal újra az eredeti címét mutatja: {original}',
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
  'settings.domain.title': 'Domain',
  'settings.domain.intro':
    'Saját cím a weboldalhoz, például yourpersonaldiary.app. Az alkalmazások és az e-mailek továbbra is a szerver címét használják: {host}',
  'settings.domain.olderServer': 'Domain csatlakoztatásához a szerver újabb verziója szükséges.',
  'settings.domain.notOnFly': 'Ez a szerver nem a Fly.io-n fut, ezért domain nem csatlakoztatható az alkalmazásból.',
  'settings.domain.key.missing': 'A szerveren még nincs domainkulcs. Hozd létre az alábbi paranccsal; utána ez a kártya magától megmutatja a következő lépést.',
  'settings.domain.key.invalid': 'A szerveren tárolt domainkulcs nem érvényes Fly.io-kulcs. Hozd létre újra az alábbi paranccsal.',
  'settings.domain.key.refused': 'A Fly.io elutasította a domainkulcsot: lehet, hogy visszavonták, vagy lejárt. Hozd létre újra az alábbi paranccsal.',
  // The group label, the Copy button and the description of the set-up line (its own, not the disk part's)
  'settings.domain.key.setupCommand': 'A domainkulcs beállító parancsa',
  'settings.domain.key.copySetup': 'A domainkulcs parancsának másolása',
  'settings.domain.key.hint':
    'Futtasd egyszer a PowerShellben a saját számítógépeden. A szerver ezután körülbelül egy percre újraindul, és ez a kártya magától megmutatja a következő lépést.',
  // A paragraph after the set-up line
  'settings.domain.key.risk':
    'A parancs létrehoz egy Fly.io-kulcsot, korlátozza, ellenőrzi és eltárolja a szerveren. A kulcs olvashatja az alkalmazást, valamint hozzáadhatja, ellenőrizheti és törölheti a biztonsági tanúsítványait; a Fly.io-nál végzett tesztek szerint mást nem tud módosítani. Aki megszerezné, törölhetné a domained tanúsítványait (a domain ilyenkor addig nem működik, amíg újra nem csatlakoztatják), vagy tanúsítványokat adhatna hozzá más nevekhez: az első tíz a Fly.io-fiókodban ingyenes; minden további havonta 0,10 amerikai dollárba kerül, egy helyettesítő karakteres (wildcard) tanúsítvány pedig havonta 1 amerikai dollárba, a számuk korlátozása nélkül.',
  // Announced (politely) when the key became ready while the card was open
  'settings.domain.key.readyNow': 'A domainkulcs elkészült.',
  // The form that connects a domain
  'settings.domain.connectTitle': 'Domain csatlakoztatása',
  'settings.domain.before':
    'Előbb vásárold meg a domaint a Cloudflare-nél (Domain Registration), és ellenőrizd ott, hogy az automatikus megújítás be van-e kapcsolva. Utána írd be ide a nevét.',
  'settings.domain.name': 'Domainnév',
  'settings.domain.nameHint': 'https:// és www nélkül, például yourpersonaldiary.app',
  'settings.domain.www': 'www előtaggal is',
  'settings.domain.connect': 'A domain csatlakoztatása',
  'settings.domain.error.empty': 'Írd be a domainnevet.',
  'settings.domain.error.latinOnly': 'A domainnév csak angol betűket, számjegyeket, pontokat és kötőjeleket tartalmazhat. Ellenőrizd, hogy a billentyűzet angolra van-e állítva.',
  'settings.domain.error.bad': 'Ez nem érvényes domainnév. Hasonlítsd össze a megvásárolt névvel.',
  'settings.domain.error.oneWord': 'A domainnév legalább két, ponttal elválasztott részből áll, például yourpersonaldiary.app',
  'settings.domain.error.ip': 'A domainnevet írd be, ne egy számokból álló címet.',
  'settings.domain.error.ours': 'Ez a név már a szerveré, vagy nem vásárolható meg. Írd be a megvásárolt domaint.',
  'settings.domain.error.wildcard': 'Csillagot (*) tartalmazó név itt nem csatlakoztatható. Írd be magát a domaint.',
  // Announced (politely) when the name typed was cleaned (a scheme, a path, a trailing dot or "www." removed)
  'settings.domain.note.cleaned': 'Csak a domainnevet használjuk: {name}',
  // Step 1: the records. connectedNow is only announced (politely): after Connect, once the focus is on the step-1
  // heading, or when the records arrive later.
  'settings.domain.connectedNow': 'A Fly.io már ismeri a domainedet. Következő lépés: add hozzá az alábbi rekordokat a Cloudflare-nél.',
  'settings.domain.wwwFailed': 'A Fly.io még nem fogadta el a www-s nevet. Néhány perc múlva válaszd az „Ellenőrzés most” lehetőséget az újrapróbáláshoz.',
  'settings.domain.step1Title': '1. lépés: add hozzá ezeket a rekordokat a Cloudflare-nél',
  'settings.domain.step1Intro':
    'A Cloudflare-ben nyisd meg a domainedet, aztán a DNS, majd a Records részt. Az alábbi rekordok mindegyikénél válaszd az „Add record” lehetőséget, töltsd ki az összes mezőt az itt látható módon - a Proxy status értéke DNS only legyen -, és válaszd a Save gombot. Minden értéknek saját másolás gombja van.',
  // Shown in step 1 in place of the list while Fly.io has not given the records yet; after a Connect whose answer has
  // no records it is also announced (politely) in place of connectedNow
  'settings.domain.recordsPending': 'A Fly.io még nem adta meg a rekordokat. A kártya magától újra lekéri, és itt megjeleníti őket.',
  // The heading of each record group, and the names of its rows (the values of Proxy status and TTL are "DNS only" and
  // "Auto", in English)
  'settings.domain.record.label': '{n}. rekord ({count} közül)',
  'settings.domain.record.type': 'Típus (Type)',
  'settings.domain.record.name': 'Név (Name)',
  'settings.domain.record.apex': 'A @ magát a domaint jelenti: írd be a @ jelet úgy, ahogy van.',
  'settings.domain.record.ipv4': 'IPv4-cím (IPv4 address)',
  'settings.domain.record.ipv6': 'IPv6-cím (IPv6 address)',
  'settings.domain.record.target': 'Cél (Target)',
  'settings.domain.record.copyName': 'A(z) {n}. rekord nevének másolása',
  'settings.domain.record.copyValue': 'A(z) {n}. rekord értékének másolása',
  'settings.domain.record.proxy': 'Proxyállapot (Proxy status)',
  'settings.domain.record.ttl': 'TTL',
  'settings.domain.dnsOnly': 'Ellenőrizd minden rekordnál, hogy a Proxy status értéke DNS only legyen, ne Proxied.',
  // A button after the list: the records as the lines of a zone file, for Cloudflare's Import
  'settings.domain.copyZone': 'A rekordok másolása zónafájlként',
  // Step 2: the certificate and the state of each name
  'settings.domain.step2Title': '2. lépés: várd meg a biztonsági tanúsítványt',
  'settings.domain.step2Intro':
    'Miután elmentetted a rekordokat, válaszd az „Ellenőrzés most” lehetőséget. A tanúsítványok megszerzése általában néhány percig tart; amíg ez a kártya nyitva van, magától követi őket, és minden változást bejelent.',
  // Announced only (a name, then its new state)
  'settings.domain.status.announce': '{name}: {state}',
  'settings.domain.state.waitingDns': 'Várakozás a rekordokra. Miután elmentetted őket, válaszd az „Ellenőrzés most” lehetőséget.',
  'settings.domain.state.proxied':
    'A név még nem a szerverre mutat. A Cloudflare-ben állítsd a név minden rekordjánál a Proxy status értékét DNS only értékre (ne Proxied értékre), és hasonlítsd össze a rekord értékét az itt láthatóval.',
  'settings.domain.state.wrongAddress': 'A név egy másik címre mutat. Hasonlítsd össze a név minden rekordját az itt látható értékekkel.',
  'settings.domain.state.missingAaaa': 'Hiányzik az AAAA rekord. A Fly.io-nak szüksége van rá, hogy lássa: a domain a tiéd.',
  'settings.domain.state.issuing': 'A rekordok rendben vannak. A Fly.io most szerzi be a biztonsági tanúsítványt, általában néhány percen belül.',
  'settings.domain.state.ready': 'Kész: a név működik HTTPS-sel.',
  'settings.domain.state.rateLimited': "A Let's Encrypt, amely a tanúsítványt kiállítja, várakozást kért. A várakozás vége: {time}. Nincs teendőd: a Fly.io magától újrapróbálja.",
  'settings.domain.state.stalled':
    'Ez a szokásosnál tovább tart. Ellenőrizd a rekordokat a Cloudflare-nél, és azt, hogy a Proxy status értékük DNS only; ha holnap sincs kész, lásd az üzemeltetési kézikönyvet.',
  'settings.domain.state.caa': "A Cloudflare-nél egy CAA rekord nem engedélyezi a Let's Encryptet. Töröld azt a rekordot, vagy add hozzá a letsencrypt.org-ot.",
  // Fly.io's own English sentence follows (lang="en")
  'settings.domain.state.flyProblem': 'A Fly.io problémát jelez ezzel a névvel. Az alábbiakban a saját szavai következnek, angolul.',
  'settings.domain.state.notApex':
    'Ez a név egy nagyobb domain része, ezért a rekordjainak @ helyett más név kellene. Ez a kártya csak teljes domaineket csatlakoztat: távolítsd el, és írd be a megvásárolt domaint.',
  'settings.domain.state.notAtFly': 'A Fly.io nem ismeri ezt a nevet. Válaszd az „Ellenőrzés most” lehetőséget az újbóli hozzáadáshoz.',
  'settings.domain.checkedAt': 'Utolsó ellenőrzés: {time}.',
  'settings.domain.checkNow': 'Ellenőrzés most',
  // Announced (politely)
  'settings.domain.checkWait': 'Erről a domainről legközelebb ekkor lehet újra megkérdezni a Fly.io-t: {time}.',
  'settings.domain.noChange': 'Ellenőrizve: semmi sem változott.',
  // Ready ({time} of reached: a hint only, with its date when it is not today)
  'settings.domain.works': 'A domained működik: {address}',
  'settings.domain.copyAddress': 'A cím másolása',
  'settings.domain.reached': 'Egy látogatás a domaineden keresztül elérte a szervert. Időpont: {time}.',
  'settings.domain.rootNote': 'A cím a weboldalt nyitja meg. Az alkalmazások és az e-mailek továbbra is a szerver címét használják.',
  // Removal (a confirmation dialog with the account password)
  'settings.domain.remove': 'A domain eltávolítása',
  'settings.domain.removeTitle': 'Eltávolítod a domaint?',
  'settings.domain.removeMessage': 'A szerver nem válaszol többé ezen a domainen, és a Fly.io-nál lévő tanúsítványai törlődnek: {domain}',
  'settings.domain.removeNote':
    'A domain a Cloudflare-nél továbbra is a tiéd marad. Ha ugyanazt a nevet egy héten belül ötnél többször csatlakoztatod, a tanúsítványa napokkal késhet.',
  'settings.domain.removeConfirm': 'Eltávolítás',
  'settings.domain.removed':
    'Kész: a domain eltávolítva. Most töröld a rekordjait a Cloudflare-nél (DNS > Records), hogy a név később ne vezethessen olyan címre, amely már nem a szerveré.',
  'settings.domain.removedFlyKept':
    'Kész: a szerver már nem válaszol a domainen. A Fly.io nem volt elérhető a tanúsítványai törléséhez; ezek semmibe sem kerülnek, és később törölhetők a Fly.io irányítópultján. Most töröld a domain rekordjait a Cloudflare-nél (DNS > Records), hogy a név később ne vezethessen olyan címre, amely már nem a szerveré.',
  // Trouble (notAnswering is announced politely while the server restarts: the card keeps its last view)
  'settings.domain.notAnswering': 'A szerver most nem válaszol; a kártya tovább kérdezi.',
  'settings.domain.flyUnavailable': 'A Fly.io nem válaszolt, ezért az alábbi állapot elavult lehet. A kártya tovább kérdezi.',
  'settings.domain.flyChanged':
    'A Fly.io olyan módon válaszolt, amelyet ez a szerver nem ismer, ezért a kártya most nem tud tanúsítványokat hozzáadni vagy törölni. A működő domain tovább működik (lásd az üzemeltetési kézikönyvet).',
};
export default messages;
