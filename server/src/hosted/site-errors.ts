/**
 * Catalogue keys and errors of the owner's Website card (docs/server-tasks/SITE-CARD.md, docs/server-tasks/OWNER-PAGE.md
 * part B): the address written on the website (`/api/server/site/shown/*`) and where the messages of its "Contact us"
 * form arrive (`/api/server/site/contact/*`) - the routes (routes/server-site.ts) and the controller
 * (hosted/site-contact.ts). Pure: no imports beyond the errors module and the types of the shared address check, so
 * the route file - which the desktop and Android bundles carry - stays free of the controller.
 *
 * Two refusals have no key here: a failure of the mail server while a code e-mail is handed over keeps its own
 * sentence (`mailApiError(e)` of mail/errors.ts: 502 'server.mail.error.*', as the Mail card's test e-mail), and the
 * owner changing between the gate and the commit is the 403 of the owner gate (hosted/owner.ts). The Domain card
 * (domain-errors.ts) reuses the two password refusals of this file.
 */
import type { ContactAddressProblem, ShownAddressProblem } from '@shared/contact-address';
import { ApiError } from '../errors';

/** 403 while the server has no Website-card controller (apps built without the hosted composition). */
export const SITE_UNAVAILABLE_KEY = 'server.site.unavailable';
/** 400 VALIDATION: the body is not a JSON object. */
export const SITE_BAD_BODY_KEY = 'server.site.badBody';
/** 400 VALIDATION (field 'address'): not an e-mail address (`checkContactAddress` reason 'bad'). */
export const SITE_ADDRESS_INVALID_KEY = 'server.site.addressInvalid';
/** 400 VALIDATION (field 'address'): a character outside printable ASCII (reason 'notLatin'). */
export const SITE_ADDRESS_LATIN_ONLY_KEY = 'server.site.addressLatinOnly';
/** 400 VALIDATION (field 'address'): not a Gmail address (reason 'notGmail'; CONTACT_ADDRESS_DOMAINS). */
export const SITE_NOT_GMAIL_KEY = 'server.site.notGmail';
/** 409 VALIDATION (field 'address'): the messages of the form already arrive at this address. */
export const SITE_SAME_AS_NOW_KEY = 'server.site.sameAsNow';
/**
 * 409: "Set the form back to the website's address" while there is nothing to undo (no address of the owner's for the
 * form in use and no unreadable file).
 */
export const SITE_ALREADY_PUBLISHED_KEY = 'server.site.alreadyPublished';
/**
 * 400 VALIDATION (field 'address'): an address for the website whose part before the "@" breaks Gmail's username rule
 * (`checkShownAddress` reason 'gmailName').
 */
export const SITE_SHOWN_NAME_KEY = 'server.site.shownName';
/** 409 VALIDATION (field 'address'): the website already shows this address. */
export const SITE_SHOWN_SAME_AS_NOW_KEY = 'server.site.shownSameAsNow';
/**
 * 409: "Back to the original address" while there is nothing to undo (no shown address of the owner's in force and no
 * unreadable file).
 */
export const SITE_ALREADY_ORIGINAL_KEY = 'server.site.alreadyOriginal';
/**
 * 409: the address written on the website cannot be changed on this server (`ServerSiteContact.shownAvailable` false:
 * the pages do not hold the original address, or the server has no pages). "Back to the original address" still works.
 */
export const SITE_SHOWN_UNAVAILABLE_KEY = 'server.site.shownUnavailable';
/** 400 VALIDATION (field 'password'): no account password in the body. */
export const SITE_PASSWORD_REQUIRED_KEY = 'server.site.passwordRequired';
/** 400 WRONG_PASSWORD (field 'password'): the account password is wrong - not 401, the session stays. */
export const SITE_WRONG_PASSWORD_KEY = 'server.site.wrongPassword';
/** 409: sending e-mail is not set up (the Mail card), so no code can be sent, for either address. Both "Back" buttons still work. */
export const SITE_SENDING_OFF_KEY = 'server.site.sendingOff';
/** 429: a code e-mail is being handed to the mail server right now ("cancel" and the view still answer). */
export const SITE_BUSY_KEY = 'server.site.busy';
/** 429 ({max}, {minutes}, Retry-After): SITE_CONTACT_CODES_PER_HOUR code e-mails were counted in the last hour. */
export const SITE_TOO_MANY_CODES_KEY = 'server.site.tooManyCodes';
/** 429 ({max}, {hours}, Retry-After): SITE_CONTACT_CODES_PER_DAY code e-mails were counted in the last 24 hours. */
export const SITE_TOO_MANY_CODES_DAY_KEY = 'server.site.tooManyCodesDay';
/** 409: no change waits for a code (it was cancelled, ended or replaced, or the server was restarted). */
export const SITE_NO_PENDING_KEY = 'server.site.noPending';
/** 409: the code of the waiting change has expired - the change ends. */
export const SITE_EXPIRED_KEY = 'server.site.expired';
/** 400 VALIDATION (field 'code'): not 6 digits once white space is removed - refused, and not counted as a try. */
export const SITE_CODE_MALFORMED_KEY = 'server.site.codeMalformed';
/** 400 VALIDATION (field 'code', {left}): a wrong code; {left} more tries before the change ends. */
export const SITE_CODE_WRONG_KEY = 'server.site.codeWrong';
/** 409 ({max} = SITE_CONTACT_MAX_TRIES): the last wrong code - the change ends. No field: the code step is gone. */
export const SITE_CODE_WRONG_LAST_KEY = 'server.site.codeWrongLast';
/** 409: "send again" was used SITE_CONTACT_MAX_RESENDS times for this change. */
export const SITE_NO_RESENDS_LEFT_KEY = 'server.site.noResendsLeft';
/** 500: the address could not be saved (nothing changed; a waiting change stays, so "confirm" can be tried again). */
export const SITE_FAILED_KEY = 'server.site.failed';

/** The text of each reason of `checkContactAddress` (shared/contact-address.ts), answered with the field 'address'. */
export const SITE_ADDRESS_KEYS: Readonly<Record<ContactAddressProblem, string>> = Object.freeze({
  bad: SITE_ADDRESS_INVALID_KEY,
  notLatin: SITE_ADDRESS_LATIN_ONLY_KEY,
  notGmail: SITE_NOT_GMAIL_KEY,
});

/**
 * The text of each reason of `checkShownAddress` (shared/contact-address.ts), answered with the field 'address': the
 * three texts of the form's address, and 'server.site.shownName' for Gmail's username rule.
 */
export const SITE_SHOWN_ADDRESS_KEYS: Readonly<Record<ShownAddressProblem, string>> = Object.freeze({
  bad: SITE_ADDRESS_INVALID_KEY,
  notLatin: SITE_ADDRESS_LATIN_ONLY_KEY,
  notGmail: SITE_NOT_GMAIL_KEY,
  gmailName: SITE_SHOWN_NAME_KEY,
});

const MINUTE_MS = 60_000;
const HOUR_MS = 60 * MINUTE_MS;

/** 403 'server.site.unavailable'. */
export function siteUnavailable(): ApiError {
  return ApiError.forbidden(SITE_UNAVAILABLE_KEY);
}

/** 400 'server.site.badBody'. */
export function siteBadBody(): ApiError {
  return ApiError.validation(SITE_BAD_BODY_KEY);
}

/** 400 VALIDATION (field 'address') with the text of `reason`. */
export function siteAddressError(reason: ContactAddressProblem): ApiError {
  return ApiError.validation(SITE_ADDRESS_KEYS[reason], 'address');
}

/** 409 VALIDATION (field 'address') 'server.site.sameAsNow'. */
export function siteSameAsNow(): ApiError {
  return ApiError.localized(409, 'VALIDATION', SITE_SAME_AS_NOW_KEY, undefined, 'address');
}

/** 409 'server.site.alreadyPublished'. */
export function siteAlreadyPublished(): ApiError {
  return ApiError.localized(409, 'FORBIDDEN', SITE_ALREADY_PUBLISHED_KEY);
}

/** 400 VALIDATION (field 'address') with the text of a reason of `checkShownAddress` (the address for the website). */
export function siteShownAddressError(reason: ShownAddressProblem): ApiError {
  return ApiError.validation(SITE_SHOWN_ADDRESS_KEYS[reason], 'address');
}

/** 409 VALIDATION (field 'address') 'server.site.shownSameAsNow'. */
export function siteShownSameAsNow(): ApiError {
  return ApiError.localized(409, 'VALIDATION', SITE_SHOWN_SAME_AS_NOW_KEY, undefined, 'address');
}

/** 409 'server.site.alreadyOriginal'. */
export function siteAlreadyOriginal(): ApiError {
  return ApiError.localized(409, 'FORBIDDEN', SITE_ALREADY_ORIGINAL_KEY);
}

/** 409 'server.site.shownUnavailable'. */
export function siteShownUnavailable(): ApiError {
  return ApiError.localized(409, 'FORBIDDEN', SITE_SHOWN_UNAVAILABLE_KEY);
}

/** 400 VALIDATION (field 'password') 'server.site.passwordRequired'. */
export function sitePasswordRequired(): ApiError {
  return ApiError.validation(SITE_PASSWORD_REQUIRED_KEY, 'password');
}

/** 400 WRONG_PASSWORD (field 'password') 'server.site.wrongPassword'. */
export function siteWrongPassword(): ApiError {
  return ApiError.localized(400, 'WRONG_PASSWORD', SITE_WRONG_PASSWORD_KEY, undefined, 'password');
}

/** 409 'server.site.sendingOff'. */
export function siteSendingOff(): ApiError {
  return ApiError.localized(409, 'FORBIDDEN', SITE_SENDING_OFF_KEY);
}

/** 429 'server.site.busy'. */
export function siteBusy(): ApiError {
  return ApiError.localized(429, 'FORBIDDEN', SITE_BUSY_KEY);
}

/**
 * 429 'server.site.tooManyCodes' ({max}, {minutes}): `retryAfterMs` = the time until the oldest code e-mail counted in
 * the hour leaves it. The sentence names the minutes (rounded up, at least 1), because the apps cannot read
 * `Retry-After` on this path; the header is set as well, in seconds (at least 1).
 */
export function siteTooManyCodes(max: number, retryAfterMs: number): ApiError {
  const e = ApiError.localized(429, 'FORBIDDEN', SITE_TOO_MANY_CODES_KEY, { max, minutes: Math.max(1, Math.ceil(retryAfterMs / MINUTE_MS)) });
  e.retryAfterSec = Math.max(1, Math.ceil(retryAfterMs / 1000));
  return e;
}

/** 429 'server.site.tooManyCodesDay' ({max}, {hours}): the same for the 24 hours; the hours rounded up, at least 1. */
export function siteTooManyCodesDay(max: number, retryAfterMs: number): ApiError {
  const e = ApiError.localized(429, 'FORBIDDEN', SITE_TOO_MANY_CODES_DAY_KEY, { max, hours: Math.max(1, Math.ceil(retryAfterMs / HOUR_MS)) });
  e.retryAfterSec = Math.max(1, Math.ceil(retryAfterMs / 1000));
  return e;
}

/** 409 'server.site.noPending'. */
export function siteNoPending(): ApiError {
  return ApiError.localized(409, 'FORBIDDEN', SITE_NO_PENDING_KEY);
}

/** 409 'server.site.expired'. */
export function siteExpired(): ApiError {
  return ApiError.localized(409, 'FORBIDDEN', SITE_EXPIRED_KEY);
}

/** 400 VALIDATION (field 'code') 'server.site.codeMalformed'. */
export function siteCodeMalformed(): ApiError {
  return ApiError.validation(SITE_CODE_MALFORMED_KEY, 'code');
}

/** 400 VALIDATION (field 'code') 'server.site.codeWrong' with the tries that are left (at least 1). */
export function siteCodeWrong(left: number): ApiError {
  return ApiError.validation(SITE_CODE_WRONG_KEY, 'code', { left });
}

/** 409 'server.site.codeWrongLast' ({max} = the wrong codes a change allows). */
export function siteCodeWrongLast(max: number): ApiError {
  return ApiError.localized(409, 'FORBIDDEN', SITE_CODE_WRONG_LAST_KEY, { max });
}

/** 409 'server.site.noResendsLeft'. */
export function siteNoResendsLeft(): ApiError {
  return ApiError.localized(409, 'FORBIDDEN', SITE_NO_RESENDS_LEFT_KEY);
}

/** 500 'server.site.failed'. */
export function siteFailed(): ApiError {
  return ApiError.localized(500, 'IO', SITE_FAILED_KEY);
}
