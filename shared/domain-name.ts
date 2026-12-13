/**
 * The check of a domain name that the owner of the hosted server types in the "Domain" card (the Owner settings page;
 * docs/server-tasks/OWNER-PAGE.md part C). Two places use it:
 *   - the card, before it sends what the owner typed (src/pages/settings/DomainSection.tsx): a refusal is shown at the
 *     field (settings.domain.error.<reason>), and a name that cleaning changed is announced (settings.domain.note.cleaned);
 *   - the route that connects a domain (server/src/routes/server-domain.ts): the server's answer is the real check, with
 *     the field 'domain' (a reason becomes its key through DOMAIN_NAME_KEYS, server/src/hosted/domain-errors.ts), and
 *     with the server's own names as `ours`: its public host and the DIARY_EXTRA_HOSTS names.
 *
 * Pure and without imports: the route files are bundled into the desktop sidecar and the Android core, and the client
 * never imports server/src (its only shared alias is @shared).
 *
 * The scheme is removed with a regular expression on purpose: written as a string, a scheme followed by a name would
 * look like an address of the internet to the source audit (scripts/check-no-network.mjs) and to the audit of the
 * built app.
 */

/**
 * Why a name was refused:
 *   'empty'      nothing to check: nothing typed, or only a scheme, a path or a dot;
 *   'latinOnly'  a character outside printable ASCII: typed with another keyboard, for example the Hebrew one;
 *   'wildcard'   a "*" in it: a name for every subdomain cannot be connected here;
 *   'ip'         a numeric address: a ":" (an IPv6 address, or a port), the shape of an IPv4 address, or a last part
 *                of digits only;
 *   'oneWord'    a single part, with no dot (localhost itself is 'ours');
 *   'bad'        not a DNS name: a part that is empty, longer than DOMAIN_LABEL_MAX, holds a character other than a-z,
 *                0-9 and "-", or starts or ends with "-"; or more than DOMAIN_NAME_MAX characters in all;
 *   'ours'       a name that already belongs to the server or cannot be bought: fly.dev and every name under it,
 *                localhost and every name under it, a name ending in .local, .internal, .invalid, .test, .example or
 *                .home.arpa (home.arpa itself included), and the names the caller passes as `ours`.
 */
export type DomainNameProblem = 'empty' | 'latinOnly' | 'bad' | 'oneWord' | 'ip' | 'ours' | 'wildcard';

/**
 * The result of `checkDomainName`: the name to connect (lower case, cleaned) and whether cleaning changed more than
 * the white space at both ends and the case (the card then says which name it uses); or why the name was refused.
 */
export type DomainNameCheck = { ok: true; name: string; cleaned: boolean } | { ok: false; reason: DomainNameProblem };

/** The longest name: 253 characters, counted without a trailing dot. */
export const DOMAIN_NAME_MAX = 253;

/** The longest part (label) of a name: 63 characters. */
export const DOMAIN_LABEL_MAX = 63;

/** A leading "http://" or "https://" (see the module comment: never written as a string). */
const SCHEME = /^https?:\/\//i;
/** Where a path, a query or a fragment starts: everything from there on is removed. */
const PATH_START = /[/?#]/;
/** Printable ASCII (U+0020 to U+007E) and nothing else. */
const PRINTABLE_ASCII = /^[\x20-\x7e]*$/;
/** One part of a name: letters, digits and hyphens, DOMAIN_LABEL_MAX at most (the hyphen at either end is checked apart). */
const LABEL = /^[a-z0-9-]{1,63}$/;
/** The shape of an IPv4 address. */
const IPV4 = /^\d{1,3}(?:\.\d{1,3}){3}$/;
/** A part of digits only. */
const DIGITS = /^\d+$/;
/**
 * Names that belong to the server or can never be bought, each with every name under it: the server's own platform
 * (fly.dev), the loopback name (localhost, RFC 6761) and the reserved and private-use endings (.local of RFC 6762;
 * .invalid, .test and .example of RFC 6761; .internal, which ICANN keeps for private networks; .home.arpa of RFC 8375).
 */
const RESERVED_ZONES: readonly string[] = ['fly.dev', 'localhost', 'local', 'internal', 'invalid', 'test', 'example', 'home.arpa'];

/** A name of the caller's list as it is compared: trimmed, lower case, without a port and without a trailing dot. */
function hostName(host: string): string {
  return host.trim().toLowerCase().replace(/:\d+$/, '').replace(/\.$/, '');
}

/**
 * True when `name` is one of `ours`, both compared as `hostName` gives them (trimmed, lower case, without a port and
 * without a trailing dot). `checkDomainName` uses it for the name itself; the server also for the www name of a domain
 * (`www.<name>`), which becomes a live name too and so must not be one of its own names either.
 */
export function isOurName(name: string, ours: readonly string[]): boolean {
  const wanted = hostName(name);
  return wanted !== '' && ours.some((host) => hostName(host) === wanted);
}

/**
 * Checks a domain name typed by the owner, in this order:
 *   1. a string (else 'empty'); white space at both ends removed; lower case;
 *   2. cleaning: a leading "http://" or "https://" is removed, then everything from the first "/", "?" or "#", then
 *      one trailing dot, then a leading "www." when a dot still follows it (so "www.com" stays as it is);
 *   3. nothing left: 'empty';
 *   4. a character outside printable ASCII: 'latinOnly';
 *   5. a "*": 'wildcard';
 *   6. a ":", the shape of an IPv4 address, or a last part of digits only: 'ip';
 *   7. a single part: 'oneWord' ('ours' for localhost);
 *   8. a part outside [a-z0-9-]{1,63}, a part that starts or ends with "-", or more than DOMAIN_NAME_MAX characters:
 *      'bad';
 *   9. a reserved name (RESERVED_ZONES), or one of `ours` (compared as `hostName` gives it): 'ours'.
 * `cleaned` is true when step 2 changed the name. `ours`: the server passes its public host and the DIARY_EXTRA_HOSTS
 * names; the card passes nothing.
 */
export function checkDomainName(raw: unknown, ours: readonly string[] = []): DomainNameCheck {
  if (typeof raw !== 'string') return { ok: false, reason: 'empty' };
  const typed = raw.trim().toLowerCase();
  let name = typed.replace(SCHEME, '');
  const pathStart = name.search(PATH_START);
  if (pathStart >= 0) name = name.slice(0, pathStart);
  if (name.endsWith('.')) name = name.slice(0, -1);
  if (name.startsWith('www.') && name.indexOf('.', 4) > 4) name = name.slice(4);

  if (!name) return { ok: false, reason: 'empty' };
  if (!PRINTABLE_ASCII.test(name)) return { ok: false, reason: 'latinOnly' };
  if (name.includes('*')) return { ok: false, reason: 'wildcard' };
  const labels = name.split('.');
  if (name.includes(':') || IPV4.test(name) || DIGITS.test(labels[labels.length - 1])) return { ok: false, reason: 'ip' };
  if (labels.length < 2) return { ok: false, reason: name === 'localhost' ? 'ours' : 'oneWord' };
  if (name.length > DOMAIN_NAME_MAX || !labels.every((label) => LABEL.test(label) && !label.startsWith('-') && !label.endsWith('-'))) {
    return { ok: false, reason: 'bad' };
  }
  if (RESERVED_ZONES.some((zone) => name === zone || name.endsWith(`.${zone}`)) || isOurName(name, ours)) {
    return { ok: false, reason: 'ours' };
  }
  return { ok: true, name, cleaned: name !== typed };
}
