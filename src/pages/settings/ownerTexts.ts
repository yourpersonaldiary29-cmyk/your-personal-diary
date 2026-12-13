/**
 * Strings of the "Owner settings" page (src/pages/OwnerSettingsPage.tsx) and of its pointer card in Settings
 * (OwnerPointerCard.tsx), resolved in the current UI language: catalogue keys 'settings.owner.*' and
 * 'settings.ownerPointer.*' in shared/i18n/messages/<locale>/settings.ts, and the page title
 * 'shell.route.ownerSettings'. Like `SITE` and `SVT`, every member is a getter so call sites read the live language.
 */
import { tr } from '@/i18n/runtime';

export const OWT = {
  /** "Owner settings": the page's h1 and the pointer card's h2 (the route title, the owner's own words). */
  get title() {
    return tr('shell.route.ownerSettings');
  },
  /** The paragraph under the h1, in every state of the page. */
  get intro() {
    return tr('settings.owner.intro');
  },
  /** The details of the server could not be read (followed by "Try again"). */
  get loadFailed() {
    return tr('settings.owner.loadFailed');
  },
  /** The server does not count this account as its owner right now (DIARY_OWNER_ID changed): no card. */
  get notOwnerNow() {
    return tr('settings.owner.notOwnerNow');
  },
  /** The pointer card's sentence: which cards are on the page, and where the page is in the menu. */
  get pointerText() {
    return tr('settings.ownerPointer.text');
  },
  /** The pointer card's link button. */
  get pointerOpen() {
    return tr('settings.ownerPointer.open');
  },
};
