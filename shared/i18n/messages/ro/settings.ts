/** ro - settings messages. Keys are prefixed 'settings.'; see shared/i18n/index.ts for the syntax. */
// "Server log" is "log-ul serverului" here, so it is never confused with "jurnal" (the diary itself).
const messages: Record<string, string> = {
  // Language card (src/pages/settings/LanguageSection.tsx, src/context/LanguageContext.tsx)
  'settings.language.title': 'Limbă',
  'settings.language.label': 'Limba interfeței',
  'settings.language.hint':
    'Întregul jurnal trece imediat la limba aleasă. Înainte de conectare, alegerea este păstrată pe acest dispozitiv; după conectare, este salvată în contul tău.',
  'settings.language.changed': 'Limba a fost actualizată: {language}',
  'settings.language.saveFailed': 'Limba a fost schimbată pe acest dispozitiv, dar salvarea ei în cont nu a reușit.',

  // Page titles (src/pages/SettingsPage.tsx, BackupPage.tsx)
  'settings.title': 'Setări',
  'settings.backup.pageTitle': 'Backup, restaurare și export',
  'settings.actionCancelled': 'Operațiunea a fost anulată.',

  // Account card (src/pages/settings/AccountSection.tsx, ProfileEditor.tsx, ChangePasswordDialog.tsx)
  'settings.account.title': 'Cont',
  'settings.account.anonymousText':
    'Setările pentru cont, securitate, mementouri și date sunt disponibile după conectare. Preferințele de afișare sunt păstrate pe acest dispozitiv chiar și fără cont.',
  'settings.account.setEmail': 'Setează',
  'settings.account.setEmailTitle': 'Setează adresa de e-mail',
  'settings.account.emailSaved': 'Adresa de e-mail a fost salvată.',
  'settings.account.editDetails': 'Editează datele',
  'settings.account.editDetailsHint': 'Prenumele este folosit și în salutul din partea de sus a jurnalului.',
  'settings.account.emailPassword': 'Parola contului tău',
  'settings.account.emailPasswordHint': 'Necesară pentru a schimba adresa de e-mail, deoarece e-mailurile pentru resetarea parolei sunt trimise la ea.',
  'settings.account.profileSaved': 'Datele tale au fost salvate.',
  'settings.account.noChanges': 'Nu a fost modificat nimic.',
  'settings.account.changePassword': 'Schimbă parola',
  'settings.account.logout': 'Deconectare',
  'settings.account.logoutQuestion': 'Te deconectezi de la jurnal? Ca să revii, va trebui să introduci numele de utilizator și parola.',
  'settings.account.oldPassword': 'Parola veche',
  'settings.account.newPassword': 'Parola nouă',
  'settings.account.confirmNewPassword': 'Confirmă parola nouă',
  'settings.account.newPasswordHint': '{min, plural, one {Cel puțin # caracter} few {Cel puțin # caractere} other {Cel puțin # de caractere}}, cu litere și cifre',
  'settings.account.passwordChanged': 'Parola a fost schimbată cu succes',
  'settings.account.wrongOldPassword': 'Parola veche este greșită. Încearcă din nou.',
  'settings.account.passwordChangeHint': 'Schimbarea parolei recriptează jurnalul și deconectează toate celelalte dispozitive.',
  // Account ID row (hosted server only): the server owner copies it to turn the owner cards on.
  'settings.account.accountId': 'ID-ul contului',
  'settings.account.copyAccountId': 'Copiază ID-ul contului',
  'settings.account.accountIdCopied': 'ID-ul contului a fost copiat',
  'settings.account.accountIdCopyFailed': 'Copierea nu a reușit. Selectează ID-ul contului și copiază-l manual.',
  'settings.account.accountIdHint': 'Doar proprietarul serverului are nevoie de el, ca să activeze secțiunile proprietarului.',

  // Connected devices (src/pages/settings/SessionsList.tsx)
  'settings.devices.title': 'Dispozitive conectate',
  'settings.devices.hint': 'Toate dispozitivele conectate în acest moment la acest cont. Deconectarea unui dispozitiv îi încheie imediat sesiunea.',
  'settings.devices.current': 'Dispozitivul curent',
  'settings.devices.remembered': 'Ține-mă minte',
  'settings.devices.unknown': 'Dispozitiv fără nume',
  'settings.devices.connectedAt': 'Conectat',
  'settings.devices.lastSeen': 'Ultima activitate',
  'settings.devices.revoke': 'Deconectează',
  'settings.devices.revokeName': 'Deconectează {device}',
  'settings.devices.none': 'Niciun dispozitiv conectat.',
  'settings.devices.revoked': 'Dispozitivul „{device}” a fost deconectat.',

  // Display card (src/pages/settings/DisplaySection.tsx)
  'settings.display.title': 'Afișare',
  'settings.display.theme': 'Temă',
  'settings.display.themeOption.system': 'Ca în sistem',
  'settings.display.themeOption.light': 'Luminoasă',
  'settings.display.themeOption.dark': 'Întunecată',
  'settings.display.themeOption.highContrast': 'Contrast ridicat',
  'settings.display.themeChanged': 'Tema a fost actualizată: {label}',
  'settings.display.fontScale': 'Dimensiunea textului',
  'settings.display.fontScaleOption.small': 'Mic ({percent}%)',
  'settings.display.fontScaleOption.normal': 'Normal ({percent}%)',
  'settings.display.fontScaleOption.large': 'Mare ({percent}%)',
  'settings.display.fontScaleOption.veryLarge': 'Foarte mare ({percent}%)',
  'settings.display.fontScaleOption.huge': 'Uriaș ({percent}%)',
  'settings.display.fontScaleOption.custom': 'Personalizat ({percent}%)',
  'settings.display.fontScaleChanged': 'Dimensiunea textului a fost actualizată: {label}',
  'settings.display.reduceMotion': 'Reducerea animațiilor',
  'settings.display.reduceMotionHint': 'Dezactivează animațiile și tranzițiile din interfață.',
  'settings.display.reduceMotionOn': 'Reducerea animațiilor a fost activată.',
  'settings.display.reduceMotionOff': 'Reducerea animațiilor a fost dezactivată.',
  'settings.display.firstDayOfWeek': 'Prima zi a săptămânii',
  'settings.display.sunday': 'Duminică',
  'settings.display.monday': 'Luni',
  'settings.display.firstDayChanged': 'Prima zi a săptămânii a fost actualizată: {label}.',
  'settings.display.anonymousHint': 'Preferințele sunt păstrate în acest browser. După conectare, sunt salvate în contul tău.',

  // Security card (src/pages/settings/SecuritySection.tsx)
  'settings.security.title': 'Securitate',
  'settings.security.autoLock': 'Blocare automată după inactivitate',
  'settings.security.autoLockHint': 'După timpul ales, jurnalul afișează un ecran de blocare și cere parola. Rămâi conectat.',
  'settings.security.autoLockOff': 'Dezactivată',
  'settings.security.autoLockChanged': 'Blocare automată: {label}',
  'settings.security.lockNow': 'Blochează acum',
  'settings.security.lockNowHint': 'Poți bloca oricând și cu Ctrl+L.',

  // Reminders card (src/pages/settings/RemindersSection.tsx)
  'settings.reminders.title': 'Mementouri',
  'settings.reminders.enabled': 'Afișează mementourile',
  'settings.reminders.hint': 'Mementourile sunt doar notificări locale – pe computer sau în browserul în care este deschis jurnalul. Nu se trimite nimic în afară.',
  'settings.reminders.hintPhone': 'Pe acest telefon, mementoul sosește ca notificare, chiar și cu aplicația închisă. Mementourile sunt create chiar pe telefon; nu se trimite nimic în afară.',
  'settings.reminders.explanation': 'Ora mementoului unui obicei se stabilește pe pagina Obiceiuri, iar mementoul unui eveniment, în evenimentul însuși, în calendar. Cât timp această opțiune este dezactivată, nu se afișează niciun memento.',
  'settings.reminders.on': 'Mementourile au fost activate.',
  'settings.reminders.off': 'Mementourile au fost dezactivate.',
  'settings.reminders.habitsLink': 'Mergi la pagina Obiceiuri',

  // Privacy card (src/pages/settings/PrivacySection.tsx)
  // Link to the privacy policy page of the diary server (src/components/legal/PrivacyPolicyLink.tsx)
  'settings.privacy.policyLink': 'Politica de confidențialitate',
  'settings.privacy.termsLink': 'Condiții de utilizare',
  'settings.privacy.title': 'Confidențialitate',
  'settings.privacy.offlineLabel': 'Mod de confidențialitate offline',
  'settings.privacy.offlineHint': 'Când este activat, aplicația nu poate deschide nicio conexiune la rețea, cu excepția propriului server local. Dezactivează-l doar dacă folosești accesul de la distanță.',
  'settings.privacy.offlineOn': 'Modul de confidențialitate offline a fost activat.',
  'settings.privacy.offlineOff': 'Modul de confidențialitate offline a fost dezactivat.',
  // Data card (src/pages/settings/DataSection.tsx)
  'settings.data.title': 'Date',
  'settings.data.reassurance': 'Datele jurnalului tău sunt stocate în contul tău personal și criptate end-to-end.',
  'settings.data.seedDemo': 'Încarcă date de exemplu',
  'settings.data.seedDemoTitle': 'Încărcarea datelor de exemplu',
  'settings.data.seedDemoMessage':
    'Jurnalul este gol în acest moment. Vor fi create însemnări și obiceiuri fictive pentru aproximativ {days, plural, one {# zi} few {# zile} other {# de zile}}, ca să îți faci o idee despre observații, statistici și căutare. Le poți edita și șterge ca pe orice altă însemnare.',
  'settings.data.seedDemoConfirm': 'Încarcă',
  'settings.data.seedDemoDone':
    'S-au încărcat: {entries, plural, one {# însemnare} few {# însemnări} other {# de însemnări}}, {habits, plural, one {# obicei} few {# obiceiuri} other {# de obiceiuri}} și {logs, plural, one {# înregistrare de obicei} few {# înregistrări de obiceiuri} other {# de înregistrări de obiceiuri}}.',

  // Delete account card - the last card of the page (src/pages/settings/DeleteAccountSection.tsx)
  'settings.deleteAccount.title': 'Ștergerea contului',
  'settings.deleteAccount.warning':
    'Ștergerea contului îl elimină definitiv, împreună cu jurnalul, obiceiurile, evenimentele din calendar și setările sale, și îl deconectează de pe toate dispozitivele. Contul nu poate fi restaurat. Fișierele de backup pe care le-ai salvat în altă parte nu sunt afectate.',
  'settings.deleteAccount.button': 'Șterge contul',
  'settings.deleteAccount.dialogTitle': 'Ștergi contul „{username}”?',
  'settings.deleteAccount.passwordHint': 'Pentru confirmare, introdu parola contului.',
  'settings.deleteAccount.understand': 'Înțeleg că acțiunea nu poate fi anulată',
  'settings.deleteAccount.confirm': 'Șterge contul definitiv',
  'settings.deleteAccount.done': 'Toate datele și contul au fost șterse.',
  'settings.deleteAccount.wrongPassword': 'Parola este greșită. Încearcă din nou.',
  'settings.deleteAccount.ownerRemote':
    'Contul tău este proprietarul accesului de la distanță pe acest computer. La ștergere, accesul de la distanță se oprește, iar setările lui (adresa și tokenul DuckDNS, certificatul) sunt șterse; cel mai vechi dintre conturile rămase devine proprietar și îl poate configura din nou.',
  'settings.deleteAccount.ownerMail':
    'Contul tău este proprietarul e-mailului pentru resetarea parolei pe acest computer. La ștergere, trimiterea e-mailurilor se oprește, iar setările (contul de trimitere și parola pentru aplicații) sunt șterse; cel mai vechi dintre conturile rămase devine proprietar și îl poate configura din nou.',
  'settings.deleteAccount.ownerBoth':
    'Contul tău este proprietarul accesului de la distanță și al e-mailului pentru resetarea parolei pe acest computer. La ștergere, ambele se opresc, iar setările lor (adresa și tokenul DuckDNS, certificatul, contul de trimitere și parola pentru aplicații) sunt șterse; cel mai vechi dintre conturile rămase devine proprietarul lor și le poate configura din nou.',
  // The owner line on the Your Personal Diary server (hosted mode): its owner is DIARY_OWNER_ID only, and deleting
  // the owner erases the mail settings and the addresses chosen for the website (the address written on it and the
  // address of its "Contact us" form), and promotes nobody (server/src/hosted/owner.ts, server/src/hosted/site-contact.ts,
  // docs/API.md "בעלות"). It names the page exactly as its title: "Owner settings" (shell.route.ownerSettings). A
  // connected domain is not bound to the owner account, so it keeps working (docs/server-tasks/OWNER-PAGE.md, decision
  // I.17); if the Domain card waits for a later version, the sentence "A connected domain keeps working." is left out.
  'settings.deleteAccount.ownerHosted':
    'Contul tău este proprietarul serverului jurnalului. La ștergere, nu mai sunt trimise nici e-mailurile pentru resetarea parolei pentru niciun cont, nici mesajele din formularul „Contactează-ne” de pe site, iar setările de e-mail (contul de trimitere și parola pentru aplicații) și adresele pe care le-ai ales pentru site sunt șterse; site-ul afișează apoi din nou adresa sa originală. Un domeniu conectat continuă să funcționeze. Niciun alt cont nu devine proprietar, așa că nimeni nu va mai putea deschide pagina „Setările proprietarului” sau pregăti o arhivă a serverului. Dacă îți creezi din nou un cont, noul cont va avea un ID al contului nou, care trebuie setat din nou ca DIARY_OWNER_ID pe server.',

  // Diagnostics card (src/pages/settings/DiagnosticsSection.tsx, desktop only)
  'settings.diagnostics.title': 'Diagnosticare',
  'settings.diagnostics.hint': 'Informații tehnice despre serverul local care rulează în fundal. Utile dacă ceva nu funcționează.',
  'settings.diagnostics.uiVersion': 'Versiunea interfeței',
  'settings.diagnostics.serverVersion': 'Versiunea serverului',
  'settings.diagnostics.port': 'Port',
  'settings.diagnostics.lanStatus': 'Acces din rețea',
  'settings.diagnostics.lanOn': 'Activat',
  'settings.diagnostics.lanOff': 'Dezactivat',
  'settings.diagnostics.startedAt': 'Pornit',
  'settings.diagnostics.showServerLog': 'Afișează log-ul serverului',
  'settings.diagnostics.hideServerLog': 'Ascunde log-ul serverului',
  'settings.diagnostics.serverLog': 'Log-ul serverului',
  'settings.diagnostics.serverLogEmpty': 'Log-ul serverului este gol.',
  'settings.diagnostics.serverLogLoaded': 'Log-ul serverului a fost încărcat: {count, plural, one {# linie} few {# linii} other {# de linii}}.',
  'settings.diagnostics.serverLogFailed': 'Log-ul serverului nu a putut fi citit.',
  'settings.diagnostics.restartServer': 'Repornește serverul',
  'settings.diagnostics.restartTitle': 'Repornirea serverului',
  'settings.diagnostics.restartMessage':
    'Serverul local va fi oprit și pornit din nou, iar interfața se va reîncărca pentru a se reconecta la el. Dacă opțiunea „Ține-mă minte” nu a fost bifată, s-ar putea să fie nevoie să te conectezi din nou.',
  'settings.diagnostics.restartConfirm': 'Repornește',
  'settings.diagnostics.restarting': 'Serverul repornește. Interfața se va reîncărca imediat.',
  'settings.diagnostics.restartFailed': 'Repornirea serverului nu a reușit.',

  // Data card: phone (LAN) access, desktop only (src/pages/settings/LanAccessSection.tsx)
  'settings.lan.title': 'Acces de pe telefon în rețeaua de acasă',
  'settings.lan.label': 'Acces de pe telefon în rețeaua de acasă',
  'settings.lan.hint': 'Serverul local va fi accesibil și în rețeaua Wi-Fi de acasă, astfel încât același jurnal să poată fi deschis de pe telefon. Datele nu părăsesc niciodată casa.',
  'settings.lan.onlyFromComputer': 'Accesul de pe telefon poate fi activat sau dezactivat doar de pe computerul pe care este instalat jurnalul.',
  'settings.lan.enabled': 'Accesul de pe telefon a fost activat.',
  'settings.lan.disabled': 'Accesul de pe telefon a fost dezactivat.',
  'settings.lan.ownerOnly': 'Doar contul care deține acest computer (primul cont creat pe el) poate activa sau dezactiva accesul de pe telefon.',
  'settings.lan.statusOn': 'Accesul de pe telefon este activat.',
  'settings.lan.statusOff': 'Accesul de pe telefon este dezactivat.',
  'settings.lan.confirmTitle': 'Activează accesul de pe telefon',
  'settings.lan.confirmMessage': 'Telefoanele și computerele din rețeaua de acasă vor putea deschide pagina de conectare a jurnalului. Pentru confirmare, introdu parola contului tău.',
  'settings.lan.urlsTitle': 'Adrese de deschis pe telefon',
  'settings.lan.noUrls': 'Nu a fost găsită nicio adresă de rețea. Verifică dacă computerul este conectat la Wi-Fi și încearcă din nou.',
  'settings.lan.copy': 'Copiază',
  'settings.lan.copyName': 'Copiază {url}',
  'settings.lan.copied': 'Adresa {url} a fost copiată.',
  'settings.lan.copyFailed': 'Copierea nu a reușit. Poți selecta adresa și o poți copia manual.',
  'settings.lan.instructionsTitle': 'Cum te conectezi de pe telefon',
  'settings.lan.instructions.sameNetwork': 'Asigură-te că telefonul este conectat la aceeași rețea Wi-Fi ca și computerul.',
  'settings.lan.instructions.openUrl': 'Deschide una dintre adresele de mai sus în browserul telefonului și conectează-te cu același nume de utilizator și aceeași parolă.',
  'settings.lan.instructions.firewall': 'Prima dată, Windows Firewall poate cere permisiunea – permite accesul doar în rețelele private.',
  'settings.lan.instructions.sameServer': 'Telefonul vede exact ce se face pe computer, pentru că amândouă lucrează cu același server local.',

  // Backup page: backup card (src/pages/settings/BackupCreateSection.tsx)
  'settings.backup.title': 'Backup',
  'settings.backup.explanation':
    'Fișierul de backup este o copie criptată a întregului jurnal (însemnări, obiceiuri, evenimente din calendar și setări) în formatul .mpd. Păstrează-l într-un loc sigur – de exemplu pe un disc extern. Fără parolă nu poate fi deschis.',
  'settings.backup.ownPassword': 'Altă parolă pentru backup',
  'settings.backup.ownPasswordHint': 'Implicit, backupul este criptat cu parola contului. Poți alege o altă parolă doar pentru acest fișier.',
  'settings.backup.password': 'Parola backupului',
  'settings.backup.passwordConfirm': 'Confirmă parola backupului',
  'settings.backup.create': 'Creează fișierul de backup',
  'settings.backup.fileFilter': 'Fișier de backup criptat',
  'settings.backup.created': 'Backup creat: {fileName} ({size}).',

  // Backup page: restore card (src/pages/settings/RestoreSection.tsx)
  'settings.restore.title': 'Restaurare din backup',
  'settings.restore.explanation': 'Restaurarea înlocuiește jurnalul curent cu conținutul fișierului de backup. Parola contului nu se schimbă.',
  'settings.restore.pickFile': 'Alege fișierul de backup',
  'settings.restore.fileField': 'Fișier de backup',
  'settings.restore.fileHint': 'Un fișier .mpd creat pe această pagină.',
  'settings.restore.chosenFile': 'Fișier',
  'settings.restore.fileSize': 'Dimensiune',
  'settings.restore.fileStatus': 'Stare',
  'settings.restore.inspecting': 'Se verifică fișierul…',
  'settings.restore.action': 'Restaurează din backup',
  'settings.restore.confirmTitle': 'Restaurezi din backup?',
  'settings.restore.warning':
    'Jurnalul curent – toate însemnările, obiceiurile, evenimentele din calendar și setările – va fi înlocuit cu conținutul fișierului de backup. Acțiunea nu poate fi anulată. Este recomandat să creezi mai întâi un backup al jurnalului curent.',
  'settings.restore.confirm': 'Restaurează',
  'settings.restore.done': 'Restaurare încheiată: {entries, plural, one {# însemnare} few {# însemnări} other {# de însemnări}} și {habits, plural, one {# obicei} few {# obiceiuri} other {# de obiceiuri}}.',
  'settings.restore.needFile': 'Alege un fișier de backup',
  'settings.restore.invalidFile': 'Fișierul ales nu este un fișier de backup valid',

  // Backup page: export card (src/pages/settings/ExportSection.tsx)
  'settings.export.title': 'Export',
  'settings.export.explanation':
    'Exportul creează un fișier lizibil (necriptat) cu însemnările, de exemplu pentru citit, tipărit sau folosit în alt program. Păstrează-l cu grijă. În TXT, JSON și PDF fișierul conține și evenimentele din calendar.',
  'settings.export.format': 'Format',
  'settings.export.formatOption.txt': 'TXT – text',
  'settings.export.formatOption.csv': 'CSV – tabel',
  'settings.export.formatOption.json': 'JSON – date complete',
  'settings.export.formatOption.pdf': 'PDF – document',
  'settings.export.formatHint.txt': 'Un fișier text simplu, care se deschide pe orice computer și telefon',
  'settings.export.formatHint.csv': 'Pentru deschidere în Excel sau într-un program de calcul tabelar',
  'settings.export.formatHint.json': 'Toate câmpurile, potrivit pentru mutarea într-un alt program',
  'settings.export.formatHint.pdf': 'Un document formatat pentru citit și tipărit',
  'settings.export.filter.txt': 'Fișier text',
  'settings.export.filter.csv': 'Fișier CSV',
  'settings.export.filter.json': 'Fișier JSON',
  'settings.export.filter.pdf': 'Document PDF',
  'settings.export.from': 'De la data',
  'settings.export.to': 'Până la data',
  'settings.export.rangeHint': 'Lasă gol pentru a exporta întregul jurnal.',
  'settings.export.rangeError': 'Data de sfârșit trebuie să fie aceeași cu data de început sau ulterioară',
  'settings.export.includeHabits': 'Include obiceiurile și înregistrările lor',
  'settings.export.includeHabitsCsv': 'Un fișier CSV conține doar însemnările. Obiceiurile sunt incluse în TXT, JSON și PDF.',
  'settings.export.action': 'Exportă',
  'settings.export.done': 'Export încheiat: {count, plural, one {# însemnare} few {# însemnări} other {# de însemnări}}.',
  'settings.export.doneWithFile': 'Export încheiat: {count, plural, one {# însemnare} few {# însemnări} other {# de însemnări}}. {fileName}',
  'settings.export.downloaded': 'Export încheiat. Fișierul {fileName} a fost descărcat.',

  // Remote access card (src/pages/settings/RemoteAccessSection.tsx; the Privacy card's confirmation in PrivacySection.tsx)
  'settings.remote.title': 'Acces de la distanță',
  'settings.remote.intro':
    'Deschide-ți jurnalul de oriunde – de pe telefon sau de pe alt computer – la propria ta adresă DuckDNS. Jurnalul rămâne pe acest computer și nimic nu este încărcat în cloud: acest computer răspunde printr-o conexiune HTTPS criptată.',
  'settings.remote.switchLabel': 'Permite accesul din internet',
  'settings.remote.switchHint':
    'Dezactivat implicit. Cât timp este activat, acest computer contactează DuckDNS (ca adresa ta să indice mereu aici) și Let’s Encrypt (pentru certificatul de securitate), așa că modul de confidențialitate offline este dezactivat.',
  'settings.remote.enabled': 'Accesul de la distanță a fost activat. Configurarea poate dura aproximativ două minute; starea de mai jos se actualizează singură.',
  'settings.remote.disabled': 'Accesul de la distanță a fost dezactivat. Jurnalul nu mai poate fi deschis din internet.',
  'settings.remote.offlineTurnedOff': 'Modul de confidențialitate offline a fost dezactivat, deoarece accesul de la distanță se conectează la DuckDNS și Let’s Encrypt.',
  'settings.remote.detailsTitle': 'Detaliile conexiunii',
  'settings.remote.hostname': 'Adresa DuckDNS',
  'settings.remote.hostnameHint': 'Numele pe care l-ai creat pe duckdns.org, de exemplu yourpersonaldiary.duckdns.org.',
  'settings.remote.hostnameInvalid': 'Introdu un nume DuckDNS precum yourpersonaldiary.duckdns.org (litere latine fără diacritice, cifre și cratime).',
  'settings.remote.token': 'Tokenul DuckDNS',
  'settings.remote.tokenHint':
    'Apare în partea de sus a paginii tale de pe duckdns.org, după conectare. Este stocat criptat pe acest computer și nu mai este afișat niciodată.',
  'settings.remote.tokenSaved': 'Un token este salvat. Lasă câmpul gol ca să-l păstrezi sau introdu un token nou ca să-l înlocuiești.',
  'settings.remote.tokenMissing': 'Introdu tokenul DuckDNS.',
  'settings.remote.tokenInvalid': 'Un token DuckDNS arată așa: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx (cifre și literele de la a la f).',
  'settings.remote.showToken': 'Afișează tokenul',
  'settings.remote.publicPort': 'Portul de pe router',
  'settings.remote.publicPortHint':
    'Portul prin care internetul ajunge la acest computer. 443 este portul standard pentru HTTPS; schimbă-l doar dacă furnizorul de internet îl blochează.',
  'settings.remote.portInvalid': 'Introdu un număr întreg între 1 și 65535.',
  'settings.remote.upnp': 'Deschide automat portul routerului (UPnP)',
  'settings.remote.upnpHint': 'Funcționează cu majoritatea routerelor de acasă. Dacă nu merge, instrucțiunile de mai jos explică cum deschizi portul manual.',
  'settings.remote.save': 'Salvează detaliile',
  'settings.remote.saved': 'Detaliile accesului de la distanță au fost salvate.',
  'settings.remote.test': 'Testează conexiunea',
  'settings.remote.testTitle': 'Rezultatele testului de conexiune',
  'settings.remote.testDone': 'Testul de conexiune s-a încheiat: {passed} din {total, plural, one {# verificare au reușit} few {# verificări au reușit} other {# de verificări au reușit}}.',
  'settings.remote.statusTitle': 'Stare',
  'settings.remote.busy': 'Se configurează accesul de la distanță. Poate dura aproximativ două minute; lista se actualizează singură.',
  'settings.remote.ready': 'Accesul de la distanță este pregătit. Adresa jurnalului tău: {url}',
  'settings.remote.failed': 'Accesul de la distanță nu a putut fi configurat: {message}',
  'settings.remote.lastError': 'Ultima problemă: {message}',
  'settings.remote.nextRetry': 'Următoarea încercare automată: {time}.',
  'settings.remote.stepAt': 'Actualizat: {time}',
  'settings.remote.state.idle': 'Nepornit',
  'settings.remote.state.running': 'În desfășurare',
  'settings.remote.state.ok': 'Gata',
  'settings.remote.state.error': 'Eșuat',
  'settings.remote.state.warning': 'Avertisment',
  'settings.remote.state.skipped': 'Omis',
  'settings.remote.step.duckdns': 'Adresa DuckDNS',
  'settings.remote.step.certificate': 'Certificatul de securitate (Let’s Encrypt)',
  'settings.remote.step.listener': 'Conexiune securizată (HTTPS)',
  'settings.remote.step.upnp': 'Portul routerului',
  'settings.remote.check.duckdns': 'Actualizarea DuckDNS',
  'settings.remote.check.upnp': 'Router (UPnP)',
  'settings.remote.check.dns': 'Căutarea adresei (DNS)',
  'settings.remote.check.https': 'Conexiunea HTTPS',
  'settings.remote.publicIp': 'Adresa IP publică',
  'settings.remote.unknown': 'Necunoscut',
  'settings.remote.certificate': 'Certificat',
  'settings.remote.certificateValid':
    'Valabil până la {date} ({days, plural, one {a mai rămas # zi} few {au mai rămas # zile} other {au mai rămas # de zile}}), emis de {issuer}. Se reînnoiește automat.',
  'settings.remote.certificateStaging': 'Acesta este un certificat de test (Let’s Encrypt staging); browserele vor afișa un avertisment.',
  'settings.remote.noCertificate': 'Încă nu există un certificat.',
  'settings.remote.renew': 'Reînnoiește certificatul',
  'settings.remote.renewStarted': 'Reînnoirea certificatului a început. Poate dura aproximativ două minute.',
  'settings.remote.urlTitle': 'Adresa jurnalului tău',
  'settings.remote.urlHint': 'Deschide această adresă pe telefon sau pe orice computer, apoi conectează-te cu numele de utilizator și parola.',
  'settings.remote.noUrl': 'Adresa apare aici imediat ce conexiunea securizată este pregătită.',
  'settings.remote.qrLabel': 'Codul QR al adresei {url}',
  'settings.remote.qrHint': 'Scanează codul cu camera telefonului ca să deschizi adresa.',
  'settings.remote.instructionsTitle': 'Cum funcționează și de ce ai nevoie',
  'settings.remote.instructions.account':
    'Creează un cont gratuit pe duckdns.org, adaugă un nume (de exemplu yourpersonaldiary) și copiază tokenul afișat pe pagină.',
  'settings.remote.instructions.enter':
    'Introdu mai sus numele și tokenul, bifează „Permite accesul din internet”, scrie parola contului și alege Salvează.',
  'settings.remote.instructions.firstCertificate': 'Primul certificat poate dura aproximativ două minute. Lista de stare se actualizează singură.',
  'settings.remote.instructions.keepOn': 'Lasă acest computer pornit și aplicația jurnalului deschisă: jurnalul poate fi accesat doar cât timp amândouă funcționează.',
  'settings.remote.instructions.manualForward':
    'Dacă portul routerului nu poate fi deschis automat, deschide setările routerului și redirecționează portul extern {publicPort} (TCP) către adresa acestui computer, {ip}, portul {port}.',
  'settings.remote.instructions.manualForwardNoIp':
    'Dacă portul routerului nu poate fi deschis automat, deschide setările routerului și redirecționează portul extern {publicPort} (TCP) către acest computer (adresa lui din rețeaua de acasă), portul {port}.',
  'settings.remote.instructions.signIn': 'Pe telefon, deschide adresa și conectează-te cu numele de utilizator și parola – tot ce ai scris este acolo.',
  'settings.remote.instructions.firewall':
    'Dacă Windows Firewall întreabă dacă permite diary-server.exe (parte din Your Personal Diary), permite-l (poate fi nevoie de aprobarea unui administrator). Altfel, conexiunile din internet sunt blocate.',
  'settings.remote.instructions.atHome':
    'Acasă, în aceeași rețea, adresa de internet s-ar putea să nu se deschidă (multe routere nu acceptă acest lucru). Acolo folosește în schimb „Acces de pe telefon în rețeaua de acasă”.',
  'settings.remote.privacyNote':
    'Confidențialitate: însemnările tale rămân pe acest computer și ajung, criptate, doar la dispozitivele de pe care te conectezi. DuckDNS află adresa IP publică a acestui computer, iar Let’s Encrypt află numele adresei tale. Oricine cunoaște adresa poate ajunge la pagina de conectare, așa că folosește o parolă puternică; după mai multe parole greșite la rând, conectarea de pe alte dispozitive este blocată timp de 15 minute (de pe acest computer te poți conecta oricând). Prin internet nu se pot crea conturi noi.',
  'settings.remote.offlineConflictTitle': 'Activezi modul de confidențialitate offline?',
  'settings.remote.offlineConflictMessage':
    'Modul de confidențialitate offline nu permite conexiunile de care are nevoie accesul de la distanță (DuckDNS și Let’s Encrypt). Activarea lui dezactivează și accesul de la distanță, iar jurnalul nu mai poate fi deschis din internet.',
  'settings.remote.offlineConflictConfirm': 'Dezactivează accesul de la distanță',
  'settings.remote.disabledByOffline': 'Accesul de la distanță a fost dezactivat.',
  'settings.remote.offlineConflictPassword': 'Introdu parola contului pentru a dezactiva accesul de la distanță.',
  // Ownership and the locked card (only the account that set remote access up can view or change it).
  'settings.remote.ownerNote': 'Doar contul tău poate vedea sau modifica aceste setări. Celelalte conturi de pe acest computer nu văd această secțiune.',
  'settings.remote.setupOwnerNote': 'Contul care salvează aceste setări devine singurul cont de pe acest computer care le poate vedea sau modifica.',
  'settings.remote.currentTitle': 'Setările curente',
  'settings.remote.summary.state': 'Acces de la distanță',
  'settings.remote.summary.on': 'Activat',
  'settings.remote.summary.off': 'Dezactivat',
  'settings.remote.summary.tokenSaved': 'Salvat (criptat, nu este afișat niciodată)',
  'settings.remote.summary.upnp': 'Deschiderea portului routerului',
  'settings.remote.summary.upnpAuto': 'Automat (UPnP)',
  'settings.remote.summary.upnpManual': 'Manual, din setările routerului',
  'settings.remote.lockedHint': 'Setările sunt blocate. Ca să le modifici, alege „Modifică setările” și introdu parola contului.',
  'settings.remote.change': 'Modifică setările',
  'settings.remote.unlockTitle': 'Modifică setările accesului de la distanță',
  'settings.remote.unlockMessage':
    'Pentru protecția jurnalului, introdu parola contului înainte să schimbi de unde și cum poate fi accesat din internet.',
  'settings.remote.unlocked': 'Setările pot fi editate acum. Modifică detaliile, apoi alege Salvează.',
  'settings.remote.editCancelled': 'Nu s-a modificat nimic. Setările sunt din nou blocate.',
  'settings.remote.savedLocked': 'Setările accesului de la distanță au fost salvate și blocate din nou.',
  'settings.remote.password': 'Parola contului tău',
  'settings.remote.passwordHint': 'Necesară pentru salvare. De acum înainte, doar acest cont poate vedea sau modifica accesul de la distanță.',
  'settings.remote.passwordMissing': 'Introdu parola contului.',
  'settings.remote.wrongPassword': 'Parola este greșită.',
  // E-mail for password reset (src/pages/settings/MailSection.tsx; owner-only, locked after setup, like remote access).
  'settings.mail.title': 'E-mail pentru resetarea parolei',
  'settings.mail.intro':
    'Când cineva își uită parola, jurnalul îi trimite prin e-mail un link și un cod pentru a alege una nouă. Pentru asta, jurnalul are nevoie de un cont de e-mail din care să trimită – de exemplu adresa Gmail pe care ai creat-o pentru jurnal.',
  'settings.mail.ownerNote':
    'Doar contul tău poate vedea sau modifica aceste setări. Celelalte conturi de pe acest computer nu văd această secțiune.',
  // The Mail card on a hosted server (MailSettingsView.hostedRule; docs/server-tasks/OWNER-PAGE.md B.13): one of these
  // two paragraphs, right after the owner note. Translator note: {address} is the website's original address (an
  // e-mail address, shown left to right): keep it at the end, after the colon.
  'settings.mail.hostedRule':
    'Fiecare schimbare de aici este anunțată prin e-mail la adresa contului tău și la adresa originală a site-ului. Pe acest server, e-mailurile se trimit doar prin Gmail și doar de la adresa originală a site-ului: {address}',
  // The same, when the release has no original address (only the Gmail rule applies)
  'settings.mail.hostedRuleGmail':
    'Pe acest server, e-mailurile se trimit doar prin Gmail. Fiecare schimbare de aici este anunțată prin e-mail la adresa contului tău.',
  'settings.mail.setupOwnerNote':
    'Contul care salvează aceste setări devine singurul cont de pe acest computer care le poate vedea sau modifica.',
  'settings.mail.switchLabel': 'Trimite e-mailuri pentru resetarea parolei',
  'settings.mail.switchHint':
    'Cât timp opțiunea este activată, jurnalul se conectează la serverul de e-mail doar ca să trimită e-mailuri pentru resetarea parolei și e-mailuri de test.',
  'settings.mail.detailsTitle': 'Contul de trimitere',
  'settings.mail.address': 'Adresa Gmail',
  'settings.mail.addressHint':
    'E-mailurile sunt trimise de la această adresă, cu numele de expeditor „Your Personal Diary”.',
  'settings.mail.addressInvalid': 'Introdu o adresă de e-mail validă.',
  'settings.mail.appPassword': 'Parolă pentru aplicații',
  'settings.mail.appPasswordHint':
    'Parola pentru aplicații din 16 litere pe care Google a creat-o pentru jurnal – nu parola ta obișnuită de Gmail. Spațiile nu contează.',
  'settings.mail.appPasswordSaved':
    'Este salvată o parolă pentru aplicații (criptată, nu este afișată niciodată). Lasă câmpul gol ca să o păstrezi.',
  'settings.mail.appPasswordMissing': 'Introdu parola pentru aplicații.',
  'settings.mail.appPasswordGmail':
    'O parolă pentru aplicații Gmail are 16 litere. Parola ta obișnuită de Gmail nu funcționează aici.',
  'settings.mail.advanced': 'Avansat: serverul de e-mail',
  'settings.mail.host': 'Server de e-mail de ieșire (SMTP)',
  'settings.mail.hostHint': 'Pentru Gmail: smtp.gmail.com',
  'settings.mail.hostInvalid': 'Introdu numele serverului de e-mail, de exemplu smtp.gmail.com.',
  'settings.mail.port': 'Port',
  'settings.mail.portHint': '465 cu SSL/TLS, 587 cu STARTTLS',
  'settings.mail.portInvalid': 'Introdu un număr de port între 1 și 65535.',
  'settings.mail.security': 'Criptare',
  'settings.mail.security.tls': 'SSL/TLS (de obicei portul 465)',
  'settings.mail.security.starttls': 'STARTTLS (de obicei portul 587)',
  'settings.mail.password': 'Parola contului tău',
  'settings.mail.passwordHint':
    'Parola contului tău din jurnal. Necesară pentru salvare; de atunci înainte, doar acest cont poate vedea sau modifica aceste setări.',
  'settings.mail.passwordMissing': 'Introdu parola contului.',
  'settings.mail.wrongPassword': 'Parola este greșită.',
  'settings.mail.saved': 'Setările de e-mail au fost salvate.',
  'settings.mail.savedLocked': 'Setările de e-mail au fost salvate și blocate.',
  'settings.mail.enabled':
    'Trimiterea e-mailurilor pentru resetarea parolei este activată. Alege „Trimite un e-mail de test” ca să o verifici.',
  'settings.mail.disabled': 'Trimiterea e-mailurilor pentru resetarea parolei este dezactivată.',
  'settings.mail.notReady':
    'Încă nu se pot trimite e-mailuri: datele sunt incomplete. Alege „Modifică setările” ca să le completezi.',
  'settings.mail.currentTitle': 'Setările curente',
  'settings.mail.summary.state': 'Trimiterea e-mailurilor de resetare',
  'settings.mail.summary.on': 'Activată',
  'settings.mail.summary.off': 'Dezactivată',
  'settings.mail.summary.address': 'Trimis de la',
  'settings.mail.summary.appPassword': 'Parolă pentru aplicații',
  'settings.mail.summary.appPasswordSaved': 'Salvată (criptată, nu este afișată niciodată)',
  'settings.mail.summary.server': 'Server de e-mail',
  'settings.mail.summary.serverValue': '{host}, portul {port}, {security}',
  'settings.mail.lockedHint':
    'Setările sunt blocate. Ca să le modifici, alege „Modifică setările” și introdu parola contului.',
  'settings.mail.change': 'Modifică setările',
  'settings.mail.unlockTitle': 'Modifică setările de e-mail',
  'settings.mail.unlockMessage':
    'Pentru protecția jurnalului, introdu parola contului înainte să schimbi contul din care jurnalul trimite e-mailuri.',
  'settings.mail.unlocked': 'Setările pot fi editate acum. Modifică detaliile, apoi alege Salvează.',
  'settings.mail.editCancelled': 'Nu s-a modificat nimic. Setările sunt din nou blocate.',
  'settings.mail.test': 'Trimite un e-mail de test',
  'settings.mail.testHint': 'Trimite un e-mail scurt la propria ta adresă: {email}.',
  'settings.mail.testNoEmail':
    'Contul tău nu are încă o adresă de e-mail. Adaug-o în Setări > Cont ca să primești e-mailul de test.',
  'settings.mail.testSent': 'Un e-mail de test a fost trimis la {email}. Verifică Inboxul (și dosarul de spam).',
  'settings.mail.testFailed': 'E-mailul de test nu a putut fi trimis. {message}',
  'settings.mail.instructionsTitle': 'Cum obții o parolă pentru aplicații Gmail',
  'settings.mail.instructions.signIn':
    'Conectează-te la myaccount.google.com cu contul Gmail din care va trimite jurnalul.',
  'settings.mail.instructions.twoStep':
    'Deschide „Securitate” și activează Verificarea în doi pași. Google oferă parole pentru aplicații doar conturilor cu Verificare în doi pași.',
  'settings.mail.instructions.create':
    'Deschide myaccount.google.com/apppasswords (sau caută „Parole pentru aplicații” în Contul Google), scrie un nume precum „Your Personal Diary” și alege „Creează”.',
  'settings.mail.instructions.copy':
    'Google afișează o singură dată o parolă din 16 litere. Scrie-o aici în câmpul „Parolă pentru aplicații” (spațiile nu contează), introdu parola contului tău și alege „Salvează”.',
  'settings.mail.instructions.test': 'Alege „Trimite un e-mail de test” și verifică dacă ajunge în Inbox.',
  'settings.mail.whyAppPassword':
    'De ce o parolă pentru aplicații? Google refuză parola obișnuită de Gmail în programele de e-mail, așa că nu funcționează aici. O parolă pentru aplicații poate fi folosită doar pentru e-mail și o poți revoca oricând din Contul Google.',
  'settings.mail.privacyNote':
    'Parola pentru aplicații este salvată criptat pe acest computer și nu mai este afișată niciodată. E-mailurile conțin doar linkul și codul de resetare – niciodată ceva din jurnalul tău.',

  // Your Personal Diary server (src/pages/settings/PrivacySection.tsx; the published apps, the web UI it serves)
  'settings.hosted.reassurance': 'Jurnalul tău este stocat pe serverul Your Personal Diary și criptat cu parola ta.',
  'settings.hosted.serverAddress': 'Serverul jurnalului: {host}',
  'settings.hosted.offlineHint': 'Când este activat, aplicația nu poate deschide nicio conexiune la rețea, cu excepția serverului jurnalului.',
  // Server card (src/pages/settings/ServerSection.tsx): hosted server, its owner only (docs/android-tasks/SERVER-CARD.md)
  'settings.server.title': 'Server',
  'settings.server.intro': 'Starea serverului Your Personal Diary. Doar tu, ca proprietar, vezi acest card.',
  'settings.server.refresh': 'Reîmprospătează',
  'settings.server.refreshed': 'Starea serverului a fost actualizată.',
  'settings.server.version': 'Versiune',
  'settings.server.uptime': 'Timp de funcționare',
  'settings.server.accounts': 'Conturi',
  'settings.server.accountsValue': '{count} din maximum {max}',
  'settings.server.registrations': 'Conturi noi în ultimele 24 de ore',
  'settings.server.disk': 'Disc',
  'settings.server.diskValue': '{used} folosiți, {free} liberi ({percent})',
  'settings.server.diskLow':
    'Pe disc mai este liber doar {percent}. Mărește discul curând („Dimensiunea discului”, mai jos): când discul este plin, modificările nu mai pot fi salvate.',
  // "Enough for" row (ServerStatus.capacity, 2026-11-13): {count} picks the plural form; {users}, {atQuota} and {max} arrive formatted with the grouping of the language
  'settings.server.capacity': 'Ajunge pentru',
  'settings.server.capacityValue':
    'Aproximativ {count, plural, one {{users} utilizator} few {{users} utilizatori} other {{users} de utilizatori}} (care scriu zilnic timp de doi-trei ani); cel puțin {atQuota} chiar dacă fiecare jurnal își umple cota de {quota}',
  'settings.server.capacityValueNoQuota':
    'Aproximativ {count, plural, one {{users} utilizator} few {{users} utilizatori} other {{users} de utilizatori}} (care scriu zilnic timp de doi-trei ani)',
  'settings.server.capacityHint':
    'Cum se estimează: fiecare cont ocupă pe disc cam {copies, plural, one {o dată} few {de # ori} other {de # de ori}} dimensiunea jurnalului său (jurnalul și copia lui de siguranță, apoi amândouă încă o dată în fiecare dintre cele două arhive ale serverului), {percent} din disc rămâne liber, iar fiecare jurnal se socotește la {size}. Azi un jurnal are în medie {average}.',
  'settings.server.capacityHintNoDiaries':
    'Cum se estimează: fiecare cont ocupă pe disc cam {copies, plural, one {o dată} few {de # ori} other {de # de ori}} dimensiunea jurnalului său (jurnalul și copia lui de siguranță, apoi amândouă încă o dată în fiecare dintre cele două arhive ale serverului), {percent} din disc rămâne liber, iar fiecare jurnal se socotește la {size}. Încă nu există jurnale.',
  'settings.server.capacityNote':
    'Limita de conturi ({max}) este mai mare decât această estimare. Înainte ca numărul de conturi să se apropie de estimare, mărește discul („Dimensiunea discului”, mai jos) sau scade DIARY_MAX_ACCOUNTS (vezi manualul de operare).',
  'settings.server.storage': 'Salvare pe disc',
  'settings.server.storageOk': 'Funcționează',
  'settings.server.storageFailed': 'Nu funcționează - salvarea eșuează',
  'settings.server.storageAlert':
    'Serverul nu poate salva acum modificările pe disc. Verifică spațiul liber și jurnalul (vezi manualul de operare).',
  'settings.server.lastSave': 'Ultima salvare reușită',
  'settings.server.noSaveYet': 'Niciuna de la pornirea serverului',
  'settings.server.memory': 'Memorie folosită',
  'settings.server.gigabytes': '{value} GB',
  'settings.server.lastArchive': 'Ultima arhivă a serverului',
  'settings.server.noArchive': 'Încă niciuna',
  'settings.server.archiveDueNone': 'Nu există încă nicio arhivă a serverului. Pregătește una mai jos și descarc-o pe computerul tău.',
  'settings.server.archiveDueOld':
    'Ultima arhivă a serverului are mai mult de {days} de zile. Pregătește una nouă mai jos și descarc-o pe computerul tău.',
  'settings.server.archive.title': 'Arhiva serverului',
  'settings.server.archive.intro':
    'O copie criptată a tuturor datelor de pe server, pentru restaurarea lui după un dezastru. Este scrisă pe discul serverului, care le păstrează pe cele mai noi 2; apoi o descarci pe computerul tău cu o comandă în propria fereastră PowerShell. Nu poate fi descărcată niciodată prin site sau prin aplicație.',
  'settings.server.archive.listTitle': 'Arhive pe server',
  'settings.server.archive.created': 'Pregătită',
  'settings.server.archive.size': 'Dimensiune',
  'settings.server.archive.download': 'Comanda de descărcare',
  'settings.server.archive.check': 'Comanda de verificare',
  'settings.server.archive.copyDownload': 'Copiază comanda de descărcare',
  'settings.server.archive.copyCheck': 'Copiază comanda de verificare',
  'settings.server.archive.copied': 'Comanda a fost copiată.',
  'settings.server.archive.copyFailed': 'Copierea nu a reușit. Selectează comanda și copiaz-o manual.',
  'settings.server.archive.stepsTitle': 'Cum descarci arhiva',
  'settings.server.archive.step.open': 'Pe computerul tău, deschide PowerShell în folderul în care vrei să păstrezi fișierul.',
  'settings.server.archive.step.download': 'Lipește comanda de descărcare și apasă Enter.',
  'settings.server.archive.step.check':
    'Lipește comanda de verificare și apasă Enter. Trebuie să afișeze True; altfel, descarcă din nou fișierul.',
  'settings.server.archive.step.keep': 'Păstrează fișierul offline (de exemplu pe un disc extern) și fraza de acces într-un alt loc sigur.',
  'settings.server.archive.prepare': 'Pregătește arhiva serverului',
  'settings.server.archive.formTitle': 'Pregătirea unei arhive noi',
  'settings.server.archive.password': 'Parola contului tău',
  'settings.server.archive.passphrase': 'Fraza de acces a arhivei',
  'settings.server.archive.passphraseHint': 'Cel puțin {min} caractere. Nu parola contului: alege una separată și noteaz-o.',
  'settings.server.archive.passphraseRepeat': 'Fraza de acces a arhivei, din nou',
  'settings.server.archive.passphraseWarning': 'Fraza de acces este necesară pentru restaurarea arhivei și nu poate fi recuperată.',
  'settings.server.archive.passwordMissing': 'Introdu parola contului.',
  'settings.server.archive.passphraseShort': 'Fraza de acces a arhivei trebuie să aibă cel puțin {min} caractere.',
  // "{max} de caractere": the limit is 1024 (SERVER_ARCHIVE_PASSPHRASE_MAX); Romanian puts "de" after a number whose last two digits are 00 or 20 to 99.
  'settings.server.archive.passphraseLong': 'Fraza de acces a arhivei poate avea cel mult {max} de caractere.',
  'settings.server.archive.passphraseMismatch': 'Cele două fraze de acces nu sunt identice.',
  'settings.server.archive.submit': 'Pregătește arhiva',
  'settings.server.archive.preparing': 'Se pregătește arhiva. Poate dura un minut - lasă pagina deschisă.',
  'settings.server.archive.ready': 'Arhiva {name} ({size}) este gata. Descarc-o acum cu comanda de mai jos.',
  'settings.server.archive.busy': 'Chiar acum se pregătește o arhivă.',
  'settings.server.archive.nextAt': 'Următoarea arhivă poate fi pregătită începând cu ora {time}.',
  // Deletion request by e-mail (src/pages/settings/DeletionRequest.tsx, docs/android-tasks/ADMIN-TOOL.md item 3): the card builds two commands and sends nothing
  'settings.server.deletion.title': 'Cerere de ștergere prin e-mail',
  'settings.server.deletion.intro':
    'Pentru cineva care nu se poate conecta și cere prin e-mail ștergerea contului său. Aplicația însăși nu poate căuta sau șterge conturi: scrie aici adresa, iar cardul pregătește două comenzi pentru PowerShell pe computerul tău, care funcționează doar cu autentificarea ta în Fly. Nimic din ce scrii aici nu este trimis nicăieri.',
  'settings.server.deletion.check': 'Verifică dacă cererea a venit de la adresa înregistrată în cont.',
  'settings.server.deletion.email': 'Adresa de e-mail a solicitantului',
  'settings.server.deletion.waiting': 'Comenzile apar aici imediat ce scrii o adresă de e-mail completă.',
  'settings.server.deletion.encoded':
    'Această adresă conține caractere pe care PowerShell le-ar modifica, așa că în comenzi ea apare codificată (b64:...); instrumentul o decodifică.',
  'settings.server.deletion.find': 'Pasul 1: găsește contul',
  'settings.server.deletion.findHint':
    'Lipește-o în PowerShell și apasă Enter. Nu schimbă nimic: afișează numele de utilizator al contului, adresa de e-mail, data înregistrării și dimensiunea jurnalului.',
  'settings.server.deletion.copyFind': 'Copiază comanda de căutare',
  'settings.server.deletion.username': 'Numele de utilizator afișat de comanda de căutare',
  'settings.server.deletion.usernameHint': 'Scrie-l exact cum a fost afișat; dedesubt apare apoi comanda de ștergere.',
  'settings.server.deletion.usernameInvalid':
    'Acesta nu este un nume de utilizator: un nume de utilizator are între 3 și 32 de litere, cifre, puncte, cratime sau liniuțe de subliniere.',
  'settings.server.deletion.delete': 'Pasul 2: șterge contul',
  'settings.server.deletion.deleteHint':
    'Rulează-o doar după ce ai verificat adresa. Șterge definitiv contul și jurnalul său; acțiunea nu poate fi anulată. Notează în evidența ta data pe care o afișează.',
  'settings.server.deletion.copyDelete': 'Copiază comanda de ștergere',
  // Files on the Downloads page, the e-mail lines and Disk size in the Server card (ServerDownloads.tsx, ServerDisk.tsx)
  'settings.server.downloads.title': 'Fișierele de pe pagina Descărcări',
  'settings.server.downloads.intro':
    'Fișierele de instalare pe care pagina Descărcări a site-ului le oferă pentru fiecare sistem, cea mai nouă versiune prima - cele venite cu o actualizare a serverului și cele pe care le-ai încărcat aici.',
  'settings.server.downloads.platform': 'Sistem',
  'settings.server.downloads.platform.windows': 'Windows',
  'settings.server.downloads.platform.android': 'Android',
  'settings.server.downloads.platform.mac': 'Mac',
  'settings.server.downloads.version': 'Versiune',
  'settings.server.downloads.size': 'Dimensiune',
  'settings.server.downloads.date': 'Data',
  'settings.server.downloads.source': 'Proveniență',
  'settings.server.downloads.source.image': 'Venit cu o actualizare a serverului',
  'settings.server.downloads.source.uploaded': 'Încărcat',
  'settings.server.downloads.empty': 'Încă nu există niciun fișier pentru acest sistem.',
  'settings.server.downloads.remove': 'Elimină',
  'settings.server.downloads.removeName': 'Elimină versiunea {version} pentru {platform}',
  'settings.server.downloads.removeTitle': 'Elimini versiunea {version} pentru {platform}?',
  'settings.server.downloads.removeUploaded': 'Fișierul {file} este șters de pe server și nu mai este oferit pe pagina Descărcări.',
  'settings.server.downloads.removeImage':
    'Fișierul {file} a venit cu o actualizare a serverului. Nu mai este oferit pe pagina Descărcări, nici după actualizările ulterioare ale serverului.',
  'settings.server.downloads.removeAgain': 'Poți publica din nou această versiune mai târziu cu „Publică o versiune nouă”.',
  'settings.server.downloads.removed': 'Versiunea {version} pentru {platform} a fost eliminată de pe pagina Descărcări.',
  'settings.server.downloads.removeLast':
    'Acesta este singurul fișier pentru {platform}. După eliminarea lui, pagina Descărcări nu mai oferă niciun fișier de instalare pentru {platform} până când publici unul nou. Versiunile eliminate mai devreme nu revin.',
  'settings.server.downloads.removedLast': 'Pagina Descărcări nu mai oferă acum niciun fișier de instalare pentru {platform} până când publici unul nou.',
  'settings.server.downloads.emailNotConfigured':
    'Nu se trimite niciun e-mail când un fișier este publicat sau eliminat: trimiterea e-mailurilor nu este configurată (cardul „E-mail pentru resetarea parolei”).',
  'settings.server.downloads.emailNoAddress':
    'Nu se trimite niciun e-mail când un fișier este publicat sau eliminat: contul tău nu are o adresă de e-mail (Setări > Cont).',
  'settings.server.downloads.publishTitle': 'Publică o versiune nouă',
  'settings.server.downloads.publishIntro':
    'Serverul dă fișierului numele public și verifică dacă este într-adevăr un fișier de instalare pentru sistemul ales înainte ca pagina Descărcări să-l ofere.',
  'settings.server.downloads.limits': 'Cel puțin {minMb} MB și cel mult {maxMb} MB per fișier. Încărcări în ultimele 24 de ore: {usedToday} din {perDay}.',
  'settings.server.downloads.versionHint': 'Trei numere separate prin puncte. Completat cu versiunea acestei aplicații ({version}).',
  'settings.server.downloads.file': 'Fișier de instalare',
  'settings.server.downloads.fileHint': 'Un fișier {extension}.',
  'settings.server.downloads.fileMissing': 'Alege fișierul de instalare.',
  'settings.server.downloads.fileWrongType': 'Alege un fișier {extension} pentru {platform}.',
  'settings.server.downloads.removeOlder': 'Elimină versiunile mai vechi ale acestui sistem',
  'settings.server.downloads.removeOlderHint': 'După ce fișierul nou este publicat, pagina Descărcări nu mai oferă versiunile mai vechi ale acestui sistem.',
  'settings.server.downloads.upload': 'Încarcă',
  'settings.server.downloads.progress': 'Progresul încărcării',
  'settings.server.downloads.uploading': 'Se încarcă… {percent}',
  'settings.server.downloads.checking': 'Se verifică fișierul…',
  'settings.server.downloads.cancel': 'Anulează încărcarea',
  'settings.server.downloads.cancelled': 'Încărcarea a fost anulată. Nu s-a publicat nimic.',
  'settings.server.downloads.interrupted': 'Încărcarea a fost întreruptă. Verifică conexiunea și încearcă din nou.',
  'settings.server.downloads.passwordAgain': 'Ca să încerci din nou, introdu din nou parola: fiecare încărcare are nevoie de ea.',
  'settings.server.downloads.busy': 'Chiar acum se încarcă un alt fișier.',
  'settings.server.downloads.published': 'Versiunea {version} pentru {platform} este acum pe pagina Descărcări.',
  'settings.server.downloads.removedOlder': 'Eliminate de pe pagină în același timp: {versions}.',
  'settings.server.email.sent': 'Un e-mail despre aceasta a fost trimis la adresa contului tău.',
  'settings.server.email.notConfigured': 'Nu s-a trimis niciun e-mail despre aceasta: trimiterea e-mailurilor nu este configurată (cardul „E-mail pentru resetarea parolei”).',
  'settings.server.email.noAddress': 'Nu s-a trimis niciun e-mail despre aceasta: contul tău nu are o adresă de e-mail (Setări > Cont).',
  'settings.server.email.failed': 'E-mailul despre aceasta nu a putut fi trimis.',
  'settings.server.diskSize.title': 'Dimensiunea discului',
  'settings.server.diskSize.intro':
    'Discul serverului conține toate jurnalele și arhivele serverului. Îl poți mări aici: mai întâi se face o copie de rezervă (snapshot) a discului, apoi discul este mărit. Dacă trimiterea e-mailurilor este configurată, primești un e-mail despre fiecare modificare.',
  'settings.server.diskSize.sizeNow': 'Dimensiunea actuală',
  'settings.server.diskSize.used': 'Folosit',
  'settings.server.diskSize.usedValue': '{used} din {total} ({percent})',
  'settings.server.diskSize.costNow': 'Costul lunar actual',
  'settings.server.diskSize.changesLeft': 'Modificări rămase azi',
  'settings.server.diskSize.changesLeftValue': '{left} din {max}',
  'settings.server.diskSize.noChangesLeft': 'Discul poate fi modificat cel mult {max, plural, one {o dată} few {de # ori} other {de # de ori}} în 24 de ore, iar acum nu mai rămâne nicio modificare.',
  'settings.server.diskSize.nextChangeAt': 'Următoarea modificare poate începe pe {time}.',
  'settings.server.diskSize.atMax': 'Discul are deja dimensiunea maximă pe care o permite acest server ({max} GB).',
  'settings.server.diskSize.formTitle': 'Mărește discul',
  'settings.server.diskSize.newSize': 'Dimensiune nouă (GB)',
  'settings.server.diskSize.newSizeHint': 'Un număr întreg de la {min} la {max}.',
  'settings.server.diskSize.newSizeInvalid': 'Introdu un număr întreg de GB de la {min} la {max}.',
  'settings.server.diskSize.cost': 'Costul lunar pentru {size} GB: aproximativ {cost}.',
  'settings.server.diskSize.onlyGrow': 'Discul poate doar să crească; nu mai poate fi micșorat.',
  'settings.server.diskSize.enlarge': 'Mărește',
  'settings.server.diskSize.changeTitle': 'Mărire de la {fromGb} GB la {toGb} GB',
  'settings.server.diskSize.changeStarted': 'Începută pe {time}.',
  'settings.server.diskSize.step.snapshot': 'Copia de rezervă (snapshot) a discului',
  'settings.server.diskSize.step.extend': 'Mărirea discului',
  'settings.server.diskSize.step.use': 'Serverul folosește dimensiunea nouă',
  'settings.server.diskSize.stepState.done': 'gata',
  'settings.server.diskSize.stepState.current': 'în curs',
  'settings.server.diskSize.stepState.pending': 'încă nu',
  'settings.server.diskSize.stepState.restart': 'după o repornire',
  'settings.server.diskSize.stepLine': '{step}: {state}',
  'settings.server.diskSize.state.snapshot':
    'Se face o copie de rezervă (snapshot) a discului. Poate dura până la o oră; încă nu s-a modificat nimic.',
  'settings.server.diskSize.state.extending': 'Copia de rezervă este gata. Se mărește discul.',
  'settings.server.diskSize.state.waiting': 'Discul a fost mărit. Se așteaptă până când serverul vede dimensiunea nouă (cel mult 2 minute).',
  'settings.server.diskSize.state.needsRestart': 'Discul a fost mărit la {toGb} GB. Serverul folosește dimensiunea nouă doar după o repornire.',
  'settings.server.diskSize.state.restarting':
    'Serverul repornește. Aplicația pierde conexiunea pentru o clipă; acest card continuă să întrebe până când serverul răspunde din nou.',
  'settings.server.diskSize.state.done': 'Gata: discul a fost mărit de la {fromGb} GB la {toGb} GB, iar serverul folosește dimensiunea nouă.',
  'settings.server.diskSize.state.failed': 'Mărirea discului de la {fromGb} GB la {toGb} GB nu a reușit.',
  'settings.server.diskSize.restartHint':
    'Serverul se oprește pentru aproximativ un minut: între timp, toți cei care folosesc jurnalul pierd conexiunea. Dacă te-ai conectat fără „Ține-mă minte”, va trebui să te conectezi din nou după aceea.',
  'settings.server.diskSize.restart': 'Repornește serverul acum',
  'settings.server.diskSize.notAnswering': 'Serverul nu răspunde acum. Cardul continuă să întrebe.',
  'settings.server.diskSize.setupCommand': 'Linia de configurare pentru PowerShell',
  'settings.server.diskSize.setupHint':
    'Rulează-o o singură dată în PowerShell pe propriul computer. Creează cheia Fly.io de care are nevoie mărirea discului, o limitează, o verifică și o salvează pe server - imediat (serverul repornește timp de aproximativ un minut) sau la următoarea actualizare a serverului. Cheia poate citi aplicația, poate face copii de rezervă ale acestui disc, îl poate mări și îi poate schimba setările și poate porni, opri sau reporni serverul; nu poate șterge nimic. Cine ar pune mâna pe ea ar putea mări discul peste limita acestui card, ceea ce mărește factura lunară.',
  'settings.server.diskSize.copySetup': 'Copiază linia de configurare',
  'settings.server.diskSize.historyTitle': 'Modificări de până acum',
  'settings.server.diskSize.historyItem': 'De la {fromGb} GB la {toGb} GB: {state} ({time})',
  'settings.server.diskSize.status.snapshot': 'se face copia de rezervă',
  'settings.server.diskSize.status.extending': 'se mărește',
  'settings.server.diskSize.status.waiting': 'se așteaptă dimensiunea nouă',
  'settings.server.diskSize.status.needsRestart': 'se așteaptă o repornire',
  'settings.server.diskSize.status.restarting': 'repornește',
  'settings.server.diskSize.status.done': 'gata',
  'settings.server.diskSize.status.failed': 'nu a reușit',
  // Required update (src/pages/settings/ServerAppUpdate.tsx, app version 1.1.0): the owner sets per platform the oldest version that may still be used. {version} = a version a.b.c, {platform} = Android, iPhone, Windows or Mac (never translated)
  'settings.server.update.title': 'Actualizare obligatorie',
  'settings.server.update.intro': 'Aici stabilești de la ce versiune trebuie actualizată o aplicație. Cine are o versiune mai veche vede un singur ecran care cere actualizarea și nu poate continua până atunci.',
  'settings.server.update.warning': 'Activează asta doar după ce magazinul oferă deja versiunea nouă tuturor. Dacă o activezi mai devreme, cei cu versiunea veche sunt blocați și nu au ce instala.',
  'settings.server.update.offline': 'Fără conexiune aplicația funcționează în continuare; cererea de actualizare apare când ajunge la server.',
  'settings.server.update.platform.android': 'Android',
  'settings.server.update.platform.ios': 'iPhone',
  'settings.server.update.platform.windows': 'Windows',
  'settings.server.update.platform.mac': 'Mac',
  'settings.server.update.versionLabel': 'Cea mai veche versiune care mai poate fi folosită',
  'settings.server.update.versionHint': 'De exemplu 1.1.0. Gol: nu este obligatorie nicio actualizare.',
  'settings.server.update.newestHint': 'Cel mai nou fișier de pe pagina Descărcări: {version}',
  'settings.server.update.stateOff': 'Nu este obligatorie nicio actualizare',
  'settings.server.update.stateOn': 'Versiunile mai vechi decât {version} trebuie actualizate',
  'settings.server.update.save': 'Salvează',
  'settings.server.update.saveFor': 'Salvează regula pentru {platform}',
  'settings.server.update.turnOff': 'Dezactivează',
  'settings.server.update.turnOffFor': 'Dezactivează regula pentru {platform}',
  'settings.server.update.saved': 'Salvat.',
  'settings.server.update.turnedOff': 'Dezactivat.',
  'settings.server.update.invalidVersion': 'Scrie o versiune, de exemplu 1.1.0.',
  'settings.server.update.tooNew': 'Această versiune este mai nouă decât cea a serverului ({version}). Încă nu o are nimeni.',
  'settings.server.update.tooOld': 'Cea mai veche versiune care poate fi setată aici este {version}.',
  'settings.server.update.emailNotConfigured': 'Nu se trimite niciun e-mail când se schimbă o regulă: trimiterea e-mailurilor nu este configurată (cardul „E-mail pentru resetarea parolei”).',
  'settings.server.update.emailNoAddress': 'Nu se trimite niciun e-mail când se schimbă o regulă: contul tău nu are o adresă de e-mail (Setări > Cont).',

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
  'settings.server.siteMoved': 'Fișierele de pe pagina Descărcări sunt acum în cardul „Site”.',
  'settings.site.title': 'Site',
  'settings.site.intro':
    'Site-ul Your Personal Diary: adresa de e-mail publicată pe el, adresa la care ajung mesajele din formularul „Contactează-ne” și fișierele de pe pagina Descărcări. Doar tu, ca proprietar, vezi acest card.',
  'settings.site.refreshed': 'Datele site-ului au fost actualizate.',
  // The "Contact us" form: where its messages arrive now
  'settings.site.contact.title': 'Formularul „Contactează-ne”',
  'settings.site.contact.arrivesAt': 'Mesajele din acest formular ajung la: {address}',
  'settings.site.contact.isPublished': 'Aceasta este adresa publicată pe site.',
  'settings.site.contact.isOwn': 'Ai ales această adresă pe {date}.',
  'settings.site.contact.none':
    'Nu este setată nicio adresă, așa că formularul nu poate livra mesajele: oricine trimite un mesaj vede o pagină care spune că mesajul nu a fost trimis.',
  'settings.site.contact.savedUnreadable':
    'Adresa pe care ai ales-o nu a putut fi citită pe server, așa că mesajele din acest formular ajung la adresa publicată pe site. Ca să folosești din nou adresa ta, schimb-o aici.',
  'settings.site.contact.onlyFormNow':
    'Doar mesajele din acest formular ajung acolo. Site-ul, politica de confidențialitate și condițiile de utilizare afișează în continuare adresa publicată pe site: {published}',
  'settings.site.contact.keepReading':
    'Mesajele celor care scriu direct la acea adresă - de exemplu, ca să ceară ștergerea unui cont sau cu o întrebare despre confidențialitate - ajung tot acolo, așa că citește în continuare și acea căsuță de e-mail.',
  'settings.site.contact.sendingOff':
    'Formularul nu poate trimite mesaje acum: trimiterea e-mailurilor nu este configurată (cardul „E-mail pentru resetarea parolei”). Până când nu este configurată, oricine trimite un mesaj vede o pagină care spune că mesajul nu a fost trimis, iar adresa nu poate fi schimbată.',
  'settings.site.contact.formOff':
    'Formularul este dezactivat pe acest server: oricine trimite un mesaj vede o pagină care spune că mesajul nu a fost trimis și nu se trimite nimic. Se reactivează chiar pe server (DIARY_CONTACT_FORM; vezi manualul de operare).',
  'settings.site.contact.olderServer': 'Pentru a schimba adresa acestui formular este nevoie de o versiune mai nouă a serverului.',
  'settings.site.contact.noAddress':
    'Contul tău nu are o adresă de e-mail (Setări > Cont), așa că e-mailul despre o schimbare ajunge doar la adresa originală a site-ului.',
  // A new address: the form that sends a code to it
  'settings.site.contact.change': 'Schimbă adresa formularului',
  'settings.site.contact.formTitle': 'O adresă nouă pentru formular',
  'settings.site.contact.onlyFormNew':
    'Doar mesajele din acest formular vor ajunge la adresa nouă. Site-ul, politica de confidențialitate și condițiile de utilizare afișează în continuare adresa publicată pe site: {published}',
  'settings.site.contact.newAddress': 'Adresa nouă',
  'settings.site.contact.newAddressHint':
    'Doar o adresă Gmail (care se termină cu @gmail.com). La ea se trimite un cod, iar mesajele încep să ajungă acolo abia după ce introduci codul aici.',
  'settings.site.contact.duty':
    'Alege o căsuță Gmail pe care o citești doar tu și nu redirecționa e-mailurile din ea către alt furnizor: politica de confidențialitate le promite asta celor care scriu. Mesajele care au ajuns deja rămân unde sunt; răspunde-le de acolo.',
  'settings.site.contact.repeat': 'Adresa nouă, din nou',
  'settings.site.contact.mismatch': 'Cele două adrese nu sunt identice.',
  'settings.site.contact.invalid': 'Introdu o adresă de e-mail validă, de exemplu name@gmail.com.',
  'settings.site.contact.latinOnly':
    'O adresă de e-mail are doar litere fără diacritice (a-z), cifre și câteva semne. Elimină literele cu diacritice și verifică limba tastaturii.',
  'settings.site.contact.notGmail':
    'Aici se poate folosi doar o adresă Gmail: politica de confidențialitate spune că căsuța de e-mail a site-ului este o căsuță Gmail. Pentru alt furnizor trebuie mai întâi schimbată politica de confidențialitate, într-o versiune nouă a site-ului.',
  'settings.site.contact.sameAsNow': 'Mesajele din acest formular ajung deja la această adresă.',
  'settings.site.contact.noticeHint':
    'După fiecare schimbare, se trimite un e-mail despre ea la adresa contului tău și la adresa originală a site-ului.',
  'settings.site.contact.sendCode': 'Trimite un cod la adresa nouă',
  'settings.site.contact.cancelled': 'Nu s-a făcut nicio schimbare.',
  'settings.site.contact.codeFailed': 'Codul nu a putut fi trimis, așa că nu s-a schimbat nimic. {message}',
  // The change that waits for its code (on every device of the owner)
  'settings.site.contact.pendingTitle': 'Confirmă adresa nouă',
  'settings.site.contact.codeSent': 'Un cod a fost trimis la adresa nouă: {address}',
  'settings.site.contact.codeUntil': 'Introdu-l aici până la ora {time}. Până când îl introduci, mesajele ajung în continuare la adresa de mai sus.',
  'settings.site.contact.noMail':
    'Nu a sosit niciun e-mail după câteva minute? Caută și în dosarul de spam. Dacă adresa este greșită, alege „Anulează schimbarea” și începe din nou.',
  'settings.site.contact.pendingNotYou':
    'Nu ai cerut această schimbare? Alege „Anulează schimbarea” și schimbă-ți parola (Setări > Cont).',
  'settings.site.contact.resend': 'Trimite codul din nou',
  'settings.site.contact.resent': 'Același cod a fost trimis din nou. Este valabil până la ora {time}.',
  'settings.site.contact.cancelChange': 'Anulează schimbarea',
  'settings.site.contact.changeCancelled': 'Schimbarea a fost anulată. Mesajele ajung în continuare la adresa de mai sus.',
  // Results (each followed by the outcome of the e-mail about it: settings.server.email.*, or
  // settings.site.contact.noAddress when the account has no e-mail address and the copy went to the original address
  // of the website)
  'settings.site.contact.changed': 'Gata: mesajele din acest formular ajung acum la {address}.',
  'settings.site.contact.checkIt': 'Ca să vezi că funcționează, trimite-ți un mesaj prin formularul „Contactează-ne” de pe site.',
  'settings.site.contact.publishedTyped':
    'Aceasta este adresa publicată pe site, așa că nu a fost nevoie de niciun cod: mesajele din acest formular ajung din nou acolo.',
  // Set the form back to the address written on the website (a confirmation dialog with the account password). The
  // two names differ from the buttons of the address written on the website (settings.site.shown.change and .back):
  // both parts are in one card, and a list of buttons reads them side by side.
  'settings.site.contact.back': 'Readu formularul la adresa publicată pe site',
  'settings.site.contact.backTitle': 'Readuci formularul la adresa publicată pe site?',
  'settings.site.contact.backMessage': 'Mesajele din acest formular vor ajunge din nou la adresa publicată pe site: {published}',
  'settings.site.contact.backConfirm': 'Revino',
  'settings.site.contact.backDone': 'Gata: mesajele din acest formular ajung din nou la adresa publicată pe site: {published}',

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
  'settings.owner.intro': 'Setările serverului jurnalului și ale site-ului său. Doar tu, ca proprietar, vezi această pagină.',
  'settings.owner.loadFailed': 'Detaliile serverului jurnalului nu au putut fi citite.',
  'settings.owner.notOwnerNow':
    'Serverul jurnalului nu consideră acum acest cont proprietarul său, așa că nu există nimic de afișat aici. Proprietarul se setează chiar pe server (DIARY_OWNER_ID).',
  'settings.ownerPointer.text':
    'Cardurile „E-mail pentru resetarea parolei”, „Site”, „Domeniu” și „Server” se află pe pagina „Setările proprietarului”, pe care doar tu o vezi. Este imediat după „Setări” în meniu.',
  'settings.ownerPointer.open': 'Deschide Setările proprietarului',
  // The Website card: the address written on the website (src/pages/settings/SiteShown.tsx), the first part of the
  // card. "The address written on the website" is the phrase of the card's other part (settings.site.contact.*); "the
  // original address" is the one the release wrote into the pages. Keep {published}, {original} and {address} (e-mail
  // addresses, shown left to right) at the end, after a colon. {time} = a clock time on the device.
  // settings.site.contact.otherWaiting is shown in the part of the "Contact us" form. Reused in this part:
  // settings.site.contact.isOwn, .newAddress, .repeat, .mismatch, .invalid, .latinOnly, .duty, .sendCode,
  // .pendingTitle, .codeSent, .noMail, .resend, .resent, .cancelChange, .backConfirm, and settings.server.email.*.
  'settings.site.shown.title': 'Adresa publicată pe site',
  'settings.site.shown.now': 'Site-ul afișează această adresă: {published}',
  'settings.site.shown.isOriginal': 'Aceasta este adresa originală a site-ului.',
  'settings.site.shown.where':
    'Este scrisă pe paginile site-ului, pe pagina care spune că un mesaj nu a fost trimis, precum și în politica de confidențialitate, în condițiile de utilizare, pe pagina de asistență și pe pagina de ștergere a contului, în toate cele 20 de limbi.',
  'settings.site.shown.storesKeep':
    'Paginile aplicației din Google Play și din Microsoft Store afișează în continuare adresa originală până când o schimbi chiar tu acolo: {original}',
  'settings.site.shown.keepReading':
    'Citește în continuare și căsuța de e-mail originală: cei care i-au scris înainte îi pot scrie din nou, iar acolo ajunge un e-mail despre fiecare schimbare a acestor adrese.',
  'settings.site.shown.unreadable':
    'Adresa pe care ai ales-o pentru site nu a putut fi citită pe server, așa că site-ul afișează adresa sa originală. Ca să afișezi din nou adresa ta, schimb-o aici.',
  'settings.site.shown.unavailable':
    'Adresa publicată pe site nu poate fi schimbată pe acest server: paginile site-ului nu conțin adresa originală (vezi manualul de operare).',
  'settings.site.shown.sendingOff':
    'O adresă nouă are nevoie de un cod prin e-mail, iar trimiterea e-mailurilor nu este configurată (cardul „E-mail pentru resetarea parolei”). „Revino la adresa originală” funcționează în continuare.',
  'settings.site.shown.otherWaiting':
    'O schimbare a adresei formularului „Contactează-ne” își așteaptă codul. Ca să schimbi adresa publicată pe site, confirmă sau anulează mai întâi acea schimbare.',
  // Shown in the part of the "Contact us" form while a change of the address written on the website waits for its code
  'settings.site.contact.otherWaiting':
    'O schimbare a adresei publicate pe site își așteaptă codul. Ca să schimbi adresa acestui formular, confirmă sau anulează mai întâi acea schimbare.',
  // Shown in either part of the card in place of its "Change" button while the change form of the other part is open
  // (the card opens one form at a time); the button comes back when that form closes
  'settings.site.otherFormOpen': 'În acest card este deschisă o altă schimbare. Finalizeaz-o sau anuleaz-o mai întâi.',
  'settings.site.shown.change': 'Schimbă adresa publicată pe site',
  'settings.site.shown.formTitle': 'O adresă nouă pentru site',
  'settings.site.shown.hint':
    'Doar o adresă Gmail, cu numai litere fără diacritice (a-z), cifre și puncte înainte de „@”. La ea se trimite un cod, iar site-ul o afișează abia după ce introduci codul aici.',
  'settings.site.shown.formFollows': 'Mesajele din formularul „Contactează-ne” vor ajunge și ele la adresa nouă.',
  'settings.site.shown.formStays': 'Mesajele din formularul „Contactează-ne” ajung în continuare la adresa pe care ai ales-o pentru formular: {address}',
  'settings.site.shown.notGmailName':
    'Înainte de „@”, o adresă Gmail are doar litere fără diacritice (a-z), cifre și puncte, fără două puncte la rând și fără punct la început sau la sfârșit.',
  'settings.site.shown.sameAsNow': 'Site-ul afișează deja această adresă.',
  'settings.site.shown.codeUntil': 'Introdu-l aici până la ora {time}. Până când îl introduci, site-ul afișează în continuare adresa de mai sus.',
  'settings.site.shown.changeCancelled': 'Schimbarea a fost anulată. Site-ul afișează în continuare adresa de mai sus.',
  // Results (each followed by the outcome of the e-mail about it, as in the part of the form)
  'settings.site.shown.changed': 'Gata: site-ul afișează acum această adresă: {address}',
  'settings.site.shown.changedForm': 'Mesajele din formularul „Contactează-ne” ajung și ele acolo.',
  'settings.site.shown.changedFormStays': 'Mesajele din formularul „Contactează-ne” ajung în continuare la adresa pe care ai ales-o pentru formular: {address}',
  'settings.site.shown.checkIt': 'Ca să vezi schimbarea, deschide din nou o pagină a site-ului, de exemplu politica de confidențialitate: noua adresă este scrisă acolo.',
  'settings.site.shown.originalTyped': 'Aceasta este adresa originală a site-ului, așa că nu a fost nevoie de niciun cod: site-ul o afișează din nou.',
  // Back to the original address (a confirmation dialog with the account password; its button is settings.site.contact.backConfirm)
  'settings.site.shown.back': 'Revino la adresa originală',
  'settings.site.shown.backTitle': 'Revii la adresa originală?',
  'settings.site.shown.backMessage': 'Site-ul va afișa din nou adresa sa originală: {original}',
  'settings.site.shown.backFormFollows': 'Mesajele din formularul „Contactează-ne” vor ajunge și ele din nou acolo.',
  'settings.site.shown.backDone': 'Gata: site-ul afișează din nou adresa sa originală: {original}',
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
  'settings.domain.title': 'Domeniu',
  'settings.domain.intro':
    'O adresă proprie pentru site, de exemplu yourpersonaldiary.app. Aplicațiile și e-mailurile folosesc în continuare adresa serverului: {host}',
  'settings.domain.olderServer': 'Pentru a conecta un domeniu este nevoie de o versiune mai nouă a serverului.',
  'settings.domain.notOnFly': 'Acest server nu rulează pe Fly.io, așa că un domeniu nu poate fi conectat din aplicație.',
  'settings.domain.key.missing': 'Serverul nu are încă o cheie de domeniu. Creeaz-o cu linia de mai jos; apoi acest card afișează singur pasul următor.',
  'settings.domain.key.invalid': 'Cheia de domeniu de pe server nu este o cheie Fly.io validă. Creeaz-o din nou cu linia de mai jos.',
  'settings.domain.key.refused': 'Fly.io a refuzat cheia de domeniu: poate a fost revocată sau a expirat. Creeaz-o din nou cu linia de mai jos.',
  // The group label, the Copy button and the description of the set-up line (its own, not the disk part's)
  'settings.domain.key.setupCommand': 'Linia de configurare pentru cheia de domeniu',
  'settings.domain.key.copySetup': 'Copiază linia cheii de domeniu',
  'settings.domain.key.hint':
    'Ruleaz-o o singură dată în PowerShell pe propriul computer. Apoi serverul repornește timp de aproximativ un minut, iar acest card afișează singur pasul următor.',
  // A paragraph after the set-up line
  'settings.domain.key.risk':
    'Linia creează o cheie Fly.io, o limitează, o verifică și o salvează pe server. Cheia poate citi aplicația și îi poate adăuga, verifica și șterge certificatele de securitate; conform testelor de la Fly.io, nu poate schimba nimic altceva. Cine ar pune mâna pe ea ar putea șterge certificatele domeniului tău (domeniul nu mai funcționează atunci până când este conectat din nou) sau ar putea adăuga certificate pentru alte nume: primele zece din contul tău Fly.io sunt gratuite; fiecare în plus costă 0,10 dolari americani pe lună, iar un certificat wildcard 1 dolar american pe lună, fără limită de număr.',
  // Announced (politely) when the key became ready while the card was open
  'settings.domain.key.readyNow': 'Cheia de domeniu este gata.',
  // The form that connects a domain
  'settings.domain.connectTitle': 'Conectarea unui domeniu',
  'settings.domain.before':
    'Mai întâi cumpără domeniul de la Cloudflare (Domain Registration) și verifică acolo că reînnoirea automată este activată. Apoi introdu aici numele lui.',
  'settings.domain.name': 'Numele domeniului',
  'settings.domain.nameHint': 'Fără https:// și fără www, de exemplu yourpersonaldiary.app',
  'settings.domain.www': 'Și cu www în față',
  'settings.domain.connect': 'Conectează domeniul',
  'settings.domain.error.empty': 'Introdu numele domeniului.',
  'settings.domain.error.latinOnly': 'Un nume de domeniu are doar litere fără diacritice (a-z), cifre, puncte și cratime. Elimină literele cu diacritice și verifică limba tastaturii.',
  'settings.domain.error.bad': 'Acesta nu este un nume de domeniu valid. Compară-l cu numele pe care l-ai cumpărat.',
  'settings.domain.error.oneWord': 'Un nume de domeniu are cel puțin două părți separate de un punct, de exemplu yourpersonaldiary.app',
  'settings.domain.error.ip': 'Introdu numele domeniului, nu o adresă numerică.',
  'settings.domain.error.ours': 'Acest nume aparține deja serverului sau nu poate fi cumpărat. Introdu domeniul pe care l-ai cumpărat.',
  'settings.domain.error.wildcard': 'Un nume cu * nu poate fi conectat aici. Introdu domeniul propriu-zis.',
  // Announced (politely) when the name typed was cleaned (a scheme, a path, a trailing dot or "www." removed)
  'settings.domain.note.cleaned': 'Se folosește doar numele domeniului: {name}',
  // Step 1: the records. connectedNow is only announced (politely): after Connect, once the focus is on the step-1
  // heading, or when the records arrive later.
  'settings.domain.connectedNow': 'Fly.io cunoaște acum domeniul tău. Pasul următor: adaugă în Cloudflare înregistrările de mai jos.',
  'settings.domain.wwwFailed': 'Fly.io nu a acceptat încă numele cu www. Ca să încerci din nou, alege „Verifică acum” peste câteva minute.',
  'settings.domain.step1Title': 'Pasul 1: adaugă aceste înregistrări în Cloudflare',
  'settings.domain.step1Intro':
    'În Cloudflare, deschide domeniul tău, apoi DNS, apoi Records. Pentru fiecare înregistrare de mai jos, alege „Add record”, completează fiecare câmp așa cum apare aici - la Proxy status trebuie să scrie DNS only - și alege Save. Fiecare valoare are propriul buton de copiere.',
  // Shown in step 1 in place of the list while Fly.io has not given the records yet; after a Connect whose answer has
  // no records it is also announced (politely) in place of connectedNow
  'settings.domain.recordsPending': 'Fly.io nu a dat încă înregistrările. Cardul întreabă din nou singur și le afișează aici.',
  // The heading of each record group, and the names of its rows (the values of Proxy status and TTL are "DNS only" and
  // "Auto", in English)
  'settings.domain.record.label': 'Înregistrarea {n} din {count}',
  'settings.domain.record.type': 'Tip (Type)',
  'settings.domain.record.name': 'Nume (Name)',
  'settings.domain.record.apex': '@ înseamnă domeniul însuși: introdu @ exact așa.',
  'settings.domain.record.ipv4': 'Adresă IPv4 (IPv4 address)',
  'settings.domain.record.ipv6': 'Adresă IPv6 (IPv6 address)',
  'settings.domain.record.target': 'Țintă (Target)',
  'settings.domain.record.copyName': 'Copiază numele înregistrării {n}',
  'settings.domain.record.copyValue': 'Copiază valoarea înregistrării {n}',
  'settings.domain.record.proxy': 'Stare proxy (Proxy status)',
  'settings.domain.record.ttl': 'TTL',
  'settings.domain.dnsOnly': 'Verifică la fiecare înregistrare că Proxy status este DNS only, nu Proxied.',
  // A button after the list: the records as the lines of a zone file, for Cloudflare's Import
  'settings.domain.copyZone': 'Copiază înregistrările ca fișier de zonă (zone file)',
  // Step 2: the certificate and the state of each name
  'settings.domain.step2Title': 'Pasul 2: așteaptă certificatul de securitate',
  'settings.domain.step2Intro':
    'După ce salvezi înregistrările, alege „Verifică acum”. Obținerea certificatelor durează de obicei câteva minute; cât timp acest card este deschis, le urmărește singur și anunță fiecare schimbare.',
  // Announced only (a name, then its new state)
  'settings.domain.status.announce': '{name}: {state}',
  'settings.domain.state.waitingDns': 'Se așteaptă înregistrările. După ce le salvezi, alege „Verifică acum”.',
  'settings.domain.state.proxied':
    'Numele nu indică încă spre server. În Cloudflare, setează Proxy status pentru fiecare înregistrare a acestui nume la DNS only, nu Proxied, și compară valoarea ei cu valoarea afișată aici.',
  'settings.domain.state.wrongAddress': 'Numele indică spre altă adresă. Compară fiecare înregistrare a acestui nume cu valorile afișate aici.',
  'settings.domain.state.missingAaaa': 'Lipsește înregistrarea AAAA. Fly.io are nevoie de ea ca să vadă că domeniul este al tău.',
  'settings.domain.state.issuing': 'Înregistrările sunt corecte. Fly.io obține certificatul de securitate, de obicei în câteva minute.',
  'settings.domain.state.ready': 'Gata: numele funcționează cu HTTPS.',
  'settings.domain.state.rateLimited': 'Let’s Encrypt, care emite certificatul, a cerut să se aștepte până la {time}. Nu trebuie să faci nimic: Fly.io încearcă din nou singur.',
  'settings.domain.state.stalled':
    'Durează mai mult decât de obicei. Verifică înregistrările din Cloudflare și dacă Proxy status al lor este DNS only; dacă mâine tot nu este gata, vezi manualul de operare.',
  'settings.domain.state.caa': 'O înregistrare CAA din Cloudflare nu permite Let’s Encrypt. Șterge acea înregistrare sau adaugă-i letsencrypt.org.',
  // Fly.io's own English sentence follows (lang="en")
  'settings.domain.state.flyProblem': 'Fly.io raportează o problemă cu acest nume. Urmează chiar cuvintele lui, în engleză.',
  'settings.domain.state.notApex':
    'Acest nume face parte dintr-un domeniu mai mare, așa că înregistrările lui ar avea nevoie de alt nume decât @. Acest card conectează doar domenii întregi: elimină-l și introdu domeniul pe care l-ai cumpărat.',
  'settings.domain.state.notAtFly': 'Fly.io nu cunoaște acest nume. Ca să-l adaugi din nou, alege „Verifică acum”.',
  'settings.domain.checkedAt': 'Ultima verificare: {time}.',
  'settings.domain.checkNow': 'Verifică acum',
  // Announced (politely)
  'settings.domain.checkWait': 'Fly.io poate fi întrebat din nou despre acest domeniu de la {time}.',
  'settings.domain.noChange': 'Verificat: nu s-a schimbat nimic.',
  // Ready ({time} of reached: a hint only, with its date when it is not today)
  'settings.domain.works': 'Domeniul tău funcționează: {address}',
  'settings.domain.copyAddress': 'Copiază adresa',
  'settings.domain.reached': 'O vizită prin domeniul tău a ajuns la server la {time}.',
  'settings.domain.rootNote': 'Adresa deschide site-ul. Aplicațiile și e-mailurile folosesc în continuare adresa serverului.',
  // Removal (a confirmation dialog with the account password)
  'settings.domain.remove': 'Elimină domeniul',
  'settings.domain.removeTitle': 'Elimini domeniul?',
  'settings.domain.removeMessage': 'Serverul nu va mai răspunde pe acest domeniu, iar certificatele lui de la Fly.io vor fi șterse: {domain}',
  'settings.domain.removeNote':
    'Domeniul rămâne al tău la Cloudflare. Dacă același nume este conectat de mai mult de cinci ori într-o săptămână, certificatul lui poate întârzia cu câteva zile.',
  'settings.domain.removeConfirm': 'Elimină',
  'settings.domain.removed':
    'Gata: domeniul a fost eliminat. Acum șterge înregistrările lui din Cloudflare (DNS > Records), ca numele să nu poată duce mai târziu la o adresă pe care serverul nu o mai are.',
  'settings.domain.removedFlyKept':
    'Gata: serverul nu mai răspunde pe domeniu. Fly.io nu a putut fi contactat ca să-i șteargă certificatele; acestea nu costă nimic și pot fi șterse mai târziu din panoul Fly.io. Acum șterge înregistrările domeniului din Cloudflare (DNS > Records), ca numele să nu poată duce mai târziu la o adresă pe care serverul nu o mai are.',
  // Trouble (notAnswering is announced politely while the server restarts: the card keeps its last view)
  'settings.domain.notAnswering': 'Serverul nu răspunde acum; cardul întreabă în continuare.',
  'settings.domain.flyUnavailable': 'Fly.io nu a răspuns, așa că starea de mai jos poate fi veche. Cardul întreabă în continuare.',
  'settings.domain.flyChanged':
    'Fly.io a răspuns într-un mod pe care acest server nu îl cunoaște, așa că deocamdată cardul nu poate adăuga sau șterge certificate. Un domeniu care funcționează continuă să funcționeze (vezi manualul de operare).',
};
export default messages;
