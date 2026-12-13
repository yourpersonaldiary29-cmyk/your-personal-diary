/**
 * Catalogue keys and errors of the owner's Domain card (docs/server-tasks/OWNER-PAGE.md part C): the routes
 * (routes/server-domain.ts) and the controller (hosted/site-domain.ts). Pure: no imports beyond the errors module and
 * a type of the shared name check, so the route file - which the desktop and Android bundles carry - stays free of the
 * controller and of the Fly.io certificate client (hosted/fly-certs.ts).
 *
 * Two refusals have no key here: the account password in `POST /api/server/domain/connect` and `/remove` is answered
 * with the Website card's 'server.site.passwordRequired' and 'server.site.wrongPassword' (`sitePasswordRequired`,
 * `siteWrongPassword` of site-errors.ts, imported by the route itself), and the owner changing between the gate and
 * the work is the 403 of the owner gate (hosted/owner.ts). The checks of `POST /api/server/domain/check` never refuse
 * because of a spent budget: the view says when Fly.io can be asked again (`ServerDomainName.nextCheckAt`).
 */
import type { DomainNameProblem } from '@shared/domain-name';
import { ApiError } from '../errors';

/** 403 while the server has no Domain-card controller (apps built without the hosted composition). */
export const DOMAIN_UNAVAILABLE_KEY = 'server.domain.unavailable';
/** 400 VALIDATION: the body is not a JSON object, `domain` is not a string of at most 300 characters, or `www` is not a boolean. */
export const DOMAIN_BAD_BODY_KEY = 'server.domain.badBody';
/** 409: the server has no domain key, or not one of the shape of a Fly.io key (`ServerDomain.key` 'missing' or 'invalid'). */
export const DOMAIN_NO_KEY_KEY = 'server.domain.noKey';
/** 409: Fly.io refused the domain key (401 or 403; `ServerDomain.key` 'refused'): no Fly.io call until a restart with a new key. */
export const DOMAIN_KEY_REFUSED_KEY = 'server.domain.keyRefused';
/** 409: the server does not run on Fly.io (no valid FLY_APP_NAME; `ServerDomain.onFly` false). */
export const DOMAIN_NOT_ON_FLY_KEY = 'server.domain.notOnFly';
/** 409: "connect" while a domain is connected (one domain at a time: remove it first). */
export const DOMAIN_ALREADY_KEY = 'server.domain.already';
/** 409: "check" or "remove" while no domain is connected. */
export const DOMAIN_NONE_KEY = 'server.domain.none';
/** 429: a connect or a remove is running right now. */
export const DOMAIN_BUSY_KEY = 'server.domain.busy';
/** 503: Fly.io did not answer (no connection, a time-out or a 5xx) while connecting: nothing was saved. */
export const DOMAIN_FLY_UNAVAILABLE_KEY = 'server.domain.flyUnavailable';
/** 409: Fly.io refused the name (another 4xx, for example a name already taken by another app at Fly.io): nothing was saved. */
export const DOMAIN_FLY_REFUSED_KEY = 'server.domain.flyRefused';
/** 502: Fly.io answered in a way the server does not understand: nothing was saved. */
export const DOMAIN_FLY_CHANGED_KEY = 'server.domain.flyChanged';
/** 500: domain.json could not be written: the name was removed at Fly.io again (one try), and the domain is not connected. */
export const DOMAIN_FAILED_KEY = 'server.domain.failed';

/** The text of each reason of `checkDomainName` (shared/domain-name.ts), answered with the field 'domain'. */
export const DOMAIN_NAME_KEYS: Readonly<Record<DomainNameProblem, string>> = Object.freeze({
  empty: 'server.domain.name.empty',
  latinOnly: 'server.domain.name.latinOnly',
  bad: 'server.domain.name.bad',
  oneWord: 'server.domain.name.oneWord',
  ip: 'server.domain.name.ip',
  ours: 'server.domain.name.ours',
  wildcard: 'server.domain.name.wildcard',
});

/** 403 'server.domain.unavailable'. */
export function domainUnavailable(): ApiError {
  return ApiError.forbidden(DOMAIN_UNAVAILABLE_KEY);
}

/** 400 'server.domain.badBody'. */
export function domainBadBody(): ApiError {
  return ApiError.validation(DOMAIN_BAD_BODY_KEY);
}

/** 400 VALIDATION (field 'domain') with the text of `reason`. */
export function domainNameError(reason: DomainNameProblem): ApiError {
  return ApiError.validation(DOMAIN_NAME_KEYS[reason], 'domain');
}

/** 409 'server.domain.noKey'. */
export function domainNoKey(): ApiError {
  return ApiError.localized(409, 'FORBIDDEN', DOMAIN_NO_KEY_KEY);
}

/** 409 'server.domain.keyRefused'. */
export function domainKeyRefused(): ApiError {
  return ApiError.localized(409, 'FORBIDDEN', DOMAIN_KEY_REFUSED_KEY);
}

/** 409 'server.domain.notOnFly'. */
export function domainNotOnFly(): ApiError {
  return ApiError.localized(409, 'FORBIDDEN', DOMAIN_NOT_ON_FLY_KEY);
}

/** 409 'server.domain.already'. */
export function domainAlready(): ApiError {
  return ApiError.localized(409, 'FORBIDDEN', DOMAIN_ALREADY_KEY);
}

/** 409 'server.domain.none'. */
export function domainNone(): ApiError {
  return ApiError.localized(409, 'FORBIDDEN', DOMAIN_NONE_KEY);
}

/** 429 'server.domain.busy'. */
export function domainBusy(): ApiError {
  return ApiError.localized(429, 'FORBIDDEN', DOMAIN_BUSY_KEY);
}

/** 503 'server.domain.flyUnavailable'. */
export function domainFlyUnavailable(): ApiError {
  return ApiError.localized(503, 'OTHER', DOMAIN_FLY_UNAVAILABLE_KEY);
}

/** 409 'server.domain.flyRefused'. */
export function domainFlyRefused(): ApiError {
  return ApiError.localized(409, 'FORBIDDEN', DOMAIN_FLY_REFUSED_KEY);
}

/** 502 'server.domain.flyChanged'. */
export function domainFlyChanged(): ApiError {
  return ApiError.localized(502, 'OTHER', DOMAIN_FLY_CHANGED_KEY);
}

/** 500 'server.domain.failed'. */
export function domainFailed(): ApiError {
  return ApiError.localized(500, 'IO', DOMAIN_FAILED_KEY);
}
