/** pl - settings messages. Keys are prefixed 'settings.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Language card (src/pages/settings/LanguageSection.tsx, src/context/LanguageContext.tsx)
  'settings.language.title': 'Język',
  'settings.language.label': 'Język interfejsu',
  'settings.language.hint':
    'Cały dziennik od razu przełącza się na wybrany język. Przed zalogowaniem wybór jest zapamiętywany na tym urządzeniu, a po zalogowaniu – zapisywany na twoim koncie.',
  'settings.language.changed': 'Zmieniono język: {language}',
  'settings.language.saveFailed': 'Język zmieniono na tym urządzeniu, ale nie udało się zapisać go na koncie.',

  // Page titles (src/pages/SettingsPage.tsx, BackupPage.tsx)
  'settings.title': 'Ustawienia',
  'settings.backup.pageTitle': 'Kopia zapasowa, przywracanie i eksport',
  'settings.actionCancelled': 'Operacja została anulowana.',

  // Account card (src/pages/settings/AccountSection.tsx, ProfileEditor.tsx, ChangePasswordDialog.tsx)
  'settings.account.title': 'Konto',
  'settings.account.anonymousText':
    'Ustawienia konta, bezpieczeństwa, przypomnień i danych są dostępne po zalogowaniu. Preferencje wyświetlania są zapamiętywane na tym urządzeniu także bez konta.',
  'settings.account.setEmail': 'Ustaw',
  'settings.account.setEmailTitle': 'Ustaw adres e-mail',
  'settings.account.emailSaved': 'Adres e-mail został zapisany.',
  'settings.account.editDetails': 'Edytuj dane',
  'settings.account.editDetailsHint': 'Imię pojawia się też w powitaniu u góry dziennika.',
  'settings.account.emailPassword': 'Hasło do konta',
  'settings.account.emailPasswordHint': 'Potrzebne do zmiany adresu e-mail, bo na ten adres wysyłane są e-maile do resetowania hasła.',
  'settings.account.profileSaved': 'Twoje dane zostały zapisane.',
  'settings.account.noChanges': 'Niczego nie zmieniono.',
  'settings.account.changePassword': 'Zmień hasło',
  'settings.account.logout': 'Wyloguj się',
  'settings.account.logoutQuestion': 'Wylogować się z dziennika? Aby wrócić, trzeba będzie podać nazwę użytkownika i hasło.',
  'settings.account.oldPassword': 'Stare hasło',
  'settings.account.newPassword': 'Nowe hasło',
  'settings.account.confirmNewPassword': 'Potwierdź nowe hasło',
  'settings.account.newPasswordHint': 'Co najmniej {min} znaków, w tym litery i cyfry',
  'settings.account.passwordChanged': 'Hasło zostało zmienione',
  'settings.account.wrongOldPassword': 'Stare hasło jest nieprawidłowe. Spróbuj ponownie.',
  'settings.account.passwordChangeHint': 'Zmiana hasła powoduje ponowne zaszyfrowanie dziennika i wylogowanie na wszystkich innych urządzeniach.',
  // Account ID row (hosted server only): the server owner copies it to turn the owner cards on.
  'settings.account.accountId': 'Identyfikator konta',
  'settings.account.copyAccountId': 'Kopiuj identyfikator konta',
  'settings.account.accountIdCopied': 'Skopiowano identyfikator konta',
  'settings.account.accountIdCopyFailed': 'Nie udało się skopiować. Zaznacz identyfikator konta i skopiuj go ręcznie.',
  'settings.account.accountIdHint': 'Potrzebuje go tylko właściciel serwera, aby włączyć karty właściciela.',

  // Connected devices (src/pages/settings/SessionsList.tsx)
  'settings.devices.title': 'Połączone urządzenia',
  'settings.devices.hint':
    'Wszystkie urządzenia, które są teraz zalogowane na to konto. Odłączenie urządzenia natychmiast kończy jego sesję.',
  'settings.devices.current': 'To urządzenie',
  'settings.devices.remembered': 'Zapamiętane',
  'settings.devices.unknown': 'Urządzenie bez nazwy',
  'settings.devices.connectedAt': 'Zalogowano',
  'settings.devices.lastSeen': 'Ostatnia aktywność',
  'settings.devices.revoke': 'Odłącz',
  'settings.devices.revokeName': 'Odłącz: {device}',
  'settings.devices.none': 'Brak połączonych urządzeń.',
  'settings.devices.revoked': 'Urządzenie „{device}” zostało odłączone.',

  // Display card (src/pages/settings/DisplaySection.tsx)
  'settings.display.title': 'Wygląd',
  'settings.display.theme': 'Motyw',
  'settings.display.themeOption.system': 'Zgodnie z systemem',
  'settings.display.themeOption.light': 'Jasny',
  'settings.display.themeOption.dark': 'Ciemny',
  'settings.display.themeOption.highContrast': 'Wysoki kontrast',
  'settings.display.themeChanged': 'Zmieniono motyw: {label}',
  'settings.display.fontScale': 'Rozmiar tekstu',
  'settings.display.fontScaleOption.small': 'Mały ({percent}%)',
  'settings.display.fontScaleOption.normal': 'Normalny ({percent}%)',
  'settings.display.fontScaleOption.large': 'Duży ({percent}%)',
  'settings.display.fontScaleOption.veryLarge': 'Bardzo duży ({percent}%)',
  'settings.display.fontScaleOption.huge': 'Ogromny ({percent}%)',
  'settings.display.fontScaleOption.custom': 'Własny ({percent}%)',
  'settings.display.fontScaleChanged': 'Zmieniono rozmiar tekstu: {label}',
  'settings.display.reduceMotion': 'Ogranicz animacje',
  'settings.display.reduceMotionHint': 'Wyłącza animacje i przejścia w interfejsie.',
  'settings.display.reduceMotionOn': 'Ograniczanie animacji włączone.',
  'settings.display.reduceMotionOff': 'Ograniczanie animacji wyłączone.',
  'settings.display.firstDayOfWeek': 'Pierwszy dzień tygodnia',
  'settings.display.sunday': 'Niedziela',
  'settings.display.monday': 'Poniedziałek',
  'settings.display.firstDayChanged': 'Pierwszy dzień tygodnia: {label}.',
  'settings.display.anonymousHint': 'Preferencje są zapisywane w tej przeglądarce. Po zalogowaniu zostaną zapisane na twoim koncie.',

  // Security card (src/pages/settings/SecuritySection.tsx)
  'settings.security.title': 'Bezpieczeństwo',
  'settings.security.autoLock': 'Automatyczna blokada po bezczynności',
  'settings.security.autoLockHint': 'Po wybranym czasie dziennik wyświetla ekran blokady i prosi o hasło. Sesja pozostaje aktywna.',
  'settings.security.autoLockOff': 'Wyłączona',
  'settings.security.autoLockChanged': 'Automatyczna blokada: {label}',
  'settings.security.lockNow': 'Zablokuj teraz',
  'settings.security.lockNowHint': 'W każdej chwili możesz też zablokować dziennik skrótem Ctrl+L.',

  // Reminders card (src/pages/settings/RemindersSection.tsx)
  'settings.reminders.title': 'Przypomnienia',
  'settings.reminders.enabled': 'Pokazuj przypomnienia',
  'settings.reminders.hint':
    'Przypomnienia to wyłącznie lokalne powiadomienia – na komputerze lub w przeglądarce, w której otwarty jest dziennik. Nic nie jest wysyłane na zewnątrz.',
  'settings.reminders.hintPhone':
    'Na tym telefonie przypomnienie przychodzi jako powiadomienie, także przy zamkniętej aplikacji. Przypomnienia powstają w samym telefonie; nic nie jest wysyłane na zewnątrz.',
  'settings.reminders.explanation':
    'Godzinę przypomnienia o nawyku ustawia się na stronie nawyków, a przypomnienie o wydarzeniu - w samym wydarzeniu w kalendarzu. Gdy ta opcja jest wyłączona, przypomnienia się nie pojawiają.',
  'settings.reminders.on': 'Przypomnienia włączone.',
  'settings.reminders.off': 'Przypomnienia wyłączone.',
  'settings.reminders.habitsLink': 'Przejdź do strony nawyków',

  // Privacy card (src/pages/settings/PrivacySection.tsx)
  // Link to the privacy policy page of the diary server (src/components/legal/PrivacyPolicyLink.tsx)
  'settings.privacy.policyLink': 'Polityka prywatności',
  'settings.privacy.termsLink': 'Warunki korzystania',
  'settings.privacy.title': 'Prywatność',
  'settings.privacy.offlineLabel': 'Tryb prywatności offline',
  'settings.privacy.offlineHint':
    'Gdy ta opcja jest włączona, aplikacja nie może nawiązywać żadnych połączeń sieciowych poza własnym serwerem lokalnym. Wyłącz ją tylko wtedy, gdy korzystasz z dostępu zdalnego.',
  'settings.privacy.offlineOn': 'Tryb prywatności offline włączony.',
  'settings.privacy.offlineOff': 'Tryb prywatności offline wyłączony.',
  // Data card (src/pages/settings/DataSection.tsx)
  'settings.data.title': 'Dane',
  'settings.data.reassurance': 'Dane twojego dziennika są przechowywane na twoim osobistym koncie i szyfrowane end-to-end.',
  'settings.data.seedDemo': 'Wczytaj przykładowe dane',
  'settings.data.seedDemoTitle': 'Wczytywanie przykładowych danych',
  'settings.data.seedDemoMessage':
    'Dziennik jest teraz pusty. Zostaną utworzone fikcyjne wpisy i nawyki z około {days} dni, dzięki którym poznasz spostrzeżenia, statystyki i wyszukiwanie. Możesz je edytować i usuwać jak każdy inny wpis.',
  'settings.data.seedDemoConfirm': 'Wczytaj',
  'settings.data.seedDemoDone':
    'Wczytano: {entries, plural, one {# wpis} few {# wpisy} many {# wpisów} other {# wpisu}}, {habits, plural, one {# nawyk} few {# nawyki} many {# nawyków} other {# nawyku}} i {logs, plural, one {# zapis nawyku} few {# zapisy nawyków} many {# zapisów nawyków} other {# zapisu nawyków}}.',

  // Delete account card - the last card of the page (src/pages/settings/DeleteAccountSection.tsx)
  'settings.deleteAccount.title': 'Usuwanie konta',
  'settings.deleteAccount.warning':
    'Usunięcie konta trwale kasuje je razem z dziennikiem, nawykami, wydarzeniami w kalendarzu i ustawieniami oraz wylogowuje je na wszystkich urządzeniach. Nie da się go przywrócić. Nie dotyczy to plików kopii zapasowych zapisanych w innym miejscu.',
  'settings.deleteAccount.button': 'Usuń konto',
  'settings.deleteAccount.dialogTitle': 'Usunąć konto „{username}”?',
  'settings.deleteAccount.passwordHint': 'Aby potwierdzić, wpisz hasło do konta.',
  'settings.deleteAccount.understand': 'Rozumiem, że tej operacji nie można cofnąć',
  'settings.deleteAccount.confirm': 'Usuń konto na zawsze',
  'settings.deleteAccount.done': 'Wszystkie dane i konto zostały usunięte.',
  'settings.deleteAccount.wrongPassword': 'Nieprawidłowe hasło. Spróbuj ponownie.',
  'settings.deleteAccount.ownerRemote':
    'Twoje konto jest właścicielem dostępu zdalnego na tym komputerze. Jego usunięcie wyłącza dostęp zdalny i kasuje jego ustawienia (adres i token DuckDNS, certyfikat); właścicielem zostaje najstarsze z pozostałych kont, które może skonfigurować go od nowa.',
  'settings.deleteAccount.ownerMail':
    'Twoje konto jest właścicielem e-maila do resetowania hasła na tym komputerze. Jego usunięcie wyłącza wysyłanie e-maili i kasuje ustawienia (konto nadawcy i hasło do aplikacji); właścicielem zostaje najstarsze z pozostałych kont, które może skonfigurować je od nowa.',
  'settings.deleteAccount.ownerBoth':
    'Twoje konto jest właścicielem dostępu zdalnego i e-maila do resetowania hasła na tym komputerze. Jego usunięcie wyłącza obie funkcje i kasuje ich ustawienia (adres i token DuckDNS, certyfikat, konto nadawcy i hasło do aplikacji); ich właścicielem zostaje najstarsze z pozostałych kont, które może skonfigurować je od nowa.',
  // The owner line on the Your Personal Diary server (hosted mode): its owner is DIARY_OWNER_ID only, and deleting
  // the owner erases the mail settings and the addresses chosen for the website (the address written on it and the
  // address of its "Contact us" form), and promotes nobody (server/src/hosted/owner.ts, server/src/hosted/site-contact.ts,
  // docs/API.md "בעלות"). It names the page exactly as its title: "Owner settings" (shell.route.ownerSettings). A
  // connected domain is not bound to the owner account, so it keeps working (docs/server-tasks/OWNER-PAGE.md, decision
  // I.17); if the Domain card waits for a later version, the sentence "A connected domain keeps working." is left out.
  'settings.deleteAccount.ownerHosted':
    'Twoje konto jest właścicielem serwera dziennika. Jego usunięcie wstrzymuje wysyłanie e-maili do resetowania hasła dla wszystkich kont oraz dostarczanie wiadomości z formularza „Skontaktuj się z nami” w witrynie, a także kasuje ustawienia e-maila (konto nadawcy i hasło do aplikacji) oraz adresy wybrane przez ciebie dla witryny, która znów pokazuje wtedy swój pierwotny adres. Podłączona domena nadal działa. Żadne inne konto nie zostaje właścicielem, więc nikt nie będzie mógł otworzyć strony „Ustawienia właściciela” ani przygotować archiwum serwera. Jeśli zarejestrujesz się ponownie, nowe konto otrzyma nowy identyfikator konta, który trzeba będzie ponownie ustawić na serwerze jako DIARY_OWNER_ID.',

  // Diagnostics card (src/pages/settings/DiagnosticsSection.tsx, desktop only)
  'settings.diagnostics.title': 'Diagnostyka',
  'settings.diagnostics.hint': 'Informacje techniczne o lokalnym serwerze działającym w tle. Przydają się, gdy coś nie działa.',
  'settings.diagnostics.uiVersion': 'Wersja interfejsu',
  'settings.diagnostics.serverVersion': 'Wersja serwera',
  'settings.diagnostics.port': 'Port',
  'settings.diagnostics.lanStatus': 'Dostęp sieciowy',
  'settings.diagnostics.lanOn': 'Włączony',
  'settings.diagnostics.lanOff': 'Wyłączony',
  'settings.diagnostics.startedAt': 'Uruchomiono',
  'settings.diagnostics.showServerLog': 'Pokaż log serwera',
  'settings.diagnostics.hideServerLog': 'Ukryj log serwera',
  'settings.diagnostics.serverLog': 'Log serwera',
  'settings.diagnostics.serverLogEmpty': 'Log serwera jest pusty.',
  'settings.diagnostics.serverLogLoaded':
    'Wczytano log serwera: {count, plural, one {# wiersz} few {# wiersze} many {# wierszy} other {# wiersza}}.',
  'settings.diagnostics.serverLogFailed': 'Nie udało się odczytać logu serwera.',
  'settings.diagnostics.restartServer': 'Uruchom ponownie serwer',
  'settings.diagnostics.restartTitle': 'Ponowne uruchamianie serwera',
  'settings.diagnostics.restartMessage':
    'Lokalny serwer zostanie zamknięty i uruchomiony ponownie, a interfejs przeładuje się, aby znów się z nim połączyć. Jeśli opcja „Zapamiętaj mnie” nie była zaznaczona, może być konieczne ponowne zalogowanie.',
  'settings.diagnostics.restartConfirm': 'Uruchom ponownie',
  'settings.diagnostics.restarting': 'Serwer uruchamia się ponownie. Za chwilę interfejs zostanie przeładowany.',
  'settings.diagnostics.restartFailed': 'Nie udało się ponownie uruchomić serwera.',

  // Data card: phone (LAN) access, desktop only (src/pages/settings/LanAccessSection.tsx)
  'settings.lan.title': 'Dostęp z telefonu w sieci domowej',
  'settings.lan.label': 'Dostęp z telefonu w sieci domowej',
  'settings.lan.hint':
    'Lokalny serwer będzie nasłuchiwał także w domowej sieci Wi-Fi, dzięki czemu ten sam dziennik otworzysz na telefonie. Dane nigdy nie opuszczają domu.',
  'settings.lan.onlyFromComputer': 'Dostęp z telefonu można włączyć lub wyłączyć tylko na komputerze, na którym zainstalowano dziennik.',
  'settings.lan.enabled': 'Dostęp z telefonu włączony.',
  'settings.lan.disabled': 'Dostęp z telefonu wyłączony.',
  'settings.lan.ownerOnly': 'Dostęp z telefonu może włączyć lub wyłączyć tylko konto właściciela tego komputera (pierwsze konto utworzone na nim).',
  'settings.lan.statusOn': 'Dostęp z telefonu jest włączony.',
  'settings.lan.statusOff': 'Dostęp z telefonu jest wyłączony.',
  'settings.lan.confirmTitle': 'Włącz dostęp z telefonu',
  'settings.lan.confirmMessage': 'Telefony i komputery w sieci domowej będą mogły otworzyć stronę logowania do dziennika. Aby potwierdzić, wpisz hasło do konta.',
  'settings.lan.urlsTitle': 'Adresy do otwarcia na telefonie',
  'settings.lan.noUrls': 'Nie znaleziono adresu sieciowego. Upewnij się, że komputer jest połączony z Wi-Fi, i spróbuj ponownie.',
  'settings.lan.copy': 'Kopiuj',
  'settings.lan.copyName': 'Kopiuj {url}',
  'settings.lan.copied': 'Skopiowano adres {url}.',
  'settings.lan.copyFailed': 'Nie udało się skopiować. Możesz zaznaczyć adres i skopiować go ręcznie.',
  'settings.lan.instructionsTitle': 'Jak połączyć się z telefonu',
  'settings.lan.instructions.sameNetwork': 'Upewnij się, że telefon jest połączony z tą samą siecią Wi-Fi co komputer.',
  'settings.lan.instructions.openUrl':
    'Otwórz jeden z powyższych adresów w przeglądarce telefonu i zaloguj się tą samą nazwą użytkownika i hasłem.',
  'settings.lan.instructions.firewall':
    'Za pierwszym razem Zapora systemu Windows może poprosić o zgodę – zezwól na dostęp wyłącznie w sieciach prywatnych.',
  'settings.lan.instructions.sameServer':
    'Telefon widzi dokładnie to samo co komputer, ponieważ oba urządzenia korzystają z tego samego serwera lokalnego.',

  // Backup page: backup card (src/pages/settings/BackupCreateSection.tsx)
  'settings.backup.title': 'Kopia zapasowa',
  'settings.backup.explanation':
    'Plik kopii zapasowej to zaszyfrowana kopia całego dziennika (wpisów, nawyków, wydarzeń w kalendarzu i ustawień) w formacie .mpd. Przechowuj go w bezpiecznym miejscu – na przykład na dysku zewnętrznym. Bez hasła nie da się go otworzyć.',
  'settings.backup.ownPassword': 'Osobne hasło do kopii zapasowej',
  'settings.backup.ownPasswordHint':
    'Domyślnie kopia zapasowa jest szyfrowana hasłem do konta. Możesz wybrać inne hasło tylko dla tego pliku.',
  'settings.backup.password': 'Hasło do kopii zapasowej',
  'settings.backup.passwordConfirm': 'Potwierdź hasło do kopii zapasowej',
  'settings.backup.create': 'Utwórz plik kopii zapasowej',
  'settings.backup.fileFilter': 'Zaszyfrowany plik kopii zapasowej',
  'settings.backup.created': 'Utworzono kopię zapasową: {fileName} ({size}).',

  // Backup page: restore card (src/pages/settings/RestoreSection.tsx)
  'settings.restore.title': 'Przywracanie z kopii zapasowej',
  'settings.restore.explanation': 'Przywrócenie zastępuje bieżący dziennik zawartością pliku kopii zapasowej. Hasło do konta się nie zmienia.',
  'settings.restore.pickFile': 'Wybierz plik kopii zapasowej',
  'settings.restore.fileField': 'Plik kopii zapasowej',
  'settings.restore.fileHint': 'Plik .mpd utworzony na tej stronie.',
  'settings.restore.chosenFile': 'Plik',
  'settings.restore.fileSize': 'Rozmiar',
  'settings.restore.fileStatus': 'Stan',
  'settings.restore.inspecting': 'Sprawdzanie pliku…',
  'settings.restore.action': 'Przywróć z kopii zapasowej',
  'settings.restore.confirmTitle': 'Przywrócić z kopii zapasowej?',
  'settings.restore.warning':
    'Bieżący dziennik – wszystkie wpisy, nawyki, wydarzenia w kalendarzu i ustawienia – zostanie zastąpiony zawartością pliku kopii zapasowej. Tej operacji nie można cofnąć. Zalecamy najpierw utworzyć kopię zapasową bieżącego dziennika.',
  'settings.restore.confirm': 'Przywróć',
  'settings.restore.done':
    'Przywracanie zakończone: {entries, plural, one {# wpis} few {# wpisy} many {# wpisów} other {# wpisu}} i {habits, plural, one {# nawyk} few {# nawyki} many {# nawyków} other {# nawyku}}.',
  'settings.restore.needFile': 'Wybierz plik kopii zapasowej',
  'settings.restore.invalidFile': 'Wybrany plik nie jest prawidłowym plikiem kopii zapasowej',

  // Backup page: export card (src/pages/settings/ExportSection.tsx)
  'settings.export.title': 'Eksport',
  'settings.export.explanation':
    'Eksport tworzy czytelny (niezaszyfrowany) plik z wpisami, na przykład do czytania, drukowania lub użycia w innym programie. Przechowuj go z odpowiednią ostrożnością. W formatach TXT, JSON i PDF plik zawiera też wydarzenia w kalendarzu.',
  'settings.export.format': 'Format',
  'settings.export.formatOption.txt': 'TXT – tekst',
  'settings.export.formatOption.csv': 'CSV – tabela',
  'settings.export.formatOption.json': 'JSON – pełne dane',
  'settings.export.formatOption.pdf': 'PDF – dokument',
  'settings.export.formatHint.txt': 'Zwykły plik tekstowy, który otworzysz na każdym komputerze i telefonie',
  'settings.export.formatHint.csv': 'Do otwarcia w Excelu lub innym arkuszu kalkulacyjnym',
  'settings.export.formatHint.json': 'Wszystkie pola, do przeniesienia do innego programu',
  'settings.export.formatHint.pdf': 'Sformatowany dokument do czytania i drukowania',
  'settings.export.filter.txt': 'Plik tekstowy',
  'settings.export.filter.csv': 'Plik CSV',
  'settings.export.filter.json': 'Plik JSON',
  'settings.export.filter.pdf': 'Dokument PDF',
  'settings.export.from': 'Od daty',
  'settings.export.to': 'Do daty',
  'settings.export.rangeHint': 'Pozostaw puste, aby wyeksportować cały dziennik.',
  'settings.export.rangeError': 'Data końcowa musi być taka sama jak data początkowa lub późniejsza',
  'settings.export.includeHabits': 'Dołącz nawyki i ich zapisy',
  'settings.export.includeHabitsCsv': 'Plik CSV zawiera tylko wpisy. Nawyki są dołączane w formatach TXT, JSON i PDF.',
  'settings.export.action': 'Eksportuj',
  'settings.export.done': 'Eksport zakończony: {count, plural, one {# wpis} few {# wpisy} many {# wpisów} other {# wpisu}}.',
  'settings.export.doneWithFile':
    'Eksport zakończony: {count, plural, one {# wpis} few {# wpisy} many {# wpisów} other {# wpisu}}. {fileName}',
  'settings.export.downloaded': 'Eksport zakończony. Pobrano plik {fileName}.',

  // Remote access card (src/pages/settings/RemoteAccessSection.tsx; the Privacy card's confirmation in PrivacySection.tsx)
  'settings.remote.title': 'Dostęp zdalny',
  'settings.remote.intro':
    'Otwieraj swój dziennik z dowolnego miejsca – na telefonie lub innym komputerze – pod własnym adresem DuckDNS. Dziennik pozostaje na tym komputerze i nic nie trafia do chmury: ten komputer odpowiada przez szyfrowane połączenie HTTPS.',
  'settings.remote.switchLabel': 'Zezwól na dostęp z internetu',
  'settings.remote.switchHint':
    'Domyślnie wyłączone. Gdy ta opcja jest włączona, komputer łączy się z DuckDNS (aby twój adres wskazywał na ten komputer) i z Let’s Encrypt (aby uzyskać certyfikat bezpieczeństwa), dlatego tryb prywatności offline zostaje wyłączony.',
  'settings.remote.enabled':
    'Dostęp zdalny został włączony. Konfiguracja może potrwać około dwóch minut; stan poniżej aktualizuje się automatycznie.',
  'settings.remote.disabled': 'Dostęp zdalny został wyłączony. Dziennika nie można już otworzyć z internetu.',
  'settings.remote.offlineTurnedOff':
    'Tryb prywatności offline został wyłączony, ponieważ dostęp zdalny łączy się z DuckDNS i Let’s Encrypt.',
  'settings.remote.detailsTitle': 'Dane połączenia',
  'settings.remote.hostname': 'Adres DuckDNS',
  'settings.remote.hostnameHint': 'Nazwa utworzona w serwisie duckdns.org, na przykład yourpersonaldiary.duckdns.org.',
  'settings.remote.hostnameInvalid':
    'Podaj nazwę DuckDNS, np. yourpersonaldiary.duckdns.org (litery łacińskie bez polskich znaków, cyfry i łączniki).',
  'settings.remote.token': 'Token DuckDNS',
  'settings.remote.tokenHint':
    'Widoczny u góry twojej strony w serwisie duckdns.org po zalogowaniu. Jest przechowywany na tym komputerze w postaci zaszyfrowanej i już nigdy nie jest wyświetlany.',
  'settings.remote.tokenSaved': 'Token jest zapisany. Pozostaw pole puste, aby go zachować, albo wpisz nowy token, aby go zastąpić.',
  'settings.remote.tokenMissing': 'Podaj swój token DuckDNS.',
  'settings.remote.tokenInvalid':
    'Token DuckDNS wygląda tak: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx (cyfry i litery od a do f).',
  'settings.remote.showToken': 'Pokaż token',
  'settings.remote.publicPort': 'Port na routerze',
  'settings.remote.publicPortHint':
    'Port, przez który internet łączy się z tym komputerem. 443 to standardowy port HTTPS; zmień go tylko wtedy, gdy twój dostawca internetu go blokuje.',
  'settings.remote.portInvalid': 'Podaj liczbę całkowitą od 1 do 65535.',
  'settings.remote.upnp': 'Otwórz port na routerze automatycznie (UPnP)',
  'settings.remote.upnpHint':
    'Działa z większością domowych routerów. Jeśli się nie uda, instrukcje poniżej wyjaśniają, jak otworzyć port ręcznie.',
  'settings.remote.save': 'Zapisz dane',
  'settings.remote.saved': 'Dane dostępu zdalnego zostały zapisane.',
  'settings.remote.test': 'Sprawdź połączenie',
  'settings.remote.testTitle': 'Wyniki testu połączenia',
  'settings.remote.testDone': 'Test połączenia zakończony: pomyślne sprawdzenia – {passed} z {total}.',
  'settings.remote.statusTitle': 'Stan',
  'settings.remote.busy': 'Konfigurowanie dostępu zdalnego. Może to potrwać około dwóch minut; lista aktualizuje się automatycznie.',
  'settings.remote.ready': 'Dostęp zdalny jest gotowy. Adres twojego dziennika: {url}',
  'settings.remote.failed': 'Nie udało się skonfigurować dostępu zdalnego: {message}',
  'settings.remote.lastError': 'Ostatni problem: {message}',
  'settings.remote.nextRetry': 'Następna automatyczna próba: {time}.',
  'settings.remote.stepAt': 'Zaktualizowano: {time}',
  'settings.remote.state.idle': 'Nie rozpoczęto',
  'settings.remote.state.running': 'W toku',
  'settings.remote.state.ok': 'Gotowe',
  'settings.remote.state.error': 'Niepowodzenie',
  'settings.remote.state.warning': 'Ostrzeżenie',
  'settings.remote.state.skipped': 'Pominięto',
  'settings.remote.step.duckdns': 'Adres DuckDNS',
  'settings.remote.step.certificate': 'Certyfikat bezpieczeństwa (Let’s Encrypt)',
  'settings.remote.step.listener': 'Bezpieczne połączenie (HTTPS)',
  'settings.remote.step.upnp': 'Port na routerze',
  'settings.remote.check.duckdns': 'Aktualizacja DuckDNS',
  'settings.remote.check.upnp': 'Router (UPnP)',
  'settings.remote.check.dns': 'Wyszukiwanie adresu (DNS)',
  'settings.remote.check.https': 'Połączenie HTTPS',
  'settings.remote.publicIp': 'Publiczny adres IP',
  'settings.remote.unknown': 'Nieznany',
  'settings.remote.certificate': 'Certyfikat',
  'settings.remote.certificateValid':
    'Ważny do {date} ({days, plural, one {pozostał # dzień} few {pozostały # dni} many {pozostało # dni} other {pozostało # dnia}}), wystawca: {issuer}. Odnawia się automatycznie.',
  'settings.remote.certificateStaging': 'To certyfikat testowy (Let’s Encrypt staging); przeglądarki będą wyświetlać ostrzeżenie.',
  'settings.remote.noCertificate': 'Nie ma jeszcze certyfikatu.',
  'settings.remote.renew': 'Odnów certyfikat',
  'settings.remote.renewStarted': 'Rozpoczęto odnawianie certyfikatu. Może to potrwać około dwóch minut.',
  'settings.remote.urlTitle': 'Adres twojego dziennika',
  'settings.remote.urlHint':
    'Otwórz ten adres na telefonie lub dowolnym komputerze, a następnie zaloguj się swoją nazwą użytkownika i hasłem.',
  'settings.remote.noUrl': 'Adres pojawi się tutaj, gdy bezpieczne połączenie będzie gotowe.',
  'settings.remote.qrLabel': 'Kod QR adresu {url}',
  'settings.remote.qrHint': 'Zeskanuj kod aparatem telefonu, aby otworzyć adres.',
  'settings.remote.instructionsTitle': 'Jak to działa i czego potrzebujesz',
  'settings.remote.instructions.account':
    'Załóż bezpłatne konto w serwisie duckdns.org, dodaj nazwę (na przykład yourpersonaldiary) i skopiuj token widoczny na stronie.',
  'settings.remote.instructions.enter':
    'Wpisz powyżej nazwę i token, zaznacz „Zezwól na dostęp z internetu”, podaj hasło do konta i wybierz „Zapisz dane”.',
  'settings.remote.instructions.firstCertificate':
    'Uzyskanie pierwszego certyfikatu może potrwać około dwóch minut. Lista stanu aktualizuje się automatycznie.',
  'settings.remote.instructions.keepOn':
    'Nie wyłączaj tego komputera i nie zamykaj aplikacji dziennika: dziennik jest dostępny tylko wtedy, gdy oba działają.',
  'settings.remote.instructions.manualForward':
    'Jeśli portu na routerze nie da się otworzyć automatycznie, otwórz ustawienia routera i przekieruj port zewnętrzny {publicPort} (TCP) na adres tego komputera {ip}, port {port}.',
  'settings.remote.instructions.manualForwardNoIp':
    'Jeśli portu na routerze nie da się otworzyć automatycznie, otwórz ustawienia routera i przekieruj port zewnętrzny {publicPort} (TCP) na ten komputer (jego adres w sieci domowej), port {port}.',
  'settings.remote.instructions.signIn':
    'Na telefonie otwórz adres i zaloguj się swoją nazwą użytkownika i hasłem – wszystkie twoje wpisy są tam dostępne.',
  'settings.remote.instructions.firewall':
    'Jeśli Zapora systemu Windows zapyta, czy zezwolić programowi diary-server.exe (część aplikacji Your Personal Diary), zezwól na to (może to wymagać zgody administratora). W przeciwnym razie połączenia z internetu będą blokowane.',
  'settings.remote.instructions.atHome':
    'W domu, w tej samej sieci, adres internetowy może się nie otwierać (wiele routerów tego nie obsługuje). W takiej sytuacji skorzystaj z opcji „Dostęp z telefonu w sieci domowej”.',
  'settings.remote.privacyNote':
    'Prywatność: twoje wpisy pozostają na tym komputerze i trafiają – zaszyfrowane – wyłącznie na urządzenia, na których się logujesz. DuckDNS zna publiczny adres IP tego komputera, a Let’s Encrypt – nazwę twojego adresu. Każdy, kto zna adres, może otworzyć stronę logowania, dlatego używaj silnego hasła; kilkukrotne podanie błędnego hasła blokuje logowanie z innych urządzeń na 15 minut (z tego komputera zawsze można się zalogować). Przez internet nie można zakładać nowych kont.',
  'settings.remote.offlineConflictTitle': 'Włączyć tryb prywatności offline?',
  'settings.remote.offlineConflictMessage':
    'Tryb prywatności offline nie pozwala na połączenia, których potrzebuje dostęp zdalny (DuckDNS i Let’s Encrypt). Jego włączenie wyłączy też dostęp zdalny i dziennika nie będzie już można otworzyć z internetu.',
  'settings.remote.offlineConflictConfirm': 'Wyłącz dostęp zdalny',
  'settings.remote.disabledByOffline': 'Dostęp zdalny został wyłączony.',
  'settings.remote.offlineConflictPassword': 'Wpisz hasło do konta, aby wyłączyć dostęp zdalny.',
  // Ownership and the locked card (only the account that set remote access up can view or change it).
  'settings.remote.ownerNote':
    'Tylko twoje konto może wyświetlać i zmieniać te ustawienia. Inne konta na tym komputerze nie widzą tej karty.',
  'settings.remote.setupOwnerNote':
    'Konto, które zapisze te ustawienia, stanie się jedynym kontem na tym komputerze, które może je wyświetlać i zmieniać.',
  'settings.remote.currentTitle': 'Bieżące ustawienia',
  'settings.remote.summary.state': 'Dostęp zdalny',
  'settings.remote.summary.on': 'Włączony',
  'settings.remote.summary.off': 'Wyłączony',
  'settings.remote.summary.tokenSaved': 'Zapisany (zaszyfrowany, nigdy nie jest wyświetlany)',
  'settings.remote.summary.upnp': 'Otwieranie portu na routerze',
  'settings.remote.summary.upnpAuto': 'Automatycznie (UPnP)',
  'settings.remote.summary.upnpManual': 'Ręcznie, w ustawieniach routera',
  'settings.remote.lockedHint': 'Ustawienia są zablokowane. Aby je zmienić, wybierz „Zmień ustawienia” i wpisz hasło do konta.',
  'settings.remote.change': 'Zmień ustawienia',
  'settings.remote.unlockTitle': 'Zmiana ustawień dostępu zdalnego',
  'settings.remote.unlockMessage':
    'Aby chronić twój dziennik, wpisz hasło do konta, zanim zmienisz, skąd i w jaki sposób można się z nim łączyć przez internet.',
  'settings.remote.unlocked': 'Ustawienia są odblokowane do edycji. Zmień dane, a następnie wybierz „Zapisz dane”.',
  'settings.remote.editCancelled': 'Nie wprowadzono zmian. Ustawienia są ponownie zablokowane.',
  'settings.remote.savedLocked': 'Ustawienia dostępu zdalnego zostały zapisane i ponownie zablokowane.',
  'settings.remote.password': 'Hasło do twojego konta',
  'settings.remote.passwordHint': 'Potrzebne do zapisania. Od tej chwili tylko to konto będzie mogło wyświetlać i zmieniać dostęp zdalny.',
  'settings.remote.passwordMissing': 'Podaj hasło do konta.',
  'settings.remote.wrongPassword': 'Nieprawidłowe hasło.',
  // E-mail for password reset (src/pages/settings/MailSection.tsx; owner-only, locked after setup, like remote access).
  'settings.mail.title': 'E-mail do resetowania hasła',
  'settings.mail.intro':
    'Gdy ktoś zapomni hasła, dziennik wysyła mu e-mailem link i kod do ustawienia nowego. Do tego potrzebne jest konto e-mail, z którego dziennik będzie wysyłać wiadomości – na przykład adres Gmail założony specjalnie dla dziennika.',
  'settings.mail.ownerNote':
    'Tylko twoje konto może wyświetlać i zmieniać te ustawienia. Inne konta na tym komputerze nie widzą tej karty.',
  // The Mail card on a hosted server (MailSettingsView.hostedRule; docs/server-tasks/OWNER-PAGE.md B.13): one of these
  // two paragraphs, right after the owner note. Translator note: {address} is the website's original address (an
  // e-mail address, shown left to right): keep it at the end, after the colon.
  'settings.mail.hostedRule':
    'Każda zmiana wprowadzona tutaj jest zgłaszana e-mailem na adres twojego konta i na pierwotny adres witryny. Na tym serwerze e-maile są wysyłane tylko przez Gmail i tylko z pierwotnego adresu witryny: {address}',
  // The same, when the release has no original address (only the Gmail rule applies)
  'settings.mail.hostedRuleGmail':
    'Na tym serwerze e-maile są wysyłane tylko przez Gmail. Każda zmiana wprowadzona tutaj jest zgłaszana e-mailem na adres twojego konta.',
  'settings.mail.setupOwnerNote':
    'Konto, które zapisze te ustawienia, stanie się jedynym kontem na tym komputerze, które może je wyświetlać i zmieniać.',
  'settings.mail.switchLabel': 'Wysyłaj e-maile do resetowania hasła',
  'settings.mail.switchHint':
    'Gdy ta opcja jest włączona, dziennik łączy się z serwerem poczty tylko po to, aby wysyłać e-maile do resetowania hasła i wiadomości testowe.',
  'settings.mail.detailsTitle': 'Konto nadawcy',
  'settings.mail.address': 'Adres Gmail',
  'settings.mail.addressHint': 'Wiadomości są wysyłane z tego adresu jako nadawca „Your Personal Diary”.',
  'settings.mail.addressInvalid': 'Wpisz prawidłowy adres e-mail.',
  'settings.mail.appPassword': 'Hasło do aplikacji',
  'settings.mail.appPasswordHint':
    '16-literowe hasło do aplikacji, które Google utworzył dla dziennika – nie twoje zwykłe hasło do Gmaila. Spacje nie mają znaczenia.',
  'settings.mail.appPasswordSaved':
    'Hasło do aplikacji jest zapisane (zaszyfrowane, nigdy nie jest wyświetlane). Zostaw pole puste, aby je zachować.',
  'settings.mail.appPasswordMissing': 'Wpisz hasło do aplikacji.',
  'settings.mail.appPasswordGmail':
    'Hasło do aplikacji Gmail ma 16 liter. Twoje zwykłe hasło do Gmaila tutaj nie działa.',
  'settings.mail.advanced': 'Zaawansowane: serwer poczty',
  'settings.mail.host': 'Serwer poczty wychodzącej (SMTP)',
  'settings.mail.hostHint': 'Dla Gmaila: smtp.gmail.com',
  'settings.mail.hostInvalid': 'Wpisz nazwę serwera poczty, na przykład smtp.gmail.com.',
  'settings.mail.port': 'Port',
  'settings.mail.portHint': '465 z SSL/TLS, 587 ze STARTTLS',
  'settings.mail.portInvalid': 'Wpisz numer portu od 1 do 65535.',
  'settings.mail.security': 'Szyfrowanie',
  'settings.mail.security.tls': 'SSL/TLS (zwykle port 465)',
  'settings.mail.security.starttls': 'STARTTLS (zwykle port 587)',
  'settings.mail.password': 'Hasło do twojego konta',
  'settings.mail.passwordHint':
    'Hasło do twojego konta w dzienniku. Potrzebne do zapisania; od tej chwili tylko to konto będzie mogło wyświetlać i zmieniać te ustawienia.',
  'settings.mail.passwordMissing': 'Podaj hasło do konta.',
  'settings.mail.wrongPassword': 'Nieprawidłowe hasło.',
  'settings.mail.saved': 'Ustawienia poczty zostały zapisane.',
  'settings.mail.savedLocked': 'Ustawienia poczty zostały zapisane i zablokowane.',
  'settings.mail.enabled':
    'Wysyłanie e-maili do resetowania hasła jest włączone. Wybierz „Wyślij testowy e-mail”, aby to sprawdzić.',
  'settings.mail.disabled': 'Wysyłanie e-maili do resetowania hasła jest wyłączone.',
  'settings.mail.notReady':
    'Nie można jeszcze wysyłać wiadomości: dane są niekompletne. Wybierz „Zmień ustawienia”, aby je uzupełnić.',
  'settings.mail.currentTitle': 'Bieżące ustawienia',
  'settings.mail.summary.state': 'E-maile do resetowania hasła',
  'settings.mail.summary.on': 'Włączone',
  'settings.mail.summary.off': 'Wyłączone',
  'settings.mail.summary.address': 'Nadawca',
  'settings.mail.summary.appPassword': 'Hasło do aplikacji',
  'settings.mail.summary.appPasswordSaved': 'Zapisane (zaszyfrowane, nigdy nie jest wyświetlane)',
  'settings.mail.summary.server': 'Serwer poczty',
  'settings.mail.summary.serverValue': '{host}, port {port}, {security}',
  'settings.mail.lockedHint':
    'Ustawienia są zablokowane. Aby je zmienić, wybierz „Zmień ustawienia” i wpisz hasło do konta.',
  'settings.mail.change': 'Zmień ustawienia',
  'settings.mail.unlockTitle': 'Zmiana ustawień poczty',
  'settings.mail.unlockMessage':
    'Aby chronić twój dziennik, wpisz hasło do konta, zanim zmienisz konto, z którego dziennik wysyła e-maile.',
  'settings.mail.unlocked': 'Ustawienia są odblokowane do edycji. Zmień dane, a następnie wybierz „Zapisz dane”.',
  'settings.mail.editCancelled': 'Nie wprowadzono zmian. Ustawienia są ponownie zablokowane.',
  'settings.mail.test': 'Wyślij testowy e-mail',
  'settings.mail.testHint': 'Wysyła krótką wiadomość na twój własny adres: {email}.',
  'settings.mail.testNoEmail':
    'Twoje konto nie ma jeszcze adresu e-mail. Dodaj go (Ustawienia > Konto), aby otrzymać testową wiadomość.',
  'settings.mail.testSent': 'Wysłano testowy e-mail na adres {email}. Sprawdź skrzynkę odbiorczą (i folder spamu).',
  'settings.mail.testFailed': 'Nie udało się wysłać testowego e-maila. {message}',
  'settings.mail.instructionsTitle': 'Jak uzyskać hasło do aplikacji Gmail',
  'settings.mail.instructions.signIn':
    'Zaloguj się na myaccount.google.com na konto Gmail, z którego dziennik będzie wysyłać wiadomości.',
  'settings.mail.instructions.twoStep':
    'Otwórz „Bezpieczeństwo” i włącz weryfikację dwuetapową. Google udostępnia hasła do aplikacji tylko kontom z weryfikacją dwuetapową.',
  'settings.mail.instructions.create':
    'Otwórz myaccount.google.com/apppasswords (lub wyszukaj „Hasła do aplikacji” na swoim koncie Google), wpisz nazwę, np. „Your Personal Diary”, i wybierz „Utwórz”.',
  'settings.mail.instructions.copy':
    'Google jednorazowo pokaże 16-literowe hasło. Wpisz je tutaj w polu „Hasło do aplikacji” (spacje nie mają znaczenia), wpisz hasło do swojego konta i wybierz „Zapisz”.',
  'settings.mail.instructions.test':
    'Wybierz „Wyślij testowy e-mail” i sprawdź, czy wiadomość dociera do skrzynki odbiorczej.',
  'settings.mail.whyAppPassword':
    'Dlaczego hasło do aplikacji? Google nie przyjmuje zwykłego hasła do Gmaila w programach pocztowych, więc tutaj ono nie działa. Hasła do aplikacji można używać tylko do poczty i w każdej chwili można je unieważnić na koncie Google.',
  'settings.mail.privacyNote':
    'Hasło do aplikacji jest przechowywane w postaci zaszyfrowanej na tym komputerze i nigdy więcej nie jest wyświetlane. Wiadomości zawierają tylko link i kod do resetowania – nigdy nic z twojego dziennika.',

  // Your Personal Diary server (src/pages/settings/PrivacySection.tsx; the published apps, the web UI it serves)
  'settings.hosted.reassurance': 'Twój dziennik jest przechowywany na serwerze Your Personal Diary i szyfrowany twoim hasłem.',
  'settings.hosted.serverAddress': 'Serwer dziennika: {host}',
  'settings.hosted.offlineHint': 'Gdy ta opcja jest włączona, aplikacja nie może nawiązywać żadnych połączeń sieciowych poza serwerem dziennika.',
  // Server card (src/pages/settings/ServerSection.tsx): hosted server, its owner only (docs/android-tasks/SERVER-CARD.md)
  'settings.server.title': 'Serwer',
  'settings.server.intro': 'Stan serwera Your Personal Diary. Tę kartę widzisz tylko ty jako właściciel.',
  'settings.server.refresh': 'Odśwież',
  'settings.server.refreshed': 'Stan serwera został odświeżony.',
  'settings.server.version': 'Wersja',
  'settings.server.uptime': 'Czas działania',
  'settings.server.accounts': 'Konta',
  'settings.server.accountsValue': '{count} z maksymalnie {max}',
  'settings.server.registrations': 'Nowe konta w ciągu ostatnich 24 godzin',
  'settings.server.disk': 'Dysk',
  'settings.server.diskValue': '{used} zajęte, {free} wolne ({percent})',
  'settings.server.diskLow':
    'Na dysku zostało tylko {percent} wolnego miejsca. Wkrótce powiększ dysk („Rozmiar dysku”, poniżej): gdy dysk się zapełni, zmian nie będzie można zapisać.',
  // "Enough for" row (ServerStatus.capacity, 2026-11-13): {count} picks the plural form; {users}, {atQuota} and {max} arrive formatted with the grouping of the language
  'settings.server.capacity': 'Wystarczy dla',
  'settings.server.capacityValue':
    'Około {count, plural, one {{users} użytkownika} few {{users} użytkowników} many {{users} użytkowników} other {{users} użytkownika}} (piszących codziennie przez dwa–trzy lata); co najmniej {atQuota}, nawet jeśli każdy dziennik wypełni swój limit {quota}',
  'settings.server.capacityValueNoQuota':
    'Około {count, plural, one {{users} użytkownika} few {{users} użytkowników} many {{users} użytkowników} other {{users} użytkownika}} (piszących codziennie przez dwa–trzy lata)',
  'settings.server.capacityHint':
    'Jak to jest szacowane: każde konto zajmuje na dysku mniej więcej {copies, plural, one {# raz} few {# razy} many {# razy} other {# raza}} tyle miejsca co jego dziennik (dziennik i jego kopia bezpieczeństwa, a do tego jedno i drugie jeszcze raz w każdym z dwóch archiwów serwera), {percent} dysku pozostaje wolne, a każdy dziennik liczy się jako {size}. Dziś przeciętny dziennik ma {average}.',
  'settings.server.capacityHintNoDiaries':
    'Jak to jest szacowane: każde konto zajmuje na dysku mniej więcej {copies, plural, one {# raz} few {# razy} many {# razy} other {# raza}} tyle miejsca co jego dziennik (dziennik i jego kopia bezpieczeństwa, a do tego jedno i drugie jeszcze raz w każdym z dwóch archiwów serwera), {percent} dysku pozostaje wolne, a każdy dziennik liczy się jako {size}. Nie ma jeszcze żadnych dzienników.',
  'settings.server.capacityNote':
    'Limit kont ({max}) jest wyższy niż to oszacowanie. Zanim liczba kont zbliży się do oszacowania, powiększ dysk („Rozmiar dysku”, poniżej) albo obniż DIARY_MAX_ACCOUNTS (zobacz podręcznik obsługi).',
  'settings.server.storage': 'Zapis na dysk',
  'settings.server.storageOk': 'Działa',
  'settings.server.storageFailed': 'Nie działa - zapis się nie udaje',
  'settings.server.storageAlert':
    'Serwer nie może teraz zapisywać zmian na dysku. Sprawdź wolne miejsce i dziennik (zobacz podręcznik obsługi).',
  'settings.server.lastSave': 'Ostatni udany zapis',
  'settings.server.noSaveYet': 'Brak od uruchomienia serwera',
  'settings.server.memory': 'Używana pamięć',
  'settings.server.gigabytes': '{value} GB',
  'settings.server.lastArchive': 'Ostatnie archiwum serwera',
  'settings.server.noArchive': 'Jeszcze brak',
  'settings.server.archiveDueNone': 'Nie ma jeszcze żadnego archiwum serwera. Przygotuj je poniżej i pobierz na swój komputer.',
  'settings.server.archiveDueOld': 'Ostatnie archiwum serwera ma ponad {days} dni. Przygotuj nowe poniżej i pobierz je na swój komputer.',
  'settings.server.archive.title': 'Archiwum serwera',
  'settings.server.archive.intro':
    'Zaszyfrowana kopia wszystkich danych z serwera, do odtworzenia go po awarii. Jest zapisywana na dysku serwera, który przechowuje 2 najnowsze; potem pobierasz ją na swój komputer poleceniem we własnym oknie PowerShell. Nigdy nie da się jej pobrać przez stronę ani aplikację.',
  'settings.server.archive.listTitle': 'Archiwa na serwerze',
  'settings.server.archive.created': 'Przygotowano',
  'settings.server.archive.size': 'Rozmiar',
  'settings.server.archive.download': 'Polecenie pobrania',
  'settings.server.archive.check': 'Polecenie sprawdzenia',
  'settings.server.archive.copyDownload': 'Kopiuj polecenie pobrania',
  'settings.server.archive.copyCheck': 'Kopiuj polecenie sprawdzenia',
  'settings.server.archive.copied': 'Polecenie zostało skopiowane.',
  'settings.server.archive.copyFailed': 'Nie udało się skopiować. Zaznacz polecenie i skopiuj je ręcznie.',
  'settings.server.archive.stepsTitle': 'Jak pobrać archiwum',
  'settings.server.archive.step.open': 'Na swoim komputerze otwórz PowerShell w folderze, w którym chcesz trzymać plik.',
  'settings.server.archive.step.download': 'Wklej polecenie pobrania i naciśnij Enter.',
  'settings.server.archive.step.check':
    'Wklej polecenie sprawdzenia i naciśnij Enter. Musi wypisać True; jeśli nie, pobierz plik jeszcze raz.',
  'settings.server.archive.step.keep':
    'Przechowuj plik offline (na przykład na dysku zewnętrznym), a hasło archiwum w innym bezpiecznym miejscu.',
  'settings.server.archive.prepare': 'Przygotuj archiwum serwera',
  'settings.server.archive.formTitle': 'Przygotowanie nowego archiwum',
  'settings.server.archive.password': 'Hasło do twojego konta',
  'settings.server.archive.passphrase': 'Hasło archiwum',
  'settings.server.archive.passphraseHint': 'Co najmniej {min} znaków. To nie jest hasło do konta - wybierz osobne i zapisz je.',
  'settings.server.archive.passphraseRepeat': 'Powtórz hasło archiwum',
  'settings.server.archive.passphraseWarning': 'Hasło archiwum jest potrzebne do jego odtworzenia i nie da się go odzyskać.',
  'settings.server.archive.passwordMissing': 'Podaj hasło do konta.',
  'settings.server.archive.passphraseShort': 'Hasło archiwum musi mieć co najmniej {min} znaków.',
  'settings.server.archive.passphraseLong': 'Hasło archiwum może mieć co najwyżej {max} znaków.',
  'settings.server.archive.passphraseMismatch': 'Podane hasła archiwum się różnią.',
  'settings.server.archive.submit': 'Przygotuj archiwum',
  'settings.server.archive.preparing': 'Trwa przygotowywanie archiwum. Może to potrwać minutę - nie zamykaj tej strony.',
  'settings.server.archive.ready': 'Archiwum {name} ({size}) jest gotowe. Pobierz je teraz poleceniem poniżej.',
  'settings.server.archive.busy': 'Właśnie trwa przygotowywanie archiwum.',
  'settings.server.archive.nextAt': 'Następne archiwum można przygotować od {time}.',
  // Deletion request by e-mail (src/pages/settings/DeletionRequest.tsx, docs/android-tasks/ADMIN-TOOL.md item 3): the card builds two commands and sends nothing
  'settings.server.deletion.title': 'Prośba o usunięcie przez e-mail',
  'settings.server.deletion.intro':
    'Dla osoby, która nie może się zalogować i prosi e-mailem o usunięcie swojego konta. Sama aplikacja nie może wyszukiwać ani usuwać kont: wpisz tu adres, a karta przygotuje dwa polecenia dla PowerShell na twoim komputerze, które działają tylko z twoim logowaniem do Fly. Nic, co tu wpiszesz, nie jest nigdzie wysyłane.',
  'settings.server.deletion.check': 'Sprawdź, czy prośba przyszła z adresu zarejestrowanego w koncie.',
  'settings.server.deletion.email': 'Adres e-mail osoby zgłaszającej prośbę',
  'settings.server.deletion.waiting': 'Polecenia pojawią się tutaj, gdy wpiszesz pełny adres e-mail.',
  'settings.server.deletion.encoded':
    'Ten adres zawiera znaki, które PowerShell by zmienił, więc polecenia przekazują go w postaci zakodowanej (b64:...); narzędzie go dekoduje.',
  'settings.server.deletion.find': 'Krok 1: znajdź konto',
  'settings.server.deletion.findHint':
    'Wklej je do PowerShell i naciśnij Enter. Niczego nie zmienia: pokazuje nazwę użytkownika konta, adres e-mail, datę rejestracji i rozmiar dziennika.',
  'settings.server.deletion.copyFind': 'Kopiuj polecenie wyszukiwania',
  'settings.server.deletion.username': 'Nazwa użytkownika pokazana przez polecenie wyszukiwania',
  'settings.server.deletion.usernameHint': 'Wpisz ją dokładnie tak, jak została pokazana; poniżej pojawi się wtedy polecenie usunięcia.',
  'settings.server.deletion.usernameInvalid':
    'To nie jest nazwa użytkownika: nazwa użytkownika ma od 3 do 32 liter, cyfr, kropek, łączników lub podkreśleń.',
  'settings.server.deletion.delete': 'Krok 2: usuń konto',
  'settings.server.deletion.deleteHint':
    'Uruchom je dopiero po sprawdzeniu adresu. Trwale usuwa konto i jego dziennik; tej operacji nie można cofnąć. Zanotuj w swoim rejestrze datę, którą wyświetli.',
  'settings.server.deletion.copyDelete': 'Kopiuj polecenie usunięcia',
  // Files on the Downloads page, the e-mail lines and Disk size in the Server card (ServerDownloads.tsx, ServerDisk.tsx)
  'settings.server.downloads.title': 'Pliki na stronie Pobieranie',
  'settings.server.downloads.intro':
    'Pliki instalacyjne, które strona Pobieranie w witrynie oferuje dla każdego systemu, od najnowszej wersji - te, które przyszły z aktualizacją serwera, i te, które zostały przesłane tutaj.',
  'settings.server.downloads.platform': 'System',
  'settings.server.downloads.platform.windows': 'Windows',
  'settings.server.downloads.platform.android': 'Android',
  'settings.server.downloads.platform.mac': 'Mac',
  'settings.server.downloads.version': 'Wersja',
  'settings.server.downloads.size': 'Rozmiar',
  'settings.server.downloads.date': 'Data',
  'settings.server.downloads.source': 'Pochodzenie',
  'settings.server.downloads.source.image': 'Przyszedł z aktualizacją serwera',
  'settings.server.downloads.source.uploaded': 'Przesłany',
  'settings.server.downloads.empty': 'Nie ma jeszcze pliku dla tego systemu.',
  'settings.server.downloads.remove': 'Usuń',
  'settings.server.downloads.removeName': 'Usuń wersję {version} dla {platform}',
  'settings.server.downloads.removeTitle': 'Usunąć wersję {version} dla {platform}?',
  'settings.server.downloads.removeUploaded': 'Plik {file} zostanie usunięty z serwera i strona Pobieranie przestanie go oferować.',
  'settings.server.downloads.removeImage':
    'Plik {file} przyszedł z aktualizacją serwera. Strona Pobieranie przestanie go oferować, także po kolejnych aktualizacjach serwera.',
  'settings.server.downloads.removeAgain': 'Później możesz ponownie opublikować tę wersję za pomocą „Opublikuj nową wersję”.',
  'settings.server.downloads.removed': 'Wersja {version} dla {platform} została usunięta ze strony Pobieranie.',
  'settings.server.downloads.removeLast':
    'To jedyny plik dla {platform}. Po jego usunięciu strona Pobieranie nie będzie oferować żadnego pliku instalacyjnego dla {platform}, dopóki nie opublikujesz nowego. Wersje usunięte wcześniej nie wrócą.',
  'settings.server.downloads.removedLast': 'Strona Pobieranie nie oferuje teraz żadnego pliku instalacyjnego dla {platform}, dopóki nie opublikujesz nowego.',
  'settings.server.downloads.emailNotConfigured':
    'Przy publikowaniu lub usuwaniu pliku nie jest wysyłany żaden e-mail: wysyłanie e-maili nie jest skonfigurowane (karta „E-mail do resetowania hasła”).',
  'settings.server.downloads.emailNoAddress':
    'Przy publikowaniu lub usuwaniu pliku nie jest wysyłany żaden e-mail: twoje konto nie ma adresu e-mail (Ustawienia > Konto).',
  'settings.server.downloads.publishTitle': 'Opublikuj nową wersję',
  'settings.server.downloads.publishIntro':
    'Serwer nadaje plikowi jego publiczną nazwę i sprawdza, czy to naprawdę plik instalacyjny dla wybranego systemu, zanim strona Pobieranie zacznie go oferować.',
  'settings.server.downloads.limits': 'Co najmniej {minMb} MB i co najwyżej {maxMb} MB na plik. Przesłane w ciągu ostatnich 24 godzin: {usedToday} z {perDay}.',
  'settings.server.downloads.versionHint': 'Trzy liczby oddzielone kropkami. Wstępnie wpisana jest wersja tej aplikacji ({version}).',
  'settings.server.downloads.file': 'Plik instalacyjny',
  'settings.server.downloads.fileHint': 'Plik {extension}.',
  'settings.server.downloads.fileMissing': 'Wybierz plik instalacyjny.',
  'settings.server.downloads.fileWrongType': 'Wybierz plik {extension} dla {platform}.',
  'settings.server.downloads.removeOlder': 'Usuń starsze wersje tego systemu',
  'settings.server.downloads.removeOlderHint': 'Gdy nowy plik zostanie opublikowany, strona Pobieranie przestanie oferować starsze wersje tego systemu.',
  'settings.server.downloads.upload': 'Prześlij',
  'settings.server.downloads.progress': 'Postęp przesyłania',
  'settings.server.downloads.uploading': 'Przesyłanie… {percent}',
  'settings.server.downloads.checking': 'Sprawdzanie pliku…',
  'settings.server.downloads.cancel': 'Anuluj przesyłanie',
  'settings.server.downloads.cancelled': 'Przesyłanie zostało anulowane. Nic nie zostało opublikowane.',
  'settings.server.downloads.interrupted': 'Przesyłanie zostało przerwane. Sprawdź połączenie i spróbuj ponownie.',
  'settings.server.downloads.passwordAgain': 'Aby spróbować ponownie, wpisz jeszcze raz hasło: każde przesłanie go wymaga.',
  'settings.server.downloads.busy': 'Właśnie trwa przesyłanie innego pliku.',
  'settings.server.downloads.published': 'Wersja {version} dla {platform} jest teraz na stronie Pobieranie.',
  'settings.server.downloads.removedOlder': 'Jednocześnie usunięte ze strony: {versions}.',
  'settings.server.email.sent': 'E-mail w tej sprawie został wysłany na adres twojego konta.',
  'settings.server.email.notConfigured': 'Nie wysłano e-maila w tej sprawie: wysyłanie e-maili nie jest skonfigurowane (karta „E-mail do resetowania hasła”).',
  'settings.server.email.noAddress': 'Nie wysłano e-maila w tej sprawie: twoje konto nie ma adresu e-mail (Ustawienia > Konto).',
  'settings.server.email.failed': 'Nie udało się wysłać e-maila w tej sprawie.',
  'settings.server.diskSize.title': 'Rozmiar dysku',
  'settings.server.diskSize.intro':
    'Dysk serwera przechowuje wszystkie dzienniki i archiwa serwera. Tutaj możesz go powiększyć: najpierw tworzona jest kopia zapasowa (snapshot) dysku, a potem dysk jest powiększany. Jeśli wysyłanie e-maili jest skonfigurowane, dostajesz e-mail o każdej zmianie.',
  'settings.server.diskSize.sizeNow': 'Obecny rozmiar',
  'settings.server.diskSize.used': 'Zajęte',
  'settings.server.diskSize.usedValue': '{used} z {total} ({percent})',
  'settings.server.diskSize.costNow': 'Obecny koszt miesięczny',
  'settings.server.diskSize.changesLeft': 'Pozostałe zmiany na dziś',
  'settings.server.diskSize.changesLeftValue': '{left} z {max}',
  'settings.server.diskSize.noChangesLeft': 'Dysk można zmienić co najwyżej {max, plural, one {# raz} few {# razy} many {# razy} other {# raza}} w ciągu 24 godzin, a teraz nie została już żadna zmiana.',
  'settings.server.diskSize.nextChangeAt': 'Następną zmianę można rozpocząć od {time}.',
  'settings.server.diskSize.atMax': 'Dysk ma już największy rozmiar, na jaki pozwala ten serwer ({max} GB).',
  'settings.server.diskSize.formTitle': 'Powiększ dysk',
  'settings.server.diskSize.newSize': 'Nowy rozmiar (GB)',
  'settings.server.diskSize.newSizeHint': 'Liczba całkowita od {min} do {max}.',
  'settings.server.diskSize.newSizeInvalid': 'Wpisz całkowitą liczbę GB od {min} do {max}.',
  'settings.server.diskSize.cost': 'Miesięczny koszt {size} GB: około {cost}.',
  'settings.server.diskSize.onlyGrow': 'Dysk można tylko powiększyć; nie da się go potem zmniejszyć.',
  'settings.server.diskSize.enlarge': 'Powiększ',
  'settings.server.diskSize.changeTitle': 'Powiększanie z {fromGb} GB do {toGb} GB',
  'settings.server.diskSize.changeStarted': 'Rozpoczęto {time}.',
  'settings.server.diskSize.step.snapshot': 'Kopia zapasowa (snapshot) dysku',
  'settings.server.diskSize.step.extend': 'Powiększanie dysku',
  'settings.server.diskSize.step.use': 'Serwer używa nowego rozmiaru',
  'settings.server.diskSize.stepState.done': 'gotowe',
  'settings.server.diskSize.stepState.current': 'w toku',
  'settings.server.diskSize.stepState.pending': 'jeszcze nie',
  'settings.server.diskSize.stepState.restart': 'po ponownym uruchomieniu',
  'settings.server.diskSize.stepLine': '{step}: {state}',
  'settings.server.diskSize.state.snapshot':
    'Trwa tworzenie kopii zapasowej (snapshot) dysku. Może to potrwać nawet godzinę; nic jeszcze nie zostało zmienione.',
  'settings.server.diskSize.state.extending': 'Kopia zapasowa jest gotowa. Trwa powiększanie dysku.',
  'settings.server.diskSize.state.waiting': 'Dysk został powiększony. Oczekiwanie, aż serwer zobaczy nowy rozmiar (najwyżej 2 minuty).',
  'settings.server.diskSize.state.needsRestart': 'Dysk został powiększony do {toGb} GB. Serwer zacznie używać nowego rozmiaru dopiero po ponownym uruchomieniu.',
  'settings.server.diskSize.state.restarting':
    'Trwa ponowne uruchamianie serwera. Aplikacja na chwilę traci połączenie; ta karta pyta dalej, aż serwer znów odpowie.',
  'settings.server.diskSize.state.done': 'Gotowe: dysk został powiększony z {fromGb} GB do {toGb} GB, a serwer używa nowego rozmiaru.',
  'settings.server.diskSize.state.failed': 'Powiększenie dysku z {fromGb} GB do {toGb} GB się nie udało.',
  'settings.server.diskSize.restartHint':
    'Serwer zatrzyma się na około minutę: w tym czasie wszyscy korzystający z dziennika tracą połączenie. Jeśli logowanie odbyło się bez opcji „Zapamiętaj mnie”, potem trzeba będzie zalogować się ponownie.',
  'settings.server.diskSize.restart': 'Uruchom ponownie serwer teraz',
  'settings.server.diskSize.notAnswering': 'Serwer w tej chwili nie odpowiada. Karta pyta dalej.',
  'settings.server.diskSize.setupCommand': 'Wiersz konfiguracji dla PowerShell',
  'settings.server.diskSize.setupHint':
    'Uruchom go raz w PowerShell na swoim komputerze. Tworzy klucz Fly.io potrzebny do powiększania dysku, ogranicza go, sprawdza i zapisuje na serwerze - od razu (serwer uruchamia się wtedy ponownie, co trwa około minuty) albo przy następnej aktualizacji serwera. Klucz może odczytywać aplikację, tworzyć kopie zapasowe tego dysku, powiększać go i zmieniać jego ustawienia oraz uruchamiać, zatrzymywać i ponownie uruchamiać serwer; nie może niczego usunąć. Ktoś, kto by go zdobył, mógłby powiększyć dysk ponad limit tej karty, co podnosi miesięczny rachunek.',
  'settings.server.diskSize.copySetup': 'Kopiuj wiersz konfiguracji',
  'settings.server.diskSize.historyTitle': 'Dotychczasowe zmiany',
  'settings.server.diskSize.historyItem': 'Z {fromGb} GB do {toGb} GB: {state} ({time})',
  'settings.server.diskSize.status.snapshot': 'tworzenie kopii zapasowej',
  'settings.server.diskSize.status.extending': 'powiększanie',
  'settings.server.diskSize.status.waiting': 'oczekiwanie na nowy rozmiar',
  'settings.server.diskSize.status.needsRestart': 'oczekiwanie na ponowne uruchomienie',
  'settings.server.diskSize.status.restarting': 'ponowne uruchamianie',
  'settings.server.diskSize.status.done': 'gotowe',
  'settings.server.diskSize.status.failed': 'nie udało się',
  // Required update (src/pages/settings/ServerAppUpdate.tsx, app version 1.1.0): the owner sets per platform the oldest version that may still be used. {version} = a version a.b.c, {platform} = Android, iPhone, Windows or Mac (never translated)
  'settings.server.update.title': 'Wymagana aktualizacja',
  'settings.server.update.intro': 'Tutaj decydujesz, od której wersji aplikację trzeba zaktualizować. Kto ma starszą wersję, widzi jeden ekran z prośbą o aktualizację i nie może kontynuować, dopóki jej nie zrobi.',
  'settings.server.update.warning': 'Włącz to dopiero wtedy, gdy sklep już oferuje nową wersję wszystkim. Jeśli włączysz to wcześniej, osoby ze starą wersją zostaną zablokowane i nie będą miały czego zainstalować.',
  'settings.server.update.offline': 'Bez połączenia aplikacja działa dalej; prośba o aktualizację pojawia się, gdy aplikacja połączy się z serwerem.',
  'settings.server.update.platform.android': 'Android',
  'settings.server.update.platform.ios': 'iPhone',
  'settings.server.update.platform.windows': 'Windows',
  'settings.server.update.platform.mac': 'Mac',
  'settings.server.update.versionLabel': 'Najstarsza wersja, której wciąż można używać',
  'settings.server.update.versionHint': 'Na przykład 1.1.0. Puste: aktualizacja nie jest wymagana.',
  'settings.server.update.newestHint': 'Najnowszy plik na stronie Pobieranie: {version}',
  'settings.server.update.stateOff': 'Aktualizacja nie jest wymagana',
  'settings.server.update.stateOn': 'Wersje starsze niż {version} muszą zostać zaktualizowane',
  'settings.server.update.save': 'Zapisz',
  'settings.server.update.saveFor': 'Zapisz regułę dla {platform}',
  'settings.server.update.turnOff': 'Wyłącz',
  'settings.server.update.turnOffFor': 'Wyłącz regułę dla {platform}',
  'settings.server.update.saved': 'Zapisano.',
  'settings.server.update.turnedOff': 'Wyłączono.',
  'settings.server.update.invalidVersion': 'Wpisz wersję, na przykład 1.1.0.',
  'settings.server.update.tooNew': 'Ta wersja jest nowsza niż wersja serwera ({version}). Nikt jej jeszcze nie ma.',
  'settings.server.update.tooOld': 'Najstarsza wersja, którą można tu ustawić, to {version}.',
  'settings.server.update.emailNotConfigured': 'Przy zmianie reguły nie jest wysyłany żaden e-mail: wysyłanie e-maili nie jest skonfigurowane (karta „E-mail do resetowania hasła”).',
  'settings.server.update.emailNoAddress': 'Przy zmianie reguły nie jest wysyłany żaden e-mail: twoje konto nie ma adresu e-mail (Ustawienia > Konto).',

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
  'settings.server.siteMoved': 'Pliki strony Pobieranie są teraz na karcie „Witryna”.',
  'settings.site.title': 'Witryna',
  'settings.site.intro':
    'Witryna Your Personal Diary: podany w niej adres e-mail, miejsce, dokąd trafiają wiadomości z jej formularza „Skontaktuj się z nami”, oraz pliki jej strony Pobieranie. Tę kartę widzisz tylko ty jako właściciel.',
  'settings.site.refreshed': 'Dane witryny zostały odświeżone.',
  // The "Contact us" form: where its messages arrive now
  'settings.site.contact.title': 'Formularz „Skontaktuj się z nami”',
  'settings.site.contact.arrivesAt': 'Wiadomości z tego formularza trafiają na adres: {address}',
  'settings.site.contact.isPublished': 'To adres podany w witrynie.',
  'settings.site.contact.isOwn': 'To adres wybrany przez ciebie {date}.',
  'settings.site.contact.none':
    'Nie ustawiono żadnego adresu, więc formularz nie może dostarczać wiadomości: każdy, kto wyśle wiadomość, widzi stronę z informacją, że nie została wysłana.',
  'settings.site.contact.savedUnreadable':
    'Nie udało się odczytać na serwerze wybranego przez ciebie adresu, więc wiadomości z tego formularza trafiają na adres podany w witrynie. Aby znów używać swojego adresu, zmień go tutaj.',
  'settings.site.contact.onlyFormNow':
    'Trafiają tam tylko wiadomości z tego formularza. Witryna, polityka prywatności i warunki korzystania nadal pokazują adres podany w witrynie: {published}',
  'settings.site.contact.keepReading':
    'Wiadomości od osób, które piszą bezpośrednio na tamten adres - na przykład w sprawie usunięcia konta albo z pytaniem o prywatność - nadal tam trafiają, więc czytaj też tamtą skrzynkę.',
  'settings.site.contact.sendingOff':
    'Formularz nie może teraz wysyłać wiadomości: wysyłanie e-maili nie jest skonfigurowane (karta „E-mail do resetowania hasła”). Dopóki nie zostanie skonfigurowane, każdy, kto wyśle wiadomość, widzi stronę z informacją, że nie została wysłana, a adresu nie można zmienić.',
  'settings.site.contact.formOff':
    'Formularz jest wyłączony na tym serwerze: każdy, kto wyśle wiadomość, widzi stronę z informacją, że nie została wysłana, i nic nie jest wysyłane. Włącza się go z powrotem na samym serwerze (DIARY_CONTACT_FORM; zobacz podręcznik obsługi).',
  'settings.site.contact.olderServer': 'Zmiana adresu tego formularza wymaga nowszej wersji serwera.',
  'settings.site.contact.noAddress':
    'Twoje konto nie ma adresu e-mail (Ustawienia > Konto), więc e-mail o zmianie trafia tylko na pierwotny adres witryny.',
  // A new address: the form that sends a code to it
  'settings.site.contact.change': 'Zmień adres formularza',
  'settings.site.contact.formTitle': 'Nowy adres formularza',
  'settings.site.contact.onlyFormNew':
    'Na nowy adres będą trafiać tylko wiadomości z tego formularza. Witryna, polityka prywatności i warunki korzystania nadal będą pokazywać adres podany w witrynie: {published}',
  'settings.site.contact.newAddress': 'Nowy adres',
  'settings.site.contact.newAddressHint':
    'Tylko adres Gmail (kończący się na @gmail.com). Zostanie na niego wysłany kod, a wiadomości zaczną tam trafiać dopiero wtedy, gdy wpiszesz tutaj ten kod.',
  'settings.site.contact.duty':
    'Wybierz skrzynkę Gmail, którą czytasz tylko ty, i nie przekazuj jej poczty do innego dostawcy: polityka prywatności obiecuje to osobom, które piszą. Wiadomości, które już dotarły, zostają tam, gdzie są; odpowiadaj na nie stamtąd.',
  'settings.site.contact.repeat': 'Powtórz nowy adres',
  'settings.site.contact.mismatch': 'Podane adresy się różnią.',
  'settings.site.contact.invalid': 'Wpisz prawidłowy adres e-mail, na przykład name@gmail.com.',
  'settings.site.contact.latinOnly':
    'Adres e-mail może zawierać tylko litery łacińskie bez polskich znaków, cyfry i kilka symboli. Sprawdź, czy klawiatura jest ustawiona na angielski.',
  'settings.site.contact.notGmail':
    'Można tu użyć tylko adresu Gmail: polityka prywatności mówi, że skrzynka witryny jest skrzynką Gmail. Inny dostawca wymaga najpierw zmiany polityki prywatności, w nowej wersji witryny.',
  'settings.site.contact.sameAsNow': 'Wiadomości z tego formularza już trafiają na ten adres.',
  'settings.site.contact.noticeHint':
    'Po każdej zmianie e-mail w tej sprawie trafia na adres twojego konta i na pierwotny adres witryny.',
  'settings.site.contact.sendCode': 'Wyślij kod na nowy adres',
  'settings.site.contact.cancelled': 'Nic nie zostało zmienione.',
  'settings.site.contact.codeFailed': 'Nie udało się wysłać kodu, więc nic się nie zmieniło. {message}',
  // The change that waits for its code (on every device of the owner)
  'settings.site.contact.pendingTitle': 'Potwierdź nowy adres',
  'settings.site.contact.codeSent': 'Kod został wysłany na nowy adres: {address}',
  'settings.site.contact.codeUntil': 'Wpisz go tutaj do godziny {time}. Dopóki tego nie zrobisz, wiadomości nadal trafiają na adres podany wyżej.',
  'settings.site.contact.noMail':
    'Po kilku minutach nadal nie ma e-maila? Sprawdź też folder spamu. Jeśli adres jest błędny, wybierz „Anuluj zmianę” i zacznij od nowa.',
  'settings.site.contact.pendingNotYou':
    'Ta zmiana nie pochodzi od ciebie? Wybierz „Anuluj zmianę” i zmień hasło (Ustawienia > Konto).',
  'settings.site.contact.resend': 'Wyślij kod ponownie',
  'settings.site.contact.resent': 'Ten sam kod został wysłany ponownie. Działa do godziny {time}.',
  'settings.site.contact.cancelChange': 'Anuluj zmianę',
  'settings.site.contact.changeCancelled': 'Zmiana została anulowana. Wiadomości nadal trafiają na adres podany wyżej.',
  // Results (each followed by the outcome of the e-mail about it: settings.server.email.*, or
  // settings.site.contact.noAddress when the account has no e-mail address and the copy went to the original address
  // of the website)
  'settings.site.contact.changed': 'Gotowe: wiadomości z tego formularza trafiają teraz na adres {address}.',
  'settings.site.contact.checkIt': 'Aby sprawdzić, czy to działa, wyślij sobie wiadomość przez formularz „Skontaktuj się z nami” w witrynie.',
  'settings.site.contact.publishedTyped':
    'To adres podany w witrynie, więc kod nie był potrzebny: wiadomości z tego formularza znów tam trafiają.',
  // Set the form back to the address written on the website (a confirmation dialog with the account password). The
  // two names differ from the buttons of the address written on the website (settings.site.shown.change and .back):
  // both parts are in one card, and a list of buttons reads them side by side.
  'settings.site.contact.back': 'Przywróć formularz do adresu z witryny',
  'settings.site.contact.backTitle': 'Przywrócić formularz do adresu z witryny?',
  'settings.site.contact.backMessage': 'Wiadomości z tego formularza znów będą trafiać na adres podany w witrynie: {published}',
  'settings.site.contact.backConfirm': 'Wróć',
  'settings.site.contact.backDone': 'Gotowe: wiadomości z tego formularza znów trafiają na adres podany w witrynie: {published}',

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
  'settings.owner.intro': 'Ustawienia serwera dziennika i jego witryny. Tę stronę widzisz tylko ty jako właściciel.',
  'settings.owner.loadFailed': 'Nie udało się odczytać danych serwera dziennika.',
  'settings.owner.notOwnerNow':
    'Serwer dziennika nie uznaje teraz tego konta za swojego właściciela, więc nie ma tu nic do pokazania. Właściciela ustawia się na samym serwerze (DIARY_OWNER_ID).',
  'settings.ownerPointer.text':
    'Karty „E-mail do resetowania hasła”, „Witryna”, „Domena” i „Serwer” znajdują się na stronie „Ustawienia właściciela”, którą widzisz tylko ty. W menu jest ona tuż po pozycji „Ustawienia”.',
  'settings.ownerPointer.open': 'Otwórz Ustawienia właściciela',
  // The Website card: the address written on the website (src/pages/settings/SiteShown.tsx), the first part of the
  // card. "The address written on the website" is the phrase of the card's other part (settings.site.contact.*); "the
  // original address" is the one the release wrote into the pages. Keep {published}, {original} and {address} (e-mail
  // addresses, shown left to right) at the end, after a colon. {time} = a clock time on the device.
  // settings.site.contact.otherWaiting is shown in the part of the "Contact us" form. Reused in this part:
  // settings.site.contact.isOwn, .newAddress, .repeat, .mismatch, .invalid, .latinOnly, .duty, .sendCode,
  // .pendingTitle, .codeSent, .noMail, .resend, .resent, .cancelChange, .backConfirm, and settings.server.email.*.
  'settings.site.shown.title': 'Adres podany w witrynie',
  'settings.site.shown.now': 'Witryna pokazuje ten adres: {published}',
  'settings.site.shown.isOriginal': 'To pierwotny adres witryny.',
  'settings.site.shown.where':
    'Jest podany na stronach witryny, na stronie z informacją, że wiadomość nie została wysłana, a także w polityce prywatności, w warunkach korzystania, na stronie pomocy i na stronie usuwania konta, we wszystkich 20 językach.',
  'settings.site.shown.storesKeep':
    'Strony aplikacji w Google Play i w Microsoft Store nadal pokazują pierwotny adres, dopóki nie zmienisz go tam samodzielnie: {original}',
  'settings.site.shown.keepReading':
    'Czytaj też nadal pierwotną skrzynkę: osoby, które wcześniej na nią pisały, mogą napisać na nią ponownie, a przy każdej zmianie tych adresów trafia tam e-mail w tej sprawie.',
  'settings.site.shown.unreadable':
    'Nie udało się odczytać na serwerze adresu wybranego przez ciebie dla witryny, więc witryna pokazuje swój pierwotny adres. Aby znów pokazywać swój adres, zmień go tutaj.',
  'settings.site.shown.unavailable':
    'Na tym serwerze nie można zmienić adresu podanego w witrynie: jej strony nie zawierają pierwotnego adresu (zobacz podręcznik obsługi).',
  'settings.site.shown.sendingOff':
    'Nowy adres wymaga kodu wysyłanego e-mailem, a wysyłanie e-maili nie jest skonfigurowane (karta „E-mail do resetowania hasła”). „Wróć do pierwotnego adresu” nadal działa.',
  'settings.site.shown.otherWaiting':
    'Zmiana adresu formularza „Skontaktuj się z nami” czeka na swój kod. Aby zmienić adres podany w witrynie, najpierw potwierdź albo anuluj tamtą zmianę.',
  // Shown in the part of the "Contact us" form while a change of the address written on the website waits for its code
  'settings.site.contact.otherWaiting':
    'Zmiana adresu podanego w witrynie czeka na swój kod. Aby zmienić adres tego formularza, najpierw potwierdź albo anuluj tamtą zmianę.',
  // Shown in either part of the card in place of its "Change" button while the change form of the other part is open
  // (the card opens one form at a time); the button comes back when that form closes
  'settings.site.otherFormOpen': 'Na tej karcie jest otwarta inna zmiana. Najpierw ją dokończ albo anuluj.',
  'settings.site.shown.change': 'Zmień adres podany w witrynie',
  'settings.site.shown.formTitle': 'Nowy adres witryny',
  'settings.site.shown.hint':
    'Tylko adres Gmail, a przed „@” tylko litery łacińskie bez polskich znaków, cyfry i kropki. Zostanie na niego wysłany kod, a witryna pokaże ten adres dopiero wtedy, gdy wpiszesz tutaj ten kod.',
  'settings.site.shown.formFollows': 'Wiadomości z formularza „Skontaktuj się z nami” też będą trafiać na nowy adres.',
  'settings.site.shown.formStays': 'Wiadomości z formularza „Skontaktuj się z nami” nadal trafiają na adres wybrany przez ciebie dla formularza: {address}',
  'settings.site.shown.notGmailName':
    'Przed „@” adres Gmail zawiera tylko litery łacińskie bez polskich znaków, cyfry i kropki, bez dwóch kropek z rzędu i bez kropki na początku ani na końcu.',
  'settings.site.shown.sameAsNow': 'Witryna już pokazuje ten adres.',
  'settings.site.shown.codeUntil': 'Wpisz go tutaj do godziny {time}. Dopóki tego nie zrobisz, witryna nadal pokazuje adres podany wyżej.',
  'settings.site.shown.changeCancelled': 'Zmiana została anulowana. Witryna nadal pokazuje adres podany wyżej.',
  // Results (each followed by the outcome of the e-mail about it, as in the part of the form)
  'settings.site.shown.changed': 'Gotowe: witryna pokazuje teraz ten adres: {address}',
  'settings.site.shown.changedForm': 'Wiadomości z formularza „Skontaktuj się z nami” też tam trafiają.',
  'settings.site.shown.changedFormStays': 'Wiadomości z formularza „Skontaktuj się z nami” nadal trafiają na adres wybrany przez ciebie dla formularza: {address}',
  'settings.site.shown.checkIt': 'Aby to zobaczyć, otwórz ponownie stronę witryny, na przykład politykę prywatności: jest tam podany nowy adres.',
  'settings.site.shown.originalTyped': 'To pierwotny adres witryny, więc kod nie był potrzebny: witryna znów go pokazuje.',
  // Back to the original address (a confirmation dialog with the account password; its button is settings.site.contact.backConfirm)
  'settings.site.shown.back': 'Wróć do pierwotnego adresu',
  'settings.site.shown.backTitle': 'Wrócić do pierwotnego adresu?',
  'settings.site.shown.backMessage': 'Witryna znów będzie pokazywać swój pierwotny adres: {original}',
  'settings.site.shown.backFormFollows': 'Wiadomości z formularza „Skontaktuj się z nami” też znów będą tam trafiać.',
  'settings.site.shown.backDone': 'Gotowe: witryna znów pokazuje swój pierwotny adres: {original}',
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
  'settings.domain.title': 'Domena',
  'settings.domain.intro':
    'Własny adres witryny, na przykład yourpersonaldiary.app. Aplikacje i e-maile nadal używają adresu serwera: {host}',
  'settings.domain.olderServer': 'Podłączenie domeny wymaga nowszej wersji serwera.',
  'settings.domain.notOnFly': 'Ten serwer nie działa w Fly.io, więc nie można podłączyć domeny z aplikacji.',
  'settings.domain.key.missing': 'Serwer nie ma jeszcze klucza domeny. Utwórz go za pomocą wiersza poniżej; ta karta sama pokaże potem następny krok.',
  'settings.domain.key.invalid': 'Klucz domeny zapisany na serwerze nie jest prawidłowym kluczem Fly.io. Utwórz go ponownie za pomocą wiersza poniżej.',
  'settings.domain.key.refused': 'Fly.io odrzuciło klucz domeny: mógł zostać unieważniony albo wygasnąć. Utwórz go ponownie za pomocą wiersza poniżej.',
  // The group label, the Copy button and the description of the set-up line (its own, not the disk part's)
  'settings.domain.key.setupCommand': 'Wiersz konfiguracji klucza domeny',
  'settings.domain.key.copySetup': 'Kopiuj wiersz klucza domeny',
  'settings.domain.key.hint':
    'Uruchom go raz w PowerShell na swoim komputerze. Serwer uruchomi się wtedy ponownie, co trwa około minuty, a ta karta sama pokaże następny krok.',
  // A paragraph after the set-up line
  'settings.domain.key.risk':
    'Wiersz tworzy klucz Fly.io, ogranicza go, sprawdza i zapisuje na serwerze. Klucz może odczytywać aplikację oraz dodawać, sprawdzać i usuwać jej certyfikaty bezpieczeństwa; według testów przeprowadzonych w Fly.io nie może zmienić niczego innego. Ktoś, kto by go zdobył, mógłby usunąć certyfikaty twojej domeny (domena przestaje wtedy działać, dopóki nie zostanie ponownie podłączona) albo dodać certyfikaty dla innych nazw: pierwszych dziesięć na twoim koncie Fly.io jest bezpłatnych; każdy kolejny kosztuje 0,10 dolara amerykańskiego miesięcznie, a certyfikat wieloznaczny (wildcard) 1 dolara amerykańskiego miesięcznie, bez ograniczenia ich liczby.',
  // Announced (politely) when the key became ready while the card was open
  'settings.domain.key.readyNow': 'Klucz domeny jest gotowy.',
  // The form that connects a domain
  'settings.domain.connectTitle': 'Podłączanie domeny',
  'settings.domain.before':
    'Najpierw kup domenę w Cloudflare (Domain Registration) i sprawdź tam, czy automatyczne odnawianie jest włączone. Potem wpisz tutaj jej nazwę.',
  'settings.domain.name': 'Nazwa domeny',
  'settings.domain.nameHint': 'Bez https:// i bez www, na przykład yourpersonaldiary.app',
  'settings.domain.www': 'Także z www na początku',
  'settings.domain.connect': 'Podłącz domenę',
  'settings.domain.error.empty': 'Wpisz nazwę domeny.',
  'settings.domain.error.latinOnly': 'Nazwa domeny może zawierać tylko litery łacińskie bez polskich znaków, cyfry, kropki i łączniki. Sprawdź, czy klawiatura jest ustawiona na angielski.',
  'settings.domain.error.bad': 'To nie jest prawidłowa nazwa domeny. Porównaj ją z kupioną nazwą.',
  'settings.domain.error.oneWord': 'Nazwa domeny ma co najmniej dwie części oddzielone kropką, na przykład yourpersonaldiary.app',
  'settings.domain.error.ip': 'Wpisz nazwę domeny, a nie adres liczbowy.',
  'settings.domain.error.ours': 'Ta nazwa należy już do serwera albo nie można jej kupić. Wpisz kupioną domenę.',
  'settings.domain.error.wildcard': 'Nie można tu podłączyć nazwy z *. Wpisz samą domenę.',
  // Announced (politely) when the name typed was cleaned (a scheme, a path, a trailing dot or "www." removed)
  'settings.domain.note.cleaned': 'Używana jest tylko nazwa domeny: {name}',
  // Step 1: the records. connectedNow is only announced (politely): after Connect, once the focus is on the step-1
  // heading, or when the records arrive later.
  'settings.domain.connectedNow': 'Fly.io zna teraz twoją domenę. Następny krok: dodaj w Cloudflare poniższe rekordy.',
  'settings.domain.wwwFailed': 'Fly.io nie przyjęło jeszcze nazwy z www. Za kilka minut wybierz „Sprawdź teraz”, aby spróbować ponownie.',
  'settings.domain.step1Title': 'Krok 1: dodaj te rekordy w Cloudflare',
  'settings.domain.step1Intro':
    'W Cloudflare otwórz swoją domenę, potem DNS, potem Records. Dla każdego rekordu poniżej wybierz „Add record”, wypełnij każde pole tak, jak pokazano tutaj - w Proxy status musi być DNS only - i wybierz Save. Każda wartość ma własny przycisk kopiowania.',
  // Shown in step 1 in place of the list while Fly.io has not given the records yet; after a Connect whose answer has
  // no records it is also announced (politely) in place of connectedNow
  'settings.domain.recordsPending': 'Fly.io nie podało jeszcze rekordów. Karta sama pyta ponownie i pokaże je tutaj.',
  // The heading of each record group, and the names of its rows (the values of Proxy status and TTL are "DNS only" and
  // "Auto", in English)
  'settings.domain.record.label': 'Rekord {n} z {count}',
  'settings.domain.record.type': 'Typ (Type)',
  'settings.domain.record.name': 'Nazwa (Name)',
  'settings.domain.record.apex': '@ oznacza samą domenę: wpisz @ tak, jak jest.',
  'settings.domain.record.ipv4': 'Adres IPv4 (IPv4 address)',
  'settings.domain.record.ipv6': 'Adres IPv6 (IPv6 address)',
  'settings.domain.record.target': 'Cel (Target)',
  'settings.domain.record.copyName': 'Kopiuj nazwę rekordu {n}',
  'settings.domain.record.copyValue': 'Kopiuj wartość rekordu {n}',
  'settings.domain.record.proxy': 'Stan proxy (Proxy status)',
  'settings.domain.record.ttl': 'TTL',
  'settings.domain.dnsOnly': 'Sprawdź w każdym rekordzie, czy w Proxy status jest DNS only, a nie Proxied.',
  // A button after the list: the records as the lines of a zone file, for Cloudflare's Import
  'settings.domain.copyZone': 'Kopiuj rekordy jako plik strefy',
  // Step 2: the certificate and the state of each name
  'settings.domain.step2Title': 'Krok 2: poczekaj na certyfikat bezpieczeństwa',
  'settings.domain.step2Intro':
    'Po zapisaniu rekordów wybierz „Sprawdź teraz”. Uzyskanie certyfikatów trwa zwykle kilka minut; dopóki ta karta jest otwarta, sama śledzi ich stan i ogłasza każdą zmianę.',
  // Announced only (a name, then its new state)
  'settings.domain.status.announce': '{name}: {state}',
  'settings.domain.state.waitingDns': 'Czekanie na rekordy. Po ich zapisaniu wybierz „Sprawdź teraz”.',
  'settings.domain.state.proxied':
    'Nazwa nie wskazuje jeszcze na serwer. W Cloudflare ustaw Proxy status każdego rekordu tej nazwy na DNS only, a nie Proxied, i porównaj jego wartość z wartością pokazaną tutaj.',
  'settings.domain.state.wrongAddress': 'Nazwa wskazuje na inny adres. Porównaj każdy rekord tej nazwy z wartościami pokazanymi tutaj.',
  'settings.domain.state.missingAaaa': 'Brakuje rekordu AAAA. Fly.io potrzebuje go, aby sprawdzić, że domena należy do ciebie.',
  'settings.domain.state.issuing': 'Rekordy są prawidłowe. Fly.io uzyskuje certyfikat bezpieczeństwa, zwykle w ciągu kilku minut.',
  'settings.domain.state.ready': 'Gotowe: nazwa działa z HTTPS.',
  'settings.domain.state.rateLimited': 'Let’s Encrypt, który wystawia certyfikat, poprosił o odczekanie do {time}. Nie musisz nic robić: Fly.io samo spróbuje ponownie.',
  'settings.domain.state.stalled':
    'Trwa to dłużej niż zwykle. Sprawdź rekordy w Cloudflare i to, czy ich Proxy status to DNS only; jeśli jutro nadal nie będzie gotowe, zobacz podręcznik obsługi.',
  'settings.domain.state.caa': 'Rekord CAA w Cloudflare nie zezwala na Let’s Encrypt. Usuń ten rekord albo dodaj do niego letsencrypt.org.',
  // Fly.io's own English sentence follows (lang="en")
  'settings.domain.state.flyProblem': 'Fly.io zgłasza problem z tą nazwą. Poniżej jego własne słowa, po angielsku.',
  'settings.domain.state.notApex':
    'Ta nazwa jest częścią większej domeny, więc jej rekordy wymagałyby innej nazwy niż @. Ta karta podłącza tylko całe domeny: usuń ją i wpisz kupioną domenę.',
  'settings.domain.state.notAtFly': 'Fly.io nie zna tej nazwy. Wybierz „Sprawdź teraz”, aby dodać ją ponownie.',
  'settings.domain.checkedAt': 'Ostatnie sprawdzenie: {time}.',
  'settings.domain.checkNow': 'Sprawdź teraz',
  // Announced (politely)
  'settings.domain.checkWait': 'Fly.io będzie można znów zapytać o tę domenę od {time}.',
  'settings.domain.noChange': 'Sprawdzono: nic się nie zmieniło.',
  // Ready ({time} of reached: a hint only, with its date when it is not today)
  'settings.domain.works': 'Twoja domena działa: {address}',
  'settings.domain.copyAddress': 'Kopiuj adres',
  'settings.domain.reached': 'Wizyta przez twoją domenę dotarła do serwera: {time}.',
  'settings.domain.rootNote': 'Ten adres otwiera witrynę. Aplikacje i e-maile nadal używają adresu serwera.',
  // Removal (a confirmation dialog with the account password)
  'settings.domain.remove': 'Usuń domenę',
  'settings.domain.removeTitle': 'Usunąć domenę?',
  'settings.domain.removeMessage': 'Serwer przestanie odpowiadać pod tą domeną, a jej certyfikaty w Fly.io zostaną usunięte: {domain}',
  'settings.domain.removeNote':
    'Domena pozostaje twoja w Cloudflare. Podłączenie tej samej nazwy więcej niż pięć razy w ciągu tygodnia może opóźnić jej certyfikat o kilka dni.',
  'settings.domain.removeConfirm': 'Usuń',
  'settings.domain.removed':
    'Gotowe: domena została usunięta. Teraz usuń jej rekordy w Cloudflare (DNS > Records), aby nazwa nie mogła później prowadzić do adresu, którego serwer już nie ma.',
  'settings.domain.removedFlyKept':
    'Gotowe: serwer nie odpowiada już pod tą domeną. Nie udało się połączyć z Fly.io, aby usunąć jej certyfikaty; nic nie kosztują i można je usunąć później w panelu Fly.io. Teraz usuń rekordy domeny w Cloudflare (DNS > Records), aby nazwa nie mogła później prowadzić do adresu, którego serwer już nie ma.',
  // Trouble (notAnswering is announced politely while the server restarts: the card keeps its last view)
  'settings.domain.notAnswering': 'Serwer w tej chwili nie odpowiada; karta pyta dalej.',
  'settings.domain.flyUnavailable': 'Fly.io nie odpowiedziało, więc poniższy stan może być nieaktualny. Karta pyta dalej.',
  'settings.domain.flyChanged':
    'Fly.io odpowiedziało w sposób, którego ten serwer nie zna, więc karta nie może teraz dodawać ani usuwać certyfikatów. Działająca domena nadal działa (zobacz podręcznik obsługi).',
};
export default messages;
