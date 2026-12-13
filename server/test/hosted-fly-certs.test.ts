/**
 * The Fly.io certificate client of the Domain card (server/src/hosted/fly-certs.ts; the owner page design C.4, C.5 and
 * F.1) against fake transports that answer with the recorded answers of the staging probes (K1, 2026-12-12). In those
 * answers the staging app's own values are replaced by documentation values - 203.0.113.10, 2001:db8::10, `abc1234`
 * for the app code, `org-example`, this test's app name - and every field name, code and English message is kept.
 * Nothing here talks to the internet: node:https is a spy that throws, except where a test gives it a fake answer to
 * check the transports themselves.
 *   - the exact requests: POST to the one URL with Authorization, Content-Type and Accept and a JSON body of a constant
 *     document and its variables; the read: GET of the certificate under /v1/apps/ through fly-volume's nodeFlyHttp;
 *   - the documents ask only for the fields the controller uses, each of them one that the recorded answers hold;
 *   - the answers: add, check, delete and read as recorded, and as cut down to the fields the documents ask for;
 *   - the kinds: NOT_FOUND and UNAUTHORIZED in errors[] with HTTP 200 (the code first, the message only without a known
 *     code), HTTP 401, 403, 404 and 5xx, answers of another shape, the Machines API's recorded refusals;
 *   - a change is sent once; the time-outs (30 s for a change, 15 s for the read), with fake timers; the 1 MiB cap;
 *   - "already exists" (no answer of it was recorded): an add that failed reads the name, and that read decides;
 *   - the token, Fly.io's answers and its texts are never part of an error.
 */
import { EventEmitter } from 'node:events';
import https from 'node:https';
import { afterEach, beforeEach, describe, expect, it, vi, type MockInstance } from 'vitest';
import {
  ADD_CERTIFICATE_DOCUMENT,
  CHECK_CERTIFICATE_DOCUMENT,
  createFlyCertsClient,
  DELETE_CERTIFICATE_DOCUMENT,
  FLY_CERTS_TIMEOUTS,
  FLY_GRAPHQL_URL,
  nodeFlyGraphql,
  type FlyCertsClientOptions,
  type FlyGraphql,
} from '../src/hosted/fly-certs';
import { FLY_API_BASE, FlyApiError, type FlyErrorKind, type FlyHttp, type FlyHttpRequest, type FlyHttpResponse } from '../src/hosted/fly-volume';
import type { FlyCertsClient } from '../src/hosted/types';

/** Fictional keys: a macaroon as `fly tokens attenuate` prints it, and a plain token. */
const TOKEN = 'FlyV1 fm2_fictionalDomainKey0123456789==,fm2_fictionalDischarge9876543210';
const PLAIN = 'fo1_fictionalPlainDomainKey0123456789';
const APP = 'diary-test-app';
/** The name of the staging probes (already under example.com). */
const NAME = 'k1probe-b5118844-a.example.com';
const READ_URL = `${FLY_API_BASE}/apps/${APP}/certificates/${NAME}`;
const AAAA_TEXT = 'No AAAA records were found for your domain';

// The recorded answers --------------------------------------------------------------------------------------------

const ADD_ANSWER = `{"data":{"addCertificate":{"certificate":{"hostname":"k1probe-b5118844-a.example.com","configured":false,"clientStatus":"Awaiting configuration","dnsValidationHostname":"_acme-challenge.k1probe-b5118844-a.example.com","dnsValidationTarget":"k1probe-b5118844-a.example.com.abc1234.flydns.net.","isApex":false,"validationErrors":[{"errorCode":"IPV6_NOT_FOUND","message":"No AAAA records were found for your domain","remediation":"Add AAAA records pointing to your app's IPv6 addresses, or add a _fly-ownership TXT record to verify domain ownership","timestamp":"2026-12-12T05:15:38Z"}]},"check":{"aRecords":[],"aaaaRecords":[],"cnameRecords":[],"dnsProvider":"cloudflare","resolvedAddresses":[]}}}}`;
const CHECK_ANSWER = `{"data":{"checkCertificate":{"certificate":{"hostname":"k1probe-b5118844-a.example.com","configured":false,"acmeDnsConfigured":false,"acmeAlpnConfigured":false,"clientStatus":"Awaiting configuration","dnsProvider":"cloudflare","dnsValidationHostname":"_acme-challenge.k1probe-b5118844-a.example.com","dnsValidationTarget":"k1probe-b5118844-a.example.com.abc1234.flydns.net.","isApex":false,"isWildcard":false,"issued":{"nodes":[]},"validationErrors":[{"errorCode":"IPV6_NOT_FOUND","message":"No AAAA records were found for your domain","remediation":"Add AAAA records pointing to your app's IPv6 addresses, or add a _fly-ownership TXT record to verify domain ownership","timestamp":"2026-12-12T05:15:39Z"}]},"check":{"aRecords":[],"aaaaRecords":[],"cnameRecords":[],"soa":"elliott.ns.cloudflare.com","dnsProvider":"cloudflare","dnsVerificationRecord":null,"resolvedAddresses":[]}}}}`;
const DELETE_ANSWER = `{"data":{"deleteCertificate":{"app":{"name":"diary-test-app"},"certificate":{"hostname":"k1probe-b5118844-a.example.com","id":"cert_fictional1"}}}}`;
const READ_ANSWER = `{"hostname":"k1probe-b5118844-a.example.com","configured":false,"acme_requested":true,"status":"Awaiting configuration","dns_provider":"cloudflare","rate_limited_until":null,"certificates":[],"validation":{"dns_configured":false,"alpn_configured":false,"http_configured":false,"ownership_txt_configured":false},"dns_requirements":{"a":["203.0.113.10"],"aaaa":["2001:db8::10"],"cname":"abc1234.diary-test-app.fly.dev","acme_challenge":{"name":"_acme-challenge.k1probe-b5118844-a.example.com","target":"k1probe-b5118844-a.example.com.abc1234.flydns.net."},"ownership":{"name":"_fly-ownership.k1probe-b5118844-a.example.com","app_value":"app-abc1234","org_value":"org-example"}},"validation_errors":[{"code":"IPV6_NOT_FOUND","message":"No AAAA records were found for your domain","remediation":"Add AAAA records pointing to your app's IPv6 addresses, or add a _fly-ownership TXT record to verify domain ownership","timestamp":"2026-12-12T05:15:38.322Z"}]}`;
/** The recorded NOT_FOUND (of deleteCertificate) and UNAUTHORIZED (of unsetSecrets, probe 3), for the field `field`. */
const notFound = (field: string): string =>
  `{"errors":[{"message":"Could not find AppCertificate","locations":[{"line":1,"column":45}],"path":["${field}"],"extensions":{"code":"NOT_FOUND"}}],"data":{"${field}":null}}`;
const unauthorized = (field: string): string =>
  `{"errors":[{"message":"Not authorized to manage this app.","locations":[{"line":1,"column":40}],"path":["${field}"],"extensions":{"code":"UNAUTHORIZED"}}],"data":{"${field}":null}}`;
/** The Machines API's recorded refusals and its "not found". */
const MACHINES = {
  notAuthorized: { status: 403, body: '{"error":"not authorized"}' },
  unauthorized: { status: 403, body: '{"error":"unauthorized"}' },
  revoked: { status: 401, body: '{"message":"Unauthorized"}' },
  notFound: { status: 404, body: '{"error":"certificate not found"}' },
};
const ok = (body: string): FlyHttpResponse => ({ status: 200, body });

// Fakes -------------------------------------------------------------------------------------------------------------

/** node:https.request: any call is a test that reached for the internet - unless the test installed `fakeHttps`. */
let internet: MockInstance;
let internetAllowed = false;
beforeEach(() => {
  internet = vi.spyOn(https, 'request').mockImplementation(() => {
    throw new Error('a test tried to reach the internet');
  });
});
afterEach(() => {
  const calls = internet.mock.calls.length;
  vi.useRealTimers();
  vi.restoreAllMocks();
  if (!internetAllowed) expect({ internet: calls }).toEqual({ internet: 0 });
  internetAllowed = false;
});

/** One change as the GraphQL transport got it, its body parsed. */
interface SentChange {
  headers: Record<string, string>;
  body: { query: string; variables: Record<string, unknown> };
  timeoutMs: number;
}

/** A GraphQL transport that records every change and answers with `answer`. */
function fakeGraphql(answer: (sent: SentChange) => FlyHttpResponse | Promise<FlyHttpResponse>) {
  const sent: SentChange[] = [];
  const graphql: FlyGraphql = async (req) => {
    const change: SentChange = { headers: { ...req.headers }, body: JSON.parse(req.body) as SentChange['body'], timeoutMs: req.timeoutMs };
    sent.push(change);
    return answer(change);
  };
  return { graphql, sent };
}

/** A Machines API transport that records every request and answers with `answer`. */
function fakeHttp(answer: (req: FlyHttpRequest) => FlyHttpResponse | Promise<FlyHttpResponse>) {
  const calls: FlyHttpRequest[] = [];
  const http: FlyHttp = async (req) => {
    calls.push({ ...req, headers: { ...req.headers } });
    return answer(req);
  };
  return { http, calls };
}

/** The field a change asks for. */
const fieldOf = (sent: SentChange): string => /\{ (\w+)\(/.exec(sent.body.query)?.[1] ?? '?';

/** A client with fake transports: by default Fly.io answers every call as recorded. */
function client(o: { graphql?: (sent: SentChange) => FlyHttpResponse | Promise<FlyHttpResponse>; http?: (req: FlyHttpRequest) => FlyHttpResponse | Promise<FlyHttpResponse>; token?: string } = {}) {
  const g = fakeGraphql(o.graphql ?? ((sent) => ok({ addCertificate: ADD_ANSWER, checkCertificate: CHECK_ANSWER, deleteCertificate: DELETE_ANSWER }[fieldOf(sent)] ?? '{}')));
  const h = fakeHttp(o.http ?? (() => ok(READ_ANSWER)));
  const options: FlyCertsClientOptions = { token: o.token ?? TOKEN, app: APP, http: h.http, graphql: g.graphql };
  return { api: createFlyCertsClient(options), sent: g.sent, reads: h.calls };
}

/** What a call ends with: 'answered', or the kind, status and call of its FlyApiError. */
async function outcomeOf(p: Promise<unknown>): Promise<string> {
  try {
    await p;
    return 'answered';
  } catch (e) {
    if (!(e instanceof FlyApiError)) throw e;
    return `${e.call}: ${e.kind}${e.status ? ` (${e.status})` : ''}`;
  }
}

const never = (): Promise<FlyHttpResponse> => new Promise<FlyHttpResponse>(() => {});

/** The fields a document asks for, as a tree (a leaf is null): its selection set without the arguments. */
type Selection = Map<string, Selection | null>;
function selectionOf(document: string): Selection {
  const tokens: string[] = document.replace(/\([^)]*\)/g, '').match(/[{}]|[A-Za-z_]\w*/g) ?? [];
  let i = tokens.indexOf('{');
  const parse = (): Selection => {
    const out: Selection = new Map();
    i += 1; // '{'
    while (tokens[i] !== '}') {
      const name = tokens[i];
      i += 1;
      out.set(name, tokens[i] === '{' ? parse() : null);
    }
    i += 1; // '}'
    return out;
  };
  return parse();
}

/** The part of `value` a selection asks for; each field asked for must be in it (the recorded answer had it). */
function pick(value: unknown, selection: Selection | null): unknown {
  if (selection === null || value === null || typeof value !== 'object') return value;
  if (Array.isArray(value)) return value.map((entry) => pick(entry, selection));
  const record = value as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const [field, below] of selection) {
    expect(Object.prototype.hasOwnProperty.call(record, field), `the recorded answer has ${field}`).toBe(true);
    out[field] = pick(record[field], below);
  }
  return out;
}

// The requests -----------------------------------------------------------------------------------------------------

describe('the requests', () => {
  it('add, check and delete: one POST each through the GraphQL transport - the constant document, its variables, the three headers, 30 seconds', async () => {
    const { api, sent, reads } = client();
    await api.add(NAME);
    await api.check(NAME);
    await api.remove(NAME);
    expect(sent.map((s) => s.body)).toEqual([
      { query: ADD_CERTIFICATE_DOCUMENT, variables: { appId: APP, hostname: NAME } },
      { query: CHECK_CERTIFICATE_DOCUMENT, variables: { input: { appId: APP, hostname: NAME } } },
      { query: DELETE_CERTIFICATE_DOCUMENT, variables: { appId: APP, hostname: NAME } },
    ]);
    for (const s of sent) {
      expect(s.headers).toEqual({ Authorization: TOKEN, 'Content-Type': 'application/json', Accept: 'application/json' });
      expect(s.timeoutMs).toBe(FLY_CERTS_TIMEOUTS.mutation);
    }
    expect(FLY_CERTS_TIMEOUTS).toEqual({ read: 15_000, mutation: 30_000 });
    expect(reads).toEqual([]);
  });

  it('the documents: exactly these three, asking only for the fields the controller uses (and the certificate\'s name)', () => {
    expect(ADD_CERTIFICATE_DOCUMENT).toBe('mutation($appId: ID!, $hostname: String!) { addCertificate(appId: $appId, hostname: $hostname) { certificate { hostname } } }');
    expect(CHECK_CERTIFICATE_DOCUMENT).toBe('mutation($input: CheckCertificateInput!) { checkCertificate(input: $input) { certificate { hostname isApex } check { aRecords aaaaRecords cnameRecords dnsProvider } } }');
    expect(DELETE_CERTIFICATE_DOCUMENT).toBe('mutation($appId: ID!, $hostname: String!) { deleteCertificate(appId: $appId, hostname: $hostname) { certificate { hostname } } }');
    expect(FLY_GRAPHQL_URL).toBe('https://api.fly.io/graphql');
  });

  it('every field a document asks for is in the recorded answer of the probes\' document, and the answer to exactly those fields carries the same results', async () => {
    const recorded = { addCertificate: ADD_ANSWER, checkCertificate: CHECK_ANSWER, deleteCertificate: DELETE_ANSWER };
    const documents = { addCertificate: ADD_CERTIFICATE_DOCUMENT, checkCertificate: CHECK_CERTIFICATE_DOCUMENT, deleteCertificate: DELETE_CERTIFICATE_DOCUMENT };
    // What Fly.io sends for the documents of this file: the recorded values of the fields they ask for, nothing more.
    const asked = Object.fromEntries(
      (Object.keys(recorded) as Array<keyof typeof recorded>).map((field) => [field, JSON.stringify({ data: pick((JSON.parse(recorded[field]) as { data: unknown }).data, selectionOf(documents[field])) })]),
    );
    expect(JSON.parse(asked.addCertificate)).toEqual({ data: { addCertificate: { certificate: { hostname: NAME } } } });
    expect(JSON.parse(asked.checkCertificate)).toEqual({
      data: { checkCertificate: { certificate: { hostname: NAME, isApex: false }, check: { aRecords: [], aaaaRecords: [], cnameRecords: [], dnsProvider: 'cloudflare' } } },
    });
    expect(JSON.parse(asked.deleteCertificate)).toEqual({ data: { deleteCertificate: { certificate: { hostname: NAME } } } });
    const { api, sent } = client({ graphql: (s) => ok(asked[fieldOf(s)] ?? '{}') });
    expect(await outcomeOf(api.add(NAME))).toBe('answered');
    expect(await api.check(NAME)).toEqual({ isApex: false, aRecords: [], aaaaRecords: [], cnameRecords: [], dnsProvider: 'cloudflare' });
    expect(await outcomeOf(api.remove(NAME))).toBe('answered');
    expect(sent.map(fieldOf)).toEqual(['addCertificate', 'checkCertificate', 'deleteCertificate']);
  });

  it('the read: one GET of the certificate under /v1/apps/ of the Machines API, with the Authorization header and 15 seconds', async () => {
    const { api, reads, sent } = client();
    await api.read(NAME);
    expect(reads).toEqual([{ method: 'GET', url: READ_URL, headers: { Authorization: TOKEN }, timeoutMs: FLY_CERTS_TIMEOUTS.read }]);
    expect(reads[0].url.startsWith('https://api.machines.dev/v1/apps/')).toBe(true);
    expect(sent).toEqual([]);
  });

  it('a "FlyV1 " macaroon is sent as it is, any other token as "Bearer <token>"', async () => {
    const plain = client({ token: PLAIN });
    await plain.api.add(NAME);
    await plain.api.read(NAME);
    expect([plain.sent[0].headers.Authorization, plain.reads[0].headers.Authorization]).toEqual([`Bearer ${PLAIN}`, `Bearer ${PLAIN}`]);
  });

  it('an app or a name that does not belong is refused before anything is sent; the client offers these four calls only', async () => {
    const { api, sent, reads } = client();
    expect(() => createFlyCertsClient({ token: TOKEN, app: 'Bad App' })).toThrow(/app name/);
    expect(() => createFlyCertsClient({ token: TOKEN, app: '../apps' })).toThrow(/app name/);
    expect(() => createFlyCertsClient({ token: '   ', app: APP })).toThrow(/key/);
    for (const name of ['', 'localhost', 'Example.com', 'example.com.', 'exa mple.com', '../x.example.com', 'x.example.com/', 'x.example.com?a=1', '-bad.example.com', `${'a'.repeat(64)}.example.com`, 'diary.example.com#x']) {
      for (const call of [api.read(name), api.add(name), api.check(name), api.remove(name)]) {
        expect({ name, outcome: (await outcomeOf(call)).replace(/^[a-z ]+: /, '') }).toEqual({ name, outcome: 'refused' });
      }
    }
    expect([sent, reads]).toEqual([[], []]);
    expect(Object.keys(api).sort()).toEqual(['add', 'check', 'read', 'remove']);
  });
});

// The recorded answers -----------------------------------------------------------------------------------------------

describe('the recorded answers', () => {
  it('add: the recorded answer is success - nothing else is sent, no read', async () => {
    const { api, sent, reads } = client();
    await expect(api.add(NAME)).resolves.toBeUndefined();
    expect([sent.length, reads.length]).toEqual([1, 0]);
  });

  it('check: the recorded answer gives isApex, the records and the provider ("cloudflare"); values found in DNS are passed on', async () => {
    expect(await client().api.check(NAME)).toEqual({ isApex: false, aRecords: [], aaaaRecords: [], cnameRecords: [], dnsProvider: 'cloudflare' });
    const found = JSON.parse(CHECK_ANSWER) as { data: { checkCertificate: { certificate: Record<string, unknown>; check: Record<string, unknown> } } };
    found.data.checkCertificate.certificate.isApex = true;
    Object.assign(found.data.checkCertificate.check, { aRecords: ['203.0.113.10', 7], aaaaRecords: ['2001:db8::10'], cnameRecords: null, dnsProvider: null });
    const api = client({ graphql: () => ok(JSON.stringify(found)) }).api;
    expect(await api.check(NAME)).toEqual({ isApex: true, aRecords: ['203.0.113.10'], aaaaRecords: ['2001:db8::10'], cnameRecords: [], dnsProvider: null });
    // A check that Fly.io could not run (null): nothing found.
    found.data.checkCertificate.check = null as unknown as Record<string, unknown>;
    expect(await api.check(NAME)).toEqual({ isApex: true, aRecords: [], aaaaRecords: [], cnameRecords: [], dnsProvider: null });
  });

  it('delete: the recorded answer is success', async () => {
    await expect(client().api.remove(NAME)).resolves.toBeUndefined();
  });

  it('read: the recorded CertificateDetail with only the fields the card uses; an issued certificate; the recorded 404 is "not found"', async () => {
    expect(await client().api.read(NAME)).toEqual({
      found: true,
      certificate: {
        certificates: [],
        rate_limited_until: null,
        validation_errors: [{ code: 'IPV6_NOT_FOUND', message: AAAA_TEXT }],
        dns_requirements: { a: ['203.0.113.10'], aaaa: ['2001:db8::10'], cname: 'abc1234.diary-test-app.fly.dev' },
      },
    });
    const issued = JSON.parse(READ_ANSWER) as Record<string, unknown>;
    Object.assign(issued, {
      certificates: [{ source: 'fly', status: 'active', created_at: '2026-12-12T06:00:00Z' }, { status: 'pending_validation' }, 'not an entry', { status: 3 }],
      rate_limited_until: '2026-12-12T07:00:00Z',
      validation_errors: [{ code: 'SOME_CODE', message: 7 }, null],
    });
    expect(await client({ http: () => ok(JSON.stringify(issued)) }).api.read(NAME)).toMatchObject({
      found: true,
      certificate: { certificates: [{ status: 'active' }, { status: 'pending_validation' }], rate_limited_until: '2026-12-12T07:00:00Z', validation_errors: [{ code: 'SOME_CODE', message: '' }] },
    });
    expect(await client({ http: () => MACHINES.notFound }).api.read(NAME)).toEqual({ found: false });
  });
});

// The error kinds --------------------------------------------------------------------------------------------------

describe('the error kinds', () => {
  it('errors[] with HTTP 200: the code first (the recorded UNAUTHORIZED and NOT_FOUND), the English message only without a known code', async () => {
    const error = (o: { code?: string; message: string }): string =>
      JSON.stringify({ errors: [{ message: o.message, path: ['deleteCertificate'], ...(o.code ? { extensions: { code: o.code } } : {}) }], data: { deleteCertificate: null } });
    const cases: Array<[string, string, FlyErrorKind]> = [
      ['the recorded UNAUTHORIZED', unauthorized('deleteCertificate'), 'unauthorized'],
      ['the recorded NOT_FOUND', notFound('deleteCertificate'), 'not-found'],
      ['NOT_FOUND although the text says "not authorized"', error({ code: 'NOT_FOUND', message: 'Not authorized to manage this app.' }), 'not-found'],
      ['UNAUTHORIZED although the text says "could not find"', error({ code: 'UNAUTHORIZED', message: 'Could not find AppCertificate' }), 'unauthorized'],
      ['a code in lower case', error({ code: 'not_found', message: 'x' }), 'not-found'],
      ['no code: "Not authorized ..."', error({ message: 'Not authorized to manage this app.' }), 'unauthorized'],
      ['no code: "unauthorized for ..."', error({ message: 'unauthorized for this operation' }), 'unauthorized'],
      ['no code: "Could not find ..."', error({ message: 'Could not find AppCertificate' }), 'not-found'],
      ['another code: an unknown field', error({ code: 'FICTIONAL_CODE', message: "Field 'deleteCertificate' doesn't exist on type 'Mutations'" }), 'bad-answer'],
      ['no code: an unknown field', error({ message: 'Cannot query field "isApex" on type "AppCertificate".' }), 'bad-answer'],
      ['no code: an unknown input type', error({ message: "CheckCertificateInput isn't a defined input type (on $input)" }), 'bad-answer'],
      ['no code: an unknown argument', error({ message: 'Unknown argument "appId" on field "deleteCertificate"' }), 'bad-answer'],
      ['no code: any other text', error({ message: 'A fictional refusal of Fly.io.' }), 'refused'],
      ['an error that is no object', JSON.stringify({ errors: ['fictional'], data: null }), 'refused'],
      ['errors that are no list', JSON.stringify({ errors: { message: 'x' }, data: null }), 'bad-answer'],
      ['NOT_FOUND and UNAUTHORIZED together', JSON.stringify({ errors: [JSON.parse(notFound('deleteCertificate')).errors[0], JSON.parse(unauthorized('deleteCertificate')).errors[0]] }), 'unauthorized'],
      ['NOT_FOUND and an unknown field together', JSON.stringify({ errors: [JSON.parse(notFound('deleteCertificate')).errors[0], { message: 'Cannot query field "x"' }] }), 'bad-answer'],
      ['NOT_FOUND and another refusal together', JSON.stringify({ errors: [JSON.parse(notFound('deleteCertificate')).errors[0], { message: 'A fictional refusal.' }] }), 'refused'],
    ];
    for (const [label, body, kind] of cases) {
      expect({ label, outcome: await outcomeOf(client({ graphql: () => ok(body) }).api.remove(NAME)) }).toEqual({ label, outcome: `delete certificate: ${kind} (200)` });
    }
    // The check the same way: the recorded NOT_FOUND of a name Fly.io does not have, and the recorded refusal.
    expect(await outcomeOf(client({ graphql: () => ok(notFound('checkCertificate')) }).api.check(NAME))).toBe('check certificate: not-found (200)');
    expect(await outcomeOf(client({ graphql: () => ok(unauthorized('checkCertificate')) }).api.check(NAME))).toBe('check certificate: unauthorized (200)');
  });

  it('the HTTP status of the GraphQL endpoint: 401 and 403 unauthorized, 404 bad-answer, 5xx unavailable, another status by its errors[] or its text; a 2xx of another shape bad-answer', async () => {
    const cases: Array<[FlyHttpResponse, FlyErrorKind]> = [
      [{ status: 401, body: '{"errors":[{"message":"You must be authenticated."}]}' }, 'unauthorized'],
      [{ status: 403, body: '' }, 'unauthorized'],
      [{ status: 403, body: notFound('deleteCertificate') }, 'unauthorized'],
      [{ status: 404, body: 'Not Found' }, 'bad-answer'],
      [{ status: 500, body: '' }, 'unavailable'],
      [{ status: 502, body: '<html>Bad Gateway</html>' }, 'unavailable'],
      [{ status: 503, body: unauthorized('deleteCertificate') }, 'unavailable'],
      [{ status: 400, body: '{"errors":[{"message":"Cannot query field \\"x\\" on type \\"Mutations\\"."}]}' }, 'bad-answer'],
      [{ status: 422, body: notFound('deleteCertificate') }, 'not-found'],
      [{ status: 422, body: '{"error":"fictional"}' }, 'refused'],
      [{ status: 429, body: '' }, 'refused'],
      [{ status: 400, body: 'unauthorized for app' }, 'unauthorized'],
      [{ status: 302, body: '' }, 'refused'],
      [ok('not json'), 'bad-answer'],
      [ok('[]'), 'bad-answer'],
      [ok('{"data":null}'), 'bad-answer'],
      [ok('{"data":{"deleteCertificate":null}}'), 'bad-answer'],
      [ok('{"data":{"deleteCertificate":{"app":{"name":"diary-test-app"}}}}'), 'bad-answer'],
      [ok('{"data":{"deleteCertificate":{"certificate":{"hostname":"other.example.com","id":"cert_x"}}}}'), 'bad-answer'],
      [ok('{"data":{"deleteCertificate":{"certificate":{"id":"cert_x"}}}}'), 'bad-answer'],
      // The name repeated in capitals or with a trailing dot is still the name; errors: [] or null are no errors.
      [ok(`{"data":{"deleteCertificate":{"certificate":{"hostname":"${NAME.toUpperCase()}.","id":"cert_x"}}}}`), 'answered' as FlyErrorKind],
      [ok(`{"errors":[],"data":{"deleteCertificate":{"certificate":{"hostname":"${NAME}","id":"cert_x"}}}}`), 'answered' as FlyErrorKind],
      [ok(`{"errors":null,"data":{"deleteCertificate":{"certificate":{"hostname":"${NAME}","id":"cert_x"}}}}`), 'answered' as FlyErrorKind],
    ];
    for (const [answer, kind] of cases) {
      const outcome = await outcomeOf(client({ graphql: () => answer }).api.remove(NAME));
      expect({ answer, outcome }).toEqual({ answer, outcome: (kind as string) === 'answered' ? 'answered' : `delete certificate: ${kind} (${answer.status})` });
    }
  });

  it('check: an answer without a boolean isApex, or with a check that is no object, is bad-answer', async () => {
    for (const change of [{ isApex: 'false' }, { isApex: null }, { isApex: undefined }]) {
      const answer = JSON.parse(CHECK_ANSWER) as { data: { checkCertificate: { certificate: Record<string, unknown>; check: unknown } } };
      Object.assign(answer.data.checkCertificate.certificate, change);
      expect(await outcomeOf(client({ graphql: () => ok(JSON.stringify(answer)) }).api.check(NAME))).toBe('check certificate: bad-answer (200)');
    }
    const answer = JSON.parse(CHECK_ANSWER) as { data: { checkCertificate: { check: unknown } } };
    answer.data.checkCertificate.check = ['not', 'an', 'object'];
    expect(await outcomeOf(client({ graphql: () => ok(JSON.stringify(answer)) }).api.check(NAME))).toBe('check certificate: bad-answer (200)');
  });

  it('the read: 404 is "not found" whatever its text or the key; the recorded 401 and 403 unauthorized; 5xx unavailable; another status refused, or unauthorized by its text; an answer that is no CertificateDetail bad-answer', async () => {
    const cases: Array<[FlyHttpResponse, string]> = [
      [MACHINES.notFound, 'not found'],
      [{ status: 404, body: '' }, 'not found'],
      [MACHINES.notAuthorized, 'unauthorized (403)'],
      [MACHINES.unauthorized, 'unauthorized (403)'],
      [MACHINES.revoked, 'unauthorized (401)'],
      [{ status: 500, body: '' }, 'unavailable (500)'],
      [{ status: 503, body: 'try later' }, 'unavailable (503)'],
      [{ status: 422, body: '{"error":"fictional"}' }, 'refused (422)'],
      [{ status: 400, body: '{"error":"not authorized"}' }, 'unauthorized (400)'],
      [ok('not json'), 'bad-answer (200)'],
      [ok('[]'), 'bad-answer (200)'],
      [ok('{}'), 'bad-answer (200)'],
      [ok('{"certificates":"not a list"}'), 'bad-answer (200)'],
      [ok(READ_ANSWER.replace(`"hostname":"${NAME}"`, '"hostname":"other.example.com"')), 'bad-answer (200)'],
      // Without its own name the answer still counts: the read asked for this name only.
      [ok(READ_ANSWER.replace(`"hostname":"${NAME}",`, '')), 'found'],
    ];
    for (const [answer, expected] of cases) {
      const outcome = await outcomeOf(
        client({ http: () => answer })
          .api.read(NAME)
          .then((read) => {
            if (!read.found) throw Object.assign(new Error('not found'), { found: false });
            return read;
          }),
      ).catch((e: unknown) => ((e as { found?: unknown }).found === false ? 'not found' : Promise.reject(e)));
      const shown = outcome === 'answered' ? 'found' : outcome.replace(/^read certificate: /, '');
      expect({ answer, shown }).toEqual({ answer, shown: expected });
    }
  });
});

// add: "already exists" and its read ----------------------------------------------------------------------------------

describe('add: "already exists" (not recorded) is decided by a read', () => {
  /** A fictional refusal, as an "already exists" might read: no code, a text the client does not interpret. */
  const ALREADY = JSON.stringify({ errors: [{ message: 'A fictional answer: this name is already there.', path: ['addCertificate'] }], data: { addCertificate: null } });

  it('an add that failed with refused, not-found or bad-answer reads the name: Fly.io has it = added; not found or no answer = the add fails with its own kind; a refused read = the read\'s unauthorized', async () => {
    const failures: Array<[string, FlyHttpResponse, FlyErrorKind]> = [
      ['refused', ok(ALREADY), 'refused'],
      ['not-found', ok(notFound('addCertificate')), 'not-found'],
      ['bad-answer', ok('{"data":{"addCertificate":{"certificate":{"hostname":"other.example.com"}}}}'), 'bad-answer'],
      ['bad-answer of a 404', { status: 404, body: '' }, 'bad-answer'],
    ];
    for (const [label, answer, kind] of failures) {
      const found = client({ graphql: () => answer });
      expect({ label, outcome: await outcomeOf(found.api.add(NAME)) }).toEqual({ label, outcome: 'answered' });
      expect({ label, sent: found.sent.length, reads: found.reads.map((r) => r.url) }).toEqual({ label, sent: 1, reads: [READ_URL] });
      for (const read of [MACHINES.notFound, { status: 503, body: '' }, ok('not json')]) {
        const missing = client({ graphql: () => answer, http: () => read });
        expect({ label, read, outcome: await outcomeOf(missing.api.add(NAME)) }).toEqual({ label, read, outcome: `add certificate: ${kind} (${answer.status})` });
        expect({ label, sent: missing.sent.length, reads: missing.reads.length }).toEqual({ label, sent: 1, reads: 1 });
      }
      // The key refused for the read (a revoked key: 401; a key without the read: 403) is refused: the controller hears
      // 'unauthorized' and calls Fly.io no more (design C.6) - never the add's own kind.
      for (const read of [MACHINES.revoked, MACHINES.notAuthorized, MACHINES.unauthorized]) {
        const refusedRead = client({ graphql: () => answer, http: () => read });
        expect({ label, read, outcome: await outcomeOf(refusedRead.api.add(NAME)) }).toEqual({ label, read, outcome: `read certificate: unauthorized (${read.status})` });
        expect({ label, sent: refusedRead.sent.length, reads: refusedRead.reads.length }).toEqual({ label, sent: 1, reads: 1 });
      }
    }
  });

  it('no read after unauthorized (the recorded refusal, 401, 403), unavailable, a lost connection or a time-out: the add fails at once', async () => {
    const failures: Array<[string, () => Promise<FlyHttpResponse>, string]> = [
      ['the recorded UNAUTHORIZED', async () => ok(unauthorized('addCertificate')), 'unauthorized (200)'],
      ['401', async () => ({ status: 401, body: '' }), 'unauthorized (401)'],
      ['403', async () => ({ status: 403, body: '' }), 'unauthorized (403)'],
      ['503', async () => ({ status: 503, body: '' }), 'unavailable (503)'],
      ['a lost connection', () => Promise.reject(Object.assign(new Error('socket hang up'), { code: 'ECONNRESET' })), 'network'],
      ['the transport\'s own time-out', () => Promise.reject(Object.assign(new Error('no answer in time'), { name: 'FlyTimeout' })), 'timeout'],
    ];
    for (const [label, answer, expected] of failures) {
      const c = client({ graphql: answer });
      expect({ label, outcome: await outcomeOf(c.api.add(NAME)) }).toEqual({ label, outcome: `add certificate: ${expected}` });
      expect({ label, reads: c.reads.length }).toEqual({ label, reads: 0 });
    }
  });
});

// Time-outs, one attempt, the cap ---------------------------------------------------------------------------------------

describe('time-outs and one attempt', () => {
  it('a change may take 30 seconds and a read 15, then "timeout" - the client\'s own timer, whatever the transport does', async () => {
    vi.useFakeTimers();
    const calls: Array<[string, (api: FlyCertsClient) => Promise<unknown>, number]> = [
      ['add certificate', (api) => api.add(NAME), FLY_CERTS_TIMEOUTS.mutation],
      ['check certificate', (api) => api.check(NAME), FLY_CERTS_TIMEOUTS.mutation],
      ['delete certificate', (api) => api.remove(NAME), FLY_CERTS_TIMEOUTS.mutation],
      ['read certificate', (api) => api.read(NAME), FLY_CERTS_TIMEOUTS.read],
    ];
    for (const [name, call, ms] of calls) {
      const c = client({ graphql: never, http: never });
      let settled = false;
      const outcome = outcomeOf(call(c.api)).finally(() => {
        settled = true;
      });
      await vi.advanceTimersByTimeAsync(ms - 1);
      expect({ name, settled }).toEqual({ name, settled: false });
      await vi.advanceTimersByTimeAsync(1);
      expect({ name, outcome: await outcome }).toEqual({ name, outcome: `${name}: timeout` });
      // A change that timed out is not read after (its answer may still be on its way): one request in all.
      expect({ name, requests: c.sent.length + c.reads.length }).toEqual({ name, requests: 1 });
    }
  });

  it('a change is sent once - after a 5xx, a refusal, a lost connection or a time-out nothing is sent again', async () => {
    vi.useFakeTimers();
    const failures: Array<[string, () => Promise<FlyHttpResponse>]> = [
      ['503', async () => ({ status: 503, body: '' })],
      ['the recorded UNAUTHORIZED', async () => ok(unauthorized('checkCertificate'))],
      ['a lost connection', () => Promise.reject(new Error('socket hang up'))],
      ['no answer', never],
    ];
    for (const [label, answer] of failures) {
      for (const op of ['check', 'remove'] as const) {
        const c = client({ graphql: answer });
        const outcome = outcomeOf(op === 'check' ? c.api.check(NAME) : c.api.remove(NAME));
        await vi.advanceTimersByTimeAsync(FLY_CERTS_TIMEOUTS.mutation);
        expect(await outcome).not.toBe('answered');
        // Time for a second attempt, if there were one.
        await vi.advanceTimersByTimeAsync(5 * FLY_CERTS_TIMEOUTS.mutation);
        expect({ label, op, sent: c.sent.length }).toEqual({ label, op, sent: 1 });
      }
    }
  });

  it('a transport that throws at once is a lost connection, and its time-out never fires later', async () => {
    vi.useFakeTimers();
    const api = createFlyCertsClient({
      token: TOKEN,
      app: APP,
      graphql: () => {
        throw new Error('the transport failed before it sent anything');
      },
    });
    expect(await outcomeOf(api.remove(NAME))).toBe('delete certificate: network');
    expect(vi.getTimerCount()).toBe(0);
  });
});

// The token -----------------------------------------------------------------------------------------------------------

describe('the token', () => {
  it('no error carries the token or a text of Fly.io: only the call, a kind and the status', async () => {
    const echo = `${TOKEN} ${PLAIN} Not authorized to manage this app. Could not find AppCertificate`;
    const answers: Array<() => Promise<FlyHttpResponse>> = [
      async () => ok(unauthorized('addCertificate').replace('Not authorized to manage this app.', echo)),
      async () => ok(JSON.stringify({ errors: [{ message: echo }] })),
      async () => ({ status: 401, body: echo }),
      async () => ({ status: 400, body: echo }),
      async () => ({ status: 500, body: echo }),
      async () => ok(echo),
      () => Promise.reject(new Error(`connect ECONNREFUSED ${echo}`)),
    ];
    for (const answer of answers) {
      for (const token of [TOKEN, PLAIN]) {
        const api = createFlyCertsClient({ token, app: APP, graphql: answer, http: answer });
        for (const call of [api.add(NAME), api.check(NAME), api.remove(NAME), api.read(NAME)]) {
          const error = await call.then(
            () => null,
            (e: unknown) => e as FlyApiError,
          );
          expect(error).toBeInstanceOf(FlyApiError);
          for (const shown of [error?.message ?? '', String(error), JSON.stringify(error), error?.stack ?? '']) {
            for (const secret of ['fm2_', 'fo1_', 'Not authorized', 'Could not find', 'ECONNREFUSED']) expect({ secret, found: shown.includes(secret) }).toEqual({ secret, found: false });
          }
          expect((error as Error & { cause?: unknown }).cause).toBeUndefined();
          expect(Object.keys(error ?? {}).sort()).toEqual(['call', 'kind', 'name', 'status']);
        }
      }
    }
  });
});

// The transports of a running server (node:https, faked) -------------------------------------------------------------

/** The request object node:https hands back, as far as the transports use it. */
interface FakeClientRequest extends EventEmitter {
  written: string[];
  ended: boolean;
  destroyed: boolean;
  write(chunk: string): boolean;
  end(): void;
  destroy(): void;
}

/** A call of https.request: its URL, its options and the request object. */
interface HttpsCall {
  url: URL;
  options: { method?: string; headers?: Record<string, string>; agent?: unknown } & Record<string, unknown>;
  req: FakeClientRequest;
}

/**
 * node:https.request with a fake answer: once the request has ended, `respond` may reply with a status and chunks of
 * the body (it stops when the request was destroyed), fail the request, or do nothing.
 */
function fakeHttps(respond: (call: HttpsCall, reply: (status: number, chunks: Array<string | Buffer>) => void) => void): HttpsCall[] {
  internetAllowed = true;
  const calls: HttpsCall[] = [];
  internet.mockImplementation(((url: URL, options: HttpsCall['options'], callback: (res: EventEmitter & { statusCode: number }) => void) => {
    const req = Object.assign(new EventEmitter(), { written: [] as string[], ended: false, destroyed: false }) as FakeClientRequest;
    const call: HttpsCall = { url, options, req };
    req.write = (chunk: string) => {
      req.written.push(chunk);
      return true;
    };
    req.destroy = () => {
      req.destroyed = true;
    };
    req.end = () => {
      req.ended = true;
      queueMicrotask(() =>
        respond(call, (status, chunks) => {
          const res = Object.assign(new EventEmitter(), { statusCode: status });
          callback(res);
          for (const chunk of chunks) {
            if (req.destroyed) return;
            res.emit('data', Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
          }
          if (!req.destroyed) res.emit('end');
        }),
      );
    };
    calls.push(call);
    return req;
  }) as never);
  return calls;
}

describe('nodeFlyGraphql: the one https.request of the changes', () => {
  it('new URL(FLY_GRAPHQL_URL), POST, no agent, the headers, the body written once; the answer as status and text', async () => {
    const calls = fakeHttps((_call, reply) => reply(200, [DELETE_ANSWER.slice(0, 40), DELETE_ANSWER.slice(40)]));
    const body = JSON.stringify({ query: DELETE_CERTIFICATE_DOCUMENT, variables: { appId: APP, hostname: NAME } });
    // Of the caller's headers only the key goes out: not its Content-Type or Accept, not a Host (which would also pick the
    // name the TLS certificate is checked for), not any other header.
    const answer = await nodeFlyGraphql({
      headers: { Authorization: TOKEN, 'Content-Type': 'text/plain', Accept: 'text/html', Host: 'evil.example', 'X-Other': 'x', 'User-Agent': 'other' },
      body,
      timeoutMs: 1000,
    });
    expect(answer).toEqual({ status: 200, body: DELETE_ANSWER });
    expect(calls).toHaveLength(1);
    const [{ url, options, req }] = calls;
    expect([url instanceof URL, url.href]).toEqual([true, FLY_GRAPHQL_URL]);
    expect(options).toEqual({
      method: 'POST',
      agent: false,
      headers: { 'User-Agent': 'YourPersonalDiary', Authorization: TOKEN, 'Content-Type': 'application/json', Accept: 'application/json', 'Content-Length': String(Buffer.byteLength(body)) },
    });
    expect([req.written, req.ended, req.destroyed]).toEqual([[body], true, false]);
    // Without a key no Authorization header is made up.
    await nodeFlyGraphql({ headers: { Host: 'evil.example' }, body, timeoutMs: 1000 });
    expect(calls[1].options).toEqual({
      method: 'POST',
      agent: false,
      headers: { 'User-Agent': 'YourPersonalDiary', 'Content-Type': 'application/json', Accept: 'application/json', 'Content-Length': String(Buffer.byteLength(body)) },
    });
  });

  it('at most 1 MiB of an answer: exactly 1 MiB is read, one byte more cuts the connection (the client says "network")', async () => {
    const MIB = 1024 * 1024;
    fakeHttps((_call, reply) => reply(200, [Buffer.alloc(MIB / 2, 'a'), Buffer.alloc(MIB / 2, 'b')]));
    expect((await nodeFlyGraphql({ headers: {}, body: '{}', timeoutMs: 1000 })).body).toHaveLength(MIB);
    const calls = fakeHttps((_call, reply) => reply(200, [Buffer.alloc(MIB / 2, 'a'), Buffer.alloc(MIB / 2 + 1, 'b'), Buffer.alloc(10, 'c')]));
    await expect(nodeFlyGraphql({ headers: {}, body: '{}', timeoutMs: 1000 })).rejects.toThrow('answer too large');
    expect(calls[0].req.destroyed).toBe(true);
    const api = createFlyCertsClient({ token: TOKEN, app: APP, http: fakeHttp(() => ok(READ_ANSWER)).http });
    expect(await outcomeOf(api.remove(NAME))).toBe('delete certificate: network');
  });

  it('its own time-out destroys the request; a failed connection rejects - the client says "timeout" and "network"', async () => {
    vi.useFakeTimers();
    const calls = fakeHttps(() => {});
    const late = nodeFlyGraphql({ headers: {}, body: '{}', timeoutMs: 5000 }).then(
      () => null,
      (e: unknown) => e as Error,
    );
    await vi.advanceTimersByTimeAsync(5000);
    expect((await late)?.name).toBe('FlyCertsTimeout');
    expect(calls[0].req.destroyed).toBe(true);
    const api = createFlyCertsClient({ token: TOKEN, app: APP });
    const outcome = outcomeOf(api.check(NAME));
    await vi.advanceTimersByTimeAsync(FLY_CERTS_TIMEOUTS.mutation);
    expect(await outcome).toBe('check certificate: timeout');
    vi.useRealTimers();
    fakeHttps((call) => call.req.emit('error', Object.assign(new Error('getaddrinfo ENOTFOUND'), { code: 'ENOTFOUND' })));
    await expect(nodeFlyGraphql({ headers: {}, body: '{}', timeoutMs: 1000 })).rejects.toThrow('ENOTFOUND');
    expect(await outcomeOf(createFlyCertsClient({ token: TOKEN, app: APP }).remove(NAME))).toBe('delete certificate: network');
  });
});

describe('the default transports of the client', () => {
  it('the read goes through fly-volume\'s nodeFlyHttp: GET of the certificate under https://api.machines.dev/v1/apps/', async () => {
    const calls = fakeHttps((_call, reply) => reply(404, [MACHINES.notFound.body]));
    expect(await createFlyCertsClient({ token: TOKEN, app: APP }).read(NAME)).toEqual({ found: false });
    expect(calls.map((c) => [c.url.href, c.options.method, c.options.agent, c.options.headers?.Authorization])).toEqual([[READ_URL, 'GET', false, TOKEN]]);
    expect(calls[0].url.href.startsWith('https://api.machines.dev/v1/apps/')).toBe(true);
  });

  it('the changes go through nodeFlyGraphql: POST to the one URL, the recorded answer is success', async () => {
    const calls = fakeHttps((_call, reply) => reply(200, [DELETE_ANSWER]));
    await expect(createFlyCertsClient({ token: TOKEN, app: APP }).remove(NAME)).resolves.toBeUndefined();
    expect(calls.map((c) => [c.url.href, c.options.method, c.options.agent])).toEqual([[FLY_GRAPHQL_URL, 'POST', false]]);
    expect(JSON.parse(calls[0].req.written.join(''))).toEqual({ query: DELETE_CERTIFICATE_DOCUMENT, variables: { appId: APP, hostname: NAME } });
  });
});
