/** el - calendar messages. Keys are prefixed 'calendar.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Calendar page (src/pages/CalendarPage.tsx) -------------------------------------------
  'calendar.title': 'Μηνιαίο ημερολόγιο',
  'calendar.nav.previousMonth': 'Προηγούμενος μήνας',
  'calendar.nav.nextMonth': 'Επόμενος μήνας',
  'calendar.nav.label': 'Πλοήγηση ημερολογίου',
  'calendar.select.month': 'Μήνας',
  'calendar.select.year': 'Έτος',
  // The calendar-system select ("Gregorian / Hebrew / Hijri"); it decides the day numbers and the holidays of the grid
  'calendar.select.system': 'Ημερολόγιο',
  'calendar.system.gregorian': 'Γρηγοριανό',
  'calendar.system.hebrew': 'Εβραϊκό',
  'calendar.system.hijri': 'Ισλαμικό (Εγίρας)',
  // {label} = one of the calendar.system.* names
  'calendar.system.unsupported': '{label} (δεν υποστηρίζεται σε αυτό το πρόγραμμα περιήγησης)',
  'calendar.system.legend':
    'Εμφανιζόμενο ημερολόγιο: {label}. Οι αριθμοί των ημερών και οι γιορτές ακολουθούν αυτό το ημερολόγιο· η διάρκεια του μήνα στα άλλα ημερολόγια εμφανίζεται πάνω από τον πίνακα.',

  // The month's span in the two calendars that are NOT the selected one: one full sentence each, shown above the table.
  // {month} = the month title ("Tishri 5787", "September 2026"); the "Lead" forms open the line with it.
  'calendar.span.gregorian': '{month}: από {from} έως {to}',
  'calendar.span.hebrewLead': '{month} στο εβραϊκό ημερολόγιο: από {from} έως {to}',
  'calendar.span.hebrew': 'Στο εβραϊκό ημερολόγιο: από {from} έως {to}',
  'calendar.span.hijriLead': '{month} στο ισλαμικό ημερολόγιο: από {from} έως {to}',
  'calendar.span.hijri': 'Στο ισλαμικό ημερολόγιο: από {from} έως {to}',

  // Month grid cells ---------------------------------------------------------------------
  // Short metric texts printed in a cell ("Δι 7 · Εν 6"); the legend below explains them
  'calendar.cell.mood': 'Δι {value}',
  'calendar.cell.energy': 'Εν {value}',
  'calendar.cell.habits': 'Συνήθειες {done}/{total}',
  'calendar.cell.entryMarker': '● {count, plural, one {# καταχώριση} other {# καταχωρίσεις}}',
  'calendar.cell.date': '{weekday}, {date}',
  'calendar.cell.aria': '{date}: {details}',
  'calendar.cell.ariaToday': 'Σήμερα, {date}: {details}',
  'calendar.cell.hasEntry': '{count, plural, one {υπάρχει καταχώριση} other {# καταχωρίσεις}}',
  'calendar.cell.eventMarker': '◆ {count, plural, one {# συμβάν} other {# συμβάντα}}',
  'calendar.cell.hasEvent': '{count, plural, one {ένα συμβάν} other {# συμβάντα}}',
  'calendar.cell.habitsDone': 'ολοκληρώθηκαν {done} από {total} συνήθειες',
  'calendar.cell.noData': 'χωρίς δεδομένα',
  'calendar.legend':
    'Υπόμνημα: Δι = μέση διάθεση, Εν = μέση ενέργεια, Συνήθειες = ολοκληρωμένες από το σύνολο των συνηθειών. Το ● σημειώνει ημέρα με καταχώριση και το ◆ ημέρα με συμβάντα.',
  'calendar.keyboardHint':
    'Πλοήγηση με το πληκτρολόγιο: τα βέλη μετακινούν ανάμεσα στις ημέρες, τα Home/End στην αρχή και στο τέλος της εβδομάδας, τα PageUp/PageDown ανάμεσα στους μήνες και το Enter ανοίγει την ημέρα με τις καταχωρίσεις και τα συμβάντα της.',

  // Holidays and the selected calendar's date (src/pages/entries/CalendarExtras.tsx, DayPage.tsx, EntryPage.tsx)
  'calendar.extras.hebrewDateValue': 'Εβραϊκή ημερομηνία: {value}',
  'calendar.extras.hijriDateValue': 'Ισλαμική ημερομηνία (Εγίρας): {value}',
  'calendar.extras.holidaysHeading': 'Γιορτές και επέτειοι',
  'calendar.extras.more': '+{count}',
  'calendar.extras.moreTitle': 'Και {count} ακόμη: {names}',
  'calendar.extras.legendTitle': 'Υπόμνημα γιορτών',
  'calendar.extras.hijriNote':
    'Οι ισλαμικές ημερομηνίες και γιορτές ακολουθούν το ημερολόγιο Umm al-Qura και μπορεί να μετατοπιστούν κατά μία ημέρα.',
  'calendar.extras.hebrewUnsupported':
    'Αυτό το πρόγραμμα περιήγησης δεν υποστηρίζει το εβραϊκό ημερολόγιο, γι’ αυτό η εβραϊκή ημερομηνία και οι εβραϊκές γιορτές δεν εμφανίζονται.',
  'calendar.extras.hijriUnsupported':
    'Αυτό το πρόγραμμα περιήγησης δεν υποστηρίζει το ισλαμικό ημερολόγιο, γι’ αυτό η ισλαμική ημερομηνία και οι μουσουλμανικές γιορτές δεν εμφανίζονται.',
  // Multi-day holidays: "Day 2 of 8"
  'calendar.extras.dayOf': 'Ημέρα {index} από {count}',

  // The reminder choices of a calendar event, in this order (the event form's choice box, the event's lines in the exports)
  'calendar.event.reminder.1w': 'Μία εβδομάδα πριν',
  'calendar.event.reminder.3d': '3 ημέρες πριν',
  'calendar.event.reminder.1d': 'Μία ημέρα πριν',
  'calendar.event.reminder.1h': 'Μία ώρα πριν',
  'calendar.event.reminder.none': 'Χωρίς υπενθύμιση',

  'calendar.day.viewEntries': '{count, plural, one {Προβολή της καταχώρισης αυτής της ημέρας} other {Προβολή των # καταχωρίσεων αυτής της ημέρας}}',
  'calendar.day.eventsHeading': 'Συμβάντα αυτής της ημέρας',
  'calendar.day.noEvents': 'Δεν υπάρχουν ακόμη συμβάντα αυτή την ημέρα.',
  'calendar.day.addEvent': 'Προσθήκη συμβάντος',
  'calendar.day.eventsUnavailable': 'Τα συμβάντα θα είναι διαθέσιμα μόλις ενημερωθεί ο διακομιστής του ημερολογίου.',
  'calendar.day.eventsLoadFailed': 'Δεν ήταν δυνατή η φόρτωση των συμβάντων αυτής της ημέρας.',
  'calendar.event.timeRange': 'Από {start} έως {end}',
  'calendar.event.timeStart': 'Στις {start}',
  'calendar.event.reminderLine': 'Υπενθύμιση: {when}',

  'calendar.event.addTitle': 'Προσθήκη συμβάντος',
  'calendar.event.editTitle': 'Επεξεργασία συμβάντος: {name}',
  'calendar.event.forDate': 'Ημερομηνία: {date}',
  'calendar.event.field.name': 'Όνομα συμβάντος',
  'calendar.event.field.description': 'Περιγραφή συμβάντος',
  'calendar.event.field.start': 'Ώρα έναρξης',
  'calendar.event.field.end': 'Ώρα λήξης',
  'calendar.event.hint.end': 'Μπορείς να το αφήσεις κενό αν δεν υπάρχει ώρα λήξης.',
  'calendar.event.field.reminder': 'Υπενθύμιση για το συμβάν',
  'calendar.event.hint.reminder': 'Πότε να λάβεις υπενθύμιση πριν από την έναρξη του συμβάντος.',
  'calendar.event.reminderPassed': 'Η ώρα αυτής της υπενθύμισης έχει ήδη περάσει, γι’ αυτό δεν θα σταλεί υπενθύμιση.',
  'calendar.event.reminderOff': 'Οι υπενθυμίσεις είναι απενεργοποιημένες στις Ρυθμίσεις - Υπενθυμίσεις. Όσο είναι απενεργοποιημένες, δεν εμφανίζεται καμία υπενθύμιση.',
  'calendar.event.reminderWhileOpen': 'Σε υπολογιστή ή σε πρόγραμμα περιήγησης, η υπενθύμιση εμφανίζεται μόνο όσο το ημερολόγιο είναι ανοιχτό ή την επόμενη φορά που θα ανοίξει, αν το συμβάν δεν έχει αρχίσει ακόμη.',
  'calendar.event.submitAdd': 'Προσθήκη συμβάντος',
  'calendar.event.delete': 'Διαγραφή συμβάντος',
  'calendar.event.deleteConfirm.title': 'Διαγραφή του συμβάντος «{name}»;',
  'calendar.event.deleteConfirm.message': 'Ένα συμβάν που διαγράφηκε δεν μπορεί να ανακτηθεί. Ακυρώνεται και η υπενθύμισή του.',
  'calendar.event.discard.title': 'Απόρριψη των αλλαγών;',
  'calendar.event.discard.message': 'Όσα έγραψες σε αυτό το συμβάν δεν θα αποθηκευτούν.',
  'calendar.event.discard.keep': 'Συνέχεια επεξεργασίας',
  'calendar.event.discard.confirm': 'Χωρίς αποθήκευση',
  'calendar.event.error.name': 'Γράψε ένα όνομα για το συμβάν',
  'calendar.event.error.nameTooLong': 'Το όνομα μπορεί να έχει έως {max} χαρακτήρες',
  'calendar.event.error.descriptionTooLong': 'Η περιγραφή μπορεί να έχει έως {max} χαρακτήρες',
  'calendar.event.error.start': 'Επίλεξε ώρα έναρξης',
  'calendar.event.error.endAfterStart': 'Η ώρα λήξης πρέπει να είναι μετά την ώρα έναρξης',
  'calendar.event.added': 'Το συμβάν «{name}» προστέθηκε.',
  'calendar.event.saved': 'Το συμβάν «{name}» αποθηκεύτηκε.',
  'calendar.event.deleted': 'Το συμβάν «{name}» διαγράφηκε.',

  // The reminder of a calendar event as a notification (package 4): title, the body with the name, the body without it
  'calendar.event.notify.title': 'Υπενθύμιση συμβάντος',
  'calendar.event.notify.named': 'Το συμβάν «{name}» ξεκινά στις {date}, ώρα {time}.',
  'calendar.event.notify.generic': 'Ένα συμβάν του μηνιαίου ημερολογίου σου ξεκινά στις {date}, ώρα {time}.',
};
export default messages;
