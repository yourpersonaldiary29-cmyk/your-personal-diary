/**
 * Hosted mode: the two addresses of the owner's Website card (docs/server-tasks/SITE-CARD.md, docs/server-tasks/
 * OWNER-PAGE.md part B) - the address written on the website, and where the messages of its "Contact us" form arrive.
 * Owner only and HTTPS only, exactly like the Downloads routes of the same card (routes/server-downloads.ts): a stranger
 * learns nothing.
 *
 *   GET  /api/server/site/contact           -> ServerSiteContact (with the signed-in owner's account address)
 *   POST /api/server/site/shown/change      { address, password } -> ServerSiteContactResult: a code e-mailed to the new
 *                                           address for the website (`contact.pending` of kind 'shown', `email` null);
 *                                           the original address itself goes back to it at once, as "shown/reset"
 *   POST /api/server/site/shown/reset       { password } -> ServerSiteContactResult: the website shows its original
 *                                           address again (`email` set)
 *   POST /api/server/site/contact/change    { address, password } -> ServerSiteContactResult: a code e-mailed to the
 *                                           new address for the form (`contact.pending` of kind 'arrival', `email`
 *                                           null); the address written on the website goes back to it at once, as
 *                                           "reset" (`email` set)
 *   POST /api/server/site/contact/resend    (no body) -> ServerSiteContactResult: the same code again, its minutes restarted
 *   POST /api/server/site/contact/confirm   { code } -> ServerSiteContactResult: the new address in use (`email` set)
 *   POST /api/server/site/contact/cancel    (no body) -> ServerSiteContactResult: the waiting change forgotten
 *   POST /api/server/site/contact/reset     { password } -> ServerSiteContactResult: the form follows the address written
 *                                           on the website (`email` set)
 * One change waits for its code at a time, of either kind: "resend", "confirm" and "cancel" act on it.
 *
 * Every success is 200. Every POST goes: the rate limit, the session, HTTPS / guest / owner (ownerOnly), the
 * controller, the body, the checks that cost nothing - so that a refusal there spends no password attempt - then the
 * password where one is named (AuthService.verifyPassword: the confirmation lockout counts it), then the work. The code
 * of a change is checked by the controller with its own tries; it never counts toward the password lockout, so wrong
 * codes cannot lock the owner's password steps. "Resend", "confirm" and "cancel" need no password and work from any
 * session of the owner (the waiting change belongs to the owner account).
 *
 * The work is done by the controller of the hosted composition (`HostedAppOptions.siteContact`,
 * server/src/hosted/site-contact.ts): this file is bundled into the desktop sidecar and the Android core too, so it
 * imports nothing of it - only the pure keys of hosted/site-errors.ts and the pure address checks of
 * shared/contact-address.ts. A failed code e-mail arrives here already as the 502 of `mailApiError` (the controller
 * answers it), so no error of the mail server reaches the error handler, which logs unexpected errors whole.
 */
import { Router, type NextFunction, type Request, type Response } from 'express';
import { checkContactAddress, checkShownAddress } from '@shared/contact-address';
import { isLocale } from '@shared/i18n';
import type { AppDeps } from '../app';
import { ApiError } from '../errors';
import { hostedOwnerGate } from '../hosted/owner';
import {
  siteAddressError,
  siteBadBody,
  siteCodeMalformed,
  sitePasswordRequired,
  siteShownAddressError,
  siteUnavailable,
  siteWrongPassword,
} from '../hosted/site-errors';
import type { DownloadNotice, HostedAppOptions, SiteContactController } from '../hosted/types';
import { isSecureRequest, rateLimit } from '../middleware/access';
import { ctxOf, requireAuth } from '../middleware/auth';
import { localeOf } from '../middleware/locale';
import { isGuestContext } from '../security/guest';
import { RESET_CODE_PATTERN } from '../security/resets';
import { SECURE_ONLY_KEY } from './server-status';

export function serverSiteRouter(deps: AppDeps): Router {
  const r = Router();
  const hosted = deps.hosted as HostedAppOptions;
  const owner = hostedOwnerGate({
    ownerId: hosted.ownerId,
    accountExists: (id) => deps.auth.listAccounts().some((a) => a.id === id),
  });

  /** HTTPS and the owner - in that order, so a stranger learns nothing from the answer. A guest is never the owner. */
  const ownerOnly = (req: Request): void => {
    if (!isSecureRequest(req)) throw ApiError.forbidden(SECURE_ONLY_KEY);
    const ctx = ctxOf(req);
    if (isGuestContext(ctx)) throw ApiError.forbidden();
    owner.assert(ctx.account.id);
  };

  const controller = (): SiteContactController => {
    if (!hosted.siteContact) throw siteUnavailable();
    return hosted.siteContact;
  };

  /** The JSON body; none at all (Express leaves `req.body` undefined) is `{}` - "resend" and "cancel" are sent without one. */
  const bodyOf = (req: Request): Record<string, unknown> => {
    const raw: unknown = req.body ?? {};
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw siteBadBody();
    return raw as Record<string, unknown>;
  };

  /** The account password, checked like every password-confirmed action (the confirmation lockout counts it). */
  const confirmPassword = async (req: Request, body: Record<string, unknown>): Promise<void> => {
    const { password } = body;
    if (typeof password !== 'string' || password === '') throw sitePasswordRequired();
    const ok = await deps.auth.verifyPassword(ctxOf(req).account, password);
    if (!ok) throw siteWrongPassword();
  };

  /** The e-mails of a change: the owner's own account address, in his language (the code e-mail is in it too). */
  const noticeOf = (req: Request): DownloadNotice => {
    const account = ctxOf(req).account;
    return { to: account.email ?? '', firstName: account.firstName, locale: isLocale(account.language) ? account.language : localeOf(req) };
  };

  r.get('/site/contact', requireAuth(deps.auth), (req: Request, res: Response, next: NextFunction) => {
    try {
      ownerOnly(req);
      res.json(controller().view(ctxOf(req).account.email ?? ''));
    } catch (e) {
      next(e);
    }
  });

  // The address written on the website (Owner settings, design B.5): the order of "contact/change" and "contact/reset".
  r.post(
    '/site/shown/change',
    // The password check must not become a faster guessing oracle than /api/auth/verify-password.
    rateLimit(30),
    requireAuth(deps.auth),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        ownerOnly(req);
        const site = controller();
        const body = bodyOf(req);
        // Everything that costs nothing first: the address (Gmail, and Gmail's username rule), then the controller's
        // checks - the pages, the original address, the address shown now, sending, busy, the limits.
        const checked = checkShownAddress(body.address);
        if (!checked.ok) throw siteShownAddressError(checked.reason);
        const change = site.checkShownChange(checked.address);
        await confirmPassword(req, body);
        res.json(await site.changeShown(change, ctxOf(req).account.id, noticeOf(req)));
      } catch (e) {
        next(e);
      }
    },
  );

  r.post('/site/shown/reset', rateLimit(30), requireAuth(deps.auth), async (req: Request, res: Response, next: NextFunction) => {
    try {
      ownerOnly(req);
      const site = controller();
      const body = bodyOf(req);
      site.checkShownReset();
      await confirmPassword(req, body);
      res.json(await site.resetShown(ctxOf(req).account.id, noticeOf(req)));
    } catch (e) {
      next(e);
    }
  });

  r.post(
    '/site/contact/change',
    // The password check must not become a faster guessing oracle than /api/auth/verify-password.
    rateLimit(30),
    requireAuth(deps.auth),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        ownerOnly(req);
        const site = controller();
        const body = bodyOf(req);
        // Everything that costs nothing first: a refused change spends no password attempt.
        const checked = checkContactAddress(body.address);
        if (!checked.ok) throw siteAddressError(checked.reason);
        const change = site.checkChange(checked.address);
        await confirmPassword(req, body);
        res.json(await site.change(change, ctxOf(req).account.id, noticeOf(req)));
      } catch (e) {
        next(e);
      }
    },
  );

  r.post('/site/contact/resend', rateLimit(30), requireAuth(deps.auth), async (req: Request, res: Response, next: NextFunction) => {
    try {
      ownerOnly(req);
      const site = controller();
      bodyOf(req);
      res.json(await site.resend(noticeOf(req)));
    } catch (e) {
      next(e);
    }
  });

  r.post('/site/contact/confirm', rateLimit(30), requireAuth(deps.auth), async (req: Request, res: Response, next: NextFunction) => {
    try {
      ownerOnly(req);
      const site = controller();
      const body = bodyOf(req);
      // White space is ignored ("123 456" as the e-mail shows it); anything but 6 digits cannot match and is not counted.
      const code = typeof body.code === 'string' ? body.code.replace(/\s+/g, '') : '';
      if (!RESET_CODE_PATTERN.test(code)) throw siteCodeMalformed();
      res.json(await site.confirm(code, ctxOf(req).account.id, noticeOf(req)));
    } catch (e) {
      next(e);
    }
  });

  r.post('/site/contact/cancel', rateLimit(30), requireAuth(deps.auth), (req: Request, res: Response, next: NextFunction) => {
    try {
      ownerOnly(req);
      const site = controller();
      bodyOf(req);
      res.json(site.cancel(ctxOf(req).account.email ?? ''));
    } catch (e) {
      next(e);
    }
  });

  r.post('/site/contact/reset', rateLimit(30), requireAuth(deps.auth), async (req: Request, res: Response, next: NextFunction) => {
    try {
      ownerOnly(req);
      const site = controller();
      const body = bodyOf(req);
      site.checkReset();
      await confirmPassword(req, body);
      res.json(await site.reset(ctxOf(req).account.id, noticeOf(req)));
    } catch (e) {
      next(e);
    }
  });

  return r;
}
