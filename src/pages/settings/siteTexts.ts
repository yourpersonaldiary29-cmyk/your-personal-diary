/**
 * Strings of the owner's "Website" card (SiteSection.tsx, its part "The address written on the website", SiteShown.tsx,
 * and its "Contact us" part, SiteContact.tsx; catalogue keys 'settings.site.*' in
 * shared/i18n/messages/<locale>/settings.ts), resolved in the current UI language. Like `SVT`, every member is a getter
 * or a function so call sites always read the live language. The members of the address written on the website start
 * with `shown` (keys 'settings.site.shown.*'); that part also reuses the form's texts where the design says so
 * (`isOwn`, `newAddress`, `repeat`, `mismatch`, `invalid`, `latinOnly`, `notGmail`, `duty`, `noticeHint`, `noAddress`,
 * `sendCode`, `cancelled` and the code step's texts). The part "Files on the Downloads page" keeps its own texts (`DLT`
 * in serverTexts.ts); the shared ones (Refresh, the account password, the e-mail outcome) come from `SVT` and
 * `emailOutcome` there.
 */
import type { ContactAddressProblem, ShownAddressProblem } from '@shared/contact-address';
import { tr } from '@/i18n/runtime';

export const SITE = {
  get title() {
    return tr('settings.site.title');
  },
  get intro() {
    return tr('settings.site.intro');
  },
  get refreshed() {
    return tr('settings.site.refreshed');
  },
  /** "Open the Downloads page" (the link of the card's intro; the update screen's own label). */
  get openDownloads() {
    return tr('shell.update.openDownloads');
  },
  /** The address to open by hand when the Windows or Mac app could not open the page. */
  openByHand: (url: string) => tr('shell.legal.openInBrowser', { url }),

  // The "Contact us" form: where its messages arrive now
  get contactTitle() {
    return tr('settings.site.contact.title');
  },
  arrivesAt: (address: string) => tr('settings.site.contact.arrivesAt', { address }),
  get isPublished() {
    return tr('settings.site.contact.isPublished');
  },
  isOwn: (date: string) => tr('settings.site.contact.isOwn', { date }),
  get none() {
    return tr('settings.site.contact.none');
  },
  get savedUnreadable() {
    return tr('settings.site.contact.savedUnreadable');
  },
  onlyFormNow: (published: string) => tr('settings.site.contact.onlyFormNow', { published }),
  get keepReading() {
    return tr('settings.site.contact.keepReading');
  },
  get sendingOff() {
    return tr('settings.site.contact.sendingOff');
  },
  get formOff() {
    return tr('settings.site.contact.formOff');
  },
  get olderServer() {
    return tr('settings.site.contact.olderServer');
  },
  get noAddress() {
    return tr('settings.site.contact.noAddress');
  },

  // A new address: the form that sends a code to it
  get change() {
    return tr('settings.site.contact.change');
  },
  get formTitle() {
    return tr('settings.site.contact.formTitle');
  },
  onlyFormNew: (published: string) => tr('settings.site.contact.onlyFormNew', { published }),
  get newAddress() {
    return tr('settings.site.contact.newAddress');
  },
  get newAddressHint() {
    return tr('settings.site.contact.newAddressHint');
  },
  get duty() {
    return tr('settings.site.contact.duty');
  },
  get repeat() {
    return tr('settings.site.contact.repeat');
  },
  get mismatch() {
    return tr('settings.site.contact.mismatch');
  },
  get invalid() {
    return tr('settings.site.contact.invalid');
  },
  get latinOnly() {
    return tr('settings.site.contact.latinOnly');
  },
  get notGmail() {
    return tr('settings.site.contact.notGmail');
  },
  /** The sentence for a refusal of the shared check (`checkContactAddress`); an empty field is 'bad' too. */
  addressProblem: (reason: ContactAddressProblem) => {
    switch (reason) {
      case 'notLatin':
        return tr('settings.site.contact.latinOnly');
      case 'notGmail':
        return tr('settings.site.contact.notGmail');
      default:
        return tr('settings.site.contact.invalid');
    }
  },
  get sameAsNow() {
    return tr('settings.site.contact.sameAsNow');
  },
  get noticeHint() {
    return tr('settings.site.contact.noticeHint');
  },
  get sendCode() {
    return tr('settings.site.contact.sendCode');
  },
  get cancelled() {
    return tr('settings.site.contact.cancelled');
  },
  codeFailed: (message: string) => tr('settings.site.contact.codeFailed', { message }),

  // The change that waits for its code (on every device of the owner)
  get pendingTitle() {
    return tr('settings.site.contact.pendingTitle');
  },
  codeSent: (address: string) => tr('settings.site.contact.codeSent', { address }),
  codeUntil: (time: string) => tr('settings.site.contact.codeUntil', { time }),
  get noMail() {
    return tr('settings.site.contact.noMail');
  },
  get pendingNotYou() {
    return tr('settings.site.contact.pendingNotYou');
  },
  get resend() {
    return tr('settings.site.contact.resend');
  },
  resent: (time: string) => tr('settings.site.contact.resent', { time }),
  get cancelChange() {
    return tr('settings.site.contact.cancelChange');
  },
  get changeCancelled() {
    return tr('settings.site.contact.changeCancelled');
  },

  // Results (each followed by what happened to the e-mail about it: noticeOutcome in siteStep.tsx - emailOutcome, or
  // `noAddress` when the copy went to the original address of the website)
  changed: (address: string) => tr('settings.site.contact.changed', { address }),
  get checkIt() {
    return tr('settings.site.contact.checkIt');
  },
  get publishedTyped() {
    return tr('settings.site.contact.publishedTyped');
  },

  // "Set the form back to the website's address" (a confirmation dialog with the account password; "Go back" is the
  // confirm button of both parts' dialogs)
  get back() {
    return tr('settings.site.contact.back');
  },
  get backTitle() {
    return tr('settings.site.contact.backTitle');
  },
  backMessage: (published: string) => tr('settings.site.contact.backMessage', { published }),
  get backConfirm() {
    return tr('settings.site.contact.backConfirm');
  },
  backDone: (published: string) => tr('settings.site.contact.backDone', { published }),
  /** In the "Contact us" part while a change of the address written on the website waits for its code. */
  get contactOtherWaiting() {
    return tr('settings.site.contact.otherWaiting');
  },

  // The address written on the website (SiteShown.tsx): what the website shows now and where it comes from
  get shownTitle() {
    return tr('settings.site.shown.title');
  },
  shownNow: (published: string) => tr('settings.site.shown.now', { published }),
  get shownIsOriginal() {
    return tr('settings.site.shown.isOriginal');
  },
  get shownWhere() {
    return tr('settings.site.shown.where');
  },
  // What stays on the original address (design B.11): the store listings, and the mailbox people wrote to before
  shownStoresKeep: (original: string) => tr('settings.site.shown.storesKeep', { original }),
  get shownKeepReading() {
    return tr('settings.site.shown.keepReading');
  },
  get shownUnreadable() {
    return tr('settings.site.shown.unreadable');
  },
  get shownUnavailable() {
    return tr('settings.site.shown.unavailable');
  },
  get shownSendingOff() {
    return tr('settings.site.shown.sendingOff');
  },
  /** In this part while a change of the address of the "Contact us" form waits for its code. */
  get shownOtherWaiting() {
    return tr('settings.site.shown.otherWaiting');
  },
  /** In either part, in place of its "Change" button, while the change form of the other part is open (one form at a time). */
  get otherFormOpen() {
    return tr('settings.site.otherFormOpen');
  },

  // A new address for the website: the form that sends a code to it
  get shownChange() {
    return tr('settings.site.shown.change');
  },
  get shownFormTitle() {
    return tr('settings.site.shown.formTitle');
  },
  get shownHint() {
    return tr('settings.site.shown.hint');
  },
  /** What happens to the form's messages, said before the code is sent: they follow the new address... */
  get shownFormFollows() {
    return tr('settings.site.shown.formFollows');
  },
  /** ...or they stay at the address the owner chose for the form (also in the dialog of "Back to the original address"). */
  shownFormStays: (address: string) => tr('settings.site.shown.formStays', { address }),
  get shownNotGmailName() {
    return tr('settings.site.shown.notGmailName');
  },
  /**
   * The sentence for a refusal of the shared check of this part (`checkShownAddress`): the form's sentences for the
   * three reasons of `checkContactAddress` (an empty field is 'bad' too), and Gmail's username rule for 'gmailName'.
   */
  shownAddressProblem: (reason: ShownAddressProblem): string => {
    switch (reason) {
      case 'gmailName':
        return tr('settings.site.shown.notGmailName');
      case 'notLatin':
        return tr('settings.site.contact.latinOnly');
      case 'notGmail':
        return tr('settings.site.contact.notGmail');
      default:
        return tr('settings.site.contact.invalid');
    }
  },
  get shownSameAsNow() {
    return tr('settings.site.shown.sameAsNow');
  },

  // The change of this part that waits for its code: its own sentences (the rest of the step is the form's)
  shownCodeUntil: (time: string) => tr('settings.site.shown.codeUntil', { time }),
  get shownChangeCancelled() {
    return tr('settings.site.shown.changeCancelled');
  },

  // Results of this part (each followed by what happened to the e-mail about it, as in the form's part)
  shownChanged: (address: string) => tr('settings.site.shown.changed', { address }),
  get shownChangedForm() {
    return tr('settings.site.shown.changedForm');
  },
  shownChangedFormStays: (address: string) => tr('settings.site.shown.changedFormStays', { address }),
  get shownCheckIt() {
    return tr('settings.site.shown.checkIt');
  },
  get shownOriginalTyped() {
    return tr('settings.site.shown.originalTyped');
  },

  // "Back to the original address" (a confirmation dialog with the account password; its button is `backConfirm`)
  get shownBack() {
    return tr('settings.site.shown.back');
  },
  get shownBackTitle() {
    return tr('settings.site.shown.backTitle');
  },
  shownBackMessage: (original: string) => tr('settings.site.shown.backMessage', { original }),
  get shownBackFormFollows() {
    return tr('settings.site.shown.backFormFollows');
  },
  shownBackDone: (original: string) => tr('settings.site.shown.backDone', { original }),
};
