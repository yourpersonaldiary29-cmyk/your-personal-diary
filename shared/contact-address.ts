/**
 * The checks of the two addresses that the owner of the hosted server chooses in the "Website" card (the Owner
 * settings page; docs/server-tasks/SITE-CARD.md, docs/server-tasks/OWNER-PAGE.md part B):
 *   - `checkContactAddress`: where the messages of the website's "Contact us" form arrive;
 *   - `checkShownAddress`: the address written on the website - the same check, plus Gmail's username rule before
 *     the "@", so that the address is safe as it is in HTML text, in a quoted attribute and in a `mailto:` link.
 * Three places use each of them:
 *   - the routes that start a change (server/src/routes/server-site.ts): the server's answer is the real check, with
 *     the field 'address' (a reason becomes its key through SITE_ADDRESS_KEYS or SITE_SHOWN_ADDRESS_KEYS,
 *     server/src/hosted/site-errors.ts);
 *   - the store when it reads a saved address back at start (server/src/hosted/site-contact.ts): an address that
 *     fails here is a damaged file, kept but not used;
 *   - the card, before it sends what the owner typed (src/pages/settings/SiteSection.tsx, SiteShown.tsx), with the
 *     domains the server reports (`ServerSiteContact.domains`), so that an older app never refuses what a newer
 *     server accepts.
 *
 * Pure and without imports: the route files are bundled into the desktop sidecar and the Android core, and the
 * client never imports server/src (its only shared alias is @shared). The shape check is a copy of the private
 * pattern of `isMailAddress` (server/src/mail/mime.ts); a server test asserts that every value accepted here also
 * passes `isMailAddress`, so this check can never be looser than the mailer.
 *
 * The address is kept as the owner typed it (trimmed): the part before the "@" may in theory depend on upper and
 * lower case. Comparisons ("is it the address in use?", "is it the published address?", "are the two entries the
 * same?") ignore case: `sameContactAddress`.
 */

/**
 * The domains an address of the form may have: Gmail only (decision D4, docs/server-tasks/SITE-CARD.md). The privacy
 * policy says in all 20 languages that the messages of the contact form are sent to "our mailbox"
 * (legal/privacy/privacy-<language>.md line 47), that they are sent with Gmail and that our mailbox is a Gmail mailbox
 * (line 91), and that they are not shared with anyone else (line 95). Another provider, or a mailbox forwarded to one,
 * would make the published policy false: widen this list only together with a change of the privacy policy, in a new
 * version of the website.
 */
export const CONTACT_ADDRESS_DOMAINS: readonly string[] = Object.freeze(['gmail.com', 'googlemail.com']);

/** The longest address: 254 characters, the limit of `isMailAddress` (server/src/mail/mime.ts). */
export const CONTACT_ADDRESS_MAX = 254;

/**
 * Why an address was refused:
 *   'bad'       not an e-mail address: not a string, empty, a control character or a space in it, longer than
 *               CONTACT_ADDRESS_MAX, or not of the shape name@domain;
 *   'notLatin'  a character outside printable ASCII: typed with another keyboard, for example the Hebrew one;
 *   'notGmail'  a valid address whose domain is not in the list.
 */
export type ContactAddressProblem = 'bad' | 'notLatin' | 'notGmail';

/** The result of `checkContactAddress`: the address to use (trimmed, as typed), or why it was refused. */
export type ContactAddressCheck = { ok: true; address: string } | { ok: false; reason: ContactAddressProblem };

/** Control characters: C0, DEL and C1. */
const CONTROL_CHARACTER = /[\u0000-\u001f\u007f-\u009f]/;
/**
 * The Unicode line and paragraph separators (U+2028, U+2029) end a line as well. Given by number on purpose, as in
 * server/src/hosted/contact.ts: written as characters they would end the line of this source file.
 */
const LINE_SEPARATORS = [String.fromCharCode(0x2028), String.fromCharCode(0x2029)];
/** Printable ASCII (U+0020 to U+007E) and nothing else. */
const PRINTABLE_ASCII = /^[\x20-\x7e]*$/;
/** A copy of ADDRESS_PATTERN of server/src/mail/mime.ts (private there): a plain addr-spec with an ASCII domain. */
const ADDRESS_PATTERN = /^[^\s@<>()[\]\\,;:"]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)+$/;

/**
 * Checks an address typed for the "Contact us" form, in this order:
 *   1. a string; white space at both ends removed; not empty (else 'bad');
 *   2. no control character at all: U+0000-U+001F, U+007F, U+0080-U+009F, U+2028, U+2029 (else 'bad');
 *   3. printable ASCII only, U+0020-U+007E (else 'notLatin'), and no space (else 'bad');
 *   4. at most CONTACT_ADDRESS_MAX characters (else 'bad');
 *   5. the shape of `isMailAddress`: one "@", no <>()[]\,;:" before it, a domain of letters, digits and hyphens with
 *      at least one dot (else 'bad');
 *   6. the domain (after the "@"), compared without regard to case, is one of `domains` (else 'notGmail').
 * `domains` defaults to CONTACT_ADDRESS_DOMAINS; the card passes the list the server reported.
 */
export function checkContactAddress(raw: unknown, domains: readonly string[] = CONTACT_ADDRESS_DOMAINS): ContactAddressCheck {
  if (typeof raw !== 'string') return { ok: false, reason: 'bad' };
  const address = raw.trim();
  if (!address || CONTROL_CHARACTER.test(address) || LINE_SEPARATORS.some((separator) => address.includes(separator))) return { ok: false, reason: 'bad' };
  if (!PRINTABLE_ASCII.test(address)) return { ok: false, reason: 'notLatin' };
  if (address.includes(' ') || address.length > CONTACT_ADDRESS_MAX || !ADDRESS_PATTERN.test(address)) return { ok: false, reason: 'bad' };
  const domain = address.slice(address.lastIndexOf('@') + 1).toLowerCase();
  return domains.some((allowed) => allowed.toLowerCase() === domain) ? { ok: true, address } : { ok: false, reason: 'notGmail' };
}

/**
 * Why an address for the website was refused: the three reasons of `checkContactAddress`, or
 *   'gmailName'  a valid Gmail address whose part before the "@" breaks Gmail's username rule (only letters, digits
 *                and periods; no two periods in a row and none at the start or the end).
 */
export type ShownAddressProblem = ContactAddressProblem | 'gmailName';

/** The result of `checkShownAddress`: the address to use (trimmed, as typed), or why it was refused. */
export type ShownAddressCheck = { ok: true; address: string } | { ok: false; reason: ShownAddressProblem };

/**
 * Gmail's own username rule (support.google.com/mail/answer/9211434, read 2026-12-11): letters, digits and periods,
 * with no two periods in a row and none at the start or the end. Upper case is accepted, as Gmail ignores case.
 */
const GMAIL_NAME_PATTERN = /^[A-Za-z0-9]+(?:\.[A-Za-z0-9]+)*$/;

/**
 * Checks an address typed for the website (the address written on its pages, the privacy policy, the terms, the
 * support page and the account-deletion page), in two steps:
 *   1. `checkContactAddress(raw, domains)`, with its reasons 'bad', 'notLatin' and 'notGmail' unchanged;
 *   2. the part before the "@" must match Gmail's username rule (else 'gmailName').
 * Why the second step: RFC 6068 section 2 says that % / ? # [ ] & ; = must be percent-encoded in a `mailto:` address,
 * and `checkContactAddress` alone lets "a?cc=x@gmail.com" through, which a `mailto:` link would read as "to a, Cc
 * x@gmail.com". An address that passes this check is safe as it is in HTML text, in a quoted attribute and in a
 * `mailto:` link. Nothing real is lost: no gmail.com mailbox has other characters. (A "+tag" address is refused too.)
 * The address of the form keeps `checkContactAddress` alone.
 */
export function checkShownAddress(raw: unknown, domains: readonly string[] = CONTACT_ADDRESS_DOMAINS): ShownAddressCheck {
  const first = checkContactAddress(raw, domains);
  if (!first.ok) return first;
  const name = first.address.slice(0, first.address.lastIndexOf('@'));
  return GMAIL_NAME_PATTERN.test(name) ? first : { ok: false, reason: 'gmailName' };
}

/**
 * True when `a` and `b` name the same address: compared trimmed and without regard to case (as `normalizeEmail` of
 * server/src/security/accounts.ts compares account addresses). False when either is missing or empty.
 */
export function sameContactAddress(a: string | null | undefined, b: string | null | undefined): boolean {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const left = a.trim().toLowerCase();
  return left !== '' && left === b.trim().toLowerCase();
}
