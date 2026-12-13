/**
 * The address written on the website, written into the pages as they are served (docs/server-tasks/OWNER-PAGE.md B.3,
 * option 1 of the shown-address map). Hosted only: the hosted composition (hosted.ts) builds it after the Website
 * card's store (hosted/site-contact.ts) and gives it to app.ts through `HostedAppOptions.shownPages`, as it gives the
 * Downloads site; the desktop sidecar and the Android core never load this file.
 *
 * While the owner shows no address of his own (`shown()` is null: no file, a damaged file, the original address, the
 * owner unset), the handler only passes every request on: express.static serves every byte as built, so every page is
 * byte for byte the image's. While he shows one, GET and HEAD of an HTML page under /about/ and the four legal folders
 * (/privacy/, /terms/, /support/, /delete-account/) are answered here with the built page in which every occurrence of
 * the release literal - the original address, `contactRecipient()` - is replaced by the shown address: one split and
 * join, no recursion, an exact literal. In the built pages that literal stands only as the contact address, in three
 * forms (the `mailto:` link, its text, the two meta tags of the "not sent" page), so nothing else changes. The shown
 * address passed `checkShownAddress` (Gmail's username rule: letters, digits and dots before the "@"), so it needs no
 * escaping in a text, an attribute or a `mailto:` link; it is escaped anyway. The 20 Downloads pages are served by
 * hosted/downloads.ts and get the same `rewrite` there, at send time.
 *
 * Which requests are answered here is decided on the path as the static files would read it (`resolvedSitePath`, as
 * the Downloads site does), never on its spelling: /privacy/./en/, //privacy/en/ or %2e spellings get the rewritten
 * page. Under the five folders, a Windows spelling of a name (an NTFS stream, a trailing dot or space, an 8.3 short
 * name) and a path that is not all lower-case answer 404: on a file system that ignores case or those spellings,
 * express.static would hand out the image's own page with the original address (no page of the site has a capital
 * letter, a ':' or a '~' followed by a digit). The first segment counts as one of the five folders in any of those
 * spellings too (/PRIVACY/, /privacy./, /DELETE~1/). A folder without its slash, a missing page and every other file
 * (the style sheet, the script, the images, the installers) go on to express.static as today; so does every other path.
 * One exception, on any path: a backslash, as it is or as %5C (`holdsBackslash`), answers 404 while an address is
 * shown. resolvedSitePath reads it as '/', as express.static does on Windows; on Linux, where the hosted server runs,
 * express.static reads it as a character of a name, so /x%5Cy%2F..%2Fprivacy/en/ would pass here as /x/privacy/en/
 * and be served there as /privacy/en/, the page as built. No address of the site has a backslash.
 *
 * Each page is read once, when it is first asked for while an address is shown, and kept in memory by its path (the
 * image does not change while the server runs; the 84 legal pages are about 1.6 MB, the site pages a few MB). Missing
 * pages are not remembered, so no request can make the cache grow. The answer is 200 with `Cache-Control: no-cache`:
 * Express adds a weak ETag of the body and answers HEAD and If-None-Match (304) itself, and the security headers were
 * set before. When the address goes back, express.static answers with its own ETag again, which differs from the body
 * ETag, so no stale 304 is possible.
 *
 * At start, `releaseInPages` checks that the release literal is in the English privacy page and in the English home
 * page of the site. When it is not (a tree built from another legal/settings.json, a server without pages, a release
 * without an address), the address written on the website cannot be changed: the store refuses the change and this
 * filter rewrites nothing. Only file-system calls that the Android facade has are used (mobile/test/vfs/
 * server-usage.test.ts scans every file of server/src), and nothing Node-only is imported.
 */
import fs from 'node:fs';
import path from 'node:path';
import type { NextFunction, Request, RequestHandler, Response } from 'express';
import { holdsBackslash, resolvedSitePath } from './downloads';

/** The folders of the ui/ tree whose HTML pages print the contact address: the site and the four legal documents. */
export const SHOWN_PAGE_FOLDERS: readonly string[] = Object.freeze(['about', 'privacy', 'terms', 'support', 'delete-account']);

/** The two built pages the start check reads (relative to the ui/ folder): the English privacy page and the English home page of the site. */
export const RELEASE_CHECK_PAGES: readonly string[] = Object.freeze(['privacy/index.html', 'about/index.html']);

/** The Windows spellings of a name: an NTFS stream (':'), a trailing dot or space, an 8.3 short name ('~' and a digit). */
const WINDOWS_SPELLING = /:|[. ](?:\/|$)|~\d/;

/**
 * True when the first segment of a resolved path names one of SHOWN_PAGE_FOLDERS on a file system that ignores case
 * and the Windows spellings: 'PRIVACY', 'privacy.', 'privacy ' and 'privacy::$INDEX_ALLOCATION' all name privacy/, and
 * an 8.3 short name ('DELETE~1') may name any folder. Such a path is answered here (the page or 404), never passed on.
 */
function underShownFolders(resolved: string): boolean {
  const first = resolved.split('/')[1] ?? '';
  if (/~\d/.test(first)) return true;
  const name = first.toLowerCase().replace(/:.*$/, '').replace(/[. ]+$/, '');
  return SHOWN_PAGE_FOLDERS.includes(name);
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/** The release literal itself, or null when there is none. */
function literalOf(release: string | null | undefined): string | null {
  return typeof release === 'string' && release.trim() !== '' ? release.trim() : null;
}

/**
 * True when the release address is in both built pages of RELEASE_CHECK_PAGES (read once, at start): only then can the
 * page filter write another address in its place. False without a ui/ folder or without a release address.
 */
export function releaseInPages(staticDir: string | null | undefined, release: string | null): boolean {
  const literal = literalOf(release);
  if (!staticDir || !literal) return false;
  for (const rel of RELEASE_CHECK_PAGES) {
    try {
      if (!fs.readFileSync(path.join(staticDir, ...rel.split('/')), 'utf8').includes(literal)) return false;
    } catch {
      return false;
    }
  }
  return true;
}

export interface ShownPagesOptions {
  /** The ui/ folder (config.staticDir): about/ and the four legal folders. Undefined = nothing to serve. */
  staticDir?: string;
  /** The original address: `contactRecipient()` of hosted/contact.ts, the literal the release wrote into the pages. */
  release: string | null;
  /** `releaseInPages(staticDir, release)`, checked once at start; false = nothing is ever rewritten. */
  available: boolean;
  /** The store's address written on the website while the owner's is in force and is not the original; else null. */
  shown: () => string | null;
}

export interface ShownPages {
  /** GET and HEAD of the HTML pages under /about/ and the four legal folders while an address is shown; everything else passes on. */
  handler: RequestHandler;
  /** A built page with the shown address in place of the original one; the page itself while nothing is shown. */
  rewrite(html: string): string;
}

export function createShownPages(opts: ShownPagesOptions): ShownPages {
  const release = literalOf(opts.release);
  const root = opts.staticDir ? path.resolve(opts.staticDir) : null;
  /** The built pages read so far, by absolute path. */
  const pages = new Map<string, string>();

  /** The address to write into the pages now, or null when they are served as built. */
  const shownNow = (): string | null => {
    if (!opts.available || !release) return null;
    const shown = opts.shown();
    return typeof shown === 'string' && shown !== '' ? shown : null;
  };

  const rewrite = (html: string): string => {
    const shown = shownNow();
    if (shown === null || release === null) return html;
    return html.split(release).join(escapeHtml(shown));
  };

  /** A built page by its absolute path (read once); null when it is not a file. */
  const pageOf = (file: string): string | null => {
    const known = pages.get(file);
    if (known !== undefined) return known;
    try {
      if (!fs.existsSync(file) || !fs.statSync(file).isFile()) return null;
      const html = fs.readFileSync(file, 'utf8');
      pages.set(file, html);
      return html;
    } catch {
      return null;
    }
  };

  const notFound = (res: Response): void => {
    res.status(404).type('text/plain; charset=utf-8').send('Not found\n');
  };

  const handler: RequestHandler = (req: Request, res: Response, next: NextFunction) => {
    if ((req.method !== 'GET' && req.method !== 'HEAD') || root === null || shownNow() === null) return next();
    // A backslash is a '/' for resolvedSitePath but a character of a name for express.static on Linux: there
    // /x%5Cy%2F..%2Fprivacy/en/ would pass as /x/privacy/en/ and reach the page as built. No address has one.
    if (holdsBackslash(req.path)) return notFound(res);
    // Decided on the path as the static files would read it, never on its spelling.
    const resolved = resolvedSitePath(req.path);
    if (resolved === null || !underShownFolders(resolved)) return next();
    // On Windows these would reach the image's own page with the original address: no address of the site has them.
    if (WINDOWS_SPELLING.test(resolved) || resolved !== resolved.toLowerCase()) return notFound(res);
    let rel: string;
    if (resolved.endsWith('/')) rel = `${resolved.slice(1)}index.html`;
    else if (resolved.endsWith('.html')) rel = resolved.slice(1);
    else return next();
    const parts = rel.split('/');
    // The static files never serve a dot file either (send's "ignore"): the request goes on to the same answer as today.
    if (parts.some((part) => part.startsWith('.'))) return next();
    const html = pageOf(path.join(root, ...parts));
    if (html === null) return next();
    res.status(200).type('html').set('Cache-Control', 'no-cache').send(rewrite(html));
  };

  return { handler, rewrite };
}
