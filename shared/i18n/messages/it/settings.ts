/** it - settings messages. Keys are prefixed 'settings.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Language card (src/pages/settings/LanguageSection.tsx, src/context/LanguageContext.tsx)
  'settings.language.title': 'Lingua',
  'settings.language.label': 'Lingua dell’interfaccia',
  'settings.language.hint':
    'Tutto il diario passa subito alla lingua scelta. Prima dell’accesso la scelta resta su questo dispositivo; dopo l’accesso viene salvata nel tuo account.',
  'settings.language.changed': 'Lingua aggiornata: {language}',
  'settings.language.saveFailed': 'La lingua è stata cambiata su questo dispositivo, ma non è stato possibile salvarla nell’account.',

  // Page titles (src/pages/SettingsPage.tsx, BackupPage.tsx)
  'settings.title': 'Impostazioni',
  'settings.backup.pageTitle': 'Backup, ripristino ed esportazione',
  'settings.actionCancelled': 'L’operazione è stata annullata.',

  // Account card (src/pages/settings/AccountSection.tsx, ProfileEditor.tsx, ChangePasswordDialog.tsx)
  'settings.account.title': 'Account',
  'settings.account.anonymousText':
    'Le impostazioni di account, sicurezza, promemoria e dati sono disponibili dopo l’accesso. Le preferenze di visualizzazione restano su questo dispositivo anche senza account.',
  'settings.account.setEmail': 'Imposta',
  'settings.account.setEmailTitle': 'Imposta l’indirizzo e-mail',
  'settings.account.emailSaved': 'L’indirizzo e-mail è stato salvato.',
  'settings.account.editDetails': 'Modifica dati',
  'settings.account.editDetailsHint': 'Il nome viene usato anche nel saluto in cima al diario.',
  'settings.account.emailPassword': 'Password del tuo account',
  'settings.account.emailPasswordHint': 'Necessaria per cambiare l’indirizzo e-mail, perché le e-mail per reimpostare la password vengono inviate lì.',
  'settings.account.profileSaved': 'I tuoi dati sono stati salvati.',
  'settings.account.noChanges': 'Non è stato modificato nulla.',
  'settings.account.changePassword': 'Cambia password',
  'settings.account.logout': 'Esci',
  'settings.account.logoutQuestion': 'Vuoi uscire dal diario? Per rientrare dovrai inserire nome utente e password.',
  'settings.account.oldPassword': 'Password attuale',
  'settings.account.newPassword': 'Nuova password',
  'settings.account.confirmNewPassword': 'Conferma nuova password',
  'settings.account.newPasswordHint': 'Almeno {min} caratteri, con lettere e cifre',
  'settings.account.passwordChanged': 'La password è stata cambiata',
  'settings.account.wrongOldPassword': 'La password attuale non è corretta. Riprova.',
  'settings.account.passwordChangeHint': 'Cambiare la password cifra di nuovo il diario e disconnette tutti gli altri dispositivi.',
  // Account ID row (hosted server only): the server owner copies it to turn the owner cards on.
  'settings.account.accountId': 'ID account',
  'settings.account.copyAccountId': 'Copia ID account',
  'settings.account.accountIdCopied': 'ID account copiato',
  'settings.account.accountIdCopyFailed': 'Copia non riuscita. Seleziona l’ID account e copialo a mano.',
  'settings.account.accountIdHint': 'Serve solo al proprietario del server, per attivare le schede del proprietario.',

  // Connected devices (src/pages/settings/SessionsList.tsx)
  'settings.devices.title': 'Dispositivi connessi',
  'settings.devices.hint': 'Tutti i dispositivi attualmente connessi a questo account. Disconnettere un dispositivo ne termina subito la sessione.',
  'settings.devices.current': 'Questo dispositivo',
  'settings.devices.remembered': 'Ricordami',
  'settings.devices.unknown': 'Dispositivo senza nome',
  'settings.devices.connectedAt': 'Accesso',
  'settings.devices.lastSeen': 'Ultima attività',
  'settings.devices.revoke': 'Disconnetti',
  'settings.devices.revokeName': 'Disconnetti {device}',
  'settings.devices.none': 'Nessun dispositivo connesso.',
  'settings.devices.revoked': 'Il dispositivo “{device}” è stato disconnesso.',

  // Display card (src/pages/settings/DisplaySection.tsx)
  'settings.display.title': 'Visualizzazione',
  'settings.display.theme': 'Tema',
  'settings.display.themeOption.system': 'Come il sistema',
  'settings.display.themeOption.light': 'Chiaro',
  'settings.display.themeOption.dark': 'Scuro',
  'settings.display.themeOption.highContrast': 'Contrasto elevato',
  'settings.display.themeChanged': 'Tema aggiornato: {label}',
  'settings.display.fontScale': 'Dimensione del testo',
  'settings.display.fontScaleOption.small': 'Piccola ({percent}%)',
  'settings.display.fontScaleOption.normal': 'Normale ({percent}%)',
  'settings.display.fontScaleOption.large': 'Grande ({percent}%)',
  'settings.display.fontScaleOption.veryLarge': 'Molto grande ({percent}%)',
  'settings.display.fontScaleOption.huge': 'Enorme ({percent}%)',
  'settings.display.fontScaleOption.custom': 'Personalizzata ({percent}%)',
  'settings.display.fontScaleChanged': 'Dimensione del testo aggiornata: {label}',
  'settings.display.reduceMotion': 'Riduci le animazioni',
  'settings.display.reduceMotionHint': 'Disattiva animazioni e transizioni nell’interfaccia.',
  'settings.display.reduceMotionOn': 'Riduzione delle animazioni attivata.',
  'settings.display.reduceMotionOff': 'Riduzione delle animazioni disattivata.',
  'settings.display.firstDayOfWeek': 'Primo giorno della settimana',
  'settings.display.sunday': 'Domenica',
  'settings.display.monday': 'Lunedì',
  'settings.display.firstDayChanged': 'Primo giorno della settimana: {label}.',
  'settings.display.anonymousHint': 'Le preferenze restano in questo browser. Dopo l’accesso vengono salvate nel tuo account.',

  // Security card (src/pages/settings/SecuritySection.tsx)
  'settings.security.title': 'Sicurezza',
  'settings.security.autoLock': 'Blocco automatico dopo inattività',
  'settings.security.autoLockHint': 'Trascorso il tempo scelto, il diario mostra una schermata di blocco e chiede la password. La sessione resta attiva.',
  'settings.security.autoLockOff': 'Disattivato',
  'settings.security.autoLockChanged': 'Blocco automatico: {label}',
  'settings.security.lockNow': 'Blocca ora',
  'settings.security.lockNowHint': 'Puoi bloccare il diario in qualsiasi momento anche con Ctrl+L.',

  // Reminders card (src/pages/settings/RemindersSection.tsx)
  'settings.reminders.title': 'Promemoria',
  'settings.reminders.enabled': 'Mostra i promemoria',
  'settings.reminders.hint': 'I promemoria sono solo notifiche locali - sul computer o nel browser in cui il diario è aperto. Non viene inviato nulla all’esterno.',
  'settings.reminders.hintPhone': 'Su questo telefono un promemoria arriva come notifica, anche ad app chiusa. I promemoria vengono creati sul telefono stesso; non viene inviato nulla all’esterno.',
  'settings.reminders.explanation': 'L’orario del promemoria di un’abitudine si imposta nella pagina delle abitudini, il promemoria di un evento nell’evento stesso, nel calendario. Finché questa opzione è disattivata, non viene mostrato alcun promemoria.',
  'settings.reminders.on': 'Promemoria attivati.',
  'settings.reminders.off': 'Promemoria disattivati.',
  'settings.reminders.habitsLink': 'Vai alla pagina delle abitudini',

  // Privacy card (src/pages/settings/PrivacySection.tsx)
  // Link to the privacy policy page of the diary server (src/components/legal/PrivacyPolicyLink.tsx)
  'settings.privacy.policyLink': 'Informativa sulla privacy',
  'settings.privacy.termsLink': 'Condizioni d’uso',
  'settings.privacy.title': 'Privacy',
  'settings.privacy.offlineLabel': 'Modalità privacy offline',
  'settings.privacy.offlineHint': 'Quando è attiva, l’app non può aprire alcuna connessione di rete tranne quella verso il proprio server locale. Disattivala solo se usi l’accesso remoto.',
  'settings.privacy.offlineOn': 'Modalità privacy offline attivata.',
  'settings.privacy.offlineOff': 'Modalità privacy offline disattivata.',
  // Data card (src/pages/settings/DataSection.tsx)
  'settings.data.title': 'Dati',
  'settings.data.reassurance': 'I dati del tuo diario sono conservati nel tuo account personale e cifrati end-to-end.',
  'settings.data.seedDemo': 'Carica dati di esempio',
  'settings.data.seedDemoTitle': 'Caricamento dei dati di esempio',
  'settings.data.seedDemoMessage':
    'Il diario al momento è vuoto. Verranno create voci e abitudini fittizie per circa {days} giorni, così potrai farti un’idea delle osservazioni, delle statistiche e della ricerca. Potrai modificarle ed eliminarle come qualsiasi altra voce.',
  'settings.data.seedDemoConfirm': 'Carica',
  'settings.data.seedDemoDone':
    'Dati caricati: {entries, plural, one {# voce} other {# voci}}, {habits, plural, one {# abitudine} other {# abitudini}} e {logs, plural, one {# registrazione di abitudini} other {# registrazioni di abitudini}}.',

  // Delete account card - the last card of the page (src/pages/settings/DeleteAccountSection.tsx)
  'settings.deleteAccount.title': 'Eliminazione dell’account',
  'settings.deleteAccount.warning':
    'Eliminando il tuo account lo cancelli per sempre insieme al suo diario, alle abitudini, agli eventi del calendario e alle impostazioni, e lo disconnetti da tutti i dispositivi. Non può essere ripristinato. I file di backup che hai salvato altrove non vengono toccati.',
  'settings.deleteAccount.button': 'Elimina account',
  'settings.deleteAccount.dialogTitle': 'Eliminare l’account “{username}”?',
  'settings.deleteAccount.passwordHint': 'Per confermare, inserisci la password dell’account.',
  'settings.deleteAccount.understand': 'Ho capito che questa operazione non si può annullare',
  'settings.deleteAccount.confirm': 'Elimina l’account per sempre',
  'settings.deleteAccount.done': 'Tutti i dati e l’account sono stati eliminati.',
  'settings.deleteAccount.wrongPassword': 'La password non è corretta. Riprova.',
  'settings.deleteAccount.ownerRemote':
    'Il tuo account è il proprietario dell’accesso remoto su questo computer. Eliminandolo, l’accesso remoto viene disattivato e le sue impostazioni (indirizzo e token DuckDNS, certificato) vengono cancellate; l’account più vecchio tra quelli rimasti ne diventa il proprietario e può configurarlo di nuovo.',
  'settings.deleteAccount.ownerMail':
    'Il tuo account è il proprietario dell’e-mail per reimpostare la password su questo computer. Eliminandolo, l’invio delle e-mail viene disattivato e le sue impostazioni (account di invio e password per le app) vengono cancellate; l’account più vecchio tra quelli rimasti ne diventa il proprietario e può configurarla di nuovo.',
  'settings.deleteAccount.ownerBoth':
    'Il tuo account è il proprietario dell’accesso remoto e dell’e-mail per reimpostare la password su questo computer. Eliminandolo, entrambi vengono disattivati e le loro impostazioni (indirizzo e token DuckDNS, certificato, account di invio e password per le app) vengono cancellate; l’account più vecchio tra quelli rimasti ne diventa il proprietario e può configurarli di nuovo.',
  // The owner line on the Your Personal Diary server (hosted mode): its owner is DIARY_OWNER_ID only, and deleting
  // the owner erases the mail settings and the addresses chosen for the website (the address written on it and the
  // address of its "Contact us" form), and promotes nobody (server/src/hosted/owner.ts, server/src/hosted/site-contact.ts,
  // docs/API.md "בעלות"). It names the page exactly as its title: "Owner settings" (shell.route.ownerSettings). A
  // connected domain is not bound to the owner account, so it keeps working (docs/server-tasks/OWNER-PAGE.md, decision
  // I.17); if the Domain card waits for a later version, the sentence "A connected domain keeps working." is left out.
  'settings.deleteAccount.ownerHosted':
    'Il tuo account è il proprietario del server del diario. Eliminandolo, le e-mail per reimpostare la password non vengono più inviate a nessun account, i messaggi del modulo “Contattaci” del sito non arrivano più, e le impostazioni delle e-mail (account di invio e password per le app) e gli indirizzi che hai scelto per il sito vengono cancellati; il sito mostra quindi di nuovo il suo indirizzo originale. Un dominio collegato continua a funzionare. Nessun altro account ne diventa il proprietario, quindi nessuno potrà aprire la pagina “Impostazioni del proprietario” né preparare un archivio del server. Se ti registri di nuovo, il nuovo account avrà un nuovo ID account, che andrà impostato di nuovo come DIARY_OWNER_ID sul server.',

  // Diagnostics card (src/pages/settings/DiagnosticsSection.tsx, desktop only)
  'settings.diagnostics.title': 'Diagnostica',
  'settings.diagnostics.hint': 'Informazioni tecniche sul server locale in esecuzione in background. Utili se qualcosa non funziona.',
  'settings.diagnostics.uiVersion': 'Versione dell’interfaccia',
  'settings.diagnostics.serverVersion': 'Versione del server',
  'settings.diagnostics.port': 'Porta',
  'settings.diagnostics.lanStatus': 'Accesso di rete',
  'settings.diagnostics.lanOn': 'Attivo',
  'settings.diagnostics.lanOff': 'Disattivo',
  'settings.diagnostics.startedAt': 'Avvio',
  'settings.diagnostics.showServerLog': 'Mostra il log del server',
  'settings.diagnostics.hideServerLog': 'Nascondi il log del server',
  'settings.diagnostics.serverLog': 'Log del server',
  'settings.diagnostics.serverLogEmpty': 'Il log del server è vuoto.',
  'settings.diagnostics.serverLogLoaded': 'Log del server caricato: {count, plural, one {# riga} other {# righe}}.',
  'settings.diagnostics.serverLogFailed': 'Impossibile leggere il log del server.',
  'settings.diagnostics.restartServer': 'Riavvia il server',
  'settings.diagnostics.restartTitle': 'Riavvio del server',
  'settings.diagnostics.restartMessage':
    'Il server locale verrà chiuso e riavviato, e l’interfaccia si ricaricherà per ricollegarsi. Se “Ricordami” non era selezionato, potrebbe essere necessario accedere di nuovo.',
  'settings.diagnostics.restartConfirm': 'Riavvia',
  'settings.diagnostics.restarting': 'Il server si sta riavviando. Tra un attimo l’interfaccia si ricaricherà.',
  'settings.diagnostics.restartFailed': 'Il riavvio del server non è riuscito.',

  // Data card: phone (LAN) access, desktop only (src/pages/settings/LanAccessSection.tsx)
  'settings.lan.title': 'Accesso dal telefono sulla rete di casa',
  'settings.lan.label': 'Accesso dal telefono sulla rete di casa',
  'settings.lan.hint': 'Il server locale sarà raggiungibile anche sulla rete Wi-Fi di casa, così potrai aprire lo stesso diario dal telefono. I dati non escono mai di casa.',
  'settings.lan.onlyFromComputer': 'L’accesso dal telefono può essere attivato o disattivato solo dal computer su cui è installato il diario.',
  'settings.lan.enabled': 'Accesso dal telefono attivato.',
  'settings.lan.disabled': 'Accesso dal telefono disattivato.',
  'settings.lan.ownerOnly': 'Solo l’account proprietario di questo computer (il primo account creato) può attivare o disattivare l’accesso dal telefono.',
  'settings.lan.statusOn': 'L’accesso dal telefono è attivo.',
  'settings.lan.statusOff': 'L’accesso dal telefono è disattivato.',
  'settings.lan.confirmTitle': 'Attiva l’accesso dal telefono',
  'settings.lan.confirmMessage': 'Telefoni e computer della rete di casa potranno aprire la pagina di accesso del diario. Per confermare, inserisci la password del tuo account.',
  'settings.lan.urlsTitle': 'Indirizzi da aprire sul telefono',
  'settings.lan.noUrls': 'Non è stato trovato alcun indirizzo di rete. Verifica che il computer sia connesso al Wi-Fi e riprova.',
  'settings.lan.copy': 'Copia',
  'settings.lan.copyName': 'Copia {url}',
  'settings.lan.copied': 'L’indirizzo {url} è stato copiato.',
  'settings.lan.copyFailed': 'Copia non riuscita. Puoi selezionare l’indirizzo e copiarlo a mano.',
  'settings.lan.instructionsTitle': 'Come collegarsi dal telefono',
  'settings.lan.instructions.sameNetwork': 'Verifica che il telefono sia connesso alla stessa rete Wi-Fi del computer.',
  'settings.lan.instructions.openUrl': 'Apri uno degli indirizzi qui sopra nel browser del telefono e accedi con lo stesso nome utente e la stessa password.',
  'settings.lan.instructions.firewall': 'La prima volta Windows Firewall potrebbe chiedere l’autorizzazione: consenti l’accesso solo sulle reti private.',
  'settings.lan.instructions.sameServer': 'Il telefono vede esattamente ciò che viene fatto sul computer, perché entrambi usano lo stesso server locale.',

  // Backup page: backup card (src/pages/settings/BackupCreateSection.tsx)
  'settings.backup.title': 'Backup',
  'settings.backup.explanation':
    'Il file di backup è una copia cifrata dell’intero diario (voci, abitudini, eventi del calendario e impostazioni) in formato .mpd. Conservalo in un posto sicuro, per esempio su un disco esterno. Senza la password non può essere aperto.',
  'settings.backup.ownPassword': 'Password diversa per il backup',
  'settings.backup.ownPasswordHint': 'Per impostazione predefinita il backup è cifrato con la password dell’account. Puoi scegliere una password diversa solo per questo file.',
  'settings.backup.password': 'Password del backup',
  'settings.backup.passwordConfirm': 'Conferma la password del backup',
  'settings.backup.create': 'Crea file di backup',
  'settings.backup.fileFilter': 'File di backup cifrato',
  'settings.backup.created': 'Backup creato: {fileName} ({size}).',

  // Backup page: restore card (src/pages/settings/RestoreSection.tsx)
  'settings.restore.title': 'Ripristino da backup',
  'settings.restore.explanation': 'Il ripristino sostituisce il diario attuale con il contenuto del file di backup. La password dell’account non cambia.',
  'settings.restore.pickFile': 'Scegli il file di backup',
  'settings.restore.fileField': 'File di backup',
  'settings.restore.fileHint': 'Un file .mpd creato in questa pagina.',
  'settings.restore.chosenFile': 'File',
  'settings.restore.fileSize': 'Dimensione',
  'settings.restore.fileStatus': 'Stato',
  'settings.restore.inspecting': 'Verifica del file…',
  'settings.restore.action': 'Ripristina dal backup',
  'settings.restore.confirmTitle': 'Ripristinare dal backup?',
  'settings.restore.warning':
    'Il diario attuale - tutte le voci, le abitudini, gli eventi del calendario e le impostazioni - verrà sostituito dal contenuto del file di backup. L’operazione non può essere annullata. Ti consigliamo di creare prima un backup del diario attuale.',
  'settings.restore.confirm': 'Ripristina',
  'settings.restore.done': 'Ripristino completato: {entries, plural, one {# voce} other {# voci}} e {habits, plural, one {# abitudine} other {# abitudini}}.',
  'settings.restore.needFile': 'Scegli un file di backup',
  'settings.restore.invalidFile': 'Il file scelto non è un file di backup valido',

  // Backup page: export card (src/pages/settings/ExportSection.tsx)
  'settings.export.title': 'Esportazione',
  'settings.export.explanation':
    'L’esportazione crea un file leggibile (non cifrato) delle voci, per esempio per leggerle, stamparle o usarle in un altro programma. Conservalo con la dovuta cura. In TXT, JSON e PDF il file contiene anche gli eventi del calendario.',
  'settings.export.format': 'Formato',
  'settings.export.formatOption.txt': 'TXT - testo',
  'settings.export.formatOption.csv': 'CSV - tabella',
  'settings.export.formatOption.json': 'JSON - dati completi',
  'settings.export.formatOption.pdf': 'PDF - documento',
  'settings.export.formatHint.txt': 'Un semplice file di testo che si apre su qualsiasi computer e telefono',
  'settings.export.formatHint.csv': 'Da aprire in Excel o in un foglio di calcolo',
  'settings.export.formatHint.json': 'Tutti i campi, adatto al passaggio a un altro programma',
  'settings.export.formatHint.pdf': 'Un documento impaginato da leggere e stampare',
  'settings.export.filter.txt': 'File di testo',
  'settings.export.filter.csv': 'File CSV',
  'settings.export.filter.json': 'File JSON',
  'settings.export.filter.pdf': 'Documento PDF',
  'settings.export.from': 'Dalla data',
  'settings.export.to': 'Alla data',
  'settings.export.rangeHint': 'Lascia vuoto per esportare tutto il diario.',
  'settings.export.rangeError': 'La data di fine deve essere uguale o successiva alla data di inizio',
  'settings.export.includeHabits': 'Includi abitudini e registrazioni',
  'settings.export.includeHabitsCsv': 'Un file CSV contiene solo le voci. Le abitudini sono incluse in TXT, JSON e PDF.',
  'settings.export.action': 'Esporta',
  'settings.export.done': 'Esportazione completata: {count, plural, one {# voce} other {# voci}}.',
  'settings.export.doneWithFile': 'Esportazione completata: {count, plural, one {# voce} other {# voci}}. {fileName}',
  'settings.export.downloaded': 'Esportazione completata. Il file {fileName} è stato scaricato.',

  // Remote access card (src/pages/settings/RemoteAccessSection.tsx; the Privacy card's confirmation in PrivacySection.tsx)
  'settings.remote.title': 'Accesso remoto',
  'settings.remote.intro':
    'Apri il tuo diario ovunque ti trovi - dal telefono o da un altro computer - al tuo indirizzo DuckDNS personale. Il diario resta su questo computer e nulla viene caricato su un cloud: è questo computer a rispondere, tramite una connessione HTTPS cifrata.',
  'settings.remote.switchLabel': 'Consenti l’accesso da Internet',
  'settings.remote.switchHint':
    'Disattivato per impostazione predefinita. Finché è attivo, questo computer contatta DuckDNS (per mantenere il tuo indirizzo puntato qui) e Let’s Encrypt (per il certificato di sicurezza), quindi la modalità privacy offline viene disattivata.',
  'settings.remote.enabled': 'L’accesso remoto è stato attivato. La configurazione può richiedere circa due minuti; lo stato qui sotto si aggiorna da solo.',
  'settings.remote.disabled': 'L’accesso remoto è stato disattivato. Il diario non può più essere aperto da Internet.',
  'settings.remote.offlineTurnedOff': 'La modalità privacy offline è stata disattivata, perché l’accesso remoto si collega a DuckDNS e a Let’s Encrypt.',
  'settings.remote.detailsTitle': 'Dati di connessione',
  'settings.remote.hostname': 'Indirizzo DuckDNS',
  'settings.remote.hostnameHint': 'Il nome che hai creato su duckdns.org, per esempio yourpersonaldiary.duckdns.org.',
  'settings.remote.hostnameInvalid': 'Inserisci un nome DuckDNS come yourpersonaldiary.duckdns.org (lettere latine senza accenti, cifre e trattini).',
  'settings.remote.token': 'Token DuckDNS',
  'settings.remote.tokenHint':
    'Compare in cima alla tua pagina su duckdns.org dopo l’accesso. Viene conservato cifrato su questo computer e non viene più mostrato.',
  'settings.remote.tokenSaved': 'Un token è salvato. Lascia il campo vuoto per mantenerlo, oppure inserisci un nuovo token per sostituirlo.',
  'settings.remote.tokenMissing': 'Inserisci il tuo token DuckDNS.',
  'settings.remote.tokenInvalid': 'Un token DuckDNS ha la forma xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx (cifre e lettere da a a f).',
  'settings.remote.showToken': 'Mostra token',
  'settings.remote.publicPort': 'Porta sul router',
  'settings.remote.publicPortHint':
    'La porta da cui Internet raggiunge questo computer. 443 è la porta HTTPS standard; cambiala solo se il tuo fornitore di accesso la blocca.',
  'settings.remote.portInvalid': 'Inserisci un numero intero tra 1 e 65535.',
  'settings.remote.upnp': 'Apri automaticamente la porta del router (UPnP)',
  'settings.remote.upnpHint': 'Funziona con la maggior parte dei router domestici. In caso contrario, le istruzioni qui sotto spiegano come aprire la porta a mano.',
  'settings.remote.save': 'Salva i dati',
  'settings.remote.saved': 'I dati dell’accesso remoto sono stati salvati.',
  'settings.remote.test': 'Verifica connessione',
  'settings.remote.testTitle': 'Risultati della verifica di connessione',
  'settings.remote.testDone': 'Verifica di connessione completata: {passed} controlli superati su {total}.',
  'settings.remote.statusTitle': 'Stato',
  'settings.remote.busy': 'Configurazione dell’accesso remoto in corso. Può richiedere circa due minuti; l’elenco si aggiorna da solo.',
  'settings.remote.ready': 'L’accesso remoto è pronto. Indirizzo del tuo diario: {url}',
  'settings.remote.failed': 'Impossibile configurare l’accesso remoto: {message}',
  'settings.remote.lastError': 'Ultimo problema: {message}',
  'settings.remote.nextRetry': 'Prossimo tentativo automatico: {time}.',
  'settings.remote.stepAt': 'Aggiornato: {time}',
  'settings.remote.state.idle': 'Non avviato',
  'settings.remote.state.running': 'In corso',
  'settings.remote.state.ok': 'Completato',
  'settings.remote.state.error': 'Non riuscito',
  'settings.remote.state.warning': 'Avviso',
  'settings.remote.state.skipped': 'Saltato',
  'settings.remote.step.duckdns': 'Indirizzo DuckDNS',
  'settings.remote.step.certificate': 'Certificato di sicurezza (Let’s Encrypt)',
  'settings.remote.step.listener': 'Connessione sicura (HTTPS)',
  'settings.remote.step.upnp': 'Porta del router',
  'settings.remote.check.duckdns': 'Aggiornamento DuckDNS',
  'settings.remote.check.upnp': 'Router (UPnP)',
  'settings.remote.check.dns': 'Risoluzione dell’indirizzo (DNS)',
  'settings.remote.check.https': 'Connessione HTTPS',
  'settings.remote.publicIp': 'Indirizzo IP pubblico',
  'settings.remote.unknown': 'Sconosciuto',
  'settings.remote.certificate': 'Certificato',
  'settings.remote.certificateValid':
    'Valido fino al {date} ({days, plural, one {manca # giorno} other {mancano # giorni}}), rilasciato da {issuer}. Viene rinnovato automaticamente.',
  'settings.remote.certificateStaging': 'Questo è un certificato di prova (Let’s Encrypt staging); i browser mostreranno un avviso.',
  'settings.remote.noCertificate': 'Ancora nessun certificato.',
  'settings.remote.renew': 'Rinnova il certificato',
  'settings.remote.renewStarted': 'Il rinnovo del certificato è iniziato. Può richiedere circa due minuti.',
  'settings.remote.urlTitle': 'Indirizzo del tuo diario',
  'settings.remote.urlHint': 'Apri questo indirizzo sul telefono o su qualsiasi computer, poi accedi con nome utente e password.',
  'settings.remote.noUrl': 'L’indirizzo comparirà qui non appena la connessione sicura sarà pronta.',
  'settings.remote.qrLabel': 'Codice QR dell’indirizzo {url}',
  'settings.remote.qrHint': 'Inquadra il codice con la fotocamera del telefono per aprire l’indirizzo.',
  'settings.remote.instructionsTitle': 'Come funziona e cosa serve',
  'settings.remote.instructions.account':
    'Crea un account gratuito su duckdns.org, aggiungi un nome (per esempio yourpersonaldiary) e copia il token mostrato nella pagina.',
  'settings.remote.instructions.enter':
    'Inserisci il nome e il token qui sopra, seleziona “Consenti l’accesso da Internet”, digita la password del tuo account e scegli Salva.',
  'settings.remote.instructions.firstCertificate': 'Il primo certificato può richiedere circa due minuti. L’elenco dello stato si aggiorna da solo.',
  'settings.remote.instructions.keepOn': 'Tieni acceso questo computer e aperta l’app del diario: il diario è raggiungibile solo mentre entrambi sono in funzione.',
  'settings.remote.instructions.manualForward':
    'Se la porta del router non si può aprire automaticamente, apri le impostazioni del router e inoltra la porta esterna {publicPort} (TCP) all’indirizzo di questo computer {ip}, porta {port}.',
  'settings.remote.instructions.manualForwardNoIp':
    'Se la porta del router non si può aprire automaticamente, apri le impostazioni del router e inoltra la porta esterna {publicPort} (TCP) a questo computer (il suo indirizzo sulla rete di casa), porta {port}.',
  'settings.remote.instructions.signIn': 'Sul telefono apri l’indirizzo e accedi con nome utente e password: troverai tutto ciò che hai scritto.',
  'settings.remote.instructions.firewall':
    'Se Windows Firewall chiede se consentire diary-server.exe (parte di Your Personal Diary), consentilo (potrebbe servire l’approvazione di un amministratore). Altrimenti le connessioni da Internet vengono bloccate.',
  'settings.remote.instructions.atHome':
    'A casa, sulla stessa rete, l’indirizzo Internet potrebbe non aprirsi (molti router non lo supportano). In quel caso usa invece “Accesso dal telefono sulla rete di casa”.',
  'settings.remote.privacyNote':
    'Privacy: le tue voci restano su questo computer e viaggiano, cifrate, solo verso i dispositivi da cui accedi. DuckDNS conosce l’indirizzo IP pubblico di questo computer e Let’s Encrypt conosce il nome del tuo indirizzo. Chiunque conosca l’indirizzo può raggiungere la pagina di accesso, quindi usa una password robusta; dopo ripetuti tentativi con password errate, gli accessi dagli altri dispositivi vengono bloccati per 15 minuti (questo computer può sempre accedere). Non è possibile creare nuovi account tramite Internet.',
  'settings.remote.offlineConflictTitle': 'Attivare la modalità privacy offline?',
  'settings.remote.offlineConflictMessage':
    'La modalità privacy offline non consente le connessioni di cui ha bisogno l’accesso remoto (DuckDNS e Let’s Encrypt). Attivarla disattiva anche l’accesso remoto e il diario non potrà più essere aperto da Internet.',
  'settings.remote.offlineConflictConfirm': 'Disattiva l’accesso remoto',
  'settings.remote.disabledByOffline': 'L’accesso remoto è stato disattivato.',
  'settings.remote.offlineConflictPassword': 'Inserisci la password del tuo account per disattivare l’accesso remoto.',
  // Ownership and the locked card (only the account that set remote access up can view or change it).
  'settings.remote.ownerNote': 'Solo il tuo account può vedere o modificare queste impostazioni. Gli altri account di questo computer non vedono questa scheda.',
  'settings.remote.setupOwnerNote': 'L’account che salva queste impostazioni diventa l’unico account di questo computer che può vederle o modificarle.',
  'settings.remote.currentTitle': 'Impostazioni attuali',
  'settings.remote.summary.state': 'Accesso remoto',
  'settings.remote.summary.on': 'Attivo',
  'settings.remote.summary.off': 'Disattivo',
  'settings.remote.summary.tokenSaved': 'Salvato (cifrato, mai mostrato)',
  'settings.remote.summary.upnp': 'Apertura della porta del router',
  'settings.remote.summary.upnpAuto': 'Automatica (UPnP)',
  'settings.remote.summary.upnpManual': 'Manuale, nelle impostazioni del router',
  'settings.remote.lockedHint': 'Le impostazioni sono bloccate. Per modificarle, scegli “Modifica impostazioni” e inserisci la password del tuo account.',
  'settings.remote.change': 'Modifica impostazioni',
  'settings.remote.unlockTitle': 'Modifica le impostazioni dell’accesso remoto',
  'settings.remote.unlockMessage':
    'Per proteggere il tuo diario, inserisci la password del tuo account prima di modificare dove e come è raggiungibile da Internet.',
  'settings.remote.unlocked': 'Le impostazioni sono modificabili. Cambia i dati, poi scegli Salva.',
  'settings.remote.editCancelled': 'Non è stata apportata alcuna modifica. Le impostazioni sono di nuovo bloccate.',
  'settings.remote.savedLocked': 'Le impostazioni dell’accesso remoto sono state salvate e bloccate di nuovo.',
  'settings.remote.password': 'Password del tuo account',
  'settings.remote.passwordHint': 'Necessaria per salvare. Da quel momento solo questo account potrà vedere o modificare l’accesso remoto.',
  'settings.remote.passwordMissing': 'Inserisci la password del tuo account.',
  'settings.remote.wrongPassword': 'La password non è corretta.',
  // E-mail for password reset (src/pages/settings/MailSection.tsx; owner-only, locked after setup, like remote access).
  'settings.mail.title': 'E-mail per reimpostare la password',
  'settings.mail.intro':
    'Quando qualcuno dimentica la password, il diario gli invia per e-mail un link e un codice per sceglierne una nuova. Per farlo, il diario ha bisogno di un account di posta da cui inviare, per esempio l’indirizzo Gmail che hai creato per il diario.',
  'settings.mail.ownerNote':
    'Solo il tuo account può vedere o modificare queste impostazioni. Gli altri account di questo computer non vedono questa scheda.',
  // The Mail card on a hosted server (MailSettingsView.hostedRule; docs/server-tasks/OWNER-PAGE.md B.13): one of these
  // two paragraphs, right after the owner note. Translator note: {address} is the website's original address (an
  // e-mail address, shown left to right): keep it at the end, after the colon.
  'settings.mail.hostedRule':
    'Ogni modifica fatta qui viene segnalata via e-mail all’indirizzo del tuo account e all’indirizzo originale del sito. Su questo server le e-mail vengono inviate solo tramite Gmail, e solo dall’indirizzo originale del sito: {address}',
  // The same, when the release has no original address (only the Gmail rule applies)
  'settings.mail.hostedRuleGmail':
    'Su questo server le e-mail vengono inviate solo tramite Gmail. Ogni modifica fatta qui viene segnalata via e-mail all’indirizzo del tuo account.',
  'settings.mail.setupOwnerNote':
    'L’account che salva queste impostazioni diventa l’unico account di questo computer che può vederle o modificarle.',
  'settings.mail.switchLabel': 'Invia e-mail per reimpostare la password',
  'settings.mail.switchHint':
    'Finché questa opzione è attiva, il diario si collega al server di posta solo per inviare e-mail di reimpostazione della password ed e-mail di prova.',
  'settings.mail.detailsTitle': 'Account di invio',
  'settings.mail.address': 'Indirizzo Gmail',
  'settings.mail.addressHint':
    'Le e-mail vengono inviate da questo indirizzo, con il nome mittente “Your Personal Diary”.',
  'settings.mail.addressInvalid': 'Inserisci un indirizzo e-mail valido.',
  'settings.mail.appPassword': 'Password per le app',
  'settings.mail.appPasswordHint':
    'La password per le app di 16 lettere che Google ha creato per il diario, non la tua normale password di Gmail. Gli spazi non contano.',
  'settings.mail.appPasswordSaved':
    'È salvata una password per le app (cifrata, mai mostrata). Lascia il campo vuoto per mantenerla.',
  'settings.mail.appPasswordMissing': 'Inserisci la password per le app.',
  'settings.mail.appPasswordGmail':
    'Una password per le app di Gmail ha 16 lettere. La tua normale password di Gmail qui non funziona.',
  'settings.mail.advanced': 'Avanzate: server di posta',
  'settings.mail.host': 'Server della posta in uscita (SMTP)',
  'settings.mail.hostHint': 'Per Gmail: smtp.gmail.com',
  'settings.mail.hostInvalid': 'Inserisci il nome del server di posta, per esempio smtp.gmail.com.',
  'settings.mail.port': 'Porta',
  'settings.mail.portHint': '465 con SSL/TLS, 587 con STARTTLS',
  'settings.mail.portInvalid': 'Inserisci un numero di porta da 1 a 65535.',
  'settings.mail.security': 'Crittografia',
  'settings.mail.security.tls': 'SSL/TLS (di solito porta 465)',
  'settings.mail.security.starttls': 'STARTTLS (di solito porta 587)',
  'settings.mail.password': 'Password del tuo account',
  'settings.mail.passwordHint':
    'La password del tuo account del diario. Serve per salvare; da quel momento solo questo account potrà vedere o modificare queste impostazioni.',
  'settings.mail.passwordMissing': 'Inserisci la password del tuo account.',
  'settings.mail.wrongPassword': 'La password non è corretta.',
  'settings.mail.saved': 'Le impostazioni e-mail sono state salvate.',
  'settings.mail.savedLocked': 'Le impostazioni e-mail sono state salvate e bloccate.',
  'settings.mail.enabled':
    'L’invio delle e-mail per reimpostare la password è attivo. Scegli “Invia e-mail di prova” per verificarlo.',
  'settings.mail.disabled': 'L’invio delle e-mail per reimpostare la password è disattivato.',
  'settings.mail.notReady':
    'Non è ancora possibile inviare e-mail: i dati sono incompleti. Scegli “Modifica impostazioni” per completarli.',
  'settings.mail.currentTitle': 'Impostazioni attuali',
  'settings.mail.summary.state': 'Invio delle e-mail di reimpostazione',
  'settings.mail.summary.on': 'Attivo',
  'settings.mail.summary.off': 'Disattivo',
  'settings.mail.summary.address': 'Inviate da',
  'settings.mail.summary.appPassword': 'Password per le app',
  'settings.mail.summary.appPasswordSaved': 'Salvata (cifrata, mai mostrata)',
  'settings.mail.summary.server': 'Server di posta',
  'settings.mail.summary.serverValue': '{host}, porta {port}, {security}',
  'settings.mail.lockedHint':
    'Le impostazioni sono bloccate. Per modificarle, scegli “Modifica impostazioni” e inserisci la password del tuo account.',
  'settings.mail.change': 'Modifica impostazioni',
  'settings.mail.unlockTitle': 'Modifica le impostazioni e-mail',
  'settings.mail.unlockMessage':
    'Per proteggere il tuo diario, inserisci la password del tuo account prima di cambiare l’account da cui il diario invia le e-mail.',
  'settings.mail.unlocked': 'Le impostazioni sono modificabili. Cambia i dati, poi scegli Salva.',
  'settings.mail.editCancelled': 'Non è stata apportata alcuna modifica. Le impostazioni sono di nuovo bloccate.',
  'settings.mail.test': 'Invia e-mail di prova',
  'settings.mail.testHint': 'Invia una breve e-mail al tuo indirizzo: {email}.',
  'settings.mail.testNoEmail':
    'Il tuo account non ha ancora un indirizzo e-mail. Aggiungine uno in Impostazioni > Account per ricevere l’e-mail di prova.',
  'settings.mail.testSent':
    'È stata inviata un’e-mail di prova a {email}. Controlla la posta in arrivo (e la cartella dello spam).',
  'settings.mail.testFailed': 'Non è stato possibile inviare l’e-mail di prova. {message}',
  'settings.mail.instructionsTitle': 'Come ottenere una password per le app di Gmail',
  'settings.mail.instructions.signIn':
    'Accedi su myaccount.google.com con l’account Gmail da cui il diario invierà le e-mail.',
  'settings.mail.instructions.twoStep':
    'Apri “Sicurezza” e attiva la verifica in due passaggi. Google offre le password per le app solo agli account con la verifica in due passaggi.',
  'settings.mail.instructions.create':
    'Apri myaccount.google.com/apppasswords (oppure cerca “Password per le app” nel tuo Account Google), digita un nome come “Your Personal Diary” e scegli “Crea”.',
  'settings.mail.instructions.copy':
    'Google mostra una sola volta una password di 16 lettere. Digitala qui nel campo “Password per le app” (gli spazi non contano), inserisci la password del tuo account e scegli “Salva”.',
  'settings.mail.instructions.test': 'Scegli “Invia e-mail di prova” e controlla che arrivi nella tua posta in arrivo.',
  'settings.mail.whyAppPassword':
    'Perché una password per le app? Google rifiuta la normale password di Gmail nei programmi di posta, quindi qui non funziona. Una password per le app si può usare solo per la posta e puoi revocarla in qualsiasi momento dal tuo Account Google.',
  'settings.mail.privacyNote':
    'La password per le app viene salvata cifrata su questo computer e non viene più mostrata. Le e-mail contengono solo il link e il codice di reimpostazione, mai nulla del tuo diario.',

  // Your Personal Diary server (src/pages/settings/PrivacySection.tsx; the published apps, the web UI it serves)
  'settings.hosted.reassurance': 'Il tuo diario è conservato sul server Your Personal Diary e cifrato con la tua password.',
  'settings.hosted.serverAddress': 'Server del diario: {host}',
  'settings.hosted.offlineHint': 'Quando è attiva, l’app non può aprire alcuna connessione di rete tranne quella verso il server del diario.',
  // Server card (src/pages/settings/ServerSection.tsx): hosted server, its owner only (docs/android-tasks/SERVER-CARD.md)
  'settings.server.title': 'Server',
  'settings.server.intro': 'Lo stato del server di Your Personal Diary. Solo tu, come proprietario, vedi questa scheda.',
  'settings.server.refresh': 'Aggiorna',
  'settings.server.refreshed': 'Lo stato del server è stato aggiornato.',
  'settings.server.version': 'Versione',
  'settings.server.uptime': 'Tempo di attività',
  'settings.server.accounts': 'Account',
  'settings.server.accountsValue': '{count} su un massimo di {max}',
  'settings.server.registrations': 'Nuovi account nelle ultime 24 ore',
  'settings.server.disk': 'Disco',
  'settings.server.diskValue': '{used} usati, {free} liberi ({percent})',
  'settings.server.diskLow':
    'Sul disco è libero solo il {percent}. Ingrandisci presto il disco (“Dimensione del disco”, più sotto): quando il disco è pieno, le modifiche non possono più essere salvate.',
  // "Enough for" row (ServerStatus.capacity, 2026-11-13): {count} picks the plural form; {users}, {atQuota} and {max} arrive formatted with the grouping of the language
  'settings.server.capacity': 'Basta per',
  'settings.server.capacityValue':
    'Circa {count, plural, one {{users} utente} many {{users} di utenti} other {{users} utenti}} (scrivendo ogni giorno per due o tre anni); almeno {atQuota} anche se ogni diario esaurisce la sua quota di {quota}',
  'settings.server.capacityValueNoQuota':
    'Circa {count, plural, one {{users} utente} many {{users} di utenti} other {{users} utenti}} (scrivendo ogni giorno per due o tre anni)',
  'settings.server.capacityHint':
    'Come si stima: ogni account occupa sul disco circa {copies, plural, one {# volta} other {# volte}} la dimensione del suo diario (il diario e la sua copia di sicurezza, ed entrambi di nuovo in ciascuno dei due archivi del server), il {percent} del disco resta libero e ogni diario conta come {size}. Oggi il diario medio occupa {average}.',
  'settings.server.capacityHintNoDiaries':
    'Come si stima: ogni account occupa sul disco circa {copies, plural, one {# volta} other {# volte}} la dimensione del suo diario (il diario e la sua copia di sicurezza, ed entrambi di nuovo in ciascuno dei due archivi del server), il {percent} del disco resta libero e ogni diario conta come {size}. Non ci sono ancora diari.',
  'settings.server.capacityNote':
    'Il limite di account ({max}) è più alto di questa stima. Prima che il numero di account si avvicini alla stima, ingrandisci il disco (“Dimensione del disco”, più sotto) o abbassa DIARY_MAX_ACCOUNTS (vedi il manuale operativo).',
  'settings.server.storage': 'Salvataggio su disco',
  'settings.server.storageOk': 'Regolare',
  'settings.server.storageFailed': 'Non regolare: il salvataggio non riesce',
  'settings.server.storageAlert':
    'Al momento il server non riesce a salvare le modifiche sul suo disco. Controlla lo spazio libero e il log (vedi il manuale operativo).',
  'settings.server.lastSave': 'Ultimo salvataggio riuscito',
  'settings.server.noSaveYet': 'Nessuno dall’avvio del server',
  'settings.server.memory': 'Memoria in uso',
  'settings.server.gigabytes': '{value} GB',
  'settings.server.lastArchive': 'Ultimo archivio del server',
  'settings.server.noArchive': 'Ancora nessuno',
  'settings.server.archiveDueNone': 'Non c’è ancora nessun archivio del server. Preparane uno qui sotto e scaricalo sul tuo computer.',
  'settings.server.archiveDueOld':
    'L’ultimo archivio del server ha più di {days} giorni. Preparane uno nuovo qui sotto e scaricalo sul tuo computer.',
  'settings.server.archive.title': 'Archivio del server',
  'settings.server.archive.intro':
    'Una copia cifrata di tutti i dati del server, per ripristinarlo dopo un disastro. Viene scritta sul disco del server, che conserva i 2 più recenti; poi la scarichi sul tuo computer con un comando nella tua finestra di PowerShell. Non si può mai scaricare dal sito o dall’app.',
  'settings.server.archive.listTitle': 'Archivi sul server',
  'settings.server.archive.created': 'Preparato il',
  'settings.server.archive.size': 'Dimensione',
  'settings.server.archive.download': 'Comando di download',
  'settings.server.archive.check': 'Comando di verifica',
  'settings.server.archive.copyDownload': 'Copia il comando di download',
  'settings.server.archive.copyCheck': 'Copia il comando di verifica',
  'settings.server.archive.copied': 'Il comando è stato copiato.',
  'settings.server.archive.copyFailed': 'Copia non riuscita. Seleziona il comando e copialo a mano.',
  'settings.server.archive.stepsTitle': 'Come scaricare l’archivio',
  'settings.server.archive.step.open': 'Sul tuo computer, apri PowerShell nella cartella in cui vuoi tenere il file.',
  'settings.server.archive.step.download': 'Incolla il comando di download e premi Invio.',
  'settings.server.archive.step.check':
    'Incolla il comando di verifica e premi Invio. Deve mostrare True; altrimenti scarica di nuovo il file.',
  'settings.server.archive.step.keep':
    'Conserva il file offline (per esempio su un disco esterno) e la passphrase in un altro posto sicuro.',
  'settings.server.archive.prepare': 'Prepara archivio del server',
  'settings.server.archive.formTitle': 'Prepara un nuovo archivio',
  'settings.server.archive.password': 'Password del tuo account',
  'settings.server.archive.passphrase': 'Passphrase dell’archivio',
  'settings.server.archive.passphraseHint': 'Almeno {min} caratteri. Non la password del tuo account: scegline una diversa e annotala.',
  'settings.server.archive.passphraseRepeat': 'Ripeti la passphrase dell’archivio',
  'settings.server.archive.passphraseWarning': 'La passphrase serve per ripristinare l’archivio e non può essere recuperata.',
  'settings.server.archive.passwordMissing': 'Inserisci la password del tuo account.',
  'settings.server.archive.passphraseShort': 'La passphrase dell’archivio deve contenere almeno {min} caratteri.',
  'settings.server.archive.passphraseLong': 'La passphrase dell’archivio può contenere al massimo {max} caratteri.',
  'settings.server.archive.passphraseMismatch': 'Le due passphrase non coincidono.',
  'settings.server.archive.submit': 'Prepara archivio',
  'settings.server.archive.preparing': 'Preparazione dell’archivio in corso. Può richiedere un minuto: tieni aperta questa pagina.',
  'settings.server.archive.ready': 'L’archivio {name} ({size}) è pronto. Scaricalo ora con il comando qui sotto.',
  'settings.server.archive.busy': 'In questo momento è in preparazione un archivio.',
  'settings.server.archive.nextAt': 'Il prossimo archivio si potrà preparare dalle {time}.',
  // Deletion request by e-mail (src/pages/settings/DeletionRequest.tsx, docs/android-tasks/ADMIN-TOOL.md item 3): the card builds two commands and sends nothing
  'settings.server.deletion.title': 'Richiesta di eliminazione via e-mail',
  'settings.server.deletion.intro':
    'Per chi non riesce ad accedere e chiede via e-mail di eliminare il proprio account. L’app stessa non può cercare né eliminare account: scrivi qui l’indirizzo e la scheda prepara due comandi per PowerShell sul tuo computer, che funzionano solo con il tuo accesso a Fly. Niente di ciò che scrivi qui viene inviato da nessuna parte.',
  'settings.server.deletion.check': 'Verifica che la richiesta sia arrivata dall’indirizzo registrato nell’account.',
  'settings.server.deletion.email': 'Indirizzo e-mail di chi fa la richiesta',
  'settings.server.deletion.waiting': 'I comandi compaiono qui non appena scrivi un indirizzo e-mail completo.',
  'settings.server.deletion.encoded':
    'Questo indirizzo contiene caratteri che PowerShell modificherebbe, quindi i comandi lo riportano codificato (b64:...); lo strumento lo decodifica.',
  'settings.server.deletion.find': 'Passo 1: trova l’account',
  'settings.server.deletion.findHint':
    'Incollalo in PowerShell e premi Invio. Non modifica nulla: mostra il nome utente dell’account, l’indirizzo e-mail, la data di registrazione e la dimensione del diario.',
  'settings.server.deletion.copyFind': 'Copia il comando di ricerca',
  'settings.server.deletion.username': 'Nome utente mostrato dal comando di ricerca',
  'settings.server.deletion.usernameHint': 'Scrivilo esattamente come è stato mostrato; sotto comparirà il comando di eliminazione.',
  'settings.server.deletion.usernameInvalid':
    'Questo non è un nome utente: un nome utente ha da 3 a 32 lettere, cifre, punti, trattini o trattini bassi.',
  'settings.server.deletion.delete': 'Passo 2: elimina l’account',
  'settings.server.deletion.deleteHint':
    'Eseguilo solo dopo aver verificato l’indirizzo. Elimina per sempre l’account e il suo diario; non si può annullare. Annota nel tuo registro la data che stampa.',
  'settings.server.deletion.copyDelete': 'Copia il comando di eliminazione',
  // Files on the Downloads page, the e-mail lines and Disk size in the Server card (ServerDownloads.tsx, ServerDisk.tsx)
  'settings.server.downloads.title': 'File della pagina Download',
  'settings.server.downloads.intro':
    'I file di installazione che la pagina Download del sito offre per ogni sistema, dalla versione più recente: quelli arrivati con un aggiornamento del server e quelli che hai caricato qui.',
  'settings.server.downloads.platform': 'Sistema',
  'settings.server.downloads.platform.windows': 'Windows',
  'settings.server.downloads.platform.android': 'Android',
  'settings.server.downloads.platform.mac': 'Mac',
  'settings.server.downloads.version': 'Versione',
  'settings.server.downloads.size': 'Dimensione',
  'settings.server.downloads.date': 'Data',
  'settings.server.downloads.source': 'Provenienza',
  'settings.server.downloads.source.image': 'Arrivato con un aggiornamento del server',
  'settings.server.downloads.source.uploaded': 'Caricato',
  'settings.server.downloads.empty': 'Non c’è ancora nessun file per questo sistema.',
  'settings.server.downloads.remove': 'Rimuovi',
  'settings.server.downloads.removeName': 'Rimuovi la versione {version} per {platform}',
  'settings.server.downloads.removeTitle': 'Rimuovere la versione {version} per {platform}?',
  'settings.server.downloads.removeUploaded': 'Il file {file} viene eliminato dal server e la pagina Download non lo offre più.',
  'settings.server.downloads.removeImage':
    'Il file {file} è arrivato con un aggiornamento del server. La pagina Download non lo offre più, anche dopo i successivi aggiornamenti del server.',
  'settings.server.downloads.removeAgain': 'Più avanti puoi pubblicare di nuovo questa versione con “Pubblica una nuova versione”.',
  'settings.server.downloads.removed': 'La versione {version} per {platform} è stata rimossa dalla pagina Download.',
  'settings.server.downloads.removeLast':
    'È l’unico file per {platform}. Dopo la rimozione, la pagina Download non offre alcun file di installazione per {platform} finché non ne pubblichi uno nuovo. Le versioni rimosse in precedenza non tornano.',
  'settings.server.downloads.removedLast': 'Ora la pagina Download non offre alcun file di installazione per {platform} finché non ne pubblichi uno nuovo.',
  'settings.server.downloads.emailNotConfigured':
    'Quando un file viene pubblicato o rimosso non viene inviata nessuna e-mail: l’invio di e-mail non è configurato (la scheda “E-mail per reimpostare la password”).',
  'settings.server.downloads.emailNoAddress':
    'Quando un file viene pubblicato o rimosso non viene inviata nessuna e-mail: il tuo account non ha un indirizzo e-mail (Impostazioni > Account).',
  'settings.server.downloads.publishTitle': 'Pubblica una nuova versione',
  'settings.server.downloads.publishIntro':
    'Il server dà al file il suo nome pubblico e verifica che sia davvero un file di installazione per il sistema scelto prima che la pagina Download lo offra.',
  'settings.server.downloads.limits': 'Almeno {minMb} MB e al massimo {maxMb} MB per file. Caricamenti nelle ultime 24 ore: {usedToday} su {perDay}.',
  'settings.server.downloads.versionHint': 'Tre numeri separati da punti. Già compilato con la versione di questa app ({version}).',
  'settings.server.downloads.file': 'File di installazione',
  'settings.server.downloads.fileHint': 'Un file {extension}.',
  'settings.server.downloads.fileMissing': 'Scegli il file di installazione.',
  'settings.server.downloads.fileWrongType': 'Scegli un file {extension} per {platform}.',
  'settings.server.downloads.removeOlder': 'Rimuovi le versioni precedenti di questo sistema',
  'settings.server.downloads.removeOlderHint': 'Quando il nuovo file è pubblicato, la pagina Download non offre più le versioni precedenti di questo sistema.',
  'settings.server.downloads.upload': 'Carica',
  'settings.server.downloads.progress': 'Avanzamento del caricamento',
  'settings.server.downloads.uploading': 'Caricamento… {percent}',
  'settings.server.downloads.checking': 'Verifica del file…',
  'settings.server.downloads.cancel': 'Annulla il caricamento',
  'settings.server.downloads.cancelled': 'Il caricamento è stato annullato. Non è stato pubblicato nulla.',
  'settings.server.downloads.interrupted': 'Il caricamento si è interrotto. Controlla la connessione e riprova.',
  'settings.server.downloads.passwordAgain': 'Per riprovare, inserisci di nuovo la password: ogni caricamento la richiede.',
  'settings.server.downloads.busy': 'In questo momento è in caricamento un altro file.',
  'settings.server.downloads.published': 'La versione {version} per {platform} ora è nella pagina Download.',
  'settings.server.downloads.removedOlder': 'Rimosse dalla pagina nello stesso momento: {versions}.',
  'settings.server.email.sent': 'È stata inviata un’e-mail al riguardo all’indirizzo del tuo account.',
  'settings.server.email.notConfigured': 'Non è stata inviata nessuna e-mail al riguardo: l’invio di e-mail non è configurato (la scheda “E-mail per reimpostare la password”).',
  'settings.server.email.noAddress': 'Non è stata inviata nessuna e-mail al riguardo: il tuo account non ha un indirizzo e-mail (Impostazioni > Account).',
  'settings.server.email.failed': 'Non è stato possibile inviare l’e-mail al riguardo.',
  'settings.server.diskSize.title': 'Dimensione del disco',
  'settings.server.diskSize.intro':
    'Il disco del server contiene tutti i diari e gli archivi del server. Qui puoi ingrandirlo: prima viene fatta una copia di backup (snapshot) del disco, poi il disco viene ingrandito. Se l’invio di e-mail è configurato, ricevi un’e-mail per ogni modifica.',
  'settings.server.diskSize.sizeNow': 'Dimensione attuale',
  'settings.server.diskSize.used': 'In uso',
  'settings.server.diskSize.usedValue': '{used} su {total} ({percent})',
  'settings.server.diskSize.costNow': 'Costo mensile attuale',
  'settings.server.diskSize.changesLeft': 'Modifiche rimaste oggi',
  'settings.server.diskSize.changesLeftValue': '{left} su {max}',
  'settings.server.diskSize.noChangesLeft': 'Il disco si può modificare al massimo {max, plural, one {# volta} other {# volte}} in 24 ore, e ora non resta nessuna modifica.',
  'settings.server.diskSize.nextChangeAt': 'La prossima modifica potrà iniziare dal {time}.',
  'settings.server.diskSize.atMax': 'Il disco ha già la dimensione massima che questo server consente ({max} GB).',
  'settings.server.diskSize.formTitle': 'Ingrandisci il disco',
  'settings.server.diskSize.newSize': 'Nuova dimensione (GB)',
  'settings.server.diskSize.newSizeHint': 'Un numero intero da {min} a {max}.',
  'settings.server.diskSize.newSizeInvalid': 'Inserisci un numero intero di GB da {min} a {max}.',
  'settings.server.diskSize.cost': 'Costo mensile di {size} GB: circa {cost}.',
  'settings.server.diskSize.onlyGrow': 'Il disco può solo crescere; non si può più rimpicciolire.',
  'settings.server.diskSize.enlarge': 'Ingrandisci',
  'settings.server.diskSize.changeTitle': 'Ingrandimento da {fromGb} GB a {toGb} GB',
  'settings.server.diskSize.changeStarted': 'Iniziato il {time}.',
  'settings.server.diskSize.step.snapshot': 'Copia di backup (snapshot) del disco',
  'settings.server.diskSize.step.extend': 'Ingrandimento del disco',
  'settings.server.diskSize.step.use': 'Il server usa la nuova dimensione',
  'settings.server.diskSize.stepState.done': 'fatto',
  'settings.server.diskSize.stepState.current': 'in corso',
  'settings.server.diskSize.stepState.pending': 'non ancora',
  'settings.server.diskSize.stepState.restart': 'dopo un riavvio',
  'settings.server.diskSize.stepLine': '{step}: {state}',
  'settings.server.diskSize.state.snapshot':
    'È in corso una copia di backup (snapshot) del disco. Può richiedere fino a un’ora; finora non è stato modificato nulla.',
  'settings.server.diskSize.state.extending': 'La copia di backup è pronta. Il disco viene ingrandito.',
  'settings.server.diskSize.state.waiting': 'Il disco è stato ingrandito. In attesa che il server veda la nuova dimensione (al massimo 2 minuti).',
  'settings.server.diskSize.state.needsRestart': 'Il disco è stato ingrandito a {toGb} GB. Il server usa la nuova dimensione solo dopo un riavvio.',
  'settings.server.diskSize.state.restarting':
    'Il server si sta riavviando. L’app perde la connessione per un momento; questa scheda continua a chiedere finché il server non risponde di nuovo.',
  'settings.server.diskSize.state.done': 'Fatto: il disco è stato ingrandito da {fromGb} GB a {toGb} GB e il server usa la nuova dimensione.',
  'settings.server.diskSize.state.failed': 'L’ingrandimento del disco da {fromGb} GB a {toGb} GB non è riuscito.',
  'settings.server.diskSize.restartHint':
    'Il server si ferma per circa un minuto: nel frattempo tutti quelli che usano il diario perdono la connessione. Se hai effettuato l’accesso senza “Ricordami”, dopo dovrai accedere di nuovo.',
  'settings.server.diskSize.restart': 'Riavvia il server ora',
  'settings.server.diskSize.notAnswering': 'Il server non risponde in questo momento. La scheda continua a chiedere.',
  'settings.server.diskSize.setupCommand': 'Riga di configurazione per PowerShell',
  'settings.server.diskSize.setupHint':
    'Eseguila una volta in PowerShell sul tuo computer. Crea la chiave Fly.io di cui ha bisogno l’ingrandimento del disco, la limita, la verifica e la salva sul server - subito (il server si riavvia per circa un minuto) oppure con il prossimo aggiornamento del server. La chiave può leggere l’app, fare il backup di questo disco, ingrandirlo e modificarne le impostazioni, e avviare, fermare o riavviare il server; non può eliminare nulla. Chi se ne impossessasse potrebbe ingrandire il disco oltre il limite di questa scheda, aumentando la fattura mensile.',
  'settings.server.diskSize.copySetup': 'Copia la riga di configurazione',
  'settings.server.diskSize.historyTitle': 'Modifiche finora',
  'settings.server.diskSize.historyItem': 'Da {fromGb} GB a {toGb} GB: {state} ({time})',
  'settings.server.diskSize.status.snapshot': 'copia di backup in corso',
  'settings.server.diskSize.status.extending': 'ingrandimento in corso',
  'settings.server.diskSize.status.waiting': 'in attesa della nuova dimensione',
  'settings.server.diskSize.status.needsRestart': 'in attesa di un riavvio',
  'settings.server.diskSize.status.restarting': 'riavvio in corso',
  'settings.server.diskSize.status.done': 'fatto',
  'settings.server.diskSize.status.failed': 'non riuscito',
  // Required update (src/pages/settings/ServerAppUpdate.tsx, app version 1.1.0): the owner sets per platform the oldest version that may still be used. {version} = a version a.b.c, {platform} = Android, iPhone, Windows or Mac (never translated)
  'settings.server.update.title': 'Aggiornamento obbligatorio',
  'settings.server.update.intro': 'Qui decidi da quale versione un’app deve essere aggiornata. Chi ha una versione più vecchia vede una sola schermata che chiede di aggiornare, e non può continuare finché non lo fa.',
  'settings.server.update.warning': 'Attivalo solo quando lo store offre già la nuova versione a tutti. Se lo attivi prima, chi ha la versione vecchia non può più entrare e non ha niente da installare.',
  'settings.server.update.offline': 'Senza connessione l’app continua a funzionare; la richiesta di aggiornare compare quando raggiunge il server.',
  'settings.server.update.platform.android': 'Android',
  'settings.server.update.platform.ios': 'iPhone',
  'settings.server.update.platform.windows': 'Windows',
  'settings.server.update.platform.mac': 'Mac',
  'settings.server.update.versionLabel': 'Versione più vecchia che si può ancora usare',
  'settings.server.update.versionHint': 'Per esempio 1.1.0. Vuoto: nessun aggiornamento obbligatorio.',
  'settings.server.update.newestHint': 'File più recente nella pagina Download: {version}',
  'settings.server.update.stateOff': 'Nessun aggiornamento obbligatorio',
  'settings.server.update.stateOn': 'Le versioni precedenti alla {version} devono essere aggiornate',
  'settings.server.update.save': 'Salva',
  'settings.server.update.saveFor': 'Salva la regola per {platform}',
  'settings.server.update.turnOff': 'Disattiva',
  'settings.server.update.turnOffFor': 'Disattiva la regola per {platform}',
  'settings.server.update.saved': 'Salvato.',
  'settings.server.update.turnedOff': 'Disattivato.',
  'settings.server.update.invalidVersion': 'Scrivi una versione come 1.1.0.',
  'settings.server.update.tooNew': 'Questa versione è più recente di quella del server ({version}). Nessuno ce l’ha ancora.',
  'settings.server.update.tooOld': 'La versione più vecchia che si può impostare qui è la {version}.',
  'settings.server.update.emailNotConfigured': 'Quando una regola viene modificata non viene inviata nessuna e-mail: l’invio di e-mail non è configurato (la scheda “E-mail per reimpostare la password”).',
  'settings.server.update.emailNoAddress': 'Quando una regola viene modificata non viene inviata nessuna e-mail: il tuo account non ha un indirizzo e-mail (Impostazioni > Account).',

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
  'settings.server.siteMoved': 'I file della pagina Download ora si trovano nella scheda “Sito web”.',
  'settings.site.title': 'Sito web',
  'settings.site.intro':
    'Il sito web di Your Personal Diary: l’indirizzo e-mail indicato sul sito, dove arrivano i messaggi del suo modulo “Contattaci” e i file della sua pagina Download. Solo tu, come proprietario, vedi questa scheda.',
  'settings.site.refreshed': 'I dati del sito sono stati aggiornati.',
  // The "Contact us" form: where its messages arrive now
  'settings.site.contact.title': 'Il modulo “Contattaci”',
  'settings.site.contact.arrivesAt': 'I messaggi di questo modulo arrivano all’indirizzo: {address}',
  'settings.site.contact.isPublished': 'È l’indirizzo indicato sul sito.',
  'settings.site.contact.isOwn': 'Hai scelto questo indirizzo in data {date}.',
  'settings.site.contact.none':
    'Non è impostato nessun indirizzo, quindi il modulo non può recapitare i messaggi: chi ne invia uno vede una pagina che dice che non è stato inviato.',
  'settings.site.contact.savedUnreadable':
    'Non è stato possibile leggere sul server l’indirizzo che hai scelto, quindi i messaggi di questo modulo vanno all’indirizzo indicato sul sito. Per usare di nuovo il tuo indirizzo, cambialo qui.',
  'settings.site.contact.onlyFormNow':
    'Lì arrivano solo i messaggi di questo modulo. Il sito, l’informativa sulla privacy e le condizioni d’uso mostrano ancora l’indirizzo indicato sul sito: {published}',
  'settings.site.contact.keepReading':
    'I messaggi di chi scrive direttamente a quell’indirizzo (per esempio per eliminare un account, o con una domanda sulla privacy) arrivano ancora lì, quindi continua a leggere anche quella casella di posta.',
  'settings.site.contact.sendingOff':
    'Il modulo ora non può inviare messaggi: l’invio di e-mail non è configurato (la scheda “E-mail per reimpostare la password”). Finché non lo è, chi invia un messaggio vede una pagina che dice che non è stato inviato, e l’indirizzo non si può cambiare.',
  'settings.site.contact.formOff':
    'Il modulo è disattivato su questo server: chi invia un messaggio vede una pagina che dice che non è stato inviato, e non viene inviato nulla. Si riattiva sul server stesso (DIARY_CONTACT_FORM; vedi il manuale operativo).',
  'settings.site.contact.olderServer': 'Per cambiare l’indirizzo di questo modulo serve una versione più recente del server.',
  'settings.site.contact.noAddress':
    'Il tuo account non ha un indirizzo e-mail (Impostazioni > Account), quindi l’e-mail su una modifica va solo all’indirizzo originale del sito.',
  // A new address: the form that sends a code to it
  'settings.site.contact.change': 'Cambia l’indirizzo del modulo',
  'settings.site.contact.formTitle': 'Un nuovo indirizzo per il modulo',
  'settings.site.contact.onlyFormNew':
    'Al nuovo indirizzo andranno solo i messaggi di questo modulo. Il sito, l’informativa sulla privacy e le condizioni d’uso continueranno a mostrare l’indirizzo indicato sul sito: {published}',
  'settings.site.contact.newAddress': 'Nuovo indirizzo',
  'settings.site.contact.newAddressHint':
    'Solo un indirizzo Gmail (che termina con @gmail.com). Riceverà un codice, e i messaggi cominceranno ad arrivarci solo dopo che avrai inserito il codice qui.',
  'settings.site.contact.duty':
    'Scegli una casella Gmail che leggi solo tu e non inoltrare la sua posta a un altro provider: l’informativa sulla privacy lo promette a chi scrive. I messaggi già arrivati restano dove sono; rispondi da lì.',
  'settings.site.contact.repeat': 'Ripeti il nuovo indirizzo',
  'settings.site.contact.mismatch': 'I due indirizzi non coincidono.',
  'settings.site.contact.invalid': 'Inserisci un indirizzo e-mail valido, per esempio name@gmail.com.',
  'settings.site.contact.latinOnly':
    'Un indirizzo e-mail contiene solo lettere latine senza accenti, cifre e pochi simboli. Controlla che la tastiera sia impostata sull’inglese.',
  'settings.site.contact.notGmail':
    'Qui si può usare solo un indirizzo Gmail: l’informativa sulla privacy dice che la casella di posta del sito è una casella Gmail. Per un altro provider bisogna prima cambiare l’informativa sulla privacy, in una nuova versione del sito.',
  'settings.site.contact.sameAsNow': 'I messaggi di questo modulo arrivano già a questo indirizzo.',
  'settings.site.contact.noticeHint':
    'Dopo ogni modifica, un’e-mail al riguardo va all’indirizzo del tuo account e all’indirizzo originale del sito.',
  'settings.site.contact.sendCode': 'Invia un codice al nuovo indirizzo',
  'settings.site.contact.cancelled': 'Non è stata fatta nessuna modifica.',
  'settings.site.contact.codeFailed': 'Non è stato possibile inviare il codice, quindi non è cambiato nulla. {message}',
  // The change that waits for its code (on every device of the owner)
  'settings.site.contact.pendingTitle': 'Conferma il nuovo indirizzo',
  'settings.site.contact.codeSent': 'È stato inviato un codice al nuovo indirizzo: {address}',
  'settings.site.contact.codeUntil': 'Inseriscilo qui entro le {time}. Finché non lo fai, i messaggi continuano ad arrivare all’indirizzo qui sopra.',
  'settings.site.contact.noMail':
    'Nessuna e-mail dopo qualche minuto? Controlla anche la cartella dello spam. Se l’indirizzo è sbagliato, scegli “Annulla la modifica” e ricomincia.',
  'settings.site.contact.pendingNotYou':
    'Non hai chiesto tu questa modifica? Scegli “Annulla la modifica” e cambia la password (Impostazioni > Account).',
  'settings.site.contact.resend': 'Invia di nuovo il codice',
  'settings.site.contact.resent': 'Lo stesso codice è stato inviato di nuovo. Vale fino alle {time}.',
  'settings.site.contact.cancelChange': 'Annulla la modifica',
  'settings.site.contact.changeCancelled': 'La modifica è stata annullata. I messaggi continuano ad arrivare all’indirizzo qui sopra.',
  // Results (each followed by the outcome of the e-mail about it: settings.server.email.*, or
  // settings.site.contact.noAddress when the account has no e-mail address and the copy went to the original address
  // of the website)
  'settings.site.contact.changed': 'Fatto: i messaggi di questo modulo ora arrivano a {address}.',
  'settings.site.contact.checkIt': 'Per vedere che funziona, invia un messaggio a te stesso con il modulo “Contattaci” del sito.',
  'settings.site.contact.publishedTyped':
    'È l’indirizzo indicato sul sito, quindi non è servito nessun codice: i messaggi di questo modulo arrivano di nuovo lì.',
  // Set the form back to the address written on the website (a confirmation dialog with the account password). The
  // two names differ from the buttons of the address written on the website (settings.site.shown.change and .back):
  // both parts are in one card, and a list of buttons reads them side by side.
  'settings.site.contact.back': 'Riporta il modulo all’indirizzo del sito',
  'settings.site.contact.backTitle': 'Riportare il modulo all’indirizzo del sito?',
  'settings.site.contact.backMessage': 'I messaggi di questo modulo arriveranno di nuovo all’indirizzo indicato sul sito: {published}',
  'settings.site.contact.backConfirm': 'Torna indietro',
  'settings.site.contact.backDone': 'Fatto: i messaggi di questo modulo arrivano di nuovo all’indirizzo indicato sul sito: {published}',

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
  'settings.owner.intro': 'Le impostazioni del server del diario e del suo sito web. Solo tu, come proprietario, vedi questa pagina.',
  'settings.owner.loadFailed': 'Non è stato possibile leggere i dati del server del diario.',
  'settings.owner.notOwnerNow':
    'Al momento il server del diario non considera questo account come suo proprietario, quindi qui non c’è niente da mostrare. Il proprietario si imposta sul server stesso (DIARY_OWNER_ID).',
  'settings.ownerPointer.text':
    'Le schede “E-mail per reimpostare la password”, “Sito web”, “Dominio” e “Server” si trovano nella pagina “Impostazioni del proprietario”, che vedi solo tu. Nel menu viene subito dopo “Impostazioni”.',
  'settings.ownerPointer.open': 'Apri le Impostazioni del proprietario',
  // The Website card: the address written on the website (src/pages/settings/SiteShown.tsx), the first part of the
  // card. "The address written on the website" is the phrase of the card's other part (settings.site.contact.*); "the
  // original address" is the one the release wrote into the pages. Keep {published}, {original} and {address} (e-mail
  // addresses, shown left to right) at the end, after a colon. {time} = a clock time on the device.
  // settings.site.contact.otherWaiting is shown in the part of the "Contact us" form. Reused in this part:
  // settings.site.contact.isOwn, .newAddress, .repeat, .mismatch, .invalid, .latinOnly, .duty, .sendCode,
  // .pendingTitle, .codeSent, .noMail, .resend, .resent, .cancelChange, .backConfirm, and settings.server.email.*.
  'settings.site.shown.title': 'L’indirizzo indicato sul sito',
  'settings.site.shown.now': 'Il sito mostra questo indirizzo: {published}',
  'settings.site.shown.isOriginal': 'È l’indirizzo originale del sito.',
  'settings.site.shown.where':
    'È indicato nelle pagine del sito, nella pagina che dice che un messaggio non è stato inviato, e nell’informativa sulla privacy, nelle condizioni d’uso, nella pagina di assistenza e nella pagina per eliminare l’account, in tutte le 20 lingue.',
  'settings.site.shown.storesKeep':
    'Le pagine dell’app su Google Play e nel Microsoft Store continuano a mostrare l’indirizzo originale finché non lo cambi tu stesso lì: {original}',
  'settings.site.shown.keepReading':
    'Continua a leggere anche la casella di posta originale: chi le ha scritto in passato potrebbe scriverle di nuovo, e lì arriva un’e-mail a ogni modifica di questi indirizzi.',
  'settings.site.shown.unreadable':
    'Non è stato possibile leggere sul server l’indirizzo che hai scelto per il sito, quindi il sito mostra il suo indirizzo originale. Per mostrare di nuovo il tuo indirizzo, cambialo qui.',
  'settings.site.shown.unavailable':
    'Su questo server non è possibile cambiare l’indirizzo indicato sul sito: le sue pagine non contengono l’indirizzo originale (vedi il manuale operativo).',
  'settings.site.shown.sendingOff':
    'Un nuovo indirizzo richiede un codice via e-mail, e l’invio di e-mail non è configurato (la scheda “E-mail per reimpostare la password”). “Torna all’indirizzo originale” funziona comunque.',
  'settings.site.shown.otherWaiting':
    'Una modifica dell’indirizzo del modulo “Contattaci” è in attesa del suo codice. Per cambiare l’indirizzo indicato sul sito, prima conferma o annulla quella modifica.',
  // Shown in the part of the "Contact us" form while a change of the address written on the website waits for its code
  'settings.site.contact.otherWaiting':
    'Una modifica dell’indirizzo indicato sul sito è in attesa del suo codice. Per cambiare l’indirizzo di questo modulo, prima conferma o annulla quella modifica.',
  // Shown in either part of the card in place of its "Change" button while the change form of the other part is open
  // (the card opens one form at a time); the button comes back when that form closes
  'settings.site.otherFormOpen': 'In questa scheda è aperta un’altra modifica. Prima completala o annullala.',
  'settings.site.shown.change': 'Cambia l’indirizzo indicato sul sito',
  'settings.site.shown.formTitle': 'Un nuovo indirizzo per il sito',
  'settings.site.shown.hint':
    'Solo un indirizzo Gmail, con solo lettere latine senza accenti, cifre e punti prima della “@”. Riceverà un codice, e il sito lo mostrerà solo dopo che avrai inserito il codice qui.',
  'settings.site.shown.formFollows': 'Anche i messaggi del modulo “Contattaci” arriveranno al nuovo indirizzo.',
  'settings.site.shown.formStays': 'I messaggi del modulo “Contattaci” continuano ad arrivare all’indirizzo che hai scelto per il modulo: {address}',
  'settings.site.shown.notGmailName':
    'Prima della “@”, un indirizzo Gmail contiene solo lettere latine senza accenti, cifre e punti, senza due punti di seguito e senza un punto all’inizio o alla fine.',
  'settings.site.shown.sameAsNow': 'Il sito mostra già questo indirizzo.',
  'settings.site.shown.codeUntil': 'Inseriscilo qui entro le {time}. Finché non lo fai, il sito continua a mostrare l’indirizzo qui sopra.',
  'settings.site.shown.changeCancelled': 'La modifica è stata annullata. Il sito continua a mostrare l’indirizzo qui sopra.',
  // Results (each followed by the outcome of the e-mail about it, as in the part of the form)
  'settings.site.shown.changed': 'Fatto: ora il sito mostra questo indirizzo: {address}',
  'settings.site.shown.changedForm': 'Anche i messaggi del modulo “Contattaci” arrivano lì.',
  'settings.site.shown.changedFormStays': 'I messaggi del modulo “Contattaci” arrivano ancora all’indirizzo che hai scelto per il modulo: {address}',
  'settings.site.shown.checkIt': 'Per vederlo, apri di nuovo una pagina del sito, per esempio l’informativa sulla privacy: il nuovo indirizzo è indicato lì.',
  'settings.site.shown.originalTyped': 'È l’indirizzo originale del sito, quindi non è servito nessun codice: il sito lo mostra di nuovo.',
  // Back to the original address (a confirmation dialog with the account password; its button is settings.site.contact.backConfirm)
  'settings.site.shown.back': 'Torna all’indirizzo originale',
  'settings.site.shown.backTitle': 'Tornare all’indirizzo originale?',
  'settings.site.shown.backMessage': 'Il sito mostrerà di nuovo il suo indirizzo originale: {original}',
  'settings.site.shown.backFormFollows': 'Anche i messaggi del modulo “Contattaci” arriveranno di nuovo lì.',
  'settings.site.shown.backDone': 'Fatto: il sito mostra di nuovo il suo indirizzo originale: {original}',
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
  'settings.domain.title': 'Dominio',
  'settings.domain.intro':
    'Un indirizzo tutto tuo per il sito, per esempio yourpersonaldiary.app. Le app e le e-mail continuano a usare l’indirizzo del server: {host}',
  'settings.domain.olderServer': 'Per collegare un dominio serve una versione più recente del server.',
  'settings.domain.notOnFly': 'Questo server non è su Fly.io, quindi non si può collegare un dominio dall’app.',
  'settings.domain.key.missing': 'Il server non ha ancora una chiave del dominio. Creala con la riga qui sotto; poi questa scheda mostra da sola il passaggio successivo.',
  'settings.domain.key.invalid': 'La chiave del dominio salvata sul server non è una chiave Fly.io valida. Creala di nuovo con la riga qui sotto.',
  'settings.domain.key.refused': 'Fly.io ha rifiutato la chiave del dominio: potrebbe essere stata revocata o essere scaduta. Creala di nuovo con la riga qui sotto.',
  // The group label, the Copy button and the description of the set-up line (its own, not the disk part's)
  'settings.domain.key.setupCommand': 'Riga di configurazione della chiave del dominio',
  'settings.domain.key.copySetup': 'Copia la riga della chiave del dominio',
  'settings.domain.key.hint':
    'Eseguila una volta in PowerShell sul tuo computer. Poi il server si riavvia per circa un minuto, e questa scheda mostra da sola il passaggio successivo.',
  // A paragraph after the set-up line
  'settings.domain.key.risk':
    'La riga crea una chiave Fly.io, la limita, la verifica e la salva sul server. La chiave può leggere l’app e aggiungere, verificare ed eliminare i suoi certificati di sicurezza; secondo le prove fatte su Fly.io, non può modificare nient’altro. Chi se ne impossessasse potrebbe eliminare i certificati del tuo dominio (il dominio smette allora di funzionare finché non viene collegato di nuovo) o aggiungere certificati per altri nomi: i primi dieci nel tuo account Fly.io sono gratuiti; ognuno dei successivi costa 0,10 dollari statunitensi al mese, e un certificato per tutti i sottodomini (wildcard) 1 dollaro statunitense al mese, senza limite al loro numero.',
  // Announced (politely) when the key became ready while the card was open
  'settings.domain.key.readyNow': 'La chiave del dominio è pronta.',
  // The form that connects a domain
  'settings.domain.connectTitle': 'Collega un dominio',
  'settings.domain.before':
    'Prima compra il dominio su Cloudflare (Domain Registration) e controlla lì che il rinnovo automatico sia attivo. Poi inserisci qui il suo nome.',
  'settings.domain.name': 'Nome del dominio',
  'settings.domain.nameHint': 'Senza https:// e senza www, per esempio yourpersonaldiary.app',
  'settings.domain.www': 'Anche con www davanti',
  'settings.domain.connect': 'Collega il dominio',
  'settings.domain.error.empty': 'Inserisci il nome del dominio.',
  'settings.domain.error.latinOnly': 'Un nome di dominio contiene solo lettere latine senza accenti, cifre, punti e trattini. Controlla che la tastiera sia impostata sull’inglese.',
  'settings.domain.error.bad': 'Questo non è un nome di dominio valido. Confrontalo con il nome che hai comprato.',
  'settings.domain.error.oneWord': 'Un nome di dominio ha almeno due parti separate da un punto, per esempio yourpersonaldiary.app',
  'settings.domain.error.ip': 'Inserisci il nome del dominio, non un indirizzo numerico.',
  'settings.domain.error.ours': 'Questo nome appartiene già al server o non si può comprare. Inserisci il dominio che hai comprato.',
  'settings.domain.error.wildcard': 'Qui non si può collegare un nome con *. Inserisci il dominio stesso.',
  // Announced (politely) when the name typed was cleaned (a scheme, a path, a trailing dot or "www." removed)
  'settings.domain.note.cleaned': 'Viene usato solo il nome del dominio: {name}',
  // Step 1: the records. connectedNow is only announced (politely): after Connect, once the focus is on the step-1
  // heading, or when the records arrive later.
  'settings.domain.connectedNow': 'Ora Fly.io conosce il tuo dominio. Il prossimo passo: aggiungi su Cloudflare i record qui sotto.',
  'settings.domain.wwwFailed': 'Fly.io non ha ancora accettato il nome con www. Per riprovare, scegli “Controlla ora” tra qualche minuto.',
  'settings.domain.step1Title': 'Passaggio 1: aggiungi questi record su Cloudflare',
  'settings.domain.step1Intro':
    'Su Cloudflare apri il tuo dominio, poi DNS, poi Records. Per ogni record qui sotto scegli “Add record”, compila ogni campo come indicato qui - in Proxy status deve esserci DNS only - e scegli Save. Ogni valore ha il suo pulsante per copiarlo.',
  // Shown in step 1 in place of the list while Fly.io has not given the records yet; after a Connect whose answer has
  // no records it is also announced (politely) in place of connectedNow
  'settings.domain.recordsPending': 'Fly.io non ha ancora fornito i record. La scheda li chiede di nuovo da sola e li mostra qui.',
  // The heading of each record group, and the names of its rows (the values of Proxy status and TTL are "DNS only" and
  // "Auto", in English)
  'settings.domain.record.label': 'Record {n} di {count}',
  'settings.domain.record.type': 'Tipo (Type)',
  'settings.domain.record.name': 'Nome (Name)',
  'settings.domain.record.apex': '@ indica il dominio stesso: inserisci @ così com’è.',
  'settings.domain.record.ipv4': 'Indirizzo IPv4 (IPv4 address)',
  'settings.domain.record.ipv6': 'Indirizzo IPv6 (IPv6 address)',
  'settings.domain.record.target': 'Destinazione (Target)',
  'settings.domain.record.copyName': 'Copia il nome del record {n}',
  'settings.domain.record.copyValue': 'Copia il valore del record {n}',
  'settings.domain.record.proxy': 'Stato del proxy (Proxy status)',
  'settings.domain.record.ttl': 'TTL',
  'settings.domain.dnsOnly': 'Controlla in ogni record che Proxy status sia DNS only, non Proxied.',
  // A button after the list: the records as the lines of a zone file, for Cloudflare's Import
  'settings.domain.copyZone': 'Copia i record come file di zona',
  // Step 2: the certificate and the state of each name
  'settings.domain.step2Title': 'Passaggio 2: attendi il certificato di sicurezza',
  'settings.domain.step2Intro':
    'Dopo aver salvato i record, scegli “Controlla ora”. Di solito ottenere i certificati richiede qualche minuto; finché questa scheda è aperta, li segue da sola e annuncia ogni cambiamento.',
  // Announced only (a name, then its new state)
  'settings.domain.status.announce': '{name}: {state}',
  'settings.domain.state.waitingDns': 'In attesa dei record. Dopo averli salvati, scegli “Controlla ora”.',
  'settings.domain.state.proxied':
    'Il nome non punta ancora al server. Su Cloudflare imposta Proxy status di ogni record di questo nome su DNS only, non Proxied, e confronta il suo valore con quello mostrato qui.',
  'settings.domain.state.wrongAddress': 'Il nome punta a un altro indirizzo. Confronta ogni record di questo nome con i valori mostrati qui.',
  'settings.domain.state.missingAaaa': 'Manca il record AAAA. Fly.io ne ha bisogno per verificare che il dominio sia tuo.',
  'settings.domain.state.issuing': 'I record sono giusti. Fly.io sta ottenendo il certificato di sicurezza, di solito entro qualche minuto.',
  'settings.domain.state.ready': 'Pronto: il nome funziona con HTTPS.',
  'settings.domain.state.rateLimited': 'Let’s Encrypt, che rilascia il certificato, ha chiesto di attendere. Fine dell’attesa: {time}. Non devi fare nulla: Fly.io riprova da solo.',
  'settings.domain.state.stalled':
    'Ci vuole più del solito. Controlla i record su Cloudflare, e che il loro Proxy status sia DNS only; se domani non è ancora pronto, vedi il manuale operativo.',
  'settings.domain.state.caa': 'Un record CAA su Cloudflare non consente Let’s Encrypt. Elimina quel record, oppure aggiungici letsencrypt.org.',
  // Fly.io's own English sentence follows (lang="en")
  'settings.domain.state.flyProblem': 'Fly.io segnala un problema con questo nome. Seguono le sue parole, in inglese.',
  'settings.domain.state.notApex':
    'Questo nome fa parte di un dominio più grande, quindi i suoi record avrebbero bisogno di un nome diverso da @. Questa scheda collega solo domini interi: rimuovilo e inserisci il dominio che hai comprato.',
  'settings.domain.state.notAtFly': 'Fly.io non conosce questo nome. Scegli “Controlla ora” per aggiungerlo di nuovo.',
  'settings.domain.checkedAt': 'Ultimo controllo: {time}.',
  'settings.domain.checkNow': 'Controlla ora',
  // Announced (politely)
  'settings.domain.checkWait': 'Prossima richiesta possibile a Fly.io su questo dominio: {time}.',
  'settings.domain.noChange': 'Controllato: non è cambiato nulla.',
  // Ready ({time} of reached: a hint only, with its date when it is not today)
  'settings.domain.works': 'Il tuo dominio funziona: {address}',
  'settings.domain.copyAddress': 'Copia l’indirizzo',
  'settings.domain.reached': 'Una visita tramite il tuo dominio è arrivata al server: {time}.',
  'settings.domain.rootNote': 'L’indirizzo apre il sito. Le app e le e-mail continuano a usare l’indirizzo del server.',
  // Removal (a confirmation dialog with the account password)
  'settings.domain.remove': 'Rimuovi il dominio',
  'settings.domain.removeTitle': 'Rimuovere il dominio?',
  'settings.domain.removeMessage': 'Il server smetterà di rispondere su questo dominio, e i suoi certificati su Fly.io verranno eliminati: {domain}',
  'settings.domain.removeNote':
    'Il dominio resta tuo su Cloudflare. Collegare lo stesso nome più di cinque volte in una settimana può ritardare di giorni il suo certificato.',
  'settings.domain.removeConfirm': 'Rimuovi',
  'settings.domain.removed':
    'Fatto: il dominio è stato rimosso. Ora elimina i suoi record su Cloudflare (DNS > Records), così che il nome non possa portare in futuro a un indirizzo che il server non ha più.',
  'settings.domain.removedFlyKept':
    'Fatto: il server non risponde più sul dominio. Non è stato possibile raggiungere Fly.io per eliminare i suoi certificati; non costano nulla, e si possono eliminare più tardi nella dashboard di Fly.io. Ora elimina i record del dominio su Cloudflare (DNS > Records), così che il nome non possa portare in futuro a un indirizzo che il server non ha più.',
  // Trouble (notAnswering is announced politely while the server restarts: the card keeps its last view)
  'settings.domain.notAnswering': 'Il server non risponde in questo momento; la scheda continua a chiedere.',
  'settings.domain.flyUnavailable': 'Fly.io non ha risposto, quindi lo stato qui sotto potrebbe non essere aggiornato. La scheda continua a chiedere.',
  'settings.domain.flyChanged':
    'Fly.io ha risposto in un modo che questo server non conosce, quindi ora la scheda non può aggiungere né eliminare certificati. Un dominio che funziona continua a funzionare (vedi il manuale operativo).',
};
export default messages;
