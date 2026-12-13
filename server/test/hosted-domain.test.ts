/**
 * The Domain card (docs/server-tasks/OWNER-PAGE.md part C): server/src/hosted/site-domain.ts (the store and the
 * controller), server/src/routes/server-domain.ts (the four routes), the live names in the Host check and in
 * `domainSiteOnly` (server/src/middleware/hosted-host.ts) and in the contact form (server/src/hosted/contact.ts), and
 * the composition (server/src/hosted.ts) - against a FAKE Fly.io certificate client whose answers have the shapes,
 * field names, codes and texts of the recorded answers of the staging probes (K1, 2026-12-12), and once against the
 * real client (hosted/fly-certs.ts) behind fake transports that answer as recorded. Nothing leaves the machine:
 * node:https is a spy that throws, and no test may call it.
 *
 *   - the state of a name: each of the 11 states, the rule order, the matching (case, a trailing dot), the records; the
 *     recorded "No AAAA records" error that Fly.io reports until the AAAA record is in place leaves rules 6 to 8 to
 *     decide; the recorded provider value of a Cloudflare zone;
 *   - asking Fly.io as little as possible, with a fake clock: a read is reused for 30 seconds and a ready name is never
 *     read again; GET checks a name by itself only after 15 minutes; one check per name a minute and four an hour,
 *     GET's own counted; one Fly.io call in flight per name; after a 401 or a 403 no call at all, "Fly refused the
 *     key" written once; an answer of an unknown shape; no new call while a connect or a remove runs;
 *   - the store: atomic with mode 0600; a damaged file ignored with one log line; a restart keeps the domain;
 *   - connect: a failed add saves nothing, a failed write deletes the certificate again, a failed www add keeps the
 *     domain with www 'notAtFly'; remove: the local part always happens, and the view tells whether a certificate may
 *     still be at Fly.io (the card's `removedFlyKept`);
 *   - the notices: one e-mail to the account address for connect and one for remove, none for check, each outcome;
 *   - the routes: owner only, HTTPS only, no guest; every refusal before the password, in its order; the password with
 *     the shared lockout; the rate limit of 30;
 *   - the live names: the website at once after connect and 421 after remove, without a restart; the contact form's
 *     origins; DIARY_EXTRA_HOSTS merged; `reachedAt`; deleting the owner account leaves the domain (I.17);
 *   - the composition and its Fly.io client: 'missing' or 'invalid' without a usable DIARY_FLY_DOMAIN_TOKEN, and then no
 *     client and no request at all; with a key on Fly.io the real client, whose requests (POST of the three constant
 *     documents, GET of the certificate under /v1/apps/) and the recorded answers carry the card from connect to remove;
 *     the recorded refusal of the key;
 *   - every log line of the controller (checked after each test): one of the fixed lines of design C.14, or the line of
 *     a failed notice e-mail that the other owner cards write too - never a name, the key or a text of Fly.io.
 * Fictional names (example.net, example.org; .example for the server's own), documentation addresses in place of
 * Fly.io's (203.0.113.10 and 2001:db8::10 as recorded values, 192.0.2.x and 198.51.100.x as others), `abc1234` for the
 * staging app's code, and a capturing SMTP fake only.
 */
import fs from 'node:fs';
import https from 'node:https';
import path from 'node:path';
import supertest from 'supertest';
import { afterAll, afterEach, beforeEach, describe, expect, it, vi, type MockInstance } from 'vitest';
import type { DomainNameProblem } from '@shared/domain-name';
import { formatTimestamp, t } from '@shared/i18n';
import {
  DOMAIN_AUTO_CHECK_MINUTES,
  DOMAIN_CHECK_MIN_SECONDS,
  DOMAIN_CHECKS_PER_HOUR,
  DOMAIN_READ_CACHE_SECONDS,
  DOMAIN_STALLED_HOURS,
  type AuthResponse,
  type ServerDomain,
  type ServerDomainName,
  type ServerDomainState,
} from '@shared/types';
import { loadConfig, loadHostedEnv } from '../src/config';
import type { ApiError } from '../src/errors';
import { startHosted, type HostedStartOptions, type RunningHosted } from '../src/hosted';
import {
  DOMAIN_ALREADY_KEY,
  DOMAIN_BAD_BODY_KEY,
  DOMAIN_BUSY_KEY,
  DOMAIN_FAILED_KEY,
  DOMAIN_FLY_CHANGED_KEY,
  DOMAIN_FLY_REFUSED_KEY,
  DOMAIN_FLY_UNAVAILABLE_KEY,
  DOMAIN_KEY_REFUSED_KEY,
  DOMAIN_NAME_KEYS,
  DOMAIN_NO_KEY_KEY,
  DOMAIN_NONE_KEY,
  DOMAIN_NOT_ON_FLY_KEY,
  DOMAIN_UNAVAILABLE_KEY,
} from '../src/hosted/domain-errors';
import type { DownloadsMailer } from '../src/hosted/downloads';
import { ADD_CERTIFICATE_DOCUMENT, CHECK_CERTIFICATE_DOCUMENT, DELETE_CERTIFICATE_DOCUMENT, FLY_CERTS_TIMEOUTS, type FlyGraphql } from '../src/hosted/fly-certs';
import { FLY_API_BASE, type FlyErrorKind, type FlyHttp, type FlyHttpRequest } from '../src/hosted/fly-volume';
import { OWNER_UNSET_KEY } from '../src/hosted/owner';
import { SITE_PASSWORD_REQUIRED_KEY, SITE_WRONG_PASSWORD_KEY } from '../src/hosted/site-errors';
import { createDomainController, DOMAIN_AAAA_ERROR_CODE, DOMAIN_CAA_ERROR_CODE, DOMAIN_CLOUDFLARE_PROVIDER, DOMAIN_FILE, MAX_DOMAIN_FILE_BYTES } from '../src/hosted/site-domain';
import type { DownloadNotice, FlyCertificateCheck, FlyCertificateDetail, FlyCertRead, FlyCertsClient } from '../src/hosted/types';
import { SmtpError } from '../src/mail/errors';
import type { MailContent } from '../src/mail/mime';
import type { SmtpTransport } from '../src/mail/transport';
import { SECURE_ONLY_KEY } from '../src/routes/server-status';
import { LOGIN_LOCKED_KEY } from '../src/security/auth-service';
import { cleanupTempDirs, makeTestApp, tempDataDir, testHostedOptions } from './helpers';
import { decodeWords, headersOf, partsOf } from './mail-fixtures';

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const START = Date.parse('2026-12-12T09:00:00.000Z');
const PASSWORD = 'Passw0rd!';
const FAST = { kdf: { N: 1024, r: 8, p: 1 } };
/** The server's own names: the public host and a DIARY_EXTRA_HOSTS name - both 'ours' for the card. */
const HOST = 'diary.example';
const PUBLIC_URL = `https://${HOST}`;
const EXTRA = 'diary.example.org';
/** A fictional key in the shape of a Fly.io token, and the app the server runs as. */
const TOKEN = 'fo1_fictionalPlainToken0123';
const APP = 'diary-app';
/** The owner's domain and another one (RFC 2606 names: checkDomainName refuses the reserved endings). */
const DOMAIN = 'example.net';
const WWW = `www.${DOMAIN}`;
const OTHER = 'example.org';
/**
 * Fly.io's `dns_requirements` as recorded (K1, 2026-12-12), with documentation values: the shared IPv4 (TEST-NET-3),
 * the app's own IPv6, and the CNAME target `<app code>.<app>.fly.dev` with `abc1234` for the code.
 */
const IPV4 = '203.0.113.10';
const IPV6 = '2001:db8::10';
const TARGET = `abc1234.${APP}.fly.dev`;
/** An address that is not Fly.io's (TEST-NET-2). */
const ELSEWHERE = '198.51.100.20';
/** The validation error Fly.io reports for a name until its AAAA record is in place: code and text as recorded. */
const AAAA_ERROR = { code: 'IPV6_NOT_FOUND', message: 'No AAAA records were found for your domain' };
/** Another validation error, with a fictional code and sentence (no other one was recorded). */
const FLY_TEXT = 'A fictional sentence of Fly.io about this name.';
/** The release's original address (a fictional Gmail address): the Mail card may send only from it (design B.13). */
const RELEASE = 'diary.help.example@gmail.com';
const NOTICE: DownloadNotice = { to: 'owner@example.org', firstName: 'Dana', locale: 'en' };
const URL_DOMAIN = '/api/server/domain';
const CONNECT = `${URL_DOMAIN}/connect`;
const CHECK = `${URL_DOMAIN}/check`;
const REMOVE = `${URL_DOMAIN}/remove`;
const ABOUT_PAGE = '<!doctype html><html lang="en"><title>About</title><h1>The website</h1></html>';
const VISITOR = { firstName: 'Dana', lastName: 'Visitor', email: 'dana.visitor@example.org', message: 'A question about the calendar.', lang: 'en', website: '' };

const iso = (ms: number): string => new Date(ms).toISOString();
/** A character given by its number, so that no letter of another script stands in this file. */
const ch = (...codes: number[]): string => String.fromCharCode(...codes);

// The log lines -----------------------------------------------------------------------------------------

const KIND = '(?:unauthorized|not-found|refused|unavailable|timeout|network|bad-answer)';
/** Design C.14, and the line of a failed notice e-mail as the other owner cards write it (reported as a deviation). */
const LOG_LINES: readonly RegExp[] = [
  /^domain: key missing$/,
  /^domain: key invalid$/,
  /^domain: Fly refused the key$/,
  /^domain: Fly answered in an unknown way$/,
  /^domain: file ignored \(damaged\)$/,
  /^domain: file ignored \(a name of this server\)$/,
  /^domain: could not be saved \((?:[A-Z][A-Z0-9_]*|error)\)$/,
  /^domain: connected \(www: (?:yes|no)\)$/,
  /^domain: certificate added$/,
  new RegExp(`^domain: certificate not added \\(${KIND}\\)$`),
  /^domain: checked$/,
  new RegExp(`^domain: check failed \\(${KIND}\\)$`),
  /^domain: ready$/,
  /^domain: removed$/,
  new RegExp(`^domain: removal at Fly failed \\(${KIND}\\)$`),
  /^domain: the e-mail about it was not sent \((?:server\.mail\.error\.[A-Za-z.]+(?: \(SMTP \d{3}\))?|unexpected error)\)$/,
];
/** Every line the controllers of a test wrote; checked after the test. */
const linesToCheck: string[] = [];

const running: RunningHosted[] = [];
/** node:https: any call is a test that tried to reach the internet (the real client's default transports use it). */
let internet: MockInstance;
beforeEach(() => {
  internet = vi.spyOn(https, 'request').mockImplementation(() => {
    throw new Error('a test tried to reach the internet');
  });
});
afterEach(async () => {
  const reached = internet.mock.calls.length;
  vi.restoreAllMocks();
  for (const r of running.splice(0)) await r.stop();
  for (const line of linesToCheck.splice(0)) {
    expect({ line, fixed: LOG_LINES.some((re) => re.test(line)) }).toEqual({ line, fixed: true });
    for (const secret of ['example', TOKEN, FLY_TEXT, AAAA_ERROR.message, IPV4, IPV6, TARGET]) expect({ line, secret, found: line.includes(secret) }).toEqual({ line, secret, found: false });
  }
  expect({ internet: reached }).toEqual({ internet: 0 });
});
afterAll(cleanupTempDirs);

// A fake Fly.io ------------------------------------------------------------------------------------------

type FlyOp = 'read' | 'add' | 'check' | 'remove';

/** What Fly.io answers about one name from now on. */
interface Answers {
  detail?: Partial<FlyCertificateDetail>;
  check?: Partial<FlyCertificateCheck>;
}

/** A failed Fly.io call as the client rejects it (hosted/types.ts FlyCertsClient): an error with a FlyErrorKind. */
const flyError = (kind: FlyErrorKind): Error => Object.assign(new Error(`fictional Fly.io failure (${kind})`), { kind });

/**
 * The CertificateDetail of a name Fly.io was just given, as recorded (the Machines API read right after the add, and
 * unchanged after six checks): no certificate yet, no rate limit, the "No AAAA records" error, and its dns_requirements.
 */
const flyDetail = (o: Partial<FlyCertificateDetail> = {}): FlyCertificateDetail => ({
  certificates: [],
  rate_limited_until: null,
  validation_errors: [{ ...AAAA_ERROR }],
  dns_requirements: { a: [IPV4], aaaa: [IPV6], cname: TARGET },
  ...o,
});

/**
 * The answer of a check, with the recorded field names (`isApex` of the certificate, the records of `check`): nothing
 * found in DNS, and a zone whose provider Fly.io does not name (the recorded zone was Cloudflare's: dnsProvider
 * "cloudflare", which the state table uses).
 */
const flyCheck = (o: Partial<FlyCertificateCheck> = {}): FlyCertificateCheck => ({ isApex: true, aRecords: [], aaaaRecords: [], cnameRecords: [], dnsProvider: null, ...o });

/**
 * Fly.io's certificates of the app, in memory: `add` makes a pending certificate (an existing one counts as added, as
 * hosted/fly-certs.ts promises), `read` gives its CertificateDetail or "not found", `check` what Fly.io found in DNS,
 * `remove` deletes it ("not found" when there is none). Every call is recorded; `failure` makes calls fail; `hold`
 * makes them wait; `odd` replaces an answer by one of an unknown shape.
 */
class FakeFly implements FlyCertsClient {
  readonly calls: string[] = [];
  readonly certs = new Map<string, { detail: FlyCertificateDetail; check: FlyCertificateCheck }>();
  failure: ((op: FlyOp, name: string) => FlyErrorKind | null) | null = null;
  odd: { read?: unknown; check?: unknown } = {};
  /** Calls waiting at `hold` right now. */
  waiting = 0;
  /** The most calls about one name that were running at the same moment. */
  maxActive = 0;
  private gate: Promise<void> | null = null;
  private readonly active = new Map<string, number>();

  /** Every call waits until the returned function is called. */
  hold(): () => void {
    let open: () => void = () => {};
    this.gate = new Promise<void>((resolve) => (open = resolve));
    return () => {
      this.gate = null;
      open();
    };
  }

  set(name: string, answers: Answers): void {
    const cert = this.certs.get(name) ?? { detail: flyDetail(), check: flyCheck({ isApex: !name.startsWith('www.') }) };
    this.certs.set(name, { detail: { ...cert.detail, ...answers.detail }, check: { ...cert.check, ...answers.check } });
  }

  count(op: FlyOp, name?: string): number {
    return this.calls.filter((call) => (name ? call === `${op} ${name}` : call.startsWith(`${op} `))).length;
  }

  read(name: string): Promise<FlyCertRead> {
    return this.run('read', name, () => {
      if ('read' in this.odd) return this.odd.read as FlyCertRead;
      const cert = this.certs.get(name);
      return cert ? { found: true, certificate: structuredClone(cert.detail) } : { found: false };
    });
  }

  add(name: string): Promise<void> {
    return this.run('add', name, () => {
      if (!this.certs.has(name)) this.set(name, {});
    });
  }

  check(name: string): Promise<FlyCertificateCheck> {
    return this.run('check', name, () => {
      if ('check' in this.odd) return this.odd.check as FlyCertificateCheck;
      const cert = this.certs.get(name);
      if (!cert) throw flyError('not-found');
      return structuredClone(cert.check);
    });
  }

  remove(name: string): Promise<void> {
    return this.run('remove', name, () => {
      if (!this.certs.delete(name)) throw flyError('not-found');
    });
  }

  private async run<T>(op: FlyOp, name: string, answer: () => T): Promise<T> {
    this.calls.push(`${op} ${name}`);
    const active = (this.active.get(name) ?? 0) + 1;
    this.active.set(name, active);
    this.maxActive = Math.max(this.maxActive, active);
    try {
      if (this.gate) {
        this.waiting += 1;
        try {
          await this.gate;
        } finally {
          this.waiting -= 1;
        }
      }
      const kind = this.failure?.(op, name) ?? null;
      if (kind) throw flyError(kind);
      return answer();
    } finally {
      this.active.set(name, (this.active.get(name) ?? 1) - 1);
    }
  }
}

/** One request that reached the real client's transports: a GraphQL change, or a read of the Machines API. */
type WireRequest =
  | { via: 'graphql'; headers: Record<string, string>; query: string; variables: Record<string, unknown>; timeoutMs: number }
  | { via: 'http'; method: string; url: string; headers: Record<string, string>; timeoutMs: number };

/**
 * Fly.io behind the two transports of the real client (hosted/fly-certs.ts), for the certificates of the app it holds:
 * every request is recorded, and the answers are the recorded ones of the staging probes (K1, 2026-12-12) - only the
 * fields the client's documents ask for (as Fly.io answers a GraphQL document), with documentation values, the app APP
 * and its name. `refuseKey` answers every change with the recorded refusal (HTTP 200, UNAUTHORIZED). A server that is
 * given these transports never needs node:https.
 */
class FlyWire {
  readonly sent: WireRequest[] = [];
  readonly certs = new Set<string>();
  refuseKey = false;

  /** The check part of the check's answer, as recorded: nothing found in DNS yet, in a Cloudflare zone. */
  private static readonly CHECK = { aRecords: [], aaaaRecords: [], cnameRecords: [], dnsProvider: 'cloudflare' };

  /** The recorded error answer of a field: UNAUTHORIZED (the refused key) or NOT_FOUND (a name Fly.io does not have). */
  private static error(field: string, code: 'UNAUTHORIZED' | 'NOT_FOUND'): string {
    const message = code === 'UNAUTHORIZED' ? 'Not authorized to manage this app.' : 'Could not find AppCertificate';
    return JSON.stringify({ errors: [{ message, locations: [{ line: 1, column: 45 }], path: [field], extensions: { code } }], data: { [field]: null } });
  }

  readonly graphql: FlyGraphql = async (req) => {
    const { query, variables } = JSON.parse(req.body) as { query: string; variables: Record<string, unknown> };
    this.sent.push({ via: 'graphql', headers: { ...req.headers }, query, variables, timeoutMs: req.timeoutMs });
    const field = query === ADD_CERTIFICATE_DOCUMENT ? 'addCertificate' : query === CHECK_CERTIFICATE_DOCUMENT ? 'checkCertificate' : query === DELETE_CERTIFICATE_DOCUMENT ? 'deleteCertificate' : null;
    if (!field) return { status: 200, body: JSON.stringify({ errors: [{ message: 'a document this fake does not know' }] }) };
    const name = String(((field === 'checkCertificate' ? variables.input : variables) as { hostname?: unknown }).hostname);
    if (this.refuseKey) return { status: 200, body: FlyWire.error(field, 'UNAUTHORIZED') };
    if (field === 'addCertificate') {
      this.certs.add(name);
      return { status: 200, body: JSON.stringify({ data: { addCertificate: { certificate: { hostname: name } } } }) };
    }
    if (!this.certs.has(name)) return { status: 200, body: FlyWire.error(field, 'NOT_FOUND') };
    if (field === 'checkCertificate') return { status: 200, body: JSON.stringify({ data: { checkCertificate: { certificate: { hostname: name, isApex: name === DOMAIN }, check: FlyWire.CHECK } } }) };
    this.certs.delete(name);
    return { status: 200, body: JSON.stringify({ data: { deleteCertificate: { certificate: { hostname: name } } } }) };
  };

  readonly http: FlyHttp = async (req: FlyHttpRequest) => {
    this.sent.push({ via: 'http', method: req.method, url: req.url, headers: { ...req.headers }, timeoutMs: req.timeoutMs });
    const prefix = `${FLY_API_BASE}/apps/${APP}/certificates/`;
    const name = req.method === 'GET' && req.url.startsWith(prefix) ? decodeURIComponent(req.url.slice(prefix.length)) : null;
    if (name === null || !this.certs.has(name)) return { status: 404, body: '{"error":"certificate not found"}' };
    return {
      status: 200,
      body: JSON.stringify({
        hostname: name,
        configured: false,
        acme_requested: true,
        status: 'Awaiting configuration',
        dns_provider: 'cloudflare',
        rate_limited_until: null,
        certificates: [],
        validation: { dns_configured: false, alpn_configured: false, http_configured: false, ownership_txt_configured: false },
        dns_requirements: {
          a: [IPV4],
          aaaa: [IPV6],
          cname: TARGET,
          acme_challenge: { name: `_acme-challenge.${name}`, target: `${name}.abc1234.flydns.net.` },
          ownership: { name: `_fly-ownership.${name}`, app_value: 'app-abc1234', org_value: 'org-example' },
        },
        validation_errors: [{ code: AAAA_ERROR.code, message: AAAA_ERROR.message, remediation: "Add AAAA records pointing to your app's IPv6 addresses, or add a _fly-ownership TXT record to verify domain ownership", timestamp: '2026-12-12T05:15:38.322Z' }],
      }),
    };
  };

  /** The requests in short: [the document's field and its variables] or [GET, the URL]. */
  short(): Array<[string, unknown]> {
    return this.sent.map((r) => (r.via === 'graphql' ? [/\{ (\w+)\(/.exec(r.query)?.[1] ?? '?', r.variables] : [r.method, r.url]));
  }
}

// The controller on its own ---------------------------------------------------------------------------------

interface MakeOptions {
  dataDir?: string;
  /** null = no DIARY_FLY_DOMAIN_TOKEN. */
  token?: string | null;
  tokenInvalid?: boolean;
  /** null = not on Fly.io (no FLY_APP_NAME). */
  app?: string | null;
  /** null = no Fly.io client at all (as the composition builds the controller without a usable key, or off Fly.io). */
  client?: null;
  fly?: FakeFly;
  clock?: { now: number };
  mailReady?: boolean;
  caa?: string | null;
  cloudflare?: string | null;
  /** The DIARY_EXTRA_HOSTS names (default: EXTRA). */
  extraHosts?: string[];
}

function make(o: MakeOptions = {}) {
  const dataDir = o.dataDir ?? tempDataDir();
  const logs: string[] = [];
  const clock = o.clock ?? { now: START };
  const fly = o.fly ?? new FakeFly();
  const sent: MailContent[] = [];
  const mailState = { ready: o.mailReady !== false, fail: null as unknown };
  const mail: DownloadsMailer = {
    ready: () => mailState.ready,
    send: async (content) => {
      if (mailState.fail) throw mailState.fail;
      sent.push(content);
    },
  };
  const c = createDomainController({
    dataDir,
    ...(o.token === null ? {} : { token: o.token ?? TOKEN }),
    ...(o.tokenInvalid ? { tokenInvalid: true } : {}),
    ...(o.app === null ? {} : { app: o.app ?? APP }),
    publicHost: HOST,
    extraHosts: o.extraHosts ?? [EXTRA],
    mail,
    ...(o.client === null ? {} : { client: fly }),
    now: () => clock.now,
    log: (line) => {
      logs.push(line);
      linesToCheck.push(line);
    },
    ...(o.caa !== undefined ? { caaErrorCode: o.caa } : {}),
    ...(o.cloudflare !== undefined ? { cloudflareProvider: o.cloudflare } : {}),
  });
  return { c, fly, logs, clock, sent, mailState, dataDir, file: path.join(dataDir, 'site', DOMAIN_FILE) };
}

type Made = ReturnType<typeof make>;

const connect = (h: Made, www = false, name = DOMAIN) => h.c.connect(h.c.checkConnect(name, www), NOTICE);

/** The status and the catalogue key of what `fn` throws. */
function errorOf(fn: () => unknown): [number, string | undefined] {
  try {
    fn();
  } catch (e) {
    return [(e as ApiError).status, (e as ApiError).key];
  }
  throw new Error('nothing was thrown');
}

async function rejectionOf(p: Promise<unknown>): Promise<[number, string | undefined]> {
  try {
    await p;
  } catch (e) {
    return [(e as ApiError).status, (e as ApiError).key];
  }
  throw new Error('nothing was thrown');
}

/** The view of a name, as the card gets it, for a name that Fly.io was asked about at `checkedAt`. */
const nameView = (name: string, o: Partial<ServerDomainName> = {}): ServerDomainName => ({
  name,
  state: 'waitingDns',
  records: name === WWW ? [{ type: 'CNAME', name: 'www', value: TARGET }] : [{ type: 'A', name: '@', value: IPV4 }, { type: 'AAAA', name: '@', value: IPV6 }],
  checkedAt: iso(START),
  nextCheckAt: null,
  until: null,
  problem: null,
  flyText: null,
  reachedAt: null,
  ...o,
});

describe('the state of a name: from the fields of Fly.io, the first rule that matches (design C.8)', () => {
  /** example.net connected (with www when asked); then Fly.io answers `answers` per name, and "check" asks it once. */
  async function after(answers: Record<string, Answers | 'gone'>, o: { www?: boolean; caa?: string | null; cloudflare?: string | null; later?: number } = {}) {
    const h = make({ caa: o.caa, cloudflare: o.cloudflare });
    await connect(h, o.www ?? false);
    for (const [name, a] of Object.entries(answers)) {
      if (a === 'gone') h.fly.certs.delete(name);
      else h.fly.set(name, a);
    }
    h.clock.now += o.later ?? 0;
    const { domain } = await h.c.check('');
    return { h, names: domain.names, byName: Object.fromEntries(domain.names.map((n) => [n.name, n])) as Record<string, ServerDomainName> };
  }

  it('right after connect, before any check: waitingDns, with the records of the domain\'s read', async () => {
    const h = make();
    const { domain } = await connect(h, true);
    expect(domain).toEqual({
      key: 'ready',
      onFly: true,
      fly: 'ok',
      domain: DOMAIN,
      www: true,
      addedAt: iso(START),
      names: [nameView(DOMAIN), nameView(WWW)],
      email: 'ready',
    });
    expect(h.fly.calls).toEqual([`add ${DOMAIN}`, `add ${WWW}`, `read ${DOMAIN}`, `read ${WWW}`]);
  });

  it('ready: an active certificate wins over everything else; a ready name has no next check, and "ready" is written once', async () => {
    const { h, names } = await after({
      [DOMAIN]: {
        detail: { certificates: [{ status: 'pending_validation' }, { status: 'active' }], rate_limited_until: iso(START + HOUR), validation_errors: [{ code: 'SOME_FLY_CODE', message: FLY_TEXT }] },
        check: { isApex: false },
      },
    });
    expect(names[0]).toEqual(nameView(DOMAIN, { state: 'ready' }));
    expect(h.logs.filter((line) => line === 'domain: ready')).toHaveLength(1);
    await h.c.check('');
    expect(h.logs.filter((line) => line === 'domain: ready')).toHaveLength(1);
  });

  it('rateLimited: until when Let\'s Encrypt asked to wait - before notApex and a validation error; a time that has passed counts for nothing', async () => {
    const until = iso(START + 2 * HOUR);
    const limited = await after({ [DOMAIN]: { detail: { rate_limited_until: until, validation_errors: [{ code: 'SOME_FLY_CODE', message: FLY_TEXT }] }, check: { isApex: false } } });
    expect(limited.names[0]).toMatchObject({ state: 'rateLimited', until, problem: null, flyText: null });
    const past = await after({ [DOMAIN]: { detail: { rate_limited_until: iso(START - MINUTE) }, check: { aRecords: [IPV4], aaaaRecords: [IPV6] } } });
    expect(past.names[0]).toMatchObject({ state: 'issuing', until: null });
  });

  it('notAtFly: the read says Fly.io does not know the name - no next check; "check" then adds it again (one try), and reads it', async () => {
    const { h, names } = await after({ [DOMAIN]: 'gone' });
    expect(names[0]).toMatchObject({ state: 'notAtFly', nextCheckAt: null });
    expect(h.logs).toContain('domain: check failed (not-found)');
    const checks = h.fly.count('check');
    h.clock.now += 10 * SECOND;
    const again = await h.c.check('');
    expect(h.fly.calls.slice(-2)).toEqual([`add ${DOMAIN}`, `read ${DOMAIN}`]);
    expect(h.fly.count('check')).toBe(checks);
    expect(again.domain.names[0].state).toBe('waitingDns');
    expect(again.email).toBeNull();
  });

  it('notApex: the domain is part of a larger one - for the domain itself only, never for www; before a validation error', async () => {
    const { byName } = await after(
      {
        [DOMAIN]: { check: { isApex: false, aRecords: [IPV4], aaaaRecords: [IPV6] }, detail: { validation_errors: [{ code: 'SOME_FLY_CODE', message: FLY_TEXT }] } },
        [WWW]: { check: { isApex: false, cnameRecords: [TARGET] } },
      },
      { www: true },
    );
    expect([byName[DOMAIN].state, byName[WWW].state]).toEqual(['notApex', 'issuing']);
  });

  it('flyProblem: "other" with Fly.io\'s own sentence (one line, at most 500 characters), "caa" only for the code of the recorded answers; also before the first check', async () => {
    const other = await after({ [DOMAIN]: { detail: { validation_errors: [{ code: 'SOME_FLY_CODE', message: ` ${FLY_TEXT}\n\tSecond line. ` }] }, check: { aRecords: [IPV4], aaaaRecords: [IPV6] } } });
    expect(other.names[0]).toMatchObject({ state: 'flyProblem', problem: 'other', flyText: `${FLY_TEXT} Second line.`, until: null });
    const long = await after({ [DOMAIN]: { detail: { validation_errors: [{ code: 'SOME_FLY_CODE', message: 'x'.repeat(2000) }] } } });
    expect(long.names[0].flyText).toBe('x'.repeat(500));
    // No CAA code was recorded and none is documented, so there is none and every error is "other".
    expect(DOMAIN_CAA_ERROR_CODE).toBeNull();
    const unknown = await after({ [DOMAIN]: { detail: { validation_errors: [{ code: 'FICTIONAL_CAA', message: FLY_TEXT }] } } });
    expect(unknown.names[0]).toMatchObject({ state: 'flyProblem', problem: 'other', flyText: FLY_TEXT });
    const caa = await after({ [DOMAIN]: { detail: { validation_errors: [{ code: 'SOME_FLY_CODE', message: 'first' }, { code: 'FICTIONAL_CAA', message: FLY_TEXT }] } } }, { caa: 'FICTIONAL_CAA' });
    expect(caa.names[0]).toMatchObject({ state: 'flyProblem', problem: 'caa', flyText: null });
    // Rule 5 comes before rule 6: a validation error in the read of the connect, before any check.
    const h = make();
    h.fly.set(DOMAIN, { detail: { validation_errors: [{ code: 'SOME_FLY_CODE', message: FLY_TEXT }] } });
    expect((await connect(h)).domain.names[0]).toMatchObject({ state: 'flyProblem', problem: 'other', flyText: FLY_TEXT });
  });

  it('the recorded "No AAAA records" error (IPV6_NOT_FOUND) is no flyProblem: Fly.io reports it until the AAAA record is in place, so rules 6 to 8 decide; another error next to it is shown', async () => {
    expect(DOMAIN_AAAA_ERROR_CODE).toBe(AAAA_ERROR.code);
    const cases: Array<[string, Partial<FlyCertificateCheck>, ServerDomainState]> = [
      ['nothing in DNS yet', {}, 'waitingDns'],
      ['the A record only', { aRecords: [IPV4] }, 'missingAaaa'],
      ['a wrong A record', { aRecords: [ELSEWHERE] }, 'wrongAddress'],
      ['a proxied A record in the recorded Cloudflare zone', { aRecords: [ELSEWHERE], dnsProvider: 'cloudflare' }, 'proxied'],
      ['both records, before Fly.io has validated again', { aRecords: [IPV4], aaaaRecords: [IPV6] }, 'issuing'],
    ];
    for (const [what, check, state] of cases) {
      const { names } = await after({ [DOMAIN]: { detail: { validation_errors: [{ ...AAAA_ERROR }] }, check } });
      expect({ what, state: names[0].state, problem: names[0].problem, flyText: names[0].flyText }).toEqual({ what, state, problem: null, flyText: null });
    }
    // Right after connect, before any check (the recorded read): waitingDns with the records to add.
    const h = make();
    const { domain } = await connect(h, true);
    expect(domain.names).toEqual([nameView(DOMAIN), nameView(WWW)]);
    // Another error next to it: that one is the flyProblem, with its own sentence.
    const both = await after({ [DOMAIN]: { detail: { validation_errors: [{ ...AAAA_ERROR }, { code: 'SOME_FLY_CODE', message: FLY_TEXT }] }, check: { aRecords: [IPV4] } } });
    expect(both.names[0]).toMatchObject({ state: 'flyProblem', problem: 'other', flyText: FLY_TEXT });
  });

  it('waitingDns, proxied, wrongAddress, missingAaaa and issuing: what the check found in DNS against dns_requirements', async () => {
    const right = { aRecords: [IPV4], aaaaRecords: [IPV6] };
    // The fourth value: the provider value the controller compares with - absent = the one shipped (DOMAIN_CLOUDFLARE_PROVIDER, the recorded "cloudflare"), null = none.
    const cases: Array<[string, Partial<FlyCertificateCheck>, ServerDomainState, (string | null)?]> = [
      ['nothing found', {}, 'waitingDns'],
      ['a wrong IPv4 address', { aRecords: [ELSEWHERE], aaaaRecords: [IPV6] }, 'wrongAddress'],
      ['a wrong IPv6 address', { aRecords: [IPV4], aaaaRecords: ['2001:db8::99'] }, 'wrongAddress'],
      ['a CNAME on the domain itself', { cnameRecords: ['elsewhere.example.org'] }, 'wrongAddress'],
      ['one right and one wrong value', { aRecords: [IPV4, ELSEWHERE], aaaaRecords: [IPV6] }, 'wrongAddress'],
      ['a wrong value in a Cloudflare zone (the recorded "cloudflare")', { aRecords: [ELSEWHERE], aaaaRecords: [IPV6], dnsProvider: 'cloudflare' }, 'proxied'],
      ['a wrong value in a Cloudflare zone, the provider in capitals', { aRecords: [ELSEWHERE], aaaaRecords: [IPV6], dnsProvider: 'Cloudflare' }, 'proxied'],
      ['a wrong value in another zone', { aRecords: [ELSEWHERE], aaaaRecords: [IPV6], dnsProvider: 'another-provider' }, 'wrongAddress'],
      ['a wrong value in a zone whose provider Fly.io does not name', { aRecords: [ELSEWHERE], aaaaRecords: [IPV6], dnsProvider: null }, 'wrongAddress'],
      ['a wrong value in a Cloudflare zone, without a provider value to compare with', { aRecords: [ELSEWHERE], aaaaRecords: [IPV6], dnsProvider: 'cloudflare' }, 'wrongAddress', null],
      ['the right A record and no AAAA', { aRecords: [IPV4] }, 'missingAaaa'],
      ['a wrong A record and no AAAA (rule 7 before rule 8)', { aRecords: [ELSEWHERE] }, 'wrongAddress'],
      ['a wrong A record and no AAAA in a Cloudflare zone', { aRecords: [ELSEWHERE], dnsProvider: 'cloudflare' }, 'proxied'],
      ['both right', right, 'issuing'],
      ['both right, the IPv6 address in capitals', { aRecords: [IPV4], aaaaRecords: ['2001:DB8::10'] }, 'issuing'],
      ['both right in a Cloudflare zone', { ...right, dnsProvider: 'cloudflare' }, 'issuing'],
    ];
    expect(DOMAIN_CLOUDFLARE_PROVIDER).toBe('cloudflare');
    for (const [what, check, state, cloudflare] of cases) {
      const { names } = await after({ [DOMAIN]: { check } }, { cloudflare });
      expect({ what, state: names[0].state }).toEqual({ what, state });
    }
    // www: its CNAME, compared without case and without a trailing dot.
    const www = await after({ [DOMAIN]: { check: right }, [WWW]: { check: { isApex: false, cnameRecords: [`${TARGET.toUpperCase()}.`] } } }, { www: true });
    expect([www.byName[DOMAIN].state, www.byName[WWW].state]).toEqual(['issuing', 'issuing']);
    const wrongWww = await after({ [WWW]: { check: { isApex: false, cnameRecords: ['other.target.example.com'] } } }, { www: true });
    expect(wrongWww.byName[WWW].state).toBe('wrongAddress');
  });

  it('issuing becomes stalled once the domain was added more than 24 hours ago', async () => {
    const right = { [DOMAIN]: { check: { aRecords: [IPV4], aaaaRecords: [IPV6] } } };
    expect((await after(right, { later: DOMAIN_STALLED_HOURS * HOUR })).names[0].state).toBe('issuing');
    expect((await after(right, { later: DOMAIN_STALLED_HOURS * HOUR + 1 })).names[0].state).toBe('stalled');
  });

  it('the records shown come from dns_requirements of the domain\'s read, never from code; without a CNAME target www gets A and AAAA; without a read none', async () => {
    const h = make();
    h.fly.set(DOMAIN, { detail: { dns_requirements: { a: ['192.0.2.77'], aaaa: ['2001:db8::77'], cname: 'other-target.example.com.' } } });
    expect((await connect(h, true)).domain.names.map((n) => n.records)).toEqual([
      [
        { type: 'A', name: '@', value: '192.0.2.77' },
        { type: 'AAAA', name: '@', value: '2001:db8::77' },
      ],
      [{ type: 'CNAME', name: 'www', value: 'other-target.example.com' }],
    ]);
    const g = make();
    g.fly.set(DOMAIN, { detail: { dns_requirements: { a: [IPV4], aaaa: [IPV6], cname: '' } } });
    expect((await connect(g, true)).domain.names[1].records).toEqual([
      { type: 'A', name: 'www', value: IPV4 },
      { type: 'AAAA', name: 'www', value: IPV6 },
    ]);
    const k = make();
    k.fly.failure = (op) => (op === 'read' ? 'unavailable' : null);
    const none = await connect(k, true);
    expect(none.domain.names.map((n) => [n.records, n.state, n.checkedAt])).toEqual([
      [[], 'waitingDns', null],
      [[], 'waitingDns', null],
    ]);
    expect(none.domain.fly).toBe('unavailable');
  });
});

describe('asking Fly.io as little as possible (design C.5, C.6), with a fake clock', () => {
  it('GET reuses a read for 30 seconds, and never reads a ready name again', async () => {
    const h = make();
    await connect(h, true);
    await h.c.view('');
    h.clock.now += DOMAIN_READ_CACHE_SECONDS * SECOND - 1;
    await h.c.view('');
    expect([h.fly.count('read', DOMAIN), h.fly.count('read', WWW)]).toEqual([1, 1]);
    h.clock.now += 1;
    await h.c.view('');
    expect([h.fly.count('read', DOMAIN), h.fly.count('read', WWW)]).toEqual([2, 2]);
    h.fly.set(DOMAIN, { detail: { certificates: [{ status: 'active' }] } });
    h.clock.now += 30 * SECOND;
    expect((await h.c.view('')).names.map((n) => n.state)).toEqual(['ready', 'waitingDns']);
    for (let i = 0; i < 5; i++) {
      h.clock.now += 30 * SECOND;
      await h.c.view('');
    }
    expect([h.fly.count('read', DOMAIN), h.fly.count('read', WWW)]).toEqual([3, 8]);
    expect(h.fly.count('check')).toBe(0);
  });

  it('GET checks a name by itself only 15 minutes after its last check (or after it was connected), and those checks count in the budget of four', async () => {
    const h = make();
    await connect(h);
    h.clock.now = START + DOMAIN_AUTO_CHECK_MINUTES * MINUTE - 1;
    await h.c.view('');
    expect(h.fly.count('check')).toBe(0);
    h.clock.now = START + 15 * MINUTE;
    await h.c.view('');
    expect(h.fly.count('check')).toBe(1);
    h.clock.now += 30 * SECOND;
    await h.c.view('');
    expect(h.fly.count('check')).toBe(1);
    h.clock.now = START + 30 * MINUTE;
    await h.c.view('');
    h.clock.now = START + 45 * MINUTE;
    await h.c.view('');
    expect(h.fly.count('check')).toBe(3);
    // "Check" may ask once more - a minute after the last check.
    h.clock.now = START + 45 * MINUTE + 30 * SECOND;
    expect([(await h.c.check('')).domain.names[0].nextCheckAt, h.fly.count('check')]).toEqual([iso(START + 46 * MINUTE), 3]);
    h.clock.now = START + 46 * MINUTE;
    expect([(await h.c.check('')).domain.names[0].nextCheckAt, h.fly.count('check')]).toEqual([iso(START + 75 * MINUTE), DOMAIN_CHECKS_PER_HOUR]);
    // Spent: neither GET nor "check" asks again before the oldest of the four is an hour old.
    h.clock.now = START + 61 * MINUTE;
    await h.c.view('');
    await h.c.check('');
    expect(h.fly.count('check')).toBe(4);
    h.clock.now = START + 75 * MINUTE;
    await h.c.view('');
    expect(h.fly.count('check')).toBe(5);
  });

  it('"check" asks Fly.io at most once a minute and four times an hour per name, failed checks counted; the view says when it can ask again', async () => {
    const h = make();
    await connect(h);
    const nextAt = async () => (await h.c.check('')).domain.names[0].nextCheckAt;
    expect(await nextAt()).toBe(iso(START + DOMAIN_CHECK_MIN_SECONDS * SECOND));
    expect(h.fly.count('check')).toBe(1);
    h.clock.now = START + MINUTE - 1;
    expect(await nextAt()).toBe(iso(START + MINUTE));
    expect(h.fly.count('check')).toBe(1);
    // A check that fails counts as well.
    h.fly.failure = (op) => (op === 'check' ? 'timeout' : null);
    h.clock.now = START + MINUTE;
    await nextAt();
    h.fly.failure = null;
    for (const minute of [2, 3]) {
      h.clock.now = START + minute * MINUTE;
      await nextAt();
    }
    expect(h.fly.count('check')).toBe(4);
    h.clock.now = START + 4 * MINUTE;
    expect(await nextAt()).toBe(iso(START + HOUR));
    expect(h.fly.count('check')).toBe(4);
    h.clock.now = START + HOUR;
    expect(await nextAt()).toBe(iso(START + HOUR + MINUTE));
    expect(h.fly.count('check')).toBe(5);
    expect(h.logs.filter((line) => line.startsWith('domain: check'))).toEqual(['domain: checked', 'domain: check failed (timeout)', 'domain: checked', 'domain: checked', 'domain: checked']);
  });

  it('one Fly.io call in flight per name: two GETs that arrive together make one read; "check" waits for it and then asks on its own', async () => {
    const h = make();
    await connect(h, true);
    h.clock.now += 30 * SECOND;
    const open = h.fly.hold();
    const first = h.c.view('');
    const second = h.c.view('');
    await vi.waitFor(() => expect(h.fly.waiting).toBe(2), { timeout: 10_000, interval: 5 });
    const checking = h.c.check('');
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(h.fly.calls.slice(4)).toEqual([`read ${DOMAIN}`, `read ${WWW}`]);
    open();
    const views = await Promise.all([first, second]);
    await checking;
    expect(views.map((v) => v.names.map((n) => n.state))).toEqual([
      ['waitingDns', 'waitingDns'],
      ['waitingDns', 'waitingDns'],
    ]);
    expect([h.fly.count('read', DOMAIN), h.fly.count('read', WWW), h.fly.count('check', DOMAIN), h.fly.count('check', WWW)]).toEqual([3, 3, 1, 1]);
    expect(h.fly.maxActive).toBe(1);
  });

  it('after a 401 or a 403 no Fly.io call at all - GET, "check", connect, remove - the view keeps "refused", and "Fly refused the key" is written once', async () => {
    const h = make();
    await connect(h, true);
    h.fly.failure = () => 'unauthorized';
    h.clock.now += 30 * SECOND;
    expect((await h.c.view('')).key).toBe('refused');
    const calls = h.fly.calls.length;
    h.fly.failure = null;
    for (let i = 0; i < 3; i++) {
      h.clock.now += HOUR;
      expect((await h.c.view('')).key).toBe('refused');
      expect((await h.c.check('')).domain.key).toBe('refused');
    }
    expect(errorOf(() => h.c.checkConnect(OTHER, false))).toEqual([409, DOMAIN_KEY_REFUSED_KEY]);
    const removed = await h.c.remove(NOTICE);
    expect(removed.domain).toMatchObject({ key: 'refused', onFly: true, domain: null, names: [] });
    expect(h.fly.calls.length).toBe(calls);
    expect(h.logs.filter((line) => line === 'domain: Fly refused the key')).toEqual(['domain: Fly refused the key']);
  });

  it('an answer of an unknown shape: fly "changed", "Fly answered in an unknown way" once per change; Fly.io answering again sets it back', async () => {
    const h = make();
    await connect(h);
    h.fly.odd.read = { found: true, certificate: { certificates: 'not a list' } };
    for (let i = 0; i < 3; i++) {
      h.clock.now += 30 * SECOND;
      expect((await h.c.view('')).fly).toBe('changed');
    }
    h.fly.odd = {};
    h.clock.now += 30 * SECOND;
    expect((await h.c.view('')).fly).toBe('ok');
    // A GraphQL call (here the check) that answers in an unknown way: the read that follows it works, and still the
    // view keeps "changed" - also at the next GETs - until a GraphQL call answers again (design C.4, C.13).
    h.fly.odd.check = { isApex: 'yes' };
    const reads = h.fly.count('read');
    expect((await h.c.check('')).domain.fly).toBe('changed');
    expect(h.fly.count('read')).toBe(reads + 1);
    expect(h.logs).toContain('domain: check failed (bad-answer)');
    for (let i = 0; i < 2; i++) {
      h.clock.now += 30 * SECOND;
      expect((await h.c.view('')).fly).toBe('changed');
    }
    expect(h.fly.count('read')).toBe(reads + 3);
    h.fly.odd = {};
    h.clock.now += MINUTE;
    expect((await h.c.check('')).domain.fly).toBe('ok');
    expect(h.logs.filter((line) => line === 'domain: Fly answered in an unknown way')).toHaveLength(2);
  });

  it('Fly.io not answering: fly "unavailable" in the view, never a failed GET; no second call right after one that was not answered; the next answer sets it back', async () => {
    const h = make();
    await connect(h);
    for (const kind of ['unavailable', 'timeout', 'network'] as const) {
      h.fly.failure = () => kind;
      h.clock.now += 30 * SECOND;
      expect([kind, (await h.c.view('')).fly]).toEqual([kind, 'unavailable']);
    }
    // GET's automatic check is due, but its read was not answered: no check. "Check" without an answer: no read.
    h.fly.failure = () => 'timeout';
    h.clock.now = START + DOMAIN_AUTO_CHECK_MINUTES * MINUTE;
    const calls = h.fly.calls.length;
    expect((await h.c.view('')).fly).toBe('unavailable');
    expect(h.fly.calls.slice(calls)).toEqual([`read ${DOMAIN}`]);
    expect((await h.c.check('')).domain.fly).toBe('unavailable');
    expect(h.fly.calls.slice(calls)).toEqual([`read ${DOMAIN}`, `check ${DOMAIN}`]);
    h.fly.failure = null;
    h.clock.now += 30 * SECOND;
    expect((await h.c.view('')).fly).toBe('ok');
    expect(h.fly.calls.slice(calls)).toEqual([`read ${DOMAIN}`, `check ${DOMAIN}`, `read ${DOMAIN}`]);
  });

  it('while a connect or a remove runs, GET and "check" start no Fly.io call', async () => {
    const h = make();
    const open = h.fly.hold();
    const connecting = connect(h, true);
    await vi.waitFor(() => expect(h.fly.waiting).toBe(1), { timeout: 10_000, interval: 5 });
    expect((await h.c.view('')).domain).toBeNull();
    expect(errorOf(() => h.c.checkConnect(OTHER, false))).toEqual([429, DOMAIN_BUSY_KEY]);
    expect(errorOf(() => h.c.checkRemove())).toEqual([409, DOMAIN_NONE_KEY]);
    await expect(rejectionOf(h.c.check(''))).resolves.toEqual([409, DOMAIN_NONE_KEY]);
    expect(h.fly.calls).toEqual([`add ${DOMAIN}`]);
    open();
    await connecting;
    h.clock.now += HOUR;
    const close = h.fly.hold();
    const removing = h.c.remove(NOTICE);
    await vi.waitFor(() => expect(h.fly.waiting).toBe(1), { timeout: 10_000, interval: 5 });
    const calls = h.fly.calls.length;
    expect((await h.c.view('')).domain).toBe(DOMAIN);
    expect((await h.c.check('')).domain.domain).toBe(DOMAIN);
    expect(errorOf(() => h.c.checkRemove())).toEqual([429, DOMAIN_BUSY_KEY]);
    expect(errorOf(() => h.c.checkConnect(OTHER, false))).toEqual([409, DOMAIN_ALREADY_KEY]);
    expect(h.fly.calls.length).toBe(calls);
    close();
    expect((await removing).domain.domain).toBeNull();
  });
});

describe('the store: <dataDir>/site/domain.json (design C.7)', () => {
  it('is written atomically - a new temporary file with mode 0600, then renamed - and holds the domain, www and when it was added', async () => {
    const h = make();
    const open = vi.spyOn(fs, 'openSync');
    const rename = vi.spyOn(fs, 'renameSync');
    await connect(h, true);
    expect(open).toHaveBeenCalledWith(`${h.file}.tmp`, 'w', 0o600);
    expect(rename).toHaveBeenCalledWith(`${h.file}.tmp`, h.file);
    expect(JSON.parse(fs.readFileSync(h.file, 'utf8'))).toEqual({ version: 1, domain: DOMAIN, www: true, addedAt: iso(START) });
    expect(fs.readdirSync(path.dirname(h.file))).toEqual([DOMAIN_FILE]);
    // On a POSIX file system the mode itself (Windows keeps permissions in ACLs).
    if (process.platform !== 'win32') expect(fs.statSync(h.file).mode & 0o777).toBe(0o600);
  });

  it('a restart keeps the domain: read once at start, live at once, nothing asked of Fly.io before the first GET', async () => {
    const h = make();
    await connect(h, true);
    h.fly.set(DOMAIN, { detail: { certificates: [{ status: 'active' }] } });
    const fly = new FakeFly();
    fly.set(DOMAIN, { detail: { certificates: [{ status: 'active' }] } });
    fly.set(WWW, {});
    const read = vi.spyOn(fs, 'readFileSync');
    const again = make({ dataDir: h.dataDir, fly, clock: { now: START + HOUR } });
    expect(read.mock.calls.filter(([file]) => file === h.file)).toHaveLength(1);
    expect(again.c.liveNames()).toEqual([DOMAIN, WWW]);
    expect(fly.calls).toEqual([]);
    const view = await again.c.view('');
    expect(view).toMatchObject({ domain: DOMAIN, www: true, addedAt: iso(START) });
    expect(view.names.map((n) => n.state)).toEqual(['ready', 'waitingDns']);
    expect(read.mock.calls.filter(([file]) => file === h.file)).toHaveLength(1);
  });

  it('a damaged file is ignored with one log line: no domain, no live name - and connecting again replaces it', async () => {
    const good = { version: 1, domain: DOMAIN, www: false, addedAt: iso(START) };
    const damaged: Array<[string, string]> = [
      ['not JSON', '{"version":1,'],
      ['a list', '[]'],
      ['another version', JSON.stringify({ ...good, version: 2 })],
      ['a name in capitals', JSON.stringify({ ...good, domain: 'Example.NET' })],
      ['a name that cannot be connected', JSON.stringify({ ...good, domain: 'diary.example' })],
      ['a name with a path', JSON.stringify({ ...good, domain: `${DOMAIN}/x` })],
      ['www not a yes or no', JSON.stringify({ ...good, www: 'yes' })],
      ['no time', JSON.stringify({ ...good, addedAt: 'yesterday' })],
      ['too big', JSON.stringify({ ...good, padding: 'x'.repeat(MAX_DOMAIN_FILE_BYTES) })],
    ];
    for (const [what, text] of damaged) {
      const dataDir = tempDataDir();
      fs.mkdirSync(path.join(dataDir, 'site'), { recursive: true });
      fs.writeFileSync(path.join(dataDir, 'site', DOMAIN_FILE), text);
      const h = make({ dataDir });
      expect({ what, logs: h.logs, live: h.c.liveNames(), domain: (await h.c.view('')).domain }).toEqual({ what, logs: ['domain: file ignored (damaged)'], live: [], domain: null });
    }
    const dataDir = tempDataDir();
    fs.mkdirSync(path.join(dataDir, 'site'), { recursive: true });
    fs.writeFileSync(path.join(dataDir, 'site', DOMAIN_FILE), 'garbage');
    const h = make({ dataDir });
    await connect(h);
    expect(JSON.parse(fs.readFileSync(h.file, 'utf8'))).toEqual(good);
    // A file that is well formed is used as it is.
    expect(make({ dataDir }).c.liveNames()).toEqual([DOMAIN]);
  });

  it('a file whose domain, or its www name, is a name of the server (DIARY_EXTRA_HOSTS set to it since) is not put in force: one log line, no live name, and the file stays', async () => {
    const write = (record: { domain: string; www: boolean }): { dataDir: string; text: string } => {
      const dataDir = tempDataDir();
      fs.mkdirSync(path.join(dataDir, 'site'), { recursive: true });
      const text = JSON.stringify({ version: 1, ...record, addedAt: iso(START) });
      fs.writeFileSync(path.join(dataDir, 'site', DOMAIN_FILE), text);
      return { dataDir, text };
    };
    const cases: Array<[string, { domain: string; www: boolean }, string[]]> = [
      ['the domain is an extra host', { domain: DOMAIN, www: false }, [DOMAIN]],
      ['its www name is an extra host', { domain: DOMAIN, www: true }, [EXTRA, WWW]],
      // Compared as the server compares its own names: case, a port and a trailing dot do not count.
      ['its www name, written otherwise', { domain: DOMAIN, www: true }, [' WWW.Example.NET.:443 ']],
    ];
    for (const [what, record, extraHosts] of cases) {
      const { dataDir, text } = write(record);
      const h = make({ dataDir, extraHosts });
      expect({ what, logs: h.logs, live: h.c.liveNames(), domain: (await h.c.view('')).domain }).toEqual({
        what,
        logs: ['domain: file ignored (a name of this server)'],
        live: [],
        domain: null,
      });
      expect({ what, file: fs.readFileSync(h.file, 'utf8'), calls: h.fly.calls }).toEqual({ what, file: text, calls: [] });
    }
    // Without www the www name is no name of the domain: the domain itself is put in force.
    const { dataDir } = write({ domain: DOMAIN, www: false });
    const h = make({ dataDir, extraHosts: [WWW] });
    expect([h.logs, h.c.liveNames()]).toEqual([[], [DOMAIN]]);
  });
});

describe('connect: the order of its steps (design C.6)', () => {
  it('the checks before the password, in their order: the name, the key, Fly.io, a domain already connected, busy', async () => {
    const h = make();
    expect(errorOf(() => h.c.checkConnect('', true))).toEqual([400, DOMAIN_NAME_KEYS.empty]);
    expect(errorOf(() => h.c.checkConnect(HOST, true))).toEqual([400, DOMAIN_NAME_KEYS.ours]);
    expect(errorOf(() => h.c.checkConnect(`www.${EXTRA}`, true))).toEqual([400, DOMAIN_NAME_KEYS.ours]);
    expect(h.c.checkConnect(' https://www.Example.NET/path ', true)).toEqual({ domain: DOMAIN, www: true });
    expect(errorOf(() => make({ token: null }).c.checkConnect(DOMAIN, true))).toEqual([409, DOMAIN_NO_KEY_KEY]);
    expect(errorOf(() => make({ token: null, tokenInvalid: true }).c.checkConnect(DOMAIN, true))).toEqual([409, DOMAIN_NO_KEY_KEY]);
    // The name before the key.
    expect(errorOf(() => make({ token: null }).c.checkConnect('diary', true))).toEqual([400, DOMAIN_NAME_KEYS.oneWord]);
    // The key before Fly.io.
    expect(errorOf(() => make({ token: null, app: null }).c.checkConnect(DOMAIN, true))).toEqual([409, DOMAIN_NO_KEY_KEY]);
    expect(errorOf(() => make({ app: null }).c.checkConnect(DOMAIN, true))).toEqual([409, DOMAIN_NOT_ON_FLY_KEY]);
    await connect(h);
    expect(errorOf(() => h.c.checkConnect(OTHER, true))).toEqual([409, DOMAIN_ALREADY_KEY]);
    expect(errorOf(() => h.c.checkConnect('', true))).toEqual([400, DOMAIN_NAME_KEYS.empty]);
  });

  it('the www name is checked against the server\'s own names too: with www, a domain whose www name is a DIARY_EXTRA_HOSTS name is "ours" (before the key); without www it may be connected', async () => {
    const h = make({ extraHosts: [EXTRA, WWW] });
    expect(errorOf(() => h.c.checkConnect(DOMAIN, true))).toEqual([400, DOMAIN_NAME_KEYS.ours]);
    // Typed as the extra host itself: cleaned to the domain, whose www name it is.
    expect(errorOf(() => h.c.checkConnect(` https://${WWW.toUpperCase()}/ `, true))).toEqual([400, DOMAIN_NAME_KEYS.ours]);
    // Compared as the server compares its own names: case, a port and a trailing dot do not count.
    expect(errorOf(() => make({ extraHosts: [' WWW.Example.NET.:443 '] }).c.checkConnect(DOMAIN, true))).toEqual([400, DOMAIN_NAME_KEYS.ours]);
    // A name check: before the key.
    expect(errorOf(() => make({ extraHosts: [WWW], token: null }).c.checkConnect(DOMAIN, true))).toEqual([400, DOMAIN_NAME_KEYS.ours]);
    expect([h.fly.calls, fs.existsSync(h.file), h.c.liveNames()]).toEqual([[], false, []]);
    // Without www only the domain itself is connected, and it is no name of the server.
    expect(h.c.checkConnect(DOMAIN, false)).toEqual({ domain: DOMAIN, www: false });
    await connect(h, false);
    expect(h.c.liveNames()).toEqual([DOMAIN]);
  });

  it('a failed add saves nothing, and its kind decides the answer', async () => {
    const cases: Array<[FlyErrorKind | 'no kind', number, string, Partial<ServerDomain>]> = [
      ['unauthorized', 409, DOMAIN_KEY_REFUSED_KEY, { key: 'refused', fly: 'ok' }],
      ['unavailable', 503, DOMAIN_FLY_UNAVAILABLE_KEY, { key: 'ready', fly: 'unavailable' }],
      ['timeout', 503, DOMAIN_FLY_UNAVAILABLE_KEY, { key: 'ready', fly: 'unavailable' }],
      ['network', 503, DOMAIN_FLY_UNAVAILABLE_KEY, { key: 'ready', fly: 'unavailable' }],
      ['refused', 409, DOMAIN_FLY_REFUSED_KEY, { key: 'ready', fly: 'ok' }],
      ['not-found', 409, DOMAIN_FLY_REFUSED_KEY, { key: 'ready', fly: 'ok' }],
      ['bad-answer', 502, DOMAIN_FLY_CHANGED_KEY, { key: 'ready', fly: 'changed' }],
      // An error without a kind is an answer the server could not read.
      ['no kind', 502, DOMAIN_FLY_CHANGED_KEY, { key: 'ready', fly: 'changed' }],
    ];
    for (const [kind, status, key, after] of cases) {
      const h = make();
      if (kind === 'no kind') h.fly.add = async () => Promise.reject(new Error('fictional'));
      else h.fly.failure = (op) => (op === 'add' ? kind : null);
      expect([kind, ...(await rejectionOf(connect(h, true)))]).toEqual([kind, status, key]);
      expect({ kind, file: fs.existsSync(h.file), live: h.c.liveNames(), sent: h.sent.length }).toEqual({ kind, file: false, live: [], sent: 0 });
      if (kind !== 'no kind') expect(h.fly.calls).toEqual([`add ${DOMAIN}`]);
      expect({ kind, ...(await h.c.view('')) }).toMatchObject({ kind, domain: null, names: [], ...after });
      expect(h.logs).toContain(`domain: certificate not added (${kind === 'no kind' ? 'bad-answer' : kind})`);
    }
  });

  it('a file that cannot be written: the certificate of the domain is deleted again (one try), 500 failed, nothing is live', async () => {
    const h = make();
    vi.spyOn(fs, 'renameSync').mockImplementation(() => {
      throw Object.assign(new Error('fictional'), { code: 'ENOSPC' });
    });
    expect(await rejectionOf(connect(h, true))).toEqual([500, DOMAIN_FAILED_KEY]);
    expect(h.fly.calls).toEqual([`add ${DOMAIN}`, `remove ${DOMAIN}`]);
    expect(h.fly.certs.has(DOMAIN)).toBe(false);
    expect({ file: fs.existsSync(h.file), tmp: fs.existsSync(`${h.file}.tmp`), live: h.c.liveNames(), sent: h.sent }).toEqual({ file: false, tmp: false, live: [], sent: [] });
    expect(h.logs).toEqual(['domain: certificate added', 'domain: could not be saved (ENOSPC)']);
    // A deletion that fails as well is logged, and the answer is the same.
    const g = make();
    vi.spyOn(fs, 'renameSync').mockImplementation(() => {
      throw Object.assign(new Error('fictional'), { code: 'EIO' });
    });
    g.fly.failure = (op) => (op === 'remove' ? 'unavailable' : null);
    expect(await rejectionOf(connect(g))).toEqual([500, DOMAIN_FAILED_KEY]);
    expect(g.logs).toEqual(['domain: certificate added', 'domain: could not be saved (EIO)', 'domain: removal at Fly failed (unavailable)']);
  });

  it('a www certificate Fly.io did not add keeps the domain: www is "notAtFly" until "check" adds it again', async () => {
    const h = make();
    h.fly.failure = (op, name) => (op === 'add' && name === WWW ? 'refused' : null);
    const result = await connect(h, true);
    expect(result.domain).toMatchObject({ domain: DOMAIN, www: true });
    expect(result.domain.names.map((n) => [n.name, n.state])).toEqual([
      [DOMAIN, 'waitingDns'],
      [WWW, 'notAtFly'],
    ]);
    expect(result.email).toBe('sent');
    expect(h.c.liveNames()).toEqual([DOMAIN, WWW]);
    expect(JSON.parse(fs.readFileSync(h.file, 'utf8'))).toMatchObject({ domain: DOMAIN, www: true });
    expect(h.logs).toEqual(['domain: certificate added', 'domain: certificate not added (refused)', 'domain: connected (www: yes)']);
    h.fly.failure = null;
    const checked = await h.c.check('');
    expect(checked.domain.names.map((n) => n.state)).toEqual(['waitingDns', 'waitingDns']);
    expect(h.fly.calls.filter((call) => call.endsWith(WWW))).toEqual([`add ${WWW}`, `read ${WWW}`, `add ${WWW}`, `read ${WWW}`]);
  });
});

describe('remove: the local part always happens (design C.6)', () => {
  it('both certificates deleted ("not found" counts as deleted): the view says onFly, key ready and fly ok - the card shows "removed"', async () => {
    const h = make();
    await connect(h, true);
    h.fly.certs.delete(WWW);
    const result = await h.c.remove(NOTICE);
    expect(result.domain).toEqual({ key: 'ready', onFly: true, fly: 'ok', domain: null, www: false, addedAt: null, names: [], email: 'ready' });
    expect(h.fly.calls.slice(-2)).toEqual([`remove ${DOMAIN}`, `remove ${WWW}`]);
    expect({ file: fs.existsSync(h.file), live: h.c.liveNames() }).toEqual({ file: false, live: [] });
    expect(h.logs.slice(-1)).toEqual(['domain: removed']);
    expect(errorOf(() => h.c.checkRemove())).toEqual([409, DOMAIN_NONE_KEY]);
    await expect(rejectionOf(h.c.check(''))).resolves.toEqual([409, DOMAIN_NONE_KEY]);
  });

  it('when Fly.io fails, the domain still goes - and the view tells the card that a certificate may still be at Fly.io (removedFlyKept)', async () => {
    const cases: Array<[FlyErrorKind, Partial<ServerDomain>, string[]]> = [
      ['unavailable', { key: 'ready', fly: 'unavailable' }, ['domain: removal at Fly failed (unavailable)', 'domain: removal at Fly failed (unavailable)', 'domain: removed']],
      ['timeout', { key: 'ready', fly: 'unavailable' }, ['domain: removal at Fly failed (timeout)', 'domain: removal at Fly failed (timeout)', 'domain: removed']],
      ['refused', { key: 'ready', fly: 'changed' }, ['domain: removal at Fly failed (refused)', 'domain: removal at Fly failed (refused)', 'domain: Fly answered in an unknown way', 'domain: removed']],
      ['bad-answer', { key: 'ready', fly: 'changed' }, ['domain: Fly answered in an unknown way', 'domain: removal at Fly failed (bad-answer)', 'domain: removal at Fly failed (bad-answer)', 'domain: removed']],
      // 401 on the first: no call for www any more.
      ['unauthorized', { key: 'refused', fly: 'ok' }, ['domain: Fly refused the key', 'domain: removal at Fly failed (unauthorized)', 'domain: removed']],
    ];
    for (const [kind, view, lines] of cases) {
      const h = make();
      await connect(h, true);
      const before = h.logs.length;
      h.fly.failure = (op) => (op === 'remove' ? kind : null);
      const result = await h.c.remove(NOTICE);
      expect({ kind, ...result.domain }).toMatchObject({ kind, domain: null, names: [], ...view });
      expect({ kind, file: fs.existsSync(h.file), live: h.c.liveNames(), email: result.email }).toEqual({ kind, file: false, live: [], email: 'sent' });
      expect({ kind, lines: h.logs.slice(before) }).toEqual({ kind, lines });
      expect(h.fly.count('remove')).toBe(kind === 'unauthorized' ? 1 : 2);
    }
    // A failure on www alone, after the domain's deletion worked: still not "ok".
    const w = make();
    await connect(w, true);
    w.fly.failure = (op, name) => (op === 'remove' && name === WWW ? 'network' : null);
    expect((await w.c.remove(NOTICE)).domain).toMatchObject({ key: 'ready', fly: 'unavailable', domain: null });
  });

  it('without a Fly.io client, without a usable key or off Fly.io nothing is asked - the domain goes, and the view says the certificates were not deleted', async () => {
    for (const [what, o, view] of [
      ['no client', { client: null }, { onFly: true, key: 'ready', fly: 'unavailable' }],
      ['no key', { token: null }, { onFly: true, key: 'missing', fly: 'ok' }],
      ['not on Fly.io', { app: null }, { onFly: false, key: 'ready', fly: 'ok' }],
    ] as Array<[string, MakeOptions, Partial<ServerDomain>]>) {
      const dataDir = tempDataDir();
      fs.mkdirSync(path.join(dataDir, 'site'), { recursive: true });
      fs.writeFileSync(path.join(dataDir, 'site', DOMAIN_FILE), JSON.stringify({ version: 1, domain: DOMAIN, www: true, addedAt: iso(START) }));
      const h = make({ dataDir, ...o });
      expect(h.c.liveNames()).toEqual([DOMAIN, WWW]);
      const result = await h.c.remove(NOTICE);
      expect({ what, ...result.domain }).toMatchObject({ what, domain: null, names: [], ...view });
      expect({ what, file: fs.existsSync(h.file), live: h.c.liveNames(), calls: h.fly.calls }).toEqual({ what, file: false, live: [], calls: [] });
    }
  });

  it('a file that cannot be deleted: the domain still leaves memory (it is not live any more), with one log line', async () => {
    const h = make();
    await connect(h);
    const rm = fs.rmSync;
    vi.spyOn(fs, 'rmSync').mockImplementation((target, options) => {
      if (target === h.file) throw Object.assign(new Error('fictional'), { code: 'EIO' });
      rm(target, options);
    });
    const result = await h.c.remove(NOTICE);
    expect(result.domain).toMatchObject({ domain: null, key: 'ready', fly: 'ok' });
    expect(h.c.liveNames()).toEqual([]);
    expect(h.logs.slice(-2)).toEqual(['domain: could not be saved (EIO)', 'domain: removed']);
  });
});

describe('the notices (design C.11)', () => {
  it('one e-mail to the account address for connect and one for remove, none for check: the domain on a line of its own, in the owner\'s language', async () => {
    const h = make();
    expect((await connect(h, true)).email).toBe('sent');
    expect((await h.c.check('')).email).toBeNull();
    expect((await h.c.remove({ ...NOTICE, locale: 'he' })).email).toBe('sent');
    expect(h.sent.map((m) => [m.to, m.subject])).toEqual([
      [NOTICE.to, t('en', 'server.email.domain.connected.subject')],
      [NOTICE.to, t('he', 'server.email.domain.removed.subject')],
    ]);
    const [connected, removed] = h.sent;
    for (const [m, locale, kind] of [
      [connected, 'en', 'connected'],
      [removed, 'he', 'removed'],
    ] as const) {
      const paragraphs = m.text.split('\n\n');
      expect(paragraphs).toContain(DOMAIN);
      expect(paragraphs).toContain(t(locale, `server.email.domain.${kind}.body`, { when: formatTimestamp(locale, iso(START)) }));
      expect(paragraphs).toContain(t(locale, 'server.email.domain.notYou'));
      expect(paragraphs).toContain(t(locale, 'server.email.greeting', { firstName: NOTICE.firstName }));
      expect(m.text).not.toContain(WWW);
      expect(m.html).toContain(`<p dir="ltr" style="margin:0 0 14px;direction:ltr;text-align:left;word-break:break-all;">${DOMAIN}</p>`);
    }
  });

  it('each outcome: notConfigured, noAddress, failed (logged by its tag only) - the change stands in every case', async () => {
    const off = make({ mailReady: false });
    expect((await connect(off)).email).toBe('notConfigured');
    expect((await off.c.view('')).email).toBe('notConfigured');
    expect((await off.c.remove(NOTICE)).email).toBe('notConfigured');
    const none = make();
    const result = await none.c.connect(none.c.checkConnect(DOMAIN, false), { ...NOTICE, to: '' });
    expect([result.email, result.domain.email, result.domain.domain]).toEqual(['noAddress', 'noAddress', DOMAIN]);
    const failing = make();
    failing.mailState.fail = new SmtpError('server.mail.error.recipient', { host: 'smtp.mail.test', port: 465, code: 550 }, 550);
    expect((await connect(failing)).email).toBe('failed');
    failing.mailState.fail = new Error('fictional failure');
    expect((await failing.c.remove(NOTICE)).email).toBe('failed');
    expect(failing.logs.filter((line) => line.includes('e-mail'))).toEqual([
      'domain: the e-mail about it was not sent (server.mail.error.recipient (SMTP 550))',
      'domain: the e-mail about it was not sent (unexpected error)',
    ]);
    expect([off.sent, none.sent, failing.sent]).toEqual([[], [], []]);
  });
});

describe('reached: a request with a live name (design C.7)', () => {
  it('is kept at most once a minute per name, in memory only, and never changes a state', async () => {
    const h = make();
    await connect(h, true);
    h.c.reached('www.example.org');
    h.c.reached(HOST);
    h.clock.now += 5 * SECOND;
    h.c.reached(DOMAIN);
    h.clock.now += 59 * SECOND;
    h.c.reached(DOMAIN);
    let names = (await h.c.view('')).names;
    expect(names.map((n) => [n.reachedAt, n.state])).toEqual([
      [iso(START + 5 * SECOND), 'waitingDns'],
      [null, 'waitingDns'],
    ]);
    h.clock.now += SECOND;
    h.c.reached(DOMAIN);
    h.c.reached(WWW);
    names = (await h.c.view('')).names;
    expect(names.map((n) => n.reachedAt)).toEqual([iso(START + 65 * SECOND), iso(START + 65 * SECOND)]);
    expect(make({ dataDir: h.dataDir }).c.liveNames()).toEqual([DOMAIN, WWW]);
    expect((await make({ dataDir: h.dataDir, client: null }).c.view('')).names.map((n) => n.reachedAt)).toEqual([null, null]);
  });
});

// Through a real hosted server ----------------------------------------------------------------------------

interface Sent {
  envelope: { from: string; to: string };
  data: string;
}

interface Client {
  get(url: string): supertest.Test;
  post(url: string, body?: object): supertest.Test;
}

let ipSerial = 0;
/** Another client address for every request: no per-address limiter decides anything here. */
const nextIp = (): string => {
  ipSerial += 1;
  return `10.${(ipSerial >> 16) & 255}.${(ipSerial >> 8) & 255}.${ipSerial & 255}`;
};

function write(file: string, text: string): void {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
}

/** A UI folder: the web client's index.html and one page of the website. */
function uiDir(): string {
  const dir = tempDataDir();
  write(path.join(dir, 'index.html'), '<!doctype html><title>Your Personal Diary</title><div id="root"></div>');
  write(path.join(dir, 'about', 'index.html'), ABOUT_PAGE);
  return dir;
}

/**
 * A hosted server with the Domain card. Its Fly.io client: the fake (`fly`) - or with `client: null` the real one that
 * the composition builds for a usable key on Fly.io, behind the transports of `wire` (also given when the fake wins,
 * so that no test can reach node:https).
 */
async function boot(o: { env?: Record<string, string | undefined>; client?: null; dataDir?: string; domain?: HostedStartOptions['domain'] } = {}) {
  const dataDir = o.dataDir ?? tempDataDir();
  const logs: string[] = [];
  const mailbox = { sent: [] as Sent[], fail: null as ((to: string) => unknown) | null };
  const transport: SmtpTransport = {
    send: async (_opts, envelope, data) => {
      const error = mailbox.fail?.(envelope.to);
      if (error) throw error;
      mailbox.sent.push({ envelope: { ...envelope }, data });
    },
  };
  let ownerId = '';
  const clock = { now: START };
  const fly = new FakeFly();
  const wire = new FlyWire();
  const env = loadHostedEnv({
    DIARY_MODE: 'hosted',
    DIARY_PUBLIC_URL: PUBLIC_URL,
    DIARY_BIND: '127.0.0.1',
    DIARY_CLIENT_IP_HEADER: 'x-forwarded-for',
    DIARY_TRUST_PROXY: '1',
    DIARY_AUTH_GLOBAL_PER_MINUTE: '100000',
    DIARY_MAX_GUESTS: '1000',
    DIARY_EXTRA_HOSTS: EXTRA,
    FLY_APP_NAME: APP,
    DIARY_FLY_DOMAIN_TOKEN: TOKEN,
    ...o.env,
  });
  const config = loadConfig(['--data-dir', dataDir, '--static', uiDir()], { DIARY_MODE: 'hosted' });
  const srv = await startHosted(config, env, {
    port: 0,
    quiet: true,
    auth: FAST,
    mailTransport: transport,
    ownerId: () => ownerId,
    log: (line) => {
      logs.push(line);
      if (line.startsWith('domain:')) linesToCheck.push(line);
    },
    release: RELEASE,
    domain: { ...(o.client === null ? {} : { client: fly }), now: () => clock.now, ...o.domain },
    flyCerts: { http: wire.http, graphql: wire.graphql },
  });
  running.push(srv);
  const agent = supertest(srv.localUrl);
  const common = (r: supertest.Test, secure = true, host = HOST): supertest.Test => {
    r.set('Host', host).set('Accept-Language', 'en').set('X-Forwarded-For', nextIp());
    return secure ? r.set('X-Forwarded-Proto', 'https') : r;
  };
  const as = (token: string, secure = true): Client => ({
    get: (url) => common(agent.get(url), secure).set('Authorization', `Bearer ${token}`),
    post: (url, body) => {
      const r = common(agent.post(url), secure).set('Authorization', `Bearer ${token}`);
      return body === undefined ? r : r.send(body);
    },
  });
  const register = async (username: string): Promise<AuthResponse> => {
    const res = await common(agent.post('/api/auth/register')).send({
      firstName: 'Zebulon',
      lastName: 'Owner',
      username,
      email: `${username}@example.test`,
      password: PASSWORD,
      confirmPassword: PASSWORD,
      privacyAccepted: true,
      termsAccepted: true,
    });
    expect(res.status, JSON.stringify(res.body)).toBe(201);
    return res.body as AuthResponse;
  };
  const subjectOf = (m: Sent): string => decodeWords(headersOf(m.data).subject ?? '');
  /** The Mail card set up (Gmail and the original address); its own notice is taken out of the mailbox. */
  const setMail = async (token: string): Promise<void> => {
    const res = await common(agent.put('/api/server/mail'))
      .set('Authorization', `Bearer ${token}`)
      .send({ enabled: true, host: 'smtp.gmail.com', port: 465, security: 'tls', username: RELEASE, smtpPassword: 'abcdefghijklmnop', password: PASSWORD });
    expect(res.status, JSON.stringify(res.body)).toBe(200);
    await srv.mail.idle();
    mailbox.sent.length = 0;
  };
  /** The owner registers, becomes DIARY_OWNER_ID and - unless `mail` is false - fills in the Mail card. */
  const owner = async (mail = true) => {
    const auth = await register('domainowner');
    ownerId = auth.user.id;
    if (mail) await setMail(auth.token);
    return { auth, o: as(auth.token) };
  };
  return {
    srv,
    fly,
    wire,
    logs,
    mailbox,
    clock,
    agent,
    common,
    as,
    register,
    owner,
    subjectOf,
    setOwner: (id: string) => void (ownerId = id),
    domainLogs: () => logs.filter((line) => line.startsWith('domain:')),
    notices: () => mailbox.sent.filter((m) => [t('en', 'server.email.domain.connected.subject'), t('en', 'server.email.domain.removed.subject')].includes(subjectOf(m))),
    file: path.join(dataDir, 'site', DOMAIN_FILE),
  };
}

/** "Connect" with the right password - or with the one given; an explicit `undefined` sends none at all. */
const connectVia = (o: Client, domain: unknown, www: unknown = false, ...password: [unknown?]) => o.post(CONNECT, { domain, www, password: password.length ? password[0] : PASSWORD });
const removeVia = (o: Client, ...password: [unknown?]) => o.post(REMOVE, { password: password.length ? password[0] : PASSWORD });

/** Status, error code, field and message of an answer. */
const what = (res: supertest.Response) => [res.status, res.body?.code, res.body?.field ?? null, res.body?.message];
const refused = (status: number, code: string, field: string | null, key: string, params?: Record<string, string | number>) => [status, code, field, t('en', key, params)];
const BUSY = refused(429, 'FORBIDDEN', null, DOMAIN_BUSY_KEY);
const NONE = refused(409, 'FORBIDDEN', null, DOMAIN_NONE_KEY);

describe('the routes (design C.6)', () => {
  it('the owner over HTTPS only: no session, another account, a guest, plain HTTP and an unset owner are refused - nothing reaches Fly.io', async () => {
    const b = await boot();
    const { o, auth } = await b.owner();
    const stranger = await b.register('stranger1');
    const tour = await b.common(b.agent.post('/api/auth/guest')).send({});
    expect(tour.status, JSON.stringify(tour.body)).toBe(201);
    const guest = (tour.body as AuthResponse).token;
    const spy = vi.spyOn(b.srv.auth, 'verifyPassword');
    const routes: Array<[string, (c: Client) => supertest.Test]> = [
      ['view', (c) => c.get(URL_DOMAIN)],
      ['connect', (c) => connectVia(c, DOMAIN, true)],
      ['check', (c) => c.post(CHECK)],
      ['remove', (c) => removeVia(c)],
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
    expect(b.fly.calls).toEqual([]);
    expect(fs.existsSync(b.file)).toBe(false);
    const view = await o.get(URL_DOMAIN);
    expect([view.status, view.body]).toEqual([200, { key: 'ready', onFly: true, fly: 'ok', domain: null, www: false, addedAt: null, names: [], email: 'ready' }]);

    // A hosted app built by hand without the controller: 403 'server.domain.unavailable'; the local server: no such route.
    const bare = await makeTestApp({ hosted: testHostedOptions({ ownerId: () => 'u_test' }) });
    const secure = (r: supertest.Test) => r.set('X-Forwarded-Proto', 'https').set('Host', HOST);
    for (const res of [await secure(bare.get(URL_DOMAIN)), await secure(bare.post(CONNECT, { domain: DOMAIN, www: true, password: PASSWORD })), await secure(bare.post(CHECK)), await secure(bare.post(REMOVE, { password: PASSWORD }))]) {
      expect([res.status, res.body.code, res.body.message]).toEqual([403, 'FORBIDDEN', t('he', DOMAIN_UNAVAILABLE_KEY)]);
    }
    const local = await makeTestApp();
    expect((await local.get(URL_DOMAIN)).status).toBe(404);
    expect((await local.post(CONNECT, { domain: DOMAIN, www: true, password: PASSWORD })).status).toBe(404);
  });

  it('"connect": the body, every reason of the name, already and busy - all before the password; then the password', async () => {
    const b = await boot();
    const { o } = await b.owner();
    const spy = vi.spyOn(b.srv.auth, 'verifyPassword');
    for (const body of [[DOMAIN], { domain: 42, www: true }, { domain: DOMAIN }, { domain: DOMAIN, www: 'yes' }, { domain: 'a'.repeat(301), www: true }, { www: true }]) {
      const shown = JSON.stringify(body).slice(0, 40);
      expect([shown, ...what(await o.post(CONNECT, body))]).toEqual([shown, ...refused(400, 'VALIDATION', null, DOMAIN_BAD_BODY_KEY)]);
    }
    const names: Array<[string, DomainNameProblem]> = [
      ['', 'empty'],
      ['https://', 'empty'],
      [`${ch(0x5d3, 0x5d5, 0x5de, 0x5d9, 0x5d9, 0x5df)}.net`, 'latinOnly'],
      ['exa mple.net', 'bad'],
      ['-bad.example.net', 'bad'],
      [`${'a'.repeat(64)}.net`, 'bad'],
      // 254 characters: one more than a domain name may have.
      [`${'a'.repeat(63)}.${'b'.repeat(63)}.${'c'.repeat(63)}.${'d'.repeat(58)}.net`, 'bad'],
      // The longest body value (300 characters) reaches the name check.
      ['a'.repeat(300), 'oneWord'],
      ['diary', 'oneWord'],
      ['192.0.2.1', 'ip'],
      ['[2001:db8::1]', 'ip'],
      [`${DOMAIN}:8443`, 'ip'],
      [`*.${DOMAIN}`, 'wildcard'],
      ['localhost', 'ours'],
      ['yourpersonaldiary.fly.dev', 'ours'],
      [HOST, 'ours'],
      [EXTRA, 'ours'],
      [`https://www.${EXTRA}/`, 'ours'],
    ];
    for (const [name, reason] of names) {
      const shown = name.slice(0, 30);
      expect([shown, ...what(await connectVia(o, name, true, undefined))]).toEqual([shown, ...refused(400, 'VALIDATION', 'domain', DOMAIN_NAME_KEYS[reason])]);
    }
    expect(spy).not.toHaveBeenCalled();
    // The password: missing, then wrong (counted), then right.
    expect(what(await connectVia(o, DOMAIN, true, undefined))).toEqual(refused(400, 'VALIDATION', 'password', SITE_PASSWORD_REQUIRED_KEY));
    expect(what(await connectVia(o, DOMAIN, true, ''))).toEqual(refused(400, 'VALIDATION', 'password', SITE_PASSWORD_REQUIRED_KEY));
    expect(spy).not.toHaveBeenCalled();
    expect(what(await connectVia(o, DOMAIN, true, 'Wrong-pass1'))).toEqual(refused(400, 'WRONG_PASSWORD', 'password', SITE_WRONG_PASSWORD_KEY));
    expect(spy).toHaveBeenCalledTimes(1);
    expect(b.fly.calls).toEqual([]);
    // Busy: a connect at Fly.io right now (it passed its password).
    const open = b.fly.hold();
    const first = connectVia(o, ` https://www.Example.NET/ `, true).then((r) => r);
    await vi.waitFor(() => expect(b.fly.waiting).toBe(1), { timeout: 10_000, interval: 5 });
    spy.mockClear();
    expect(what(await connectVia(o, OTHER, true, undefined))).toEqual(BUSY);
    expect(what(await removeVia(o, undefined))).toEqual(NONE);
    expect(what(await o.post(CHECK))).toEqual(NONE);
    const during = await o.get(URL_DOMAIN);
    expect([during.status, during.body.domain]).toEqual([200, null]);
    expect(spy).not.toHaveBeenCalled();
    expect(b.fly.calls).toEqual([`add ${DOMAIN}`]);
    open();
    const done = await first;
    expect([done.status, done.body.domain.domain, done.body.email]).toEqual([200, DOMAIN, 'sent']);
    // Already: one domain at a time - before the password.
    expect(what(await connectVia(o, OTHER, false, undefined))).toEqual(refused(409, 'FORBIDDEN', null, DOMAIN_ALREADY_KEY));
    expect(spy).not.toHaveBeenCalled();
  });

  it('the key and Fly.io before the password: noKey (missing or invalid), notOnFly, keyRefused', async () => {
    for (const [what_, env, key] of [
      ['no key', { DIARY_FLY_DOMAIN_TOKEN: undefined }, DOMAIN_NO_KEY_KEY],
      ['a value that cannot be a key', { DIARY_FLY_DOMAIN_TOKEN: 'short' }, DOMAIN_NO_KEY_KEY],
      ['not on Fly.io', { FLY_APP_NAME: undefined }, DOMAIN_NOT_ON_FLY_KEY],
    ] as Array<[string, Record<string, string | undefined>, string]>) {
      const b = await boot({ env });
      const { o } = await b.owner(false);
      const spy = vi.spyOn(b.srv.auth, 'verifyPassword');
      expect([what_, ...what(await connectVia(o, DOMAIN, true, undefined))]).toEqual([what_, ...refused(409, 'FORBIDDEN', null, key)]);
      expect([what_, ...what(await connectVia(o, DOMAIN, true))]).toEqual([what_, ...refused(409, 'FORBIDDEN', null, key)]);
      expect(spy).not.toHaveBeenCalled();
      expect(b.fly.calls).toEqual([]);
    }
    // Fly.io refuses the key at the first call: 409 keyRefused, and from then on before the password, without a call.
    const b = await boot();
    const { o } = await b.owner(false);
    b.fly.failure = () => 'unauthorized';
    expect(what(await connectVia(o, DOMAIN, true))).toEqual(refused(409, 'FORBIDDEN', null, DOMAIN_KEY_REFUSED_KEY));
    expect(b.fly.calls).toEqual([`add ${DOMAIN}`]);
    const spy = vi.spyOn(b.srv.auth, 'verifyPassword');
    expect(what(await connectVia(o, DOMAIN, true, undefined))).toEqual(refused(409, 'FORBIDDEN', null, DOMAIN_KEY_REFUSED_KEY));
    expect(spy).not.toHaveBeenCalled();
    expect(b.fly.calls).toEqual([`add ${DOMAIN}`]);
    expect((await o.get(URL_DOMAIN)).body).toMatchObject({ key: 'refused', domain: null });
    expect(b.domainLogs()).toEqual(['domain: Fly refused the key', 'domain: certificate not added (unauthorized)']);
  });

  it('"check" and "remove": none before anything, busy and the password; "check" needs no password and always answers the view', async () => {
    const b = await boot();
    const { o } = await b.owner();
    const spy = vi.spyOn(b.srv.auth, 'verifyPassword');
    expect(what(await o.post(CHECK))).toEqual(NONE);
    expect(what(await o.post(CHECK, {}))).toEqual(NONE);
    expect(what(await o.post(CHECK, []))).toEqual(refused(400, 'VALIDATION', null, DOMAIN_BAD_BODY_KEY));
    expect(what(await removeVia(o, undefined))).toEqual(NONE);
    expect(what(await o.post(REMOVE, [PASSWORD]))).toEqual(refused(400, 'VALIDATION', null, DOMAIN_BAD_BODY_KEY));
    expect(spy).not.toHaveBeenCalled();
    expect((await connectVia(o, DOMAIN, true)).status).toBe(200);
    spy.mockClear();
    b.clock.now += MINUTE;
    const checked = await o.post(CHECK);
    expect([checked.status, checked.body.email, checked.body.domain.names.map((n: ServerDomainName) => n.nextCheckAt)]).toEqual([200, null, [iso(START + 2 * MINUTE), iso(START + 2 * MINUTE)]]);
    // Spent for now: still 200, the view says when.
    const again = await o.post(CHECK, {});
    expect([again.status, again.body.domain.names[0].nextCheckAt]).toEqual([200, iso(START + 2 * MINUTE)]);
    expect(spy).not.toHaveBeenCalled();
    // Remove: busy before the password, then the password.
    const open = b.fly.hold();
    const removing = removeVia(o).then((r) => r);
    await vi.waitFor(() => expect(b.fly.waiting).toBe(1), { timeout: 10_000, interval: 5 });
    spy.mockClear();
    expect(what(await removeVia(o, undefined))).toEqual(BUSY);
    expect(what(await connectVia(o, OTHER, true, undefined))).toEqual(refused(409, 'FORBIDDEN', null, DOMAIN_ALREADY_KEY));
    expect(spy).not.toHaveBeenCalled();
    open();
    expect((await removing).status).toBe(200);
    expect((await connectVia(o, DOMAIN, false)).status).toBe(200);
    spy.mockClear();
    expect(what(await removeVia(o, undefined))).toEqual(refused(400, 'VALIDATION', 'password', SITE_PASSWORD_REQUIRED_KEY));
    expect(what(await removeVia(o, 'Wrong-pass1'))).toEqual(refused(400, 'WRONG_PASSWORD', 'password', SITE_WRONG_PASSWORD_KEY));
    expect(spy).toHaveBeenCalledTimes(1);
    expect(fs.existsSync(b.file)).toBe(true);
    const removed = await removeVia(o);
    expect([removed.status, removed.body.domain.domain, removed.body.email]).toEqual([200, null, 'sent']);
  });

  it('the password with the shared lockout: the tenth wrong password, wherever it is typed, locks every confirmation of the account', async () => {
    const b = await boot();
    const { o } = await b.owner();
    for (let i = 0; i < 9; i++) expect([i, ...what(await connectVia(o, DOMAIN, true, `Wrong${i}pass`))]).toEqual([i, ...refused(400, 'WRONG_PASSWORD', 'password', SITE_WRONG_PASSWORD_KEY)]);
    const tenth = await o.post('/api/auth/verify-password', { password: 'Wrong9pass' });
    expect([tenth.status, tenth.body.message]).toEqual([429, t('en', LOGIN_LOCKED_KEY, { minutes: 15 })]);
    const locked = await connectVia(o, DOMAIN, true);
    expect([locked.status, locked.body.message]).toEqual([429, t('en', LOGIN_LOCKED_KEY, { minutes: 15 })]);
    expect(b.fly.calls).toEqual([]);
    expect(fs.existsSync(b.file)).toBe(false);
  });

  it('every POST is limited to 30 a minute per address, before the session: the 31st is 429; GET is not limited', async () => {
    const b = await boot();
    const from = (r: supertest.Test) => r.set('Host', HOST).set('X-Forwarded-Proto', 'https').set('X-Forwarded-For', '198.51.100.77').set('Accept-Language', 'en');
    for (const url of [CONNECT, CHECK, REMOVE]) {
      for (let i = 0; i < 30; i++) expect([url, i, (await from(b.agent.post(url)).send({})).status]).toEqual([url, i, 401]);
      expect([url, ...what(await from(b.agent.post(url)).send({}))]).toEqual([url, ...refused(429, 'FORBIDDEN', null, 'server.error.tooManyAttempts')]);
    }
    for (let i = 0; i < 31; i++) expect([i, (await from(b.agent.get(URL_DOMAIN))).status]).toEqual([i, 401]);
  });

  it('connect, check and remove: the steps at Fly.io, the file, the view - and one notice each for connect and remove, none for check', async () => {
    const b = await boot();
    const { o, auth } = await b.owner();
    const connected = await connectVia(o, DOMAIN, true);
    expect(connected.status, JSON.stringify(connected.body)).toBe(200);
    expect(connected.body).toEqual({ domain: { key: 'ready', onFly: true, fly: 'ok', domain: DOMAIN, www: true, addedAt: iso(START), names: [nameView(DOMAIN), nameView(WWW)], email: 'ready' }, email: 'sent' });
    expect(b.fly.calls).toEqual([`add ${DOMAIN}`, `add ${WWW}`, `read ${DOMAIN}`, `read ${WWW}`]);
    expect(JSON.parse(fs.readFileSync(b.file, 'utf8'))).toEqual({ version: 1, domain: DOMAIN, www: true, addedAt: iso(START) });
    expect(b.srv.domain.liveNames()).toEqual([DOMAIN, WWW]);
    const account = `${'domainowner'}@example.test`;
    expect(b.notices().map((m) => [m.envelope.to, b.subjectOf(m)])).toEqual([[account, t('en', 'server.email.domain.connected.subject')]]);
    expect(partsOf(b.notices()[0].data).text.split(/\r?\n\r?\n/)).toContain(DOMAIN);
    b.clock.now += MINUTE;
    expect((await o.post(CHECK)).status).toBe(200);
    expect(b.notices()).toHaveLength(1);
    const removed = await removeVia(o);
    expect(removed.body).toEqual({ domain: { key: 'ready', onFly: true, fly: 'ok', domain: null, www: false, addedAt: null, names: [], email: 'ready' }, email: 'sent' });
    expect(b.fly.calls.slice(-2)).toEqual([`remove ${DOMAIN}`, `remove ${WWW}`]);
    expect(fs.existsSync(b.file)).toBe(false);
    expect(b.notices().map((m) => b.subjectOf(m))).toEqual([t('en', 'server.email.domain.connected.subject'), t('en', 'server.email.domain.removed.subject')]);
    // Only to the account address - no copy to the original address.
    expect(b.mailbox.sent.map((m) => m.envelope.to)).toEqual([account, account]);
    // The outcomes in the answer: no address on the account, sending switched off, a failed send.
    const record = b.srv.auth.accounts.findById(auth.user.id);
    if (!record) throw new Error('the owner account is missing');
    b.srv.auth.accounts.update({ ...record, email: undefined, emailLower: undefined });
    const noAddress = await connectVia(o, DOMAIN, false);
    expect([noAddress.body.email, noAddress.body.domain.email]).toEqual(['noAddress', 'noAddress']);
    b.srv.auth.accounts.update(record);
    b.mailbox.fail = () => new SmtpError('server.mail.error.recipient', { host: 'smtp.gmail.com', port: 465, code: 550 }, 550);
    expect((await removeVia(o)).body.email).toBe('failed');
    expect(b.domainLogs()).toContain('domain: the e-mail about it was not sent (server.mail.error.recipient (SMTP 550))');
  });
});

describe('the live names through the hosted server (design C.7)', () => {
  it('right after connect the domain answers - the website only - and after remove it is 421 again, without a restart; DIARY_EXTRA_HOSTS stays merged', async () => {
    const b = await boot();
    const { o } = await b.owner();
    const get = (host: string, url: string) => b.common(b.agent.get(url), true, host);
    expect((await get(DOMAIN, '/about/')).status).toBe(421);
    expect((await get(WWW, '/about/')).status).toBe(421);
    expect((await connectVia(o, DOMAIN, true)).status).toBe(200);
    for (const host of [DOMAIN, WWW, DOMAIN.toUpperCase(), `${DOMAIN}:443`, `${WWW}.`]) {
      const page = await get(host, '/about/');
      expect({ host, status: page.status, text: page.text }).toEqual({ host, status: 200, text: ABOUT_PAGE });
      const root = await get(host, '/');
      expect({ host, status: root.status, location: root.headers.location, cache: root.headers['cache-control'] }).toEqual({ host, status: 302, location: '/about/', cache: 'no-cache' });
      const api = await get(host, '/api/server/info');
      expect({ host, status: api.status, type: api.headers['content-type'], nosniff: api.headers['x-content-type-options'] }).toEqual({ host, status: 404, type: 'text/plain; charset=utf-8', nosniff: 'nosniff' });
    }
    // The public host and the DIARY_EXTRA_HOSTS name keep the web version and the API.
    for (const host of [HOST, EXTRA]) {
      expect({ host, status: (await get(host, '/api/server/info')).status }).toEqual({ host, status: 200 });
      const root = await get(host, '/');
      expect({ host, status: root.status, client: root.text.includes('<div id="root">') }).toEqual({ host, status: 200, client: true });
    }
    expect((await get(`sub.${DOMAIN}`, '/about/')).status).toBe(421);
    expect((await removeVia(o)).status).toBe(200);
    for (const host of [DOMAIN, WWW]) expect({ host, status: (await get(host, '/about/')).status }).toEqual({ host, status: 421 });
    expect((await get(EXTRA, '/api/server/info')).status).toBe(200);
  });

  it('the contact form: the domain\'s own origin may post from the moment it is connected, and no longer once it is removed', async () => {
    const b = await boot();
    const { o } = await b.owner();
    const post = (host: string, origin: string) => b.common(b.agent.post('/api/contact'), true, host).set('Origin', origin).type('form').send(VISITOR);
    expect((await post(HOST, `https://${DOMAIN}`)).headers.location).toMatch(/\/contact\/error\/$/);
    expect((await connectVia(o, DOMAIN, true)).status).toBe(200);
    b.mailbox.sent.length = 0;
    for (const [host, origin] of [
      [DOMAIN, `https://${DOMAIN}`],
      [WWW, `https://${WWW}`],
      [HOST, `https://${DOMAIN}`],
      [EXTRA, `https://${EXTRA}`],
    ]) {
      const res = await post(host, origin);
      expect({ host, origin, status: res.status, location: res.headers.location }).toEqual({ host, origin, status: 303, location: expect.stringMatching(/\/contact\/sent\/$/) });
    }
    expect(b.mailbox.sent.map((m) => m.envelope.to)).toEqual([RELEASE, RELEASE, RELEASE, RELEASE]);
    for (const origin of [`http://${DOMAIN}`, `https://sub.${DOMAIN}`, `https://${OTHER}`]) {
      const res = await post(DOMAIN, origin);
      expect({ origin, location: res.headers.location }).toEqual({ origin, location: expect.stringMatching(/\/contact\/error\/$/) });
    }
    expect(b.mailbox.sent).toHaveLength(4);
    expect((await removeVia(o)).status).toBe(200);
    expect((await post(HOST, `https://${DOMAIN}`)).headers.location).toMatch(/\/contact\/error\/$/);
    expect(b.logs.filter((line) => line === 'contact form: refused (another site)').length).toBeGreaterThan(0);
  });

  it('reachedAt: set by a request with a live name, at most once a minute, and never a state', async () => {
    const b = await boot();
    const { o } = await b.owner();
    expect((await connectVia(o, DOMAIN, true)).status).toBe(200);
    const names = async () => ((await o.get(URL_DOMAIN)).body as ServerDomain).names.map((n) => [n.reachedAt, n.state]);
    expect(await names()).toEqual([
      [null, 'waitingDns'],
      [null, 'waitingDns'],
    ]);
    b.clock.now += 5 * SECOND;
    await b.common(b.agent.get('/about/'), true, DOMAIN);
    b.clock.now += 59 * SECOND;
    await b.common(b.agent.get('/'), true, DOMAIN);
    expect(await names()).toEqual([
      [iso(START + 5 * SECOND), 'waitingDns'],
      [null, 'waitingDns'],
    ]);
    b.clock.now += SECOND;
    await b.common(b.agent.get('/x'), true, `${WWW}:443`);
    await b.common(b.agent.get('/about/'), true, DOMAIN.toUpperCase());
    expect(await names()).toEqual([
      [iso(START + 65 * SECOND), 'waitingDns'],
      [iso(START + 65 * SECOND), 'waitingDns'],
    ]);
  });

  it('deleting the owner account leaves the domain (I.17): the file, the live names - and the next owner sees it', async () => {
    const b = await boot();
    const { o } = await b.owner();
    expect((await connectVia(o, DOMAIN, false)).status).toBe(200);
    expect((await o.post('/api/auth/delete-account', { password: PASSWORD })).status).toBe(204);
    expect(fs.existsSync(b.file)).toBe(true);
    expect(b.srv.domain.liveNames()).toEqual([DOMAIN]);
    expect((await b.common(b.agent.get('/about/'), true, DOMAIN)).status).toBe(200);
    const next = await b.register('nextowner');
    b.setOwner(next.user.id);
    expect((await b.as(next.token).get(URL_DOMAIN)).body).toMatchObject({ domain: DOMAIN, www: false, addedAt: iso(START) });
  });

  it('a name of the server never becomes live: with DIARY_EXTRA_HOSTS = www.<domain>, connecting the domain with www is "ours" before the password, nothing is asked of Fly.io, and that host keeps the web version and the API', async () => {
    const b = await boot({ env: { DIARY_EXTRA_HOSTS: `${EXTRA},${WWW}` } });
    const { o } = await b.owner();
    const spy = vi.spyOn(b.srv.auth, 'verifyPassword');
    for (const typed of [DOMAIN, WWW, `https://${WWW}/`]) {
      expect([typed, ...what(await connectVia(o, typed, true))]).toEqual([typed, ...refused(400, 'VALIDATION', 'domain', DOMAIN_NAME_KEYS.ours)]);
    }
    expect(spy).not.toHaveBeenCalled();
    expect([b.fly.calls, fs.existsSync(b.file), b.srv.domain.liveNames()]).toEqual([[], false, []]);
    const get = (host: string, url: string) => b.common(b.agent.get(url), true, host);
    const hostKeeps = async () => {
      expect((await get(WWW, '/api/server/info')).status).toBe(200);
      // The sign-in's own route answers as on any host of the server: no session (401), never the live name's 404.
      expect((await get(WWW, '/api/auth/me')).status).toBe(401);
      const root = await get(WWW, '/');
      expect([root.status, root.text.includes('<div id="root">')]).toEqual([200, true]);
    };
    await hostKeeps();
    // Without www only the domain itself is connected: that works, and the extra host stays as it was.
    expect((await connectVia(o, DOMAIN, false)).status).toBe(200);
    expect(b.srv.domain.liveNames()).toEqual([DOMAIN]);
    await hostKeeps();
  });

  it('a domain.json whose names include a name of the server is not put in force at start: one log line, and that host keeps the web version and the API', async () => {
    const dataDir = tempDataDir();
    fs.mkdirSync(path.join(dataDir, 'site'), { recursive: true });
    fs.writeFileSync(path.join(dataDir, 'site', DOMAIN_FILE), JSON.stringify({ version: 1, domain: DOMAIN, www: true, addedAt: iso(START) }));
    const b = await boot({ dataDir, env: { DIARY_EXTRA_HOSTS: `${EXTRA},${WWW}` } });
    expect([b.domainLogs(), b.srv.domain.liveNames()]).toEqual([['domain: file ignored (a name of this server)'], []]);
    const get = (host: string, url: string) => b.common(b.agent.get(url), true, host);
    expect((await get(WWW, '/api/server/info')).status).toBe(200);
    expect((await get(WWW, '/api/auth/me')).status).toBe(401);
    const root = await get(WWW, '/');
    expect([root.status, root.text.includes('<div id="root">')]).toEqual([200, true]);
    // The domain itself is not live either: a host the server does not know.
    expect((await get(DOMAIN, '/about/')).status).toBe(421);
    const { o } = await b.owner(false);
    expect((await o.get(URL_DOMAIN)).body).toMatchObject({ domain: null, names: [] });
    expect(b.fly.calls).toEqual([]);
  });
});

describe('the composition and its Fly.io client (hosted/fly-certs.ts)', () => {
  it('no DIARY_FLY_DOMAIN_TOKEN: key "missing" (the card shows the set-up line), "key missing" logged once at start on Fly.io - and no client: nothing goes out', async () => {
    const b = await boot({ client: null, env: { DIARY_FLY_DOMAIN_TOKEN: undefined } });
    const { o } = await b.owner();
    expect((await o.get(URL_DOMAIN)).body).toEqual({ key: 'missing', onFly: true, fly: 'ok', domain: null, www: false, addedAt: null, names: [], email: 'ready' });
    expect(what(await connectVia(o, DOMAIN, true))).toEqual(refused(409, 'FORBIDDEN', null, DOMAIN_NO_KEY_KEY));
    expect(b.domainLogs()).toEqual(['domain: key missing']);
    expect(b.wire.sent).toEqual([]);
  });

  it('a value that cannot be a key: "invalid" and "key invalid"; off Fly.io nothing is logged - neither builds the client, so nothing goes out', async () => {
    const invalid = await boot({ client: null, env: { DIARY_FLY_DOMAIN_TOKEN: 'FlyV1 two parts with spaces' } });
    const { o } = await invalid.owner(false);
    expect((await o.get(URL_DOMAIN)).body).toMatchObject({ key: 'invalid', onFly: true });
    expect(what(await connectVia(o, DOMAIN, true))).toEqual(refused(409, 'FORBIDDEN', null, DOMAIN_NO_KEY_KEY));
    expect(invalid.domainLogs()).toEqual(['domain: key invalid']);
    expect(invalid.wire.sent).toEqual([]);
    const off = await boot({ client: null, env: { DIARY_FLY_DOMAIN_TOKEN: undefined, FLY_APP_NAME: undefined } });
    const { o: owner } = await off.owner(false);
    expect((await owner.get(URL_DOMAIN)).body).toMatchObject({ key: 'missing', onFly: false, email: 'notConfigured' });
    expect(off.domainLogs()).toEqual([]);
    // A usable key off Fly.io (no FLY_APP_NAME): no client either.
    const keyOff = await boot({ client: null, env: { FLY_APP_NAME: undefined } });
    const { o: keyOwner } = await keyOff.owner(false);
    expect((await keyOwner.get(URL_DOMAIN)).body).toMatchObject({ key: 'ready', onFly: false });
    expect(what(await connectVia(keyOwner, DOMAIN, true))).toEqual(refused(409, 'FORBIDDEN', null, DOMAIN_NOT_ON_FLY_KEY));
    expect([off.wire.sent, keyOff.wire.sent, keyOff.domainLogs()]).toEqual([[], [], []]);
  });

  it('a key on Fly.io: the real client - connect, check and remove send the three constant documents (POST) and the reads (GET under /v1/apps/), and the recorded answers carry the card', async () => {
    const b = await boot({ client: null });
    const { o } = await b.owner();
    // Connect: one add per name, then one read per name - the recorded read gives the records and waitingDns.
    const done = await connectVia(o, DOMAIN, true);
    expect([done.status, done.body.email]).toEqual([200, 'sent']);
    expect(done.body.domain).toMatchObject({ key: 'ready', onFly: true, fly: 'ok', domain: DOMAIN, www: true, names: [nameView(DOMAIN), nameView(WWW)] });
    const read = (name: string): [string, unknown] => ['GET', `${FLY_API_BASE}/apps/${APP}/certificates/${name}`];
    expect(b.wire.short()).toEqual([
      ['addCertificate', { appId: APP, hostname: DOMAIN }],
      ['addCertificate', { appId: APP, hostname: WWW }],
      read(DOMAIN),
      read(WWW),
    ]);
    // "Check": one check per name (its input object), then a fresh read; Fly.io found nothing in DNS yet.
    const checked = await o.post(CHECK);
    expect(checked.status).toBe(200);
    expect(checked.body.domain.names.map((n: ServerDomainName) => [n.name, n.state, n.problem, n.nextCheckAt])).toEqual([
      [DOMAIN, 'waitingDns', null, iso(START + DOMAIN_CHECK_MIN_SECONDS * SECOND)],
      [WWW, 'waitingDns', null, iso(START + DOMAIN_CHECK_MIN_SECONDS * SECOND)],
    ]);
    expect(b.wire.short().slice(4)).toEqual([
      ['checkCertificate', { input: { appId: APP, hostname: DOMAIN } }],
      ['checkCertificate', { input: { appId: APP, hostname: WWW } }],
      read(DOMAIN),
      read(WWW),
    ]);
    // Remove: one deletion per name; the domain is gone at Fly.io too.
    const removed = await removeVia(o);
    expect([removed.status, removed.body.email, removed.body.domain.fly, removed.body.domain.domain]).toEqual([200, 'sent', 'ok', null]);
    expect(b.wire.short().slice(8)).toEqual([
      ['deleteCertificate', { appId: APP, hostname: DOMAIN }],
      ['deleteCertificate', { appId: APP, hostname: WWW }],
    ]);
    expect([...b.wire.certs]).toEqual([]);
    // Every request: the documents of hosted/fly-certs.ts, the domain key as "Bearer", the time-outs of the client.
    for (const r of b.wire.sent) {
      if (r.via === 'graphql') {
        expect([DELETE_CERTIFICATE_DOCUMENT, ADD_CERTIFICATE_DOCUMENT, CHECK_CERTIFICATE_DOCUMENT]).toContain(r.query);
        expect([r.headers, r.timeoutMs]).toEqual([{ Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json', Accept: 'application/json' }, FLY_CERTS_TIMEOUTS.mutation]);
      } else {
        expect([r.method, r.headers, r.timeoutMs]).toEqual(['GET', { Authorization: `Bearer ${TOKEN}` }, FLY_CERTS_TIMEOUTS.read]);
      }
    }
    expect(b.domainLogs()).toEqual([
      'domain: certificate added',
      'domain: certificate added',
      'domain: connected (www: yes)',
      'domain: checked',
      'domain: checked',
      'domain: removed',
    ]);
    expect(b.notices().map((m) => m.envelope.to)).toEqual(['domainowner@example.test', 'domainowner@example.test']);
    expect(b.fly.calls).toEqual([]);
  });

  it('the recorded NOT_FOUND of a certificate deleted at Fly.io: "remove" counts it as removed, and the card stays "ok"', async () => {
    const b = await boot({ client: null });
    const { o } = await b.owner();
    expect((await connectVia(o, DOMAIN, false)).status).toBe(200);
    b.wire.certs.clear();
    const removed = await removeVia(o);
    expect([removed.status, removed.body.domain.fly, removed.body.domain.domain]).toEqual([200, 'ok', null]);
    expect(b.wire.short().slice(-1)).toEqual([['deleteCertificate', { appId: APP, hostname: DOMAIN }]]);
    expect(b.domainLogs()).toEqual(['domain: certificate added', 'domain: connected (www: no)', 'domain: removed']);
  });

  it('a key that Fly.io refuses (the recorded UNAUTHORIZED with HTTP 200): connect answers 409 keyRefused before saving anything, "Fly refused the key", and no read follows', async () => {
    const b = await boot({ client: null });
    const { o } = await b.owner();
    b.wire.refuseKey = true;
    expect(what(await connectVia(o, DOMAIN, true))).toEqual(refused(409, 'FORBIDDEN', null, DOMAIN_KEY_REFUSED_KEY));
    expect(b.wire.short()).toEqual([['addCertificate', { appId: APP, hostname: DOMAIN }]]);
    expect(fs.existsSync(b.file)).toBe(false);
    expect((await o.get(URL_DOMAIN)).body).toMatchObject({ key: 'refused', domain: null, names: [] });
    expect(b.domainLogs()).toEqual(['domain: Fly refused the key', 'domain: certificate not added (unauthorized)']);
    expect(b.notices()).toEqual([]);
  });
});
