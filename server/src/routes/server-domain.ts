/**
 * Hosted mode: the owner's Domain card (docs/server-tasks/OWNER-PAGE.md part C) - a domain of his own for the website,
 * with its certificates at Fly.io. Owner only and HTTPS only, exactly like the other owner routes
 * (routes/server-downloads.ts, in whose order these four stand): a stranger learns nothing.
 *
 *   GET  /api/server/domain                                   -> ServerDomain (with the signed-in owner's account address)
 *   POST /api/server/domain/connect  ServerDomainConnect      -> ServerDomainResult: the domain connected (`email` set)
 *   POST /api/server/domain/check    {}                       -> ServerDomainResult: Fly.io asked again (`email` null)
 *   POST /api/server/domain/remove   ServerDomainRemove       -> ServerDomainResult: the domain removed (`email` set)
 *
 * Every success is 200. Every route goes: the session, then HTTPS / guest / owner (ownerOnly), then the controller
 * (absent: 403 'server.domain.unavailable'). Every POST starts with the rate limit; "connect" and "remove" then go: the
 * body, the checks that cost nothing - the name, the key, Fly.io, already / none, busy - so that a refusal there spends
 * no password attempt, then the account password (AuthService.verifyPassword: the confirmation lockout counts it,
 * with the Website card's keys), then the work. "Check" needs no password: it changes nothing the owner has not
 * already confirmed.
 *
 * The work is done by the controller of the hosted composition (`HostedAppOptions.domain`,
 * server/src/hosted/site-domain.ts): this file is bundled into the desktop sidecar and the Android core too, so it
 * imports nothing of it - only the pure keys of hosted/domain-errors.ts and hosted/site-errors.ts, and the pure name
 * check of shared/domain-name.ts (the server's own names - the public host and DIARY_EXTRA_HOSTS - are 'ours'). A
 * failed notice e-mail arrives here as the result's `email: 'failed'`, never as an error.
 */
import { Router, type NextFunction, type Request, type Response } from 'express';
import { checkDomainName } from '@shared/domain-name';
import { isLocale } from '@shared/i18n';
import type { AppDeps } from '../app';
import { ApiError } from '../errors';
import { domainBadBody, domainNameError, domainUnavailable } from '../hosted/domain-errors';
import { hostedOwnerGate } from '../hosted/owner';
import { sitePasswordRequired, siteWrongPassword } from '../hosted/site-errors';
import type { DomainController, DownloadNotice, HostedAppOptions } from '../hosted/types';
import { isSecureRequest, rateLimit } from '../middleware/access';
import { ctxOf, requireAuth } from '../middleware/auth';
import { localeOf } from '../middleware/locale';
import { isGuestContext } from '../security/guest';
import { SECURE_ONLY_KEY } from './server-status';

/** The longest `domain` a body may carry (design C.6); `checkDomainName` then allows 253 characters after cleaning. */
export const DOMAIN_BODY_MAX_CHARS = 300;

export function serverDomainRouter(deps: AppDeps): Router {
  const r = Router();
  const hosted = deps.hosted as HostedAppOptions;
  const owner = hostedOwnerGate({
    ownerId: hosted.ownerId,
    accountExists: (id) => deps.auth.listAccounts().some((a) => a.id === id),
  });
  /** The server's own names: never connected as a domain ('ours', design C.5). */
  const ours: readonly string[] = [hosted.publicHost, ...(hosted.extraHosts ?? [])];

  /** HTTPS and the owner - in that order, so a stranger learns nothing from the answer. A guest is never the owner. */
  const ownerOnly = (req: Request): void => {
    if (!isSecureRequest(req)) throw ApiError.forbidden(SECURE_ONLY_KEY);
    const ctx = ctxOf(req);
    if (isGuestContext(ctx)) throw ApiError.forbidden();
    owner.assert(ctx.account.id);
  };

  const controller = (): DomainController => {
    if (!hosted.domain) throw domainUnavailable();
    return hosted.domain;
  };

  /** The JSON body; none at all (Express leaves `req.body` undefined) is `{}` - "check" is sent without one. */
  const bodyOf = (req: Request): Record<string, unknown> => {
    const raw: unknown = req.body ?? {};
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw domainBadBody();
    return raw as Record<string, unknown>;
  };

  /** The account password, checked like every password-confirmed action (the confirmation lockout counts it). */
  const confirmPassword = async (req: Request, body: Record<string, unknown>): Promise<void> => {
    const { password } = body;
    if (typeof password !== 'string' || password === '') throw sitePasswordRequired();
    const ok = await deps.auth.verifyPassword(ctxOf(req).account, password);
    if (!ok) throw siteWrongPassword();
  };

  /** The notice e-mail of a connect or a remove: the owner's own account address, in his language. */
  const noticeOf = (req: Request): DownloadNotice => {
    const account = ctxOf(req).account;
    return { to: account.email ?? '', firstName: account.firstName, locale: isLocale(account.language) ? account.language : localeOf(req) };
  };

  r.get('/domain', requireAuth(deps.auth), async (req: Request, res: Response, next: NextFunction) => {
    try {
      ownerOnly(req);
      res.json(await controller().view(ctxOf(req).account.email ?? ''));
    } catch (e) {
      next(e);
    }
  });

  r.post(
    '/domain/connect',
    // The password check must not become a faster guessing oracle than /api/auth/verify-password.
    rateLimit(30),
    requireAuth(deps.auth),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        ownerOnly(req);
        const domain = controller();
        const body = bodyOf(req);
        if (typeof body.domain !== 'string' || body.domain.length > DOMAIN_BODY_MAX_CHARS || typeof body.www !== 'boolean') throw domainBadBody();
        // Everything that costs nothing first: the name, then the key, Fly.io, a domain already connected, busy.
        const checked = checkDomainName(body.domain, ours);
        if (!checked.ok) throw domainNameError(checked.reason);
        const plan = domain.checkConnect(checked.name, body.www);
        await confirmPassword(req, body);
        res.json(await domain.connect(plan, noticeOf(req)));
      } catch (e) {
        next(e);
      }
    },
  );

  r.post('/domain/check', rateLimit(30), requireAuth(deps.auth), async (req: Request, res: Response, next: NextFunction) => {
    try {
      ownerOnly(req);
      const domain = controller();
      bodyOf(req);
      res.json(await domain.check(ctxOf(req).account.email ?? ''));
    } catch (e) {
      next(e);
    }
  });

  r.post('/domain/remove', rateLimit(30), requireAuth(deps.auth), async (req: Request, res: Response, next: NextFunction) => {
    try {
      ownerOnly(req);
      const domain = controller();
      const body = bodyOf(req);
      // No domain, busy: before the password, so that a refusal there spends no password attempt.
      domain.checkRemove();
      await confirmPassword(req, body);
      res.json(await domain.remove(noticeOf(req)));
    } catch (e) {
      next(e);
    }
  });

  return r;
}
