/**
 * The Domain card of the Owner settings page (docs/server-tasks/OWNER-PAGE.md part C): the owner connects a domain of
 * his own to the website, and the server asks Fly.io for its security certificates (from Let's Encrypt). Built only
 * by the hosted composition (hosted.ts), before the contact form; the routes are routes/server-domain.ts. The desktop
 * sidecar and the Android core never load this file.
 *
 * Fly.io is reached only through the injected `FlyCertsClient` (hosted/types.ts) - the real one is hosted/fly-certs.ts,
 * built with the domain key (DIARY_FLY_DOMAIN_TOKEN) and the app (FLY_APP_NAME). Without a client, no Fly.io call is
 * made at all: every call counts as "Fly.io did not answer". The token itself only decides the key state here; it is
 * never kept, answered or logged by this file.
 *
 * The file - one, on the data volume, next to the files of the Website card:
 *   <dataDir>/site/domain.json   { "version": 1, "domain": "<name>", "www": true, "addedAt": "<ISO time>" }
 * It is written as hosted/admin-token.ts writes its token (a new temporary file `<name>.tmp` with mode 0600, fsync,
 * rename; the `.tmp` ending keeps it out of a server archive, while domain.json itself goes in). It is read once at
 * start, with a size limit, and kept in memory. A damaged file is ignored with one log line: the card shows no domain,
 * and connecting again replaces the file. So is a file whose domain, or its www name, is one of the server's own names
 * (the public host, a DIARY_EXTRA_HOSTS name): a connect refuses such a name, and a live name serves the website only.
 * It is NOT bound to the owner account (decision I.17): the domain is configuration of the website, so deleting the
 * owner account leaves it. Only file-system calls that the Android facade has are used
 * (mobile/test/vfs/server-usage.test.ts scans this file too), and nothing Node-only is imported.
 *
 * The live names (`liveNames()`): the domain, and 'www.' + domain when the owner asked for www - from memory, read by
 * the Host check on every request and by the contact form on every post, so a connect or a remove takes effect at
 * once. `reached(host)` keeps the time a request with a live name passed the Host check (memory only, at most once a
 * minute): a hint for the owner, never a state or a decision - anyone can send such a Host header.
 *
 * The state of each name comes from Fly.io's fields, never from its English status text (design C.8), from the last
 * read (Machines API) and the last check (GraphQL); the first rule that matches wins:
 *   1. a certificate is 'active' -> ready;  2. `rate_limited_until` in the future -> rateLimited;
 *   3. the read answered "not found" -> notAtFly;  4. the check says the bare name is no apex -> notApex;
 *   5. `validation_errors` -> flyProblem ('caa' for DOMAIN_CAA_ERROR_CODE, else 'other' with Fly.io's sentence) - all
 *      but DOMAIN_AAAA_ERROR_CODE, the missing AAAA record that rules 6 to 8 put in the card's own words;
 *   6. no check yet, or no A, AAAA or CNAME record found -> waitingDns;
 *   7. a value that is not one of Fly.io's `dns_requirements` -> proxied (the zone's provider is Cloudflare), else
 *      wrongAddress;  8. the bare name has its A record and no AAAA -> missingAaaa;
 *   9. otherwise issuing, or stalled DOMAIN_STALLED_HOURS after the domain was added.
 * The records the card shows come from `dns_requirements` of the bare name's read, never from code.
 *
 * Fly.io is asked as little as possible (design C.5, C.6): a read of a name that is not ready is reused for
 * DOMAIN_READ_CACHE_SECONDS; checks - which may start a validation at Let's Encrypt - come at least
 * DOMAIN_CHECK_MIN_SECONDS apart and at most DOMAIN_CHECKS_PER_HOUR per name and hour, the automatic ones of GET
 * included, and GET checks a name by itself only DOMAIN_AUTO_CHECK_MINUTES after its last check (or after it came into
 * memory), and not right after a read Fly.io did not answer; "check" reads a name after its check, unless Fly.io did
 * not answer the check. One Fly.io call is in flight per name: a GET that finds one waits for it and uses its answer.
 * After a 401 or a 403 no Fly.io call is made at all until the server starts again with a new key (`key: 'refused'`).
 * While a connect or a remove runs (`busy`), GET and "check" make no new call.
 *
 * `fly` in the view is Fly.io at the last call, with one exception: an answer of a GraphQL call (add, check, remove)
 * that this server does not understand keeps it 'changed' until one of them answers again, because when Fly.io ends
 * the mutations the reads still work, and the card must still say so (design C.4, C.13). After a remove, a deletion
 * that failed keeps it off 'ok' - the card's `removedFlyKept`.
 *
 * The log (design C.14): fixed lines that start with "domain:" and never hold a name, the key or a text of Fly.io -
 *   "key missing", "key invalid" (at start, on Fly.io), "Fly refused the key", "Fly answered in an unknown way" (each
 *   once per change), "file ignored (damaged)", "file ignored (a name of this server)" (the file's domain or its www
 *   name is the public host or a DIARY_EXTRA_HOSTS name), "could not be saved (<code>)", "connected (www: yes|no)",
 *   "certificate added", "certificate not added (<kind>)", "checked", "check failed (<kind>)", "ready" (when a name
 *   becomes ready), "removed", "removal at Fly failed (<kind>)", and "the e-mail about it was not sent (<tag>)".
 * <kind> is a FlyErrorKind, <code> a file-system error code such as EIO (or "error"), <tag> the catalogue key and SMTP
 * code of a failed e-mail (or "unexpected error").
 */
import fs from 'node:fs';
import path from 'node:path';
import { checkDomainName, isOurName } from '@shared/domain-name';
import {
  DOMAIN_AUTO_CHECK_MINUTES,
  DOMAIN_CHECK_MIN_SECONDS,
  DOMAIN_CHECKS_PER_HOUR,
  DOMAIN_READ_CACHE_SECONDS,
  DOMAIN_STALLED_HOURS,
  type ServerDomain,
  type ServerDomainName,
  type ServerDomainRecord,
  type ServerDomainState,
  type ServerDownloadEmail,
} from '@shared/types';
import type { ApiError } from '../errors';
import { isSmtpError, mailFailureTag } from '../mail/errors';
import { domainChangedEmail, type DomainEmailKind } from '../mail/templates';
import {
  domainAlready,
  domainBusy,
  domainFailed,
  domainFlyChanged,
  domainFlyRefused,
  domainFlyUnavailable,
  domainKeyRefused,
  domainNameError,
  domainNoKey,
  domainNone,
  domainNotOnFly,
} from './domain-errors';
import { SITE_DATA_DIR, type DownloadsMailer } from './downloads';
import type { FlyErrorKind } from './fly-volume';
import type { DomainConnectPlan, DomainController, DownloadNotice, FlyCertificateCheck, FlyCertificateDetail, FlyCertRead, FlyCertsClient, FlyDnsRequirements } from './types';

/** <dataDir>/site/domain.json: the connected domain. */
export const DOMAIN_FILE = 'domain.json';
/** The largest domain.json that is read (the real file has about 100 bytes). */
export const MAX_DOMAIN_FILE_BYTES = 64 * 1024;
/**
 * The code of Fly.io's validation error for a CAA record that does not allow Let's Encrypt (state flyProblem with
 * problem 'caa'). No such code is known, so it stays null and every validation error is 'other', with Fly.io's own
 * sentence (design C.8): the staging probes could not make a CAA failure (K1, 2026-12-12: it needs a domain of our
 * own), and none of Fly.io's documentation read on 2026-12-12 names one - the Machines API reference of certificates
 * and its OpenAPI description, the custom-domain guide, flyctl's certificate commands and fly-go. Only a user's post in
 * Fly.io's community forum (2026-10-03, with no answer from Fly.io) quotes a code, CAA_RECORD_MISSING_FLY, and for
 * another case (CAA records for Let's Encrypt that lack Fly.io's account URI): not documented, so not used.
 */
export const DOMAIN_CAA_ERROR_CODE: string | null = null;
/**
 * The `dnsProvider` value of Fly.io's check for a zone served by Cloudflare (state proxied instead of wrongAddress),
 * compared without case. From the recorded answers of the staging probes (K1, 2026-12-12): "cloudflare" in the check of
 * a name in a Cloudflare zone (and `dns_provider` "cloudflare" in the Machines API read of it).
 */
export const DOMAIN_CLOUDFLARE_PROVIDER: string | null = 'cloudflare';
/**
 * The code of Fly.io's validation error "No AAAA records were found for your domain" (recorded answers of the staging
 * probes, K1, 2026-12-12: the read and the check of a name Fly.io had just been given, with no record in DNS yet).
 * Fly.io needs the AAAA record to see that the domain is the owner's (design C.8, rule 8; no TXT record is used), so it
 * reports this error from the moment the name is added until that record is in place. Rules 6 to 8 already say that in
 * the card's own words (waitingDns, wrongAddress or proxied, missingAaaa), so this error alone is no flyProblem: rule 5
 * leaves it out.
 */
export const DOMAIN_AAAA_ERROR_CODE = 'IPV6_NOT_FOUND';

const MINUTE_MS = 60_000;
const HOUR_MS = 60 * MINUTE_MS;
const READ_CACHE_MS = DOMAIN_READ_CACHE_SECONDS * 1000;
const CHECK_MIN_MS = DOMAIN_CHECK_MIN_SECONDS * 1000;
const AUTO_CHECK_MS = DOMAIN_AUTO_CHECK_MINUTES * MINUTE_MS;
const STALLED_MS = DOMAIN_STALLED_HOURS * HOUR_MS;
/** The longest sentence of Fly.io shown to the owner (`ServerDomainName.flyText`). */
const FLY_TEXT_MAX = 500;
/** At most this many values of one kind are taken from an answer of Fly.io. */
const MAX_VALUES = 16;

const FLY_ERROR_KINDS: ReadonlySet<string> = new Set(['unauthorized', 'not-found', 'refused', 'unavailable', 'timeout', 'network', 'bad-answer']);

/** The kind of a failed Fly.io call (`kind` of the client's error); anything else counts as an answer that could not be read. */
export function flyErrorKindOf(e: unknown): FlyErrorKind {
  const kind = (e as { kind?: unknown } | null)?.kind;
  return typeof kind === 'string' && FLY_ERROR_KINDS.has(kind) ? (kind as FlyErrorKind) : 'bad-answer';
}

/** The client of a server without the Fly.io certificate client: every call fails at once as "Fly.io did not answer", and none is made. */
const NO_TRANSPORT: FlyCertsClient = {
  read: () => Promise.reject(Object.assign(new Error('no Fly.io client'), { kind: 'unavailable' })),
  add: () => Promise.reject(Object.assign(new Error('no Fly.io client'), { kind: 'unavailable' })),
  check: () => Promise.reject(Object.assign(new Error('no Fly.io client'), { kind: 'unavailable' })),
  remove: () => Promise.reject(Object.assign(new Error('no Fly.io client'), { kind: 'unavailable' })),
};

export interface DomainOptions {
  dataDir: string;
  /** DIARY_FLY_DOMAIN_TOKEN; absent = key 'missing'. Only its presence is used here. */
  token?: string;
  /** True when DIARY_FLY_DOMAIN_TOKEN is set but cannot be a key (`parseFlyApiToken`): key 'invalid'. */
  tokenInvalid?: boolean;
  /** FLY_APP_NAME (valid); absent = the server does not run on Fly.io (`onFly` false). */
  app?: string;
  /** The server's own public host and the DIARY_EXTRA_HOSTS names: never connected as a domain ('ours'). */
  publicHost: string;
  extraHosts?: readonly string[];
  /** The Mail card's service: the notice e-mails. */
  mail: DownloadsMailer;
  /** The Fly.io certificate client (hosted/fly-certs.ts; tests: a fake). Absent = no transport: no call is made. */
  client?: FlyCertsClient;
  /** Clock of the throttles, the states and the times (tests). */
  now?: () => number;
  /** Log line sink (default: stderr). It never gets a name, the key or a text of Fly.io. */
  log?: (line: string) => void;
  /** Tests: the two values only the recorded answers give (defaults: DOMAIN_CAA_ERROR_CODE, DOMAIN_CLOUDFLARE_PROVIDER). */
  caaErrorCode?: string | null;
  cloudflareProvider?: string | null;
}

/** What domain.json holds. */
interface StoredDomain {
  version: 1;
  domain: string;
  www: boolean;
  addedAt: string;
}

/** One name of the connected domain, as it is held in memory. */
interface NameState {
  name: string;
  /** The domain itself (not its www name). */
  bare: boolean;
  /** Epoch ms the name came into memory (a connect, or the start): GET's first automatic check counts from here. */
  since: number;
  /** The last answered read; null before the first one. */
  read: FlyCertRead | null;
  /** Epoch ms of the last read that was started (answered or not): the read cache. */
  readTriedAt: number | null;
  /** The last answered check; null before the first one. */
  check: FlyCertificateCheck | null;
  /** Epoch ms of the checks started in the last hour, oldest first: the budget. */
  checks: number[];
  /** Epoch ms of the last answer of Fly.io about the name (read or check): `checkedAt`. */
  answeredAt: number | null;
  /** Epoch ms a request with this name last passed the Host check. */
  reachedAt: number | null;
  /** The state at the last answer: the "ready" log line is written when it becomes ready. */
  lastState: ServerDomainState | null;
}

/** A read (Machines API) or a GraphQL call (add, check, remove). */
type FlyCall = 'read' | 'mutation';

/** The text of a small file written by the server; throws when it is bigger than MAX_DOMAIN_FILE_BYTES. */
function readSmallFile(file: string): string {
  if (fs.statSync(file).size > MAX_DOMAIN_FILE_BYTES) throw new Error('too big');
  return fs.readFileSync(file, 'utf8');
}

/** The record of a parsed domain.json, or null when it is damaged (wrong shape, wrong types, a name that is not a clean domain name). */
export function storedDomainOf(raw: unknown): StoredDomain | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const record = raw as Record<string, unknown>;
  if (record.version !== 1 || typeof record.www !== 'boolean' || typeof record.domain !== 'string' || typeof record.addedAt !== 'string') return null;
  const checked = checkDomainName(record.domain);
  if (!checked.ok || checked.name !== record.domain) return null;
  const at = Date.parse(record.addedAt);
  if (!Number.isFinite(at)) return null;
  return { version: 1, domain: checked.name, www: record.www, addedAt: new Date(at).toISOString() };
}

/** The error code of a failed file operation for a log line (EIO, ENOSPC, ...): a fixed identifier, never a path. */
function errorCodeOf(e: unknown): string {
  const code = (e as { code?: unknown } | null)?.code;
  return typeof code === 'string' && /^[A-Z][A-Z0-9_]{0,39}$/.test(code) ? code : 'error';
}

/** The tag of a failed e-mail for a log line: the catalogue key and the SMTP code only - never the text of a failure. */
function failureTagOf(e: unknown): string {
  return isSmtpError(e) ? mailFailureTag(e) : 'unexpected error';
}

const iso = (ms: number | null): string | null => (ms === null ? null : new Date(ms).toISOString());

/** A value of a DNS record as it is compared: lower case, without a trailing dot. */
const dnsValue = (value: string): string => value.trim().toLowerCase().replace(/\.$/, '');

/** The values of one kind in an answer of Fly.io: strings without white space or control characters, at most MAX_VALUES. */
function valuesOf(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const out: string[] = [];
  for (const item of raw) {
    if (typeof item !== 'string') continue;
    const value = item.trim();
    if (value && value.length <= 255 && !/[\s\u0000-\u001f\u007f]/.test(value)) out.push(value);
    if (out.length >= MAX_VALUES) break;
  }
  return out;
}

/** One value (a CNAME target) of an answer of Fly.io, or null. */
function valueOf(raw: unknown): string | null {
  return typeof raw === 'string' ? (valuesOf([raw])[0] ?? null) : null;
}

/** Fly.io's English sentence for the owner: control characters as spaces, at most FLY_TEXT_MAX characters; null when empty. */
function flyTextOf(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const text = raw.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim();
  return text ? text.slice(0, FLY_TEXT_MAX) : null;
}

/** The read as this file keeps it, or null when the answer is not one (it counts as an answer that could not be read). */
function readOf(answer: unknown): FlyCertRead | null {
  if (!answer || typeof answer !== 'object') return null;
  const a = answer as { found?: unknown; certificate?: unknown };
  if (a.found === false) return { found: false };
  if (a.found !== true || !a.certificate || typeof a.certificate !== 'object') return null;
  const c = a.certificate as Record<string, unknown>;
  if (!Array.isArray(c.certificates)) return null;
  const requirements = (c.dns_requirements && typeof c.dns_requirements === 'object' ? c.dns_requirements : {}) as Record<string, unknown>;
  const certificate: FlyCertificateDetail = {
    certificates: c.certificates.filter((x): x is { status: string } => !!x && typeof x === 'object' && typeof (x as { status?: unknown }).status === 'string').map((x) => ({ status: x.status })),
    rate_limited_until: typeof c.rate_limited_until === 'string' ? c.rate_limited_until : null,
    validation_errors: (Array.isArray(c.validation_errors) ? c.validation_errors : [])
      .filter((x): x is { code: unknown; message: unknown } => !!x && typeof x === 'object')
      .map((x) => ({ code: typeof x.code === 'string' ? x.code : '', message: typeof x.message === 'string' ? x.message : '' })),
    dns_requirements: { a: valuesOf(requirements.a), aaaa: valuesOf(requirements.aaaa), cname: valueOf(requirements.cname) },
  };
  return { found: true, certificate };
}

/** The check as this file keeps it, or null when the answer is not one. */
function checkOf(answer: unknown): FlyCertificateCheck | null {
  if (!answer || typeof answer !== 'object') return null;
  const a = answer as Record<string, unknown>;
  if (typeof a.isApex !== 'boolean') return null;
  return {
    isApex: a.isApex,
    aRecords: valuesOf(a.aRecords),
    aaaaRecords: valuesOf(a.aaaaRecords),
    cnameRecords: valuesOf(a.cnameRecords),
    dnsProvider: typeof a.dnsProvider === 'string' && a.dnsProvider.trim() ? a.dnsProvider.trim().slice(0, 100) : null,
  };
}

export function createDomainController(opts: DomainOptions): DomainController {
  const now = opts.now ?? Date.now;
  const sink = opts.log ?? ((line: string) => console.error(`[diary-server] ${line}`));
  const say = (line: string): void => {
    try {
      sink(`domain: ${line}`);
    } catch {
      /* a log that cannot be written is no reason to fail a request */
    }
  };
  const client = opts.client ?? NO_TRANSPORT;
  const hasToken = typeof opts.token === 'string' && opts.token !== '';
  const tokenInvalid = opts.tokenInvalid === true;
  const onFly = typeof opts.app === 'string' && opts.app !== '';
  const caaCode = opts.caaErrorCode === undefined ? DOMAIN_CAA_ERROR_CODE : opts.caaErrorCode;
  const cloudflare = opts.cloudflareProvider === undefined ? DOMAIN_CLOUDFLARE_PROVIDER : opts.cloudflareProvider;
  /** The server's own names: refused as a domain ('ours'). */
  const ours: readonly string[] = [opts.publicHost, ...(opts.extraHosts ?? [])];
  /**
   * True when a domain - the name itself, or its www name when www is asked for - is one of the server's own names.
   * Each of its names becomes a live name, which serves the website only (design C.7), so the public host or a
   * DIARY_EXTRA_HOSTS name among them would lose the web version and the API there.
   */
  const ownName = (domain: string, www: boolean): boolean => isOurName(domain, ours) || (www && isOurName(`www.${domain}`, ours));
  const siteDataDir = path.join(path.resolve(opts.dataDir), SITE_DATA_DIR);
  const file = path.join(siteDataDir, DOMAIN_FILE);

  /** The connected domain (domain.json as read or written), or null. */
  let current: StoredDomain | null = null;
  /** Its names: the domain first, then www. */
  let names: NameState[] = [];
  /** `liveNames()`: built when the domain changes, never per request. */
  let live: readonly string[] = Object.freeze([]);
  /** Fly.io refused the key (401 or 403): no Fly.io call until the server starts again. */
  let keyRefused = false;
  /** Fly.io at the last call. */
  let fly: ServerDomain['fly'] = 'ok';
  /**
   * A GraphQL call (add, check, remove) answered in a way this server does not understand. The view says 'changed'
   * until one of them answers again, whatever the reads say: when Fly.io ends the mutations, the reads still work, and
   * the card must still say so (design C.4, C.13).
   */
  let mutationChanged = false;
  /** A connect or a remove is running. */
  let busy = false;
  /** The Fly.io call in flight per name. */
  const inflight = new Map<string, Promise<unknown>>();

  if (onFly && tokenInvalid) say('key invalid');
  else if (onFly && !hasToken) say('key missing');

  const nameState = (name: string, bare: boolean, since: number): NameState => ({
    name,
    bare,
    since,
    read: null,
    readTriedAt: null,
    check: null,
    checks: [],
    answeredAt: null,
    reachedAt: null,
    lastState: null,
  });

  /** Puts `record` in force (or none): its names, the live names. */
  const useDomain = (record: StoredDomain | null): void => {
    current = record;
    const since = now();
    names = record ? [nameState(record.domain, true, since), ...(record.www ? [nameState(`www.${record.domain}`, false, since)] : [])] : [];
    live = Object.freeze(names.map((n) => n.name));
  };

  // The file ------------------------------------------------------------------------------------------------

  const load = (): void => {
    if (!fs.existsSync(file)) return;
    let record: StoredDomain | null = null;
    try {
      record = storedDomainOf(JSON.parse(readSmallFile(file)));
    } catch {
      record = null;
    }
    if (!record) {
      say('file ignored (damaged)');
      return;
    }
    if (ownName(record.domain, record.www)) {
      // A name of this server since the connect (DIARY_EXTRA_HOSTS set to it, an older data folder): a connect refuses
      // it, so it is not put in force either. The file stays; connecting a domain replaces it.
      say('file ignored (a name of this server)');
      return;
    }
    useDomain(record);
  };

  /** Writes domain.json atomically (a new temporary file with mode 0600, fsync, rename); throws when it fails. */
  const writeFile = (record: StoredDomain): void => {
    fs.mkdirSync(siteDataDir, { recursive: true });
    const tmp = `${file}.tmp`;
    try {
      fs.rmSync(tmp, { force: true });
      const fd = fs.openSync(tmp, 'w', 0o600);
      try {
        fs.writeSync(fd, `${JSON.stringify(record, null, 2)}\n`, null, 'utf8');
        fs.fsyncSync(fd);
      } finally {
        fs.closeSync(fd);
      }
      fs.renameSync(tmp, file);
    } catch (e) {
      try {
        fs.rmSync(tmp, { force: true });
      } catch {
        /* best effort: the next write removes it first */
      }
      throw e;
    }
    try {
      fs.chmodSync(file, 0o600);
    } catch {
      /* Windows development machines: permissions are ACLs there */
    }
  };

  load();

  // The state of a name ---------------------------------------------------------------------------------------

  const bareOf = (): NameState | undefined => names.find((n) => n.bare);
  /** `dns_requirements` of a name's own read, else of the bare name's; null when neither was read. */
  const requirementsOf = (n: NameState): FlyDnsRequirements | null => {
    if (n.read?.found) return n.read.certificate.dns_requirements;
    const bare = bareOf();
    return bare?.read?.found ? bare.read.certificate.dns_requirements : null;
  };

  const stateOf = (n: NameState, t: number): Pick<ServerDomainName, 'state' | 'until' | 'problem' | 'flyText'> => {
    const none = { until: null, problem: null, flyText: null };
    const detail = n.read?.found ? n.read.certificate : null;
    if (detail?.certificates.some((c) => c.status.trim().toLowerCase() === 'active')) return { state: 'ready', ...none };
    const limited = detail?.rate_limited_until ? Date.parse(detail.rate_limited_until) : NaN;
    if (Number.isFinite(limited) && limited > t) return { state: 'rateLimited', ...none, until: iso(limited) };
    if (n.read && !n.read.found) return { state: 'notAtFly', ...none };
    const check = n.check;
    if (n.bare && check?.isApex === false) return { state: 'notApex', ...none };
    const errors = (detail?.validation_errors ?? []).filter((e) => e.code !== DOMAIN_AAAA_ERROR_CODE);
    if (errors.length) {
      if (caaCode !== null && errors.some((e) => e.code === caaCode)) return { state: 'flyProblem', until: null, problem: 'caa', flyText: null };
      return { state: 'flyProblem', until: null, problem: 'other', flyText: flyTextOf(errors[0].message) };
    }
    if (!check || (!check.aRecords.length && !check.aaaaRecords.length && !check.cnameRecords.length)) return { state: 'waitingDns', ...none };
    const required = requirementsOf(n);
    if (required) {
      const a = new Set(required.a.map(dnsValue));
      const aaaa = new Set(required.aaaa.map(dnsValue));
      const cname = required.cname ? dnsValue(required.cname) : null;
      const elsewhere =
        check.aRecords.some((v) => !a.has(dnsValue(v))) || check.aaaaRecords.some((v) => !aaaa.has(dnsValue(v))) || check.cnameRecords.some((v) => dnsValue(v) !== cname);
      if (elsewhere) {
        const proxied = cloudflare !== null && check.dnsProvider !== null && check.dnsProvider.toLowerCase() === cloudflare.toLowerCase();
        return { state: proxied ? 'proxied' : 'wrongAddress', ...none };
      }
    }
    if (n.bare && check.aRecords.length && !check.aaaaRecords.length) return { state: 'missingAaaa', ...none };
    const added = current ? Date.parse(current.addedAt) : t;
    return { state: t - added > STALLED_MS ? 'stalled' : 'issuing', ...none };
  };

  const isReady = (n: NameState): boolean => stateOf(n, now()).state === 'ready';

  /** The records a name needs at Cloudflare, from `dns_requirements` of the bare name's read (design C.8). */
  const recordsOf = (n: NameState): ServerDomainRecord[] => {
    const bare = bareOf();
    const required = bare?.read?.found ? bare.read.certificate.dns_requirements : null;
    if (!required) return [];
    const at = n.bare ? '@' : 'www';
    if (!n.bare && required.cname) return [{ type: 'CNAME', name: 'www', value: required.cname.replace(/\.$/, '') }];
    return [...required.a.map((value): ServerDomainRecord => ({ type: 'A', name: at, value })), ...required.aaaa.map((value): ServerDomainRecord => ({ type: 'AAAA', name: at, value }))];
  };

  /** Epoch ms from which a name may be checked again (the budget); at or before now = now. */
  const nextCheckTime = (n: NameState, t: number): number => {
    while (n.checks.length && (t - n.checks[0] >= HOUR_MS || n.checks[0] > t)) n.checks.shift();
    if (!n.checks.length) return 0;
    let at = n.checks[n.checks.length - 1] + CHECK_MIN_MS;
    if (n.checks.length >= DOMAIN_CHECKS_PER_HOUR) at = Math.max(at, n.checks[n.checks.length - DOMAIN_CHECKS_PER_HOUR] + HOUR_MS);
    return at;
  };

  const nameView = (n: NameState, t: number): ServerDomainName => {
    const s = stateOf(n, t);
    const next = nextCheckTime(n, t);
    return {
      name: n.name,
      state: s.state,
      records: recordsOf(n),
      checkedAt: iso(n.answeredAt),
      nextCheckAt: s.state !== 'ready' && s.state !== 'notAtFly' && next > t ? iso(next) : null,
      until: s.until,
      problem: s.problem,
      flyText: s.flyText,
      reachedAt: iso(n.reachedAt),
    };
  };

  const keyState = (): ServerDomain['key'] => (tokenInvalid ? 'invalid' : !hasToken ? 'missing' : keyRefused ? 'refused' : 'ready');

  /** `fly` of the view. */
  const flyView = (): ServerDomain['fly'] => (mutationChanged ? 'changed' : fly);

  const snapshot = (ownerEmail: string): ServerDomain => {
    const t = now();
    return {
      key: keyState(),
      onFly,
      fly: flyView(),
      domain: current?.domain ?? null,
      www: current?.www ?? false,
      addedAt: current?.addedAt ?? null,
      names: names.map((n) => nameView(n, t)),
      email: !opts.mail.ready() ? 'notConfigured' : ownerEmail ? 'ready' : 'noAddress',
    };
  };

  // Fly.io -------------------------------------------------------------------------------------------------------

  /** A call may be made: on Fly.io with a usable key that Fly.io has not refused. */
  const canCall = (): boolean => onFly && hasToken && !tokenInvalid && !keyRefused;

  /** Fly.io answered (also "not found" or a refusal of the request). */
  const answered = (call: FlyCall): void => {
    fly = 'ok';
    if (call === 'mutation') mutationChanged = false;
  };

  /** An answer this server does not understand; the log line once per change of the view. */
  const notUnderstood = (call: FlyCall): void => {
    const before = flyView();
    fly = 'changed';
    if (call === 'mutation') mutationChanged = true;
    if (before !== 'changed') say('Fly answered in an unknown way');
  };

  const noAnswer = (kind: FlyErrorKind): boolean => kind === 'unavailable' || kind === 'timeout' || kind === 'network';

  /** What a failed call says about the key and about Fly.io; each log line once per change. */
  const failed = (kind: FlyErrorKind, call: FlyCall): void => {
    if (kind === 'unauthorized') {
      if (!keyRefused) say('Fly refused the key');
      keyRefused = true;
    } else if (noAnswer(kind)) {
      fly = 'unavailable';
    } else if (kind === 'bad-answer') {
      notUnderstood(call);
    } else {
      answered(call);
    }
  };

  /** The "ready" line, once per name and change. */
  const noteState = (n: NameState): void => {
    const state = stateOf(n, now()).state;
    if (state === 'ready' && n.lastState !== 'ready') say('ready');
    n.lastState = state;
  };

  /** Runs `call` as the one Fly.io call of `name`: it waits for a call in flight first. */
  const exclusive = async <T>(name: string, call: () => Promise<T>): Promise<T> => {
    for (let running = inflight.get(name); running; running = inflight.get(name)) await running.catch(() => undefined);
    const p = call();
    inflight.set(name, p);
    try {
      return await p;
    } finally {
      if (inflight.get(name) === p) inflight.delete(name);
    }
  };

  /** Reads the certificate of `n` at Fly.io; null when Fly.io answered ("not found" included), else the kind of the failure. */
  const doRead = async (n: NameState): Promise<FlyErrorKind | null> => {
    n.readTriedAt = now();
    try {
      const read = readOf(await client.read(n.name));
      if (!read) {
        failed('bad-answer', 'read');
        return 'bad-answer';
      }
      n.read = read;
      n.answeredAt = now();
      answered('read');
      return null;
    } catch (e) {
      const kind = flyErrorKindOf(e);
      if (kind !== 'not-found') {
        failed(kind, 'read');
        return kind;
      }
      n.read = { found: false };
      n.answeredAt = now();
      answered('read');
      return null;
    } finally {
      noteState(n);
    }
  };

  /** Checks `n` at Fly.io (counted in its budget); null when the check was answered, else the kind of the failure. */
  const doCheck = async (n: NameState): Promise<FlyErrorKind | null> => {
    n.checks.push(now());
    try {
      const check = checkOf(await client.check(n.name));
      if (!check) {
        failed('bad-answer', 'mutation');
        say('check failed (bad-answer)');
        return 'bad-answer';
      }
      n.check = check;
      n.answeredAt = now();
      answered('mutation');
      say('checked');
      return null;
    } catch (e) {
      const kind = flyErrorKindOf(e);
      failed(kind, 'mutation');
      say(`check failed (${kind})`);
      return kind;
    } finally {
      noteState(n);
    }
  };

  /** Adds the certificate of `name` at Fly.io; null when it was added, else the kind of the failure. */
  const doAdd = async (name: string): Promise<FlyErrorKind | null> => {
    try {
      await client.add(name);
      answered('mutation');
      say('certificate added');
      return null;
    } catch (e) {
      const kind = flyErrorKindOf(e);
      failed(kind, 'mutation');
      say(`certificate not added (${kind})`);
      return kind;
    }
  };

  /** Deletes the certificate of `name` at Fly.io; null when it is gone ("not found" included), else the kind of the failure. */
  const doRemove = async (name: string): Promise<FlyErrorKind | null> => {
    try {
      await client.remove(name);
      answered('mutation');
      return null;
    } catch (e) {
      const kind = flyErrorKindOf(e);
      if (kind === 'not-found') {
        answered('mutation');
        return null;
      }
      failed(kind, 'mutation');
      say(`removal at Fly failed (${kind})`);
      return kind;
    }
  };

  /** The refusal of a connect whose first certificate Fly.io did not add (nothing was saved). */
  const addError = (kind: FlyErrorKind): ApiError => {
    if (kind === 'unauthorized') return domainKeyRefused();
    if (noAnswer(kind)) return domainFlyUnavailable();
    if (kind === 'bad-answer') return domainFlyChanged();
    return domainFlyRefused();
  };

  /** The name still belongs to the connected domain and no connect or remove runs: a new Fly.io call about it may start. */
  const mayAsk = (n: NameState): boolean => !busy && names.includes(n) && canCall();

  /** The read of `n` is older than the read cache (or there is none). */
  const readStale = (n: NameState, t: number): boolean => n.readTriedAt === null || t - n.readTriedAt >= READ_CACHE_MS || t < n.readTriedAt;

  /**
   * GET's automatic check of `n` is due: it is not ready, Fly.io knows it (a name that is 'notAtFly' is added again by
   * "check", never checked), its last check - or the moment it came into memory - is DOMAIN_AUTO_CHECK_MINUTES old,
   * and the hour's budget allows one more.
   */
  const autoCheckDue = (n: NameState, t: number): boolean => {
    const state = stateOf(n, t).state;
    if (state === 'ready' || state === 'notAtFly') return false;
    const lastCheck = n.checks.length ? n.checks[n.checks.length - 1] : n.since;
    return (t - lastCheck >= AUTO_CHECK_MS || t < lastCheck) && nextCheckTime(n, t) <= t;
  };

  /**
   * GET: a name that is not ready is read when its read is old, then checked when its automatic check is due - not
   * right after a read that Fly.io did not answer, which would only spend the budget.
   */
  const refreshForView = async (n: NameState): Promise<void> => {
    const running = inflight.get(n.name);
    if (running) {
      // One call in flight per name: wait for it and use its answer.
      await running.catch(() => undefined);
      return;
    }
    const t = now();
    if (isReady(n)) return;
    const readDue = readStale(n, t);
    if (!readDue && !autoCheckDue(n, t)) return;
    await exclusive(n.name, async () => {
      const failure = readDue ? await doRead(n) : null;
      if (failure !== null && noAnswer(failure)) return;
      if (mayAsk(n) && autoCheckDue(n, now())) await doCheck(n);
    });
  };

  // The e-mails -------------------------------------------------------------------------------------------------

  /** The notice of a connect or a remove: to the owner's account address only. */
  const notify = async (kind: DomainEmailKind, domain: string, notice: DownloadNotice, at: number): Promise<ServerDownloadEmail> => {
    if (!opts.mail.ready()) return 'notConfigured';
    if (!notice.to) return 'noAddress';
    try {
      await opts.mail.send(domainChangedEmail(notice.locale, { to: notice.to, firstName: notice.firstName, kind, domain, at: new Date(at).toISOString() }));
      return 'sent';
    } catch (e) {
      say(`the e-mail about it was not sent (${failureTagOf(e)})`);
      return 'failed';
    }
  };

  // The controller ------------------------------------------------------------------------------------------------

  const assertCanConnect = (): void => {
    if (tokenInvalid || !hasToken) throw domainNoKey();
    if (keyRefused) throw domainKeyRefused();
    if (!onFly) throw domainNotOnFly();
    if (current) throw domainAlready();
    if (busy) throw domainBusy();
  };

  const assertCanRemove = (): void => {
    if (!current) throw domainNone();
    if (busy) throw domainBusy();
  };

  return {
    liveNames: () => live,

    reached(host) {
      const n = names.find((x) => x.name === host);
      if (!n) return;
      const t = now();
      if (n.reachedAt === null || t - n.reachedAt >= MINUTE_MS || t < n.reachedAt) n.reachedAt = t;
    },

    async view(ownerEmail) {
      if (!busy && canCall()) await Promise.all(names.map((n) => refreshForView(n)));
      return snapshot(ownerEmail);
    },

    checkConnect(domain, www) {
      const checked = checkDomainName(domain, ours);
      if (!checked.ok) throw domainNameError(checked.reason);
      // The www name is connected and becomes a live name too: it is checked against the server's own names as well.
      if (ownName(checked.name, www)) throw domainNameError('ours');
      assertCanConnect();
      return { domain: checked.name, www };
    },

    async connect(plan: DomainConnectPlan, notice) {
      // Checked again after the password, and claimed in the same synchronous step: of two connects only one works.
      assertCanConnect();
      busy = true;
      try {
        const failure = await exclusive(plan.domain, () => doAdd(plan.domain));
        if (failure) throw addError(failure);
        const at = now();
        const record: StoredDomain = { version: 1, domain: plan.domain, www: plan.www, addedAt: new Date(at).toISOString() };
        try {
          writeFile(record);
        } catch (e) {
          say(`could not be saved (${errorCodeOf(e)})`);
          // Not connected after all: its certificate goes again (one try).
          await exclusive(plan.domain, () => doRemove(plan.domain));
          throw domainFailed();
        }
        let wwwFailed = false;
        if (plan.www) wwwFailed = (await exclusive(`www.${plan.domain}`, () => doAdd(`www.${plan.domain}`))) !== null;
        useDomain(record);
        const www = names.find((n) => !n.bare);
        if (www && wwwFailed) {
          www.read = { found: false };
          www.lastState = 'notAtFly';
        }
        say(`connected (www: ${plan.www ? 'yes' : 'no'})`);
        // One read per name (best effort): the records and the states of the answer.
        if (canCall()) await Promise.all(names.map((n) => exclusive(n.name, () => doRead(n))));
        const email = await notify('connected', plan.domain, notice, at);
        return { domain: snapshot(notice.to), email };
      } finally {
        busy = false;
      }
    },

    async check(ownerEmail) {
      if (!current) throw domainNone();
      await Promise.all(
        names.map(async (n) => {
          if (!mayAsk(n) || isReady(n)) return;
          // After a call in flight of the same name, as its own call (never a second call at the same time).
          await exclusive(n.name, async () => {
            if (!mayAsk(n) || isReady(n)) return;
            const t = now();
            if (stateOf(n, t).state === 'notAtFly') {
              // Fly.io does not know the name (its add failed at connect, or it was deleted there): add it again, once.
              if ((await doAdd(n.name)) === null && mayAsk(n)) await doRead(n);
            } else if (nextCheckTime(n, t) <= t) {
              // Then a fresh read for the states of the answer - not after a check Fly.io did not answer at all.
              const failure = await doCheck(n);
              if ((failure === null || !noAnswer(failure)) && mayAsk(n) && !isReady(n)) await doRead(n);
            } else if (readStale(n, t)) {
              // The budget is spent: the card shows `nextCheckAt`; a fresh read still tells it what Fly.io knows now.
              await doRead(n);
            }
          });
        }),
      );
      return { domain: snapshot(ownerEmail), email: null };
    },

    checkRemove() {
      assertCanRemove();
    },

    async remove(notice) {
      assertCanRemove();
      busy = true;
      try {
        const removed = current as StoredDomain;
        // A failure of Fly.io keeps the view off 'ok' at the end, also when a later call worked: the card then says
        // that the certificates may still be at Fly.io (`removedFlyKept`). A refusal of a deletion is an answer this
        // server does not understand for it.
        let worst: ServerDomain['fly'] | null = null;
        for (const n of names) {
          if (!canCall()) continue;
          const kind = await exclusive(n.name, () => doRemove(n.name));
          if (kind !== null && noAnswer(kind)) worst = worst ?? 'unavailable';
          else if (kind === 'refused' || kind === 'bad-answer') worst = 'changed';
        }
        if (worst === 'changed') notUnderstood('mutation');
        else if (worst === 'unavailable' && fly === 'ok') fly = 'unavailable';
        // The local part always happens: the owner wants the domain gone.
        try {
          fs.rmSync(file, { force: true });
        } catch (e) {
          say(`could not be saved (${errorCodeOf(e)})`);
        }
        useDomain(null);
        say('removed');
        const email = await notify('removed', removed.domain, notice, now());
        return { domain: snapshot(notice.to), email };
      } finally {
        busy = false;
      }
    },
  };
}
