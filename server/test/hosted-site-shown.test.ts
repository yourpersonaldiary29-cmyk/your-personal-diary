/**
 * The address written on the website (docs/server-tasks/OWNER-PAGE.md part B, tests F.1 part B) through a real hosted
 * server (startHosted) with the real site and the real legal pages - built by the real builders from fictional
 * settings into a temporary UI folder - and a capturing mail transport; nothing leaves the machine:
 *   - the page filter (server/src/hosted/site-pages.ts, wired in app.ts and in the Downloads pages of
 *     hosted/downloads.ts): nothing shown -> every page is byte for byte what express.static sends; an address shown ->
 *     all 160 site pages (the 140 static pages and the 20 Downloads pages, also after an upload) and all 84 legal pages
 *     hold it exactly where the built page held the original address, and never the original; the headers (no-cache,
 *     the security headers unchanged, HEAD, the ETag and 304, no stale 304 after "back", /privacy still 301); every
 *     spelling of a page gets the rewritten page or 404; style sheets, scripts, images, installers and any other file
 *     are never rewritten; an unknown language falls back as today;
 *   - the start check (releaseInPages): pages without the original address, no pages, no original address -> the
 *     view says shownAvailable false, one log line, both routes answer 409 'server.site.shownUnavailable' before the
 *     password; a saved address is kept there and not used (the view, the pages and the form say the original
 *     address; only its time stays in the view), and "back" still removes it;
 *   - the routes POST /api/server/site/shown/change and /shown/reset: the owner over HTTPS only (no session, another
 *     account, a guest, plain HTTP, an unset owner; a hosted app without the controller, the local server); the body
 *     and the cheap checks in the order of B.5 before the password; the shared password lockout; the rate limit of
 *     30 a minute; every error key of B.5;
 *   - a change through confirm: the code e-mail to the new address only, the view, the file, the notices to the
 *     account address and a copy to the ORIGINAL address, "back" (also by typing the original address, and without
 *     e-mail sending), the log lines (fixed texts, never an address, a code or an account id);
 *   - the recipient chain of the contact form: the form's own address, else the address written on the website, else
 *     the original one; the form's own address that becomes the website's is dropped (B.6 rule 3);
 *   - deleting the owner account puts the original address back on the pages.
 * Every address here is fictional; the original address is a fictional Gmail address, so that typing it is a valid
 * address for the website.
 */
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import supertest from 'supertest';
import { afterAll, afterEach, describe, expect, it, vi } from 'vitest';
import { t } from '@shared/i18n';
import type { AuthResponse, ServerSiteContact, ServerDownloadUploadTicket } from '@shared/types';
import { buildAll } from '../../scripts/legal/build-pages.mjs';
import { buildSite, FILES_DIR, writeSite } from '../../scripts/site/build-site.mjs';
import { loadConfig, loadHostedEnv } from '../src/config';
import { startHosted, type HostedStartOptions, type RunningHosted } from '../src/hosted';
import { OWNER_UNSET_KEY } from '../src/hosted/owner';
import {
  SITE_ADDRESS_INVALID_KEY,
  SITE_ADDRESS_LATIN_ONLY_KEY,
  SITE_ALREADY_ORIGINAL_KEY,
  SITE_BAD_BODY_KEY,
  SITE_BUSY_KEY,
  SITE_NOT_GMAIL_KEY,
  SITE_PASSWORD_REQUIRED_KEY,
  SITE_SENDING_OFF_KEY,
  SITE_SHOWN_NAME_KEY,
  SITE_SHOWN_SAME_AS_NOW_KEY,
  SITE_SHOWN_UNAVAILABLE_KEY,
  SITE_TOO_MANY_CODES_DAY_KEY,
  SITE_TOO_MANY_CODES_KEY,
  SITE_UNAVAILABLE_KEY,
  SITE_WRONG_PASSWORD_KEY,
} from '../src/hosted/site-errors';
import { createShownPages, RELEASE_CHECK_PAGES, releaseInPages, SHOWN_PAGE_FOLDERS } from '../src/hosted/site-pages';
import type { SmtpTransport } from '../src/mail/transport';
import { SECURE_ONLY_KEY } from '../src/routes/server-status';
import { LOGIN_LOCKED_KEY } from '../src/security/auth-service';
import { cleanupTempDirs, makeTestApp, tempDataDir, testHostedOptions } from './helpers';
import { decodeWords, headersOf, partsOf } from './mail-fixtures';

const PASSWORD = 'Passw0rd!';
const FAST = { kdf: { N: 1024, r: 8, p: 1 } };
const HOST = 'diary.example';
const PUBLIC_URL = `https://${HOST}`;
const MiB = 1024 * 1024;
/** The original address: the one the pages of this file are built with (a release's legal/settings.json contactEmail). */
const ORIGINAL = 'site.original.example@gmail.com';
/** Fictional settings: the owner's are never written into a test. */
const SETTINGS = { publisherName: 'Example Publisher', contactEmail: ORIGINAL, effectiveDate: '2026-11-08', termsEffectiveDate: '2026-11-12', minimumAge: 16 };
/** Addresses the owner shows on the website (Gmail's username rule: letters, digits and dots before the "@"). */
const SHOWN = 'site.shown.example@gmail.com';
const SHOWN2 = 'Second.Shown2@googlemail.com';
/** An address for the form's own messages: the form's rule takes a "+tag", the website's does not. */
const ARRIVAL = 'form.inbox+site@gmail.com';
const OWNER_USERNAME = 'shownowner';
const OWNER_EMAIL = `${OWNER_USERNAME}@example.test`;
const CODE = '481736';
const CODE2 = '529064';
const CODE3 = '660418';
const START = Date.parse('2026-12-11T09:00:00.000Z');
const MINUTE = 60_000;
const CONTACT = '/api/server/site/contact';
const SHOWN_ROUTE = '/api/server/site/shown';
const DOMAINS = ['gmail.com', 'googlemail.com'];
const VISITOR = { firstName: 'Dana', lastName: 'Visitor', email: 'dana.visitor@example.org', message: 'A question about the calendar.', lang: 'en', website: '' };
/** The web client's page of the UI folder (what every unknown path falls back to). */
const SPA = '<!doctype html><title>Your Personal Diary</title><div id="root"></div>';
/** Files beside the pages that hold the original address but are not pages: never rewritten. */
const PROBES: Array<[string, string]> = [
  ['about/probe.css', `/* ${ORIGINAL} */\n`],
  ['privacy/en/probe.txt', `${ORIGINAL}\n`],
  ['terms/probe.json', `{"contact":"${ORIGINAL}"}\n`],
];

/** A character given by its number, so that no invisible character stands in this file. */
const ch = (code: number): string => String.fromCharCode(code);
const iso = (ms: number): string => new Date(ms).toISOString();
const count = (text: string, part: string): number => text.split(part).length - 1;
const sha256 = (data: Buffer): string => createHash('sha256').update(data).digest('hex');

// The UI folder ----------------------------------------------------------------------------------------

const built = buildSite({ settings: SETTINGS });
const legal = buildAll({ settings: SETTINGS });
/** The site and legal pages that print an address, by their address on the server, with the page as built. */
const SITE_PAGES: Array<[string, string]> = [...built.pages].map(([rel, html]) => [`/about/${rel.replace(/index\.html$/, '')}`, html]);
const LEGAL_PAGES: Array<[string, string]> = [...legal].map(([rel, html]) => [`/${rel.replace(/index\.html$/, '')}`, html]);
const isDownloadsPage = (url: string): boolean => /^\/about\/(?:[a-z]{2}\/)?downloads\/$/.test(url);
/** The page as the filter writes it while `address` is shown. */
const shownPage = (html: string, address: string): string => html.split(ORIGINAL).join(address);
/** The versions an upload takes: the major number after the newest listed one (as hosted-downloads.test.ts does). */
const NEXT_MAJOR = 1 + Math.max(0, ...Object.values(built.downloads).flat().map((row) => Number(row.version.split('.')[0])));

let uiFolder: string | null = null;
/** A UI folder like the image's ui/: the web client's index.html, the real site, the real legal pages and the probes - written once. */
function ui(): string {
  if (!uiFolder) {
    const dir = tempDataDir();
    fs.writeFileSync(path.join(dir, 'index.html'), SPA);
    writeSite(built, dir);
    for (const [rel, text] of [...legal, ...PROBES]) {
      const file = path.join(dir, ...rel.split('/'));
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, text, 'utf8');
    }
    uiFolder = dir;
  }
  return uiFolder;
}

/** "MZ", e_lfanew = 0x80, "PE\0\0" there - a stand-in Windows installer of `size` bytes. */
function windowsExe(size = MiB + 4096): Buffer {
  const bytes = Buffer.alloc(size, 0x2e);
  bytes.write(`stand-in ${size}`, 2, 'latin1');
  bytes.write('MZ', 0, 'latin1');
  bytes.writeUInt32LE(0x80, 0x3c);
  bytes.write('PE\0\0', 0x80, 'latin1');
  return bytes;
}

// The server -------------------------------------------------------------------------------------------

const running: RunningHosted[] = [];
afterEach(async () => {
  vi.restoreAllMocks();
  for (const r of running.splice(0)) await r.stop();
});
afterAll(cleanupTempDirs);

interface Sent {
  envelope: { from: string; to: string };
  data: string;
}

interface Client {
  get(url: string): supertest.Test;
  post(url: string, body?: object): supertest.Test;
  put(url: string, file: Buffer): supertest.Test;
}

let ipSerial = 0;
/** Another client address for every request: no per-address limiter decides anything unless a test wants it to. */
const nextIp = (): string => {
  ipSerial += 1;
  return `10.${(ipSerial >> 16) & 255}.${(ipSerial >> 8) & 255}.${ipSerial & 255}`;
};

interface BootOptions {
  dataDir?: string;
  /** The release's original address; default ORIGINAL (the address of the pages). */
  release?: string | null;
  /** The UI folder; default the folder of this file; null = a server without pages. */
  staticDir?: string | null;
  /** DIARY_OWNER_ID at start (a restart of the same data). */
  ownerId?: string;
  codes?: string[];
  siteContact?: HostedStartOptions['siteContact'];
}

async function boot(o: BootOptions = {}) {
  const dataDir = o.dataDir ?? tempDataDir();
  const logs: string[] = [];
  const mailbox = {
    sent: [] as Sent[],
    /** Messages waiting at `gate` right now. */
    waiting: 0,
    /** While set, every message waits for it (a slow mail server). */
    gate: null as Promise<void> | null,
    /** Decides per recipient whether the mail server refuses the message (an error to throw). */
    fail: null as ((to: string) => unknown) | null,
  };
  const transport: SmtpTransport = {
    send: async (_opts, envelope, data) => {
      mailbox.waiting += 1;
      try {
        if (mailbox.gate) await mailbox.gate;
      } finally {
        mailbox.waiting -= 1;
      }
      const error = mailbox.fail?.(envelope.to);
      if (error) throw error;
      mailbox.sent.push({ envelope: { ...envelope }, data });
    },
  };
  let ownerId = o.ownerId ?? '';
  const clock = { now: START };
  const codes = [...(o.codes ?? [CODE])];
  const release = o.release === undefined ? ORIGINAL : o.release;
  const staticDir = o.staticDir === undefined ? ui() : o.staticDir;
  const env = loadHostedEnv({
    DIARY_MODE: 'hosted',
    DIARY_PUBLIC_URL: PUBLIC_URL,
    DIARY_BIND: '127.0.0.1',
    DIARY_CLIENT_IP_HEADER: 'x-forwarded-for',
    DIARY_TRUST_PROXY: '1',
    DIARY_AUTH_GLOBAL_PER_MINUTE: '100000',
    DIARY_MAX_GUESTS: '1000',
  });
  const config = loadConfig(['--data-dir', dataDir, ...(staticDir ? ['--static', staticDir] : [])], { DIARY_MODE: 'hosted' });
  const srv = await startHosted(config, env, {
    port: 0,
    quiet: true,
    auth: FAST,
    mailTransport: transport,
    ownerId: () => ownerId,
    log: (line) => logs.push(line),
    // The release's original address: the literal of the pages, the default of both addresses, the copy of every
    // notice, and the one account the Mail card may send from (B.13).
    release,
    siteContact: {
      now: () => clock.now,
      newCode: () => (codes.length > 1 ? (codes.shift() as string) : codes[0]),
      ...o.siteContact,
    },
    // A notional volume of 64 GiB, half free: the free space of the test machine's own disk decides nothing.
    downloads: { maxBytes: 3 * MiB, perDay: 50, volume: () => ({ totalBytes: 64 * 1024 * MiB, freeBytes: 32 * 1024 * MiB }) },
  });
  running.push(srv);
  const agent = supertest(srv.localUrl);
  const common = (r: supertest.Test, secure = true, ip = nextIp()): supertest.Test => {
    r.set('Host', HOST).set('Accept-Language', 'en').set('X-Forwarded-For', ip);
    return secure ? r.set('X-Forwarded-Proto', 'https') : r;
  };
  const as = (token: string, secure = true): Client => ({
    get: (url) => common(agent.get(url), secure).set('Authorization', `Bearer ${token}`),
    post: (url, body) => {
      const r = common(agent.post(url), secure).set('Authorization', `Bearer ${token}`);
      return body === undefined ? r : r.send(body);
    },
    put: (url, file) => common(agent.put(url), secure).set('Authorization', `Bearer ${token}`).set('Content-Type', 'application/octet-stream').send(file),
  });
  /** The public site, as a visitor's browser asks for it (through the TLS edge). */
  const visit = (url: string) => common(agent.get(url));
  const register = async (username: string, extra: object = {}): Promise<AuthResponse> => {
    const res = await common(agent.post('/api/auth/register')).send({
      firstName: 'Zebulon',
      lastName: 'Owner',
      username,
      email: `${username}@example.test`,
      password: PASSWORD,
      confirmPassword: PASSWORD,
      privacyAccepted: true,
      termsAccepted: true,
      ...extra,
    });
    expect(res.status, JSON.stringify(res.body)).toBe(201);
    return res.body as AuthResponse;
  };
  const login = async (username: string): Promise<AuthResponse> => {
    const res = await common(agent.post('/api/auth/login')).send({ username, password: PASSWORD });
    expect(res.status, JSON.stringify(res.body)).toBe(200);
    return res.body as AuthResponse;
  };
  const subjectOf = (m: Sent): string => decodeWords(headersOf(m.data).subject ?? '');
  /**
   * The Mail card: sending set up (Gmail's server and the original address, as a hosted server demands - the transport
   * is the fake one) or switched off. Its own notice of the change (B.13) is waited for and taken out of the mailbox.
   */
  const setMail = async (token: string, enabled: boolean): Promise<void> => {
    const body = enabled
      ? { enabled: true, host: 'smtp.gmail.com', port: 465, security: 'tls', username: release ?? 'sender@example.test', smtpPassword: 'abcdefghijklmnop', password: PASSWORD }
      : { enabled: false, password: PASSWORD };
    const res = await common(agent.put('/api/server/mail')).set('Authorization', `Bearer ${token}`).send(body);
    expect(res.status, JSON.stringify(res.body)).toBe(200);
    await srv.mail.idle();
    const mailChanged = new Set(['en', 'he'].map((locale) => t(locale as 'en' | 'he', 'server.email.mailChanged.subject')));
    for (let i = mailbox.sent.length - 1; i >= 0; i--) if (mailChanged.has(subjectOf(mailbox.sent[i]))) mailbox.sent.splice(i, 1);
  };
  /** The owner registers, becomes DIARY_OWNER_ID and - unless `mail` is false - fills in the Mail card. */
  const owner = async (extra: object = {}, mail = true) => {
    const auth = await register(OWNER_USERNAME, extra);
    ownerId = auth.user.id;
    if (mail) await setMail(auth.token, true);
    return { auth, o: as(auth.token) };
  };
  /** Makes every message wait at the mail server until the returned function is called. */
  const hold = (): (() => void) => {
    let release: () => void = () => {};
    mailbox.gate = new Promise<void>((resolve) => (release = resolve));
    return () => {
      mailbox.gate = null;
      release();
    };
  };
  /** One message of the "Contact us" form, as a visitor's browser sends it; the address of the page it leads to. */
  const postForm = async (): Promise<string> => {
    const res = await common(agent.post('/api/contact')).set('Origin', PUBLIC_URL).type('form').send(new URLSearchParams(VISITOR).toString());
    expect(res.status).toBe(303);
    return String(res.headers.location);
  };
  /** Where the last message went. */
  const lastTo = (): string => mailbox.sent[mailbox.sent.length - 1].envelope.to;
  return {
    srv,
    config,
    dataDir,
    logs,
    mailbox,
    clock,
    agent,
    common,
    as,
    visit,
    register,
    login,
    setMail,
    owner,
    hold,
    postForm,
    lastTo,
    subjectOf,
    setOwner: (id: string) => void (ownerId = id),
    shownFile: path.join(dataDir, 'site', 'shown-contact.json'),
    formFile: path.join(dataDir, 'site', 'contact.json'),
  };
}

/**
 * A GET (or HEAD) of the public site with the path sent exactly as written (supertest's URL parser would remove '.'
 * segments and decode some escapes before the request leaves), as a visitor's browser asks for it through the TLS edge.
 */
function rawGet(srv: RunningHosted, rawPath: string): Promise<{ status: number; type: string; body: string }> {
  return new Promise((resolve, reject) => {
    const request = http.request(
      { host: '127.0.0.1', port: srv.port, method: 'GET', path: rawPath, headers: { Host: HOST, 'X-Forwarded-Proto': 'https', 'X-Forwarded-For': nextIp(), 'Accept-Language': 'en' } },
      (res) => {
        const chunks: Buffer[] = [];
        res.on('data', (chunk: Buffer) => chunks.push(chunk));
        res.on('end', () => resolve({ status: res.statusCode ?? 0, type: String(res.headers['content-type'] ?? ''), body: Buffer.concat(chunks).toString('utf8') }));
        res.on('error', reject);
      },
    );
    request.on('error', reject);
    request.end();
  });
}

/** A whole answer as bytes. */
function bytesOf(r: supertest.Test) {
  return r.buffer(true).parse((res, done) => {
    const chunks: Buffer[] = [];
    res.on('data', (chunk: Buffer) => chunks.push(chunk));
    res.on('end', () => done(null, Buffer.concat(chunks)));
  });
}

// The steps of the card --------------------------------------------------------------------------------

const view = async (o: Client): Promise<ServerSiteContact> => {
  const res = await o.get(CONTACT);
  expect(res.status, JSON.stringify(res.body)).toBe(200);
  return res.body as ServerSiteContact;
};
/** "Change" with the right password - or with the one given; an explicit `undefined` sends none at all. */
const shownChange = (o: Client, address: unknown, ...password: [unknown?]) => o.post(`${SHOWN_ROUTE}/change`, { address, password: password.length ? password[0] : PASSWORD });
const shownReset = (o: Client, ...password: [unknown?]) => o.post(`${SHOWN_ROUTE}/reset`, { password: password.length ? password[0] : PASSWORD });
const confirm = (o: Client, code: unknown) => o.post(`${CONTACT}/confirm`, { code });
const formChange = (o: Client, address: string) => o.post(`${CONTACT}/change`, { address, password: PASSWORD });
const formReset = (o: Client) => o.post(`${CONTACT}/reset`, { password: PASSWORD });

/** Status, error code, field and message of an answer. */
const what = (res: supertest.Response) => [res.status, res.body?.code, res.body?.field ?? null, res.body?.message];
const refused = (status: number, code: string, field: string | null, key: string, params?: Record<string, string | number>) => [status, code, field, t('en', key, params)];
const BUSY = refused(429, 'FORBIDDEN', null, SITE_BUSY_KEY);
const UNAVAILABLE = refused(409, 'FORBIDDEN', null, SITE_SHOWN_UNAVAILABLE_KEY);

/** A change of the address written on the website, confirmed with its code. */
async function show(o: Client, address: string, code = CODE): Promise<supertest.Response> {
  const sent = await shownChange(o, address);
  expect(sent.status, JSON.stringify(sent.body)).toBe(200);
  const done = await confirm(o, code);
  expect(done.status, JSON.stringify(done.body)).toBe(200);
  return done;
}
/** A change of where the form's messages arrive, confirmed with its code. */
async function arrive(o: Client, address: string, code = CODE): Promise<void> {
  const sent = await formChange(o, address);
  expect(sent.status, JSON.stringify(sent.body)).toBe(200);
  const done = await confirm(o, code);
  expect(done.status, JSON.stringify(done.body)).toBe(200);
}

/** The view while nothing of the owner's is in force, on a server whose pages take another address. */
const ORIGINAL_VIEW: ServerSiteContact = {
  inUse: ORIGINAL,
  source: 'published',
  published: ORIGINAL,
  original: ORIGINAL,
  shownSource: 'original',
  shownChangedAt: null,
  shownUnreadable: false,
  shownAvailable: true,
  changedAt: null,
  savedUnreadable: false,
  pending: null,
  email: 'ready',
  formEnabled: true,
  domains: DOMAINS,
};

/** The headers express.static and the filter set for their own answer; every other header must not differ. */
const PER_ANSWER = new Set(['date', 'etag', 'last-modified', 'content-length', 'accept-ranges', 'content-type', 'connection', 'keep-alive', 'cache-control', 'transfer-encoding']);
const otherHeaders = (headers: Record<string, unknown>): Record<string, unknown> => Object.fromEntries(Object.entries(headers).filter(([name]) => !PER_ANSWER.has(name)));

// The page filter by itself ----------------------------------------------------------------------------

describe('the page filter (site-pages.ts) by itself', () => {
  it('rewrite: one pass of the exact literal, escaped; the page itself while nothing is shown, without an original address or while unavailable', () => {
    const page = `<a href="mailto:${ORIGINAL}">${ORIGINAL}</a><meta content="${ORIGINAL}">`;
    const make = (o: { release?: string | null; available?: boolean; shown?: string | null }) =>
      createShownPages({ release: o.release === undefined ? ORIGINAL : o.release, available: o.available ?? true, shown: () => (o.shown === undefined ? SHOWN : o.shown) });
    expect(make({}).rewrite(page)).toBe(`<a href="mailto:${SHOWN}">${SHOWN}</a><meta content="${SHOWN}">`);
    for (const [label, pages] of [
      ['nothing shown', make({ shown: null })],
      ['an empty address', make({ shown: '' })],
      ['no original address', make({ release: null })],
      ['an empty original address', make({ release: '  ' })],
      ['unavailable', make({ available: false })],
    ] as Array<[string, ReturnType<typeof make>]>) {
      expect([label, pages.rewrite(page)]).toEqual([label, page]);
    }
    // Escaped, even though an address that passed checkShownAddress never needs it; no recursion into what was written.
    expect(make({ shown: `a&b<c>"d'e@gmail.com` }).rewrite(ORIGINAL)).toBe('a&amp;b&lt;c&gt;&quot;d&#39;e@gmail.com');
    expect(make({ shown: `${ORIGINAL}.extra` }).rewrite(`${ORIGINAL} ${ORIGINAL}`)).toBe(`${ORIGINAL}.extra ${ORIGINAL}.extra`);
    // Read per call: a change takes effect at the next page.
    let now: string | null = SHOWN;
    const live = createShownPages({ release: ORIGINAL, available: true, shown: () => now });
    expect(live.rewrite(ORIGINAL)).toBe(SHOWN);
    now = SHOWN2;
    expect(live.rewrite(ORIGINAL)).toBe(SHOWN2);
    now = null;
    expect(live.rewrite(ORIGINAL)).toBe(ORIGINAL);
    expect(SHOWN_PAGE_FOLDERS).toEqual(['about', 'privacy', 'terms', 'support', 'delete-account']);
  });

  it('releaseInPages: true only when the English privacy page and the English home page of the site both hold the literal', () => {
    expect(RELEASE_CHECK_PAGES).toEqual(['privacy/index.html', 'about/index.html']);
    expect(releaseInPages(ui(), ORIGINAL)).toBe(true);
    expect(releaseInPages(ui(), ` ${ORIGINAL} `)).toBe(true);
    for (const [label, dir, release] of [
      ['another address', ui(), 'other.release@gmail.com'],
      ['no address', ui(), null],
      ['an empty address', ui(), ''],
      ['no folder', null, ORIGINAL],
      ['an undefined folder', undefined, ORIGINAL],
      ['a folder that does not exist', path.join(tempDataDir(), 'missing'), ORIGINAL],
    ] as Array<[string, string | null | undefined, string | null]>) {
      expect([label, releaseInPages(dir, release)]).toEqual([label, false]);
    }
    // One of the two pages missing, or without the literal.
    for (const missing of RELEASE_CHECK_PAGES) {
      const dir = tempDataDir();
      for (const rel of RELEASE_CHECK_PAGES) {
        if (rel === missing) continue;
        fs.mkdirSync(path.join(dir, path.dirname(rel)), { recursive: true });
        fs.writeFileSync(path.join(dir, ...rel.split('/')), `<a href="mailto:${ORIGINAL}">x</a>`);
      }
      expect([missing, releaseInPages(dir, ORIGINAL)]).toEqual([missing, false]);
      fs.mkdirSync(path.join(dir, path.dirname(missing)), { recursive: true });
      fs.writeFileSync(path.join(dir, ...missing.split('/')), '<p>no address here</p>');
      expect([missing, releaseInPages(dir, ORIGINAL)]).toEqual([missing, false]);
      fs.writeFileSync(path.join(dir, ...missing.split('/')), `<p>${ORIGINAL}</p>`);
      expect([missing, releaseInPages(dir, ORIGINAL)]).toEqual([missing, true]);
    }
  });
});

// The pages on a real server ---------------------------------------------------------------------------

describe('the pages of the site and the legal pages', () => {
  it('nothing shown: every page is byte for byte what express.static sends (the Downloads pages as the Downloads site sends them)', async () => {
    expect(built.pages.size).toBe(160);
    expect(legal.size).toBe(84);
    expect(SITE_PAGES.filter(([url]) => isDownloadsPage(url))).toHaveLength(20);
    const b = await boot();
    await b.owner();
    for (const [url, html] of [...SITE_PAGES, ...LEGAL_PAGES]) {
      const res = await b.visit(url);
      expect([url, res.status, res.headers['cache-control']]).toEqual([url, 200, 'no-cache']);
      expect(res.text === html, url).toBe(true);
      // express.static's own answer: it names the file's time; the Downloads pages are filled by hosted/downloads.ts.
      expect([url, res.headers['last-modified'] !== undefined]).toEqual([url, !isDownloadsPage(url)]);
    }
  }, 120_000);

  it('an address shown: all 160 site pages and all 84 legal pages hold it wherever the built page held the original address, and never the original; "back" serves them as built again', async () => {
    const b = await boot();
    const { o } = await b.owner();
    await show(o, SHOWN);
    const localPart = ORIGINAL.slice(0, ORIGINAL.indexOf('@'));
    let total = 0;
    for (const [url, html] of [...SITE_PAGES, ...LEGAL_PAGES]) {
      const res = await b.visit(url);
      expect([url, res.status, res.headers['cache-control']]).toEqual([url, 200, 'no-cache']);
      expect(res.headers['content-type'], url).toMatch(/^text\/html/);
      expect(res.text === shownPage(html, SHOWN), url).toBe(true);
      expect([url, count(res.text, SHOWN)]).toEqual([url, count(html, ORIGINAL)]);
      // Not even in another spelling (an escaped "@", for example).
      expect([url, res.text.includes(localPart)]).toEqual([url, false]);
      total += count(res.text, SHOWN);
    }
    // 30 per language in the site, 462 in the legal pages (design B.3).
    expect(total).toBe(20 * 30 + 462);
    expect(count((await b.visit('/about/')).text, `mailto:${SHOWN}`)).toBeGreaterThan(0);

    // Another address: from the next page on.
    await show(o, SHOWN2, CODE);
    for (const [url, html] of [SITE_PAGES[0], LEGAL_PAGES[0]]) expect((await b.visit(url)).text === shownPage(html, SHOWN2), url).toBe(true);

    // "Back to the original address": every page is the static file again.
    expect((await shownReset(o)).status).toBe(200);
    for (const [url, html] of [...SITE_PAGES, ...LEGAL_PAGES]) {
      const res = await b.visit(url);
      expect(res.text === html, url).toBe(true);
      expect([url, res.headers['last-modified'] !== undefined]).toEqual([url, !isDownloadsPage(url)]);
    }
  }, 180_000);

  it('the 20 Downloads pages after an upload: the new file and the shown address together; "back" keeps the file', async () => {
    const b = await boot();
    const { o } = await b.owner();
    await show(o, SHOWN);
    const version = `${NEXT_MAJOR}.1.0`;
    const intent = await o.post('/api/server/downloads/upload-intent', { platform: 'windows', version, password: PASSWORD });
    expect(intent.status, JSON.stringify(intent.body)).toBe(201);
    const ticket = intent.body as ServerDownloadUploadTicket;
    const put = await o.put(ticket.uploadPath, windowsExe());
    expect(put.status, JSON.stringify(put.body)).toBe(201);
    const downloads = SITE_PAGES.filter(([url]) => isDownloadsPage(url));
    for (const [url, html] of downloads) {
      const res = await b.visit(url);
      expect([url, res.status, res.text.includes(ticket.file)]).toEqual([url, 200, true]);
      expect([url, count(res.text, SHOWN), res.text.includes(ORIGINAL)]).toEqual([url, count(html, ORIGINAL), false]);
    }
    expect((await shownReset(o)).status).toBe(200);
    for (const [url, html] of downloads) {
      const res = await b.visit(url);
      expect([url, res.text.includes(ticket.file), count(res.text, ORIGINAL), res.text.includes(SHOWN)]).toEqual([url, true, count(html, ORIGINAL), false]);
    }
  }, 120_000);

  it('the headers: no-cache and every security header as express.static sends them; HEAD without a body; the ETag gets 304, and none survives "back"; folders without their slash still answer 301', async () => {
    const b = await boot();
    const { o } = await b.owner();
    const urls = ['/privacy/en/', '/delete-account/he/', '/about/faq/', '/about/downloads/'];
    const before = new Map<string, supertest.Response>();
    for (const url of urls) before.set(url, await b.visit(url));
    await show(o, SHOWN);
    for (const url of urls) {
      const res = await b.visit(url);
      const old = before.get(url) as supertest.Response;
      expect([url, res.status, res.headers['cache-control'], res.headers['last-modified']]).toEqual([url, 200, 'no-cache', undefined]);
      expect(res.headers['content-security-policy'], url).toBeTruthy();
      expect([url, otherHeaders(res.headers)]).toEqual([url, otherHeaders(old.headers)]);
      // HEAD: the same answer without a body.
      const head = await b.common(b.agent.head(url));
      expect([url, head.status, head.headers.etag, head.headers['content-length'], head.text ?? '']).toEqual([url, 200, res.headers.etag, String(Buffer.byteLength(res.text)), '']);
      // A second GET with the ETag: 304, no body.
      const again = await b.visit(url).set('If-None-Match', res.headers.etag as string);
      expect([url, again.status, again.text ?? '']).toEqual([url, 304, '']);
    }
    const etag = (await b.visit('/privacy/en/')).headers.etag as string;
    // Another address: another body, another ETag.
    await show(o, SHOWN2, CODE);
    const second = await b.visit('/privacy/en/').set('If-None-Match', etag);
    expect([second.status, second.text.includes(SHOWN2)]).toEqual([200, true]);
    // Back: express.static's own ETag differs from the body's - no stale 304.
    expect((await shownReset(o)).status).toBe(200);
    const back = await b.visit('/privacy/en/').set('If-None-Match', etag);
    expect([back.status, back.text.includes(ORIGINAL), back.headers['last-modified'] !== undefined]).toEqual([200, true, true]);
    // While shown, a folder without its slash is still express.static's redirect.
    await show(o, SHOWN, CODE);
    for (const url of ['/privacy', '/privacy/en', '/terms', '/support', '/delete-account', '/about', '/about/he', '/about/faq']) {
      const res = await b.visit(url);
      expect([url, res.status, res.headers.location]).toEqual([url, 301, `${url}/`]);
    }
  }, 60_000);

  it('every spelling of a page gets the rewritten page or 404 - never the original address (the suite runs on Windows too)', async () => {
    const b = await boot();
    const { o } = await b.owner();
    await show(o, SHOWN);
    const privacy = shownPage(legal.get('privacy/en/index.html') as string, SHOWN);
    const hebrewTerms = shownPage(legal.get('terms/he/index.html') as string, SHOWN);
    const faq = shownPage(built.pages.get('faq/index.html') as string, SHOWN);
    const downloads = (await b.visit('/about/downloads/')).text;
    expect(downloads).toContain(SHOWN);
    const rewritten: Array<[string, string]> = [
      ['/privacy/en/', privacy],
      ['/privacy/en/index.html', privacy],
      ['/privacy/./en/', privacy],
      ['//privacy/en/', privacy],
      ['/privacy//en/', privacy],
      ['/privacy/%2e/en/', privacy],
      ['/privacy/%2E/en/', privacy],
      ['/privacy/en/%2e/', privacy],
      ['/privacy/x/../en/', privacy],
      ['/privacy/x/%2e%2e/en/', privacy],
      ['/%70rivacy/en/', privacy],
      ['/privacy/en/%69ndex.html', privacy],
      ['/privacy%2Fen/', privacy],
      ['/terms/./he/', hebrewTerms],
      ['/about/./faq/', faq],
      ['/about//faq/', faq],
      ['/about/%66aq/', faq],
      ['/about/DOWNLOADS/', downloads],
      ['/about/./downloads/', downloads],
    ];
    for (const [url, page] of rewritten) {
      const res = await rawGet(b.srv, url);
      expect([url, res.status]).toEqual([url, 200]);
      expect(res.body === page, url).toBe(true);
    }
    for (const url of [
      '/PRIVACY/en/',
      '/Privacy/en/',
      '/privacy/EN/',
      '/privacy/en/INDEX.HTML',
      '/privacy/en./',
      '/privacy/en%20/',
      '/privacy./en/',
      '/privacy%20/en/',
      '/privacy/en/index.html.',
      '/privacy/en/index.html%20',
      '/privacy/en/index.html::$DATA',
      '/privacy/en/index.html%3A%3A%24DATA',
      '/privacy::$INDEX_ALLOCATION/en/',
      '/PRIVAC~1/',
      '/privac~1/en/',
      '/DELETE~1/en/',
      '/delete~1/',
      '/privacy/en/INDEX~1.HTM',
      '/about/INDEX~1.HTM',
      '/ABOUT/',
      '/About/faq/',
      '/about/FAQ/',
      '/about/faq./',
      '/about/he./faq/',
      '/TERMS/he/',
      '/support./',
      '/Delete-Account/en/',
      // A backslash, as it is or as %5C: a '/' for express.static on Windows, but a character of a name on Linux, where
      // the server runs - there /x%5Cy%2F..%2Fprivacy/en/ is /privacy/en/ as built. 404 on every system, on any path.
      '/privacy%5Cen/',
      '/privacy%5cen/',
      '/x%5Cy%2F..%2Fprivacy/en/',
      '/x%5Cy/../privacy/en/',
      '/x\\y/../privacy/en/',
      '/about/a%5Cb%2F..%2F..%2Fprivacy/en/',
      '/x%5Cy%2F..%2Fabout/faq/',
      '/x%5Cy%2F..%2Fabout/downloads/',
    ]) {
      const res = await rawGet(b.srv, url);
      expect([url, res.status, res.body.includes(ORIGINAL)]).toEqual([url, 404, false]);
    }
  }, 60_000);

  it('style sheets, scripts, images, installers and any other file are never rewritten; an unknown language falls back as today; other paths pass on', async () => {
    const b = await boot();
    const { o } = await b.owner();
    const fallback = async () => [(await b.visit('/privacy/xx/')).text, (await b.visit('/about/xx/')).text, (await b.visit('/terms/en/nothing.html')).text];
    const before = await fallback();
    expect(before.every((page) => page === SPA)).toBe(true);
    await show(o, SHOWN);
    expect(await fallback()).toEqual(before);
    const files: Array<[string, Buffer]> = [
      ['/about/site.css', Buffer.from(built.files.get('site.css') as string, 'utf8')],
      ['/about/site.js', Buffer.from(built.files.get('site.js') as string, 'utf8')],
      ...PROBES.map(([rel, text]): [string, Buffer] => [`/${rel}`, Buffer.from(text, 'utf8')]),
    ];
    const image = [...built.assets].find(([rel]) => rel.startsWith('img/'));
    if (!image) throw new Error('the site has no image');
    files.push([`/about/${image[0]}`, fs.readFileSync(image[1])]);
    for (const [url, bytes] of files) {
      const res = await bytesOf(b.visit(url));
      expect([url, res.status, (res.body as Buffer).equals(bytes)]).toEqual([url, 200, true]);
    }
    // The probes really hold the original address: it is left alone because they are not pages.
    expect(PROBES.every(([, text]) => text.includes(ORIGINAL))).toBe(true);
    for (const platform of ['windows', 'android', 'mac'] as const) {
      const [row] = built.downloads[platform];
      const file = await bytesOf(b.visit(`/about/${FILES_DIR}/${row.file}`));
      expect([platform, file.status, sha256(file.body as Buffer)]).toEqual([platform, 200, row.sha256]);
    }
    // The web client and the API are not the filter's.
    expect((await b.visit('/')).text).toBe(SPA);
    expect((await b.visit('/settings')).text).toBe(SPA);
  }, 60_000);
});

// The start check --------------------------------------------------------------------------------------

describe('the start check (releaseInPages)', () => {
  it('pages without the original address, no pages, no original address: shownAvailable false, one log line, both routes 409 before the password; the pages as built', async () => {
    const line = 'website address: the pages do not hold the release address; changing it is off';
    for (const [label, opts] of [
      ['pages built with another address', { release: 'other.release@gmail.com' }],
      ['no pages', { staticDir: null }],
      ['no original address', { release: null }],
    ] as Array<[string, BootOptions]>) {
      const b = await boot(opts);
      const { o } = await b.owner();
      expect([label, b.logs.filter((l) => l === line).length]).toEqual([label, 1]);
      expect([label, (await view(o)).shownAvailable]).toEqual([label, false]);
      const spy = vi.spyOn(b.srv.auth, 'verifyPassword');
      for (const address of [SHOWN, ORIGINAL, 'other.release@gmail.com']) {
        expect([label, address, ...what(await shownChange(o, address))]).toEqual([label, address, ...UNAVAILABLE]);
      }
      expect([label, ...what(await shownReset(o))]).toEqual([label, ...UNAVAILABLE]);
      // The address check still comes first.
      expect([label, ...what(await shownChange(o, 'box+tag@gmail.com'))]).toEqual([label, ...refused(400, 'VALIDATION', 'address', SITE_SHOWN_NAME_KEY)]);
      expect(spy).not.toHaveBeenCalled();
      expect(b.mailbox.sent).toEqual([]);
      if (opts.staticDir !== null) {
        const res = await b.visit('/privacy/en/');
        expect([label, res.text === legal.get('privacy/en/index.html'), res.headers['last-modified'] !== undefined]).toEqual([label, true, true]);
      }
    }
    // Pages that hold it: no such line.
    const b = await boot();
    expect(b.logs.filter((l) => l === line)).toEqual([]);
  }, 60_000);

  it('a saved address on a server whose pages cannot take it: kept and not used - the view, the pages and the form all say the original address - and "back" still removes it', async () => {
    const OTHER = 'other.release@gmail.com';
    const dataDir = tempDataDir();
    const first = await boot({ dataDir });
    const { o, auth } = await first.owner();
    await show(o, SHOWN);
    await first.srv.stop();
    // The next release's pages were built with another address.
    const b = await boot({ dataDir, ownerId: auth.user.id, release: OTHER });
    const token = (await b.login(OWNER_USERNAME)).token;
    const again = b.as(token);
    // The stored Mail card sends from the old original address: the next change must name the new one (B.13).
    await b.setMail(token, true);
    expect(b.logs).toContain('website address: an address chosen by the owner is kept, not used (the pages cannot show it)');
    expect(b.logs).not.toContain('website address: an address chosen by the owner is in use');
    expect(fs.existsSync(b.shownFile)).toBe(true);
    // The view says what the pages say: the original address. The saved address keeps only its time, for "back".
    expect(await view(again)).toMatchObject({
      inUse: OTHER,
      source: 'published',
      published: OTHER,
      original: OTHER,
      shownSource: 'original',
      shownChangedAt: iso(START),
      shownUnreadable: false,
      shownAvailable: false,
    });
    expect(b.srv.siteContact.shownAddress()).toBeNull();
    // The pages are served as built (they hold the address they were built with).
    const page = await b.visit('/privacy/en/');
    expect([page.text === legal.get('privacy/en/index.html'), page.text.includes(SHOWN)]).toEqual([true, false]);
    // The form's messages go to the original address too, never to the saved one.
    expect(b.srv.siteContact.recipient()).toBe(OTHER);
    expect(await b.postForm()).toMatch(/\/contact\/sent\/$/);
    expect(b.lastTo()).toBe(OTHER);
    expect(what(await shownChange(again, SHOWN2))).toEqual(UNAVAILABLE);
    const back = await shownReset(again);
    expect(back.status, JSON.stringify(back.body)).toBe(200);
    expect(back.body.contact).toMatchObject({ published: OTHER, shownSource: 'original', shownChangedAt: null, shownAvailable: false });
    expect(fs.existsSync(b.shownFile)).toBe(false);
    expect(what(await shownReset(again))).toEqual(UNAVAILABLE);
  }, 60_000);
});

// The routes -------------------------------------------------------------------------------------------

describe('who may use the two routes', () => {
  it('the owner over HTTPS only: no session, another account, a guest, plain HTTP and an unset owner are refused, and nothing reaches the store', async () => {
    const b = await boot();
    const { o, auth } = await b.owner();
    const stranger = await b.register('stranger1');
    const tour = await b.common(b.agent.post('/api/auth/guest')).send({});
    expect(tour.status, JSON.stringify(tour.body)).toBe(201);
    const guest = (tour.body as AuthResponse).token;
    const spy = vi.spyOn(b.srv.auth, 'verifyPassword');
    const routes: Array<[string, (c: Client) => supertest.Test]> = [
      ['change', (c) => shownChange(c, SHOWN)],
      ['reset', (c) => shownReset(c)],
    ];
    for (const [name, call] of routes) {
      expect([name, (await call(b.as('not-a-token'))).status]).toEqual([name, 401]);
      expect([name, ...what(await call(b.as(stranger.token)))]).toEqual([name, ...refused(403, 'FORBIDDEN', null, 'server.error.forbidden')]);
      expect([name, ...what(await call(b.as(guest)))]).toEqual([name, ...refused(403, 'FORBIDDEN', null, 'server.error.forbidden')]);
      expect([name, ...what(await call(b.as(auth.token, false)))]).toEqual([name, ...refused(403, 'FORBIDDEN', null, SECURE_ONLY_KEY)]);
      b.setOwner('');
      expect([name, ...what(await call(o))]).toEqual([name, ...refused(403, 'FORBIDDEN', null, OWNER_UNSET_KEY)]);
      b.setOwner(auth.user.id);
    }
    expect(spy).not.toHaveBeenCalled();
    expect(b.mailbox.sent).toEqual([]);
    expect(b.logs.filter((line) => line.startsWith('website address:'))).toEqual([]);

    // A hosted app built by hand without the controller: 403 'server.site.unavailable'; the local server: no such route.
    const bare = await makeTestApp({ hosted: testHostedOptions({ ownerId: () => 'u_test' }) });
    const secure = (r: supertest.Test) => r.set('X-Forwarded-Proto', 'https').set('Host', 'diary.example');
    for (const res of [await secure(bare.post(`${SHOWN_ROUTE}/change`, { address: SHOWN, password: PASSWORD })), await secure(bare.post(`${SHOWN_ROUTE}/reset`, { password: PASSWORD }))]) {
      expect([res.status, res.body.code, res.body.message]).toEqual([403, 'FORBIDDEN', t('he', SITE_UNAVAILABLE_KEY)]);
    }
    const local = await makeTestApp();
    expect((await local.post(`${SHOWN_ROUTE}/change`, { address: SHOWN, password: PASSWORD })).status).toBe(404);
    expect((await local.post(`${SHOWN_ROUTE}/reset`, { password: PASSWORD })).status).toBe(404);
  });

  it('the rate limit: 30 a minute from one address for each route, before the session is even read', async () => {
    const b = await boot();
    for (const route of [`${SHOWN_ROUTE}/change`, `${SHOWN_ROUTE}/reset`]) {
      const ip = nextIp();
      const call = () => b.common(b.agent.post(route), true, ip).set('Authorization', 'Bearer not-a-token').send({ address: SHOWN, password: PASSWORD });
      for (let i = 0; i < 30; i++) expect([route, i, (await call()).status]).toEqual([route, i, 401]);
      expect([route, ...what(await call())]).toEqual([route, ...refused(429, 'FORBIDDEN', null, 'server.error.tooManyAttempts')]);
      // Another address is not limited.
      expect((await b.common(b.agent.post(route)).send({})).status).toBe(401);
    }
  }, 60_000);
});

describe('"change": the checks before the password (B.5)', () => {
  it('the refusals in their order - none of them spends a password attempt; then the password', async () => {
    const b = await boot({ siteContact: { perHour: 2, perDay: 3 }, codes: [CODE, CODE2, CODE3] });
    const { o, auth } = await b.owner();
    const spy = vi.spyOn(b.srv.auth, 'verifyPassword');
    // The body.
    expect(what(await o.post(`${SHOWN_ROUTE}/change`, [SHOWN]))).toEqual(refused(400, 'VALIDATION', null, SITE_BAD_BODY_KEY));
    // The address, before a missing password: the reasons of the form's check, then Gmail's username rule.
    for (const [address, key] of [
      [undefined, SITE_ADDRESS_INVALID_KEY],
      [42, SITE_ADDRESS_INVALID_KEY],
      ['', SITE_ADDRESS_INVALID_KEY],
      ['owner', SITE_ADDRESS_INVALID_KEY],
      [`own${ch(1)}er@gmail.com`, SITE_ADDRESS_INVALID_KEY],
      ['own;er@gmail.com', SITE_ADDRESS_INVALID_KEY],
      [`${ch(0x5d3)}${ch(0x5e0)}@gmail.com`, SITE_ADDRESS_LATIN_ONLY_KEY],
      [`dan${ch(0xe9)}@gmail.com`, SITE_ADDRESS_LATIN_ONLY_KEY],
      ['owner@example.org', SITE_NOT_GMAIL_KEY],
      ['a?cc=x@gmail.com', SITE_SHOWN_NAME_KEY],
      ['box+tag@gmail.com', SITE_SHOWN_NAME_KEY],
      ['first..last@gmail.com', SITE_SHOWN_NAME_KEY],
      ['.first@gmail.com', SITE_SHOWN_NAME_KEY],
      ['first.@gmail.com', SITE_SHOWN_NAME_KEY],
      ['first_last@gmail.com', SITE_SHOWN_NAME_KEY],
      ['first-last@gmail.com', SITE_SHOWN_NAME_KEY],
      ["o'brien@gmail.com", SITE_SHOWN_NAME_KEY],
      ['a%2fb@gmail.com', SITE_SHOWN_NAME_KEY],
      ['a&b@gmail.com', SITE_SHOWN_NAME_KEY],
      ['a#b@gmail.com', SITE_SHOWN_NAME_KEY],
    ] as Array<[unknown, string]>) {
      expect([JSON.stringify(address), ...what(await shownChange(o, address, undefined))]).toEqual([JSON.stringify(address), ...refused(400, 'VALIDATION', 'address', key)]);
    }
    // The original address while the website shows it: the address shown now (nothing to go back from).
    expect(what(await shownChange(o, ` ${ORIGINAL.toUpperCase()} `, undefined))).toEqual(refused(409, 'VALIDATION', 'address', SITE_SHOWN_SAME_AS_NOW_KEY));
    // The address shown now, in other letters.
    await show(o, SHOWN, CODE);
    spy.mockClear();
    expect(what(await shownChange(o, SHOWN.toUpperCase(), undefined))).toEqual(refused(409, 'VALIDATION', 'address', SITE_SHOWN_SAME_AS_NOW_KEY));
    // Sending not set up - after the address shown now; the original address still goes back without it (below).
    await b.setMail(auth.token, false);
    spy.mockClear();
    expect(what(await shownChange(o, SHOWN, undefined))).toEqual(refused(409, 'VALIDATION', 'address', SITE_SHOWN_SAME_AS_NOW_KEY));
    expect(what(await shownChange(o, SHOWN2, undefined))).toEqual(refused(409, 'FORBIDDEN', null, SITE_SENDING_OFF_KEY));
    expect(spy).not.toHaveBeenCalled();
    await b.setMail(auth.token, true);
    spy.mockClear();
    // Busy: a code on its way (this change passed its password) - for either part of the card.
    const release = b.hold();
    const first = shownChange(o, SHOWN2).then((r) => r);
    await vi.waitFor(() => expect(b.mailbox.waiting).toBe(1), { timeout: 10_000, interval: 10 });
    expect(spy).toHaveBeenCalledTimes(1);
    expect(what(await shownChange(o, 'third.shown@gmail.com', undefined))).toEqual(BUSY);
    expect(what(await shownChange(o, ORIGINAL, undefined))).toEqual(BUSY);
    expect(what(await shownReset(o, undefined))).toEqual(BUSY);
    expect(what(await formChange(o, ARRIVAL))).toEqual(BUSY);
    release();
    expect((await first).status).toBe(200);
    // The hourly limit (2 on this server, both parts together): the minutes are named - before a missing password.
    spy.mockClear();
    const hourly = await shownChange(o, 'third.shown@gmail.com', undefined);
    expect(what(hourly)).toEqual(refused(429, 'FORBIDDEN', null, SITE_TOO_MANY_CODES_KEY, { max: 2, minutes: 60 }));
    expect(hourly.headers['retry-after']).toBe('3600');
    // The 24-hour limit (3 on this server): an hour later one more code, then the hours are named.
    b.clock.now += 60 * MINUTE;
    expect((await shownChange(o, 'third.shown@gmail.com')).status).toBe(200);
    spy.mockClear();
    const daily = await shownChange(o, SHOWN2, undefined);
    expect(what(daily)).toEqual(refused(429, 'FORBIDDEN', null, SITE_TOO_MANY_CODES_DAY_KEY, { max: 3, hours: 23 }));
    expect(daily.headers['retry-after']).toBe(String(23 * 3600));
    expect(spy).not.toHaveBeenCalled();
    // Only now the password: missing, then wrong (that one is counted by the lockout).
    b.clock.now += 24 * 60 * MINUTE;
    expect(what(await shownChange(o, SHOWN2, undefined))).toEqual(refused(400, 'VALIDATION', 'password', SITE_PASSWORD_REQUIRED_KEY));
    expect(what(await shownChange(o, SHOWN2, ''))).toEqual(refused(400, 'VALIDATION', 'password', SITE_PASSWORD_REQUIRED_KEY));
    expect(spy).not.toHaveBeenCalled();
    expect(what(await shownChange(o, SHOWN2, 'Wrong-pass1'))).toEqual(refused(400, 'WRONG_PASSWORD', 'password', SITE_WRONG_PASSWORD_KEY));
    expect(spy).toHaveBeenCalledTimes(1);
    // Nothing of it changed the address written on the website.
    expect((await view(o)).published).toBe(SHOWN);
  }, 60_000);

  it('"back": the body, nothing to undo and busy before the password; then the password - a refusal keeps the address', async () => {
    const b = await boot({ codes: [CODE, CODE2] });
    const { o } = await b.owner();
    const spy = vi.spyOn(b.srv.auth, 'verifyPassword');
    expect(what(await shownReset(o, undefined))).toEqual(refused(409, 'FORBIDDEN', null, SITE_ALREADY_ORIGINAL_KEY));
    expect(what(await o.post(`${SHOWN_ROUTE}/reset`, [PASSWORD]))).toEqual(refused(400, 'VALIDATION', null, SITE_BAD_BODY_KEY));
    expect(spy).not.toHaveBeenCalled();
    await show(o, SHOWN, CODE);
    spy.mockClear();
    const release = b.hold();
    const waiting = formChange(o, ARRIVAL).then((r) => r);
    await vi.waitFor(() => expect(b.mailbox.waiting).toBe(1), { timeout: 10_000, interval: 10 });
    spy.mockClear();
    expect(what(await shownReset(o, undefined))).toEqual(BUSY);
    expect(spy).not.toHaveBeenCalled();
    release();
    expect((await waiting).status).toBe(200);
    expect(what(await shownReset(o, undefined))).toEqual(refused(400, 'VALIDATION', 'password', SITE_PASSWORD_REQUIRED_KEY));
    expect(spy).not.toHaveBeenCalled();
    expect(what(await shownReset(o, 'Wrong-pass1'))).toEqual(refused(400, 'WRONG_PASSWORD', 'password', SITE_WRONG_PASSWORD_KEY));
    expect(spy).toHaveBeenCalledTimes(1);
    // The refusals kept the address and the waiting change of the other part.
    expect(await view(o)).toMatchObject({ published: SHOWN, shownSource: 'owner', pending: { kind: 'arrival', address: ARRIVAL } });
    expect(fs.existsSync(b.shownFile)).toBe(true);
    // The right password: the file goes, and the waiting change of the other part ends in the same step.
    const back = await shownReset(o);
    expect([back.status, back.body.email, back.body.contact]).toEqual([200, 'sent', ORIGINAL_VIEW]);
    expect(fs.existsSync(b.shownFile)).toBe(false);
  }, 60_000);

  it('the shared password lockout: the tenth wrong password locks both routes; the right one too', async () => {
    const b = await boot();
    const { o } = await b.owner();
    await show(o, SHOWN);
    for (let i = 0; i < 5; i++) expect([i, ...what(await shownChange(o, SHOWN2, `Wrong${i}pass`))]).toEqual([i, ...refused(400, 'WRONG_PASSWORD', 'password', SITE_WRONG_PASSWORD_KEY)]);
    for (let i = 5; i < 9; i++) expect([i, ...what(await shownReset(o, `Wrong${i}pass`))]).toEqual([i, ...refused(400, 'WRONG_PASSWORD', 'password', SITE_WRONG_PASSWORD_KEY)]);
    const tenth = await o.post('/api/auth/verify-password', { password: 'Wrong9pass' });
    expect([tenth.status, tenth.body.message]).toEqual([429, t('en', LOGIN_LOCKED_KEY, { minutes: 15 })]);
    for (const res of [await shownChange(o, SHOWN2), await shownReset(o)]) expect([res.status, res.body.message]).toEqual([429, t('en', LOGIN_LOCKED_KEY, { minutes: 15 })]);
    expect(fs.existsSync(b.shownFile)).toBe(true);
  }, 60_000);
});

// A change through the routes --------------------------------------------------------------------------

describe('a change of the address written on the website, through the routes', () => {
  it('the code to the new address only; confirm; the file, the view and the notices to the account and the ORIGINAL address; then "back"; the log lines', async () => {
    const b = await boot({ codes: [CODE] });
    const { o, auth } = await b.owner();
    const sent = await shownChange(o, SHOWN);
    expect(sent.status, JSON.stringify(sent.body)).toBe(200);
    expect(sent.body).toEqual({ contact: { ...ORIGINAL_VIEW, pending: { kind: 'shown', address: SHOWN, expiresAt: iso(START + 30 * MINUTE), resendsLeft: 3 } }, email: null });
    // The code e-mail: to the new address only, in its own words.
    expect(b.mailbox.sent.map((m) => [m.envelope.to, b.subjectOf(m)])).toEqual([[SHOWN, t('en', 'server.email.siteContact.code.shownSubject')]]);
    const codeMail = partsOf(b.mailbox.sent[0].data);
    expect(codeMail.text).toContain(CODE);
    expect(codeMail.text).toContain(PUBLIC_URL);
    for (const other of [OWNER_EMAIL, ORIGINAL, 'Zebulon']) expect([other, codeMail.text.includes(other), codeMail.html.includes(other)]).toEqual([other, false, false]);
    // Nothing changes before the code.
    expect(fs.existsSync(b.shownFile)).toBe(false);
    expect((await b.visit('/privacy/en/')).text).toContain(ORIGINAL);
    expect(b.srv.siteContact.recipient()).toBe(ORIGINAL);

    const done = await confirm(o, CODE);
    expect(done.status, JSON.stringify(done.body)).toBe(200);
    const shownView: ServerSiteContact = { ...ORIGINAL_VIEW, inUse: SHOWN, published: SHOWN, shownSource: 'owner', shownChangedAt: iso(START) };
    expect(done.body).toEqual({ contact: shownView, email: 'sent' });
    expect(await view(o)).toEqual(shownView);
    expect(JSON.parse(fs.readFileSync(b.shownFile, 'utf8'))).toEqual({ address: SHOWN, ownerUserId: auth.user.id, changedAt: iso(START) });
    expect(b.srv.siteContact.shownAddress()).toBe(SHOWN);
    // The notices: the account address and a copy to the ORIGINAL address, the new address on a line of its own.
    const notices = b.mailbox.sent.slice(1);
    expect(notices.map((m) => [m.envelope.to, b.subjectOf(m)])).toEqual([
      [OWNER_EMAIL, t('en', 'server.email.siteContact.changed.shownSubject')],
      [ORIGINAL, t('en', 'server.email.siteContact.changed.shownSubject')],
    ]);
    for (const m of notices) {
      const { text } = partsOf(m.data);
      expect(text).toContain(`\r\n\r\n${SHOWN}\r\n\r\n`);
      expect(text.includes(CODE)).toBe(false);
    }

    // "Back to the original address": at once, no code; the notices name the original address.
    b.mailbox.sent.length = 0;
    const back = await shownReset(o);
    expect(back.status, JSON.stringify(back.body)).toBe(200);
    expect(back.body).toEqual({ contact: ORIGINAL_VIEW, email: 'sent' });
    expect(fs.existsSync(b.shownFile)).toBe(false);
    expect(b.mailbox.sent.map((m) => m.envelope.to)).toEqual([OWNER_EMAIL, ORIGINAL]);
    for (const m of b.mailbox.sent) expect(partsOf(m.data).text).toContain(`\r\n\r\n${ORIGINAL}\r\n\r\n`);

    // The log: fixed lines only, and none holds an address, the code or the account id.
    expect(b.logs.filter((line) => line.startsWith('website address:'))).toEqual(['website address: code sent', 'website address: changed', 'website address: back to the original address']);
    for (const line of b.logs) {
      for (const secret of [SHOWN, ORIGINAL, OWNER_EMAIL, CODE, auth.user.id]) expect([line, line.toLowerCase().includes(secret.toLowerCase())]).toEqual([line, false]);
    }
  }, 60_000);

  it('the original address typed: back at once, without a code and without e-mail sending; "back" works without e-mail sending too', async () => {
    const b = await boot({ codes: [CODE, CODE2] });
    const { o, auth } = await b.owner();
    await show(o, SHOWN, CODE);
    b.mailbox.sent.length = 0;
    const typed = await shownChange(o, ` ${ORIGINAL.toUpperCase()} `);
    expect(typed.status, JSON.stringify(typed.body)).toBe(200);
    expect(typed.body).toEqual({ contact: ORIGINAL_VIEW, email: 'sent' });
    expect(b.mailbox.sent.map((m) => [m.envelope.to, b.subjectOf(m)])).toEqual([
      [OWNER_EMAIL, t('en', 'server.email.siteContact.changed.shownSubject')],
      [ORIGINAL, t('en', 'server.email.siteContact.changed.shownSubject')],
    ]);
    expect((await b.visit('/privacy/en/')).text).toBe(legal.get('privacy/en/index.html'));
    // Sending switched off: a change needs a code and is refused; both ways back still work, with no e-mail.
    await show(o, SHOWN, CODE2);
    await b.setMail(auth.token, false);
    expect(what(await shownChange(o, SHOWN2))).toEqual(refused(409, 'FORBIDDEN', null, SITE_SENDING_OFF_KEY));
    const before = b.mailbox.sent.length;
    const off = await shownChange(o, ORIGINAL);
    expect([off.status, off.body.email, off.body.contact.published]).toEqual([200, 'notConfigured', ORIGINAL]);
    expect(fs.existsSync(b.shownFile)).toBe(false);
    expect(b.mailbox.sent.length).toBe(before);
  }, 60_000);

  it('"back" without e-mail sending, and a damaged file is something to go back from', async () => {
    const dataDir = tempDataDir();
    const first = await boot({ dataDir });
    const { o, auth } = await first.owner();
    await show(o, SHOWN);
    await first.srv.stop();
    fs.writeFileSync(path.join(dataDir, 'site', 'shown-contact.json'), '{ damaged');
    const b = await boot({ dataDir, ownerId: auth.user.id });
    const token = (await b.login(OWNER_USERNAME)).token;
    const again = b.as(token);
    expect(b.logs).toContain('website address: file ignored (damaged)');
    // Sending switched off in the Mail card.
    await b.setMail(token, false);
    expect(await view(again)).toMatchObject({ published: ORIGINAL, shownSource: 'original', shownUnreadable: true, email: 'notConfigured' });
    // Nothing of the damaged file reaches the pages.
    expect((await b.visit('/privacy/en/')).text).toBe(legal.get('privacy/en/index.html'));
    // Mail is not set up on this start: "back" needs none.
    const back = await shownReset(again);
    expect([back.status, back.body.email, back.body.contact.shownUnreadable]).toEqual([200, 'notConfigured', false]);
    expect(fs.existsSync(b.shownFile)).toBe(false);
    expect(b.mailbox.sent).toEqual([]);
  }, 60_000);
});

// The two addresses together ---------------------------------------------------------------------------

describe("the contact form's recipient (B.6)", () => {
  it("the form's own address, else the address written on the website, else the original one - read once per message", async () => {
    const b = await boot({ codes: [CODE, CODE2, CODE3] });
    const { o } = await b.owner();
    expect(await b.postForm()).toMatch(/\/contact\/sent\/$/);
    expect(b.lastTo()).toBe(ORIGINAL);
    // With no address of its own, the form follows the website.
    await show(o, SHOWN, CODE);
    await b.postForm();
    expect(b.lastTo()).toBe(SHOWN);
    // An address of its own wins ...
    await arrive(o, ARRIVAL, CODE2);
    await b.postForm();
    expect(b.lastTo()).toBe(ARRIVAL);
    // ... and stays when the website's changes or goes back.
    await show(o, SHOWN2, CODE3);
    await b.postForm();
    expect(b.lastTo()).toBe(ARRIVAL);
    expect((await shownReset(o)).status).toBe(200);
    await b.postForm();
    expect(b.lastTo()).toBe(ARRIVAL);
    expect(await view(o)).toMatchObject({ inUse: ARRIVAL, source: 'owner', published: ORIGINAL, shownSource: 'original' });
    // "Set the form back to the website's address": the address written on the website now.
    expect((await formReset(o)).status).toBe(200);
    await b.postForm();
    expect(b.lastTo()).toBe(ORIGINAL);
  }, 60_000);

  it("the form's own address that becomes the website's is dropped in the same step; the form then follows the website", async () => {
    const SAME = 'form.and.site@gmail.com';
    const b = await boot({ codes: [CODE, CODE2] });
    const { o } = await b.owner();
    await arrive(o, SAME.toUpperCase(), CODE);
    expect(fs.existsSync(b.formFile)).toBe(true);
    const done = await show(o, SAME, CODE2);
    expect(done.body.contact).toMatchObject({ inUse: SAME, source: 'published', published: SAME, shownSource: 'owner', changedAt: null });
    expect(fs.existsSync(b.formFile)).toBe(false);
    await b.postForm();
    expect(b.lastTo()).toBe(SAME);
    expect((await shownReset(o)).status).toBe(200);
    await b.postForm();
    expect(b.lastTo()).toBe(ORIGINAL);
  }, 60_000);

  it("the owner's deletion puts the original address back on the pages and in the form", async () => {
    const b = await boot();
    const { o } = await b.owner();
    await show(o, SHOWN);
    expect((await b.visit('/terms/en/')).text).toContain(SHOWN);
    expect((await o.post('/api/auth/delete-account', { password: PASSWORD })).status).toBe(204);
    expect(fs.existsSync(b.shownFile)).toBe(false);
    expect(b.logs).toContain('website address: released (the owner account was deleted)');
    const page = await b.visit('/terms/en/');
    expect([page.text === legal.get('terms/en/index.html'), page.headers['last-modified'] !== undefined]).toEqual([true, true]);
    expect(b.srv.siteContact.recipient()).toBe(ORIGINAL);
  }, 60_000);
});
