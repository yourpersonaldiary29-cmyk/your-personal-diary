/**
 * Strings of the owner's "Website" card (SiteSection.tsx and its "Contact us" part, SiteContact.tsx; catalogue keys
 * 'settings.site.*' in shared/i18n/messages/<locale>/settings.ts), resolved in the current UI language. Like `SVT`,
 * every member is a getter or a function so call sites always read the live language. The part "Files on the
 * Downloads page" keeps its own texts (`DLT` in serverTexts.ts); the shared ones (Refresh, the account password,
 * the e-mail outcome) come from `SVT` and `emailOutcome` there.
 */
import type { ContactAddressProblem } from '@shared/contact-address';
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

  // Results (each followed by what happened to the e-mail about it: noticeOutcome in SiteContact.tsx - emailOutcome,
  // or `noAddress` when the copy went to the address written on the website)
  changed: (address: string) => tr('settings.site.contact.changed', { address }),
  get checkIt() {
    return tr('settings.site.contact.checkIt');
  },
  get publishedTyped() {
    return tr('settings.site.contact.publishedTyped');
  },

  // Back to the address written on the website (a confirmation dialog with the account password)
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
};
