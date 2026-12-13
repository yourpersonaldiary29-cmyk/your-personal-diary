/** el - server messages. Keys are prefixed 'server.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Generic errors (server/src/errors.ts, middleware/error.ts, middleware/access.ts) ------------
  'server.error.notFound': 'Δεν βρέθηκε: {what}',
  'server.error.notFound.item': 'το στοιχείο που ζητήθηκε',
  'server.error.notFound.route': 'η διαδρομή που ζητήθηκε',
  'server.error.unauthorized': 'Συνδέσου για να συνεχίσεις',
  'server.error.sessionExpired': 'Η συνεδρία σου έληξε. Συνδέσου ξανά.',
  'server.error.wrongPassword': 'Το όνομα χρήστη ή ο κωδικός πρόσβασης είναι λανθασμένα.',
  'server.error.usernameTaken': 'Σφάλμα: Αυτό το όνομα χρήστη χρησιμοποιείται ήδη. Επίλεξε άλλο.',
  'server.error.forbidden': 'Αυτή η ενέργεια δεν επιτρέπεται',
  'server.error.lanDisabled':
    'Η πρόσβαση δικτύου είναι ανενεργή. Στον υπολογιστή, ενεργοποίησε την «Πρόσβαση από το κινητό στο οικιακό δίκτυο» στις Ρυθμίσεις > Απόρρητο.',
  'server.error.db': 'Σφάλμα βάσης δεδομένων: {message}',
  'server.error.crypto': 'Σφάλμα κρυπτογράφησης: {message}',
  'server.error.io': 'Σφάλμα αρχείου: {message}',
  'server.error.backup': 'Σφάλμα αντιγράφου ασφαλείας: {message}',
  'server.error.export': 'Σφάλμα εξαγωγής: {message}',
  'server.error.badJson': 'Το σώμα του αιτήματος δεν είναι έγκυρο JSON',
  'server.error.bodyTooLarge': 'Το αίτημα είναι πολύ μεγάλο',
  'server.error.internal': 'Παρουσιάστηκε εσωτερικό σφάλμα. Δοκίμασε ξανά.',
  'server.error.notImplemented': 'Η λειτουργική μονάδα «{name}» δεν έχει υλοποιηθεί ακόμη',
  'server.error.tooManyAttempts': 'Πάρα πολλές προσπάθειες. Δοκίμασε ξανά σε ένα λεπτό.',

  // LAN guard HTML page (middleware/access.ts) ------------------------------------------------
  'server.lan.pageTitle': 'Η πρόσβαση είναι ανενεργή',
  'server.lan.heading': 'Η πρόσβαση δικτύου είναι ανενεργή',
  'server.lan.body':
    'Για να συνδεθείς από το κινητό, ενεργοποίησε στον υπολογιστή την «Πρόσβαση από το κινητό στο οικιακό δίκτυο» στις Ρυθμίσεις > Απόρρητο.',
  'server.lan.notOwner': 'Μόνο ο λογαριασμός που κατέχει αυτόν τον υπολογιστή (ο πρώτος που δημιουργήθηκε σε αυτόν) μπορεί να ενεργοποιήσει ή να απενεργοποιήσει την πρόσβαση από το κινητό.',
  'server.noUi.heading': 'Ο τοπικός διακομιστής λειτουργεί',
  'server.noUi.body': 'Τα αρχεία της διεπαφής δεν βρέθηκαν. Εκτέλεσε {command} στον φάκελο του έργου.',
  'server.remote.detail.timeout': 'καμία απάντηση μέσα σε {seconds} δευτερόλεπτα',
  'server.remote.detail.unreadable': 'ο διακομιστής έστειλε μη αναγνώσιμη απάντηση (HTTP {status})',

  // Accounts and sessions (routes/auth.ts, security/*.ts) --------------------------------------
  'server.auth.accountsLocalOnly': 'Η λίστα χρηστών είναι διαθέσιμη μόνο στον ίδιο τον υπολογιστή',
  'server.auth.guestNotAllowed': 'Αυτό δεν είναι διαθέσιμο στη λειτουργία περιήγησης. Δημιούργησε λογαριασμό για να το χρησιμοποιήσεις.',
  'server.auth.passwordRequired': 'Πληκτρολόγησε κωδικό πρόσβασης',
  'server.auth.currentPasswordRequired': 'Πληκτρολόγησε τον τρέχοντα κωδικό πρόσβασης',
  'server.auth.newPasswordRequired': 'Πληκτρολόγησε νέο κωδικό πρόσβασης',
  'server.auth.confirmMismatchNew': 'Η επιβεβαίωση δεν ταιριάζει με τον νέο κωδικό πρόσβασης',
  'server.auth.confirmMismatch': 'Η επιβεβαίωση δεν ταιριάζει με τον κωδικό πρόσβασης',
  'server.auth.sessionNotFound': 'η συνεδρία που ζητήθηκε',
  'server.auth.passwordRequiredToDelete': 'Πληκτρολόγησε τον κωδικό πρόσβασης για να διαγράψεις τον λογαριασμό',
  'server.auth.emailTaken': 'Σφάλμα: Αυτή η διεύθυνση e-mail είναι ήδη καταχωρισμένη.',
  'server.auth.wrongCurrentPassword': 'Ο τρέχων κωδικός πρόσβασης είναι λανθασμένος.',
  'server.auth.sessionLocked': 'Το ημερολόγιο είναι κλειδωμένο. Γράψε τον κωδικό σου για να συνεχίσεις.',
  'server.auth.defaultDeviceName': 'Συσκευή',
  'server.auth.firstNameRequired': 'Συμπλήρωσε όνομα',
  'server.auth.lastNameRequired': 'Συμπλήρωσε επώνυμο',
  'server.auth.firstNameTooLong': 'Το όνομα είναι πολύ μεγάλο (έως {max} χαρακτήρες)',
  'server.auth.lastNameTooLong': 'Το επώνυμο είναι πολύ μεγάλο (έως {max} χαρακτήρες)',
  'server.auth.emailRequired': 'Συμπλήρωσε διεύθυνση e-mail',
  'server.auth.emailTooLong': 'Η διεύθυνση e-mail είναι πολύ μεγάλη (έως {max} χαρακτήρες)',
  'server.auth.emailInvalid': 'Η διεύθυνση e-mail δεν είναι έγκυρη',
  'server.auth.usernameRequired': 'Συμπλήρωσε όνομα χρήστη',
  'server.auth.usernameInvalid':
    'Το όνομα χρήστη πρέπει να έχει από 3 έως 32 χαρακτήρες: γράμματα, ψηφία, τελεία, παύλα ή κάτω παύλα',
  'server.auth.loginIdentifierRequired': 'Συμπλήρωσε όνομα χρήστη ή διεύθυνση e-mail',
  'server.auth.passwordTooShort': 'Ο κωδικός πρόσβασης πρέπει να έχει τουλάχιστον {min} χαρακτήρες',
  'server.auth.passwordTooLong': 'Ο κωδικός πρόσβασης είναι πολύ μεγάλος',
  'server.auth.passwordNeedsLettersAndDigits': 'Ο κωδικός πρόσβασης πρέπει να συνδυάζει γράμματα και ψηφία',
  'server.auth.newPasswordSameAsCurrent': 'Ο νέος κωδικός πρόσβασης είναι ίδιος με τον τρέχοντα',
  'server.auth.diaryFileExists': 'Υπάρχει ήδη αρχείο ημερολογίου για τον νέο λογαριασμό',
  'server.auth.accountIdExists': 'Το αναγνωριστικό λογαριασμού υπάρχει ήδη',
  'server.auth.accountNotFound': 'ο λογαριασμός',
  'server.auth.accountsFileUnreadable': 'Δεν ήταν δυνατή η ανάγνωση του αρχείου λογαριασμών',
  'server.auth.accountsFileCorrupt': 'Το αρχείο λογαριασμών είναι κατεστραμμένο',
  'server.auth.accountsFileUnwritable': 'Δεν ήταν δυνατή η αποθήκευση του αρχείου λογαριασμών',
  'server.auth.sessionsFileUnreadable': 'Δεν ήταν δυνατή η ανάγνωση του αρχείου συνεδριών',
  'server.auth.sessionsFileUnwritable': 'Δεν ήταν δυνατή η αποθήκευση του αρχείου συνεδριών',
  'server.auth.profileNothingToUpdate': 'Δεν υπάρχει τίποτα για ενημέρωση: στείλε όνομα, επώνυμο ή διεύθυνση e-mail',

  // Encryption (security/container.ts, device-key.ts, kdf.ts, vault.ts) -------------------------
  'server.crypto.wrongPasswordOrCorrupt': 'Ο κωδικός πρόσβασης είναι λανθασμένος ή το αρχείο είναι κατεστραμμένο.',
  'server.crypto.fileTooShort': 'Το αρχείο είναι πολύ μικρό για να είναι κρυπτογραφημένο αρχείο ημερολογίου',
  'server.crypto.badMagic': 'Το αρχείο δεν είναι κρυπτογραφημένο αρχείο ημερολογίου (λανθασμένη υπογραφή)',
  'server.crypto.unsupportedVersion': 'Μη υποστηριζόμενη έκδοση αρχείου ({version})',
  'server.crypto.unsupportedFileKdf': 'Οι παράμετροι κρυπτογράφησης του αρχείου δεν υποστηρίζονται',
  'server.crypto.badKeyLength': 'Το κλειδί κρυπτογράφησης έχει μη έγκυρο μήκος',
  'server.crypto.badSaltLength': 'Το salt έχει μη έγκυρο μήκος',
  'server.crypto.unsupportedKdf': 'Οι παράμετροι παραγωγής κλειδιού δεν υποστηρίζονται',
  'server.crypto.corruptOrWrongKey': 'Το αρχείο είναι κατεστραμμένο ή το κλειδί δεν αντιστοιχεί σε αυτό',
  'server.crypto.deviceKeyUnreadable': 'Δεν ήταν δυνατή η ανάγνωση του κλειδιού της συσκευής',
  'server.crypto.deviceKeyUncreatable': 'Δεν ήταν δυνατή η δημιουργία του κλειδιού της συσκευής',
  'server.crypto.badWrapKeyLength': 'Το κλειδί προς περιτύλιξη έχει μη έγκυρο μήκος',
  'server.crypto.badDeviceKeyLength': 'Το κλειδί της συσκευής έχει μη έγκυρο μήκος',
  'server.crypto.badWrappedKey': 'Το περιτυλιγμένο κλειδί δεν είναι έγκυρο',
  'server.crypto.unwrapFailed': 'Δεν ήταν δυνατό το άνοιγμα του κλειδιού που είναι αποθηκευμένο σε αυτή τη συσκευή',
  'server.crypto.derivationFailed': 'Η παραγωγή του κλειδιού απέτυχε',
  'server.crypto.badSecretLength': 'Το παραγόμενο μυστικό έχει μη έγκυρο μήκος',
  'server.crypto.badAccountSalt': 'Το salt του λογαριασμού δεν είναι έγκυρο',
  'server.crypto.badDiaryKeyLength': 'Το κλειδί του ημερολογίου έχει μη έγκυρο μήκος',

  // Diary file (security/vault.ts) ------------------------------------------------------------
  'server.vault.corruptContent': 'Το αρχείο του ημερολογίου άνοιξε, αλλά το περιεχόμενό του είναι κατεστραμμένο',
  'server.vault.fileExists': 'Υπάρχει ήδη αρχείο ημερολογίου με αυτό το όνομα',
  'server.vault.fileNotFound': 'Το αρχείο του ημερολογίου δεν βρέθηκε',
  'server.vault.writeFailed': 'Δεν ήταν δυνατή η εγγραφή του αρχείου του ημερολογίου',
  'server.vault.replaceFailed': 'Δεν ήταν δυνατή η αντικατάσταση του αρχείου του ημερολογίου',
  'server.vault.deleteFailed': 'Δεν ήταν δυνατή η διαγραφή του αρχείου του ημερολογίου',
  'server.vault.newerVersion': 'Αυτό το ημερολόγιο γράφτηκε με νεότερη έκδοση του Your Personal Diary. Ενημέρωσε την εφαρμογή.',

  // Backup and restore (backup/backup.ts, routes/backup.ts) ------------------------------------
  'server.backup.badPassword': 'Ο κωδικός του αντιγράφου ασφαλείας δεν είναι έγκυρος',
  'server.backup.passwordRequired': 'Πληκτρολόγησε τον κωδικό του αντιγράφου ασφαλείας',
  'server.backup.tooLarge': 'Το αρχείο είναι πολύ μεγάλο (πάνω από {max})',
  'server.backup.notBackupFile': 'Το αρχείο δεν είναι αντίγραφο ασφαλείας του «{appName}»',
  'server.backup.corruptDb': 'Το αρχείο αντιγράφου ασφαλείας είναι κατεστραμμένο (ο έλεγχος ακεραιότητας της βάσης δεδομένων απέτυχε)',
  'server.backup.notDiaryDb': 'Το αρχείο αντιγράφου ασφαλείας δεν περιέχει βάση δεδομένων ημερολογίου',
  'server.backup.pathLocalOnly': 'Η ανάγνωση αρχείου από διαδρομή είναι δυνατή μόνο στον ίδιο τον υπολογιστή',
  'server.backup.srcPathAbsolute': 'Η διαδρομή του αρχείου πρέπει να είναι απόλυτη',
  'server.backup.fileNotFound': 'Το αρχείο αντιγράφου ασφαλείας δεν βρέθηκε',
  'server.backup.notAFile': 'Η επιλεγμένη διαδρομή δεν είναι αρχείο',
  'server.backup.readFailed': 'Δεν ήταν δυνατή η ανάγνωση του αρχείου αντιγράφου ασφαλείας',
  'server.backup.badBase64': 'Το περιεχόμενο του αρχείου δεν είναι έγκυρο Base64',
  'server.backup.emptyFile': 'Το αρχείο είναι κενό',
  'server.backup.chooseFile': 'Επίλεξε ένα αρχείο αντιγράφου ασφαλείας',
  'server.backup.destDirMissing': 'Ο φάκελος που επιλέχθηκε για το αντίγραφο ασφαλείας δεν υπάρχει',
  'server.backup.writeFailed': 'Δεν ήταν δυνατή η εγγραφή του αρχείου αντιγράφου ασφαλείας στην επιλεγμένη θέση',
  'server.backup.saveLocalOnly': 'Η αποθήκευση αντιγράφου ασφαλείας σε διαδρομή είναι δυνατή μόνο στον ίδιο τον υπολογιστή',
  'server.backup.destPathAbsolute': 'Η διαδρομή προορισμού πρέπει να είναι απόλυτη',
  'server.backup.newerVersion': 'Αυτό το αντίγραφο ασφαλείας δημιουργήθηκε με νεότερη έκδοση του Your Personal Diary. Ενημέρωσε την εφαρμογή.',
  'server.backup.inspect.tooLarge': 'Το αρχείο είναι πολύ μεγάλο ({size})· το μέγιστο μέγεθος για επαναφορά είναι {max}.',
  'server.backup.inspect.notBackup': 'Το αρχείο δεν είναι αντίγραφο ασφαλείας του «{appName}».',
  'server.backup.inspect.valid':
    'Κρυπτογραφημένο αρχείο αντιγράφου ασφαλείας του «{appName}» (έκδοση {version}), {size}. Για την επαναφορά χρειάζεται ο κωδικός με τον οποίο δημιουργήθηκε το αντίγραφο.',
  'server.backup.inspect.corrupt': 'Το αρχείο είναι κατεστραμμένο και δεν μπορεί να διαβαστεί.',

  // Export route (routes/export.ts) -----------------------------------------------------------
  'server.export.saveFailed': 'Δεν ήταν δυνατή η αποθήκευση του αρχείου εξαγωγής στην επιλεγμένη διαδρομή',
  'server.export.saveLocalOnly':
    'Η αποθήκευση σε αρχείο στον υπολογιστή είναι δυνατή μόνο από τον ίδιο τον υπολογιστή. Στο κινητό, κάνε λήψη του αρχείου.',

  // Export files: labels and templates shared by TXT / PDF (export/format.ts) --------------------
  'server.export.label.date': 'Ημερομηνία',
  'server.export.label.time': 'Ώρα',
  'server.export.label.title': 'Τίτλος',
  'server.export.label.mood': 'Διάθεση',
  'server.export.label.energy': 'Ενέργεια',
  'server.export.label.stress': 'Άγχος',
  'server.export.label.sleepQuality': 'Ποιότητα ύπνου',
  'server.export.label.sleepHours': 'Ώρες ύπνου',
  'server.export.label.emotions': 'Συναισθήματα',
  'server.export.label.exercise': 'Άσκηση',
  'server.export.label.events': 'Γεγονότα',
  'server.export.label.people': 'Άτομα',
  'server.export.label.location': 'Τοποθεσία',
  'server.export.label.notes': 'Σημειώσεις',
  'server.export.label.tags': 'Ετικέτες',
  'server.export.label.habits': 'Συνήθειες',
  'server.export.label.name': 'Όνομα',
  'server.export.label.range': 'Διάστημα',
  'server.export.label.exportedAt': 'Ημερομηνία εξαγωγής',
  'server.export.label.entryCount': 'Αριθμός καταχωρίσεων',
  // Calendar events (the calendar's own records, NOT the entry field "events"): TXT section heading and PDF appendix title
  'server.export.label.calendarEvents': 'Συμβάντα του μηνιαίου ημερολογίου',
  // {when} = one of the calendar.event.reminder.* choices ("A day before")
  'server.export.label.calendarEventReminder': 'Υπενθύμιση: {when}',
  'server.export.field': '{label}: {value}',
  'server.export.listSeparator': ', ',
  'server.export.nameWithUsername': '{name} ({username})',
  'server.export.dateWithWeekday': '{date} ({weekday})',
  'server.export.dateTimeLine': '{date}  {time}',
  'server.export.ratingsLine': '{mood} | {energy} | {stress} | {sleepQuality} | {sleepHours}',
  'server.export.ratingOutOf10': '{value}/10',
  'server.export.minutes': '{count, plural, one {# λεπτό} other {# λεπτά}}',
  'server.export.withType': '{value} ({type})',
  'server.export.valueWithUnit': '{value} {unit}',
  'server.export.range.all': 'Όλο το διάστημα',
  'server.export.range.both': '{from} - {to}',
  'server.export.range.fromOnly': 'Από {from} έως σήμερα',
  'server.export.range.toOnly': 'Από την αρχή έως {to}',
  'server.export.noEntries': 'Δεν υπάρχουν καταχωρίσεις στο επιλεγμένο διάστημα',
  'server.export.noHabits': 'Δεν έχουν οριστεί συνήθειες',
  'server.export.noLogs': 'Δεν υπάρχουν καταγραφές στο επιλεγμένο διάστημα',
  'server.export.habitTarget.daily': 'Στόχος: {value} την ημέρα',
  'server.export.habitTarget.weekly': 'Στόχος: {value} την εβδομάδα',
  'server.export.habitHeading': '{name} ({target})',
  'server.export.habitHeading.archived': '{name} ({target}) - Αρχειοθετημένη',
  'server.export.habitLog': '{date}: {value}',
  'server.export.habitLog.completed': '{line} (Ολοκληρώθηκε)',
  'server.export.habitLog.note': '{line} - {note}',
  'server.export.entryHeading': '{date} | {time}',
  'server.export.entryHeading.titled': '{date} | {time} | {title}',
  'server.export.pageOfTotal': 'Σελίδα {page} από {total}',
  'server.export.pdfSubject': 'Εξαγωγή ημερολογίου',
  'server.export.fontFallbackNote':
    'Σημείωση: η γραμματοσειρά συστήματος για τη γλώσσα {language} δεν βρέθηκε σε αυτόν τον υπολογιστή, γι’ αυτό ορισμένοι χαρακτήρες μπορεί να εμφανίζονται ως τετράγωνα.',

  // CSV header row (export/csv.ts) ---------------------------------------------------------------
  'server.export.csv.date': 'Ημερομηνία',
  'server.export.csv.time': 'Ώρα',
  'server.export.csv.title': 'Τίτλος',
  'server.export.csv.mood': 'Διάθεση',
  'server.export.csv.emotions': 'Συναισθήματα',
  'server.export.csv.energy': 'Ενέργεια',
  'server.export.csv.stress': 'Άγχος',
  'server.export.csv.sleepQuality': 'Ποιότητα ύπνου',
  'server.export.csv.sleepHours': 'Ώρες ύπνου',
  'server.export.csv.exerciseMinutes': 'Λεπτά άσκησης',
  'server.export.csv.exerciseType': 'Είδος άσκησης',
  'server.export.csv.events': 'Γεγονότα',
  'server.export.csv.people': 'Άτομα',
  'server.export.csv.location': 'Τοποθεσία',
  'server.export.csv.notes': 'Σημειώσεις',
  'server.export.csv.tags': 'Ετικέτες',
  'server.export.csv.body': 'Κείμενο',

  // Export validation and failures (export/index.ts, export/pdf.ts) ------------------------------
  'server.export.error.bodyMissing': 'Το σώμα του αιτήματος λείπει ή δεν είναι έγκυρο',
  'server.export.error.formatUnsupported': 'Η μορφή εξαγωγής δεν υποστηρίζεται. Επίλεξε txt, csv, json ή pdf',
  'server.export.error.formatUnsupportedNamed': 'Η μορφή εξαγωγής δεν υποστηρίζεται: {format}',
  'server.export.error.fromInvalid': 'Η ημερομηνία έναρξης δεν είναι έγκυρη (απαιτείται η μορφή ΕΕΕΕ-ΜΜ-ΗΗ)',
  'server.export.error.toInvalid': 'Η ημερομηνία λήξης δεν είναι έγκυρη (απαιτείται η μορφή ΕΕΕΕ-ΜΜ-ΗΗ)',
  'server.export.error.fromAfterTo': 'Η ημερομηνία έναρξης είναι μεταγενέστερη από την ημερομηνία λήξης',
  'server.export.error.includeHabitsBoolean': 'Το πεδίο «συμπερίληψη συνηθειών» πρέπει να είναι αληθές ή ψευδές',
  'server.export.error.destPathAbsolute': 'Η διαδρομή προορισμού πρέπει να είναι πλήρης (απόλυτη)',
  'server.export.error.invalidValue': 'Μη έγκυρη τιμή',
  'server.export.error.fontMissing':
    'Η γραμματοσειρά DejaVu Sans που χρειάζεται για τη δημιουργία του PDF δεν βρέθηκε στον φάκελο της εφαρμογής',
  'server.export.error.fontUnreadable':
    'Το αρχείο γραμματοσειράς που χρειάζεται για τη δημιουργία του PDF δεν βρέθηκε ή δεν ήταν δυνατή η ανάγνωσή του',
  'server.export.error.pdfFailed': 'Η δημιουργία του αρχείου PDF απέτυχε',

  // Server settings (routes/server.ts) --------------------------------------------------------
  'server.server.settingsLocalOnly': 'Οι ρυθμίσεις του διακομιστή αλλάζουν μόνο από τον ίδιο τον υπολογιστή',
  // Remote access (routes/server.ts, remote/*.ts, middleware/access.ts) -----------------------
  'server.remote.localOnly': 'Η απομακρυσμένη πρόσβαση ρυθμίζεται μόνο στον ίδιο τον υπολογιστή',
  'server.remote.unavailable': 'Η απομακρυσμένη πρόσβαση δεν είναι διαθέσιμη αυτή τη στιγμή',
  'server.remote.notEnabled': 'Η απομακρυσμένη πρόσβαση είναι ανενεργή. Ενεργοποίησέ την πρώτα.',
  'server.remote.badBody': 'Οι ρυθμίσεις απομακρυσμένης πρόσβασης δεν είναι έγκυρες',
  'server.remote.mustBeBoolean': 'Αυτή η ρύθμιση πρέπει να είναι ενεργή ή ανενεργή',
  'server.remote.hostnameRequired': 'Πληκτρολόγησε το όνομά σου στο DuckDNS (για παράδειγμα yourpersonaldiary.duckdns.org)',
  'server.remote.hostnameInvalid': 'Αυτό δεν είναι όνομα DuckDNS. Πληκτρολόγησε ένα όνομα όπως yourpersonaldiary.duckdns.org',
  'server.remote.tokenRequired': 'Πληκτρολόγησε το token σου από το DuckDNS',
  'server.remote.tokenInvalid':
    'Το token του DuckDNS δεν είναι έγκυρο. Αντίγραψέ το από το duckdns.org (μοιάζει με 8-4-4-4-12 γράμματα και ψηφία).',
  'server.remote.portInvalid': 'Η θύρα πρέπει να είναι ακέραιος αριθμός από {min} έως {max}',
  'server.remote.notOwner': 'Μόνο ο λογαριασμός που ρύθμισε την απομακρυσμένη πρόσβαση μπορεί να τη δει ή να την αλλάξει.',
  'server.remote.passwordRequired': 'Πληκτρολόγησε τον κωδικό του λογαριασμού σου για να αλλάξεις τις ρυθμίσεις απομακρυσμένης πρόσβασης.',
  'server.remote.wrongPassword': 'Ο κωδικός πρόσβασης είναι λανθασμένος.',
  'server.remote.loginLocked':
    'Πάρα πολλές αποτυχημένες προσπάθειες σύνδεσης σε αυτόν τον λογαριασμό. Δοκίμασε ξανά σε {minutes, plural, one {# λεπτό} other {# λεπτά}}.',
  'server.remote.registerRemote':
    'Δεν μπορούν να δημιουργηθούν νέοι λογαριασμοί μέσω διαδικτύου. Δημιούργησε τον λογαριασμό στον υπολογιστή όπου τρέχει το ημερολόγιο και μετά συνδέσου εδώ.',
  'server.remote.misdirected.title': 'Άγνωστη διεύθυνση',
  'server.remote.misdirected.body':
    'Αυτός ο διακομιστής δεν απαντά σε αυτή τη διεύθυνση. Χρησιμοποίησε τη διεύθυνση του ημερολογίου που εμφανίζεται στις Ρυθμίσεις του υπολογιστή σου.',

  'server.remote.step.duckdns.idle': 'Διεύθυνση DuckDNS: δεν έχει ενημερωθεί ακόμη',
  'server.remote.step.duckdns.running': 'Ενημέρωση του {hostname} στο DuckDNS…',
  'server.remote.step.duckdns.ok': 'Το {hostname} δείχνει στη διεύθυνση {ip}',
  'server.remote.step.duckdns.okNoIp': 'Το {hostname} ενημερώθηκε στο DuckDNS',
  'server.remote.step.duckdns.rejected': 'Το DuckDNS απέρριψε την ενημέρωση του {hostname}. Έλεγξε το όνομα και το token.',
  'server.remote.step.duckdns.failed': 'Δεν ήταν δυνατή η επικοινωνία με το DuckDNS ({detail}). Έλεγξε τη σύνδεση στο διαδίκτυο.',
  'server.remote.step.certificate.idle': 'Πιστοποιητικό: δεν έχει ζητηθεί ακόμη',
  'server.remote.step.certificate.checking': 'Προετοιμασία του αιτήματος πιστοποιητικού…',
  'server.remote.step.certificate.account': 'Σύνδεση με το Let’s Encrypt…',
  'server.remote.step.certificate.order': 'Αίτηση πιστοποιητικού για το {hostname}…',
  'server.remote.step.certificate.publishTxt': 'Δημοσίευση της απόδειξης κυριότητας στο DuckDNS…',
  'server.remote.step.certificate.waitDns': 'Αναμονή για να εμφανιστεί η απόδειξη στο DNS (έως 2 λεπτά)…',
  'server.remote.step.certificate.validating': 'Το Let’s Encrypt ελέγχει την απόδειξη…',
  'server.remote.step.certificate.finalizing': 'Δημιουργία του πιστοποιητικού…',
  'server.remote.step.certificate.downloading': 'Λήψη του πιστοποιητικού…',
  'server.remote.step.certificate.ok':
    'Το πιστοποιητικό ισχύει έως {date} ({days, plural, one {απομένει # ημέρα} other {απομένουν # ημέρες}})',
  'server.remote.step.certificate.okStaging':
    'Δοκιμαστικό πιστοποιητικό (Let’s Encrypt staging) που ισχύει έως {date} ({days, plural, one {απομένει # ημέρα} other {απομένουν # ημέρες}}). Τα προγράμματα περιήγησης θα εμφανίζουν προειδοποίηση.',
  'server.remote.step.certificate.txtFailed': 'Το DuckDNS δεν δέχτηκε την απόδειξη κυριότητας. Έλεγξε το token.',
  'server.remote.step.certificate.dnsTimeout': 'Η απόδειξη κυριότητας δεν εμφανίστηκε στο DNS μέσα σε 2 λεπτά.',
  'server.remote.step.certificate.rejected': 'Το Let’s Encrypt δεν εξέδωσε το πιστοποιητικό: {detail}',
  'server.remote.step.certificate.rateLimited': 'Το Let’s Encrypt ζητά αναμονή πριν από το επόμενο αίτημα: {detail}',
  'server.remote.step.certificate.unreachable': 'Δεν ήταν δυνατή η επικοινωνία με το Let’s Encrypt ({detail})',
  'server.remote.step.certificate.timeout': 'Το Let’s Encrypt δεν ολοκλήρωσε εγκαίρως',
  'server.remote.step.certificate.expired':
    'Το πιστοποιητικό έληξε στις {date}. Το HTTPS παραμένει κλειστό μέχρι να εκδοθεί νέο πιστοποιητικό.',
  'server.remote.step.listener.idle': 'HTTPS: αναμονή για το πιστοποιητικό',
  'server.remote.step.listener.ok': 'Το HTTPS ακούει στη θύρα {port}',
  'server.remote.step.listener.okFallback': 'Η θύρα {wanted} είναι κατειλημμένη σε αυτόν τον υπολογιστή, γι’ αυτό το HTTPS ακούει στη θύρα {port}',
  'server.remote.step.listener.failed': 'Το HTTPS δεν μπόρεσε να ακούσει στη θύρα {port} ({detail})',
  'server.remote.step.upnp.idle': 'Θύρα δρομολογητή: αναμονή για το HTTPS',
  'server.remote.step.upnp.off':
    'Το αυτόματο άνοιγμα θύρας είναι ανενεργό. Στον δρομολογητή, προώθησε τη θύρα {publicPort} (TCP) σε αυτόν τον υπολογιστή ({lanIp}), θύρα {port}.',
  'server.remote.step.upnp.running': 'Αίτημα προς τον δρομολογητή για άνοιγμα της θύρας (UPnP)…',
  'server.remote.step.upnp.ok': 'Ο δρομολογητής προωθεί τη θύρα {publicPort} σε αυτόν τον υπολογιστή ({lanIp}, θύρα {port})',
  'server.remote.step.upnp.notFound':
    'Κανένας δρομολογητής δεν απάντησε (UPnP). Χρειάζεται χειροκίνητη προώθηση: προώθησε τη θύρα {publicPort} (TCP) σε αυτόν τον υπολογιστή ({lanIp}), θύρα {port}.',
  'server.remote.step.upnp.conflict':
    'Η θύρα {publicPort} στον δρομολογητή χρησιμοποιείται ήδη από άλλη συσκευή ({client}). Χρειάζεται χειροκίνητη προώθηση: προώθησε τη θύρα {publicPort} (TCP) στο {lanIp}, θύρα {port}.',
  'server.remote.step.upnp.failed':
    'Ο δρομολογητής δεν άνοιξε τη θύρα ({detail}). Χρειάζεται χειροκίνητη προώθηση: προώθησε τη θύρα {publicPort} (TCP) στο {lanIp}, θύρα {port}.',
  'server.remote.step.upnp.cgnat':
    'Η διαδικτυακή διεύθυνση του δρομολογητή ({ip}) μοιράζεται από τον πάροχό σου, γι’ αυτό οι συνδέσεις από το διαδίκτυο δεν μπορούν να φτάσουν σε αυτόν. Ζήτησε από τον πάροχο δημόσια διεύθυνση IP.',

  'server.remote.test.duckdns.ok': 'Το DuckDNS δέχτηκε το token· το {hostname} δείχνει στη διεύθυνση {ip}',
  'server.remote.test.duckdns.okNoIp': 'Το DuckDNS δέχτηκε το token για το {hostname}',
  'server.remote.test.duckdns.rejected': 'Το DuckDNS απέρριψε το token ή το όνομα {hostname}',
  'server.remote.test.duckdns.failed': 'Δεν ήταν δυνατή η επικοινωνία με το DuckDNS ({detail})',
  'server.remote.test.upnp.off': 'Το αυτόματο άνοιγμα θύρας είναι ανενεργό',
  'server.remote.test.upnp.notFound': 'Δεν βρέθηκε δρομολογητής UPnP – η θύρα πρέπει να προωθηθεί χειροκίνητα στον δρομολογητή',
  'server.remote.test.upnp.ok': 'Βρέθηκε δρομολογητής (UPnP)· η διαδικτυακή του διεύθυνση είναι {ip}',
  'server.remote.test.upnp.okNoIp': 'Βρέθηκε δρομολογητής (UPnP)',
  'server.remote.test.upnp.cgnat':
    'Η διαδικτυακή διεύθυνση του δρομολογητή ({ip}) μοιράζεται από τον πάροχό σου· οι συνδέσεις από το διαδίκτυο δεν μπορούν να φτάσουν σε αυτόν',
  'server.remote.test.upnp.failed': 'Δεν ήταν δυνατή η επικοινωνία με τον δρομολογητή ({detail})',
  'server.remote.test.dns.ok': 'Το {hostname} αντιστοιχεί στο {ip}, τη διεύθυνση αυτού του δικτύου',
  'server.remote.test.dns.resolved': 'Το {hostname} αντιστοιχεί στο {resolved}',
  'server.remote.test.dns.mismatch':
    'Το {hostname} αντιστοιχεί στο {resolved}, αλλά η διεύθυνση αυτού του δικτύου είναι {ip}. Οι αλλαγές στο DNS μπορεί να χρειαστούν λίγα λεπτά.',
  'server.remote.test.dns.failed': 'Δεν ήταν δυνατή η αναζήτηση του {hostname} ({detail})',
  'server.remote.test.https.ok': 'Το HTTPS ακούει στη θύρα {port}',
  'server.remote.test.https.notListening': 'Το HTTPS δεν ακούει ακόμη',
  'server.remote.test.https.off': 'Η απομακρυσμένη πρόσβαση είναι ανενεργή, γι’ αυτό το HTTPS δεν ακούει',

  // App settings (routes/settings.ts, db/settings-repo.ts) --------------------------------------
  'server.settings.encryptionSummary':
    'Το ημερολόγιο αποθηκεύεται ως ένα ενιαίο κρυπτογραφημένο αρχείο (.mpd). Το κλειδί παράγεται από τον κωδικό πρόσβασης με scrypt ' +
    '(N=32768, r=8, p=1, τυχαίο salt 16 byte) και το περιεχόμενο κρυπτογραφείται με AES-256-GCM, με τυχαίο nonce σε κάθε αποθήκευση ' +
    'και ετικέτα ταυτοποίησης 16 byte. Ούτε ο κωδικός ούτε το κλειδί αποθηκεύονται πουθενά, οπότε χωρίς τον κωδικό δεν υπάρχει τρόπος να διαβαστεί το αρχείο.',
  'server.settings.daysRange': 'Ο αριθμός ημερών πρέπει να είναι ακέραιος από {min} έως {max}',
  'server.settings.autoLockRange': 'Ο χρόνος αυτόματου κλειδώματος πρέπει να είναι ακέραιος από 0 έως 1440 λεπτά',
  'server.settings.mustBeBoolean': 'Η τιμή πρέπει να είναι ναι ή όχι',
  'server.settings.themeInvalid': 'Το θέμα πρέπει να είναι ένα από τα εξής: system, light, dark, high-contrast',
  'server.settings.fontScaleRange': 'Το μέγεθος γραμματοσειράς πρέπει να είναι αριθμός από 0,75 έως 2',
  'server.settings.firstDayOfWeekInvalid': 'Η πρώτη ημέρα της εβδομάδας πρέπει να είναι 0 (Κυριακή) ή 1 (Δευτέρα)',
  'server.settings.defaultPeriodInvalid': 'Το προεπιλεγμένο διάστημα δεν είναι έγκυρο',
  'server.settings.languageUnsupported': 'Μη υποστηριζόμενη γλώσσα',
  'server.settings.calendarExtrasObject': 'Οι ρυθμίσεις του ημερολογίου πρέπει να είναι αντικείμενο με τιμές ναι/όχι',
  'server.settings.calendarFlagBoolean': 'Η τιμή του {flag} πρέπει να είναι ναι ή όχι',
  'server.settings.unknownSetting': 'Άγνωστη ρύθμιση',
  'server.settings.bodyObject': 'Το σώμα του αιτήματος πρέπει να είναι αντικείμενο ρυθμίσεων',
  'server.settings.metaKeyMissing': 'Λείπει το κλειδί μεταδεδομένων',

  // Demo data (db/seed.ts) -------------------------------------------------------------------
  'server.seed.seedInteger': 'Η τιμή seed πρέπει να είναι ακέραιος αριθμός',
  'server.seed.diaryNotEmpty':
    'Τα δειγματικά δεδομένα δημιουργούνται μόνο όταν το ημερολόγιο είναι άδειο (χωρίς καταχωρίσεις και χωρίς συνήθειες)',

  // Statistics series labels and units (stats/series.ts) ---------------------------------------
  'server.metric.label.mood': 'Διάθεση',
  'server.metric.label.energy': 'Επίπεδο ενέργειας',
  'server.metric.label.stress': 'Επίπεδο άγχους',
  'server.metric.label.sleepHours': 'Ώρες ύπνου',
  'server.metric.label.sleepQuality': 'Ποιότητα ύπνου',
  'server.metric.label.exerciseMinutes': 'Λεπτά άσκησης',
  'server.metric.label.entries': 'Καταχωρίσεις ημερολογίου',
  'server.metric.unit.sleepHours': 'ώρες',
  'server.metric.unit.exerciseMinutes': 'λεπτά',
  'server.metric.unit.entries': 'καταχωρίσεις',

  // Diary entries (db/entries-repo.ts, routes/entries.ts) ---------------------------------------
  'server.entries.bodyObject': 'Το σώμα του αιτήματος πρέπει να είναι αντικείμενο καταχώρισης',
  'server.entries.fieldMustBeText': 'Το πεδίο «{label}» πρέπει να είναι κείμενο',
  'server.entries.fieldTooLong': 'Το πεδίο «{label}» είναι πολύ μεγάλο (έως {max} χαρακτήρες)',
  'server.entries.ratingRange': 'Το πεδίο «{label}» πρέπει να είναι ακέραιος αριθμός από 1 έως 10',
  'server.entries.sleepHoursRange': 'Οι ώρες ύπνου πρέπει να είναι αριθμός από 0 έως 24',
  'server.entries.exerciseMinutesRange': 'Τα λεπτά άσκησης πρέπει να είναι ακέραιος αριθμός από 0 έως 1440',
  'server.entries.fieldMustBeList': 'Το πεδίο «{label}» πρέπει να είναι λίστα',
  'server.entries.itemMustBeText': 'Κάθε στοιχείο στο πεδίο «{label}» πρέπει να είναι κείμενο',
  'server.entries.itemTooLong': 'Ένα στοιχείο στο πεδίο «{label}» είναι πολύ μεγάλο (έως {max} χαρακτήρες)',
  'server.entries.tooManyItems': 'Πάρα πολλά στοιχεία στο πεδίο «{label}» (έως {max})',
  'server.entries.badDate': 'Η ημερομηνία πρέπει να έχει τη μορφή ΕΕΕΕ-ΜΜ-ΗΗ',
  'server.entries.badTime': 'Η ώρα πρέπει να έχει τη μορφή ΩΩ:ΛΛ',
  'server.entries.unknownEmotion': 'Άγνωστο συναίσθημα: «{emotion}»',
  'server.entries.notFound': 'η καταχώριση του ημερολογίου',
  'server.entries.fromBadDate': 'Η ημερομηνία έναρξης πρέπει να έχει τη μορφή ΕΕΕΕ-ΜΜ-ΗΗ',
  'server.entries.toBadDate': 'Η ημερομηνία λήξης πρέπει να έχει τη μορφή ΕΕΕΕ-ΜΜ-ΗΗ',
  'server.entries.fieldInteger': 'Το πεδίο «{field}» πρέπει να είναι ακέραιος αριθμός',
  'server.entries.idPositiveInteger': 'Το αναγνωριστικό πρέπει να είναι θετικός ακέραιος αριθμός',
  'server.entries.paramInteger': 'Η παράμετρος «{name}» πρέπει να είναι ακέραιος αριθμός',
  'server.entries.paramBoolean': 'Η παράμετρος «{name}» πρέπει να είναι αληθής ή ψευδής',
  'server.entries.paramDate': 'Η παράμετρος «{name}» πρέπει να είναι ημερομηνία στη μορφή ΕΕΕΕ-ΜΜ-ΗΗ',
  'server.entries.field.title': 'τίτλος',
  'server.entries.field.body': 'κείμενο',
  'server.entries.field.mood': 'Διάθεση',
  'server.entries.field.energy': 'Επίπεδο ενέργειας',
  'server.entries.field.stress': 'Επίπεδο άγχους',
  'server.entries.field.sleepQuality': 'Ποιότητα ύπνου',
  'server.entries.field.exerciseType': 'είδος άσκησης',
  'server.entries.field.events': 'γεγονότα',
  'server.entries.field.people': 'άτομα',
  'server.entries.field.location': 'τοποθεσία',
  'server.entries.field.notes': 'σημειώσεις',
  'server.entries.field.tags': 'ετικέτες',
  'server.entries.field.emotions': 'συναισθήματα',

  // Habits (db/habits-repo.ts, routes/habits.ts) -----------------------------------------------
  'server.habits.bodyObject': 'Το σώμα του αιτήματος πρέπει να είναι αντικείμενο συνήθειας',
  'server.habits.logBodyObject': 'Το σώμα του αιτήματος πρέπει να είναι αντικείμενο καταγραφής συνήθειας',
  'server.habits.nameRequired': 'Γράψε ένα όνομα για τη συνήθεια',
  'server.habits.nameTooLong': 'Το όνομα της συνήθειας είναι πολύ μεγάλο (έως {max} χαρακτήρες)',
  'server.habits.descriptionText': 'Η περιγραφή πρέπει να είναι κείμενο',
  'server.habits.descriptionTooLong': 'Η περιγραφή είναι πολύ μεγάλη (έως {max} χαρακτήρες)',
  'server.habits.targetPositive': 'Ο στόχος πρέπει να είναι θετικός αριθμός',
  'server.habits.unitText': 'Η μονάδα πρέπει να είναι κείμενο',
  'server.habits.unitTooLong': 'Η μονάδα είναι πολύ μεγάλη (έως {max} χαρακτήρες)',
  'server.habits.frequencyInvalid': 'Η συχνότητα πρέπει να είναι καθημερινή ή εβδομαδιαία',
  'server.habits.reminderTimeFormat': 'Η ώρα υπενθύμισης πρέπει να έχει τη μορφή ΩΩ:ΛΛ',
  'server.habits.reminderEnabledBoolean': 'Ο διακόπτης υπενθύμισης πρέπει να είναι ναι ή όχι',
  'server.habits.reminderTimeRequired': 'Για να ενεργοποιήσεις υπενθύμιση, επίλεξε ώρα υπενθύμισης',
  'server.habits.habitIdInvalid': 'Το αναγνωριστικό της συνήθειας δεν είναι έγκυρο',
  'server.habits.valueRange': 'Η τιμή πρέπει να είναι μηδέν ή θετικός αριθμός',
  'server.habits.noteText': 'Η σημείωση πρέπει να είναι κείμενο',
  'server.habits.noteTooLong': 'Η σημείωση είναι πολύ μεγάλη (έως {max} χαρακτήρες)',
  'server.habits.notFound': 'η συνήθεια',
  'server.habits.idsRequired': 'Απαιτείται λίστα αναγνωριστικών',
  'server.habits.idsRequiredField': 'Πρέπει να σταλεί λίστα αναγνωριστικών στο πεδίο ids',
  'server.habits.idInvalid': 'Ένα αναγνωριστικό συνήθειας δεν είναι έγκυρο',
  'server.habits.idsDuplicate': 'Η λίστα αναγνωριστικών περιέχει διπλότυπα',
  'server.habits.idsUnknown': 'Η λίστα συνηθειών περιέχει αναγνωριστικό που δεν υπάρχει',
  'server.habits.logNotSaved': 'Η καταγραφή δεν αποθηκεύτηκε',
  'server.habits.logNotFound': 'η καταγραφή για αυτή την ημερομηνία',
  'server.habits.fromBeforeTo': 'Η ημερομηνία έναρξης πρέπει να είναι πριν από την ημερομηνία λήξης',
  'server.habits.nowFormat': 'Η παράμετρος «now» πρέπει να είναι ώρα στη μορφή ΩΩ:ΛΛ',
  'server.habits.archivedBoolean': 'Το πεδίο αρχειοθέτησης πρέπει να είναι ναι ή όχι',
  'server.habits.reminder': 'Υπενθύμιση: ήρθε η ώρα για «{habitName}»',

  // Calendar (routes/calendar.ts, stats/calendar.ts) -------------------------------------------
  'server.calendar.paramMissing': 'Λείπει η παράμετρος {label}',
  'server.calendar.paramInteger': 'Η παράμετρος {label} πρέπει να είναι ακέραιος αριθμός',
  'server.calendar.param.year': 'έτος',
  'server.calendar.param.month': 'μήνας',
  'server.calendar.fromMissing': 'Λείπει η ημερομηνία έναρξης (from)',
  'server.calendar.toMissing': 'Λείπει η ημερομηνία λήξης (to)',
  'server.calendar.yearRange': 'Το έτος πρέπει να είναι ακέραιος αριθμός από {min} έως {max}',
  'server.calendar.monthRange': 'Ο μήνας πρέπει να είναι ακέραιος αριθμός από 1 έως 12',
  'server.calendar.fromAfterTo': 'Η ημερομηνία έναρξης πρέπει να είναι ίδια με την ημερομηνία λήξης ή προγενέστερη',
  'server.calendar.rangeTooLong': 'Το διάστημα που ζητήθηκε είναι πολύ μεγάλο (έως {max} ημέρες)',

  // Calendar events (db/calendar-events-repo.ts, shared/calendar-events.ts) ----------------------
  'server.calendarEvents.bodyObject': 'Το σώμα του αιτήματος πρέπει να είναι αντικείμενο συμβάντος του μηνιαίου ημερολογίου',
  'server.calendarEvents.dateInvalid': 'Η ημερομηνία του συμβάντος δεν είναι έγκυρη',
  'server.calendarEvents.nameRequired': 'Γράψε ένα όνομα για το συμβάν',
  'server.calendarEvents.nameTooLong': 'Το όνομα του συμβάντος είναι πολύ μεγάλο (έως {max} χαρακτήρες)',
  'server.calendarEvents.descriptionText': 'Η περιγραφή του συμβάντος πρέπει να είναι κείμενο',
  'server.calendarEvents.descriptionTooLong': 'Η περιγραφή του συμβάντος είναι πολύ μεγάλη (έως {max} χαρακτήρες)',
  'server.calendarEvents.startInvalid': 'Η ώρα έναρξης πρέπει να έχει τη μορφή ΩΩ:ΛΛ',
  'server.calendarEvents.endInvalid': 'Η ώρα λήξης πρέπει να έχει τη μορφή ΩΩ:ΛΛ',
  'server.calendarEvents.endAfterStart': 'Η ώρα λήξης πρέπει να είναι μετά την ώρα έναρξης',
  'server.calendarEvents.reminderInvalid': 'Η επιλογή υπενθύμισης δεν είναι έγκυρη',
  'server.calendarEvents.notFound': 'το συμβάν του μηνιαίου ημερολογίου',

  // Periods (routes/insights.ts, routes/stats.ts) -----------------------------------------------
  'server.insights.periodInvalid': 'Μη έγκυρο διάστημα. Οι επιτρεπτές τιμές είναι: {values}',
  'server.stats.periodInvalid': 'Μη έγκυρο διάστημα. Οι δυνατές τιμές είναι: {values}',

  // Password reset by e-mail (routes/auth.ts, security/password-reset.ts) ------------------------
  'server.reset.sent': 'Αν αυτή η διεύθυνση είναι καταχωρισμένη, στείλαμε σε αυτήν έναν σύνδεσμο και έναν κωδικό.',
  'server.reset.done': 'Ο κωδικός πρόσβασης άλλαξε και όλες οι συσκευές αποσυνδέθηκαν. Συνδέσου με τον νέο κωδικό.',
  'server.reset.invalid': 'Ο σύνδεσμος ή ο κωδικός δεν είναι έγκυρος ή έχει λήξει. Ζήτησε νέο.',
  'server.reset.tokenOrCodeRequired':
    'Άνοιξε τον σύνδεσμο από το e-mail ή πληκτρολόγησε τη διεύθυνση e-mail σου και τον κωδικό.',
  'server.reset.codeRequired': 'Πληκτρολόγησε τον 6ψήφιο κωδικό από το e-mail.',
  'server.reset.tooMany': 'Πάρα πολλά αιτήματα επαναφοράς κωδικού. Δοκίμασε ξανά αργότερα.',
  'server.reset.unavailable':
    'Ο κωδικός αυτού του λογαριασμού δεν μπορεί ακόμη να επαναφερθεί σε αυτόν τον υπολογιστή. Συνδέσου μία φορά με τον κωδικό σου για να ενεργοποιηθεί η δυνατότητα.',

  // Sending e-mail (routes/server.ts, mail/*.ts) --------------------------------------------------
  'server.mail.notConfigured':
    'Η επαναφορά κωδικού μέσω e-mail δεν έχει ρυθμιστεί σε αυτόν τον διακομιστή ημερολογίου. Ο κάτοχός του μπορεί να τη ρυθμίσει στην κάρτα «E-mail για επαναφορά κωδικού».',
  'server.mail.unavailable': 'Η αποστολή e-mail δεν είναι διαθέσιμη σε αυτή την έκδοση',
  'server.mail.localOnly': 'Η αποστολή e-mail ρυθμίζεται μόνο στον ίδιο τον υπολογιστή',
  'server.mail.notOwner': 'Μόνο ο λογαριασμός που ρύθμισε την αποστολή e-mail μπορεί να τη δει ή να την αλλάξει.',
  'server.mail.passwordRequired': 'Πληκτρολόγησε τον κωδικό του λογαριασμού σου για να αλλάξεις τις ρυθμίσεις e-mail.',
  'server.mail.wrongPassword': 'Ο κωδικός πρόσβασης είναι λανθασμένος.',
  'server.mail.badBody': 'Δεν ήταν δυνατή η ανάγνωση των ρυθμίσεων e-mail',
  'server.mail.hostInvalid': 'Το όνομα του διακομιστή SMTP δεν είναι έγκυρο (για Gmail: smtp.gmail.com)',
  // The rule of the Mail card on a hosted server (server/src/mail/errors.ts mailGmailOnly and mailAccountFixed;
  // docs/server-tasks/OWNER-PAGE.md B.13). Translator note: "SMTP" and smtp.gmail.com stay as they are; {address} is the
  // website's original address (an e-mail address): keep it at the end, after the colon.
  'server.mail.gmailOnly': 'Σε αυτόν τον διακομιστή, τα e-mail στέλνονται μόνο μέσω Gmail: ο διακομιστής εξερχόμενης αλληλογραφίας (SMTP) είναι ο smtp.gmail.com.',
  'server.mail.accountFixed': 'Σε αυτόν τον διακομιστή, τα e-mail στέλνονται μόνο από την αρχική διεύθυνση του ιστότοπου: {address}',
  'server.mail.portInvalid': 'Η θύρα πρέπει να είναι ακέραιος αριθμός από {min} έως {max}',
  'server.mail.securityInvalid': 'Η ασφάλεια σύνδεσης πρέπει να είναι SSL/TLS ή STARTTLS',
  'server.mail.usernameInvalid': 'Το όνομα χρήστη δεν είναι έγκυρο (για Gmail: η πλήρης διεύθυνση Gmail)',
  'server.mail.usernameRequired': 'Πληκτρολόγησε τη διεύθυνση Gmail από την οποία στέλνει η εφαρμογή',
  'server.mail.smtpPasswordInvalid': 'Ο κωδικός εφαρμογής δεν είναι έγκυρος',
  'server.mail.smtpPasswordRequired': 'Πληκτρολόγησε τον κωδικό εφαρμογής (16 γράμματα από τον Λογαριασμό σου Google)',
  'server.mail.fromInvalid': 'Η διεύθυνση του αποστολέα δεν είναι έγκυρη',
  'server.mail.fromRequired': 'Πληκτρολόγησε τη διεύθυνση e-mail του αποστολέα',
  'server.mail.mustBeBoolean': 'Η τιμή πρέπει να είναι ναι ή όχι',
  'server.mail.ownerNoEmail':
    'Ο λογαριασμός σου δεν έχει διεύθυνση e-mail. Πρόσθεσε πρώτα μία στις Ρυθμίσεις > Λογαριασμός.',
  'server.mail.testSent':
    'Στάλθηκε δοκιμαστικό e-mail στη διεύθυνση {address}. Έλεγξε τα εισερχόμενα (και τον φάκελο ανεπιθύμητων).',
  'server.mail.error.connect':
    'Δεν ήταν δυνατή η σύνδεση με τον διακομιστή αλληλογραφίας {host}:{port}. Έλεγξε το όνομα του διακομιστή, τη θύρα και τη σύνδεση στο διαδίκτυο.',
  'server.mail.error.timeout': 'Ο διακομιστής αλληλογραφίας {host}:{port} δεν απάντησε εγκαίρως. Δοκίμασε ξανά.',
  'server.mail.error.tls':
    'Η ασφαλής σύνδεση με τον {host} απέτυχε: δεν ήταν δυνατή η επαλήθευση του πιστοποιητικού του.',
  'server.mail.error.tlsMode':
    'Η ασφαλής σύνδεση με τον {host}:{port} απέτυχε. Η θύρα 465 χρειάζεται «SSL/TLS» και η θύρα 587 χρειάζεται «STARTTLS».',
  'server.mail.error.noStarttls':
    'Ο διακομιστής αλληλογραφίας {host} δεν προσφέρει STARTTLS, οπότε ο κωδικός θα μεταδιδόταν χωρίς κρυπτογράφηση. Χρησιμοποίησε τη θύρα 465 με «SSL/TLS».',
  'server.mail.error.noAuth': 'Ο διακομιστής αλληλογραφίας {host} δεν δέχεται όνομα χρήστη και κωδικό πρόσβασης.',
  'server.mail.error.auth': 'Ο διακομιστής αλληλογραφίας απέρριψε το όνομα χρήστη ή τον κωδικό πρόσβασης.',
  'server.mail.error.authGmail':
    'Το Gmail απέρριψε τη διεύθυνση ή τον κωδικό εφαρμογής. Εδώ το Gmail δεν δέχεται τον συνηθισμένο κωδικό σου της Google: ενεργοποίησε την Επαλήθευση σε δύο βήματα στον Λογαριασμό σου Google, δημιούργησε κωδικό εφαρμογής (Ασφάλεια > Κωδικοί πρόσβασης εφαρμογών) και επικόλλησε τα 16 γράμματά του.',
  'server.mail.error.address': 'Δεν μπορεί να σταλεί e-mail προς αυτή τη διεύθυνση ή από αυτήν.',
  'server.mail.error.sender': 'Ο διακομιστής αλληλογραφίας δεν δέχτηκε τη διεύθυνση του αποστολέα (κωδικός {code}).',
  'server.mail.error.recipient': 'Ο διακομιστής αλληλογραφίας δεν δέχτηκε τη διεύθυνση του παραλήπτη (κωδικός {code}).',
  'server.mail.error.rejected': 'Ο διακομιστής αλληλογραφίας απέρριψε το μήνυμα (κωδικός {code}).',
  'server.mail.error.closed': 'Η σύνδεση με τον διακομιστή αλληλογραφίας έκλεισε απροσδόκητα.',
  'server.mail.error.protocol': 'Ο διακομιστής αλληλογραφίας έστειλε μια απάντηση που δεν ήταν δυνατό να κατανοηθεί.',

  // The e-mails themselves (mail/templates.ts) - the brand "Your Personal Diary" stays in English ---
  'server.email.greeting': 'Γεια σου {firstName},',
  'server.email.footer':
    'Αυτό το e-mail στάλθηκε αυτόματα από την εφαρμογή Your Personal Diary. Μην απαντήσεις σε αυτό.',
  'server.email.reset.subject': 'Επαναφορά κωδικού πρόσβασης - Your Personal Diary',
  'server.email.reset.intro':
    'Λάβαμε αίτημα επαναφοράς του κωδικού πρόσβασης για τον λογαριασμό σου στο ημερολόγιο «{username}».',
  'server.email.reset.linkIntro': 'Για να επιλέξεις νέο κωδικό πρόσβασης, άνοιξε αυτόν τον σύνδεσμο:',
  'server.email.reset.button': 'Επιλογή νέου κωδικού',
  'server.email.reset.localLink': 'Ο σύνδεσμος ανοίγει το ημερολόγιο στον υπολογιστή όπου είναι εγκατεστημένο.',
  'server.email.reset.codeIntro':
    'Ή πληκτρολόγησε αυτόν τον κωδικό στη σελίδα «Επαναφορά κωδικού πρόσβασης» της εφαρμογής:',
  'server.email.reset.expiry':
    'Ο σύνδεσμος και ο κωδικός ισχύουν για {minutes} λεπτά και χρησιμοποιούνται μόνο μία φορά.',
  'server.email.reset.diaryKept':
    'Οι καταχωρίσεις του ημερολογίου σου μένουν όπως είναι – αλλάζει μόνο ο κωδικός πρόσβασης.',
  'server.email.reset.ignore': 'Αν δεν το ζήτησες εσύ, αγνόησε αυτό το e-mail – ο κωδικός σου δεν θα αλλάξει.',
  'server.email.changed.subject': 'Ο κωδικός πρόσβασής σου άλλαξε - Your Personal Diary',
  'server.email.changed.body':
    'Ο κωδικός πρόσβασης του λογαριασμού σου στο ημερολόγιο «{username}» άλλαξε στις {when} με τον σύνδεσμο ή τον κωδικό από e-mail επαναφοράς κωδικού.',
  'server.email.changed.signedOut':
    'Για την ασφάλειά σου, όλες οι συσκευές που ήταν συνδεδεμένες στο ημερολόγιο αποσυνδέθηκαν.',
  'server.email.changed.notYou':
    'Αν δεν το έκανες εσύ, ίσως κάποιος μπορεί να διαβάζει το e-mail σου: ασφάλισε πρώτα τον λογαριασμό e-mail σου (άλλαξε τον κωδικό του) και μετά κάνε ξανά επαναφορά του κωδικού του ημερολογίου από την οθόνη σύνδεσης.',
  'server.email.emailChanged.subject': 'Η διεύθυνση e-mail σου άλλαξε - Your Personal Diary',
  'server.email.emailChanged.body': 'Η διεύθυνση e-mail του λογαριασμού ημερολογίου σου «{username}» άλλαξε στις {when}. Τα e-mail επαναφοράς κωδικού στέλνονται πλέον στη νέα διεύθυνση και όχι σε αυτήν.',
  'server.email.emailChanged.notYou': 'Αν δεν το έκανες εσύ, συνδέσου αμέσως στο ημερολόγιο, άλλαξε τον κωδικό σου και γράψε ξανά τη δική σου διεύθυνση e-mail στις Ρυθμίσεις > Λογαριασμός.',
  // The notice after every change of the e-mail settings on a hosted server, to the owner's account address and a copy
  // to the website's original address (docs/server-tasks/OWNER-PAGE.md B.13): the greeting, body, notYou, the footer.
  // Translator note: {when} is a date and time; "E-mail for password reset" is exactly settings.mail.title, and
  // "Settings > Account" is settings.title, " > " and settings.account.title.
  'server.email.mailChanged.subject': 'Οι ρυθμίσεις e-mail του διακομιστή του ημερολογίου άλλαξαν - Your Personal Diary',
  'server.email.mailChanged.body':
    'Στις {when} άλλαξαν οι ρυθμίσεις της κάρτας «E-mail για επαναφορά κωδικού». Κάθε e-mail του διακομιστή του ημερολογίου στέλνεται με αυτές τις ρυθμίσεις.',
  'server.email.mailChanged.notYou':
    'Αν δεν το έκανες εσύ, άλλαξε αμέσως τον κωδικό πρόσβασής σου (Ρυθμίσεις > Λογαριασμός) και μετά έλεγξε τις ρυθμίσεις στην κάρτα «E-mail για επαναφορά κωδικού».',
  'server.email.test.subject': 'Δοκιμαστικό e-mail - Your Personal Diary',
  'server.email.test.body':
    'Αυτό είναι ένα δοκιμαστικό e-mail. Η αποστολή λειτουργεί: τα e-mail επαναφοράς κωδικού θα στέλνονται από τη διεύθυνση {from}.',

  // Hosted mode (docs/HOSTED-PLAN.md): registration policy, limits, quota, owner ---------------
  'server.auth.registrationClosed': 'Οι εγγραφές σε αυτόν τον διακομιστή είναι κλειστές.',
  'server.auth.inviteRequired': 'Πληκτρολόγησε τον κωδικό πρόσκλησης.',
  'server.auth.inviteInvalid': 'Ο κωδικός πρόσκλησης δεν είναι έγκυρος.',
  'server.auth.registrationFull': 'Αυτός ο διακομιστής έφτασε τον μέγιστο αριθμό λογαριασμών. Δοκίμασε ξανά αργότερα.',
  'server.auth.tooManyRegistrations': 'Πάρα πολλές εγγραφές από το δίκτυό σου. Δοκίμασε ξανά αργότερα.',
  // The hosted server refuses a registration without the privacy checkbox (routes/auth.ts; older apps have no box)
  'server.auth.privacyRequired': 'Για να δημιουργήσεις λογαριασμό, επιβεβαίωσε ότι διάβασες την πολιτική απορρήτου και την αποδέχεσαι. Αν δεν βλέπεις πλαίσιο για να το επιλέξεις, ενημέρωσε την εφαρμογή.',
  'server.auth.termsRequired': 'Για να δημιουργήσεις λογαριασμό, επιβεβαίωσε ότι διάβασες τους όρους χρήσης και τους αποδέχεσαι. Αν δεν βλέπεις πλαίσιο για να το επιλέξεις, ενημέρωσε την εφαρμογή.',
  'server.error.busy': 'Ο διακομιστής είναι απασχολημένος αυτήν τη στιγμή. Δοκίμασε ξανά σε λίγο.',
  'server.vault.quota': 'Το ημερολόγιό σου έφτασε το όριο μεγέθους αυτού του διακομιστή ({max} MB). Διάγραψε μερικές καταχωρίσεις για να ελευθερώσεις χώρο.',
  'server.owner.unset': 'Αυτός ο διακομιστής δεν έχει ακόμη ορισμένο ιδιοκτήτη. Ο διαχειριστής πρέπει να ορίσει το DIARY_OWNER_ID στο αναγνωριστικό λογαριασμού του ιδιοκτήτη.',
  'server.auth.tooManyGuests': 'Ξεκίνησαν πάρα πολλές περιηγήσεις από το δίκτυό σου. Δοκίμασε ξανά αργότερα.',
  'server.auth.guestsFull': 'Η λειτουργία περιήγησης είναι απασχολημένη αυτή τη στιγμή: πάρα πολλοί επισκέπτες περιηγούνται ταυτόχρονα. Δοκίμασε ξανά σε λίγα λεπτά.',
  // Offline sync (server/src/routes/sync.ts; docs/android-tasks/OFFLINE-DESIGN.md §3.8) ----------
  'server.sync.badRequest': 'Ο διακομιστής δεν μπόρεσε να διαβάσει αυτήν την αλλαγή, γι’ αυτό δεν αποθηκεύτηκε.',
  'server.sync.badEditedAt': 'Η ώρα αυτής της αλλαγής δεν είναι έγκυρη, γι’ αυτό δεν αποθηκεύτηκε.',
  'server.sync.unknownClientId': 'Αυτή η αλλαγή αφορά μια εγγραφή που ο διακομιστής δεν έχει λάβει ακόμη, γι’ αυτό δεν αποθηκεύτηκε.',
  'server.sync.accountMismatch': 'Αυτή η αλλαγή ανήκει σε άλλον λογαριασμό και δεν αποθηκεύτηκε.',
  'server.sync.notSaved': 'Ο διακομιστής δεν μπόρεσε να αποθηκεύσει την αλλαγή αυτήν τη στιγμή. Θα σταλεί ξανά σύντομα.',
  // Server archive (WP-H8, server/src/hosted/archive-errors.ts) --------------------------------
  'server.archive.unavailable': 'Η αρχειοθέτηση διακομιστή δεν είναι διαθέσιμη σε αυτόν τον διακομιστή.',
  'server.archive.badBody': 'Δεν ήταν δυνατή η ανάγνωση του αιτήματος αρχειοθέτησης.',
  'server.archive.passwordRequired': 'Πληκτρολόγησε τον κωδικό του λογαριασμού σου για να προετοιμάσεις αρχειοθέτηση διακομιστή.',
  'server.archive.wrongPassword': 'Ο κωδικός πρόσβασης είναι λανθασμένος.',
  'server.archive.passphraseShort': 'Η φράση πρόσβασης της αρχειοθέτησης πρέπει να έχει τουλάχιστον {min} χαρακτήρες.',
  'server.archive.passphraseLong': 'Η φράση πρόσβασης της αρχειοθέτησης μπορεί να έχει το πολύ {max} χαρακτήρες.',
  'server.archive.tooSoon': 'Μια αρχειοθέτηση διακομιστή μπορεί να προετοιμαστεί μία φορά κάθε 10 λεπτά. Δοκίμασε ξανά σε {minutes, plural, one {# λεπτό} other {# λεπτά}}.',
  'server.archive.noSpace': 'Δεν υπάρχει αρκετός ελεύθερος χώρος στον διακομιστή για αρχειοθέτηση: χρειάζονται περίπου {needMb} MB και είναι ελεύθερα {freeMb} MB. Μεγάλωσε τον δίσκο («Μέγεθος δίσκου» στην κάρτα «Διακομιστής») και δοκίμασε ξανά.',
  'server.archive.failed': 'Δεν ήταν δυνατή η εγγραφή της αρχειοθέτησης διακομιστή, οπότε δεν κρατήθηκε τίποτα. Δοκίμασε ξανά αργότερα.',
  // The files of the Downloads page in the Server card -----------------------------------------
  'server.downloads.unavailable': 'Η δημοσίευση αρχείων στη σελίδα Λήψεων δεν είναι διαθέσιμη σε αυτόν τον διακομιστή.',
  'server.downloads.badBody': 'Δεν ήταν δυνατή η ανάγνωση του αιτήματος.',
  'server.downloads.platformInvalid': 'Επίλεξε Windows, Android ή Mac.',
  'server.downloads.versionInvalid': 'Η έκδοση πρέπει να είναι τρεις αριθμοί με τελείες ανάμεσά τους, για παράδειγμα 1.2.0.',
  'server.downloads.passwordRequired': 'Πληκτρολόγησε τον κωδικό του λογαριασμού σου.',
  'server.downloads.wrongPassword': 'Ο κωδικός πρόσβασης είναι λανθασμένος.',
  'server.downloads.exists': 'Η έκδοση {version} για {platform} είναι ήδη στη σελίδα Λήψεων. Αφαίρεσέ την πρώτα.',
  'server.downloads.notListed': 'Η έκδοση {version} για {platform} δεν είναι στη σελίδα Λήψεων.',
  'server.downloads.busy': 'Αυτή τη στιγμή ανεβαίνει ένα άλλο αρχείο. Περίμενε να τελειώσει και μετά δοκίμασε ξανά.',
  'server.downloads.tooMany': 'Σε 24 ώρες μπορούν να ανέβουν το πολύ {max, plural, one {# αρχείο} other {# αρχεία}}. Δοκίμασε ξανά αργότερα.',
  'server.downloads.tokenInvalid': 'Αυτό το ανέβασμα δεν ισχύει πια: έχει ήδη χρησιμοποιηθεί, δεν ξεκίνησε μέσα σε {minutes, plural, one {# λεπτό} other {# λεπτά}} ή ανήκει σε άλλη σύνδεση. Ξεκίνησε ξανά από την αρχή.',
  'server.downloads.contentType': 'Το αρχείο δεν στάλθηκε ως αρχείο (application/octet-stream).',
  'server.downloads.lengthRequired': 'Το μέγεθος του αρχείου δεν στάλθηκε μαζί του.',
  'server.downloads.tooLarge': 'Το αρχείο είναι πολύ μεγάλο: το πολύ {maxMb} MB.',
  'server.downloads.tooSmall': 'Το αρχείο είναι πολύ μικρό για να είναι αρχείο εγκατάστασης: τουλάχιστον {minMb} MB.',
  'server.downloads.incomplete': 'Το ανέβασμα σταμάτησε πριν φτάσει ολόκληρο το αρχείο, οπότε δεν δημοσιεύτηκε τίποτα. Δοκίμασε ξανά.',
  'server.downloads.notWindows': 'Αυτό το αρχείο δεν είναι πρόγραμμα Windows (.exe), οπότε δεν δημοσιεύτηκε τίποτα.',
  'server.downloads.notAndroid': 'Αυτό το αρχείο δεν είναι εφαρμογή Android (.apk), οπότε δεν δημοσιεύτηκε τίποτα.',
  'server.downloads.notMac': 'Αυτό το αρχείο δεν είναι εικόνα δίσκου Mac (.dmg), οπότε δεν δημοσιεύτηκε τίποτα.',
  'server.downloads.noSpace': 'Δεν υπάρχει αρκετός ελεύθερος χώρος στον διακομιστή για αυτό το αρχείο: χρειάζονται περίπου {needMb} MB και είναι ελεύθερα {freeMb} MB. Μεγάλωσε τον δίσκο και δοκίμασε ξανά.',
  'server.downloads.failed': 'Δεν ήταν δυνατή η αποθήκευση του αρχείου, οπότε δεν δημοσιεύτηκε τίποτα. Δοκίμασε ξανά αργότερα.',
  'server.email.downloads.published.subject': 'Δημοσιεύτηκε ένα αρχείο στη σελίδα Λήψεων - Your Personal Diary',
  'server.email.downloads.published.body': 'Ένα αρχείο εγκατάστασης δημοσιεύτηκε στη σελίδα Λήψεων του ιστότοπου στις {when}.',
  'server.email.downloads.published.notYou': 'Αν δεν το έκανες εσύ, άλλαξε τον κωδικό σου και αφαίρεσε το αρχείο στην εφαρμογή, στο τμήμα «Αρχεία στη σελίδα Λήψεων».',
  'server.email.downloads.removed.subject': 'Αφαιρέθηκε ένα αρχείο από τη σελίδα Λήψεων - Your Personal Diary',
  'server.email.downloads.removed.body': 'Ένα αρχείο εγκατάστασης αφαιρέθηκε από τη σελίδα Λήψεων του ιστότοπου στις {when}.',
  'server.email.downloads.removed.notYou': 'Αν δεν το έκανες εσύ, άλλαξε τον κωδικό σου. Μπορείς να δημοσιεύσεις ξανά το αρχείο στην εφαρμογή, στο τμήμα «Αρχεία στη σελίδα Λήψεων».',
  'server.email.downloads.platform': 'Σύστημα: {platform}',
  'server.email.downloads.version': 'Έκδοση: {version}',
  'server.email.downloads.file': 'Αρχείο: {file}',
  'server.email.downloads.size': 'Μέγεθος: {megabytes} MB ({bytes} byte)',
  'server.email.downloads.sha256': 'SHA-256: {sha256}',
  'server.email.downloads.olderRemoved': 'Ταυτόχρονα αφαιρέθηκαν από τη σελίδα αυτές οι παλαιότερες εκδόσεις αυτού του συστήματος: {versions}.',
  // The required update (server/src/hosted/app-update.ts, app-update-errors.ts): the answer to a version before 1.1.0,
  // the owner's route, the owner's e-mail after every change - the brand and the platform and store names stay in Latin letters
  'server.app.updateRequiredStore': 'Αυτή η έκδοση του Your Personal Diary δεν μπορεί πλέον να χρησιμοποιηθεί. Ενημέρωσε την εφαρμογή από το {store}.',
  'server.app.updateRequiredSite': 'Αυτή η έκδοση του Your Personal Diary δεν μπορεί πλέον να χρησιμοποιηθεί. Κατέβασε τη νέα έκδοση από τη διεύθυνση {url}',
  'server.appUpdate.unavailable': 'Η υποχρεωτική ενημέρωση δεν είναι διαθέσιμη σε αυτόν τον διακομιστή.',
  'server.appUpdate.platformInvalid': 'Επίλεξε Android, iPhone, Windows ή Mac.',
  'server.appUpdate.tooNew': 'Αυτή η έκδοση είναι νεότερη από την έκδοση του διακομιστή ({version}). Δεν την έχει ακόμη κανείς.',
  'server.appUpdate.tooOld': 'Η παλαιότερη έκδοση που μπορεί να οριστεί εδώ είναι η {version}.',
  'server.appUpdate.failed': 'Δεν ήταν δυνατή η αποθήκευση της ρύθμισης, οπότε δεν άλλαξε τίποτα. Δοκίμασε ξανά αργότερα.',
  'server.email.appUpdate.on.subject': 'Ορίστηκε υποχρεωτική ενημέρωση - Your Personal Diary',
  'server.email.appUpdate.on.body': 'Στις {when} ορίστηκε υποχρεωτική ενημέρωση για {platform}: οι εκδόσεις που είναι παλαιότερες από την {version} πρέπει να ενημερωθούν για να μπορούν να χρησιμοποιηθούν.',
  'server.email.appUpdate.off.subject': 'Η υποχρεωτική ενημέρωση απενεργοποιήθηκε - Your Personal Diary',
  'server.email.appUpdate.off.body': 'Στις {when} απενεργοποιήθηκε η υποχρεωτική ενημέρωση για {platform}: όλες οι εκδόσεις μπορούν ξανά να χρησιμοποιηθούν.',
  'server.email.appUpdate.notYou': 'Αν δεν το έκανες εσύ, άλλαξε τον κωδικό σου και έλεγξε την υποχρεωτική ενημέρωση στην κάρτα «Διακομιστής».',
  // The address of the website's "Contact us" form in the owner's Website card (server/src/hosted/site-errors.ts,
  // hosted/site-contact.ts, routes/server-site.ts; docs/server-tasks/SITE-CARD.md): the answers of the owner's routes,
  // then the two e-mails (mail/templates.ts) - the brand "Your Personal Diary" stays in English. The address written on
  // the website (the card's other part) has its own keys after server.email.siteContact.changed.notYou; the answers
  // and e-mails below that name no part serve both parts. Notes for translators:
  // - "Website" is the card's name (settings.site.title); "Contact us" is exactly contact.heading of
  //   site/content/site-<language>.json; "E-mail for password reset" is exactly settings.mail.title; "Settings >
  //   Account" is settings.title, " > " and settings.account.title; "Owner settings" is shell.route.ownerSettings.
  // - "Back to the original address" and "Set the form back to the website's address" are exactly those buttons of the
  //   card (settings.site.shown.back, settings.site.contact.back).
  // - "Files on the Downloads page" in server.email.downloads.published.notYou and .removed.notYou (above) is exactly
  //   settings.server.downloads.title.
  // - Address the person as the rest of this catalogue does (the informal form).
  // - The code e-mail goes to the NEW address and has no greeting. {url} = the public address of the website;
  //   {when} = a date and time; {minutes}, {hours}, {max} and {left} = numbers.
  'server.site.unavailable': 'Η αλλαγή της διεύθυνσης της φόρμας «Επικοινωνία» δεν είναι διαθέσιμη σε αυτόν τον διακομιστή.',
  'server.site.badBody': 'Δεν ήταν δυνατή η ανάγνωση του αιτήματος.',
  'server.site.addressInvalid': 'Αυτή δεν είναι έγκυρη διεύθυνση e-mail.',
  'server.site.addressLatinOnly': 'Μια διεύθυνση e-mail έχει μόνο αγγλικά γράμματα, ψηφία και λίγα σύμβολα. Έλεγξε ότι το πληκτρολόγιο είναι ρυθμισμένο στα αγγλικά.',
  'server.site.notGmail': 'Εδώ μπορεί να χρησιμοποιηθεί μόνο διεύθυνση Gmail: η πολιτική απορρήτου αναφέρει ότι το γραμματοκιβώτιο του ιστότοπου είναι γραμματοκιβώτιο Gmail. Για άλλον πάροχο πρέπει πρώτα να αλλάξει η πολιτική απορρήτου, σε νέα έκδοση του ιστότοπου.',
  'server.site.sameAsNow': 'Τα μηνύματα αυτής της φόρμας φτάνουν ήδη σε αυτή τη διεύθυνση.',
  'server.site.alreadyPublished': 'Τα μηνύματα αυτής της φόρμας φτάνουν ήδη στη διεύθυνση που αναγράφεται στον ιστότοπο.',
  'server.site.passwordRequired': 'Πληκτρολόγησε τον κωδικό πρόσβασης του λογαριασμού σου.',
  'server.site.wrongPassword': 'Ο κωδικός πρόσβασης είναι λανθασμένος.',
  'server.site.sendingOff': 'Ο κωδικός δεν μπορεί να σταλεί: η αποστολή e-mail δεν έχει ρυθμιστεί (η κάρτα «E-mail για επαναφορά κωδικού»).',
  'server.site.busy': 'Αυτή τη στιγμή στέλνεται ένας κωδικός. Περίμενε λίγο και μετά δοκίμασε ξανά.',
  'server.site.tooManyCodes': 'Σε μία ώρα μπορούν να σταλούν το πολύ {max, plural, one {# κωδικός} other {# κωδικοί}}. Δοκίμασε ξανά σε {minutes, plural, one {# λεπτό} other {# λεπτά}}.',
  'server.site.tooManyCodesDay': 'Σε 24 ώρες μπορούν να σταλούν το πολύ {max, plural, one {# κωδικός} other {# κωδικοί}}. Δοκίμασε ξανά σε {hours, plural, one {# ώρα} other {# ώρες}}.',
  'server.site.noPending': 'Καμία αλλαγή δεν περιμένει κωδικό: ακυρώθηκε ή έληξε, ή ο διακομιστής επανεκκινήθηκε. Δεν άλλαξε τίποτα. Για να δοκιμάσεις ξανά, ξεκίνα την αλλαγή από την αρχή.',
  'server.site.expired': 'Ο κωδικός έληξε, οπότε η αλλαγή ακυρώθηκε. Δεν άλλαξε τίποτα. Για να δοκιμάσεις ξανά, ξεκίνα την αλλαγή από την αρχή.',
  'server.site.codeMalformed': 'Ο κωδικός έχει 6 ψηφία.',
  'server.site.codeWrong': 'Ο κωδικός δεν είναι σωστός. {left, plural, one {Απομένει ακόμη # προσπάθεια} other {Απομένουν ακόμη # προσπάθειες}} πριν ακυρωθεί η αλλαγή.',
  'server.site.codeWrongLast': 'Ο κωδικός πληκτρολογήθηκε λάθος {max, plural, one {# φορά} other {# φορές}}, οπότε η αλλαγή ακυρώθηκε. Δεν άλλαξε τίποτα. Για να δοκιμάσεις ξανά, ξεκίνα την αλλαγή από την αρχή.',
  'server.site.noResendsLeft': 'Ο κωδικός δεν μπορεί να σταλεί ξανά για αυτή την αλλαγή. Αν το e-mail δεν φτάσει, ακύρωσε την αλλαγή και έλεγξε τη διεύθυνση.',
  'server.site.failed': 'Δεν ήταν δυνατή η αποθήκευση της διεύθυνσης, οπότε δεν άλλαξε τίποτα. Δοκίμασε ξανά αργότερα.',
  // The code e-mail, to the NEW address: intro, codeIntro, the code, expiry, ignore, the footer (no greeting, no name)
  'server.email.siteContact.code.subject': 'Κωδικός για τη φόρμα «Επικοινωνία» - Your Personal Diary',
  'server.email.siteContact.code.intro': 'Ο κάτοχος του ιστότοπου του Your Personal Diary ({url}) ζήτησε τα μηνύματα της φόρμας «Επικοινωνία» του ιστότοπου να φτάνουν σε αυτή τη διεύθυνση e-mail.',
  'server.email.siteContact.code.codeIntro': 'Για να επιβεβαιώσεις αυτή τη διεύθυνση, πληκτρολόγησε αυτόν τον κωδικό στην εφαρμογή, στις Ρυθμίσεις κατόχου, στην κάρτα «Ιστότοπος»:',
  'server.email.siteContact.code.expiry': 'Ο κωδικός ισχύει για {minutes, plural, one {# λεπτό} other {# λεπτά}}.',
  'server.email.siteContact.code.ignore': 'Αν δεν το ζήτησες εσύ, αγνόησε αυτό το e-mail – δεν θα αλλάξει τίποτα και δεν θα σταλούν μηνύματα σε αυτή τη διεύθυνση.',
  // The e-mail after a change, to the owner's account address and as a copy to the original address of the website:
  // the greeting, ownBody or publishedBody (it ends with a colon: the address follows on a line of its own), notYou,
  // the footer
  'server.email.siteContact.changed.subject': 'Η διεύθυνση της φόρμας «Επικοινωνία» άλλαξε - Your Personal Diary',
  'server.email.siteContact.changed.ownBody': 'Στις {when} ορίστηκε νέα διεύθυνση για τη φόρμα «Επικοινωνία» του ιστότοπου. Τα μηνύματά της φτάνουν πλέον στη διεύθυνση:',
  'server.email.siteContact.changed.publishedBody': 'Στις {when} η φόρμα «Επικοινωνία» του ιστότοπου επανήλθε στη διεύθυνση που αναγράφεται στον ιστότοπο. Τα μηνύματά της φτάνουν πλέον στη διεύθυνση:',
  'server.email.siteContact.changed.notYou': 'Αν δεν το έκανες εσύ, άλλαξε αμέσως τον κωδικό πρόσβασής σου (Ρυθμίσεις > Λογαριασμός). Μετά έλεγξε τις διευθύνσεις στην εφαρμογή, στις Ρυθμίσεις κατόχου, στην κάρτα «Ιστότοπος», ή επίλεξε εκεί «Επιστροφή στην αρχική διεύθυνση» και «Επαναφορά της φόρμας στη διεύθυνση του ιστότοπου».',

  // Owner settings (docs/server-tasks/OWNER-PAGE.md) ----------------------------------------------------------------
  // The address written on the website (the Website card's other part; server/src/hosted/site-errors.ts,
  // hosted/site-contact.ts, routes/server-site.ts), then the Domain card (server/src/hosted/domain-errors.ts,
  // hosted/domain.ts, routes/server-domain.ts) - the answers of the owner's routes, then their e-mails
  // (mail/templates.ts). Notes for translators, for every key below:
  // - Quoted names are exact copies of these keys: "Website" = settings.site.title; "Domain" = settings.domain.title;
  //   "Settings > Account" = settings.title, " > " and settings.account.title; "Owner settings" (written without
  //   quotes) = shell.route.ownerSettings.
  // - Keep in English in every language: Your Personal Diary, Gmail, Fly.io, Cloudflare, Let's Encrypt; DNS, HTTPS, www
  //   and @.
  // - Write the sentences in the style of the rest of this catalogue (its form of address and its dash " - ").
  // The address written on the website: the answers of the owner's routes. The password answers are
  // server.site.passwordRequired and .wrongPassword, and the code answers (busy, tooManyCodes, noPending, expired,
  // codeMalformed, codeWrong, codeWrongLast, noResendsLeft, failed) are the ones above, which serve both parts.
  'server.site.shownName': 'Πριν από το «@», μια διεύθυνση Gmail έχει μόνο αγγλικά γράμματα, ψηφία και τελείες. Έλεγξε τη διεύθυνση.',
  'server.site.shownSameAsNow': 'Ο ιστότοπος δείχνει ήδη αυτή τη διεύθυνση.',
  'server.site.alreadyOriginal': 'Ο ιστότοπος δείχνει ήδη την αρχική του διεύθυνση.',
  'server.site.shownUnavailable': 'Η διεύθυνση που αναγράφεται στον ιστότοπο δεν μπορεί να αλλάξει σε αυτόν τον διακομιστή.',
  // The code e-mail of this part, to the NEW address: shownIntro, codeIntro (above), the code, expiry (above),
  // shownIgnore, the footer (no greeting, no name). {url} = the public address of the website.
  'server.email.siteContact.code.shownSubject': 'Κωδικός για τη διεύθυνση e-mail του ιστότοπου - Your Personal Diary',
  'server.email.siteContact.code.shownIntro':
    'Ο κάτοχος του ιστότοπου του Your Personal Diary ({url}) ζήτησε να αναγράφεται αυτή η διεύθυνση e-mail στον ιστότοπο ως διεύθυνση επικοινωνίας.',
  'server.email.siteContact.code.shownIgnore':
    'Αν δεν το ζήτησες εσύ, αγνόησε αυτό το e-mail – δεν θα αλλάξει τίποτα και αυτή η διεύθυνση δεν θα αναγραφεί στον ιστότοπο.',
  // The e-mail after a change of this part, to the owner's account address and as a copy to the original address of
  // the website: the greeting, shownBody or shownBackBody (it ends with a colon: the address follows on a line of its
  // own), notYou (above), the footer. {when} = a date and time.
  'server.email.siteContact.changed.shownSubject': 'Η διεύθυνση e-mail στον ιστότοπο άλλαξε - Your Personal Diary',
  'server.email.siteContact.changed.shownBody': 'Στις {when} ορίστηκε νέα διεύθυνση e-mail για τον ιστότοπο. Ο ιστότοπος δείχνει πλέον:',
  'server.email.siteContact.changed.shownBackBody': 'Στις {when} ο ιστότοπος επανήλθε στην αρχική του διεύθυνση e-mail. Ο ιστότοπος δείχνει πλέον:',
  // The Domain card: the answers of the owner's routes. The password answers are server.site.passwordRequired and
  // .wrongPassword. "The set-up line of the "Domain" card" is the line labelled settings.domain.key.setupCommand.
  'server.domain.unavailable': 'Η σύνδεση τομέα δεν είναι διαθέσιμη σε αυτόν τον διακομιστή.',
  'server.domain.badBody': 'Δεν ήταν δυνατή η ανάγνωση του αιτήματος για τον τομέα.',
  'server.domain.name.empty': 'Γράψε το όνομα του τομέα.',
  'server.domain.name.latinOnly': 'Ένα όνομα τομέα έχει μόνο αγγλικά γράμματα, ψηφία, τελείες και παύλες. Έλεγξε ότι το πληκτρολόγιο είναι ρυθμισμένο στα αγγλικά.',
  'server.domain.name.bad': 'Αυτό δεν είναι έγκυρο όνομα τομέα.',
  'server.domain.name.oneWord': 'Ένα όνομα τομέα έχει τουλάχιστον δύο μέρη με μια τελεία ανάμεσά τους.',
  'server.domain.name.ip': 'Γράψε ένα όνομα τομέα, όχι αριθμητική διεύθυνση.',
  'server.domain.name.ours': 'Αυτό το όνομα ανήκει ήδη στον διακομιστή ή δεν μπορεί να αγοραστεί.',
  'server.domain.name.wildcard': 'Ένα όνομα με * δεν μπορεί να συνδεθεί.',
  'server.domain.noKey': 'Ο διακομιστής δεν έχει έγκυρο κλειδί τομέα. Δημιούργησέ το με τη γραμμή ρύθμισης της κάρτας «Τομέας».',
  'server.domain.keyRefused': 'Το Fly.io απέρριψε το κλειδί τομέα. Δημιούργησέ το ξανά με τη γραμμή ρύθμισης της κάρτας «Τομέας».',
  'server.domain.notOnFly': 'Αυτός ο διακομιστής δεν λειτουργεί στο Fly.io, οπότε δεν μπορεί να συνδεθεί τομέας από την εφαρμογή.',
  'server.domain.already': 'Υπάρχει ήδη συνδεδεμένος τομέας. Για να συνδέσεις άλλον, αφαίρεσε πρώτα τον τρέχοντα.',
  'server.domain.none': 'Δεν υπάρχει συνδεδεμένος τομέας.',
  'server.domain.busy': 'Ο τομέας αλλάζει αυτή τη στιγμή. Περίμενε λίγο και μετά δοκίμασε ξανά.',
  'server.domain.flyUnavailable': 'Το Fly.io δεν απάντησε, οπότε δεν άλλαξε τίποτα. Δοκίμασε ξανά σε λίγα λεπτά.',
  'server.domain.flyRefused': 'Το Fly.io απέρριψε αυτό το όνομα, οπότε δεν άλλαξε τίποτα. Ίσως είναι ήδη συνδεδεμένο με άλλη εφαρμογή στο Fly.io.',
  'server.domain.flyChanged': 'Το Fly.io απάντησε με τρόπο που αυτός ο διακομιστής δεν γνωρίζει, οπότε δεν άλλαξε τίποτα.',
  'server.domain.failed': 'Δεν ήταν δυνατή η αποθήκευση του τομέα στον διακομιστή, οπότε δεν συνδέθηκε. Δοκίμασε ξανά αργότερα.',
  // The owner's e-mail after a domain was connected or removed, to the owner's account address: the greeting, the body
  // (it ends with a colon: the domain follows on a line of its own), notYou, the footer. {when} = a date and time.
  'server.email.domain.connected.subject': 'Ένας τομέας συνδέθηκε με τον ιστότοπο - Your Personal Diary',
  'server.email.domain.connected.body':
    'Στις {when} αυτός ο τομέας συνδέθηκε με τον ιστότοπο στην εφαρμογή. Ο ιστότοπος θα ανοίγει σε αυτόν μόλις είναι έτοιμο το πιστοποιητικό ασφαλείας του:',
  'server.email.domain.removed.subject': 'Ο τομέας του ιστότοπου αφαιρέθηκε - Your Personal Diary',
  'server.email.domain.removed.body': 'Στις {when} αυτός ο τομέας αφαιρέθηκε από τον ιστότοπο στην εφαρμογή. Ο ιστότοπος δεν ανοίγει πια σε αυτόν:',
  'server.email.domain.notYou':
    'Αν δεν το έκανες εσύ, άλλαξε αμέσως τον κωδικό πρόσβασής σου (Ρυθμίσεις > Λογαριασμός). Μετά έλεγξε τον τομέα στην εφαρμογή, στις Ρυθμίσεις κατόχου, στην κάρτα «Τομέας».',

  // The disk of the server in the Server card --------------------------------------------------
  'server.disk.unavailable': 'Το μεγάλωμα του δίσκου δεν είναι διαθέσιμο σε αυτόν τον διακομιστή.',
  'server.disk.badBody': 'Δεν ήταν δυνατή η ανάγνωση του αιτήματος για τον δίσκο.',
  'server.disk.passwordRequired': 'Πληκτρολόγησε τον κωδικό του λογαριασμού σου για να αλλάξεις τον δίσκο.',
  'server.disk.wrongPassword': 'Ο κωδικός πρόσβασης είναι λανθασμένος.',
  'server.disk.sizeWhole': 'Το νέο μέγεθος πρέπει να είναι ακέραιος αριθμός GB.',
  'server.disk.sizeTooLarge': 'Το νέο μέγεθος μπορεί να είναι το πολύ {max} GB.',
  'server.disk.sizeNotLarger': 'Το νέο μέγεθος πρέπει να είναι μεγαλύτερο από το τωρινό ({current} GB): ο δίσκος μπορεί μόνο να μεγαλώσει· δεν μπορεί να γίνει ξανά μικρότερος.',
  'server.disk.busy': 'Ο δίσκος αλλάζει αυτή τη στιγμή. Περίμενε μέχρι να ολοκληρωθεί αυτή η αλλαγή.',
  'server.disk.restartFirst': 'Ο δίσκος μεγάλωσε και ο διακομιστής πρέπει να επανεκκινηθεί πριν από την επόμενη αλλαγή: πάτησε «Επανεκκίνηση του διακομιστή τώρα».',
  'server.disk.noRestartNeeded': 'Ο διακομιστής δεν χρειάζεται επανεκκίνηση για τον δίσκο αυτή τη στιγμή.',
  'server.disk.dailyLimit': 'Ο δίσκος μπορεί να αλλάξει το πολύ {max, plural, one {# φορά} other {# φορές}} σε 24 ώρες. Δοκίμασε ξανά σε {hours, plural, one {# ώρα} other {# ώρες}}.',
  'server.disk.reason.notFly': 'Αυτός ο διακομιστής δεν τρέχει στο Fly.io, οπότε ο δίσκος του δεν μπορεί να αλλάξει από την εφαρμογή.',
  'server.disk.reason.noToken': 'Το μεγάλωμα του δίσκου από την εφαρμογή δεν έχει ρυθμιστεί ακόμη: ο διακομιστής δεν έχει κλειδί Fly.io (η γραμμή ρύθμισης το δημιουργεί). Αν έχεις ήδη εκτελέσει αυτή τη γραμμή και επέλεξες την επόμενη ενημέρωση του διακομιστή, το κλειδί αρχίζει να λειτουργεί με εκείνη την ενημέρωση.',
  'server.disk.reason.badToken': 'Το κλειδί Fly.io που είναι αποθηκευμένο στον διακομιστή δεν είναι έγκυρο. Εκτέλεσε ξανά τη γραμμή που εμφανίζεται εδώ στο PowerShell στον υπολογιστή σου.',
  'server.disk.reason.noVolume': 'Το Fly.io αναφέρει ότι δεν υπάρχει δίσκος συνδεδεμένος σε αυτόν τον διακομιστή.',
  'server.disk.reason.unauthorized': 'Το Fly.io απέρριψε το κλειδί που είναι αποθηκευμένο στον διακομιστή: ανακλήθηκε ή έληξε, ή λείπει κάποια άδεια. Εκτέλεσε ξανά τη γραμμή που εμφανίζεται εδώ στο PowerShell στον υπολογιστή σου.',
  'server.disk.reason.flyError': 'Δεν ήταν δυνατή η επικοινωνία με το Fly.io αυτή τη στιγμή. Δοκίμασε ξανά σε λίγα λεπτά.',
  'server.disk.error.snapshotFailed': 'Δεν ήταν δυνατό να δημιουργηθεί το αντίγραφο ασφαλείας (snapshot) του δίσκου, οπότε ο δίσκος δεν άλλαξε.',
  'server.disk.error.snapshotTimeout': 'Το αντίγραφο ασφαλείας (snapshot) του δίσκου δεν ήταν έτοιμο μετά από μία ώρα, οπότε ο δίσκος δεν άλλαξε.',
  'server.disk.error.unauthorized': 'Το Fly.io απέρριψε το κλειδί που είναι αποθηκευμένο στον διακομιστή, οπότε ο δίσκος δεν άλλαξε.',
  'server.disk.error.extendRefused': 'Το Fly.io αρνήθηκε να μεγαλώσει τον δίσκο, οπότε δεν άλλαξε.',
  'server.disk.error.extendUnknown': 'Το Fly.io δεν απάντησε ενώ ο δίσκος μεγάλωνε. Ο δίσκος μπορεί να είναι τώρα μεγαλύτερος ή και όχι: δες το μέγεθός του στην κάρτα «Διακομιστής» σε λίγα λεπτά.',
  'server.disk.error.interrupted': 'Ο διακομιστής σταμάτησε ενώ ο δίσκος άλλαζε, οπότε η αλλαγή δεν ολοκληρώθηκε. Αν η κάρτα «Διακομιστής» δείχνει ακόμη το παλιό μέγεθος, ο δίσκος δεν άλλαξε.',
  'server.disk.error.notGrown': 'Ο διακομιστής επανεκκινήθηκε, αλλά δεν δείχνει ακόμη το νέο μέγεθος. Επανεκκίνησέ τον άλλη μία φορά.',
  'server.disk.error.restartRefused': 'Το Fly.io αρνήθηκε να επανεκκινήσει τον διακομιστή. Δοκίμασε ξανά ή επανεκκίνησέ τον από τον πίνακα ελέγχου του Fly.io.',
  'server.disk.error.restartFailed': 'Δεν ήταν δυνατή η επανεκκίνηση του διακομιστή. Δοκίμασε ξανά ή επανεκκίνησέ τον από τον πίνακα ελέγχου του Fly.io.',
  'server.email.disk.done.subject': 'Ο δίσκος του διακομιστή σου μεγάλωσε - Your Personal Diary',
  'server.email.disk.done.body': 'Ο δίσκος του διακομιστή του ημερολογίου σου μεγάλωσε από {fromGb} GB σε {toGb} GB στις {when}. Πρώτα δημιουργήθηκε ένα αντίγραφο ασφαλείας (snapshot) του δίσκου, και ο διακομιστής χρησιμοποιεί ήδη τον νέο χώρο.',
  'server.email.disk.restart.subject': 'Ο δίσκος του διακομιστή σου μεγάλωσε - χρειάζεται επανεκκίνηση - Your Personal Diary',
  'server.email.disk.restart.body': 'Στις {when} ο δίσκος του διακομιστή του ημερολογίου σου μεγάλωσε από {fromGb} GB σε {toGb} GB. Πρώτα δημιουργήθηκε ένα αντίγραφο ασφαλείας (snapshot) του δίσκου. Ο διακομιστής χρησιμοποιεί τον νέο χώρο μετά από επανεκκίνηση: στην εφαρμογή, άνοιξε την κάρτα «Διακομιστής» και πάτησε «Επανεκκίνηση του διακομιστή τώρα».',
  'server.email.disk.failed.subject': 'Το μεγάλωμα του δίσκου του διακομιστή σου απέτυχε - Your Personal Diary',
  'server.email.disk.failed.body': 'Το μεγάλωμα του δίσκου του διακομιστή του ημερολογίου σου από {fromGb} GB σε {toGb} GB δεν πέτυχε στις {when}.',
  'server.email.disk.cost': 'Ο δίσκος έχει τώρα {sizeGb} GB και κοστίζει περίπου {cost} δολάρια ΗΠΑ τον μήνα.',
  'server.email.disk.notYou': 'Αν δεν το έκανες εσύ, άλλαξε αμέσως τον κωδικό σου (Ρυθμίσεις > Λογαριασμός): όποιος τον γνωρίζει μπορεί να αλλάξει τον διακομιστή σου.',
};
export default messages;
