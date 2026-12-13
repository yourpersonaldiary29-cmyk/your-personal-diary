/** el - settings messages. Keys are prefixed 'settings.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Language card (src/pages/settings/LanguageSection.tsx, src/context/LanguageContext.tsx)
  'settings.language.title': 'Γλώσσα',
  'settings.language.label': 'Γλώσσα περιβάλλοντος',
  'settings.language.hint':
    'Όλο το ημερολόγιο αλλάζει αμέσως στην επιλεγμένη γλώσσα. Πριν από τη σύνδεση η επιλογή κρατιέται σε αυτή τη συσκευή· μετά τη σύνδεση αποθηκεύεται στον λογαριασμό σου.',
  'settings.language.changed': 'Η γλώσσα άλλαξε: {language}',
  'settings.language.saveFailed': 'Η γλώσσα άλλαξε σε αυτή τη συσκευή, αλλά η αποθήκευσή της στον λογαριασμό απέτυχε.',

  // Page titles (src/pages/SettingsPage.tsx, BackupPage.tsx)
  'settings.title': 'Ρυθμίσεις',
  'settings.backup.pageTitle': 'Αντίγραφο ασφαλείας, επαναφορά και εξαγωγή',
  'settings.actionCancelled': 'Η ενέργεια ακυρώθηκε.',

  // Account card (src/pages/settings/AccountSection.tsx, ProfileEditor.tsx, ChangePasswordDialog.tsx)
  'settings.account.title': 'Λογαριασμός',
  'settings.account.anonymousText':
    'Οι ρυθμίσεις λογαριασμού, ασφάλειας, υπενθυμίσεων και δεδομένων είναι διαθέσιμες μετά τη σύνδεση. Οι προτιμήσεις εμφάνισης κρατιούνται σε αυτή τη συσκευή ακόμη και χωρίς λογαριασμό.',
  'settings.account.setEmail': 'Ορισμός',
  'settings.account.setEmailTitle': 'Ορισμός διεύθυνσης e-mail',
  'settings.account.emailSaved': 'Η διεύθυνση e-mail αποθηκεύτηκε.',
  'settings.account.editDetails': 'Επεξεργασία στοιχείων',
  'settings.account.editDetailsHint': 'Το όνομα χρησιμοποιείται και στον χαιρετισμό στο πάνω μέρος του ημερολογίου.',
  'settings.account.emailPassword': 'Ο κωδικός του λογαριασμού σου',
  'settings.account.emailPasswordHint': 'Χρειάζεται για να αλλάξεις τη διεύθυνση e-mail, γιατί σε αυτήν στέλνονται τα e-mail επαναφοράς κωδικού.',
  'settings.account.profileSaved': 'Τα στοιχεία σου αποθηκεύτηκαν.',
  'settings.account.noChanges': 'Δεν άλλαξε τίποτα.',
  'settings.account.changePassword': 'Αλλαγή κωδικού πρόσβασης',
  'settings.account.logout': 'Αποσύνδεση',
  'settings.account.logoutQuestion':
    'Αποσύνδεση από το ημερολόγιο; Για να επιστρέψεις θα χρειαστεί να πληκτρολογήσεις το όνομα χρήστη και τον κωδικό πρόσβασης.',
  'settings.account.oldPassword': 'Παλιός κωδικός πρόσβασης',
  'settings.account.newPassword': 'Νέος κωδικός πρόσβασης',
  'settings.account.confirmNewPassword': 'Επιβεβαίωση νέου κωδικού πρόσβασης',
  'settings.account.newPasswordHint': 'Τουλάχιστον {min} χαρακτήρες, με γράμματα και ψηφία',
  'settings.account.passwordChanged': 'Ο κωδικός πρόσβασης άλλαξε',
  'settings.account.wrongOldPassword': 'Ο παλιός κωδικός πρόσβασης είναι λανθασμένος. Δοκίμασε ξανά.',
  'settings.account.passwordChangeHint': 'Η αλλαγή του κωδικού κρυπτογραφεί ξανά το ημερολόγιο και αποσυνδέει όλες τις άλλες συσκευές.',
  // Account ID row (hosted server only): the server owner copies it to turn the owner cards on.
  'settings.account.accountId': 'Αναγνωριστικό λογαριασμού',
  'settings.account.copyAccountId': 'Αντιγραφή αναγνωριστικού λογαριασμού',
  'settings.account.accountIdCopied': 'Το αναγνωριστικό λογαριασμού αντιγράφηκε',
  'settings.account.accountIdCopyFailed': 'Η αντιγραφή απέτυχε. Επίλεξε το αναγνωριστικό λογαριασμού και αντίγραψέ το χειροκίνητα.',
  'settings.account.accountIdHint': 'Το χρειάζεται μόνο ο κάτοχος του διακομιστή, για να ενεργοποιήσει τις κάρτες κατόχου.',

  // Connected devices (src/pages/settings/SessionsList.tsx)
  'settings.devices.title': 'Συνδεδεμένες συσκευές',
  'settings.devices.hint':
    'Όλες οι συσκευές που είναι αυτή τη στιγμή συνδεδεμένες σε αυτόν τον λογαριασμό. Η αποσύνδεση μιας συσκευής τερματίζει αμέσως τη συνεδρία της.',
  'settings.devices.current': 'Αυτή η συσκευή',
  'settings.devices.remembered': 'Να με θυμάσαι',
  'settings.devices.unknown': 'Συσκευή χωρίς όνομα',
  'settings.devices.connectedAt': 'Σύνδεση',
  'settings.devices.lastSeen': 'Τελευταία δραστηριότητα',
  'settings.devices.revoke': 'Αποσύνδεση',
  'settings.devices.revokeName': 'Αποσύνδεση: {device}',
  'settings.devices.none': 'Δεν υπάρχουν συνδεδεμένες συσκευές.',
  'settings.devices.revoked': 'Η συσκευή «{device}» αποσυνδέθηκε.',

  // Display card (src/pages/settings/DisplaySection.tsx)
  'settings.display.title': 'Εμφάνιση',
  'settings.display.theme': 'Θέμα',
  'settings.display.themeOption.system': 'Όπως το σύστημα',
  'settings.display.themeOption.light': 'Φωτεινό',
  'settings.display.themeOption.dark': 'Σκοτεινό',
  'settings.display.themeOption.highContrast': 'Υψηλή αντίθεση',
  'settings.display.themeChanged': 'Το θέμα άλλαξε: {label}',
  'settings.display.fontScale': 'Μέγεθος κειμένου',
  'settings.display.fontScaleOption.small': 'Μικρό ({percent}%)',
  'settings.display.fontScaleOption.normal': 'Κανονικό ({percent}%)',
  'settings.display.fontScaleOption.large': 'Μεγάλο ({percent}%)',
  'settings.display.fontScaleOption.veryLarge': 'Πολύ μεγάλο ({percent}%)',
  'settings.display.fontScaleOption.huge': 'Τεράστιο ({percent}%)',
  'settings.display.fontScaleOption.custom': 'Προσαρμοσμένο ({percent}%)',
  'settings.display.fontScaleChanged': 'Το μέγεθος κειμένου άλλαξε: {label}',
  'settings.display.reduceMotion': 'Μείωση κίνησης',
  'settings.display.reduceMotionHint': 'Απενεργοποιεί τις κινούμενες εικόνες και τις μεταβάσεις στο περιβάλλον.',
  'settings.display.reduceMotionOn': 'Η μείωση κίνησης ενεργοποιήθηκε.',
  'settings.display.reduceMotionOff': 'Η μείωση κίνησης απενεργοποιήθηκε.',
  'settings.display.firstDayOfWeek': 'Πρώτη ημέρα της εβδομάδας',
  'settings.display.sunday': 'Κυριακή',
  'settings.display.monday': 'Δευτέρα',
  'settings.display.firstDayChanged': 'Πρώτη ημέρα της εβδομάδας: {label}.',
  'settings.display.anonymousHint':
    'Οι προτιμήσεις κρατιούνται σε αυτό το πρόγραμμα περιήγησης. Μετά τη σύνδεση αποθηκεύονται στον λογαριασμό σου.',

  // Security card (src/pages/settings/SecuritySection.tsx)
  'settings.security.title': 'Ασφάλεια',
  'settings.security.autoLock': 'Αυτόματο κλείδωμα μετά από αδράνεια',
  'settings.security.autoLockHint':
    'Μετά τον χρόνο που επιλέγεις, το ημερολόγιο εμφανίζει οθόνη κλειδώματος και ζητά τον κωδικό πρόσβασης. Η σύνδεσή σου παραμένει ενεργή.',
  'settings.security.autoLockOff': 'Ανενεργό',
  'settings.security.autoLockChanged': 'Αυτόματο κλείδωμα: {label}',
  'settings.security.lockNow': 'Κλείδωμα τώρα',
  'settings.security.lockNowHint': 'Μπορείς επίσης να κλειδώσεις οποιαδήποτε στιγμή με Ctrl+L.',

  // Reminders card (src/pages/settings/RemindersSection.tsx)
  'settings.reminders.title': 'Υπενθυμίσεις',
  'settings.reminders.enabled': 'Εμφάνιση υπενθυμίσεων',
  'settings.reminders.hint':
    'Οι υπενθυμίσεις είναι μόνο τοπικές ειδοποιήσεις – στον υπολογιστή ή στο πρόγραμμα περιήγησης όπου είναι ανοιχτό το ημερολόγιο. Δεν στέλνεται τίποτα προς τα έξω.',
  'settings.reminders.hintPhone':
    'Σε αυτό το τηλέφωνο η υπενθύμιση φτάνει ως ειδοποίηση, ακόμη κι όταν η εφαρμογή είναι κλειστή. Οι υπενθυμίσεις δημιουργούνται στο ίδιο το τηλέφωνο· δεν στέλνεται τίποτα προς τα έξω.',
  'settings.reminders.explanation':
    'Η ώρα της υπενθύμισης μιας συνήθειας ορίζεται στη σελίδα των συνηθειών και η υπενθύμιση ενός συμβάντος στο ίδιο το συμβάν, στο μηνιαίο ημερολόγιο. Όσο αυτή η επιλογή είναι ανενεργή, δεν εμφανίζεται καμία υπενθύμιση.',
  'settings.reminders.on': 'Οι υπενθυμίσεις ενεργοποιήθηκαν.',
  'settings.reminders.off': 'Οι υπενθυμίσεις απενεργοποιήθηκαν.',
  'settings.reminders.habitsLink': 'Μετάβαση στη σελίδα των συνηθειών',

  // Privacy card (src/pages/settings/PrivacySection.tsx)
  // Link to the privacy policy page of the diary server (src/components/legal/PrivacyPolicyLink.tsx)
  'settings.privacy.policyLink': 'Πολιτική απορρήτου',
  'settings.privacy.termsLink': 'Όροι χρήσης',
  'settings.privacy.title': 'Απόρρητο',
  'settings.privacy.offlineLabel': 'Λειτουργία απορρήτου εκτός σύνδεσης',
  'settings.privacy.offlineHint':
    'Όταν είναι ενεργή, η ίδια η εφαρμογή δεν μπορεί να ανοίξει καμία σύνδεση δικτύου εκτός από τον δικό της τοπικό διακομιστή. Απενεργοποίησέ την μόνο αν χρησιμοποιείς απομακρυσμένη πρόσβαση.',
  'settings.privacy.offlineOn': 'Η λειτουργία απορρήτου εκτός σύνδεσης ενεργοποιήθηκε.',
  'settings.privacy.offlineOff': 'Η λειτουργία απορρήτου εκτός σύνδεσης απενεργοποιήθηκε.',
  // Data card (src/pages/settings/DataSection.tsx)
  'settings.data.title': 'Δεδομένα',
  'settings.data.reassurance':
    'Τα δεδομένα του ημερολογίου σου αποθηκεύονται στον προσωπικό σου λογαριασμό και είναι κρυπτογραφημένα από άκρο σε άκρο.',
  'settings.data.seedDemo': 'Φόρτωση δειγματικών δεδομένων',
  'settings.data.seedDemoTitle': 'Φόρτωση δειγματικών δεδομένων',
  'settings.data.seedDemoMessage':
    'Το ημερολόγιο είναι προς το παρόν άδειο. Θα δημιουργηθούν φανταστικές καταχωρίσεις και συνήθειες για περίπου {days} ημέρες, ώστε να πάρεις μια ιδέα για τις παρατηρήσεις, τα στατιστικά και την αναζήτηση. Μπορείς να τις επεξεργαστείς και να τις διαγράψεις όπως κάθε άλλη καταχώριση.',
  'settings.data.seedDemoConfirm': 'Φόρτωση',
  'settings.data.seedDemoDone':
    'Φορτώθηκαν {entries, plural, one {# καταχώριση} other {# καταχωρίσεις}}, {habits, plural, one {# συνήθεια} other {# συνήθειες}} και {logs, plural, one {# καταγραφή συνήθειας} other {# καταγραφές συνηθειών}}.',

  // Delete account card - the last card of the page (src/pages/settings/DeleteAccountSection.tsx)
  'settings.deleteAccount.title': 'Διαγραφή λογαριασμού',
  'settings.deleteAccount.warning':
    'Η διαγραφή του λογαριασμού σου τον σβήνει οριστικά μαζί με το ημερολόγιο, τις συνήθειες, τα συμβάντα του μηνιαίου ημερολογίου και τις ρυθμίσεις του και τον αποσυνδέει από όλες τις συσκευές. Δεν μπορεί να επαναφερθεί. Τα αρχεία αντιγράφων ασφαλείας που έχεις αποθηκεύσει αλλού δεν επηρεάζονται.',
  'settings.deleteAccount.button': 'Διαγραφή λογαριασμού',
  'settings.deleteAccount.dialogTitle': 'Να διαγραφεί ο λογαριασμός «{username}»;',
  'settings.deleteAccount.passwordHint': 'Για επιβεβαίωση, πληκτρολόγησε τον κωδικό πρόσβασης του λογαριασμού.',
  'settings.deleteAccount.understand': 'Καταλαβαίνω ότι αυτό δεν μπορεί να αναιρεθεί',
  'settings.deleteAccount.confirm': 'Οριστική διαγραφή λογαριασμού',
  'settings.deleteAccount.done': 'Όλα τα δεδομένα και ο λογαριασμός διαγράφηκαν.',
  'settings.deleteAccount.wrongPassword': 'Ο κωδικός πρόσβασης είναι λανθασμένος. Δοκίμασε ξανά.',
  'settings.deleteAccount.ownerRemote':
    'Ο λογαριασμός σου είναι ο κάτοχος της απομακρυσμένης πρόσβασης σε αυτόν τον υπολογιστή. Με τη διαγραφή του η απομακρυσμένη πρόσβαση απενεργοποιείται και οι ρυθμίσεις της (διεύθυνση και token DuckDNS, πιστοποιητικό) σβήνονται· κάτοχος γίνεται ο παλαιότερος από τους λογαριασμούς που απομένουν και μπορεί να τη ρυθμίσει ξανά.',
  'settings.deleteAccount.ownerMail':
    'Ο λογαριασμός σου είναι ο κάτοχος του e-mail για επαναφορά κωδικού σε αυτόν τον υπολογιστή. Με τη διαγραφή του η αποστολή e-mail απενεργοποιείται και οι ρυθμίσεις του (λογαριασμός αποστολής και κωδικός εφαρμογής) σβήνονται· κάτοχος γίνεται ο παλαιότερος από τους λογαριασμούς που απομένουν και μπορεί να το ρυθμίσει ξανά.',
  'settings.deleteAccount.ownerBoth':
    'Ο λογαριασμός σου είναι ο κάτοχος της απομακρυσμένης πρόσβασης και του e-mail για επαναφορά κωδικού σε αυτόν τον υπολογιστή. Με τη διαγραφή του απενεργοποιούνται και τα δύο και οι ρυθμίσεις τους (διεύθυνση και token DuckDNS, πιστοποιητικό, λογαριασμός αποστολής και κωδικός εφαρμογής) σβήνονται· κάτοχός τους γίνεται ο παλαιότερος από τους λογαριασμούς που απομένουν και μπορεί να τα ρυθμίσει ξανά.',
  // The owner line on the Your Personal Diary server (hosted mode): its owner is DIARY_OWNER_ID only, and deleting
  // the owner erases the mail settings and the addresses chosen for the website (the address written on it and the
  // address of its "Contact us" form), and promotes nobody (server/src/hosted/owner.ts, server/src/hosted/site-contact.ts,
  // docs/API.md "בעלות"). It names the page exactly as its title: "Owner settings" (shell.route.ownerSettings). A
  // connected domain is not bound to the owner account, so it keeps working (docs/server-tasks/OWNER-PAGE.md, decision
  // I.17); if the Domain card waits for a later version, the sentence "A connected domain keeps working." is left out.
  'settings.deleteAccount.ownerHosted':
    'Ο λογαριασμός σου είναι ο κάτοχος του διακομιστή του ημερολογίου. Με τη διαγραφή του σταματούν τα e-mail επαναφοράς κωδικού για όλους τους λογαριασμούς και τα μηνύματα της φόρμας «Επικοινωνία» του ιστότοπου, και σβήνονται οι ρυθμίσεις του e-mail (λογαριασμός αποστολής και κωδικός εφαρμογής) και οι διευθύνσεις που επέλεξες για τον ιστότοπο, ο οποίος δείχνει τότε ξανά την αρχική του διεύθυνση. Ένας συνδεδεμένος τομέας συνεχίζει να λειτουργεί. Κανένας άλλος λογαριασμός δεν γίνεται κάτοχος, οπότε κανείς δεν θα μπορεί να ανοίξει τη σελίδα «Ρυθμίσεις κατόχου» ή να ετοιμάσει αρχειοθέτηση διακομιστή. Αν εγγραφείς ξανά, ο νέος λογαριασμός θα έχει νέο αναγνωριστικό λογαριασμού, που πρέπει να οριστεί ξανά ως DIARY_OWNER_ID στον διακομιστή.',

  // Diagnostics card (src/pages/settings/DiagnosticsSection.tsx, desktop only)
  'settings.diagnostics.title': 'Διαγνωστικά',
  'settings.diagnostics.hint':
    'Τεχνικές πληροφορίες για τον τοπικό διακομιστή που τρέχει στο παρασκήνιο. Χρήσιμες αν κάτι δεν λειτουργεί.',
  'settings.diagnostics.uiVersion': 'Έκδοση περιβάλλοντος',
  'settings.diagnostics.serverVersion': 'Έκδοση διακομιστή',
  'settings.diagnostics.port': 'Θύρα',
  'settings.diagnostics.lanStatus': 'Πρόσβαση δικτύου',
  'settings.diagnostics.lanOn': 'Ενεργή',
  'settings.diagnostics.lanOff': 'Ανενεργή',
  'settings.diagnostics.startedAt': 'Εκκίνηση',
  'settings.diagnostics.showServerLog': 'Εμφάνιση αρχείου καταγραφής διακομιστή',
  'settings.diagnostics.hideServerLog': 'Απόκρυψη αρχείου καταγραφής διακομιστή',
  'settings.diagnostics.serverLog': 'Αρχείο καταγραφής διακομιστή',
  'settings.diagnostics.serverLogEmpty': 'Το αρχείο καταγραφής του διακομιστή είναι κενό.',
  'settings.diagnostics.serverLogLoaded':
    'Φορτώθηκε το αρχείο καταγραφής του διακομιστή: {count, plural, one {# γραμμή} other {# γραμμές}}.',
  'settings.diagnostics.serverLogFailed': 'Δεν ήταν δυνατή η ανάγνωση του αρχείου καταγραφής του διακομιστή.',
  'settings.diagnostics.restartServer': 'Επανεκκίνηση διακομιστή',
  'settings.diagnostics.restartTitle': 'Επανεκκίνηση του διακομιστή',
  'settings.diagnostics.restartMessage':
    'Ο τοπικός διακομιστής θα κλείσει και θα ξεκινήσει ξανά, και το περιβάλλον θα φορτωθεί ξανά για να συνδεθεί εκ νέου μαζί του. Αν δεν είχε επιλεγεί το «Να με θυμάσαι», ίσως χρειαστεί να συνδεθείς ξανά.',
  'settings.diagnostics.restartConfirm': 'Επανεκκίνηση',
  'settings.diagnostics.restarting': 'Ο διακομιστής κάνει επανεκκίνηση. Το περιβάλλον θα φορτωθεί ξανά σε λίγο.',
  'settings.diagnostics.restartFailed': 'Η επανεκκίνηση του διακομιστή απέτυχε.',

  // Data card: phone (LAN) access, desktop only (src/pages/settings/LanAccessSection.tsx)
  'settings.lan.title': 'Πρόσβαση από το κινητό στο οικιακό δίκτυο',
  'settings.lan.label': 'Πρόσβαση από το κινητό στο οικιακό δίκτυο',
  'settings.lan.hint':
    'Ο τοπικός διακομιστής θα ακούει και στο οικιακό δίκτυο Wi-Fi, ώστε το ίδιο ημερολόγιο να ανοίγει και από το κινητό. Τα δεδομένα δεν φεύγουν ποτέ από το σπίτι.',
  'settings.lan.onlyFromComputer':
    'Η πρόσβαση από το κινητό ενεργοποιείται ή απενεργοποιείται μόνο από τον υπολογιστή όπου είναι εγκατεστημένο το ημερολόγιο.',
  'settings.lan.enabled': 'Η πρόσβαση από το κινητό ενεργοποιήθηκε.',
  'settings.lan.disabled': 'Η πρόσβαση από το κινητό απενεργοποιήθηκε.',
  'settings.lan.ownerOnly': 'Μόνο ο λογαριασμός που κατέχει αυτόν τον υπολογιστή (ο πρώτος που δημιουργήθηκε σε αυτόν) μπορεί να ενεργοποιήσει ή να απενεργοποιήσει την πρόσβαση από το κινητό.',
  'settings.lan.statusOn': 'Η πρόσβαση από το κινητό είναι ενεργή.',
  'settings.lan.statusOff': 'Η πρόσβαση από το κινητό είναι ανενεργή.',
  'settings.lan.confirmTitle': 'Ενεργοποίηση πρόσβασης από το κινητό',
  'settings.lan.confirmMessage': 'Τα κινητά και οι υπολογιστές στο οικιακό δίκτυο θα μπορούν να ανοίξουν τη σελίδα σύνδεσης του ημερολογίου. Για επιβεβαίωση, γράψε τον κωδικό του λογαριασμού σου.',
  'settings.lan.urlsTitle': 'Διευθύνσεις για άνοιγμα στο κινητό',
  'settings.lan.noUrls':
    'Δεν βρέθηκε διεύθυνση δικτύου. Βεβαιώσου ότι ο υπολογιστής είναι συνδεδεμένος σε Wi-Fi και δοκίμασε ξανά.',
  'settings.lan.copy': 'Αντιγραφή',
  'settings.lan.copyName': 'Αντιγραφή {url}',
  'settings.lan.copied': 'Η διεύθυνση {url} αντιγράφηκε.',
  'settings.lan.copyFailed': 'Η αντιγραφή απέτυχε. Μπορείς να επιλέξεις τη διεύθυνση και να την αντιγράψεις χειροκίνητα.',
  'settings.lan.instructionsTitle': 'Πώς να συνδεθείς από το κινητό',
  'settings.lan.instructions.sameNetwork': 'Βεβαιώσου ότι το κινητό είναι συνδεδεμένο στο ίδιο δίκτυο Wi-Fi με τον υπολογιστή.',
  'settings.lan.instructions.openUrl':
    'Άνοιξε μία από τις παραπάνω διευθύνσεις στο πρόγραμμα περιήγησης του κινητού και συνδέσου με το ίδιο όνομα χρήστη και κωδικό πρόσβασης.',
  'settings.lan.instructions.firewall':
    'Την πρώτη φορά, το Τείχος προστασίας των Windows μπορεί να ζητήσει άδεια – επίτρεψε την πρόσβαση μόνο σε ιδιωτικά δίκτυα.',
  'settings.lan.instructions.sameServer':
    'Το κινητό βλέπει ακριβώς ό,τι γίνεται στον υπολογιστή, επειδή και τα δύο λειτουργούν με τον ίδιο τοπικό διακομιστή.',

  // Backup page: backup card (src/pages/settings/BackupCreateSection.tsx)
  'settings.backup.title': 'Αντίγραφο ασφαλείας',
  'settings.backup.explanation':
    'Το αρχείο αντιγράφου ασφαλείας είναι ένα κρυπτογραφημένο αντίγραφο ολόκληρου του ημερολογίου (καταχωρίσεις, συνήθειες, συμβάντα του μηνιαίου ημερολογίου και ρυθμίσεις) σε μορφή .mpd. Φύλαξέ το σε ασφαλές μέρος – για παράδειγμα σε εξωτερικό δίσκο. Χωρίς τον κωδικό πρόσβασης δεν μπορεί να ανοίξει.',
  'settings.backup.ownPassword': 'Διαφορετικός κωδικός για το αντίγραφο ασφαλείας',
  'settings.backup.ownPasswordHint':
    'Από προεπιλογή το αντίγραφο ασφαλείας κρυπτογραφείται με τον κωδικό του λογαριασμού. Μπορείς να επιλέξεις διαφορετικό κωδικό μόνο για αυτό το αρχείο.',
  'settings.backup.password': 'Κωδικός αντιγράφου ασφαλείας',
  'settings.backup.passwordConfirm': 'Επιβεβαίωση κωδικού αντιγράφου ασφαλείας',
  'settings.backup.create': 'Δημιουργία αρχείου αντιγράφου ασφαλείας',
  'settings.backup.fileFilter': 'Κρυπτογραφημένο αρχείο αντιγράφου ασφαλείας',
  'settings.backup.created': 'Το αντίγραφο ασφαλείας δημιουργήθηκε: {fileName} ({size}).',

  // Backup page: restore card (src/pages/settings/RestoreSection.tsx)
  'settings.restore.title': 'Επαναφορά από αντίγραφο ασφαλείας',
  'settings.restore.explanation':
    'Η επαναφορά αντικαθιστά το τρέχον ημερολόγιο με το περιεχόμενο του αρχείου αντιγράφου ασφαλείας. Ο κωδικός του λογαριασμού δεν αλλάζει.',
  'settings.restore.pickFile': 'Επιλογή αρχείου αντιγράφου ασφαλείας',
  'settings.restore.fileField': 'Αρχείο αντιγράφου ασφαλείας',
  'settings.restore.fileHint': 'Ένα αρχείο .mpd που δημιουργήθηκε σε αυτή τη σελίδα.',
  'settings.restore.chosenFile': 'Αρχείο',
  'settings.restore.fileSize': 'Μέγεθος',
  'settings.restore.fileStatus': 'Κατάσταση',
  'settings.restore.inspecting': 'Έλεγχος του αρχείου…',
  'settings.restore.action': 'Επαναφορά από το αντίγραφο ασφαλείας',
  'settings.restore.confirmTitle': 'Επαναφορά από το αντίγραφο ασφαλείας;',
  'settings.restore.warning':
    'Το τρέχον ημερολόγιο – όλες οι καταχωρίσεις, οι συνήθειες, τα συμβάντα του μηνιαίου ημερολογίου και οι ρυθμίσεις – θα αντικατασταθεί με το περιεχόμενο του αρχείου αντιγράφου ασφαλείας. Αυτό δεν μπορεί να αναιρεθεί. Συνιστάται να δημιουργήσεις πρώτα αντίγραφο ασφαλείας του τρέχοντος ημερολογίου.',
  'settings.restore.confirm': 'Επαναφορά',
  'settings.restore.done':
    'Η επαναφορά ολοκληρώθηκε: {entries, plural, one {# καταχώριση} other {# καταχωρίσεις}} και {habits, plural, one {# συνήθεια} other {# συνήθειες}}.',
  'settings.restore.needFile': 'Επίλεξε ένα αρχείο αντιγράφου ασφαλείας',
  'settings.restore.invalidFile': 'Το επιλεγμένο αρχείο δεν είναι έγκυρο αρχείο αντιγράφου ασφαλείας',

  // Backup page: export card (src/pages/settings/ExportSection.tsx)
  'settings.export.title': 'Εξαγωγή',
  'settings.export.explanation':
    'Η εξαγωγή δημιουργεί ένα αναγνώσιμο (μη κρυπτογραφημένο) αρχείο με τις καταχωρίσεις, για παράδειγμα για ανάγνωση, εκτύπωση ή χρήση σε άλλο πρόγραμμα. Φύλαξέ το με ανάλογη προσοχή. Στις μορφές TXT, JSON και PDF το αρχείο περιέχει και τα συμβάντα του μηνιαίου ημερολογίου.',
  'settings.export.format': 'Μορφή',
  'settings.export.formatOption.txt': 'TXT – κείμενο',
  'settings.export.formatOption.csv': 'CSV – πίνακας',
  'settings.export.formatOption.json': 'JSON – πλήρη δεδομένα',
  'settings.export.formatOption.pdf': 'PDF – έγγραφο',
  'settings.export.formatHint.txt': 'Απλό αρχείο κειμένου που ανοίγει σε κάθε υπολογιστή και κινητό',
  'settings.export.formatHint.csv': 'Για άνοιγμα στο Excel ή σε άλλο υπολογιστικό φύλλο',
  'settings.export.formatHint.json': 'Όλα τα πεδία, κατάλληλο για μεταφορά σε άλλο πρόγραμμα',
  'settings.export.formatHint.pdf': 'Μορφοποιημένο έγγραφο για ανάγνωση και εκτύπωση',
  'settings.export.filter.txt': 'Αρχείο κειμένου',
  'settings.export.filter.csv': 'Αρχείο CSV',
  'settings.export.filter.json': 'Αρχείο JSON',
  'settings.export.filter.pdf': 'Έγγραφο PDF',
  'settings.export.from': 'Από ημερομηνία',
  'settings.export.to': 'Έως ημερομηνία',
  'settings.export.rangeHint': 'Άφησέ τα κενά για να εξαγάγεις ολόκληρο το ημερολόγιο.',
  'settings.export.rangeError': 'Η ημερομηνία λήξης πρέπει να είναι ίδια με την ημερομηνία έναρξης ή μεταγενέστερη',
  'settings.export.includeHabits': 'Συμπερίληψη συνηθειών και καταγραφών',
  'settings.export.includeHabitsCsv': 'Ένα αρχείο CSV περιέχει μόνο τις καταχωρίσεις. Οι συνήθειες περιλαμβάνονται στις μορφές TXT, JSON και PDF.',
  'settings.export.action': 'Εξαγωγή',
  'settings.export.done': 'Η εξαγωγή ολοκληρώθηκε: {count, plural, one {# καταχώριση} other {# καταχωρίσεις}}.',
  'settings.export.doneWithFile': 'Η εξαγωγή ολοκληρώθηκε: {count, plural, one {# καταχώριση} other {# καταχωρίσεις}}. {fileName}',
  'settings.export.downloaded': 'Η εξαγωγή ολοκληρώθηκε. Έγινε λήψη του αρχείου {fileName}.',

  // Remote access card (src/pages/settings/RemoteAccessSection.tsx; the Privacy card's confirmation in PrivacySection.tsx)
  'settings.remote.title': 'Απομακρυσμένη πρόσβαση',
  'settings.remote.intro':
    'Άνοιξε το ημερολόγιό σου από οπουδήποτε – από το κινητό ή από άλλον υπολογιστή – στη δική σου διεύθυνση DuckDNS. Το ημερολόγιο μένει σε αυτόν τον υπολογιστή και τίποτα δεν ανεβαίνει σε cloud: αυτός ο υπολογιστής απαντά μέσω κρυπτογραφημένης σύνδεσης HTTPS.',
  'settings.remote.switchLabel': 'Να επιτρέπεται η πρόσβαση από το διαδίκτυο',
  'settings.remote.switchHint':
    'Ανενεργό από προεπιλογή. Όσο είναι ενεργό, αυτός ο υπολογιστής επικοινωνεί με το DuckDNS (για να δείχνει η διεύθυνσή σου εδώ) και με το Let’s Encrypt (για το πιστοποιητικό ασφαλείας), γι’ αυτό η λειτουργία απορρήτου εκτός σύνδεσης απενεργοποιείται.',
  'settings.remote.enabled':
    'Η απομακρυσμένη πρόσβαση ενεργοποιήθηκε. Η ρύθμιση μπορεί να διαρκέσει περίπου δύο λεπτά· η κατάσταση παρακάτω ενημερώνεται αυτόματα.',
  'settings.remote.disabled': 'Η απομακρυσμένη πρόσβαση απενεργοποιήθηκε. Το ημερολόγιο δεν ανοίγει πλέον από το διαδίκτυο.',
  'settings.remote.offlineTurnedOff':
    'Η λειτουργία απορρήτου εκτός σύνδεσης απενεργοποιήθηκε, επειδή η απομακρυσμένη πρόσβαση συνδέεται με το DuckDNS και το Let’s Encrypt.',
  'settings.remote.detailsTitle': 'Στοιχεία σύνδεσης',
  'settings.remote.hostname': 'Διεύθυνση DuckDNS',
  'settings.remote.hostnameHint': 'Το όνομα που δημιούργησες στο duckdns.org, για παράδειγμα yourpersonaldiary.duckdns.org.',
  'settings.remote.hostnameInvalid':
    'Πληκτρολόγησε ένα όνομα DuckDNS όπως yourpersonaldiary.duckdns.org (λατινικά γράμματα, ψηφία και παύλες).',
  'settings.remote.token': 'Token DuckDNS',
  'settings.remote.tokenHint':
    'Εμφανίζεται στο πάνω μέρος της σελίδας σου στο duckdns.org μετά τη σύνδεση. Αποθηκεύεται κρυπτογραφημένο σε αυτόν τον υπολογιστή και δεν εμφανίζεται ποτέ ξανά.',
  'settings.remote.tokenSaved':
    'Υπάρχει αποθηκευμένο token. Άφησε το πεδίο κενό για να το κρατήσεις ή πληκτρολόγησε νέο token για να το αντικαταστήσεις.',
  'settings.remote.tokenMissing': 'Πληκτρολόγησε το token σου από το DuckDNS.',
  'settings.remote.tokenInvalid':
    'Ένα token DuckDNS μοιάζει με xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx (ψηφία και τα γράμματα a έως f).',
  'settings.remote.showToken': 'Εμφάνιση token',
  'settings.remote.publicPort': 'Θύρα στον δρομολογητή',
  'settings.remote.publicPortHint':
    'Η θύρα από την οποία το διαδίκτυο φτάνει σε αυτόν τον υπολογιστή. Η 443 είναι η τυπική θύρα HTTPS· άλλαξέ τη μόνο αν ο πάροχος διαδικτύου σου την μπλοκάρει.',
  'settings.remote.portInvalid': 'Πληκτρολόγησε έναν ακέραιο αριθμό από 1 έως 65535.',
  'settings.remote.upnp': 'Αυτόματο άνοιγμα της θύρας του δρομολογητή (UPnP)',
  'settings.remote.upnpHint':
    'Λειτουργεί με τους περισσότερους οικιακούς δρομολογητές. Αν δεν λειτουργήσει, οι οδηγίες παρακάτω εξηγούν πώς να ανοίξεις τη θύρα χειροκίνητα.',
  'settings.remote.save': 'Αποθήκευση στοιχείων',
  'settings.remote.saved': 'Τα στοιχεία απομακρυσμένης πρόσβασης αποθηκεύτηκαν.',
  'settings.remote.test': 'Έλεγχος σύνδεσης',
  'settings.remote.testTitle': 'Αποτελέσματα ελέγχου σύνδεσης',
  'settings.remote.testDone': 'Ο έλεγχος σύνδεσης ολοκληρώθηκε: επιτυχείς έλεγχοι {passed} από {total}.',
  'settings.remote.statusTitle': 'Κατάσταση',
  'settings.remote.busy':
    'Γίνεται ρύθμιση της απομακρυσμένης πρόσβασης. Μπορεί να διαρκέσει περίπου δύο λεπτά· η λίστα ενημερώνεται αυτόματα.',
  'settings.remote.ready': 'Η απομακρυσμένη πρόσβαση είναι έτοιμη. Η διεύθυνση του ημερολογίου σου: {url}',
  'settings.remote.failed': 'Δεν ήταν δυνατή η ρύθμιση της απομακρυσμένης πρόσβασης: {message}',
  'settings.remote.lastError': 'Τελευταίο πρόβλημα: {message}',
  'settings.remote.nextRetry': 'Επόμενη αυτόματη προσπάθεια: {time}.',
  'settings.remote.stepAt': 'Ενημερώθηκε: {time}',
  'settings.remote.state.idle': 'Δεν ξεκίνησε',
  'settings.remote.state.running': 'Σε εξέλιξη',
  'settings.remote.state.ok': 'Ολοκληρώθηκε',
  'settings.remote.state.error': 'Απέτυχε',
  'settings.remote.state.warning': 'Προειδοποίηση',
  'settings.remote.state.skipped': 'Παραλείφθηκε',
  'settings.remote.step.duckdns': 'Διεύθυνση DuckDNS',
  'settings.remote.step.certificate': 'Πιστοποιητικό ασφαλείας (Let’s Encrypt)',
  'settings.remote.step.listener': 'Ασφαλής σύνδεση (HTTPS)',
  'settings.remote.step.upnp': 'Θύρα δρομολογητή',
  'settings.remote.check.duckdns': 'Ενημέρωση DuckDNS',
  'settings.remote.check.upnp': 'Δρομολογητής (UPnP)',
  'settings.remote.check.dns': 'Αναζήτηση διεύθυνσης (DNS)',
  'settings.remote.check.https': 'Σύνδεση HTTPS',
  'settings.remote.publicIp': 'Δημόσια διεύθυνση IP',
  'settings.remote.unknown': 'Άγνωστη',
  'settings.remote.certificate': 'Πιστοποιητικό',
  'settings.remote.certificateValid':
    'Ισχύει έως {date} ({days, plural, one {απομένει # ημέρα} other {απομένουν # ημέρες}}), εκδότης: {issuer}. Ανανεώνεται αυτόματα.',
  'settings.remote.certificateStaging':
    'Αυτό είναι δοκιμαστικό πιστοποιητικό (Let’s Encrypt staging)· τα προγράμματα περιήγησης θα εμφανίζουν προειδοποίηση.',
  'settings.remote.noCertificate': 'Δεν υπάρχει ακόμη πιστοποιητικό.',
  'settings.remote.renew': 'Ανανέωση πιστοποιητικού',
  'settings.remote.renewStarted': 'Η ανανέωση του πιστοποιητικού ξεκίνησε. Μπορεί να διαρκέσει περίπου δύο λεπτά.',
  'settings.remote.urlTitle': 'Η διεύθυνση του ημερολογίου σου',
  'settings.remote.urlHint':
    'Άνοιξε αυτή τη διεύθυνση στο κινητό ή σε οποιονδήποτε υπολογιστή και συνδέσου με το όνομα χρήστη και τον κωδικό σου.',
  'settings.remote.noUrl': 'Η διεύθυνση θα εμφανιστεί εδώ μόλις η ασφαλής σύνδεση είναι έτοιμη.',
  'settings.remote.qrLabel': 'Κωδικός QR της διεύθυνσης {url}',
  'settings.remote.qrHint': 'Σάρωσε τον κωδικό με την κάμερα του κινητού για να ανοίξεις τη διεύθυνση.',
  'settings.remote.instructionsTitle': 'Πώς λειτουργεί και τι χρειάζεσαι',
  'settings.remote.instructions.account':
    'Δημιούργησε δωρεάν λογαριασμό στο duckdns.org, πρόσθεσε ένα όνομα (για παράδειγμα yourpersonaldiary) και αντίγραψε το token που εμφανίζεται στη σελίδα.',
  'settings.remote.instructions.enter':
    'Πληκτρολόγησε παραπάνω το όνομα και το token, τσέκαρε το «Να επιτρέπεται η πρόσβαση από το διαδίκτυο», γράψε τον κωδικό του λογαριασμού σου και επίλεξε «Αποθήκευση στοιχείων».',
  'settings.remote.instructions.firstCertificate':
    'Το πρώτο πιστοποιητικό μπορεί να χρειαστεί περίπου δύο λεπτά. Η λίστα κατάστασης ενημερώνεται αυτόματα.',
  'settings.remote.instructions.keepOn':
    'Κράτα αυτόν τον υπολογιστή ανοιχτό και την εφαρμογή του ημερολογίου σε λειτουργία: το ημερολόγιο είναι προσβάσιμο μόνο όσο λειτουργούν και τα δύο.',
  'settings.remote.instructions.manualForward':
    'Αν η θύρα του δρομολογητή δεν μπορεί να ανοίξει αυτόματα, άνοιξε τις ρυθμίσεις του δρομολογητή και προώθησε την εξωτερική θύρα {publicPort} (TCP) στη διεύθυνση αυτού του υπολογιστή {ip}, θύρα {port}.',
  'settings.remote.instructions.manualForwardNoIp':
    'Αν η θύρα του δρομολογητή δεν μπορεί να ανοίξει αυτόματα, άνοιξε τις ρυθμίσεις του δρομολογητή και προώθησε την εξωτερική θύρα {publicPort} (TCP) σε αυτόν τον υπολογιστή (στη διεύθυνσή του στο οικιακό δίκτυο), θύρα {port}.',
  'settings.remote.instructions.signIn':
    'Στο κινητό, άνοιξε τη διεύθυνση και συνδέσου με το όνομα χρήστη και τον κωδικό σου – όλα όσα έγραψες είναι εκεί.',
  'settings.remote.instructions.firewall':
    'Αν το Τείχος προστασίας των Windows ρωτήσει αν θα επιτραπεί το diary-server.exe (μέρος του Your Personal Diary), επίτρεψέ το (ίσως χρειαστεί έγκριση διαχειριστή). Διαφορετικά, οι συνδέσεις από το διαδίκτυο μπλοκάρονται.',
  'settings.remote.instructions.atHome':
    'Στο σπίτι, στο ίδιο δίκτυο, η διαδικτυακή διεύθυνση μπορεί να μην ανοίγει (πολλοί δρομολογητές δεν το υποστηρίζουν). Εκεί χρησιμοποίησε την «Πρόσβαση από το κινητό στο οικιακό δίκτυο».',
  'settings.remote.privacyNote':
    'Απόρρητο: οι καταχωρίσεις σου μένουν σε αυτόν τον υπολογιστή και ταξιδεύουν, κρυπτογραφημένες, μόνο προς τις συσκευές από τις οποίες συνδέεσαι. Το DuckDNS μαθαίνει τη δημόσια διεύθυνση IP αυτού του υπολογιστή και το Let’s Encrypt μαθαίνει το όνομα της διεύθυνσής σου. Όποιος γνωρίζει τη διεύθυνση μπορεί να φτάσει στη σελίδα σύνδεσης, γι’ αυτό χρησιμοποίησε ισχυρό κωδικό· επανειλημμένοι λανθασμένοι κωδικοί κλειδώνουν τις συνδέσεις από άλλες συσκευές για 15 λεπτά (αυτός ο υπολογιστής μπορεί πάντα να συνδεθεί). Νέοι λογαριασμοί δεν μπορούν να δημιουργηθούν μέσω διαδικτύου.',
  'settings.remote.offlineConflictTitle': 'Ενεργοποίηση της λειτουργίας απορρήτου εκτός σύνδεσης;',
  'settings.remote.offlineConflictMessage':
    'Η λειτουργία απορρήτου εκτός σύνδεσης δεν επιτρέπει τις συνδέσεις που χρειάζεται η απομακρυσμένη πρόσβαση (DuckDNS και Let’s Encrypt). Η ενεργοποίησή της απενεργοποιεί και την απομακρυσμένη πρόσβαση, και το ημερολόγιο δεν θα ανοίγει πλέον από το διαδίκτυο.',
  'settings.remote.offlineConflictConfirm': 'Απενεργοποίηση απομακρυσμένης πρόσβασης',
  'settings.remote.disabledByOffline': 'Η απομακρυσμένη πρόσβαση απενεργοποιήθηκε.',
  'settings.remote.offlineConflictPassword':
    'Πληκτρολόγησε τον κωδικό του λογαριασμού σου για να απενεργοποιήσεις την απομακρυσμένη πρόσβαση.',
  // Ownership and the locked card (only the account that set remote access up can view or change it).
  'settings.remote.ownerNote':
    'Μόνο ο λογαριασμός σου μπορεί να δει ή να αλλάξει αυτές τις ρυθμίσεις. Οι άλλοι λογαριασμοί σε αυτόν τον υπολογιστή δεν βλέπουν αυτή την κάρτα.',
  'settings.remote.setupOwnerNote':
    'Ο λογαριασμός που θα αποθηκεύσει αυτές τις ρυθμίσεις γίνεται ο μόνος λογαριασμός σε αυτόν τον υπολογιστή που μπορεί να τις δει ή να τις αλλάξει.',
  'settings.remote.currentTitle': 'Τρέχουσες ρυθμίσεις',
  'settings.remote.summary.state': 'Απομακρυσμένη πρόσβαση',
  'settings.remote.summary.on': 'Ενεργή',
  'settings.remote.summary.off': 'Ανενεργή',
  'settings.remote.summary.tokenSaved': 'Αποθηκευμένο (κρυπτογραφημένο, δεν εμφανίζεται ποτέ)',
  'settings.remote.summary.upnp': 'Άνοιγμα θύρας δρομολογητή',
  'settings.remote.summary.upnpAuto': 'Αυτόματα (UPnP)',
  'settings.remote.summary.upnpManual': 'Χειροκίνητα, στις ρυθμίσεις του δρομολογητή',
  'settings.remote.lockedHint':
    'Οι ρυθμίσεις είναι κλειδωμένες. Για να τις αλλάξεις, επίλεξε «Αλλαγή ρυθμίσεων» και πληκτρολόγησε τον κωδικό του λογαριασμού σου.',
  'settings.remote.change': 'Αλλαγή ρυθμίσεων',
  'settings.remote.unlockTitle': 'Αλλαγή ρυθμίσεων απομακρυσμένης πρόσβασης',
  'settings.remote.unlockMessage':
    'Για την προστασία του ημερολογίου σου, πληκτρολόγησε τον κωδικό του λογαριασμού σου πριν αλλάξεις από πού και πώς είναι προσβάσιμο μέσω διαδικτύου.',
  'settings.remote.unlocked': 'Οι ρυθμίσεις είναι ανοιχτές για επεξεργασία. Άλλαξε τα στοιχεία και μετά επίλεξε «Αποθήκευση στοιχείων».',
  'settings.remote.editCancelled': 'Δεν έγιναν αλλαγές. Οι ρυθμίσεις κλειδώθηκαν ξανά.',
  'settings.remote.savedLocked': 'Οι ρυθμίσεις απομακρυσμένης πρόσβασης αποθηκεύτηκαν και κλειδώθηκαν ξανά.',
  'settings.remote.password': 'Ο κωδικός του λογαριασμού σου',
  'settings.remote.passwordHint':
    'Απαιτείται για την αποθήκευση. Από εκεί και πέρα μόνο αυτός ο λογαριασμός μπορεί να δει ή να αλλάξει την απομακρυσμένη πρόσβαση.',
  'settings.remote.passwordMissing': 'Πληκτρολόγησε τον κωδικό του λογαριασμού σου.',
  'settings.remote.wrongPassword': 'Ο κωδικός πρόσβασης είναι λανθασμένος.',
  // E-mail for password reset (src/pages/settings/MailSection.tsx; owner-only, locked after setup, like remote access).
  'settings.mail.title': 'E-mail για επαναφορά κωδικού',
  'settings.mail.intro':
    'Όταν κάποιος ξεχνά τον κωδικό του, το ημερολόγιο του στέλνει με e-mail έναν σύνδεσμο και έναν κωδικό για να επιλέξει νέο. Γι’ αυτό το ημερολόγιο χρειάζεται έναν λογαριασμό e-mail από τον οποίο θα στέλνει – για παράδειγμα τη διεύθυνση Gmail που δημιούργησες για το ημερολόγιο.',
  'settings.mail.ownerNote':
    'Μόνο ο λογαριασμός σου μπορεί να δει ή να αλλάξει αυτές τις ρυθμίσεις. Οι άλλοι λογαριασμοί σε αυτόν τον υπολογιστή δεν βλέπουν αυτή την κάρτα.',
  // The Mail card on a hosted server (MailSettingsView.hostedRule; docs/server-tasks/OWNER-PAGE.md B.13): one of these
  // two paragraphs, right after the owner note. Translator note: {address} is the website's original address (an
  // e-mail address, shown left to right): keep it at the end, after the colon.
  'settings.mail.hostedRule':
    'Κάθε αλλαγή εδώ αναφέρεται με e-mail στη διεύθυνση του λογαριασμού σου και στην αρχική διεύθυνση του ιστότοπου. Σε αυτόν τον διακομιστή, τα e-mail στέλνονται μόνο μέσω Gmail και μόνο από την αρχική διεύθυνση του ιστότοπου: {address}',
  // The same, when the release has no original address (only the Gmail rule applies)
  'settings.mail.hostedRuleGmail':
    'Σε αυτόν τον διακομιστή, τα e-mail στέλνονται μόνο μέσω Gmail. Κάθε αλλαγή εδώ αναφέρεται με e-mail στη διεύθυνση του λογαριασμού σου.',
  'settings.mail.setupOwnerNote':
    'Ο λογαριασμός που θα αποθηκεύσει αυτές τις ρυθμίσεις γίνεται ο μόνος λογαριασμός σε αυτόν τον υπολογιστή που μπορεί να τις δει ή να τις αλλάξει.',
  'settings.mail.switchLabel': 'Αποστολή e-mail επαναφοράς κωδικού',
  'settings.mail.switchHint':
    'Όσο αυτό είναι ενεργό, το ημερολόγιο συνδέεται στον διακομιστή αλληλογραφίας μόνο για να στείλει e-mail επαναφοράς κωδικού και δοκιμαστικά e-mail.',
  'settings.mail.detailsTitle': 'Λογαριασμός αποστολής',
  'settings.mail.address': 'Διεύθυνση Gmail',
  'settings.mail.addressHint': 'Τα e-mail στέλνονται από αυτή τη διεύθυνση, με όνομα αποστολέα «Your Personal Diary».',
  'settings.mail.addressInvalid': 'Πληκτρολόγησε μια έγκυρη διεύθυνση e-mail.',
  'settings.mail.appPassword': 'Κωδικός εφαρμογής',
  'settings.mail.appPasswordHint':
    'Ο κωδικός εφαρμογής 16 γραμμάτων που δημιούργησε η Google για το ημερολόγιο – όχι ο συνηθισμένος κωδικός σου στο Gmail. Τα κενά δεν έχουν σημασία.',
  'settings.mail.appPasswordSaved':
    'Υπάρχει αποθηκευμένος κωδικός εφαρμογής (κρυπτογραφημένος, δεν εμφανίζεται ποτέ). Άφησε το πεδίο κενό για να τον κρατήσεις.',
  'settings.mail.appPasswordMissing': 'Πληκτρολόγησε τον κωδικό εφαρμογής.',
  'settings.mail.appPasswordGmail':
    'Ένας κωδικός εφαρμογής Gmail έχει 16 γράμματα. Ο συνηθισμένος κωδικός σου στο Gmail δεν λειτουργεί εδώ.',
  'settings.mail.advanced': 'Για προχωρημένους: διακομιστής αλληλογραφίας',
  'settings.mail.host': 'Διακομιστής εξερχόμενης αλληλογραφίας (SMTP)',
  'settings.mail.hostHint': 'Για Gmail: smtp.gmail.com',
  'settings.mail.hostInvalid': 'Πληκτρολόγησε το όνομα του διακομιστή αλληλογραφίας, για παράδειγμα smtp.gmail.com.',
  'settings.mail.port': 'Θύρα',
  'settings.mail.portHint': '465 με SSL/TLS, 587 με STARTTLS',
  'settings.mail.portInvalid': 'Πληκτρολόγησε αριθμό θύρας από 1 έως 65535.',
  'settings.mail.security': 'Κρυπτογράφηση',
  'settings.mail.security.tls': 'SSL/TLS (συνήθως θύρα 465)',
  'settings.mail.security.starttls': 'STARTTLS (συνήθως θύρα 587)',
  'settings.mail.password': 'Ο κωδικός του λογαριασμού σου',
  'settings.mail.passwordHint':
    'Ο κωδικός του λογαριασμού σου στο ημερολόγιο. Απαιτείται για την αποθήκευση· από εκεί και πέρα μόνο αυτός ο λογαριασμός μπορεί να δει ή να αλλάξει αυτές τις ρυθμίσεις.',
  'settings.mail.passwordMissing': 'Πληκτρολόγησε τον κωδικό του λογαριασμού σου.',
  'settings.mail.wrongPassword': 'Ο κωδικός πρόσβασης είναι λανθασμένος.',
  'settings.mail.saved': 'Οι ρυθμίσεις e-mail αποθηκεύτηκαν.',
  'settings.mail.savedLocked': 'Οι ρυθμίσεις e-mail αποθηκεύτηκαν και κλειδώθηκαν.',
  'settings.mail.enabled':
    'Η αποστολή e-mail επαναφοράς κωδικού είναι ενεργή. Επίλεξε «Αποστολή δοκιμαστικού e-mail» για να την ελέγξεις.',
  'settings.mail.disabled': 'Η αποστολή e-mail επαναφοράς κωδικού είναι ανενεργή.',
  'settings.mail.notReady':
    'Δεν μπορούν ακόμη να σταλούν e-mail: τα στοιχεία είναι ελλιπή. Επίλεξε «Αλλαγή ρυθμίσεων» για να τα συμπληρώσεις.',
  'settings.mail.currentTitle': 'Τρέχουσες ρυθμίσεις',
  'settings.mail.summary.state': 'Αποστολή e-mail επαναφοράς',
  'settings.mail.summary.on': 'Ενεργή',
  'settings.mail.summary.off': 'Ανενεργή',
  'settings.mail.summary.address': 'Αποστολή από',
  'settings.mail.summary.appPassword': 'Κωδικός εφαρμογής',
  'settings.mail.summary.appPasswordSaved': 'Αποθηκευμένος (κρυπτογραφημένος, δεν εμφανίζεται ποτέ)',
  'settings.mail.summary.server': 'Διακομιστής αλληλογραφίας',
  'settings.mail.summary.serverValue': '{host}, θύρα {port}, {security}',
  'settings.mail.lockedHint':
    'Οι ρυθμίσεις είναι κλειδωμένες. Για να τις αλλάξεις, επίλεξε «Αλλαγή ρυθμίσεων» και πληκτρολόγησε τον κωδικό του λογαριασμού σου.',
  'settings.mail.change': 'Αλλαγή ρυθμίσεων',
  'settings.mail.unlockTitle': 'Αλλαγή ρυθμίσεων e-mail',
  'settings.mail.unlockMessage':
    'Για την προστασία του ημερολογίου σου, πληκτρολόγησε τον κωδικό του λογαριασμού σου πριν αλλάξεις τον λογαριασμό από τον οποίο το ημερολόγιο στέλνει e-mail.',
  'settings.mail.unlocked':
    'Οι ρυθμίσεις είναι ανοιχτές για επεξεργασία. Άλλαξε τα στοιχεία και μετά επίλεξε «Αποθήκευση στοιχείων».',
  'settings.mail.editCancelled': 'Δεν έγιναν αλλαγές. Οι ρυθμίσεις κλειδώθηκαν ξανά.',
  'settings.mail.test': 'Αποστολή δοκιμαστικού e-mail',
  'settings.mail.testHint': 'Στέλνει ένα σύντομο e-mail στη δική σου διεύθυνση: {email}.',
  'settings.mail.testNoEmail':
    'Ο λογαριασμός σου δεν έχει ακόμη διεύθυνση e-mail. Πρόσθεσε μία στις Ρυθμίσεις > Λογαριασμός για να λάβεις το δοκιμαστικό e-mail.',
  'settings.mail.testSent':
    'Στάλθηκε δοκιμαστικό e-mail στη διεύθυνση {email}. Έλεγξε τα εισερχόμενα (και τον φάκελο ανεπιθύμητων).',
  'settings.mail.testFailed': 'Δεν ήταν δυνατή η αποστολή του δοκιμαστικού e-mail. {message}',
  'settings.mail.instructionsTitle': 'Πώς θα πάρεις κωδικό εφαρμογής Gmail',
  'settings.mail.instructions.signIn':
    'Συνδέσου στο myaccount.google.com με τον λογαριασμό Gmail από τον οποίο θα στέλνει το ημερολόγιο.',
  'settings.mail.instructions.twoStep':
    'Άνοιξε την «Ασφάλεια» και ενεργοποίησε την Επαλήθευση σε δύο βήματα. Η Google δίνει κωδικούς εφαρμογών μόνο σε λογαριασμούς με Επαλήθευση σε δύο βήματα.',
  'settings.mail.instructions.create':
    'Άνοιξε το myaccount.google.com/apppasswords (ή αναζήτησε «Κωδικοί πρόσβασης εφαρμογών» στον Λογαριασμό σου Google), πληκτρολόγησε ένα όνομα όπως «Your Personal Diary» και επίλεξε «Δημιουργία».',
  'settings.mail.instructions.copy':
    'Η Google εμφανίζει μία μόνο φορά έναν κωδικό 16 γραμμάτων. Πληκτρολόγησέ τον εδώ στο πεδίο «Κωδικός εφαρμογής» (τα κενά δεν έχουν σημασία), πληκτρολόγησε τον κωδικό του λογαριασμού σου και επίλεξε «Αποθήκευση».',
  'settings.mail.instructions.test':
    'Επίλεξε «Αποστολή δοκιμαστικού e-mail» και έλεγξε ότι φτάνει στα εισερχόμενά σου.',
  'settings.mail.whyAppPassword':
    'Γιατί κωδικός εφαρμογής; Η Google απορρίπτει τον συνηθισμένο κωδικό του Gmail στα προγράμματα αλληλογραφίας, γι’ αυτό δεν λειτουργεί εδώ. Ένας κωδικός εφαρμογής χρησιμοποιείται μόνο για την αλληλογραφία και μπορείς να τον ανακαλέσεις ανά πάσα στιγμή από τον Λογαριασμό σου Google.',
  'settings.mail.privacyNote':
    'Ο κωδικός εφαρμογής αποθηκεύεται κρυπτογραφημένος σε αυτόν τον υπολογιστή και δεν εμφανίζεται ξανά. Τα e-mail περιέχουν μόνο τον σύνδεσμο και τον κωδικό επαναφοράς – ποτέ τίποτα από το ημερολόγιό σου.',

  // Your Personal Diary server (src/pages/settings/PrivacySection.tsx; the published apps, the web UI it serves)
  'settings.hosted.reassurance': 'Το ημερολόγιό σου αποθηκεύεται στον διακομιστή Your Personal Diary και κρυπτογραφείται με τον κωδικό σου.',
  'settings.hosted.serverAddress': 'Διακομιστής ημερολογίου: {host}',
  'settings.hosted.offlineHint': 'Όταν είναι ενεργή, η ίδια η εφαρμογή δεν μπορεί να ανοίξει καμία σύνδεση δικτύου εκτός από τον διακομιστή του ημερολογίου.',
  // Server card (src/pages/settings/ServerSection.tsx): hosted server, its owner only (docs/android-tasks/SERVER-CARD.md)
  'settings.server.title': 'Διακομιστής',
  'settings.server.intro': 'Η κατάσταση του διακομιστή του Your Personal Diary. Μόνο εσύ, ως ιδιοκτήτης, βλέπεις αυτή την κάρτα.',
  'settings.server.refresh': 'Ανανέωση',
  'settings.server.refreshed': 'Η κατάσταση του διακομιστή ενημερώθηκε.',
  'settings.server.version': 'Έκδοση',
  'settings.server.uptime': 'Χρόνος λειτουργίας',
  'settings.server.accounts': 'Λογαριασμοί',
  'settings.server.accountsValue': '{count} από το πολύ {max}',
  'settings.server.registrations': 'Νέοι λογαριασμοί τις τελευταίες 24 ώρες',
  'settings.server.disk': 'Δίσκος',
  'settings.server.diskValue': '{used} σε χρήση, {free} ελεύθερα ({percent})',
  'settings.server.diskLow':
    'Μόνο το {percent} του δίσκου είναι ελεύθερο. Μεγάλωσε σύντομα τον δίσκο («Μέγεθος δίσκου», παρακάτω): όταν ο δίσκος γεμίσει, οι αλλαγές δεν μπορούν πια να αποθηκευτούν.',
  // "Enough for" row (ServerStatus.capacity, 2026-11-13): {count} picks the plural form; {users}, {atQuota} and {max} arrive formatted with the grouping of the language
  'settings.server.capacity': 'Αρκεί για',
  'settings.server.capacityValue':
    'Περίπου {count, plural, one {{users} χρήστη} other {{users} χρήστες}} (που γράφουν κάθε μέρα για δύο με τρία χρόνια)· τουλάχιστον {atQuota} ακόμη κι αν κάθε ημερολόγιο γεμίσει το όριο των {quota}',
  'settings.server.capacityValueNoQuota':
    'Περίπου {count, plural, one {{users} χρήστη} other {{users} χρήστες}} (που γράφουν κάθε μέρα για δύο με τρία χρόνια)',
  'settings.server.capacityHint':
    'Πώς υπολογίζεται: κάθε λογαριασμός πιάνει στον δίσκο περίπου {copies, plural, one {# φορά} other {# φορές}} το μέγεθος του ημερολογίου του (το ημερολόγιο και το αντίγραφο ασφαλείας του, και τα δύο ξανά σε καθεμία από τις δύο αρχειοθετήσεις του διακομιστή), το {percent} του δίσκου μένει ελεύθερο και κάθε ημερολόγιο μετράει ως {size}. Σήμερα ένα ημερολόγιο έχει κατά μέσο όρο {average}.',
  'settings.server.capacityHintNoDiaries':
    'Πώς υπολογίζεται: κάθε λογαριασμός πιάνει στον δίσκο περίπου {copies, plural, one {# φορά} other {# φορές}} το μέγεθος του ημερολογίου του (το ημερολόγιο και το αντίγραφο ασφαλείας του, και τα δύο ξανά σε καθεμία από τις δύο αρχειοθετήσεις του διακομιστή), το {percent} του δίσκου μένει ελεύθερο και κάθε ημερολόγιο μετράει ως {size}. Δεν υπάρχουν ακόμη ημερολόγια.',
  'settings.server.capacityNote':
    'Το όριο λογαριασμών ({max}) είναι πάνω από αυτή την εκτίμηση. Πριν ο αριθμός των λογαριασμών πλησιάσει την εκτίμηση, μεγάλωσε τον δίσκο («Μέγεθος δίσκου», παρακάτω) ή μείωσε το DIARY_MAX_ACCOUNTS (δες το εγχειρίδιο λειτουργίας).',
  'settings.server.storage': 'Αποθήκευση στον δίσκο',
  'settings.server.storageOk': 'Κανονική',
  'settings.server.storageFailed': 'Μη κανονική - η αποθήκευση αποτυγχάνει',
  'settings.server.storageAlert':
    'Ο διακομιστής δεν μπορεί αυτή τη στιγμή να αποθηκεύσει αλλαγές στον δίσκο του. Έλεγξε τον ελεύθερο χώρο και το αρχείο καταγραφής (δες το εγχειρίδιο λειτουργίας).',
  'settings.server.lastSave': 'Τελευταία επιτυχής αποθήκευση',
  'settings.server.noSaveYet': 'Καμία από την εκκίνηση του διακομιστή',
  'settings.server.memory': 'Μνήμη σε χρήση',
  'settings.server.gigabytes': '{value} GB',
  'settings.server.lastArchive': 'Τελευταία αρχειοθέτηση διακομιστή',
  'settings.server.noArchive': 'Καμία ακόμη',
  'settings.server.archiveDueNone':
    'Δεν υπάρχει ακόμη αρχειοθέτηση του διακομιστή. Ετοίμασε μία παρακάτω και κατέβασέ τη στον υπολογιστή σου.',
  'settings.server.archiveDueOld':
    'Η τελευταία αρχειοθέτηση του διακομιστή είναι παλαιότερη από {days} ημέρες. Ετοίμασε μια νέα παρακάτω και κατέβασέ τη στον υπολογιστή σου.',
  'settings.server.archive.title': 'Αρχειοθέτηση διακομιστή',
  'settings.server.archive.intro':
    'Ένα κρυπτογραφημένο αντίγραφο όλων των δεδομένων του διακομιστή, για την αποκατάστασή του μετά από καταστροφή. Γράφεται στον δίσκο του διακομιστή, ο οποίος κρατά τις 2 πιο πρόσφατες· έπειτα την κατεβάζεις στον υπολογιστή σου με μια εντολή στο δικό σου παράθυρο PowerShell. Δεν μπορεί ποτέ να κατέβει μέσω του ιστότοπου ή της εφαρμογής.',
  'settings.server.archive.listTitle': 'Αρχειοθετήσεις στον διακομιστή',
  'settings.server.archive.created': 'Ετοιμάστηκε',
  'settings.server.archive.size': 'Μέγεθος',
  'settings.server.archive.download': 'Εντολή λήψης',
  'settings.server.archive.check': 'Εντολή ελέγχου',
  'settings.server.archive.copyDownload': 'Αντιγραφή της εντολής λήψης',
  'settings.server.archive.copyCheck': 'Αντιγραφή της εντολής ελέγχου',
  'settings.server.archive.copied': 'Η εντολή αντιγράφηκε.',
  'settings.server.archive.copyFailed': 'Η αντιγραφή απέτυχε. Επίλεξε την εντολή και αντίγραψέ τη χειροκίνητα.',
  'settings.server.archive.stepsTitle': 'Πώς κατεβάζεις την αρχειοθέτηση',
  'settings.server.archive.step.open': 'Στον υπολογιστή σου, άνοιξε το PowerShell στον φάκελο όπου θέλεις να κρατήσεις το αρχείο.',
  'settings.server.archive.step.download': 'Επικόλλησε την εντολή λήψης και πάτησε Enter.',
  'settings.server.archive.step.check':
    'Επικόλλησε την εντολή ελέγχου και πάτησε Enter. Πρέπει να εμφανίσει True· αλλιώς κατέβασε ξανά το αρχείο.',
  'settings.server.archive.step.keep':
    'Κράτα το αρχείο εκτός σύνδεσης (π.χ. σε εξωτερικό δίσκο) και τη φράση πρόσβασης σε άλλο ασφαλές μέρος.',
  'settings.server.archive.prepare': 'Ετοιμασία αρχειοθέτησης διακομιστή',
  'settings.server.archive.formTitle': 'Ετοιμασία νέας αρχειοθέτησης',
  'settings.server.archive.password': 'Ο κωδικός του λογαριασμού σου',
  'settings.server.archive.passphrase': 'Φράση πρόσβασης της αρχειοθέτησης',
  'settings.server.archive.passphraseHint':
    'Τουλάχιστον {min} χαρακτήρες. Όχι ο κωδικός του λογαριασμού σου: διάλεξε μια ξεχωριστή και σημείωσέ τη.',
  'settings.server.archive.passphraseRepeat': 'Η φράση πρόσβασης ξανά',
  'settings.server.archive.passphraseWarning':
    'Η φράση πρόσβασης χρειάζεται για την αποκατάσταση της αρχειοθέτησης και δεν μπορεί να ανακτηθεί.',
  'settings.server.archive.passwordMissing': 'Πληκτρολόγησε τον κωδικό του λογαριασμού σου.',
  'settings.server.archive.passphraseShort': 'Η φράση πρόσβασης της αρχειοθέτησης πρέπει να έχει τουλάχιστον {min} χαρακτήρες.',
  'settings.server.archive.passphraseLong': 'Η φράση πρόσβασης της αρχειοθέτησης μπορεί να έχει το πολύ {max} χαρακτήρες.',
  'settings.server.archive.passphraseMismatch': 'Οι δύο φράσεις πρόσβασης δεν είναι ίδιες.',
  'settings.server.archive.submit': 'Ετοιμασία αρχειοθέτησης',
  'settings.server.archive.preparing': 'Η αρχειοθέτηση ετοιμάζεται. Μπορεί να πάρει ένα λεπτό - κράτα αυτή τη σελίδα ανοιχτή.',
  'settings.server.archive.ready': 'Η αρχειοθέτηση {name} ({size}) είναι έτοιμη. Κατέβασέ τη τώρα με την εντολή παρακάτω.',
  'settings.server.archive.busy': 'Αυτή τη στιγμή ετοιμάζεται μια αρχειοθέτηση.',
  'settings.server.archive.nextAt': 'Η επόμενη αρχειοθέτηση μπορεί να γίνει από τις {time}.',
  // Deletion request by e-mail (src/pages/settings/DeletionRequest.tsx, docs/android-tasks/ADMIN-TOOL.md item 3): the card builds two commands and sends nothing
  'settings.server.deletion.title': 'Αίτημα διαγραφής μέσω e-mail',
  'settings.server.deletion.intro':
    'Για κάποιον που δεν μπορεί να συνδεθεί και ζητά μέσω e-mail τη διαγραφή του λογαριασμού του. Η ίδια η εφαρμογή δεν μπορεί να αναζητήσει ή να διαγράψει λογαριασμούς: πληκτρολόγησε εδώ τη διεύθυνση και η κάρτα φτιάχνει δύο εντολές για το PowerShell στον υπολογιστή σου, που λειτουργούν μόνο με τη σύνδεσή σου στο Fly. Τίποτα από όσα πληκτρολογείς εδώ δεν αποστέλλεται πουθενά.',
  'settings.server.deletion.check': 'Έλεγξε ότι το αίτημα ήρθε από τη διεύθυνση που είναι καταχωρισμένη στον λογαριασμό.',
  'settings.server.deletion.email': 'Διεύθυνση e-mail του αιτούντος',
  'settings.server.deletion.waiting': 'Οι εντολές εμφανίζονται εδώ μόλις πληκτρολογήσεις μια πλήρη διεύθυνση e-mail.',
  'settings.server.deletion.encoded':
    'Αυτή η διεύθυνση έχει χαρακτήρες που θα άλλαζε το PowerShell, γι’ αυτό οι εντολές τη μεταφέρουν κωδικοποιημένη (b64:...). Το εργαλείο την αποκωδικοποιεί.',
  'settings.server.deletion.find': 'Βήμα 1: εύρεση του λογαριασμού',
  'settings.server.deletion.findHint':
    'Επικόλλησέ την στο PowerShell και πάτησε Enter. Δεν αλλάζει τίποτα: δείχνει το όνομα χρήστη του λογαριασμού, τη διεύθυνση e-mail, την ημερομηνία εγγραφής και το μέγεθος του ημερολογίου.',
  'settings.server.deletion.copyFind': 'Αντιγραφή της εντολής αναζήτησης',
  'settings.server.deletion.username': 'Όνομα χρήστη που έδειξε η εντολή αναζήτησης',
  'settings.server.deletion.usernameHint': 'Πληκτρολόγησέ το ακριβώς όπως εμφανίστηκε. Τότε η εντολή διαγραφής εμφανίζεται από κάτω.',
  'settings.server.deletion.usernameInvalid':
    'Αυτό δεν είναι όνομα χρήστη: ένα όνομα χρήστη έχει 3 έως 32 γράμματα, ψηφία, τελείες, παύλες ή κάτω παύλες.',
  'settings.server.deletion.delete': 'Βήμα 2: διαγραφή του λογαριασμού',
  'settings.server.deletion.deleteHint':
    'Εκτέλεσέ την μόνο αφού ελέγξεις τη διεύθυνση. Διαγράφει οριστικά τον λογαριασμό και το ημερολόγιό του, και αυτό δεν αναιρείται. Σημείωσε στο αρχείο σου την ημερομηνία που τυπώνει.',
  'settings.server.deletion.copyDelete': 'Αντιγραφή της εντολής διαγραφής',
  // Files on the Downloads page, the e-mail lines and Disk size in the Server card (ServerDownloads.tsx, ServerDisk.tsx)
  'settings.server.downloads.title': 'Αρχεία στη σελίδα Λήψεων',
  'settings.server.downloads.intro':
    'Τα αρχεία εγκατάστασης που προσφέρει η σελίδα Λήψεων του ιστότοπου για κάθε σύστημα, πρώτα η νεότερη έκδοση - όσα ήρθαν με μια ενημέρωση του διακομιστή και όσα ανέβασες εδώ.',
  'settings.server.downloads.platform': 'Σύστημα',
  'settings.server.downloads.platform.windows': 'Windows',
  'settings.server.downloads.platform.android': 'Android',
  'settings.server.downloads.platform.mac': 'Mac',
  'settings.server.downloads.version': 'Έκδοση',
  'settings.server.downloads.size': 'Μέγεθος',
  'settings.server.downloads.date': 'Ημερομηνία',
  'settings.server.downloads.source': 'Προέλευση',
  'settings.server.downloads.source.image': 'Ήρθε με ενημέρωση του διακομιστή',
  'settings.server.downloads.source.uploaded': 'Ανέβηκε εδώ',
  'settings.server.downloads.empty': 'Δεν υπάρχει ακόμη αρχείο για αυτό το σύστημα.',
  'settings.server.downloads.remove': 'Αφαίρεση',
  'settings.server.downloads.removeName': 'Αφαίρεση της έκδοσης {version} για {platform}',
  'settings.server.downloads.removeTitle': 'Αφαίρεση της έκδοσης {version} για {platform};',
  'settings.server.downloads.removeUploaded': 'Το αρχείο {file} διαγράφεται από τον διακομιστή και δεν προσφέρεται πια στη σελίδα Λήψεων.',
  'settings.server.downloads.removeImage':
    'Το αρχείο {file} ήρθε με μια ενημέρωση του διακομιστή. Δεν προσφέρεται πια στη σελίδα Λήψεων, ούτε μετά από επόμενες ενημερώσεις του διακομιστή.',
  'settings.server.downloads.removeAgain': 'Μπορείς να δημοσιεύσεις ξανά αυτή την έκδοση αργότερα με το «Δημοσίευση νέας έκδοσης».',
  'settings.server.downloads.removed': 'Η έκδοση {version} για {platform} αφαιρέθηκε από τη σελίδα Λήψεων.',
  'settings.server.downloads.removeLast':
    'Αυτό είναι το μόνο αρχείο για {platform}. Μετά την αφαίρεσή του, η σελίδα Λήψεων δεν θα προσφέρει κανένα αρχείο εγκατάστασης για {platform} μέχρι να δημοσιεύσεις νέο. Οι εκδόσεις που αφαιρέθηκαν νωρίτερα δεν επιστρέφουν.',
  'settings.server.downloads.removedLast': 'Η σελίδα Λήψεων δεν προσφέρει τώρα κανένα αρχείο εγκατάστασης για {platform} μέχρι να δημοσιεύσεις νέο.',
  'settings.server.downloads.emailNotConfigured':
    'Δεν στέλνεται e-mail όταν ένα αρχείο δημοσιεύεται ή αφαιρείται: η αποστολή e-mail δεν έχει ρυθμιστεί (η κάρτα «E-mail για επαναφορά κωδικού»).',
  'settings.server.downloads.emailNoAddress':
    'Δεν στέλνεται e-mail όταν ένα αρχείο δημοσιεύεται ή αφαιρείται: ο λογαριασμός σου δεν έχει διεύθυνση e-mail (Ρυθμίσεις > Λογαριασμός).',
  'settings.server.downloads.publishTitle': 'Δημοσίευση νέας έκδοσης',
  'settings.server.downloads.publishIntro':
    'Ο διακομιστής δίνει στο αρχείο το δημόσιο όνομά του και ελέγχει ότι είναι πράγματι αρχείο εγκατάστασης για το σύστημα που επιλέχθηκε, πριν το προσφέρει η σελίδα Λήψεων.',
  'settings.server.downloads.limits':
    'Τουλάχιστον {minMb} MB και το πολύ {maxMb} MB ανά αρχείο. Ανεβάσματα τις τελευταίες 24 ώρες: {usedToday} από {perDay}.',
  'settings.server.downloads.versionHint': 'Τρεις αριθμοί με τελείες ανάμεσά τους. Συμπληρώθηκε με την έκδοση αυτής της εφαρμογής ({version}).',
  'settings.server.downloads.file': 'Αρχείο εγκατάστασης',
  'settings.server.downloads.fileHint': 'Ένα αρχείο {extension}.',
  'settings.server.downloads.fileMissing': 'Επίλεξε το αρχείο εγκατάστασης.',
  'settings.server.downloads.fileWrongType': 'Επίλεξε ένα αρχείο {extension} για {platform}.',
  'settings.server.downloads.removeOlder': 'Αφαίρεση των παλαιότερων εκδόσεων αυτού του συστήματος',
  'settings.server.downloads.removeOlderHint':
    'Μόλις δημοσιευτεί το νέο αρχείο, η σελίδα Λήψεων δεν προσφέρει πια τις παλαιότερες εκδόσεις αυτού του συστήματος.',
  'settings.server.downloads.upload': 'Ανέβασμα',
  'settings.server.downloads.progress': 'Πρόοδος ανεβάσματος',
  'settings.server.downloads.uploading': 'Ανέβασμα… {percent}',
  'settings.server.downloads.checking': 'Έλεγχος του αρχείου…',
  'settings.server.downloads.cancel': 'Ακύρωση του ανεβάσματος',
  'settings.server.downloads.cancelled': 'Το ανέβασμα ακυρώθηκε. Δεν δημοσιεύτηκε τίποτα.',
  'settings.server.downloads.interrupted': 'Το ανέβασμα διακόπηκε. Έλεγξε τη σύνδεση και δοκίμασε ξανά.',
  'settings.server.downloads.passwordAgain': 'Για να δοκιμάσεις ξανά, πληκτρολόγησε ξανά τον κωδικό σου: κάθε ανέβασμα τον χρειάζεται.',
  'settings.server.downloads.busy': 'Αυτή τη στιγμή ανεβαίνει ένα άλλο αρχείο.',
  'settings.server.downloads.published': 'Η έκδοση {version} για {platform} είναι τώρα στη σελίδα Λήψεων.',
  'settings.server.downloads.removedOlder': 'Αφαιρέθηκαν ταυτόχρονα από τη σελίδα: {versions}.',
  'settings.server.email.sent': 'Στάλθηκε σχετικό e-mail στη διεύθυνση του λογαριασμού σου.',
  'settings.server.email.notConfigured': 'Δεν στάλθηκε σχετικό e-mail: η αποστολή e-mail δεν έχει ρυθμιστεί (η κάρτα «E-mail για επαναφορά κωδικού»).',
  'settings.server.email.noAddress': 'Δεν στάλθηκε σχετικό e-mail: ο λογαριασμός σου δεν έχει διεύθυνση e-mail (Ρυθμίσεις > Λογαριασμός).',
  'settings.server.email.failed': 'Το σχετικό e-mail δεν μπόρεσε να σταλεί.',
  'settings.server.diskSize.title': 'Μέγεθος δίσκου',
  'settings.server.diskSize.intro':
    'Ο δίσκος του διακομιστή κρατά όλα τα ημερολόγια και τις αρχειοθετήσεις του διακομιστή. Μπορείς να τον μεγαλώσεις εδώ: πρώτα δημιουργείται ένα αντίγραφο ασφαλείας (snapshot) του δίσκου και μετά ο δίσκος μεγαλώνει. Όταν η αποστολή e-mail είναι ρυθμισμένη, λαμβάνεις ένα e-mail για κάθε αλλαγή.',
  'settings.server.diskSize.sizeNow': 'Μέγεθος τώρα',
  'settings.server.diskSize.used': 'Σε χρήση',
  'settings.server.diskSize.usedValue': '{used} από {total} ({percent})',
  'settings.server.diskSize.costNow': 'Μηνιαίο κόστος τώρα',
  'settings.server.diskSize.changesLeft': 'Αλλαγές που απομένουν σήμερα',
  'settings.server.diskSize.changesLeftValue': '{left} από {max}',
  'settings.server.diskSize.noChangesLeft':
    'Ο δίσκος μπορεί να αλλάξει το πολύ {max, plural, one {# φορά} other {# φορές}} σε 24 ώρες, και τώρα δεν απομένει καμία αλλαγή.',
  'settings.server.diskSize.nextChangeAt': 'Η επόμενη αλλαγή μπορεί να ξεκινήσει στις {time}.',
  'settings.server.diskSize.atMax': 'Ο δίσκος έχει ήδη το μεγαλύτερο μέγεθος που επιτρέπει αυτός ο διακομιστής ({max} GB).',
  'settings.server.diskSize.formTitle': 'Μεγάλωμα του δίσκου',
  'settings.server.diskSize.newSize': 'Νέο μέγεθος (GB)',
  'settings.server.diskSize.newSizeHint': 'Ένας ακέραιος αριθμός από {min} έως {max}.',
  'settings.server.diskSize.newSizeInvalid': 'Πληκτρολόγησε έναν ακέραιο αριθμό GB από {min} έως {max}.',
  'settings.server.diskSize.cost': 'Μηνιαίο κόστος για {size} GB: περίπου {cost}.',
  'settings.server.diskSize.onlyGrow': 'Ο δίσκος μπορεί μόνο να μεγαλώσει· δεν μπορεί να γίνει ξανά μικρότερος.',
  'settings.server.diskSize.enlarge': 'Μεγάλωμα',
  'settings.server.diskSize.changeTitle': 'Μεγάλωμα από {fromGb} GB σε {toGb} GB',
  'settings.server.diskSize.changeStarted': 'Ξεκίνησε στις {time}.',
  'settings.server.diskSize.step.snapshot': 'Αντίγραφο ασφαλείας (snapshot) του δίσκου',
  'settings.server.diskSize.step.extend': 'Μεγάλωμα του δίσκου',
  'settings.server.diskSize.step.use': 'Ο διακομιστής χρησιμοποιεί το νέο μέγεθος',
  'settings.server.diskSize.stepState.done': 'ολοκληρώθηκε',
  'settings.server.diskSize.stepState.current': 'σε εξέλιξη',
  'settings.server.diskSize.stepState.pending': 'όχι ακόμη',
  'settings.server.diskSize.stepState.restart': 'μετά από επανεκκίνηση',
  'settings.server.diskSize.stepLine': '{step}: {state}',
  'settings.server.diskSize.state.snapshot':
    'Δημιουργείται αντίγραφο ασφαλείας (snapshot) του δίσκου. Αυτό μπορεί να πάρει έως μία ώρα· τίποτα δεν έχει αλλάξει ακόμη.',
  'settings.server.diskSize.state.extending': 'Το αντίγραφο ασφαλείας είναι έτοιμο. Ο δίσκος μεγαλώνει.',
  'settings.server.diskSize.state.waiting': 'Ο δίσκος μεγάλωσε. Αναμονή μέχρι ο διακομιστής να δει το νέο μέγεθος (το πολύ 2 λεπτά).',
  'settings.server.diskSize.state.needsRestart': 'Ο δίσκος μεγάλωσε στα {toGb} GB. Ο διακομιστής χρησιμοποιεί το νέο μέγεθος μόνο μετά από επανεκκίνηση.',
  'settings.server.diskSize.state.restarting':
    'Ο διακομιστής επανεκκινείται. Η εφαρμογή χάνει τη σύνδεση για λίγο· αυτή η κάρτα συνεχίζει να ρωτά μέχρι να απαντήσει ξανά ο διακομιστής.',
  'settings.server.diskSize.state.done': 'Ολοκληρώθηκε: ο δίσκος μεγάλωσε από {fromGb} GB σε {toGb} GB και ο διακομιστής χρησιμοποιεί το νέο μέγεθος.',
  'settings.server.diskSize.state.failed': 'Το μεγάλωμα του δίσκου από {fromGb} GB σε {toGb} GB δεν πέτυχε.',
  'settings.server.diskSize.restartHint':
    'Ο διακομιστής σταματά για περίπου ένα λεπτό: όποιος χρησιμοποιεί το ημερολόγιο χάνει στο μεταξύ τη σύνδεση. Αν συνδέθηκες χωρίς το «Να με θυμάσαι», θα χρειαστεί να συνδεθείς ξανά μετά.',
  'settings.server.diskSize.restart': 'Επανεκκίνηση του διακομιστή τώρα',
  'settings.server.diskSize.notAnswering': 'Ο διακομιστής δεν απαντά αυτή τη στιγμή. Η κάρτα συνεχίζει να ρωτά.',
  'settings.server.diskSize.setupCommand': 'Γραμμή ρύθμισης για το PowerShell',
  'settings.server.diskSize.setupHint':
    'Εκτέλεσέ τη μία φορά στο PowerShell στον δικό σου υπολογιστή. Δημιουργεί το κλειδί Fly.io που χρειάζεται το μεγάλωμα του δίσκου, το περιορίζει, το ελέγχει και το αποθηκεύει στον διακομιστή - αμέσως (ο διακομιστής επανεκκινείται για περίπου ένα λεπτό) ή με την επόμενη ενημέρωση του διακομιστή. Το κλειδί μπορεί να διαβάσει την εφαρμογή, να κρατήσει αντίγραφο ασφαλείας αυτού του δίσκου, να τον μεγαλώσει και να αλλάξει τις ρυθμίσεις του, και να ξεκινήσει, να σταματήσει ή να επανεκκινήσει τον διακομιστή· δεν μπορεί να διαγράψει τίποτα. Όποιος το αποκτούσε θα μπορούσε να μεγαλώσει τον δίσκο πέρα από το όριο αυτής της κάρτας, κάτι που ανεβάζει τον μηνιαίο λογαριασμό.',
  'settings.server.diskSize.copySetup': 'Αντιγραφή της γραμμής ρύθμισης',
  'settings.server.diskSize.historyTitle': 'Αλλαγές μέχρι τώρα',
  'settings.server.diskSize.historyItem': 'Από {fromGb} GB σε {toGb} GB: {state} ({time})',
  'settings.server.diskSize.status.snapshot': 'δημιουργείται αντίγραφο ασφαλείας',
  'settings.server.diskSize.status.extending': 'μεγαλώνει',
  'settings.server.diskSize.status.waiting': 'αναμονή για το νέο μέγεθος',
  'settings.server.diskSize.status.needsRestart': 'αναμονή για επανεκκίνηση',
  'settings.server.diskSize.status.restarting': 'επανεκκινείται',
  'settings.server.diskSize.status.done': 'ολοκληρώθηκε',
  'settings.server.diskSize.status.failed': 'δεν πέτυχε',
  // Required update (src/pages/settings/ServerAppUpdate.tsx, app version 1.1.0): the owner sets per platform the oldest version that may still be used. {version} = a version a.b.c, {platform} = Android, iPhone, Windows or Mac (never translated)
  'settings.server.update.title': 'Υποχρεωτική ενημέρωση',
  'settings.server.update.intro': 'Εδώ αποφασίζεις από ποια έκδοση και μετά μια εφαρμογή πρέπει να ενημερωθεί. Όποιος έχει παλαιότερη έκδοση βλέπει μία οθόνη που ζητά ενημέρωση και δεν μπορεί να συνεχίσει μέχρι τότε.',
  'settings.server.update.warning': 'Ενεργοποίησέ το μόνο αφού το κατάστημα προσφέρει ήδη τη νέα έκδοση σε όλους. Αν το ενεργοποιήσεις νωρίτερα, όσοι έχουν την παλιά έκδοση μένουν κλειδωμένοι έξω και δεν έχουν τι να εγκαταστήσουν.',
  'settings.server.update.offline': 'Χωρίς σύνδεση η εφαρμογή συνεχίζει να λειτουργεί· το αίτημα για ενημέρωση εμφανίζεται όταν φτάσει στον διακομιστή.',
  'settings.server.update.platform.android': 'Android',
  'settings.server.update.platform.ios': 'iPhone',
  'settings.server.update.platform.windows': 'Windows',
  'settings.server.update.platform.mac': 'Mac',
  'settings.server.update.versionLabel': 'Η παλαιότερη έκδοση που επιτρέπεται ακόμη',
  'settings.server.update.versionHint': 'Για παράδειγμα 1.1.0. Κενό: δεν απαιτείται ενημέρωση.',
  'settings.server.update.newestHint': 'Το νεότερο αρχείο στη σελίδα Λήψεων: {version}',
  'settings.server.update.stateOff': 'Δεν απαιτείται ενημέρωση',
  'settings.server.update.stateOn': 'Οι εκδόσεις πριν από την {version} πρέπει να ενημερωθούν',
  'settings.server.update.save': 'Αποθήκευση',
  'settings.server.update.saveFor': 'Αποθήκευση του κανόνα για {platform}',
  'settings.server.update.turnOff': 'Απενεργοποίηση',
  'settings.server.update.turnOffFor': 'Απενεργοποίηση του κανόνα για {platform}',
  'settings.server.update.saved': 'Αποθηκεύτηκε.',
  'settings.server.update.turnedOff': 'Απενεργοποιήθηκε.',
  'settings.server.update.invalidVersion': 'Γράψε μια έκδοση όπως 1.1.0.',
  'settings.server.update.tooNew': 'Αυτή η έκδοση είναι νεότερη από την έκδοση του διακομιστή ({version}). Δεν την έχει ακόμη κανείς.',
  'settings.server.update.tooOld': 'Η παλαιότερη έκδοση που μπορεί να οριστεί εδώ είναι η {version}.',
  'settings.server.update.emailNotConfigured': 'Δεν στέλνεται e-mail όταν αλλάζει ένας κανόνας: η αποστολή e-mail δεν έχει ρυθμιστεί (η κάρτα «E-mail για επαναφορά κωδικού»).',
  'settings.server.update.emailNoAddress': 'Δεν στέλνεται e-mail όταν αλλάζει ένας κανόνας: ο λογαριασμός σου δεν έχει διεύθυνση e-mail (Ρυθμίσεις > Λογαριασμός).',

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
  'settings.server.siteMoved': 'Τα αρχεία της σελίδας Λήψεων βρίσκονται πλέον στην κάρτα «Ιστότοπος».',
  'settings.site.title': 'Ιστότοπος',
  'settings.site.intro':
    'Ο ιστότοπος του Your Personal Diary: η διεύθυνση e-mail που αναγράφεται σε αυτόν, πού φτάνουν τα μηνύματα από τη φόρμα «Επικοινωνία» και τα αρχεία της σελίδας Λήψεων. Μόνο εσύ, ως κάτοχός του, βλέπεις αυτή την κάρτα.',
  'settings.site.refreshed': 'Τα στοιχεία του ιστότοπου ενημερώθηκαν.',
  // The "Contact us" form: where its messages arrive now
  'settings.site.contact.title': 'Η φόρμα «Επικοινωνία»',
  'settings.site.contact.arrivesAt': 'Τα μηνύματα αυτής της φόρμας φτάνουν στη διεύθυνση: {address}',
  'settings.site.contact.isPublished': 'Αυτή είναι η διεύθυνση που αναγράφεται στον ιστότοπο.',
  'settings.site.contact.isOwn': 'Επέλεξες αυτή τη διεύθυνση στις {date}.',
  'settings.site.contact.none':
    'Δεν έχει οριστεί διεύθυνση, οπότε η φόρμα δεν μπορεί να παραδώσει μηνύματα: όποιος στέλνει ένα βλέπει μια σελίδα που λέει ότι δεν στάλθηκε.',
  'settings.site.contact.savedUnreadable':
    'Η διεύθυνση που επέλεξες δεν ήταν δυνατό να διαβαστεί στον διακομιστή, οπότε τα μηνύματα αυτής της φόρμας πηγαίνουν στη διεύθυνση που αναγράφεται στον ιστότοπο. Για να χρησιμοποιήσεις ξανά τη δική σου διεύθυνση, άλλαξέ την εδώ.',
  'settings.site.contact.onlyFormNow':
    'Εκεί πηγαίνουν μόνο τα μηνύματα αυτής της φόρμας. Ο ιστότοπος, η πολιτική απορρήτου και οι όροι χρήσης εξακολουθούν να δείχνουν τη διεύθυνση που αναγράφεται στον ιστότοπο: {published}',
  'settings.site.contact.keepReading':
    'Όσοι γράφουν απευθείας σε εκείνη τη διεύθυνση (για παράδειγμα για να διαγράψουν έναν λογαριασμό ή με μια ερώτηση για το απόρρητο) εξακολουθούν να φτάνουν σε αυτήν, οπότε συνέχισε να διαβάζεις και εκείνο το γραμματοκιβώτιο.',
  'settings.site.contact.sendingOff':
    'Η φόρμα δεν μπορεί να στείλει μηνύματα τώρα: η αποστολή e-mail δεν έχει ρυθμιστεί (η κάρτα «E-mail για επαναφορά κωδικού»). Μέχρι να ρυθμιστεί, όποιος στέλνει μήνυμα βλέπει μια σελίδα που λέει ότι δεν στάλθηκε, και η διεύθυνση δεν μπορεί να αλλάξει.',
  'settings.site.contact.formOff':
    'Η φόρμα είναι απενεργοποιημένη σε αυτόν τον διακομιστή: όποιος στέλνει μήνυμα βλέπει μια σελίδα που λέει ότι δεν στάλθηκε, και δεν στέλνεται τίποτα. Ενεργοποιείται ξανά στον ίδιο τον διακομιστή (DIARY_CONTACT_FORM· δες το εγχειρίδιο λειτουργίας).',
  'settings.site.contact.olderServer': 'Για να αλλάξει η διεύθυνση αυτής της φόρμας, χρειάζεται νεότερη έκδοση του διακομιστή.',
  'settings.site.contact.noAddress':
    'Ο λογαριασμός σου δεν έχει διεύθυνση e-mail (Ρυθμίσεις > Λογαριασμός), οπότε το e-mail για μια αλλαγή πηγαίνει μόνο στην αρχική διεύθυνση του ιστότοπου.',
  // A new address: the form that sends a code to it
  'settings.site.contact.change': 'Αλλαγή διεύθυνσης της φόρμας',
  'settings.site.contact.formTitle': 'Νέα διεύθυνση για τη φόρμα',
  'settings.site.contact.onlyFormNew':
    'Στη νέα διεύθυνση θα πηγαίνουν μόνο τα μηνύματα αυτής της φόρμας. Ο ιστότοπος, η πολιτική απορρήτου και οι όροι χρήσης θα συνεχίσουν να δείχνουν τη διεύθυνση που αναγράφεται στον ιστότοπο: {published}',
  'settings.site.contact.newAddress': 'Νέα διεύθυνση',
  'settings.site.contact.newAddressHint':
    'Μόνο διεύθυνση Gmail (που τελειώνει σε @gmail.com). Σε αυτήν στέλνεται ένας κωδικός, και τα μηνύματα αρχίζουν να φτάνουν εκεί μόνο αφού πληκτρολογήσεις τον κωδικό εδώ.',
  'settings.site.contact.duty':
    'Επίλεξε ένα γραμματοκιβώτιο Gmail που διαβάζεις μόνο εσύ, και μην προωθείς την αλληλογραφία του σε άλλον πάροχο: αυτό υπόσχεται η πολιτική απορρήτου σε όσους γράφουν. Τα μηνύματα που έχουν ήδη φτάσει μένουν εκεί που είναι· απάντησέ τους από εκεί.',
  'settings.site.contact.repeat': 'Νέα διεύθυνση ξανά',
  'settings.site.contact.mismatch': 'Οι δύο διευθύνσεις δεν είναι ίδιες.',
  'settings.site.contact.invalid': 'Πληκτρολόγησε μια έγκυρη διεύθυνση e-mail, για παράδειγμα name@gmail.com.',
  'settings.site.contact.latinOnly':
    'Μια διεύθυνση e-mail έχει μόνο αγγλικά γράμματα, ψηφία και λίγα σύμβολα. Έλεγξε ότι το πληκτρολόγιο είναι ρυθμισμένο στα αγγλικά.',
  'settings.site.contact.notGmail':
    'Εδώ μπορεί να χρησιμοποιηθεί μόνο διεύθυνση Gmail: η πολιτική απορρήτου αναφέρει ότι το γραμματοκιβώτιο του ιστότοπου είναι γραμματοκιβώτιο Gmail. Για άλλον πάροχο πρέπει πρώτα να αλλάξει η πολιτική απορρήτου, σε νέα έκδοση του ιστότοπου.',
  'settings.site.contact.sameAsNow': 'Τα μηνύματα αυτής της φόρμας φτάνουν ήδη σε αυτή τη διεύθυνση.',
  'settings.site.contact.noticeHint':
    'Μετά από κάθε αλλαγή, στέλνεται σχετικό e-mail στη διεύθυνση του λογαριασμού σου και στην αρχική διεύθυνση του ιστότοπου.',
  'settings.site.contact.sendCode': 'Αποστολή κωδικού στη νέα διεύθυνση',
  'settings.site.contact.cancelled': 'Δεν έγινε καμία αλλαγή.',
  'settings.site.contact.codeFailed': 'Δεν ήταν δυνατή η αποστολή του κωδικού, οπότε δεν άλλαξε τίποτα. {message}',
  // The change that waits for its code (on every device of the owner)
  'settings.site.contact.pendingTitle': 'Επιβεβαίωση της νέας διεύθυνσης',
  'settings.site.contact.codeSent': 'Στάλθηκε κωδικός στη νέα διεύθυνση: {address}',
  'settings.site.contact.codeUntil': 'Πληκτρολόγησέ τον εδώ έως τις {time} το αργότερο. Μέχρι να το κάνεις, τα μηνύματα συνεχίζουν να φτάνουν στη διεύθυνση παραπάνω.',
  'settings.site.contact.noMail':
    'Κανένα e-mail μετά από λίγα λεπτά; Έλεγξε και τον φάκελο ανεπιθύμητων. Αν η διεύθυνση είναι λάθος, επίλεξε «Ακύρωση αλλαγής» και ξεκίνα από την αρχή.',
  'settings.site.contact.pendingNotYou':
    'Δεν ζήτησες εσύ αυτή την αλλαγή; Επίλεξε «Ακύρωση αλλαγής» και άλλαξε τον κωδικό πρόσβασής σου (Ρυθμίσεις > Λογαριασμός).',
  'settings.site.contact.resend': 'Αποστολή του κωδικού ξανά',
  'settings.site.contact.resent': 'Ο ίδιος κωδικός στάλθηκε ξανά. Μπορείς να τον πληκτρολογήσεις έως τις {time} το αργότερο.',
  'settings.site.contact.cancelChange': 'Ακύρωση αλλαγής',
  'settings.site.contact.changeCancelled': 'Η αλλαγή ακυρώθηκε. Τα μηνύματα συνεχίζουν να φτάνουν στη διεύθυνση παραπάνω.',
  // Results (each followed by the outcome of the e-mail about it: settings.server.email.*, or
  // settings.site.contact.noAddress when the account has no e-mail address and the copy went to the original address
  // of the website)
  'settings.site.contact.changed': 'Έγινε: τα μηνύματα αυτής της φόρμας φτάνουν πλέον στη διεύθυνση {address}.',
  'settings.site.contact.checkIt': 'Για να δεις ότι λειτουργεί, στείλε στον εαυτό σου ένα μήνυμα με τη φόρμα «Επικοινωνία» του ιστότοπου.',
  'settings.site.contact.publishedTyped':
    'Αυτή είναι η διεύθυνση που αναγράφεται στον ιστότοπο, οπότε δεν χρειάστηκε κωδικός: τα μηνύματα αυτής της φόρμας φτάνουν ξανά εκεί.',
  // Set the form back to the address written on the website (a confirmation dialog with the account password). The
  // two names differ from the buttons of the address written on the website (settings.site.shown.change and .back):
  // both parts are in one card, and a list of buttons reads them side by side.
  'settings.site.contact.back': 'Επαναφορά της φόρμας στη διεύθυνση του ιστότοπου',
  'settings.site.contact.backTitle': 'Επαναφορά της φόρμας στη διεύθυνση του ιστότοπου;',
  'settings.site.contact.backMessage': 'Τα μηνύματα αυτής της φόρμας θα φτάνουν ξανά στη διεύθυνση που αναγράφεται στον ιστότοπο: {published}',
  'settings.site.contact.backConfirm': 'Επιστροφή',
  'settings.site.contact.backDone': 'Έγινε: τα μηνύματα αυτής της φόρμας φτάνουν ξανά στη διεύθυνση που αναγράφεται στον ιστότοπο: {published}',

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
  'settings.owner.intro': 'Οι ρυθμίσεις του διακομιστή του ημερολογίου και του ιστότοπού του. Μόνο εσύ, ως κάτοχος, βλέπεις αυτή τη σελίδα.',
  'settings.owner.loadFailed': 'Δεν ήταν δυνατή η ανάγνωση των στοιχείων του διακομιστή του ημερολογίου.',
  'settings.owner.notOwnerNow':
    'Ο διακομιστής του ημερολογίου δεν θεωρεί αυτή τη στιγμή αυτόν τον λογαριασμό κάτοχό του, οπότε δεν υπάρχει τίποτα να εμφανιστεί εδώ. Ο κάτοχος ορίζεται στον ίδιο τον διακομιστή (DIARY_OWNER_ID).',
  'settings.ownerPointer.text':
    'Οι κάρτες «E-mail για επαναφορά κωδικού», «Ιστότοπος», «Τομέας» και «Διακομιστής» βρίσκονται στη σελίδα «Ρυθμίσεις κατόχου», που τη βλέπεις μόνο εσύ. Στο μενού, βρίσκεται ακριβώς μετά τις «Ρυθμίσεις».',
  'settings.ownerPointer.open': 'Μετάβαση στις Ρυθμίσεις κατόχου',
  // The Website card: the address written on the website (src/pages/settings/SiteShown.tsx), the first part of the
  // card. "The address written on the website" is the phrase of the card's other part (settings.site.contact.*); "the
  // original address" is the one the release wrote into the pages. Keep {published}, {original} and {address} (e-mail
  // addresses, shown left to right) at the end, after a colon. {time} = a clock time on the device.
  // settings.site.contact.otherWaiting is shown in the part of the "Contact us" form. Reused in this part:
  // settings.site.contact.isOwn, .newAddress, .repeat, .mismatch, .invalid, .latinOnly, .duty, .sendCode,
  // .pendingTitle, .codeSent, .noMail, .resend, .resent, .cancelChange, .backConfirm, and settings.server.email.*.
  'settings.site.shown.title': 'Η διεύθυνση που αναγράφεται στον ιστότοπο',
  'settings.site.shown.now': 'Ο ιστότοπος δείχνει αυτή τη διεύθυνση: {published}',
  'settings.site.shown.isOriginal': 'Αυτή είναι η αρχική διεύθυνση του ιστότοπου.',
  'settings.site.shown.where':
    'Αναγράφεται στις σελίδες του ιστότοπου, στη σελίδα που λέει ότι ένα μήνυμα δεν στάλθηκε, καθώς και στην πολιτική απορρήτου, στους όρους χρήσης, στη σελίδα υποστήριξης και στη σελίδα διαγραφής λογαριασμού, σε όλες τις 20 γλώσσες.',
  'settings.site.shown.storesKeep':
    'Οι σελίδες της εφαρμογής στο Google Play και στο Microsoft Store συνεχίζουν να δείχνουν την αρχική διεύθυνση, μέχρι να την αλλάξεις εσύ εκεί: {original}',
  'settings.site.shown.keepReading':
    'Συνέχισε να διαβάζεις και το αρχικό γραμματοκιβώτιο: όσοι έγραψαν εκεί παλιότερα μπορεί να γράψουν ξανά, και εκεί στέλνεται e-mail για κάθε αλλαγή αυτών των διευθύνσεων.',
  'settings.site.shown.unreadable':
    'Η διεύθυνση που επέλεξες για τον ιστότοπο δεν ήταν δυνατό να διαβαστεί στον διακομιστή, οπότε ο ιστότοπος δείχνει την αρχική του διεύθυνση. Για να εμφανιστεί ξανά η δική σου διεύθυνση, άλλαξέ την εδώ.',
  'settings.site.shown.unavailable':
    'Η διεύθυνση που αναγράφεται στον ιστότοπο δεν μπορεί να αλλάξει σε αυτόν τον διακομιστή: οι σελίδες του ιστότοπου δεν περιέχουν την αρχική διεύθυνση (δες το εγχειρίδιο λειτουργίας).',
  'settings.site.shown.sendingOff':
    'Μια νέα διεύθυνση χρειάζεται κωδικό μέσω e-mail, και η αποστολή e-mail δεν έχει ρυθμιστεί (η κάρτα «E-mail για επαναφορά κωδικού»). Η «Επιστροφή στην αρχική διεύθυνση» εξακολουθεί να λειτουργεί.',
  'settings.site.shown.otherWaiting':
    'Μια αλλαγή της διεύθυνσης της φόρμας «Επικοινωνία» περιμένει τον κωδικό της. Για να αλλάξεις τη διεύθυνση που αναγράφεται στον ιστότοπο, επιβεβαίωσε ή ακύρωσε πρώτα εκείνη την αλλαγή.',
  // Shown in the part of the "Contact us" form while a change of the address written on the website waits for its code
  'settings.site.contact.otherWaiting':
    'Μια αλλαγή της διεύθυνσης που αναγράφεται στον ιστότοπο περιμένει τον κωδικό της. Για να αλλάξεις τη διεύθυνση αυτής της φόρμας, επιβεβαίωσε ή ακύρωσε πρώτα εκείνη την αλλαγή.',
  // Shown in either part of the card in place of its "Change" button while the change form of the other part is open
  // (the card opens one form at a time); the button comes back when that form closes
  'settings.site.otherFormOpen': 'Σε αυτή την κάρτα είναι ανοιχτή μια άλλη αλλαγή. Ολοκλήρωσέ την ή ακύρωσέ την πρώτα.',
  'settings.site.shown.change': 'Αλλαγή της διεύθυνσης που αναγράφεται στον ιστότοπο',
  'settings.site.shown.formTitle': 'Νέα διεύθυνση για τον ιστότοπο',
  'settings.site.shown.hint':
    'Μόνο διεύθυνση Gmail, με μόνο αγγλικά γράμματα, ψηφία και τελείες πριν από το «@». Σε αυτήν στέλνεται ένας κωδικός, και ο ιστότοπος τη δείχνει μόνο αφού πληκτρολογήσεις τον κωδικό εδώ.',
  'settings.site.shown.formFollows': 'Τα μηνύματα της φόρμας «Επικοινωνία» θα φτάνουν και αυτά στη νέα διεύθυνση.',
  'settings.site.shown.formStays': 'Τα μηνύματα της φόρμας «Επικοινωνία» συνεχίζουν να φτάνουν στη διεύθυνση που επέλεξες για τη φόρμα: {address}',
  'settings.site.shown.notGmailName':
    'Πριν από το «@», μια διεύθυνση Gmail έχει μόνο αγγλικά γράμματα, ψηφία και τελείες, χωρίς δύο τελείες στη σειρά και χωρίς τελεία στην αρχή ή στο τέλος.',
  'settings.site.shown.sameAsNow': 'Ο ιστότοπος δείχνει ήδη αυτή τη διεύθυνση.',
  'settings.site.shown.codeUntil': 'Πληκτρολόγησέ τον εδώ έως τις {time} το αργότερο. Μέχρι να το κάνεις, ο ιστότοπος συνεχίζει να δείχνει τη διεύθυνση παραπάνω.',
  'settings.site.shown.changeCancelled': 'Η αλλαγή ακυρώθηκε. Ο ιστότοπος συνεχίζει να δείχνει τη διεύθυνση παραπάνω.',
  // Results (each followed by the outcome of the e-mail about it, as in the part of the form)
  'settings.site.shown.changed': 'Έγινε: ο ιστότοπος δείχνει πλέον αυτή τη διεύθυνση: {address}',
  'settings.site.shown.changedForm': 'Τα μηνύματα της φόρμας «Επικοινωνία» φτάνουν και αυτά εκεί.',
  'settings.site.shown.changedFormStays': 'Τα μηνύματα της φόρμας «Επικοινωνία» εξακολουθούν να φτάνουν στη διεύθυνση που επέλεξες για τη φόρμα: {address}',
  'settings.site.shown.checkIt': 'Για να το δεις, άνοιξε ξανά μια σελίδα του ιστότοπου, για παράδειγμα την πολιτική απορρήτου: εκεί αναγράφεται η νέα διεύθυνση.',
  'settings.site.shown.originalTyped': 'Αυτή είναι η αρχική διεύθυνση του ιστότοπου, οπότε δεν χρειάστηκε κωδικός: ο ιστότοπος τη δείχνει ξανά.',
  // Back to the original address (a confirmation dialog with the account password; its button is settings.site.contact.backConfirm)
  'settings.site.shown.back': 'Επιστροφή στην αρχική διεύθυνση',
  'settings.site.shown.backTitle': 'Επιστροφή στην αρχική διεύθυνση;',
  'settings.site.shown.backMessage': 'Ο ιστότοπος θα δείχνει ξανά την αρχική του διεύθυνση: {original}',
  'settings.site.shown.backFormFollows': 'Τα μηνύματα της φόρμας «Επικοινωνία» θα φτάνουν και αυτά ξανά εκεί.',
  'settings.site.shown.backDone': 'Έγινε: ο ιστότοπος δείχνει ξανά την αρχική του διεύθυνση: {original}',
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
  'settings.domain.title': 'Τομέας',
  'settings.domain.intro':
    'Μια δική σου διεύθυνση για τον ιστότοπο, για παράδειγμα yourpersonaldiary.app. Οι εφαρμογές και τα e-mail συνεχίζουν να χρησιμοποιούν τη διεύθυνση του διακομιστή: {host}',
  'settings.domain.olderServer': 'Η σύνδεση τομέα χρειάζεται νεότερη έκδοση του διακομιστή.',
  'settings.domain.notOnFly': 'Αυτός ο διακομιστής δεν λειτουργεί στο Fly.io, οπότε δεν μπορεί να συνδεθεί τομέας από την εφαρμογή.',
  'settings.domain.key.missing': 'Ο διακομιστής δεν έχει ακόμη κλειδί τομέα. Δημιούργησέ το με τη γραμμή παρακάτω· μετά αυτή η κάρτα δείχνει μόνη της το επόμενο βήμα.',
  'settings.domain.key.invalid': 'Το κλειδί τομέα στον διακομιστή δεν είναι έγκυρο κλειδί Fly.io. Δημιούργησέ το ξανά με τη γραμμή παρακάτω.',
  'settings.domain.key.refused': 'Το Fly.io απέρριψε το κλειδί τομέα: μπορεί να ανακλήθηκε ή να έληξε. Δημιούργησέ το ξανά με τη γραμμή παρακάτω.',
  // The group label, the Copy button and the description of the set-up line (its own, not the disk part's)
  'settings.domain.key.setupCommand': 'Γραμμή ρύθμισης για το κλειδί τομέα',
  'settings.domain.key.copySetup': 'Αντιγραφή της γραμμής του κλειδιού τομέα',
  'settings.domain.key.hint':
    'Εκτέλεσέ τη μία φορά στο PowerShell στον δικό σου υπολογιστή. Μετά ο διακομιστής επανεκκινείται για περίπου ένα λεπτό, και αυτή η κάρτα δείχνει μόνη της το επόμενο βήμα.',
  // A paragraph after the set-up line
  'settings.domain.key.risk':
    'Η γραμμή δημιουργεί ένα κλειδί Fly.io, το περιορίζει, το ελέγχει και το αποθηκεύει στον διακομιστή. Το κλειδί μπορεί να διαβάσει την εφαρμογή και να προσθέσει, να ελέγξει και να διαγράψει τα πιστοποιητικά ασφαλείας της· σύμφωνα με τις δοκιμές στο Fly.io, δεν μπορεί να αλλάξει τίποτε άλλο. Όποιος το αποκτούσε θα μπορούσε να διαγράψει τα πιστοποιητικά του τομέα σου (ο τομέας σταματά τότε να λειτουργεί μέχρι να συνδεθεί ξανά) ή να προσθέσει πιστοποιητικά για άλλα ονόματα: τα δέκα πρώτα στον λογαριασμό σου στο Fly.io είναι δωρεάν· καθένα επιπλέον κοστίζει 0,10 δολάρια ΗΠΑ τον μήνα, και ένα πιστοποιητικό wildcard 1 δολάριο ΗΠΑ τον μήνα, χωρίς όριο στον αριθμό τους.',
  // Announced (politely) when the key became ready while the card was open
  'settings.domain.key.readyNow': 'Το κλειδί τομέα είναι έτοιμο.',
  // The form that connects a domain
  'settings.domain.connectTitle': 'Σύνδεση τομέα',
  'settings.domain.before':
    'Αγόρασε πρώτα τον τομέα στο Cloudflare (Domain Registration) και έλεγξε εκεί ότι η αυτόματη ανανέωση είναι ενεργή. Μετά γράψε εδώ το όνομά του.',
  'settings.domain.name': 'Όνομα τομέα',
  'settings.domain.nameHint': 'Χωρίς https:// και χωρίς www, για παράδειγμα yourpersonaldiary.app',
  'settings.domain.www': 'Και με www μπροστά',
  'settings.domain.connect': 'Σύνδεση του τομέα',
  'settings.domain.error.empty': 'Γράψε το όνομα του τομέα.',
  'settings.domain.error.latinOnly': 'Ένα όνομα τομέα έχει μόνο αγγλικά γράμματα, ψηφία, τελείες και παύλες. Έλεγξε ότι το πληκτρολόγιο είναι ρυθμισμένο στα αγγλικά.',
  'settings.domain.error.bad': 'Αυτό δεν είναι έγκυρο όνομα τομέα. Σύγκρινέ το με το όνομα που αγόρασες.',
  'settings.domain.error.oneWord': 'Ένα όνομα τομέα έχει τουλάχιστον δύο μέρη με μια τελεία ανάμεσά τους, για παράδειγμα yourpersonaldiary.app',
  'settings.domain.error.ip': 'Γράψε το όνομα του τομέα, όχι αριθμητική διεύθυνση.',
  'settings.domain.error.ours': 'Αυτό το όνομα ανήκει ήδη στον διακομιστή ή δεν μπορεί να αγοραστεί. Γράψε τον τομέα που αγόρασες.',
  'settings.domain.error.wildcard': 'Ένα όνομα με * δεν μπορεί να συνδεθεί εδώ. Γράψε τον ίδιο τον τομέα.',
  // Announced (politely) when the name typed was cleaned (a scheme, a path, a trailing dot or "www." removed)
  'settings.domain.note.cleaned': 'Χρησιμοποιείται μόνο το όνομα του τομέα: {name}',
  // Step 1: the records. connectedNow is only announced (politely): after Connect, once the focus is on the step-1
  // heading, or when the records arrive later.
  'settings.domain.connectedNow': 'Το Fly.io γνωρίζει πλέον τον τομέα σου. Επόμενο βήμα: πρόσθεσε τις εγγραφές παρακάτω στο Cloudflare.',
  'settings.domain.wwwFailed': 'Το Fly.io δεν δέχτηκε ακόμη το όνομα με www. Επίλεξε «Έλεγχος τώρα» σε λίγα λεπτά για να δοκιμάσεις ξανά.',
  'settings.domain.step1Title': 'Βήμα 1: πρόσθεσε αυτές τις εγγραφές στο Cloudflare',
  'settings.domain.step1Intro':
    'Στο Cloudflare, άνοιξε τον τομέα σου, μετά DNS και μετά Records. Για κάθε εγγραφή παρακάτω, επίλεξε «Add record», συμπλήρωσε κάθε πεδίο όπως φαίνεται εδώ - στο Proxy status πρέπει να γράφει DNS only - και επίλεξε Save. Κάθε τιμή έχει το δικό της κουμπί αντιγραφής.',
  // Shown in step 1 in place of the list while Fly.io has not given the records yet; after a Connect whose answer has
  // no records it is also announced (politely) in place of connectedNow
  'settings.domain.recordsPending': 'Το Fly.io δεν έχει δώσει ακόμη τις εγγραφές. Η κάρτα ρωτά ξανά μόνη της και τις εμφανίζει εδώ.',
  // The heading of each record group, and the names of its rows (the values of Proxy status and TTL are "DNS only" and
  // "Auto", in English)
  'settings.domain.record.label': 'Εγγραφή {n} από {count}',
  'settings.domain.record.type': 'Τύπος (Type)',
  'settings.domain.record.name': 'Όνομα (Name)',
  'settings.domain.record.apex': 'Το @ σημαίνει τον ίδιο τον τομέα: γράψε @ ακριβώς έτσι.',
  'settings.domain.record.ipv4': 'Διεύθυνση IPv4 (IPv4 address)',
  'settings.domain.record.ipv6': 'Διεύθυνση IPv6 (IPv6 address)',
  'settings.domain.record.target': 'Προορισμός (Target)',
  'settings.domain.record.copyName': 'Αντιγραφή του ονόματος της εγγραφής {n}',
  'settings.domain.record.copyValue': 'Αντιγραφή της τιμής της εγγραφής {n}',
  'settings.domain.record.proxy': 'Κατάσταση διακομιστή μεσολάβησης (Proxy status)',
  'settings.domain.record.ttl': 'TTL',
  'settings.domain.dnsOnly': 'Έλεγξε σε κάθε εγγραφή ότι το Proxy status γράφει DNS only, όχι Proxied.',
  // A button after the list: the records as the lines of a zone file, for Cloudflare's Import
  'settings.domain.copyZone': 'Αντιγραφή των εγγραφών ως αρχείο ζώνης (zone file)',
  // Step 2: the certificate and the state of each name
  'settings.domain.step2Title': 'Βήμα 2: περίμενε το πιστοποιητικό ασφαλείας',
  'settings.domain.step2Intro':
    'Αφού αποθηκεύσεις τις εγγραφές, επίλεξε «Έλεγχος τώρα». Η έκδοση των πιστοποιητικών διαρκεί συνήθως λίγα λεπτά· όσο αυτή η κάρτα είναι ανοιχτή, την παρακολουθεί μόνη της και ανακοινώνει κάθε αλλαγή.',
  // Announced only (a name, then its new state)
  'settings.domain.status.announce': '{name}: {state}',
  'settings.domain.state.waitingDns': 'Αναμονή για τις εγγραφές. Αφού τις αποθηκεύσεις, επίλεξε «Έλεγχος τώρα».',
  'settings.domain.state.proxied':
    'Το όνομα δεν δείχνει ακόμη στον διακομιστή. Στο Cloudflare, όρισε το Proxy status κάθε εγγραφής αυτού του ονόματος σε DNS only, όχι Proxied, και σύγκρινε την τιμή της με την τιμή που φαίνεται εδώ.',
  'settings.domain.state.wrongAddress': 'Το όνομα δείχνει σε άλλη διεύθυνση. Σύγκρινε κάθε εγγραφή αυτού του ονόματος με τις τιμές που φαίνονται εδώ.',
  'settings.domain.state.missingAaaa': 'Λείπει η εγγραφή AAAA. Το Fly.io τη χρειάζεται για να δει ότι ο τομέας είναι δικός σου.',
  'settings.domain.state.issuing': 'Οι εγγραφές είναι σωστές. Το Fly.io παίρνει το πιστοποιητικό ασφαλείας, συνήθως μέσα σε λίγα λεπτά.',
  'settings.domain.state.ready': 'Έτοιμο: το όνομα λειτουργεί με HTTPS.',
  'settings.domain.state.rateLimited': 'Το Let’s Encrypt, που εκδίδει το πιστοποιητικό, ζήτησε αναμονή έως τις {time}, και δεν χρειάζεται να κάνεις τίποτα: το Fly.io θα δοκιμάσει ξανά μόνο του.',
  'settings.domain.state.stalled':
    'Αυτό διαρκεί περισσότερο από το συνηθισμένο. Έλεγξε τις εγγραφές στο Cloudflare και ότι το Proxy status τους είναι DNS only· αν δεν είναι έτοιμο ούτε αύριο, δες το εγχειρίδιο λειτουργίας.',
  'settings.domain.state.caa': 'Μια εγγραφή CAA στο Cloudflare δεν επιτρέπει το Let’s Encrypt. Διάγραψε εκείνη την εγγραφή ή πρόσθεσέ της το letsencrypt.org.',
  // Fly.io's own English sentence follows (lang="en")
  'settings.domain.state.flyProblem': 'Το Fly.io αναφέρει πρόβλημα με αυτό το όνομα. Ακολουθούν τα δικά του λόγια, στα αγγλικά.',
  'settings.domain.state.notApex':
    'Αυτό το όνομα είναι μέρος ενός μεγαλύτερου τομέα, οπότε οι εγγραφές του θα χρειάζονταν άλλο όνομα αντί για @. Αυτή η κάρτα συνδέει μόνο ολόκληρους τομείς: αφαίρεσέ το και γράψε τον τομέα που αγόρασες.',
  'settings.domain.state.notAtFly': 'Το Fly.io δεν γνωρίζει αυτό το όνομα. Επίλεξε «Έλεγχος τώρα» για να προστεθεί ξανά.',
  'settings.domain.checkedAt': 'Στις {time} έγινε ο τελευταίος έλεγχος.',
  'settings.domain.checkNow': 'Έλεγχος τώρα',
  // Announced (politely)
  'settings.domain.checkWait': 'Από τις {time} μπορείς να ρωτήσεις ξανά το Fly.io για αυτόν τον τομέα.',
  'settings.domain.noChange': 'Έγινε έλεγχος: δεν άλλαξε τίποτα.',
  // Ready ({time} of reached: a hint only, with its date when it is not today)
  'settings.domain.works': 'Ο τομέας σου λειτουργεί: {address}',
  'settings.domain.copyAddress': 'Αντιγραφή της διεύθυνσης',
  'settings.domain.reached': 'Στις {time} μια επίσκεψη μέσω του τομέα σου έφτασε στον διακομιστή.',
  'settings.domain.rootNote': 'Η διεύθυνση ανοίγει τον ιστότοπο. Οι εφαρμογές και τα e-mail συνεχίζουν να χρησιμοποιούν τη διεύθυνση του διακομιστή.',
  // Removal (a confirmation dialog with the account password)
  'settings.domain.remove': 'Αφαίρεση του τομέα',
  'settings.domain.removeTitle': 'Αφαίρεση του τομέα;',
  'settings.domain.removeMessage': 'Ο διακομιστής θα σταματήσει να εξυπηρετεί τον ιστότοπο σε αυτόν τον τομέα, και τα πιστοποιητικά του τομέα στο Fly.io θα διαγραφούν: {domain}',
  'settings.domain.removeNote':
    'Ο τομέας παραμένει δικός σου στο Cloudflare. Η σύνδεση του ίδιου ονόματος περισσότερες από πέντε φορές σε μία εβδομάδα μπορεί να καθυστερήσει το πιστοποιητικό του κατά μέρες.',
  'settings.domain.removeConfirm': 'Αφαίρεση',
  'settings.domain.removed':
    'Έγινε: ο τομέας αφαιρέθηκε. Τώρα διάγραψε τις εγγραφές του στο Cloudflare (DNS > Records), ώστε το όνομα να μην μπορεί αργότερα να οδηγήσει σε μια διεύθυνση που ο διακομιστής δεν έχει πια.',
  'settings.domain.removedFlyKept':
    'Έγινε: ο διακομιστής δεν εξυπηρετεί πια τον ιστότοπο στον τομέα. Δεν ήταν δυνατή η επικοινωνία με το Fly.io για να διαγραφούν τα πιστοποιητικά του τομέα· δεν κοστίζουν τίποτα και μπορούν να διαγραφούν αργότερα από τον πίνακα ελέγχου του Fly.io. Τώρα διάγραψε τις εγγραφές του τομέα στο Cloudflare (DNS > Records), ώστε το όνομα να μην μπορεί αργότερα να οδηγήσει σε μια διεύθυνση που ο διακομιστής δεν έχει πια.',
  // Trouble (notAnswering is announced politely while the server restarts: the card keeps its last view)
  'settings.domain.notAnswering': 'Ο διακομιστής δεν απαντά αυτή τη στιγμή· η κάρτα συνεχίζει να ρωτά.',
  'settings.domain.flyUnavailable': 'Το Fly.io δεν απάντησε, οπότε η κατάσταση παρακάτω μπορεί να είναι παλιά. Η κάρτα συνεχίζει να ρωτά.',
  'settings.domain.flyChanged':
    'Το Fly.io απάντησε με τρόπο που αυτός ο διακομιστής δεν γνωρίζει, οπότε η κάρτα δεν μπορεί να προσθέσει ή να διαγράψει πιστοποιητικά τώρα. Ένας τομέας που λειτουργεί συνεχίζει να λειτουργεί (δες το εγχειρίδιο λειτουργίας).',
};
export default messages;
