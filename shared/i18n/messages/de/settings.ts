/** de - settings messages. Keys are prefixed 'settings.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Language card (src/pages/settings/LanguageSection.tsx, src/context/LanguageContext.tsx)
  'settings.language.title': 'Sprache',
  'settings.language.label': 'Sprache der Oberfläche',
  'settings.language.hint':
    'Das ganze Tagebuch wechselt sofort in die gewählte Sprache. Vor der Anmeldung wird die Auswahl auf diesem Gerät gespeichert, nach der Anmeldung in deinem Konto.',
  'settings.language.changed': 'Sprache geändert: {language}',
  'settings.language.saveFailed': 'Die Sprache wurde auf diesem Gerät geändert, konnte aber nicht im Konto gespeichert werden.',

  // Page titles (src/pages/SettingsPage.tsx, BackupPage.tsx)
  'settings.title': 'Einstellungen',
  'settings.backup.pageTitle': 'Backup, Wiederherstellung und Export',
  'settings.actionCancelled': 'Der Vorgang wurde abgebrochen.',

  // Account card (src/pages/settings/AccountSection.tsx, ProfileEditor.tsx, ChangePasswordDialog.tsx)
  'settings.account.title': 'Konto',
  'settings.account.anonymousText':
    'Einstellungen für Konto, Sicherheit, Erinnerungen und Daten sind nach der Anmeldung verfügbar. Anzeigeeinstellungen werden auch ohne Konto auf diesem Gerät gespeichert.',
  'settings.account.setEmail': 'Festlegen',
  'settings.account.setEmailTitle': 'E-Mail-Adresse festlegen',
  'settings.account.emailSaved': 'Die E-Mail-Adresse wurde gespeichert.',
  'settings.account.editDetails': 'Angaben bearbeiten',
  'settings.account.editDetailsHint': 'Der Vorname wird auch für die Begrüßung oben im Tagebuch verwendet.',
  'settings.account.emailPassword': 'Passwort deines Kontos',
  'settings.account.emailPasswordHint': 'Nötig, um die E-Mail-Adresse zu ändern, weil an sie die E-Mails zum Zurücksetzen des Passworts gehen.',
  'settings.account.profileSaved': 'Deine Angaben wurden gespeichert.',
  'settings.account.noChanges': 'Es wurde nichts geändert.',
  'settings.account.changePassword': 'Passwort ändern',
  'settings.account.logout': 'Abmelden',
  'settings.account.logoutQuestion': 'Vom Tagebuch abmelden? Um zurückzukommen, musst du Benutzername und Passwort eingeben.',
  'settings.account.oldPassword': 'Altes Passwort',
  'settings.account.newPassword': 'Neues Passwort',
  'settings.account.confirmNewPassword': 'Neues Passwort bestätigen',
  'settings.account.newPasswordHint': 'Mindestens {min} Zeichen, mit Buchstaben und Ziffern',
  'settings.account.passwordChanged': 'Das Passwort wurde erfolgreich geändert',
  'settings.account.wrongOldPassword': 'Das alte Passwort ist falsch. Bitte versuche es erneut.',
  'settings.account.passwordChangeHint': 'Beim Ändern des Passworts wird das Tagebuch neu verschlüsselt und alle anderen Geräte werden abgemeldet.',
  // Account ID row (hosted server only): the server owner copies it to turn the owner cards on.
  'settings.account.accountId': 'Konto-ID',
  'settings.account.copyAccountId': 'Konto-ID kopieren',
  'settings.account.accountIdCopied': 'Konto-ID kopiert',
  'settings.account.accountIdCopyFailed': 'Kopieren fehlgeschlagen. Markiere die Konto-ID und kopiere sie von Hand.',
  'settings.account.accountIdHint': 'Nur der Eigentümer des Servers braucht sie, um die Eigentümer-Bereiche einzuschalten.',

  // Connected devices (src/pages/settings/SessionsList.tsx)
  'settings.devices.title': 'Verbundene Geräte',
  'settings.devices.hint': 'Alle Geräte, die derzeit bei diesem Konto angemeldet sind. Wenn du ein Gerät trennst, endet seine Sitzung sofort.',
  'settings.devices.current': 'Dieses Gerät',
  'settings.devices.remembered': 'Angemeldet bleiben',
  'settings.devices.unknown': 'Unbenanntes Gerät',
  'settings.devices.connectedAt': 'Angemeldet seit',
  'settings.devices.lastSeen': 'Letzte Aktivität',
  'settings.devices.revoke': 'Trennen',
  'settings.devices.revokeName': '{device} trennen',
  'settings.devices.none': 'Keine verbundenen Geräte.',
  'settings.devices.revoked': 'Das Gerät „{device}“ wurde getrennt.',

  // Display card (src/pages/settings/DisplaySection.tsx)
  'settings.display.title': 'Anzeige',
  'settings.display.theme': 'Design',
  'settings.display.themeOption.system': 'Wie im System',
  'settings.display.themeOption.light': 'Hell',
  'settings.display.themeOption.dark': 'Dunkel',
  'settings.display.themeOption.highContrast': 'Hoher Kontrast',
  'settings.display.themeChanged': 'Design geändert: {label}',
  'settings.display.fontScale': 'Textgröße',
  'settings.display.fontScaleOption.small': 'Klein ({percent} %)',
  'settings.display.fontScaleOption.normal': 'Normal ({percent} %)',
  'settings.display.fontScaleOption.large': 'Groß ({percent} %)',
  'settings.display.fontScaleOption.veryLarge': 'Sehr groß ({percent} %)',
  'settings.display.fontScaleOption.huge': 'Riesig ({percent} %)',
  'settings.display.fontScaleOption.custom': 'Benutzerdefiniert ({percent} %)',
  'settings.display.fontScaleChanged': 'Textgröße geändert: {label}',
  'settings.display.reduceMotion': 'Bewegung reduzieren',
  'settings.display.reduceMotionHint': 'Schaltet Animationen und Übergänge in der Oberfläche aus.',
  'settings.display.reduceMotionOn': 'Bewegung reduzieren ist eingeschaltet.',
  'settings.display.reduceMotionOff': 'Bewegung reduzieren ist ausgeschaltet.',
  'settings.display.firstDayOfWeek': 'Erster Tag der Woche',
  'settings.display.sunday': 'Sonntag',
  'settings.display.monday': 'Montag',
  'settings.display.firstDayChanged': 'Die Woche beginnt jetzt am {label}.',
  'settings.display.anonymousHint': 'Die Einstellungen werden in diesem Browser gespeichert. Nach der Anmeldung werden sie in deinem Konto gespeichert.',

  // Security card (src/pages/settings/SecuritySection.tsx)
  'settings.security.title': 'Sicherheit',
  'settings.security.autoLock': 'Automatisch sperren bei Inaktivität',
  'settings.security.autoLockHint': 'Nach der gewählten Zeit zeigt das Tagebuch einen Sperrbildschirm und fragt nach dem Passwort. Du bleibst angemeldet.',
  'settings.security.autoLockOff': 'Aus',
  'settings.security.autoLockChanged': 'Automatische Sperre: {label}',
  'settings.security.lockNow': 'Jetzt sperren',
  'settings.security.lockNowHint': 'Du kannst auch jederzeit mit Strg+L sperren.',

  // Reminders card (src/pages/settings/RemindersSection.tsx)
  'settings.reminders.title': 'Erinnerungen',
  'settings.reminders.enabled': 'Erinnerungen anzeigen',
  'settings.reminders.hint': 'Erinnerungen sind nur lokale Benachrichtigungen – auf dem Computer oder im Browser, in dem das Tagebuch geöffnet ist. Es wird nichts nach außen gesendet.',
  'settings.reminders.hintPhone': 'Auf diesem Telefon kommt eine Erinnerung als Benachrichtigung an, auch bei geschlossener App. Die Erinnerungen entstehen auf dem Telefon selbst; es wird nichts nach außen gesendet.',
  'settings.reminders.explanation': 'Die Uhrzeit der Erinnerung an eine Gewohnheit wird auf der Seite „Gewohnheiten“ festgelegt, die Erinnerung an einen Termin im Termin selbst im Kalender. Solange diese Option ausgeschaltet ist, wird keine Erinnerung angezeigt.',
  'settings.reminders.on': 'Erinnerungen sind eingeschaltet.',
  'settings.reminders.off': 'Erinnerungen sind ausgeschaltet.',
  'settings.reminders.habitsLink': 'Zur Seite „Gewohnheiten“',

  // Privacy card (src/pages/settings/PrivacySection.tsx)
  // Link to the privacy policy page of the diary server (src/components/legal/PrivacyPolicyLink.tsx)
  'settings.privacy.policyLink': 'Datenschutzerklärung',
  'settings.privacy.termsLink': 'Nutzungsbedingungen',
  'settings.privacy.title': 'Datenschutz',
  'settings.privacy.offlineLabel': 'Offline-Datenschutzmodus',
  'settings.privacy.offlineHint': 'Ist er eingeschaltet, darf die App selbst keine Netzwerkverbindung öffnen – außer zu ihrem eigenen lokalen Server. Schalte ihn nur aus, wenn du den Fernzugriff nutzt.',
  'settings.privacy.offlineOn': 'Der Offline-Datenschutzmodus ist eingeschaltet.',
  'settings.privacy.offlineOff': 'Der Offline-Datenschutzmodus ist ausgeschaltet.',
  // Data card (src/pages/settings/DataSection.tsx)
  'settings.data.title': 'Daten',
  'settings.data.reassurance': 'Deine Tagebuchdaten werden in deinem persönlichen Konto gespeichert und Ende-zu-Ende-verschlüsselt.',
  'settings.data.seedDemo': 'Beispieldaten laden',
  'settings.data.seedDemoTitle': 'Beispieldaten laden',
  'settings.data.seedDemoMessage':
    'Das Tagebuch ist gerade leer. Es werden fiktive Einträge und Gewohnheiten für etwa {days} Tage angelegt, damit du ein Gefühl für die Erkenntnisse, die Statistiken und die Suche bekommst. Du kannst sie wie jeden anderen Eintrag bearbeiten und löschen.',
  'settings.data.seedDemoConfirm': 'Laden',
  'settings.data.seedDemoDone':
    'Geladen: {entries, plural, one {# Eintrag} other {# Einträge}}, {habits, plural, one {# Gewohnheit} other {# Gewohnheiten}} und {logs, plural, one {# erfasster Gewohnheitswert} other {# erfasste Gewohnheitswerte}}.',

  // Delete account card - the last card of the page (src/pages/settings/DeleteAccountSection.tsx)
  'settings.deleteAccount.title': 'Konto löschen',
  'settings.deleteAccount.warning':
    'Wenn du dein Konto löschst, wird es zusammen mit seinem Tagebuch, seinen Gewohnheiten, Kalenderterminen und Einstellungen endgültig entfernt und auf allen Geräten abgemeldet. Es kann nicht wiederhergestellt werden. Backup-Dateien, die du an anderer Stelle gespeichert hast, sind nicht betroffen.',
  'settings.deleteAccount.button': 'Konto löschen',
  'settings.deleteAccount.dialogTitle': 'Konto „{username}“ löschen?',
  'settings.deleteAccount.passwordHint': 'Gib zur Bestätigung das Passwort des Kontos ein.',
  'settings.deleteAccount.understand': 'Mir ist bewusst, dass sich das nicht rückgängig machen lässt',
  'settings.deleteAccount.confirm': 'Konto endgültig löschen',
  'settings.deleteAccount.done': 'Alle Daten und das Konto wurden gelöscht.',
  'settings.deleteAccount.wrongPassword': 'Das Passwort ist falsch. Bitte versuche es erneut.',
  'settings.deleteAccount.ownerRemote':
    'Dein Konto ist Eigentümer des Fernzugriffs auf diesem Computer. Beim Löschen wird der Fernzugriff ausgeschaltet und seine Einstellungen (DuckDNS-Adresse und -Token, Zertifikat) werden gelöscht; das älteste verbleibende Konto wird Eigentümer und kann ihn neu einrichten.',
  'settings.deleteAccount.ownerMail':
    'Dein Konto ist Eigentümer der E-Mail zum Zurücksetzen des Passworts auf diesem Computer. Beim Löschen wird der E-Mail-Versand ausgeschaltet und seine Einstellungen (Absenderkonto und App-Passwort) werden gelöscht; das älteste verbleibende Konto wird Eigentümer und kann ihn neu einrichten.',
  'settings.deleteAccount.ownerBoth':
    'Dein Konto ist Eigentümer des Fernzugriffs und der E-Mail zum Zurücksetzen des Passworts auf diesem Computer. Beim Löschen werden beide ausgeschaltet und ihre Einstellungen (DuckDNS-Adresse und -Token, Zertifikat, Absenderkonto und App-Passwort) gelöscht; das älteste verbleibende Konto wird ihr Eigentümer und kann sie neu einrichten.',
  // The owner line on the Your Personal Diary server (hosted mode): its owner is DIARY_OWNER_ID only, and deleting
  // the owner erases the mail settings and the addresses chosen for the website (the address written on it and the
  // address of its "Contact us" form), and promotes nobody (server/src/hosted/owner.ts, server/src/hosted/site-contact.ts,
  // docs/API.md "בעלות"). It names the page exactly as its title: "Owner settings" (shell.route.ownerSettings). A
  // connected domain is not bound to the owner account, so it keeps working (docs/server-tasks/OWNER-PAGE.md, decision
  // I.17); if the Domain card waits for a later version, the sentence "A connected domain keeps working." is left out.
  'settings.deleteAccount.ownerHosted':
    'Dein Konto ist Eigentümer des Tagebuch-Servers. Beim Löschen werden die E-Mails zum Zurücksetzen des Passworts für alle Konten und die Nachrichten des Formulars „Kontakt“ der Website eingestellt, und die E-Mail-Einstellungen (Absenderkonto und App-Passwort) sowie die Adressen, die du für die Website gewählt hast, werden gelöscht; die Website zeigt dann wieder ihre ursprüngliche Adresse. Eine verbundene Domain funktioniert weiter. Kein anderes Konto wird Eigentümer, daher kann niemand mehr die Seite „Eigentümer-Einstellungen“ öffnen oder ein Serverarchiv erstellen. Wenn du dich erneut registrierst, bekommt dein neues Konto eine neue Konto-ID, die auf dem Server erneut als DIARY_OWNER_ID eingetragen werden muss.',

  // Diagnostics card (src/pages/settings/DiagnosticsSection.tsx, desktop only)
  'settings.diagnostics.title': 'Diagnose',
  'settings.diagnostics.hint': 'Technische Informationen über den lokalen Server, der im Hintergrund läuft. Hilfreich, wenn etwas nicht funktioniert.',
  'settings.diagnostics.uiVersion': 'Version der Oberfläche',
  'settings.diagnostics.serverVersion': 'Server-Version',
  'settings.diagnostics.port': 'Port',
  'settings.diagnostics.lanStatus': 'Netzwerkzugriff',
  'settings.diagnostics.lanOn': 'Ein',
  'settings.diagnostics.lanOff': 'Aus',
  'settings.diagnostics.startedAt': 'Gestartet',
  'settings.diagnostics.showServerLog': 'Server-Protokoll anzeigen',
  'settings.diagnostics.hideServerLog': 'Server-Protokoll ausblenden',
  'settings.diagnostics.serverLog': 'Server-Protokoll',
  'settings.diagnostics.serverLogEmpty': 'Das Server-Protokoll ist leer.',
  'settings.diagnostics.serverLogLoaded': 'Server-Protokoll geladen: {count, plural, one {# Zeile} other {# Zeilen}}.',
  'settings.diagnostics.serverLogFailed': 'Das Server-Protokoll konnte nicht gelesen werden.',
  'settings.diagnostics.restartServer': 'Server neu starten',
  'settings.diagnostics.restartTitle': 'Server wird neu gestartet',
  'settings.diagnostics.restartMessage':
    'Der lokale Server wird beendet und wieder gestartet, und die Oberfläche wird neu geladen, um sich erneut mit ihm zu verbinden. Wenn „Angemeldet bleiben“ nicht aktiviert war, musst du dich eventuell neu anmelden.',
  'settings.diagnostics.restartConfirm': 'Neu starten',
  'settings.diagnostics.restarting': 'Der Server wird neu gestartet. Die Oberfläche wird gleich neu geladen.',
  'settings.diagnostics.restartFailed': 'Der Server konnte nicht neu gestartet werden.',

  // Data card: phone (LAN) access, desktop only (src/pages/settings/LanAccessSection.tsx)
  'settings.lan.title': 'Smartphone-Zugriff im Heimnetz',
  'settings.lan.label': 'Smartphone-Zugriff im Heimnetz',
  'settings.lan.hint': 'Der lokale Server ist dann auch im WLAN zu Hause erreichbar, sodass du dasselbe Tagebuch auf dem Smartphone öffnen kannst. Die Daten verlassen dein Zuhause nie.',
  'settings.lan.onlyFromComputer': 'Der Smartphone-Zugriff kann nur auf dem Computer ein- oder ausgeschaltet werden, auf dem das Tagebuch installiert ist.',
  'settings.lan.enabled': 'Der Smartphone-Zugriff ist eingeschaltet.',
  'settings.lan.disabled': 'Der Smartphone-Zugriff ist ausgeschaltet.',
  'settings.lan.ownerOnly': 'Nur das Konto, dem dieser Computer gehört (das erste darauf erstellte Konto), kann den Zugriff vom Handy ein- oder ausschalten.',
  'settings.lan.statusOn': 'Der Zugriff vom Handy ist eingeschaltet.',
  'settings.lan.statusOff': 'Der Zugriff vom Handy ist ausgeschaltet.',
  'settings.lan.confirmTitle': 'Zugriff vom Handy einschalten',
  'settings.lan.confirmMessage': 'Handys und Computer im Heimnetz können dann die Anmeldeseite des Tagebuchs öffnen. Gib zur Bestätigung dein Kontopasswort ein.',
  'settings.lan.urlsTitle': 'Adressen zum Öffnen auf dem Smartphone',
  'settings.lan.noUrls': 'Es wurde keine Netzwerkadresse gefunden. Prüfe, ob der Computer mit dem WLAN verbunden ist, und versuche es erneut.',
  'settings.lan.copy': 'Kopieren',
  'settings.lan.copyName': '{url} kopieren',
  'settings.lan.copied': 'Die Adresse {url} wurde kopiert.',
  'settings.lan.copyFailed': 'Kopieren fehlgeschlagen. Du kannst die Adresse markieren und von Hand kopieren.',
  'settings.lan.instructionsTitle': 'So verbindest du dich vom Smartphone aus',
  'settings.lan.instructions.sameNetwork': 'Achte darauf, dass das Smartphone mit demselben WLAN verbunden ist wie der Computer.',
  'settings.lan.instructions.openUrl': 'Öffne eine der Adressen oben im Browser des Smartphones und melde dich mit demselben Benutzernamen und Passwort an.',
  'settings.lan.instructions.firewall': 'Beim ersten Mal fragt die Windows-Firewall eventuell nach einer Erlaubnis – erlaube den Zugriff nur in privaten Netzwerken.',
  'settings.lan.instructions.sameServer': 'Das Smartphone sieht genau das, was auf dem Computer passiert, weil beide mit demselben lokalen Server arbeiten.',

  // Backup page: backup card (src/pages/settings/BackupCreateSection.tsx)
  'settings.backup.title': 'Backup',
  'settings.backup.explanation':
    'Die Backup-Datei ist eine verschlüsselte Kopie des gesamten Tagebuchs (Einträge, Gewohnheiten, Kalendertermine und Einstellungen) im Format .mpd. Bewahre sie an einem sicheren Ort auf – zum Beispiel auf einer externen Festplatte. Ohne das Passwort lässt sie sich nicht öffnen.',
  'settings.backup.ownPassword': 'Eigenes Passwort für das Backup',
  'settings.backup.ownPasswordHint': 'Standardmäßig wird das Backup mit dem Passwort des Kontos verschlüsselt. Du kannst für diese Datei ein anderes Passwort wählen.',
  'settings.backup.password': 'Backup-Passwort',
  'settings.backup.passwordConfirm': 'Backup-Passwort bestätigen',
  'settings.backup.create': 'Backup-Datei erstellen',
  'settings.backup.fileFilter': 'Verschlüsselte Backup-Datei',
  'settings.backup.created': 'Backup erstellt: {fileName} ({size}).',

  // Backup page: restore card (src/pages/settings/RestoreSection.tsx)
  'settings.restore.title': 'Aus Backup wiederherstellen',
  'settings.restore.explanation': 'Beim Wiederherstellen wird das aktuelle Tagebuch durch den Inhalt der Backup-Datei ersetzt. Das Passwort des Kontos ändert sich nicht.',
  'settings.restore.pickFile': 'Backup-Datei auswählen',
  'settings.restore.fileField': 'Backup-Datei',
  'settings.restore.fileHint': 'Eine .mpd-Datei, die auf dieser Seite erstellt wurde.',
  'settings.restore.chosenFile': 'Datei',
  'settings.restore.fileSize': 'Größe',
  'settings.restore.fileStatus': 'Status',
  'settings.restore.inspecting': 'Datei wird geprüft…',
  'settings.restore.action': 'Aus dem Backup wiederherstellen',
  'settings.restore.confirmTitle': 'Aus dem Backup wiederherstellen?',
  'settings.restore.warning':
    'Das aktuelle Tagebuch – alle Einträge, Gewohnheiten, Kalendertermine und Einstellungen – wird durch den Inhalt der Backup-Datei ersetzt. Das kann nicht rückgängig gemacht werden. Es empfiehlt sich, zuerst ein Backup des aktuellen Tagebuchs zu erstellen.',
  'settings.restore.confirm': 'Wiederherstellen',
  'settings.restore.done': 'Wiederherstellung abgeschlossen: {entries, plural, one {# Eintrag} other {# Einträge}} und {habits, plural, one {# Gewohnheit} other {# Gewohnheiten}}.',
  'settings.restore.needFile': 'Wähle eine Backup-Datei aus',
  'settings.restore.invalidFile': 'Die ausgewählte Datei ist keine gültige Backup-Datei',

  // Backup page: export card (src/pages/settings/ExportSection.tsx)
  'settings.export.title': 'Export',
  'settings.export.explanation':
    'Der Export erstellt eine lesbare (unverschlüsselte) Datei mit den Einträgen, zum Beispiel zum Lesen, Drucken oder für ein anderes Programm. Bewahre sie entsprechend sorgfältig auf. In TXT, JSON und PDF enthält die Datei auch die Kalendertermine.',
  'settings.export.format': 'Format',
  'settings.export.formatOption.txt': 'TXT – Text',
  'settings.export.formatOption.csv': 'CSV – Tabelle',
  'settings.export.formatOption.json': 'JSON – vollständige Daten',
  'settings.export.formatOption.pdf': 'PDF – Dokument',
  'settings.export.formatHint.txt': 'Eine einfache Textdatei, die sich auf jedem Computer und Smartphone öffnen lässt',
  'settings.export.formatHint.csv': 'Zum Öffnen in Excel oder einer Tabellenkalkulation',
  'settings.export.formatHint.json': 'Alle Felder, geeignet für den Umzug in ein anderes Programm',
  'settings.export.formatHint.pdf': 'Ein formatiertes Dokument zum Lesen und Drucken',
  'settings.export.filter.txt': 'Textdatei',
  'settings.export.filter.csv': 'CSV-Datei',
  'settings.export.filter.json': 'JSON-Datei',
  'settings.export.filter.pdf': 'PDF-Dokument',
  'settings.export.from': 'Von Datum',
  'settings.export.to': 'Bis Datum',
  'settings.export.rangeHint': 'Leer lassen, um das ganze Tagebuch zu exportieren.',
  'settings.export.rangeError': 'Das Enddatum muss gleich dem Startdatum sein oder danach liegen',
  'settings.export.includeHabits': 'Gewohnheiten und ihre Werte einschließen',
  'settings.export.includeHabitsCsv': 'Eine CSV-Datei enthält nur die Einträge. Gewohnheiten sind in TXT, JSON und PDF enthalten.',
  'settings.export.action': 'Exportieren',
  'settings.export.done': 'Export abgeschlossen: {count, plural, one {# Eintrag} other {# Einträge}}.',
  'settings.export.doneWithFile': 'Export abgeschlossen: {count, plural, one {# Eintrag} other {# Einträge}}. {fileName}',
  'settings.export.downloaded': 'Export abgeschlossen. Die Datei {fileName} wurde heruntergeladen.',

  // Remote access card (src/pages/settings/RemoteAccessSection.tsx; the Privacy card's confirmation in PrivacySection.tsx)
  'settings.remote.title': 'Fernzugriff',
  'settings.remote.intro':
    'Öffne dein Tagebuch von überall – auf dem Smartphone oder einem anderen Computer – unter deiner eigenen DuckDNS-Adresse. Das Tagebuch bleibt auf diesem Computer und nichts wird in eine Cloud hochgeladen: Dieser Computer antwortet über eine verschlüsselte HTTPS-Verbindung.',
  'settings.remote.switchLabel': 'Zugriff aus dem Internet erlauben',
  'settings.remote.switchHint':
    'Standardmäßig aus. Solange er eingeschaltet ist, kontaktiert dieser Computer DuckDNS (damit deine Adresse hierher zeigt) und Let’s Encrypt (für das Sicherheitszertifikat); deshalb wird der Offline-Datenschutzmodus ausgeschaltet.',
  'settings.remote.enabled': 'Der Fernzugriff wurde eingeschaltet. Die Einrichtung kann etwa zwei Minuten dauern; der Status unten aktualisiert sich von selbst.',
  'settings.remote.disabled': 'Der Fernzugriff wurde ausgeschaltet. Das Tagebuch kann nicht mehr aus dem Internet geöffnet werden.',
  'settings.remote.offlineTurnedOff': 'Der Offline-Datenschutzmodus wurde ausgeschaltet, weil der Fernzugriff sich mit DuckDNS und Let’s Encrypt verbindet.',
  'settings.remote.detailsTitle': 'Verbindungsdaten',
  'settings.remote.hostname': 'DuckDNS-Adresse',
  'settings.remote.hostnameHint': 'Der Name, den du bei duckdns.org angelegt hast, zum Beispiel yourpersonaldiary.duckdns.org.',
  'settings.remote.hostnameInvalid': 'Gib einen DuckDNS-Namen wie yourpersonaldiary.duckdns.org ein (lateinische Buchstaben ohne Umlaute, Ziffern und Bindestriche).',
  'settings.remote.token': 'DuckDNS-Token',
  'settings.remote.tokenHint':
    'Wird nach der Anmeldung oben auf deiner Seite bei duckdns.org angezeigt. Es wird verschlüsselt auf diesem Computer gespeichert und nie wieder angezeigt.',
  'settings.remote.tokenSaved': 'Ein Token ist gespeichert. Lass das Feld leer, um es zu behalten, oder gib ein neues Token ein, um es zu ersetzen.',
  'settings.remote.tokenMissing': 'Gib dein DuckDNS-Token ein.',
  'settings.remote.tokenInvalid': 'Ein DuckDNS-Token sieht so aus: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx (Ziffern und die Buchstaben a bis f).',
  'settings.remote.showToken': 'Token anzeigen',
  'settings.remote.publicPort': 'Port am Router',
  'settings.remote.publicPortHint':
    'Der Port, über den das Internet diesen Computer erreicht. 443 ist der Standardport für HTTPS; ändere ihn nur, wenn dein Internetanbieter ihn sperrt.',
  'settings.remote.portInvalid': 'Gib eine ganze Zahl zwischen 1 und 65535 ein.',
  'settings.remote.upnp': 'Router-Port automatisch öffnen (UPnP)',
  'settings.remote.upnpHint': 'Funktioniert mit den meisten Heimroutern. Falls nicht, erklärt die Anleitung unten, wie du den Port von Hand öffnest.',
  'settings.remote.save': 'Angaben speichern',
  'settings.remote.saved': 'Die Angaben zum Fernzugriff wurden gespeichert.',
  'settings.remote.test': 'Verbindung testen',
  'settings.remote.testTitle': 'Ergebnisse des Verbindungstests',
  'settings.remote.testDone': 'Verbindungstest abgeschlossen: {passed} von {total} Prüfungen bestanden.',
  'settings.remote.statusTitle': 'Status',
  'settings.remote.busy': 'Der Fernzugriff wird eingerichtet. Das kann etwa zwei Minuten dauern; die Liste aktualisiert sich von selbst.',
  'settings.remote.ready': 'Der Fernzugriff ist bereit. Die Adresse deines Tagebuchs: {url}',
  'settings.remote.failed': 'Der Fernzugriff konnte nicht eingerichtet werden: {message}',
  'settings.remote.lastError': 'Letztes Problem: {message}',
  'settings.remote.nextRetry': 'Nächster automatischer Versuch: {time}.',
  'settings.remote.stepAt': 'Aktualisiert: {time}',
  'settings.remote.state.idle': 'Nicht gestartet',
  'settings.remote.state.running': 'Läuft',
  'settings.remote.state.ok': 'Erledigt',
  'settings.remote.state.error': 'Fehlgeschlagen',
  'settings.remote.state.warning': 'Warnung',
  'settings.remote.state.skipped': 'Übersprungen',
  'settings.remote.step.duckdns': 'DuckDNS-Adresse',
  'settings.remote.step.certificate': 'Sicherheitszertifikat (Let’s Encrypt)',
  'settings.remote.step.listener': 'Sichere Verbindung (HTTPS)',
  'settings.remote.step.upnp': 'Router-Port',
  'settings.remote.check.duckdns': 'DuckDNS-Aktualisierung',
  'settings.remote.check.upnp': 'Router (UPnP)',
  'settings.remote.check.dns': 'Adressauflösung (DNS)',
  'settings.remote.check.https': 'HTTPS-Verbindung',
  'settings.remote.publicIp': 'Öffentliche IP-Adresse',
  'settings.remote.unknown': 'Unbekannt',
  'settings.remote.certificate': 'Zertifikat',
  'settings.remote.certificateValid':
    'Gültig bis {date} ({days, plural, one {noch # Tag} other {noch # Tage}}), ausgestellt von {issuer}. Es wird automatisch erneuert.',
  'settings.remote.certificateStaging': 'Dies ist ein Testzertifikat (Let’s Encrypt Staging); Browser zeigen dafür eine Warnung an.',
  'settings.remote.noCertificate': 'Noch kein Zertifikat.',
  'settings.remote.renew': 'Zertifikat erneuern',
  'settings.remote.renewStarted': 'Die Erneuerung des Zertifikats wurde gestartet. Das kann etwa zwei Minuten dauern.',
  'settings.remote.urlTitle': 'Die Adresse deines Tagebuchs',
  'settings.remote.urlHint': 'Öffne diese Adresse auf deinem Smartphone oder auf einem beliebigen Computer und melde dich mit deinem Benutzernamen und Passwort an.',
  'settings.remote.noUrl': 'Die Adresse erscheint hier, sobald die sichere Verbindung bereit ist.',
  'settings.remote.qrLabel': 'QR-Code der Adresse {url}',
  'settings.remote.qrHint': 'Scanne den Code mit der Kamera des Smartphones, um die Adresse zu öffnen.',
  'settings.remote.instructionsTitle': 'So funktioniert es und das brauchst du',
  'settings.remote.instructions.account':
    'Lege ein kostenloses Konto bei duckdns.org an, füge einen Namen hinzu (zum Beispiel yourpersonaldiary) und kopiere das Token, das auf der Seite angezeigt wird.',
  'settings.remote.instructions.enter':
    'Gib oben den Namen und das Token ein, aktiviere „Zugriff aus dem Internet erlauben“, gib das Passwort deines Kontos ein und wähle „Speichern“.',
  'settings.remote.instructions.firstCertificate': 'Das erste Zertifikat kann etwa zwei Minuten dauern. Die Statusliste aktualisiert sich von selbst.',
  'settings.remote.instructions.keepOn': 'Lass diesen Computer eingeschaltet und die Tagebuch-App geöffnet: Das Tagebuch ist nur erreichbar, solange beide laufen.',
  'settings.remote.instructions.manualForward':
    'Wenn sich der Router-Port nicht automatisch öffnen lässt, öffne die Einstellungen deines Routers und leite den externen Port {publicPort} (TCP) an die Adresse dieses Computers {ip}, Port {port}, weiter.',
  'settings.remote.instructions.manualForwardNoIp':
    'Wenn sich der Router-Port nicht automatisch öffnen lässt, öffne die Einstellungen deines Routers und leite den externen Port {publicPort} (TCP) an diesen Computer (seine Adresse im Heimnetz), Port {port}, weiter.',
  'settings.remote.instructions.signIn': 'Öffne auf dem Smartphone die Adresse und melde dich mit deinem Benutzernamen und Passwort an – alles, was du geschrieben hast, ist da.',
  'settings.remote.instructions.firewall':
    'Wenn die Windows-Firewall fragt, ob diary-server.exe (Teil von Your Personal Diary) zugelassen werden soll, erlaube es (dafür ist eventuell die Zustimmung eines Administrators nötig). Sonst werden Verbindungen aus dem Internet blockiert.',
  'settings.remote.instructions.atHome':
    'Zu Hause, im selben Netzwerk, lässt sich die Internetadresse eventuell nicht öffnen (viele Router unterstützen das nicht). Nutze dort stattdessen den „Smartphone-Zugriff im Heimnetz“.',
  'settings.remote.privacyNote':
    'Datenschutz: Deine Einträge bleiben auf diesem Computer und gelangen nur verschlüsselt zu den Geräten, auf denen du dich anmeldest. DuckDNS erfährt die öffentliche IP-Adresse dieses Computers und Let’s Encrypt den Namen deiner Adresse. Wer die Adresse kennt, erreicht die Anmeldeseite – verwende daher ein starkes Passwort; nach wiederholt falschen Passwörtern werden Anmeldungen von anderen Geräten für 15 Minuten gesperrt (dieser Computer kann sich immer anmelden). Über das Internet können keine neuen Konten erstellt werden.',
  'settings.remote.offlineConflictTitle': 'Offline-Datenschutzmodus einschalten?',
  'settings.remote.offlineConflictMessage':
    'Der Offline-Datenschutzmodus erlaubt die Verbindungen nicht, die der Fernzugriff braucht (DuckDNS und Let’s Encrypt). Wenn du ihn einschaltest, wird auch der Fernzugriff ausgeschaltet, und das Tagebuch kann nicht mehr aus dem Internet geöffnet werden.',
  'settings.remote.offlineConflictConfirm': 'Fernzugriff ausschalten',
  'settings.remote.disabledByOffline': 'Der Fernzugriff wurde ausgeschaltet.',
  'settings.remote.offlineConflictPassword': 'Gib das Passwort deines Kontos ein, um den Fernzugriff auszuschalten.',
  // Ownership and the locked card (only the account that set remote access up can view or change it).
  'settings.remote.ownerNote': 'Nur dein Konto kann diese Einstellungen sehen oder ändern. Andere Konten auf diesem Computer sehen diesen Bereich nicht.',
  'settings.remote.setupOwnerNote': 'Das Konto, das diese Einstellungen speichert, ist danach das einzige Konto auf diesem Computer, das sie sehen oder ändern kann.',
  'settings.remote.currentTitle': 'Aktuelle Einstellungen',
  'settings.remote.summary.state': 'Fernzugriff',
  'settings.remote.summary.on': 'Ein',
  'settings.remote.summary.off': 'Aus',
  'settings.remote.summary.tokenSaved': 'Gespeichert (verschlüsselt, wird nie angezeigt)',
  'settings.remote.summary.upnp': 'Öffnen des Router-Ports',
  'settings.remote.summary.upnpAuto': 'Automatisch (UPnP)',
  'settings.remote.summary.upnpManual': 'Von Hand in den Router-Einstellungen',
  'settings.remote.lockedHint': 'Die Einstellungen sind gesperrt. Um sie zu ändern, wähle „Einstellungen ändern“ und gib das Passwort deines Kontos ein.',
  'settings.remote.change': 'Einstellungen ändern',
  'settings.remote.unlockTitle': 'Einstellungen für den Fernzugriff ändern',
  'settings.remote.unlockMessage':
    'Zum Schutz deines Tagebuchs gib das Passwort deines Kontos ein, bevor du änderst, wo und wie es aus dem Internet erreichbar ist.',
  'settings.remote.unlocked': 'Die Einstellungen können jetzt bearbeitet werden. Ändere die Angaben und wähle dann „Speichern“.',
  'settings.remote.editCancelled': 'Es wurden keine Änderungen vorgenommen. Die Einstellungen sind wieder gesperrt.',
  'settings.remote.savedLocked': 'Die Einstellungen für den Fernzugriff wurden gespeichert und wieder gesperrt.',
  'settings.remote.password': 'Passwort deines Kontos',
  'settings.remote.passwordHint': 'Zum Speichern nötig. Danach kann nur dieses Konto den Fernzugriff sehen oder ändern.',
  'settings.remote.passwordMissing': 'Gib das Passwort deines Kontos ein.',
  'settings.remote.wrongPassword': 'Das Passwort ist falsch.',
  // E-mail for password reset (src/pages/settings/MailSection.tsx; owner-only, locked after setup, like remote access).
  'settings.mail.title': 'E-Mail zum Zurücksetzen des Passworts',
  'settings.mail.intro':
    'Wenn jemand sein Passwort vergisst, schickt ihm das Tagebuch per E-Mail einen Link und einen Code, um ein neues zu wählen. Dafür braucht das Tagebuch ein E-Mail-Konto, von dem aus es senden kann – zum Beispiel die Gmail-Adresse, die du für das Tagebuch angelegt hast.',
  'settings.mail.ownerNote':
    'Nur dein Konto kann diese Einstellungen sehen oder ändern. Andere Konten auf diesem Computer sehen diesen Bereich nicht.',
  // The Mail card on a hosted server (MailSettingsView.hostedRule; docs/server-tasks/OWNER-PAGE.md B.13): one of these
  // two paragraphs, right after the owner note. Translator note: {address} is the website's original address (an
  // e-mail address, shown left to right): keep it at the end, after the colon.
  'settings.mail.hostedRule':
    'Jede Änderung hier wird per E-Mail an die Adresse deines Kontos und an die ursprüngliche Adresse der Website gemeldet. Auf diesem Server werden E-Mails nur über Gmail gesendet, und nur von der ursprünglichen Adresse der Website: {address}',
  // The same, when the release has no original address (only the Gmail rule applies)
  'settings.mail.hostedRuleGmail':
    'Auf diesem Server werden E-Mails nur über Gmail gesendet. Jede Änderung hier wird per E-Mail an die Adresse deines Kontos gemeldet.',
  'settings.mail.setupOwnerNote':
    'Das Konto, das diese Einstellungen speichert, ist danach das einzige Konto auf diesem Computer, das sie sehen oder ändern kann.',
  'settings.mail.switchLabel': 'E-Mails zum Zurücksetzen des Passworts senden',
  'settings.mail.switchHint':
    'Solange dies eingeschaltet ist, verbindet sich das Tagebuch nur mit dem Mailserver, um E-Mails zum Zurücksetzen des Passworts und Test-E-Mails zu senden.',
  'settings.mail.detailsTitle': 'Absenderkonto',
  'settings.mail.address': 'Gmail-Adresse',
  'settings.mail.addressHint':
    'Die E-Mails werden von dieser Adresse mit dem Absendernamen „Your Personal Diary“ gesendet.',
  'settings.mail.addressInvalid': 'Gib eine gültige E-Mail-Adresse ein.',
  'settings.mail.appPassword': 'App-Passwort',
  'settings.mail.appPasswordHint':
    'Das App-Passwort aus 16 Buchstaben, das Google für das Tagebuch erstellt hat – nicht dein normales Gmail-Passwort. Leerzeichen spielen keine Rolle.',
  'settings.mail.appPasswordSaved':
    'Ein App-Passwort ist gespeichert (verschlüsselt, wird nie angezeigt). Lass das Feld leer, um es zu behalten.',
  'settings.mail.appPasswordMissing': 'Gib das App-Passwort ein.',
  'settings.mail.appPasswordGmail':
    'Ein Gmail-App-Passwort hat 16 Buchstaben. Dein normales Gmail-Passwort funktioniert hier nicht.',
  'settings.mail.advanced': 'Erweitert: Mailserver',
  'settings.mail.host': 'Postausgangsserver (SMTP)',
  'settings.mail.hostHint': 'Für Gmail: smtp.gmail.com',
  'settings.mail.hostInvalid': 'Gib den Namen des Mailservers ein, zum Beispiel smtp.gmail.com.',
  'settings.mail.port': 'Port',
  'settings.mail.portHint': '465 mit SSL/TLS, 587 mit STARTTLS',
  'settings.mail.portInvalid': 'Gib eine Portnummer von 1 bis 65535 ein.',
  'settings.mail.security': 'Verschlüsselung',
  'settings.mail.security.tls': 'SSL/TLS (meist Port 465)',
  'settings.mail.security.starttls': 'STARTTLS (meist Port 587)',
  'settings.mail.password': 'Passwort deines Kontos',
  'settings.mail.passwordHint':
    'Das Passwort deines Tagebuchkontos. Zum Speichern nötig; danach kann nur dieses Konto diese Einstellungen sehen oder ändern.',
  'settings.mail.passwordMissing': 'Gib das Passwort deines Kontos ein.',
  'settings.mail.wrongPassword': 'Das Passwort ist falsch.',
  'settings.mail.saved': 'Die E-Mail-Einstellungen wurden gespeichert.',
  'settings.mail.savedLocked': 'Die E-Mail-Einstellungen wurden gespeichert und gesperrt.',
  'settings.mail.enabled':
    'E-Mails zum Zurücksetzen des Passworts sind eingeschaltet. Wähle „Test-E-Mail senden“, um sie zu prüfen.',
  'settings.mail.disabled': 'E-Mails zum Zurücksetzen des Passworts sind ausgeschaltet.',
  'settings.mail.notReady':
    'Es können noch keine E-Mails gesendet werden: Die Angaben sind unvollständig. Wähle „Einstellungen ändern“, um sie zu vervollständigen.',
  'settings.mail.currentTitle': 'Aktuelle Einstellungen',
  'settings.mail.summary.state': 'E-Mails zum Zurücksetzen des Passworts',
  'settings.mail.summary.on': 'Ein',
  'settings.mail.summary.off': 'Aus',
  'settings.mail.summary.address': 'Gesendet von',
  'settings.mail.summary.appPassword': 'App-Passwort',
  'settings.mail.summary.appPasswordSaved': 'Gespeichert (verschlüsselt, wird nie angezeigt)',
  'settings.mail.summary.server': 'Mailserver',
  'settings.mail.summary.serverValue': '{host}, Port {port}, {security}',
  'settings.mail.lockedHint':
    'Die Einstellungen sind gesperrt. Um sie zu ändern, wähle „Einstellungen ändern“ und gib das Passwort deines Kontos ein.',
  'settings.mail.change': 'Einstellungen ändern',
  'settings.mail.unlockTitle': 'E-Mail-Einstellungen ändern',
  'settings.mail.unlockMessage':
    'Zum Schutz deines Tagebuchs gib das Passwort deines Kontos ein, bevor du das Konto änderst, von dem das Tagebuch E-Mails sendet.',
  'settings.mail.unlocked':
    'Die Einstellungen können jetzt bearbeitet werden. Ändere die Angaben und wähle dann „Speichern“.',
  'settings.mail.editCancelled': 'Es wurden keine Änderungen vorgenommen. Die Einstellungen sind wieder gesperrt.',
  'settings.mail.test': 'Test-E-Mail senden',
  'settings.mail.testHint': 'Sendet eine kurze E-Mail an deine eigene Adresse: {email}.',
  'settings.mail.testNoEmail':
    'Dein Konto hat noch keine E-Mail-Adresse. Füge unter Einstellungen > Konto eine hinzu, um die Test-E-Mail zu erhalten.',
  'settings.mail.testSent':
    'Eine Test-E-Mail wurde an {email} gesendet. Sieh im Posteingang (und im Spam-Ordner) nach.',
  'settings.mail.testFailed': 'Die Test-E-Mail konnte nicht gesendet werden. {message}',
  'settings.mail.instructionsTitle': 'So bekommst du ein Gmail-App-Passwort',
  'settings.mail.instructions.signIn':
    'Melde dich unter myaccount.google.com bei dem Gmail-Konto an, von dem das Tagebuch senden soll.',
  'settings.mail.instructions.twoStep':
    'Öffne „Sicherheit“ und schalte die Bestätigung in zwei Schritten ein. Google bietet App-Passwörter nur für Konten mit Bestätigung in zwei Schritten an.',
  'settings.mail.instructions.create':
    'Öffne myaccount.google.com/apppasswords (oder suche in deinem Google-Konto nach „App-Passwörter“), gib einen Namen wie „Your Personal Diary“ ein und wähle „Erstellen“.',
  'settings.mail.instructions.copy':
    'Google zeigt einmalig ein Passwort aus 16 Buchstaben an. Tippe es hier in das Feld „App-Passwort“ ein (Leerzeichen spielen keine Rolle), gib das Passwort deines Kontos ein und wähle „Speichern“.',
  'settings.mail.instructions.test': 'Wähle „Test-E-Mail senden“ und prüfe, ob sie in deinem Posteingang ankommt.',
  'settings.mail.whyAppPassword':
    'Warum ein App-Passwort? Google lehnt das normale Gmail-Passwort für E-Mail-Programme ab, deshalb funktioniert es hier nicht. Ein App-Passwort kann nur für E-Mails verwendet werden, und du kannst es jederzeit in deinem Google-Konto widerrufen.',
  'settings.mail.privacyNote':
    'Das App-Passwort wird verschlüsselt auf diesem Computer gespeichert und nie wieder angezeigt. Die E-Mails enthalten nur den Link und den Code zum Zurücksetzen – nie etwas aus deinem Tagebuch.',

  // Your Personal Diary server (src/pages/settings/PrivacySection.tsx; the published apps, the web UI it serves)
  'settings.hosted.reassurance': 'Dein Tagebuch wird auf dem Your Personal Diary-Server gespeichert und mit deinem Passwort verschlüsselt.',
  'settings.hosted.serverAddress': 'Tagebuch-Server: {host}',
  'settings.hosted.offlineHint': 'Ist er eingeschaltet, darf die App selbst keine Netzwerkverbindung öffnen – außer zum Tagebuch-Server.',
  // Server card (src/pages/settings/ServerSection.tsx): hosted server, its owner only (docs/android-tasks/SERVER-CARD.md)
  'settings.server.title': 'Server',
  'settings.server.intro': 'Der Zustand des Servers von Your Personal Diary. Nur du als Eigentümer siehst diese Karte.',
  'settings.server.refresh': 'Aktualisieren',
  'settings.server.refreshed': 'Der Serverstatus wurde aktualisiert.',
  'settings.server.version': 'Version',
  'settings.server.uptime': 'Laufzeit',
  'settings.server.accounts': 'Konten',
  'settings.server.accountsValue': '{count} von höchstens {max}',
  'settings.server.registrations': 'Neue Konten in den letzten 24 Stunden',
  'settings.server.disk': 'Datenträger',
  'settings.server.diskValue': '{used} belegt, {free} frei ({percent})',
  'settings.server.diskLow':
    'Nur noch {percent} des Datenträgers sind frei. Vergrößere den Datenträger bald („Größe des Datenträgers“, unten): Wenn der Datenträger voll ist, können keine Änderungen mehr gespeichert werden.',
  // "Enough for" row (ServerStatus.capacity, 2026-11-13): {count} picks the plural form; {users}, {atQuota} and {max} arrive formatted with the grouping of the language
  'settings.server.capacity': 'Reicht für',
  'settings.server.capacityValue':
    'Etwa {count, plural, one {{users} Benutzer} other {{users} Benutzer}} (bei täglichem Schreiben über zwei bis drei Jahre); mindestens {atQuota}, selbst wenn jedes Tagebuch sein Kontingent von {quota} ausschöpft',
  'settings.server.capacityValueNoQuota':
    'Etwa {count, plural, one {{users} Benutzer} other {{users} Benutzer}} (bei täglichem Schreiben über zwei bis drei Jahre)',
  'settings.server.capacityHint':
    'So wird geschätzt: Jedes Konto belegt auf dem Datenträger etwa das {copies}-Fache seines Tagebuchs (das Tagebuch und seine Sicherheitskopie, und beides noch einmal in jedem der beiden Serverarchive), {percent} des Datenträgers bleiben frei, und jedes Tagebuch zählt mit {size}. Heute ist ein Tagebuch im Schnitt {average} groß.',
  'settings.server.capacityHintNoDiaries':
    'So wird geschätzt: Jedes Konto belegt auf dem Datenträger etwa das {copies}-Fache seines Tagebuchs (das Tagebuch und seine Sicherheitskopie, und beides noch einmal in jedem der beiden Serverarchive), {percent} des Datenträgers bleiben frei, und jedes Tagebuch zählt mit {size}. Es gibt noch keine Tagebücher.',
  'settings.server.capacityNote':
    'Die Kontogrenze ({max}) liegt über dieser Schätzung. Bevor sich die Zahl der Konten der Schätzung nähert, vergrößere den Datenträger („Größe des Datenträgers“, unten) oder senke DIARY_MAX_ACCOUNTS (siehe Betriebshandbuch).',
  'settings.server.storage': 'Speichern auf dem Datenträger',
  'settings.server.storageOk': 'In Ordnung',
  'settings.server.storageFailed': 'Nicht in Ordnung - das Speichern schlägt fehl',
  'settings.server.storageAlert':
    'Der Server kann Änderungen gerade nicht auf seinem Datenträger speichern. Prüfe den freien Speicher und das Protokoll (siehe Betriebshandbuch).',
  'settings.server.lastSave': 'Letztes erfolgreiches Speichern',
  'settings.server.noSaveYet': 'Keins seit dem Serverstart',
  'settings.server.memory': 'Belegter Arbeitsspeicher',
  'settings.server.gigabytes': '{value} GB',
  'settings.server.lastArchive': 'Letztes Serverarchiv',
  'settings.server.noArchive': 'Noch keins',
  'settings.server.archiveDueNone': 'Es gibt noch kein Serverarchiv. Erstelle unten eines und lade es auf deinen Computer herunter.',
  'settings.server.archiveDueOld':
    'Das letzte Serverarchiv ist älter als {days} Tage. Erstelle unten ein neues und lade es auf deinen Computer herunter.',
  'settings.server.archive.title': 'Serverarchiv',
  'settings.server.archive.intro':
    'Eine verschlüsselte Kopie aller Daten auf dem Server, um ihn nach einem Totalausfall wiederherzustellen. Sie wird auf den Datenträger des Servers geschrieben, der die 2 neuesten aufbewahrt; danach lädst du sie mit einem Befehl in deinem eigenen PowerShell-Fenster auf deinen Computer herunter. Über die Website oder die App kann sie nie heruntergeladen werden.',
  'settings.server.archive.listTitle': 'Archive auf dem Server',
  'settings.server.archive.created': 'Erstellt',
  'settings.server.archive.size': 'Größe',
  'settings.server.archive.download': 'Download-Befehl',
  'settings.server.archive.check': 'Prüfbefehl',
  'settings.server.archive.copyDownload': 'Download-Befehl kopieren',
  'settings.server.archive.copyCheck': 'Prüfbefehl kopieren',
  'settings.server.archive.copied': 'Der Befehl wurde kopiert.',
  'settings.server.archive.copyFailed': 'Kopieren fehlgeschlagen. Markiere den Befehl und kopiere ihn von Hand.',
  'settings.server.archive.stepsTitle': 'So lädst du das Archiv herunter',
  'settings.server.archive.step.open': 'Öffne auf deinem Computer PowerShell in dem Ordner, in dem du die Datei aufbewahren willst.',
  'settings.server.archive.step.download': 'Füge den Download-Befehl ein und drücke die Eingabetaste.',
  'settings.server.archive.step.check':
    'Füge den Prüfbefehl ein und drücke die Eingabetaste. Er muss True ausgeben; sonst lade die Datei noch einmal herunter.',
  'settings.server.archive.step.keep':
    'Bewahre die Datei offline auf (zum Beispiel auf einem externen Laufwerk) und das Archiv-Kennwort an einem anderen sicheren Ort.',
  'settings.server.archive.prepare': 'Serverarchiv erstellen',
  'settings.server.archive.formTitle': 'Neues Archiv erstellen',
  'settings.server.archive.password': 'Passwort deines Kontos',
  'settings.server.archive.passphrase': 'Archiv-Kennwort',
  'settings.server.archive.passphraseHint':
    'Mindestens {min} Zeichen. Nicht das Passwort deines Kontos - wähle ein eigenes und schreib es auf.',
  'settings.server.archive.passphraseRepeat': 'Archiv-Kennwort wiederholen',
  'settings.server.archive.passphraseWarning':
    'Das Archiv-Kennwort wird zum Wiederherstellen gebraucht und kann nicht zurückgeholt werden.',
  'settings.server.archive.passwordMissing': 'Gib das Passwort deines Kontos ein.',
  'settings.server.archive.passphraseShort': 'Das Archiv-Kennwort muss mindestens {min} Zeichen lang sein.',
  'settings.server.archive.passphraseLong': 'Das Archiv-Kennwort darf höchstens {max} Zeichen lang sein.',
  'settings.server.archive.passphraseMismatch': 'Die beiden Archiv-Kennwörter stimmen nicht überein.',
  'settings.server.archive.submit': 'Archiv erstellen',
  'settings.server.archive.preparing': 'Das Archiv wird erstellt. Das kann eine Minute dauern - lass diese Seite geöffnet.',
  'settings.server.archive.ready': 'Das Archiv {name} ({size}) ist fertig. Lade es jetzt mit dem Befehl unten herunter.',
  'settings.server.archive.busy': 'Gerade wird ein Archiv erstellt.',
  'settings.server.archive.nextAt': 'Das nächste Archiv kann ab {time} erstellt werden.',
  // Deletion request by e-mail (src/pages/settings/DeletionRequest.tsx, docs/android-tasks/ADMIN-TOOL.md item 3): the card builds two commands and sends nothing
  'settings.server.deletion.title': 'Löschanfrage per E-Mail',
  'settings.server.deletion.intro':
    'Für jemanden, der sich nicht anmelden kann und per E-Mail darum bittet, sein Konto zu löschen. Die App selbst kann keine Konten suchen oder löschen: Gib hier die Adresse ein, und die Karte erstellt zwei Befehle für PowerShell auf deinem Computer, die nur mit deiner Fly-Anmeldung funktionieren. Was du hier eingibst, wird nirgendwohin gesendet.',
  'settings.server.deletion.check': 'Prüfe, ob die Anfrage von der Adresse kam, die im Konto registriert ist.',
  'settings.server.deletion.email': 'E-Mail-Adresse der anfragenden Person',
  'settings.server.deletion.waiting': 'Die Befehle erscheinen hier, sobald du eine vollständige E-Mail-Adresse eingegeben hast.',
  'settings.server.deletion.encoded':
    'Diese Adresse enthält Zeichen, die PowerShell verändern würde, deshalb stehen sie in den Befehlen kodiert (b64:...); das Tool dekodiert sie.',
  'settings.server.deletion.find': 'Schritt 1: Konto suchen',
  'settings.server.deletion.findHint':
    'Füge ihn in PowerShell ein und drücke die Eingabetaste. Er ändert nichts: Er zeigt Benutzername, E-Mail-Adresse, Registrierungsdatum und Tagebuchgröße des Kontos.',
  'settings.server.deletion.copyFind': 'Suchbefehl kopieren',
  'settings.server.deletion.username': 'Vom Suchbefehl angezeigter Benutzername',
  'settings.server.deletion.usernameHint': 'Gib ihn genau so ein, wie er angezeigt wurde; darunter erscheint dann der Löschbefehl.',
  'settings.server.deletion.usernameInvalid':
    'Das ist kein Benutzername: Ein Benutzername hat 3 bis 32 Buchstaben, Ziffern, Punkte, Bindestriche oder Unterstriche.',
  'settings.server.deletion.delete': 'Schritt 2: Konto löschen',
  'settings.server.deletion.deleteHint':
    'Führe ihn erst aus, wenn du die Adresse geprüft hast. Er löscht das Konto und sein Tagebuch endgültig - das lässt sich nicht rückgängig machen. Notiere das Datum, das er ausgibt, in deinem Protokoll.',
  'settings.server.deletion.copyDelete': 'Löschbefehl kopieren',
  // Files on the Downloads page, the e-mail lines and Disk size in the Server card (ServerDownloads.tsx, ServerDisk.tsx)
  'settings.server.downloads.title': 'Dateien auf der Downloads-Seite',
  'settings.server.downloads.intro':
    'Die Installationsdateien, die die Downloads-Seite der Website für jedes System anbietet, neueste Version zuerst - sowohl die, die mit einem Server-Update gekommen sind, als auch die, die du hier hochgeladen hast.',
  'settings.server.downloads.platform': 'System',
  'settings.server.downloads.platform.windows': 'Windows',
  'settings.server.downloads.platform.android': 'Android',
  'settings.server.downloads.platform.mac': 'Mac',
  'settings.server.downloads.version': 'Version',
  'settings.server.downloads.size': 'Größe',
  'settings.server.downloads.date': 'Datum',
  'settings.server.downloads.source': 'Herkunft',
  'settings.server.downloads.source.image': 'Mit einem Server-Update gekommen',
  'settings.server.downloads.source.uploaded': 'Hochgeladen',
  'settings.server.downloads.empty': 'Noch keine Datei für dieses System.',
  'settings.server.downloads.remove': 'Entfernen',
  'settings.server.downloads.removeName': 'Version {version} für {platform} entfernen',
  'settings.server.downloads.removeTitle': 'Version {version} für {platform} entfernen?',
  'settings.server.downloads.removeUploaded': 'Die Datei {file} wird vom Server gelöscht und nicht mehr auf der Downloads-Seite angeboten.',
  'settings.server.downloads.removeImage':
    'Die Datei {file} ist mit einem Server-Update gekommen. Sie wird nicht mehr auf der Downloads-Seite angeboten, auch nach späteren Server-Updates nicht.',
  'settings.server.downloads.removeAgain': 'Du kannst diese Version später mit „Neue Version veröffentlichen“ wieder veröffentlichen.',
  'settings.server.downloads.removed': 'Version {version} für {platform} wurde von der Downloads-Seite entfernt.',
  'settings.server.downloads.removeLast':
    'Das ist die einzige Datei für {platform}. Nach dem Entfernen bietet die Downloads-Seite keine Installationsdatei für {platform} mehr an, bis du eine neue veröffentlichst. Früher entfernte Versionen kommen nicht zurück.',
  'settings.server.downloads.removedLast': 'Die Downloads-Seite bietet jetzt keine Installationsdatei für {platform} an, bis du eine neue veröffentlichst.',
  'settings.server.downloads.emailNotConfigured':
    'Beim Veröffentlichen oder Entfernen einer Datei wird keine E-Mail gesendet: Der E-Mail-Versand ist nicht eingerichtet (Karte „E-Mail zum Zurücksetzen des Passworts“).',
  'settings.server.downloads.emailNoAddress':
    'Beim Veröffentlichen oder Entfernen einer Datei wird keine E-Mail gesendet: Dein Konto hat keine E-Mail-Adresse (Einstellungen > Konto).',
  'settings.server.downloads.publishTitle': 'Neue Version veröffentlichen',
  'settings.server.downloads.publishIntro':
    'Der Server gibt der Datei ihren öffentlichen Namen und prüft, ob sie wirklich eine Installationsdatei für das gewählte System ist, bevor die Downloads-Seite sie anbietet.',
  'settings.server.downloads.limits': 'Mindestens {minMb} MB und höchstens {maxMb} MB pro Datei. Uploads in den letzten 24 Stunden: {usedToday} von {perDay}.',
  'settings.server.downloads.versionHint': 'Drei Zahlen mit Punkten dazwischen. Vorausgefüllt mit der Version dieser App ({version}).',
  'settings.server.downloads.file': 'Installationsdatei',
  'settings.server.downloads.fileHint': 'Eine {extension}-Datei.',
  'settings.server.downloads.fileMissing': 'Wähle die Installationsdatei.',
  'settings.server.downloads.fileWrongType': 'Wähle eine {extension}-Datei für {platform}.',
  'settings.server.downloads.removeOlder': 'Ältere Versionen dieses Systems entfernen',
  'settings.server.downloads.removeOlderHint': 'Sobald die neue Datei veröffentlicht ist, bietet die Downloads-Seite die älteren Versionen dieses Systems nicht mehr an.',
  'settings.server.downloads.upload': 'Hochladen',
  'settings.server.downloads.progress': 'Fortschritt des Uploads',
  'settings.server.downloads.uploading': 'Wird hochgeladen… {percent}',
  'settings.server.downloads.checking': 'Die Datei wird geprüft…',
  'settings.server.downloads.cancel': 'Upload abbrechen',
  'settings.server.downloads.cancelled': 'Der Upload wurde abgebrochen. Es wurde nichts veröffentlicht.',
  'settings.server.downloads.interrupted': 'Der Upload wurde unterbrochen. Prüfe die Verbindung und versuche es erneut.',
  'settings.server.downloads.passwordAgain': 'Um es erneut zu versuchen, gib dein Passwort noch einmal ein: Jeder Upload braucht es.',
  'settings.server.downloads.busy': 'Gerade wird eine andere Datei hochgeladen.',
  'settings.server.downloads.published': 'Version {version} für {platform} ist jetzt auf der Downloads-Seite.',
  'settings.server.downloads.removedOlder': 'Gleichzeitig von der Seite entfernt: {versions}.',
  'settings.server.email.sent': 'Eine E-Mail dazu wurde an die Adresse deines Kontos gesendet.',
  'settings.server.email.notConfigured': 'Dazu wurde keine E-Mail gesendet: Der E-Mail-Versand ist nicht eingerichtet (Karte „E-Mail zum Zurücksetzen des Passworts“).',
  'settings.server.email.noAddress': 'Dazu wurde keine E-Mail gesendet: Dein Konto hat keine E-Mail-Adresse (Einstellungen > Konto).',
  'settings.server.email.failed': 'Die E-Mail dazu konnte nicht gesendet werden.',
  'settings.server.diskSize.title': 'Größe des Datenträgers',
  'settings.server.diskSize.intro':
    'Der Datenträger des Servers enthält alle Tagebücher und die Serverarchive. Du kannst ihn hier vergrößern: Zuerst wird eine Sicherungskopie (Snapshot) des Datenträgers erstellt, dann wird der Datenträger vergrößert. Wenn der E-Mail-Versand eingerichtet ist, bekommst du zu jeder Änderung eine E-Mail.',
  'settings.server.diskSize.sizeNow': 'Aktuelle Größe',
  'settings.server.diskSize.used': 'Belegt',
  'settings.server.diskSize.usedValue': '{used} von {total} ({percent})',
  'settings.server.diskSize.costNow': 'Aktuelle monatliche Kosten',
  'settings.server.diskSize.changesLeft': 'Verbleibende Änderungen heute',
  'settings.server.diskSize.changesLeftValue': '{left} von {max}',
  'settings.server.diskSize.noChangesLeft': 'Der Datenträger kann in 24 Stunden höchstens {max, plural, one {# Mal} other {# Mal}} geändert werden, und jetzt ist keine Änderung mehr übrig.',
  'settings.server.diskSize.nextChangeAt': 'Die nächste Änderung kann ab {time} beginnen.',
  'settings.server.diskSize.atMax': 'Der Datenträger hat bereits die maximale Größe, die dieser Server zulässt ({max} GB).',
  'settings.server.diskSize.formTitle': 'Datenträger vergrößern',
  'settings.server.diskSize.newSize': 'Neue Größe (GB)',
  'settings.server.diskSize.newSizeHint': 'Eine ganze Zahl von {min} bis {max}.',
  'settings.server.diskSize.newSizeInvalid': 'Gib eine ganze Zahl an GB von {min} bis {max} ein.',
  'settings.server.diskSize.cost': 'Monatliche Kosten für {size} GB: etwa {cost}.',
  'settings.server.diskSize.onlyGrow': 'Der Datenträger kann nur wachsen; er kann nicht wieder verkleinert werden.',
  'settings.server.diskSize.enlarge': 'Vergrößern',
  'settings.server.diskSize.changeTitle': 'Vergrößerung von {fromGb} GB auf {toGb} GB',
  'settings.server.diskSize.changeStarted': 'Begonnen am {time}.',
  'settings.server.diskSize.step.snapshot': 'Sicherungskopie (Snapshot) des Datenträgers',
  'settings.server.diskSize.step.extend': 'Vergrößern des Datenträgers',
  'settings.server.diskSize.step.use': 'Der Server nutzt die neue Größe',
  'settings.server.diskSize.stepState.done': 'erledigt',
  'settings.server.diskSize.stepState.current': 'läuft',
  'settings.server.diskSize.stepState.pending': 'noch nicht',
  'settings.server.diskSize.stepState.restart': 'nach einem Neustart',
  'settings.server.diskSize.stepLine': '{step}: {state}',
  'settings.server.diskSize.state.snapshot':
    'Eine Sicherungskopie (Snapshot) des Datenträgers wird erstellt. Das kann bis zu einer Stunde dauern; bisher wurde nichts geändert.',
  'settings.server.diskSize.state.extending': 'Die Sicherungskopie ist fertig. Der Datenträger wird vergrößert.',
  'settings.server.diskSize.state.waiting': 'Der Datenträger wurde vergrößert. Es wird gewartet, bis der Server die neue Größe erkennt (höchstens 2 Minuten).',
  'settings.server.diskSize.state.needsRestart': 'Der Datenträger wurde auf {toGb} GB vergrößert. Der Server nutzt die neue Größe erst nach einem Neustart.',
  'settings.server.diskSize.state.restarting':
    'Der Server wird neu gestartet. Die App verliert kurz die Verbindung; diese Karte fragt weiter nach, bis der Server wieder antwortet.',
  'settings.server.diskSize.state.done': 'Fertig: Der Datenträger wurde von {fromGb} GB auf {toGb} GB vergrößert, und der Server nutzt die neue Größe.',
  'settings.server.diskSize.state.failed': 'Das Vergrößern des Datenträgers von {fromGb} GB auf {toGb} GB ist nicht gelungen.',
  'settings.server.diskSize.restartHint':
    'Der Server hält für etwa eine Minute an: Alle, die das Tagebuch nutzen, verlieren währenddessen die Verbindung. Wenn du dich ohne „Angemeldet bleiben“ angemeldet hast, musst du dich danach erneut anmelden.',
  'settings.server.diskSize.restart': 'Server jetzt neu starten',
  'settings.server.diskSize.notAnswering': 'Der Server antwortet gerade nicht. Die Karte fragt weiter nach.',
  'settings.server.diskSize.setupCommand': 'Einrichtungszeile für PowerShell',
  'settings.server.diskSize.setupHint':
    'Führe sie einmal in PowerShell auf deinem eigenen Computer aus. Sie erstellt den Fly.io-Schlüssel, den das Vergrößern des Datenträgers braucht, schränkt ihn ein, prüft ihn und speichert ihn auf dem Server - sofort (der Server startet dafür neu, das dauert etwa eine Minute) oder mit dem nächsten Update des Servers. Der Schlüssel kann die App lesen, diesen Datenträger sichern und vergrößern und seine Einstellungen ändern sowie den Server starten, anhalten oder neu starten; löschen kann er nichts. Wer ihn in die Hände bekäme, könnte den Datenträger über die Grenze dieser Karte hinaus vergrößern, was die monatliche Rechnung erhöht.',
  'settings.server.diskSize.copySetup': 'Einrichtungszeile kopieren',
  'settings.server.diskSize.historyTitle': 'Bisherige Änderungen',
  'settings.server.diskSize.historyItem': '{fromGb} GB auf {toGb} GB: {state} ({time})',
  'settings.server.diskSize.status.snapshot': 'Sicherungskopie wird erstellt',
  'settings.server.diskSize.status.extending': 'wird vergrößert',
  'settings.server.diskSize.status.waiting': 'wartet auf die neue Größe',
  'settings.server.diskSize.status.needsRestart': 'wartet auf einen Neustart',
  'settings.server.diskSize.status.restarting': 'wird neu gestartet',
  'settings.server.diskSize.status.done': 'erledigt',
  'settings.server.diskSize.status.failed': 'nicht gelungen',
  // Required update (src/pages/settings/ServerAppUpdate.tsx, app version 1.1.0): the owner sets per platform the oldest version that may still be used. {version} = a version a.b.c, {platform} = Android, iPhone, Windows or Mac (never translated)
  'settings.server.update.title': 'Pflicht-Aktualisierung',
  'settings.server.update.intro': 'Hier legst du fest, ab welcher Version eine App aktualisiert werden muss. Wer eine ältere Version hat, sieht nur einen Bildschirm, der um die Aktualisierung bittet, und kann erst danach weitermachen.',
  'settings.server.update.warning': 'Schalte das erst ein, wenn der Store die neue Version bereits allen anbietet. Schaltest du es früher ein, sind alle mit der alten Version ausgesperrt und haben nichts zum Installieren.',
  'settings.server.update.offline': 'Ohne Verbindung funktioniert die App weiter; die Bitte um Aktualisierung erscheint, sobald sie den Server erreicht.',
  'settings.server.update.platform.android': 'Android',
  'settings.server.update.platform.ios': 'iPhone',
  'settings.server.update.platform.windows': 'Windows',
  'settings.server.update.platform.mac': 'Mac',
  'settings.server.update.versionLabel': 'Älteste Version, die noch verwendet werden darf',
  'settings.server.update.versionHint': 'Zum Beispiel 1.1.0. Leer: Keine Aktualisierung ist Pflicht.',
  'settings.server.update.newestHint': 'Neueste Datei auf der Downloads-Seite: {version}',
  'settings.server.update.stateOff': 'Keine Aktualisierung ist Pflicht',
  'settings.server.update.stateOn': 'Versionen älter als {version} müssen aktualisiert werden',
  'settings.server.update.save': 'Speichern',
  'settings.server.update.saveFor': 'Regel für {platform} speichern',
  'settings.server.update.turnOff': 'Ausschalten',
  'settings.server.update.turnOffFor': 'Regel für {platform} ausschalten',
  'settings.server.update.saved': 'Gespeichert.',
  'settings.server.update.turnedOff': 'Ausgeschaltet.',
  'settings.server.update.invalidVersion': 'Gib eine Version wie 1.1.0 ein.',
  'settings.server.update.tooNew': 'Diese Version ist neuer als die des Servers ({version}). Noch niemand hat sie.',
  'settings.server.update.tooOld': 'Die älteste Version, die hier festgelegt werden kann, ist {version}.',
  'settings.server.update.emailNotConfigured': 'Beim Ändern einer Regel wird keine E-Mail gesendet: Der E-Mail-Versand ist nicht eingerichtet (Karte „E-Mail zum Zurücksetzen des Passworts“).',
  'settings.server.update.emailNoAddress': 'Beim Ändern einer Regel wird keine E-Mail gesendet: Dein Konto hat keine E-Mail-Adresse (Einstellungen > Konto).',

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
  'settings.server.siteMoved': 'Die Dateien der Downloads-Seite sind jetzt in der Karte „Website“.',
  'settings.site.title': 'Website',
  'settings.site.intro':
    'Die Website von Your Personal Diary: die E-Mail-Adresse, die auf ihr angegeben ist, wohin die Nachrichten ihres Formulars „Kontakt“ gehen, und die Dateien ihrer Downloads-Seite. Nur du als ihr Eigentümer siehst diese Karte.',
  'settings.site.refreshed': 'Die Angaben zur Website wurden aktualisiert.',
  // The "Contact us" form: where its messages arrive now
  'settings.site.contact.title': 'Das Formular „Kontakt“',
  'settings.site.contact.arrivesAt': 'Die Nachrichten dieses Formulars gehen an: {address}',
  'settings.site.contact.isPublished': 'Das ist die Adresse, die auf der Website angegeben ist.',
  'settings.site.contact.isOwn': 'Du hast diese Adresse am {date} gewählt.',
  'settings.site.contact.none':
    'Es ist keine Adresse festgelegt, daher kann das Formular keine Nachrichten zustellen: Wer eine sendet, sieht eine Seite mit dem Hinweis, dass sie nicht gesendet wurde.',
  'settings.site.contact.savedUnreadable':
    'Die Adresse, die du gewählt hast, konnte auf dem Server nicht gelesen werden, daher gehen die Nachrichten dieses Formulars an die Adresse, die auf der Website angegeben ist. Um deine Adresse wieder zu verwenden, ändere sie hier.',
  'settings.site.contact.onlyFormNow':
    'Nur die Nachrichten dieses Formulars gehen dorthin. Die Website, die Datenschutzerklärung und die Nutzungsbedingungen zeigen weiterhin die Adresse, die auf der Website angegeben ist: {published}',
  'settings.site.contact.keepReading':
    'Wer direkt an diese Adresse schreibt (zum Beispiel, um ein Konto zu löschen, oder mit einer Frage zum Datenschutz), erreicht sie weiterhin. Lies daher auch dieses Postfach weiter.',
  'settings.site.contact.sendingOff':
    'Das Formular kann gerade keine Nachrichten senden: Der E-Mail-Versand ist nicht eingerichtet (Karte „E-Mail zum Zurücksetzen des Passworts“). Bis er eingerichtet ist, sieht jeder, der eine Nachricht sendet, eine Seite mit dem Hinweis, dass sie nicht gesendet wurde, und die Adresse kann nicht geändert werden.',
  'settings.site.contact.formOff':
    'Das Formular ist auf diesem Server ausgeschaltet: Wer eine Nachricht sendet, sieht eine Seite mit dem Hinweis, dass sie nicht gesendet wurde, und es wird nichts gesendet. Wieder eingeschaltet wird es auf dem Server selbst (DIARY_CONTACT_FORM; siehe Betriebshandbuch).',
  'settings.site.contact.olderServer': 'Um die Adresse dieses Formulars zu ändern, ist eine neuere Version des Servers nötig.',
  'settings.site.contact.noAddress':
    'Dein Konto hat keine E-Mail-Adresse (Einstellungen > Konto), daher geht die E-Mail über eine Änderung nur an die ursprüngliche Adresse der Website.',
  // A new address: the form that sends a code to it
  'settings.site.contact.change': 'Adresse des Formulars ändern',
  'settings.site.contact.formTitle': 'Eine neue Adresse für das Formular',
  'settings.site.contact.onlyFormNew':
    'Nur die Nachrichten dieses Formulars werden an die neue Adresse gehen. Die Website, die Datenschutzerklärung und die Nutzungsbedingungen zeigen weiterhin die Adresse, die auf der Website angegeben ist: {published}',
  'settings.site.contact.newAddress': 'Neue Adresse',
  'settings.site.contact.newAddressHint':
    'Nur eine Gmail-Adresse (endet auf @gmail.com). An sie wird ein Code gesendet, und die Nachrichten kommen dort erst an, nachdem du den Code hier eingegeben hast.',
  'settings.site.contact.duty':
    'Wähle ein Gmail-Postfach, das nur du liest, und leite seine E-Mails nicht an einen anderen Anbieter weiter: Das verspricht die Datenschutzerklärung den Menschen, die schreiben. Nachrichten, die schon angekommen sind, bleiben, wo sie sind; beantworte sie von dort.',
  'settings.site.contact.repeat': 'Neue Adresse wiederholen',
  'settings.site.contact.mismatch': 'Die beiden Adressen stimmen nicht überein.',
  'settings.site.contact.invalid': 'Gib eine gültige E-Mail-Adresse ein, zum Beispiel name@gmail.com.',
  'settings.site.contact.latinOnly':
    'Eine E-Mail-Adresse hat nur englische Buchstaben, Ziffern und wenige Zeichen. Prüfe, ob die Tastatur auf Englisch eingestellt ist.',
  'settings.site.contact.notGmail':
    'Hier kann nur eine Gmail-Adresse verwendet werden: Laut Datenschutzerklärung ist das Postfach der Website ein Gmail-Postfach. Für einen anderen Anbieter muss zuerst die Datenschutzerklärung geändert werden, in einer neuen Version der Website.',
  'settings.site.contact.sameAsNow': 'Die Nachrichten dieses Formulars gehen bereits an diese Adresse.',
  'settings.site.contact.noticeHint':
    'Nach jeder Änderung geht eine E-Mail darüber an die Adresse deines Kontos und an die ursprüngliche Adresse der Website.',
  'settings.site.contact.sendCode': 'Code an die neue Adresse senden',
  'settings.site.contact.cancelled': 'Es wurde nichts geändert.',
  'settings.site.contact.codeFailed': 'Der Code konnte nicht gesendet werden, daher wurde nichts geändert. {message}',
  // The change that waits for its code (on every device of the owner)
  'settings.site.contact.pendingTitle': 'Neue Adresse bestätigen',
  'settings.site.contact.codeSent': 'An die neue Adresse wurde ein Code gesendet: {address}',
  'settings.site.contact.codeUntil': 'Gib ihn bis {time} hier ein. Bis du ihn eingegeben hast, gehen die Nachrichten weiter an die Adresse oben.',
  'settings.site.contact.noMail':
    'Nach ein paar Minuten keine E-Mail? Sieh auch im Spam-Ordner nach. Wenn die Adresse falsch ist, wähle „Änderung abbrechen“ und fang neu an.',
  'settings.site.contact.pendingNotYou':
    'Du hast diese Änderung nicht angefordert? Wähle „Änderung abbrechen“ und ändere dein Passwort (Einstellungen > Konto).',
  'settings.site.contact.resend': 'Code erneut senden',
  'settings.site.contact.resent': 'Derselbe Code wurde erneut gesendet. Er gilt bis {time}.',
  'settings.site.contact.cancelChange': 'Änderung abbrechen',
  'settings.site.contact.changeCancelled': 'Die Änderung wurde abgebrochen. Die Nachrichten gehen weiter an die Adresse oben.',
  // Results (each followed by the outcome of the e-mail about it: settings.server.email.*, or
  // settings.site.contact.noAddress when the account has no e-mail address and the copy went to the original address
  // of the website)
  'settings.site.contact.changed': 'Erledigt: Die Nachrichten dieses Formulars gehen jetzt an {address}.',
  'settings.site.contact.checkIt': 'Um zu sehen, ob es funktioniert, schick dir selbst eine Nachricht über das Formular „Kontakt“ auf der Website.',
  'settings.site.contact.publishedTyped':
    'Das ist die Adresse, die auf der Website angegeben ist, daher war kein Code nötig: Die Nachrichten dieses Formulars gehen wieder dorthin.',
  // Set the form back to the address written on the website (a confirmation dialog with the account password). The
  // two names differ from the buttons of the address written on the website (settings.site.shown.change and .back):
  // both parts are in one card, and a list of buttons reads them side by side.
  'settings.site.contact.back': 'Formular auf die Adresse der Website zurücksetzen',
  'settings.site.contact.backTitle': 'Formular auf die Adresse der Website zurücksetzen?',
  'settings.site.contact.backMessage': 'Die Nachrichten dieses Formulars gehen dann wieder an die Adresse, die auf der Website angegeben ist: {published}',
  'settings.site.contact.backConfirm': 'Zurückkehren',
  'settings.site.contact.backDone': 'Erledigt: Die Nachrichten dieses Formulars gehen wieder an die Adresse, die auf der Website angegeben ist: {published}',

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
  'settings.owner.intro': 'Die Einstellungen des Tagebuch-Servers und seiner Website. Nur du als Eigentümer siehst diese Seite.',
  'settings.owner.loadFailed': 'Die Daten des Tagebuch-Servers konnten nicht gelesen werden.',
  'settings.owner.notOwnerNow':
    'Der Tagebuch-Server betrachtet dieses Konto gerade nicht als seinen Eigentümer, daher gibt es hier nichts anzuzeigen. Der Eigentümer wird auf dem Server selbst festgelegt (DIARY_OWNER_ID).',
  'settings.ownerPointer.text':
    'Die Karten „E-Mail zum Zurücksetzen des Passworts“, „Website“, „Domain“ und „Server“ befinden sich auf der Seite „Eigentümer-Einstellungen“, die nur du siehst. Die Seite steht im Menü direkt nach „Einstellungen“.',
  'settings.ownerPointer.open': 'Eigentümer-Einstellungen öffnen',
  // The Website card: the address written on the website (src/pages/settings/SiteShown.tsx), the first part of the
  // card. "The address written on the website" is the phrase of the card's other part (settings.site.contact.*); "the
  // original address" is the one the release wrote into the pages. Keep {published}, {original} and {address} (e-mail
  // addresses, shown left to right) at the end, after a colon. {time} = a clock time on the device.
  // settings.site.contact.otherWaiting is shown in the part of the "Contact us" form. Reused in this part:
  // settings.site.contact.isOwn, .newAddress, .repeat, .mismatch, .invalid, .latinOnly, .duty, .sendCode,
  // .pendingTitle, .codeSent, .noMail, .resend, .resent, .cancelChange, .backConfirm, and settings.server.email.*.
  'settings.site.shown.title': 'Die auf der Website angegebene Adresse',
  'settings.site.shown.now': 'Die Website zeigt diese Adresse: {published}',
  'settings.site.shown.isOriginal': 'Das ist die ursprüngliche Adresse der Website.',
  'settings.site.shown.where':
    'Die Adresse steht auf den Seiten der Website, auf der Seite, die meldet, dass eine Nachricht nicht gesendet wurde, sowie in der Datenschutzerklärung, in den Nutzungsbedingungen, auf der Support-Seite und auf der Seite zum Löschen eines Kontos, in allen 20 Sprachen.',
  'settings.site.shown.storesKeep':
    'Die Seiten der App bei Google Play und im Microsoft Store zeigen weiterhin die ursprüngliche Adresse, bis du sie dort selbst änderst: {original}',
  'settings.site.shown.keepReading':
    'Lies auch das ursprüngliche Postfach weiter: Wer früher dorthin geschrieben hat, schreibt vielleicht wieder, und eine E-Mail über jede Änderung dieser Adressen geht dorthin.',
  'settings.site.shown.unreadable':
    'Die Adresse, die du für die Website gewählt hast, konnte auf dem Server nicht gelesen werden, daher zeigt die Website ihre ursprüngliche Adresse. Um wieder deine Adresse anzuzeigen, ändere sie hier.',
  'settings.site.shown.unavailable':
    'Die auf der Website angegebene Adresse kann auf diesem Server nicht geändert werden: Die Seiten der Website enthalten die ursprüngliche Adresse nicht (siehe Betriebshandbuch).',
  'settings.site.shown.sendingOff':
    'Eine neue Adresse braucht einen Code per E-Mail, und der E-Mail-Versand ist nicht eingerichtet (Karte „E-Mail zum Zurücksetzen des Passworts“). „Zurück zur ursprünglichen Adresse“ funktioniert weiterhin.',
  'settings.site.shown.otherWaiting':
    'Eine Änderung der Adresse des Formulars „Kontakt“ wartet auf ihren Code. Um die auf der Website angegebene Adresse zu ändern, bestätige zuerst diese Änderung oder brich sie ab.',
  // Shown in the part of the "Contact us" form while a change of the address written on the website waits for its code
  'settings.site.contact.otherWaiting':
    'Eine Änderung der auf der Website angegebenen Adresse wartet auf ihren Code. Um die Adresse dieses Formulars zu ändern, bestätige zuerst diese Änderung oder brich sie ab.',
  // Shown in either part of the card in place of its "Change" button while the change form of the other part is open
  // (the card opens one form at a time); the button comes back when that form closes
  'settings.site.otherFormOpen': 'In dieser Karte ist eine andere Änderung offen. Schließe sie zuerst ab oder brich sie ab.',
  'settings.site.shown.change': 'Auf der Website angegebene Adresse ändern',
  'settings.site.shown.formTitle': 'Eine neue Adresse für die Website',
  'settings.site.shown.hint':
    'Nur eine Gmail-Adresse, vor dem „@“ nur mit englischen Buchstaben, Ziffern und Punkten. An sie wird ein Code gesendet, und die Website zeigt sie erst, nachdem du den Code hier eingegeben hast.',
  'settings.site.shown.formFollows': 'Die Nachrichten des Formulars „Kontakt“ kommen dann auch an der neuen Adresse an.',
  'settings.site.shown.formStays': 'Die Nachrichten des Formulars „Kontakt“ gehen weiterhin an die Adresse, die du für das Formular gewählt hast: {address}',
  'settings.site.shown.notGmailName':
    'Vor dem „@“ hat eine Gmail-Adresse nur englische Buchstaben, Ziffern und Punkte, ohne zwei Punkte hintereinander und ohne Punkt am Anfang oder am Ende.',
  'settings.site.shown.sameAsNow': 'Die Website zeigt diese Adresse bereits.',
  'settings.site.shown.codeUntil': 'Gib ihn bis {time} hier ein. Bis du ihn eingegeben hast, zeigt die Website weiterhin die Adresse oben.',
  'settings.site.shown.changeCancelled': 'Die Änderung wurde abgebrochen. Die Website zeigt weiterhin die Adresse oben.',
  // Results (each followed by the outcome of the e-mail about it, as in the part of the form)
  'settings.site.shown.changed': 'Erledigt: Die Website zeigt jetzt diese Adresse: {address}',
  'settings.site.shown.changedForm': 'Die Nachrichten des Formulars „Kontakt“ gehen ebenfalls dorthin.',
  'settings.site.shown.changedFormStays': 'Die Nachrichten des Formulars „Kontakt“ gehen weiterhin an die Adresse, die du für das Formular gewählt hast: {address}',
  'settings.site.shown.checkIt': 'Um es zu sehen, öffne eine Seite der Website erneut, zum Beispiel die Datenschutzerklärung: Dort steht die neue Adresse.',
  'settings.site.shown.originalTyped': 'Das ist die ursprüngliche Adresse der Website, daher war kein Code nötig: Die Website zeigt sie wieder.',
  // Back to the original address (a confirmation dialog with the account password; its button is settings.site.contact.backConfirm)
  'settings.site.shown.back': 'Zurück zur ursprünglichen Adresse',
  'settings.site.shown.backTitle': 'Zur ursprünglichen Adresse zurückkehren?',
  'settings.site.shown.backMessage': 'Die Website zeigt dann wieder ihre ursprüngliche Adresse: {original}',
  'settings.site.shown.backFormFollows': 'Die Nachrichten des Formulars „Kontakt“ gehen dann ebenfalls wieder dorthin.',
  'settings.site.shown.backDone': 'Erledigt: Die Website zeigt wieder ihre ursprüngliche Adresse: {original}',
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
    'Eine eigene Adresse für die Website, zum Beispiel yourpersonaldiary.app. Die Apps und die E-Mails verwenden weiterhin die Adresse des Servers: {host}',
  'settings.domain.olderServer': 'Zum Verbinden einer Domain ist eine neuere Version des Servers nötig.',
  'settings.domain.notOnFly': 'Dieser Server läuft nicht auf Fly.io, daher kann keine Domain über die App verbunden werden.',
  'settings.domain.key.missing': 'Der Server hat noch keinen Domain-Schlüssel. Erstelle ihn mit der Zeile unten; danach zeigt diese Karte den nächsten Schritt von selbst.',
  'settings.domain.key.invalid': 'Der Domain-Schlüssel auf dem Server ist kein gültiger Fly.io-Schlüssel. Erstelle ihn mit der Zeile unten neu.',
  'settings.domain.key.refused': 'Fly.io hat den Domain-Schlüssel abgelehnt: Er wurde vielleicht widerrufen oder ist abgelaufen. Erstelle ihn mit der Zeile unten neu.',
  // The group label, the Copy button and the description of the set-up line (its own, not the disk part's)
  'settings.domain.key.setupCommand': 'Einrichtungszeile für den Domain-Schlüssel',
  'settings.domain.key.copySetup': 'Zeile für den Domain-Schlüssel kopieren',
  'settings.domain.key.hint':
    'Führe sie einmal in PowerShell auf deinem eigenen Computer aus. Der Server startet dann neu, das dauert etwa eine Minute, und diese Karte zeigt den nächsten Schritt von selbst.',
  // A paragraph after the set-up line
  'settings.domain.key.risk':
    'Die Zeile erstellt einen Fly.io-Schlüssel, schränkt ihn ein, prüft ihn und speichert ihn auf dem Server. Der Schlüssel kann die App lesen und ihre Sicherheitszertifikate hinzufügen, prüfen und löschen; laut den Tests bei Fly.io kann er nichts anderes ändern. Wer ihn in die Hände bekäme, könnte die Zertifikate deiner Domain löschen (die Domain funktioniert dann nicht mehr, bis sie erneut verbunden wird) oder Zertifikate für andere Namen hinzufügen: Die ersten zehn in deinem Fly.io-Konto sind kostenlos; jedes weitere kostet 0,10 US-Dollar im Monat, ein Wildcard-Zertifikat 1 US-Dollar im Monat, ohne Begrenzung ihrer Anzahl.',
  // Announced (politely) when the key became ready while the card was open
  'settings.domain.key.readyNow': 'Der Domain-Schlüssel ist bereit.',
  // The form that connects a domain
  'settings.domain.connectTitle': 'Eine Domain verbinden',
  'settings.domain.before':
    'Kaufe die Domain zuerst bei Cloudflare (Domain Registration) und prüfe dort, dass die automatische Verlängerung eingeschaltet ist. Gib dann ihren Namen hier ein.',
  'settings.domain.name': 'Domainname',
  'settings.domain.nameHint': 'Ohne https:// und ohne www, zum Beispiel yourpersonaldiary.app',
  'settings.domain.www': 'Auch mit www davor',
  'settings.domain.connect': 'Domain verbinden',
  'settings.domain.error.empty': 'Gib den Domainnamen ein.',
  'settings.domain.error.latinOnly': 'Ein Domainname hat nur englische Buchstaben, Ziffern, Punkte und Bindestriche. Prüfe, ob die Tastatur auf Englisch eingestellt ist.',
  'settings.domain.error.bad': 'Das ist kein gültiger Domainname. Vergleiche ihn mit dem Namen, den du gekauft hast.',
  'settings.domain.error.oneWord': 'Ein Domainname hat mindestens zwei Teile mit einem Punkt dazwischen, zum Beispiel yourpersonaldiary.app',
  'settings.domain.error.ip': 'Gib den Domainnamen ein, keine numerische Adresse.',
  'settings.domain.error.ours': 'Dieser Name gehört bereits dem Server oder kann nicht gekauft werden. Gib die Domain ein, die du gekauft hast.',
  'settings.domain.error.wildcard': 'Ein Name mit * kann hier nicht verbunden werden. Gib die Domain selbst ein.',
  // Announced (politely) when the name typed was cleaned (a scheme, a path, a trailing dot or "www." removed)
  'settings.domain.note.cleaned': 'Nur der Domainname wird verwendet: {name}',
  // Step 1: the records. connectedNow is only announced (politely): after Connect, once the focus is on the step-1
  // heading, or when the records arrive later.
  'settings.domain.connectedNow': 'Fly.io kennt deine Domain jetzt. Als Nächstes füge die Einträge unten bei Cloudflare hinzu.',
  'settings.domain.wwwFailed': 'Fly.io hat den Namen mit www noch nicht angenommen. Wähle in ein paar Minuten „Jetzt prüfen“, um es erneut zu versuchen.',
  'settings.domain.step1Title': 'Schritt 1: Füge diese Einträge bei Cloudflare hinzu',
  'settings.domain.step1Intro':
    'Öffne bei Cloudflare deine Domain, dann DNS, dann Records. Wähle für jeden Eintrag unten „Add record“, fülle jedes Feld so aus, wie es hier angezeigt wird – bei Proxy status muss DNS only stehen – und wähle Save. Jeder Wert hat eine eigene Schaltfläche zum Kopieren.',
  // Shown in step 1 in place of the list while Fly.io has not given the records yet; after a Connect whose answer has
  // no records it is also announced (politely) in place of connectedNow
  'settings.domain.recordsPending': 'Fly.io hat die Einträge noch nicht bereitgestellt. Die Karte fragt von selbst erneut nach und zeigt sie hier an.',
  // The heading of each record group, and the names of its rows (the values of Proxy status and TTL are "DNS only" and
  // "Auto", in English)
  'settings.domain.record.label': 'Eintrag {n} von {count}',
  'settings.domain.record.type': 'Typ (Type)',
  'settings.domain.record.name': 'Name',
  'settings.domain.record.apex': '@ steht für die Domain selbst: Gib @ genau so ein.',
  'settings.domain.record.ipv4': 'IPv4-Adresse (IPv4 address)',
  'settings.domain.record.ipv6': 'IPv6-Adresse (IPv6 address)',
  'settings.domain.record.target': 'Ziel (Target)',
  'settings.domain.record.copyName': 'Name von Eintrag {n} kopieren',
  'settings.domain.record.copyValue': 'Wert von Eintrag {n} kopieren',
  'settings.domain.record.proxy': 'Proxy-Status (Proxy status)',
  'settings.domain.record.ttl': 'TTL',
  'settings.domain.dnsOnly': 'Prüfe bei jedem Eintrag, dass bei Proxy status DNS only steht, nicht Proxied.',
  // A button after the list: the records as the lines of a zone file, for Cloudflare's Import
  'settings.domain.copyZone': 'Einträge als Zonendatei (zone file) kopieren',
  // Step 2: the certificate and the state of each name
  'settings.domain.step2Title': 'Schritt 2: Warte auf das Sicherheitszertifikat',
  'settings.domain.step2Intro':
    'Wenn du die Einträge gespeichert hast, wähle „Jetzt prüfen“. Bis die Zertifikate ausgestellt sind, dauert es meist ein paar Minuten; solange diese Karte offen ist, verfolgt sie das von selbst und meldet jede Änderung.',
  // Announced only (a name, then its new state)
  'settings.domain.status.announce': '{name}: {state}',
  'settings.domain.state.waitingDns': 'Warten auf die Einträge. Wenn du sie gespeichert hast, wähle „Jetzt prüfen“.',
  'settings.domain.state.proxied':
    'Der Name zeigt noch nicht auf den Server. Stelle bei Cloudflare den Proxy status jedes Eintrags dieses Namens auf DNS only, nicht Proxied, und vergleiche seinen Wert mit dem hier angezeigten Wert.',
  'settings.domain.state.wrongAddress': 'Der Name zeigt auf eine andere Adresse. Vergleiche jeden Eintrag dieses Namens mit den hier angezeigten Werten.',
  'settings.domain.state.missingAaaa': 'Der AAAA-Eintrag fehlt. Fly.io braucht ihn, um zu sehen, dass die Domain dir gehört.',
  'settings.domain.state.issuing': 'Die Einträge stimmen. Fly.io holt das Sicherheitszertifikat, meist innerhalb weniger Minuten.',
  'settings.domain.state.ready': 'Bereit: Der Name funktioniert mit HTTPS.',
  'settings.domain.state.rateLimited': 'Let’s Encrypt, das das Zertifikat ausstellt, hat gebeten, bis {time} zu warten. Du musst nichts tun: Fly.io versucht es von selbst erneut.',
  'settings.domain.state.stalled':
    'Das dauert länger als üblich. Prüfe die Einträge bei Cloudflare und dass ihr Proxy status DNS only ist; wenn es morgen noch nicht bereit ist, sieh im Betriebshandbuch nach.',
  'settings.domain.state.caa': 'Ein CAA-Eintrag bei Cloudflare erlaubt Let’s Encrypt nicht. Lösche diesen Eintrag oder füge letsencrypt.org hinzu.',
  // Fly.io's own English sentence follows (lang="en")
  'settings.domain.state.flyProblem': 'Fly.io meldet ein Problem mit diesem Namen. Es folgen seine eigenen Worte, auf Englisch.',
  'settings.domain.state.notApex':
    'Dieser Name ist Teil einer größeren Domain, daher bräuchten seine Einträge einen anderen Namen als @. Diese Karte verbindet nur ganze Domains: Entferne ihn und gib die Domain ein, die du gekauft hast.',
  'settings.domain.state.notAtFly': 'Fly.io kennt diesen Namen nicht. Wähle „Jetzt prüfen“, um ihn erneut hinzuzufügen.',
  'settings.domain.checkedAt': 'Zuletzt geprüft: {time}.',
  'settings.domain.checkNow': 'Jetzt prüfen',
  // Announced (politely)
  'settings.domain.checkWait': 'Fly.io kann ab {time} wieder nach dieser Domain gefragt werden.',
  'settings.domain.noChange': 'Geprüft: Es hat sich nichts geändert.',
  // Ready ({time} of reached: a hint only, with its date when it is not today)
  'settings.domain.works': 'Deine Domain funktioniert: {address}',
  'settings.domain.copyAddress': 'Adresse kopieren',
  'settings.domain.reached': 'Ein Besuch über deine Domain hat den Server erreicht: {time}.',
  'settings.domain.rootNote': 'Die Adresse öffnet die Website. Die Apps und die E-Mails verwenden weiterhin die Adresse des Servers.',
  // Removal (a confirmation dialog with the account password)
  'settings.domain.remove': 'Domain entfernen',
  'settings.domain.removeTitle': 'Domain entfernen?',
  'settings.domain.removeMessage': 'Der Server antwortet dann nicht mehr unter dieser Domain, und ihre Zertifikate bei Fly.io werden gelöscht: {domain}',
  'settings.domain.removeNote':
    'Die Domain bleibt bei Cloudflare deine. Wird derselbe Name mehr als fünfmal in einer Woche verbunden, kann sich sein Zertifikat um Tage verzögern.',
  'settings.domain.removeConfirm': 'Entfernen',
  'settings.domain.removed':
    'Erledigt: Die Domain wurde entfernt. Lösche jetzt ihre Einträge bei Cloudflare (DNS > Records), damit der Name später nicht zu einer Adresse führen kann, die der Server nicht mehr hat.',
  'settings.domain.removedFlyKept':
    'Erledigt: Der Server antwortet nicht mehr unter der Domain. Fly.io war nicht erreichbar, um die Zertifikate der Domain zu löschen; sie kosten nichts und können später im Fly.io-Dashboard gelöscht werden. Lösche jetzt die Einträge der Domain bei Cloudflare (DNS > Records), damit der Name später nicht zu einer Adresse führen kann, die der Server nicht mehr hat.',
  // Trouble (notAnswering is announced politely while the server restarts: the card keeps its last view)
  'settings.domain.notAnswering': 'Der Server antwortet gerade nicht; die Karte fragt weiter nach.',
  'settings.domain.flyUnavailable': 'Fly.io hat nicht geantwortet, daher ist der Stand unten vielleicht veraltet. Die Karte fragt weiter nach.',
  'settings.domain.flyChanged':
    'Fly.io hat auf eine Weise geantwortet, die dieser Server nicht kennt, daher kann die Karte gerade keine Zertifikate hinzufügen oder löschen. Eine Domain, die funktioniert, funktioniert weiter (siehe Betriebshandbuch).',
};
export default messages;
