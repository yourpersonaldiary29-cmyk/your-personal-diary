/**
 * The Fly.io certificate client of the Domain card (docs/server-tasks/OWNER-PAGE.md part C.4 and C.5) - hosted mode
 * only: only the hosted composition (hosted.ts) builds it, with the domain key (DIARY_FLY_DOMAIN_TOKEN) and the app
 * (FLY_APP_NAME), and hosted/site-domain.ts uses it through `FlyCertsClient` (hosted/types.ts). The desktop sidecar
 * and the Android core never import it (mobile/core/alias-plugin.ts lists it as Node-only).
 *
 * Two endpoints of Fly.io, each as narrow as it can be:
 *   - the three changes go to Fly.io's GraphQL endpoint, FLY_GRAPHQL_URL, with POST only - the second Fly.io host of a
 *     hosted server (api.fly.io, path /graphql). scripts/check-no-network.mjs lets exactly this file name it, in that
 *     one constant, load node:https and make exactly one https.request, of the form
 *     `https.request(new URL(FLY_GRAPHQL_URL), { method: 'POST', headers, agent: false }, ...)`. The domain key is cut
 *     down to these three mutations (scripts/hosted/set-domain-key.ps1); for everything else it is read only.
 *   - the read of a certificate goes to the Machines API through fly-volume's own transport (`nodeFlyHttp`, which
 *     refuses everything but GET, POST and PUT under its /v1/apps/): GET /apps/{app}/certificates/{name}. This file
 *     builds that URL from FLY_API_BASE and never spells that host.
 *
 * The calls - nothing else exists here:
 *   read    GET  /apps/{app}/certificates/{name}              the CertificateDetail; 404 = Fly.io does not know the name
 *   add     POST addCertificate(appId, hostname)              a name Fly.io already has counts as added (see below)
 *   check   POST checkCertificate(input: { appId, hostname })  what Fly.io finds in DNS for the name now
 *   remove  POST deleteCertificate(appId, hostname)
 * The three documents are constants: the operations and arguments of Fly.io's own Go client (fly-go) and of the
 * documents the staging probes sent (K1, 2026-12-12), cut down to the fields the controller uses - the check's isApex
 * and the records it found, with dnsProvider - and the certificate's own name, which every answer must repeat. Every
 * field they ask for is one the probes asked for and Fly.io answered. The variables are the app (FLY_APP_RE) and a name
 * that passed checkDomainName (shared/domain-name.ts); the text of a document never comes from outside. A read may take
 * FLY_CERTS_TIMEOUTS.read and a change FLY_CERTS_TIMEOUTS.mutation - enforced here whatever the transport does - and at
 * most 1 MiB of an answer is read. A change is never sent twice: when its answer is lost, the caller learns 'timeout'
 * or 'network' and decides.
 *
 * Errors are FlyApiError with a FlyErrorKind (fly-volume.ts):
 *   - HTTP 401 or 403 -> 'unauthorized'; 5xx -> 'unavailable'; no answer in time -> 'timeout'; no connection, or an
 *     answer over 1 MiB -> 'network' (as fly-volume); a 404 of the GraphQL endpoint -> 'bad-answer' (it is gone);
 *   - GraphQL errors (`errors[]`, with HTTP 200 as well): by their code first - extensions.code UNAUTHORIZED ->
 *     'unauthorized' and NOT_FOUND -> 'not-found', as recorded ("Not authorized to manage this app.", "Could not find
 *     AppCertificate") - and only without one of these codes by the English message: "not authorized" or
 *     "unauthorized" -> 'unauthorized', "not found" or "could not find" -> 'not-found', an unknown field, type or
 *     argument -> 'bad-answer', anything else -> 'refused'. Of several errors, the first kind in that order wins
 *     (unauthorized, bad-answer, refused, not-found);
 *   - an answer of another shape (not JSON, no certificate of the name, no isApex in a check) -> 'bad-answer';
 *   - the read: 404 -> `{ found: false }` (Fly.io looks the name up before it checks the key, so a name it does not know
 *     is "not found" whatever the key); 401 or 403 -> 'unauthorized'; 5xx -> 'unavailable'; another status ->
 *     'refused', or 'unauthorized' when its text says so.
 * "Already exists": that answer was not recorded, so no text of it is recognised. Instead, an add that failed with any
 * kind but 'unauthorized', 'timeout', 'network' or 'unavailable' reads the name: when Fly.io has its certificate, the
 * add counts as done; otherwise it fails with its own kind - unless that read is refused (401 or 403, 'unauthorized'),
 * which then fails the add as the read's own 'unauthorized'.
 *
 * The token, Fly.io's answers and Fly.io's texts are never part of an error and never logged: an error carries the
 * call's name, a kind and the HTTP status only. This file writes no log line.
 */
import https from 'node:https';
import { FLY_API_BASE, FLY_APP_RE, FlyApiError, flyAuthorization, nodeFlyHttp, type FlyErrorKind, type FlyHttp, type FlyHttpResponse } from './fly-volume';
import type { FlyCertificateCheck, FlyCertificateDetail, FlyCertRead, FlyCertsClient } from './types';

/** The one GraphQL endpoint of Fly.io - the only URL literal of this file. */
export const FLY_GRAPHQL_URL = 'https://api.fly.io/graphql';

/** Milliseconds a call may take: the read of a certificate, and a change (add, check, remove). */
export const FLY_CERTS_TIMEOUTS: Readonly<{ read: number; mutation: number }> = Object.freeze({ read: 15_000, mutation: 30_000 });

/** Largest answer read (an answer to these documents, or a read, is a few hundred bytes to about 2 KB), as fly-volume. */
const MAX_ANSWER_BYTES = 1024 * 1024;

/**
 * The documents, each on one line (the audit reads `hostname: $hostname` only inside such a literal). The add and the
 * delete need nothing but the certificate's name (the controller reads the name right after an add); the check asks for
 * what the card's states come from (design C.8). A field Fly.io removes breaks only the document that asks for it, so
 * none asks for more.
 */
export const ADD_CERTIFICATE_DOCUMENT = 'mutation($appId: ID!, $hostname: String!) { addCertificate(appId: $appId, hostname: $hostname) { certificate { hostname } } }';
export const CHECK_CERTIFICATE_DOCUMENT = 'mutation($input: CheckCertificateInput!) { checkCertificate(input: $input) { certificate { hostname isApex } check { aRecords aaaaRecords cnameRecords dnsProvider } } }';
export const DELETE_CERTIFICATE_DOCUMENT = 'mutation($appId: ID!, $hostname: String!) { deleteCertificate(appId: $appId, hostname: $hostname) { certificate { hostname } } }';

/** One request to the GraphQL endpoint as the transport gets it: the headers (Authorization included) and the JSON body. */
export interface FlyGraphqlRequest {
  headers: Record<string, string>;
  body: string;
  timeoutMs: number;
}

/** Carries one request to the GraphQL endpoint: always a POST to FLY_GRAPHQL_URL. The server's is `nodeFlyGraphql`; tests inject a fake. */
export type FlyGraphql = (req: FlyGraphqlRequest) => Promise<FlyHttpResponse>;

/** "No answer in time", of this file's transport or of the client's own timer (the kind 'timeout'). */
class FlyCertsTimeout extends Error {
  constructor() {
    super('no answer in time');
    this.name = 'FlyCertsTimeout';
  }
}

/** True for a "no answer in time" of this file, or of fly-volume's transport (its error is named FlyTimeout). */
function isTimeout(e: unknown): boolean {
  return e instanceof FlyCertsTimeout || (e instanceof Error && e.name === 'FlyTimeout');
}

/**
 * The transport of a running server: node:https to the GraphQL endpoint - POST only, one connection per request, the
 * certificate checked, at most 1 MiB read. The URL, the method and the headers are fixed here; the caller gives the key
 * (its Authorization header) and the body only - no other header of the caller is sent (a Host header would also pick
 * the name the TLS certificate is checked for).
 */
export const nodeFlyGraphql: FlyGraphql = (req) =>
  new Promise<FlyHttpResponse>((resolve, reject) => {
    let settled = false;
    let timer: NodeJS.Timeout | undefined;
    const done = (err: Error | null, value?: FlyHttpResponse): void => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (err) reject(err);
      else resolve(value as FlyHttpResponse);
    };
    const authorization = req.headers.Authorization;
    const headers: Record<string, string> = {
      'User-Agent': 'YourPersonalDiary',
      ...(typeof authorization === 'string' ? { Authorization: authorization } : {}),
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'Content-Length': String(Buffer.byteLength(req.body)),
    };
    const request = https.request(new URL(FLY_GRAPHQL_URL), { method: 'POST', headers, agent: false }, (res) => {
      const chunks: Buffer[] = [];
      let size = 0;
      res.on('data', (chunk: Buffer) => {
        size += chunk.length;
        if (size > MAX_ANSWER_BYTES) {
          request.destroy();
          done(new Error('answer too large'));
          return;
        }
        chunks.push(chunk);
      });
      res.on('end', () => done(null, { status: res.statusCode ?? 0, body: Buffer.concat(chunks).toString('utf8') }));
      res.on('error', (e) => done(e));
    });
    timer = setTimeout(() => {
      request.destroy();
      done(new FlyCertsTimeout());
    }, req.timeoutMs);
    request.on('error', (e) => done(e));
    request.write(req.body);
    request.end();
  });

export interface FlyCertsClientOptions {
  /** DIARY_FLY_DOMAIN_TOKEN (secret). */
  token: string;
  /** FLY_APP_NAME. */
  app: string;
  /** The transport of the read, to the Machines API (tests: a fake); default: fly-volume's `nodeFlyHttp`. */
  http?: FlyHttp;
  /** The transport of the changes, to the GraphQL endpoint (tests: a fake); default: `nodeFlyGraphql`. */
  graphql?: FlyGraphql;
}

/** A name as checkDomainName leaves it: lower case letters, digits and hyphens in two labels or more, at most 253 characters. */
const NAME_RE = /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;

/** An answer whose text says the key may not do this (macaroon errors read "unauthorized for ..."), as fly-volume. */
const SAYS_UNAUTHORIZED = /\bunauthori[sz]ed\b|\bnot authori[sz]ed\b|\bpermission denied\b/i;
/** A GraphQL message about a name, an app or a certificate that Fly.io does not know. */
const SAYS_NOT_FOUND = /\bnot found\b|\bcould not find\b|\bcouldn't find\b/i;
/** A GraphQL message about a field, type or argument the schema does not have (the documents no longer fit it). */
const SAYS_UNKNOWN_FIELD = /\b(?:doesn't|does not) exist on type\b|\bcannot query field\b|\b(?:isn't|is not) a defined\b|\bno such type\b|\bunknown (?:argument|field|type)\b|\bmissing required argument/i;

/** The calls that fail without a read: Fly.io refused the key, or no answer came (the add may still be on its way). */
const NO_READ_AFTER_ADD: ReadonlySet<FlyErrorKind> = new Set<FlyErrorKind>(['unauthorized', 'timeout', 'network', 'unavailable']);

/** `value` as an object (not an array), or null. */
function objectOf(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, unknown>) : null;
}

/** The JSON object of an answer's text, or null when the text is not one. */
function jsonObjectOf(text: string): Record<string, unknown> | null {
  try {
    return objectOf(JSON.parse(text));
  } catch {
    return null;
  }
}

/** The strings of a list of values (anything else is left out). */
function stringsOf(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : [];
}

/** True when `answered` is the name `asked`, compared without case and without a trailing dot. */
function sameName(answered: unknown, asked: string): boolean {
  return typeof answered === 'string' && answered.trim().toLowerCase().replace(/\.$/, '') === asked;
}

/** The kind of one GraphQL error: its code first, its English message only without a known code. */
function kindOfGraphqlError(raw: unknown): FlyErrorKind {
  const error = objectOf(raw) ?? {};
  const code = objectOf(error.extensions)?.code;
  const known = typeof code === 'string' ? code.trim().toUpperCase() : '';
  if (known === 'UNAUTHORIZED') return 'unauthorized';
  if (known === 'NOT_FOUND') return 'not-found';
  const message = typeof error.message === 'string' ? error.message : '';
  if (SAYS_UNAUTHORIZED.test(message)) return 'unauthorized';
  if (SAYS_NOT_FOUND.test(message)) return 'not-found';
  if (SAYS_UNKNOWN_FIELD.test(message)) return 'bad-answer';
  return 'refused';
}

/** The kind of a list of GraphQL errors: the first of unauthorized, bad-answer, refused and not-found that one of them has. */
function kindOfGraphqlErrors(errors: unknown[]): FlyErrorKind {
  const kinds = new Set(errors.map(kindOfGraphqlError));
  for (const kind of ['unauthorized', 'bad-answer', 'refused'] as const) if (kinds.has(kind)) return kind;
  return 'not-found';
}

/** The CertificateDetail of a read as the card keeps it (Fly.io's own field names), or null when the answer is not one. */
function detailOf(answer: Record<string, unknown> | null, name: string): FlyCertificateDetail | null {
  if (!answer || !Array.isArray(answer.certificates)) return null;
  if (answer.hostname !== undefined && !sameName(answer.hostname, name)) return null;
  const requirements = objectOf(answer.dns_requirements) ?? {};
  return {
    certificates: answer.certificates.flatMap((entry) => {
      const status = objectOf(entry)?.status;
      return typeof status === 'string' ? [{ status }] : [];
    }),
    rate_limited_until: typeof answer.rate_limited_until === 'string' ? answer.rate_limited_until : null,
    validation_errors: (Array.isArray(answer.validation_errors) ? answer.validation_errors : []).flatMap((entry) => {
      const error = objectOf(entry);
      return error ? [{ code: typeof error.code === 'string' ? error.code : '', message: typeof error.message === 'string' ? error.message : '' }] : [];
    }),
    dns_requirements: { a: stringsOf(requirements.a), aaaa: stringsOf(requirements.aaaa), cname: typeof requirements.cname === 'string' ? requirements.cname : null },
  };
}

export function createFlyCertsClient(opts: FlyCertsClientOptions): FlyCertsClient {
  if (!FLY_APP_RE.test(opts.app)) throw new Error('the Fly app name is not valid');
  if (!opts.token.trim()) throw new Error('no Fly domain key');
  const http = opts.http ?? nodeFlyHttp;
  const graphql = opts.graphql ?? nodeFlyGraphql;
  const authorization = flyAuthorization(opts.token);
  const appId = opts.app;
  const appPath = encodeURIComponent(opts.app);

  /** The name of a call, or FlyApiError 'refused' before anything is sent when it is not a clean domain name. */
  const checked = (name: unknown, call: string): string => {
    if (typeof name !== 'string' || !NAME_RE.test(name)) throw new FlyApiError('refused', 0, call);
    return name;
  };

  /** One request with its own time-out (started first): the answer, or FlyApiError 'timeout' / 'network'. */
  async function send(call: string, timeoutMs: number, request: () => Promise<FlyHttpResponse>): Promise<FlyHttpResponse> {
    let timer: NodeJS.Timeout | undefined;
    const late = new Promise<never>((_resolve, reject) => {
      timer = setTimeout(() => reject(new FlyCertsTimeout()), timeoutMs);
    });
    let res: FlyHttpResponse;
    try {
      res = await Promise.race([request(), late]);
    } catch (e) {
      throw new FlyApiError(isTimeout(e) ? 'timeout' : 'network', 0, call);
    } finally {
      clearTimeout(timer);
    }
    if (!res || typeof res.status !== 'number') throw new FlyApiError('bad-answer', 0, call);
    return res;
  }

  /** The Machines API read of the name's certificate. */
  async function readCertificate(name: string): Promise<FlyCertRead> {
    const call = 'read certificate';
    const url = `${FLY_API_BASE}/apps/${appPath}/certificates/${encodeURIComponent(checked(name, call))}`;
    const res = await send(call, FLY_CERTS_TIMEOUTS.read, () => http({ method: 'GET', url, headers: { Authorization: authorization }, timeoutMs: FLY_CERTS_TIMEOUTS.read }));
    const { status } = res;
    const text = typeof res.body === 'string' ? res.body : '';
    if (status === 404) return { found: false };
    if (status === 401 || status === 403) throw new FlyApiError('unauthorized', status, call);
    if (status >= 500) throw new FlyApiError('unavailable', status, call);
    if (status < 200 || status >= 300) throw new FlyApiError(SAYS_UNAUTHORIZED.test(text) ? 'unauthorized' : 'refused', status, call);
    const certificate = detailOf(jsonObjectOf(text), name);
    if (!certificate) throw new FlyApiError('bad-answer', status, call);
    return { found: true, certificate };
  }

  /**
   * One GraphQL change: the document with its variables. Its result (`data.<field>`) when it holds the certificate of
   * the name and no error came; otherwise FlyApiError with the kind of the status or of `errors[]`.
   */
  async function mutate(call: string, field: string, query: string, variables: Record<string, unknown>, name: string): Promise<{ result: Record<string, unknown>; status: number }> {
    const body = JSON.stringify({ query, variables });
    const res = await send(call, FLY_CERTS_TIMEOUTS.mutation, () =>
      graphql({ headers: { Authorization: authorization, 'Content-Type': 'application/json', Accept: 'application/json' }, body, timeoutMs: FLY_CERTS_TIMEOUTS.mutation }),
    );
    const { status } = res;
    const text = typeof res.body === 'string' ? res.body : '';
    if (status === 401 || status === 403) throw new FlyApiError('unauthorized', status, call);
    if (status === 404) throw new FlyApiError('bad-answer', status, call);
    if (status >= 500) throw new FlyApiError('unavailable', status, call);
    const answer = jsonObjectOf(text);
    const errors = answer?.errors;
    if (errors !== undefined && errors !== null && !(Array.isArray(errors) && errors.length === 0)) {
      throw new FlyApiError(Array.isArray(errors) ? kindOfGraphqlErrors(errors) : 'bad-answer', status, call);
    }
    if (status < 200 || status >= 300) throw new FlyApiError(SAYS_UNAUTHORIZED.test(text) ? 'unauthorized' : 'refused', status, call);
    const result = objectOf(objectOf(answer?.data)?.[field]);
    if (!result || !sameName(objectOf(result.certificate)?.hostname, name)) throw new FlyApiError('bad-answer', status, call);
    return { result, status };
  }

  return {
    read(hostname) {
      return readCertificate(hostname);
    },
    async add(hostname) {
      const call = 'add certificate';
      checked(hostname, call);
      try {
        await mutate(call, 'addCertificate', ADD_CERTIFICATE_DOCUMENT, { appId, hostname }, hostname);
      } catch (e) {
        if (!(e instanceof FlyApiError) || NO_READ_AFTER_ADD.has(e.kind)) throw e;
        // Perhaps Fly.io has the name already ("already exists" was not recorded): its own read decides. A key refused
        // for that read is refused, and that is what the controller hears - it then calls Fly.io no more (design C.6).
        const read = await readCertificate(hostname).catch((r: unknown) => {
          if (r instanceof FlyApiError && r.kind === 'unauthorized') throw r;
          return null;
        });
        if (read?.found) return;
        throw e;
      }
    },
    async check(hostname) {
      const call = 'check certificate';
      checked(hostname, call);
      const { result, status } = await mutate(call, 'checkCertificate', CHECK_CERTIFICATE_DOCUMENT, { input: { appId, hostname } }, hostname);
      const isApex = objectOf(result.certificate)?.isApex;
      const found = objectOf(result.check);
      if (typeof isApex !== 'boolean' || (result.check !== null && result.check !== undefined && !found)) throw new FlyApiError('bad-answer', status, call);
      const check: FlyCertificateCheck = {
        isApex,
        aRecords: stringsOf(found?.aRecords),
        aaaaRecords: stringsOf(found?.aaaaRecords),
        cnameRecords: stringsOf(found?.cnameRecords),
        dnsProvider: typeof found?.dnsProvider === 'string' ? found.dnsProvider : null,
      };
      return check;
    },
    async remove(hostname) {
      const call = 'delete certificate';
      checked(hostname, call);
      await mutate(call, 'deleteCertificate', DELETE_CERTIFICATE_DOCUMENT, { appId, hostname }, hostname);
    },
  };
}
