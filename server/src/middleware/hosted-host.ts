/**
 * Host check of hosted mode (docs/HOSTED-PLAN.md Part B 2.2): behind the platform's TLS proxy the
 * server answers to its primary public name (DIARY_PUBLIC_URL) plus the optional extra names of
 * DIARY_EXTRA_HOSTS (docs/android-tasks/DUCKDNS-HOST.md), so a request whose Host header is anything
 * else is answered 421 Misdirected Request - the same JSON / page as the desktop's host check
 * (middleware/host-check.ts).
 * `GET /api/health` is exempt: the platform's health check addresses the container directly, not
 * through the public name.
 *
 * The live names of the Domain card (docs/server-tasks/OWNER-PAGE.md part C, hosted/site-domain.ts) are
 * accepted as well, read on every request, so a connected or removed domain takes effect at once; on a
 * live name, `domainSiteOnly` serves the website only (design C.7).
 *
 * Pure on purpose (no node:net / node:os): app.ts installs it, and app.ts is also compiled into the
 * Android core. `hostOf` lives here and host-check.ts re-exports it.
 */
import path from 'node:path';
import type { NextFunction, Request, Response } from 'express';
import { APP_NAME } from '@shared/constants';
import { localeDef, negotiateLocale, t } from '@shared/i18n';
import type { ApiErrorBody } from '@shared/types';

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** The host part of a Host header ('Example.org:443' -> 'example.org', '[::1]:80' -> '::1'); '' when missing. */
export function hostOf(header: string | undefined): string {
  const h = (header ?? '').trim().toLowerCase();
  if (!h) return '';
  if (h.startsWith('[')) {
    const end = h.indexOf(']');
    return end > 0 ? h.slice(1, end) : '';
  }
  const colon = h.indexOf(':');
  const name = colon >= 0 && h.indexOf(':', colon + 1) < 0 ? h.slice(0, colon) : h;
  return name.endsWith('.') ? name.slice(0, -1) : name;
}

/**
 * The whole authority of a Host header, lower-cased and without a trailing dot on the name:
 * 'Example.org' -> 'example.org', 'example.org:8443' -> 'example.org:8443'. Compared with
 * `HostedEnv.publicHost`, which `URL.host` built the same way (default ports dropped).
 */
export function authorityOf(header: string | undefined): string {
  const h = (header ?? '').trim().toLowerCase();
  if (!h) return '';
  if (h.startsWith('[')) {
    const end = h.indexOf(']');
    if (end < 0) return '';
    return h.slice(0, end + 1) + h.slice(end + 1).replace(/^\.(?=:|$)/, '');
  }
  const colon = h.indexOf(':');
  if (colon >= 0 && h.indexOf(':', colon + 1) < 0) {
    const name = h.slice(0, colon).replace(/\.$/, '');
    return `${name}${h.slice(colon)}`;
  }
  return h.replace(/\.$/, '');
}

/**
 * True when `hostHeader` names one of `accepted` - lower-cased authorities, each matched with or
 * without the scheme's default port. The set is the primary public host plus the extra hosts of
 * `DIARY_EXTRA_HOSTS` (the owner's own domain); X-Forwarded-Host is never consulted.
 */
export function isAcceptedHost(hostHeader: string | undefined, accepted: ReadonlySet<string>): boolean {
  const authority = authorityOf(hostHeader);
  if (!authority) return false;
  if (accepted.has(authority)) return true;
  // 'host:443' for https (or 'host:80' when the public URL is a plain loopback one) equals 'host'.
  const stripped = authority.replace(/:(?:443|80)$/, '');
  return stripped !== authority && accepted.has(stripped);
}

/** True when `hostHeader` names the public host - with or without the scheme's default port. */
export function isPublicHost(hostHeader: string | undefined, publicHost: string): boolean {
  return isAcceptedHost(hostHeader, new Set([publicHost]));
}

/** Answers 421 (JSON under /api, a small page otherwise) in the request language. */
export function sendMisdirected(req: Request, res: Response): void {
  const header = req.headers['accept-language'];
  const locale = negotiateLocale(Array.isArray(header) ? header.join(',') : header);
  res.status(421);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Connection', 'close');
  if ((req.originalUrl ?? req.url ?? '').startsWith('/api')) {
    const body: ApiErrorBody = { code: 'FORBIDDEN', message: t(locale, 'server.remote.misdirected.body') };
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(body));
    return;
  }
  const { dir } = localeDef(locale);
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Content-Security-Policy', "default-src 'none'; frame-ancestors 'none'");
  res.end(
    `<!doctype html><html lang="${locale}" dir="${dir}"><meta charset="utf-8"><title>${escapeHtml(t(locale, 'server.remote.misdirected.title'))} - ${escapeHtml(APP_NAME)}</title>` +
      `<body style="font-family:sans-serif;padding:2rem"><h1>${escapeHtml(t(locale, 'server.remote.misdirected.title'))}</h1>` +
      `<p>${escapeHtml(t(locale, 'server.remote.misdirected.body'))}</p></body></html>`,
  );
}

/** The one path the platform's health check may reach without the public Host. */
export const HEALTH_PATH = '/api/health';

/**
 * The live name of the Domain card that `hostHeader` names - lower-cased, as `liveHosts()` lists it -
 * or '' when it names none. Matched as `isAcceptedHost` matches: the authority with or without the
 * scheme's default port. `liveHosts` is read on every call (memory only, never cached here).
 */
export function liveHostOf(hostHeader: string | undefined, liveHosts: (() => readonly string[]) | undefined): string {
  if (!liveHosts) return '';
  const names = liveHosts();
  if (!names.length) return '';
  const authority = authorityOf(hostHeader);
  if (!authority) return '';
  const stripped = authority.replace(/:(?:443|80)$/, '');
  for (const name of names) {
    const live = name.toLowerCase();
    if (live === authority || live === stripped) return live;
  }
  return '';
}

/**
 * Express middleware, first in the hosted chain: only the public host, an extra host of
 * `DIARY_EXTRA_HOSTS` (docs/android-tasks/DUCKDNS-HOST.md: the owner's own domain), a live name of the
 * Domain card (`liveHosts`, read on every request) and `GET /api/health` get through; everything else
 * is 421 before any route, guard or body parser runs. A request with a live name is reported to
 * `onLiveHost` (the card's "reached" hint). The host changes nothing downstream - reset links, HSTS,
 * CSP and CORS do not look at it; only `domainSiteOnly` and the contact form of the site do.
 */
export function hostedHostCheck(
  publicHost: string,
  extraHosts: readonly string[] = [],
  liveHosts?: () => readonly string[],
  onLiveHost?: (host: string) => void,
) {
  // The fixed names are still built once; the live names are read per request.
  const accepted: ReadonlySet<string> = new Set([publicHost, ...extraHosts].map((h) => h.toLowerCase()));
  return (req: Request, res: Response, next: NextFunction): void => {
    const live = liveHostOf(req.headers.host, liveHosts);
    if (live) {
      try {
        onLiveHost?.(live);
      } catch {
        /* a hint for the owner only: never a reason to refuse the request */
      }
      return next();
    }
    if (isAcceptedHost(req.headers.host, accepted)) return next();
    if (req.method === 'GET' && (req.path === HEALTH_PATH || req.path === `${HEALTH_PATH}/`)) return next();
    sendMisdirected(req, res);
  };
}

/**
 * The folders a live name serves (design C.7): the website and the four legal folders, each with and
 * without its slash (express.static answers the bare name with its 301 as on the public host).
 */
const SITE_ONLY_FOLDERS: readonly string[] = ['/about', '/privacy', '/terms', '/support', '/delete-account'];

/** The one API route a live name serves: the "Contact us" form of the site posts there. */
const SITE_ONLY_CONTACT = '/api/contact';

/**
 * A request path as the static files resolve it on the disk - `resolvedSitePath` of hosted/downloads.ts,
 * repeated here because this module must stay pure: percent escapes decoded, '//', '.' and '..'
 * collapsed. Null: an escape that does not decode, or a backslash (as it is or as %5C). The static files
 * read a backslash as '/' on Windows but as a character of a name on Linux, where the hosted server runs:
 * /about/a%5Cb%2F..%2F..%2Findex.html would be /about/index.html here and /index.html there. No address
 * of the site has one (`holdsBackslash` of hosted/downloads.ts refuses it on every host).
 */
function resolvedPathOf(raw: string): string | null {
  let decoded: string;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    return null;
  }
  if (decoded.includes('\\')) return null;
  return path.posix.normalize(`/${decoded}`);
}

/** True when `resolved` is one of the site's folders or lies under one. */
function isSitePath(resolved: string): boolean {
  return SITE_ONLY_FOLDERS.some((folder) => resolved === folder || resolved.startsWith(`${folder}/`));
}

/** The 404 of a live name: a short plain-text body; the security headers were set before. */
function sendSiteOnlyNotFound(res: Response): void {
  res.status(404);
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end('Not found\n');
}

/**
 * The website only, on a live name of the Domain card (design C.7; decisions I.15 and I.27): mounted
 * right after the security headers, before CORS and every router. It acts only when the request's host
 * is a live name (`liveHosts`, read per request); the public host and the DIARY_EXTRA_HOSTS names keep
 * the web version and the API.
 *   GET / HEAD of exactly '/'                       -> 302 to /about/ (no-cache), so a later choice is not cached
 *   GET / HEAD under /about, /privacy, /terms,
 *   /support and /delete-account (or the folder)    -> on, unchanged - decided on the RESOLVED path, never on
 *                                                      its spelling, so /about/../index.html is refused, and so
 *                                                      is any path with a backslash (`resolvedPathOf`)
 *   POST /api/contact                               -> on (the form of the site; contact.ts checks the origin)
 *   everything else                                 -> 404, a short plain-text body: the web version, its files,
 *                                                      /index.html and every other /api route, the sign-in among them
 * No sign-in token is ever kept for the domain's origin that way. A page under those folders that does not
 * exist gets the same 404 from `siteOnlyMiss`, mounted before the web version's catch-all.
 */
export function domainSiteOnly(liveHosts: () => readonly string[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!liveHostOf(req.headers.host, liveHosts)) return next();
    if (req.method === 'GET' || req.method === 'HEAD') {
      if (req.path === '/') {
        res.status(302);
        res.setHeader('Location', '/about/');
        res.setHeader('Cache-Control', 'no-cache');
        res.end();
        return;
      }
      const resolved = resolvedPathOf(req.path);
      if (resolved !== null && isSitePath(resolved)) return next();
      return sendSiteOnlyNotFound(res);
    }
    if (req.method === 'POST' && req.path === SITE_ONLY_CONTACT) return next();
    sendSiteOnlyNotFound(res);
  };
}

/**
 * The miss of a live name (design C.7: the domain serves the website only): mounted by app.ts right before
 * the web version's catch-all, which answers every other path with the web client's index.html. A GET or
 * HEAD under a site folder that `domainSiteOnly` let through and that no handler and no static file
 * answered (/about/old-page/, /privacy/xx/) gets the live name's plain 404 instead of the web client's
 * empty shell; the public host and the DIARY_EXTRA_HOSTS names keep the catch-all.
 */
export function siteOnlyMiss(liveHosts: () => readonly string[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!liveHostOf(req.headers.host, liveHosts)) return next();
    sendSiteOnlyNotFound(res);
  };
}
