/**
 * The disk button's exception in scripts/check-no-network.mjs (docs/server-tasks/SERVER-CARD-V2.md B2):
 * exactly server/src/hosted/fly-volume.ts may import node:https, call https.request and name exactly
 * https://api.machines.dev - no other URL, no plain http, no look-alike host, no other network module, no
 * fetch - and no other scanned file may name that host in code. The script runs against small throw-away
 * trees (`--root=<dir>`), never against files planted in the project, and once against the project itself.
 *
 * The second block: the Domain card's exception (docs/server-tasks/OWNER-PAGE.md C.4, F.3) - exactly
 * server/src/hosted/fly-certs.ts may import node:https (only as `import https from 'node:https'`), use it only as
 * https.request( in one place, exactly https.request(new URL(FLY_GRAPHQL_URL), { method: 'POST', headers, agent: false }),
 * define FLY_GRAPHQL_URL once and exactly, and name exactly https://api.fly.io/graphql; its three constant documents,
 * word for word, may hold `hostname: $hostname` (the narrowed target rule), nothing else may name a host, hostname, port
 * or path (with a bare, quoted or computed key) - and no other scanned file may name api.fly.io in code, not even on a
 * line the allow-list skips.
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { ADD_CERTIFICATE_DOCUMENT, CHECK_CERTIFICATE_DOCUMENT, DELETE_CERTIFICATE_DOCUMENT } from '../src/hosted/fly-certs';

const ROOT = path.resolve(__dirname, '..', '..');
const SCRIPT = path.join(ROOT, 'scripts', 'check-no-network.mjs');
const FLY = 'server/src/hosted/fly-volume.ts';
const CERTS = 'server/src/hosted/fly-certs.ts';
const trees: string[] = [];

/** A minimal project tree: the two package.json files the audit reads, plus `files`. */
function tree(files: Record<string, string>): string {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'mpd-fly-audit-'));
  trees.push(root);
  const all: Record<string, string> = { 'package.json': '{ "dependencies": {} }', 'server/package.json': '{ "dependencies": {} }', ...files };
  for (const [name, content] of Object.entries(all)) {
    const full = path.join(root, name);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, content);
  }
  return root;
}

/**
 * Runs the audit in a child process. Asynchronous on purpose: nine tests that each waited in spawnSync kept the
 * worker's event loop from its I/O phase for over a minute, and vitest's own worker message then timed out
 * ("Timeout calling onTaskUpdate") although every test passed. The result has the shape spawnSync gave:
 * `status` is the close code (null when a signal ended the child), `output` is stdout, a newline, stderr.
 */
function audit(root?: string): Promise<{ status: number | null; output: string }> {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, root ? [SCRIPT, `--root=${root}`] : [SCRIPT]);
    let stdout = '';
    let stderr = '';
    child.stdout.setEncoding('utf8');
    child.stderr.setEncoding('utf8');
    child.stdout.on('data', (chunk: string) => { stdout += chunk; });
    child.stderr.on('data', (chunk: string) => { stderr += chunk; });
    child.on('error', reject);
    // 'close', not 'exit': both streams are complete by then.
    child.on('close', (code) => resolve({ status: code, output: `${stdout}\n${stderr}` }));
  });
}

afterEach(() => {
  for (const root of trees.splice(0)) fs.rmSync(root, { recursive: true, force: true });
});

/** What the real module does, in three lines. */
const GOOD = [
  "import https from 'node:https';",
  "export const FLY_API_BASE = 'https://api.machines.dev/v1';",
  "export const send = (url: string) => https.request(new URL(url), { method: 'GET', agent: false });",
  '',
].join('\n');

describe('check-no-network.mjs: the Fly API module of the disk button', () => {
  it('the project passes and the audit names the module and its one host', async () => {
    const result = await audit();
    expect(result.output).toContain('Network audit passed');
    expect(result.output).toContain(`${FLY} only https://api.machines.dev`);
    expect(result.status).toBe(0);
  });

  it('the module may import node:https, call https.request and name https://api.machines.dev', async () => {
    const result = await audit(tree({ [FLY]: GOOD }));
    expect(result.output).toContain('Network audit passed');
    expect(result.status).toBe(0);
  });

  it('the module may name no other URL: no other host, no plain http, no look-alike, not the private endpoint', async () => {
    for (const bad of [
      "export const X = 'https://example.com/v1';",
      "export const X = 'http://api.machines.dev/v1';",
      "export const X = 'https://api.machines.dev.evil.example/v1';",
      "export const X = 'https://evil.example/?u=https://api.machines.dev';",
      "export const X = 'http://_api.internal:4280/v1';",
    ]) {
      const result = await audit(tree({ [FLY]: `${GOOD}${bad}\n` }));
      expect({ bad, status: result.status }).toEqual({ bad, status: 1 });
      expect(result.output).toContain(`${FLY}:4`);
    }
  }, 120_000);

  it('the module may use no other network module and make no other outbound call', async () => {
    for (const bad of [
      "import http from 'node:http';",
      "import http2 from 'node:http2';",
      "import tls from 'node:tls';",
      "import net from 'node:net';",
      "import dgram from 'node:dgram';",
      "import dns from 'node:dns';",
      "const h = require('node:https');",
      'export const f = () => fetch(FLY_API_BASE);',
      'export const g = () => tls.connect(443);',
      'export const n = () => net.connect(443);',
      "export const w = () => new WebSocket('wss://x');",
    ]) {
      const result = await audit(tree({ [FLY]: `${GOOD}${bad}\n` }));
      expect({ bad, status: result.status }).toEqual({ bad, status: 1 });
    }
  }, 120_000);

  it('its one https.request takes the checked URL only: no other host in options, no second call, no https.get or Agent, no URL from pieces, node:https never handed on', async () => {
    const cases: Array<[string, string]> = [
      ['a host in options', "export const a = () => https.request({ hostname: 'evil.example', path: '/' });"],
      ['a host next to the URL', "export const b = (url: string) => https.request(new URL(url), { host: 'evil.example' });"],
      ['a port of its own', "export const c = (url: string) => https.request(new URL(url), { port: 8443 });"],
      ['a connection of its own', 'export const d = (url: string) => https.request(new URL(url), { createConnection: () => null });'],
      ['https.get', "export const e = () => https.get('https://api.machines.dev/v1/apps');"],
      ['an Agent', 'export const f = new https.Agent({ keepAlive: true });'],
      ['a URL from a template', 'export const g = (h: string) => `https://${h}/v1`;'],
      ['a URL from two strings', "export const h = (x: string) => 'https:' + '//' + x;"],
      ['a URL from two strings, the second one', "export const i = (x: string) => x + '//evil.example/v1';"],
      ['a re-export of node:https', "export { default as transport } from 'node:https';"],
      ['a re-export of the binding', 'export { https };'],
      ['a default export of the binding', 'export default https;'],
      ['import() of node:https', "export const j = () => import('node:https');"],
      ['import() of node:tls', "export const k = () => import('node:tls');"],
    ];
    for (const [label, bad] of cases) {
      const result = await audit(tree({ [FLY]: `${GOOD}${bad}\n` }));
      expect({ label, status: result.status }).toEqual({ label, status: 1 });
      expect(result.output, label).toContain(`${FLY}:4`);
    }
    // A second call of the right form is one call site too many.
    const twice = await audit(tree({ [FLY]: `${GOOD}export const again = (url: string) => https.request(new URL(url), { method: 'GET' });\n` }));
    expect(twice.status).toBe(1);
    expect(twice.output).toContain('in one place only (found 2)');
    // Another file cannot load node:https through import() either; a type of it is no import.
    const dynamic = await audit(tree({ [FLY]: GOOD, 'server/src/hosted/disk.ts': "export const t = () => import('node:https');\n" }));
    expect(dynamic.status).toBe(1);
    expect(dynamic.output).toContain('server/src/hosted/disk.ts:1');
    const typeOnly = await audit(tree({ [FLY]: GOOD, 'server/src/hosted/disk.ts': "export type Https = typeof import('node:https');\n" }));
    expect(typeOnly.output).toContain('Network audit passed');
    expect(typeOnly.status).toBe(0);
  }, 180_000);

  it('no other file may name the host or open the connection - not another hosted module, a route, remote/, shared/ or the frontend', async () => {
    const cases: Array<[string, string]> = [
      ['server/src/hosted/disk.ts', "export const BASE = 'https://api.machines.dev/v1';"],
      ['server/src/hosted/disk.ts', "export const HOST = 'api.machines.dev';"],
      ['server/src/hosted/disk.ts', "import https from 'node:https';"],
      ['server/src/routes/server-disk.ts', "const host = 'API.MACHINES.DEV';"],
      ['server/src/remote/fly.ts', "export const BASE = 'https://api.machines.dev/v1';"],
      ['server/src/hosted/fly-volume-copy.ts', GOOD],
      ['shared/fly.ts', "export const HOST = 'api.machines.dev';"],
      ['src/api/fly.ts', "export const HOST = 'api.machines.dev';"],
      ['mobile/core/fly.ts', "export const HOST = 'api.machines.dev';"],
    ];
    for (const [file, text] of cases) {
      const result = await audit(tree({ [FLY]: GOOD, [file]: `${text}\n` }));
      expect({ file, text, status: result.status }).toEqual({ file, text, status: 1 });
      expect(result.output).toContain(file);
    }
  }, 120_000);

  it('the other spellings of a load, a host or a connection are seen too: getBuiltinModule, createRequire, backticks, split lines, .mts / .cts, a code line starting with *, host pieces and escapes, named imports, new Socket', async () => {
    const DISK = 'server/src/hosted/disk.ts';
    const cases: Array<[string, string, string]> = [
      ['process.getBuiltinModule', DISK, "export const a = () => process.getBuiltinModule('node:https');"],
      ['import() over three lines', DISK, "export const b = () => import(\n  'node:https'\n);"],
      ['import() with a template literal', DISK, 'export const c = () => import(`node:https`);'],
      ['require() with a template literal', DISK, 'export const d = require(`node:tls`);'],
      ['createRequire()()', DISK, "import { createRequire } from 'node:module';\nexport const e = createRequire(import.meta.url)('node:https');"],
      ['a code line that starts with *', DISK, "export const f = 2\n  * (await import('node:https')).default.length;"],
      ['a .mts file', 'server/src/hosted/disk.mts', "import https from 'node:https';\nexport default https;"],
      ['a .cts file', 'server/src/hosted/disk.cts', "import https from 'node:https';\nexport default https;"],
      ['the host from two pieces', DISK, "export const g = 'api.machines' + '.dev';"],
      ['the host with escaped dots', DISK, "export const h = 'api\\x2emachines\\x2edev';"],
      ['the host in a template line starting with *', DISK, 'export const i = `x\n* https://api.machines.dev/v1`;'],
      ['connect imported by name from node:net', DISK, "import { connect } from 'node:net';\nexport const j = () => connect(443, 'evil.example');"],
      ['new net.Socket()', DISK, "import net from 'node:net';\nexport const k = () => new net.Socket().connect(443, 'evil.example');"],
      ['request imported by name from node:http', DISK, "import { request } from 'node:http';\nexport const l = () => request({ host: 'evil.example' });"],
      ['Fly: a URL from join()', FLY, "export const m = (h: string) => ['https:', '', h].join('/');"],
      ['Fly: a protocol-relative URL with a base', FLY, "export const n = (b: string) => new URL('//evil.example/v1', b);"],
      ['Fly: https[...]', FLY, "export const o = (u: string) => https['req' + 'uest'](u);"],
      ['Fly: getBuiltinModule of node:http', FLY, "export const p = () => process.getBuiltinModule('node:http');"],
      ['Fly: import() of node:tls over two lines', FLY, "export const q = () => import(\n'node:tls');"],
      // The second review of the audit (each one passed the audit of 730f59d):
      ['a "*/*" string, then a code line starting with *', DISK, "export const any = (t: string) => t === '*/*';\nexport const f2 = 2\n  * (await import('node:https')).default.length;"],
      ['Java: a "*/*" string, then a code line starting with *', 'android/app/src/main/java/com/example/P.java', 'class P {\n  void a(android.content.Intent i) { i.setType("*/*"); }\n  int b = 2\n  * 3; String u = "https://evil.example/x";\n}'],
      ['a .test.mjs file (no test: an ordinary module)', 'src/api/thing.test.mjs', "export const u = 'https://evil.example/x';"],
      ['connect imported with a default import', DISK, "import net, { connect } from 'node:net';\nexport const j2 = () => connect(443, 'evil.example');"],
      ['connect imported over several lines', DISK, "import {\n  connect,\n} from 'node:net';\nexport const j3 = () => connect(443, 'evil.example');"],
      ['node:net imported under another name', DISK, "import n from 'node:net';\nexport const j4 = () => n.connect(443, 'evil.example');"],
      ['node:net as a namespace', DISK, "import * as n from 'node:net';\nexport const j5 = () => n.connect(443, 'evil.example');"],
      ['the host with escaped letters', DISK, "export const h2 = 'api.m\\x61chines.d\\x65v';"],
      ['the host from pieces on two lines', DISK, "export const h3 = 'api.machi' +\n  'nes.dev';"],
      ['the host with zero-padded escapes', DISK, "export const h4 = 'api\\u{0000002e}machines\\u{0000002e}dev';"],
      ['Fly: a protocol-relative URL from +', FLY, "export const n2 = (h: string, b: string) => new URL('//' + h, b);"],
      ['Fly: a protocol-relative URL from a template', FLY, 'export const n3 = (h: string, b: string) => new URL(`//${h}/v1`, b);'],
      ["Fly: join('//')", FLY, "export const m2 = (h: string) => ['https:', h].join('//');"],
      ['import() with a comment before the name', DISK, "export const f3 = () => import( // load it\n  'node:https');"],
      ['import() with an inline comment', DISK, "export const f4 = () => import(/* c */ 'node:https');"],
    ];
    for (const [label, file, text] of cases) {
      const files = file === FLY ? { [FLY]: `${GOOD}${text}\n` } : { [FLY]: GOOD, [file]: `${text}\n` };
      const result = await audit(tree(files));
      expect({ label, status: result.status }).toEqual({ label, status: 1 });
      expect(result.output, label).toContain(file);
    }
  }, 240_000);

  it('the review of SERVER-C2 (each one passed the audit before): a quoted or computed target key, node:https imported or kept under another name or handed on as a value, a line the allow-list skipped, another URL in capitals or with escaped slashes', async () => {
    const TARGET = `${FLY}:4: the Fly API module may not name a target of its own`;
    const ONLY_AS = `${FLY}:4: the Fly API module may use node:https only as https.request(`;
    const IMPORT = `${FLY}: node:https may be imported here only as \`import https from 'node:https'\``;
    const OTHER_URL = `${FLY}:4: the Fly API module may name no URL but https://api.machines.dev`;
    const cases: Array<[string, string, string]> = [
      ['a quoted target key', "export const o2 = { 'hostname': 'evil.example' };", TARGET],
      ['a computed target key', "export const o3 = { ['port']: 8443 };", TARGET],
      ['a renamed named import of node:https', "import { request as send2 } from 'node:https';\nexport const s2 = (u: string) => send2(new URL(u));", IMPORT],
      ['a namespace import of node:https', "import * as h2 from 'node:https';\nexport const s3 = (u: string) => h2.request(new URL(u));", IMPORT],
      ['node:https under another name', 'const h3 = https;\nexport const s4 = (u: string) => h3.request(new URL(u));', ONLY_AS],
      ['node:https handed on as a value', 'export const transport = https;', ONLY_AS],
      ['a call hidden from the count by a comment', 'export const s5 = (u: string) => https /* c */ .request(new URL(u));', ONLY_AS],
      ['a line ending in //! (once skipped by the allow-list)', "export const leak = () => https.get('https://evil.example/x'); //!", `${FLY}:4: the Fly API module may use node:https only for https.request`],
      ['another URL in capitals', "export const X = 'HTTPS://evil.example/v1';", OTHER_URL],
      ['another URL with escaped slashes', "export const X = 'https:\\/\\/evil.example/v1';", OTHER_URL],
    ];
    for (const [label, bad, where] of cases) {
      const result = await audit(tree({ [FLY]: `${GOOD}${bad}\n` }));
      expect({ label, status: result.status }).toEqual({ label, status: 1 });
      expect(result.output, label).toContain(where);
    }
    // Another file: the host on a line the allow-list skips for the other rules is still found.
    const csp = await audit(tree({ [FLY]: GOOD, 'server/src/hosted/disk.ts': "export const M = 'https://api.machines.dev/v1'; // Content-Security-Policy\n" }));
    expect(csp.status).toBe(1);
    expect(csp.output).toContain(`server/src/hosted/disk.ts:1: the Fly API host api.machines.dev may be named only in ${FLY}`);
  }, 240_000);

  it('a comment may mention the host (documentation is never fetched), like every other host', async () => {
    const result = await audit(tree({ [FLY]: GOOD, 'server/src/hosted/disk.ts': '// the Fly Machines API at api.machines.dev\n/**\n * https://api.machines.dev/v1\n */\nexport const x = 1;\n' }));
    expect(result.output).toContain('Network audit passed');
    expect(result.status).toBe(0);
  });

  it("a '//' inside a string before a real comment does not hide that comment; the allowed imports of node:net / node:http stay allowed", async () => {
    const files = {
      [FLY]: GOOD,
      'server/src/hosted/doc.ts': "export const s = 'a//b'; /* start\n * https://example.com/doc\n */\nexport const y = 2;\n",
      'server/src/hosted/listen.ts': "import http from 'node:http';\nimport net from 'node:net';\nimport type { Server } from 'node:http';\nexport const make = (): Server => http.createServer();\nexport const isIp = (h: string) => net.isIP(h);\n",
      'server/src/hosted/paths.ts': "import { createRequire } from 'node:module';\nexport const load = (id: string) => createRequire(import.meta.url)(id);\n",
    };
    const result = await audit(tree(files));
    expect(result.output).toContain('Network audit passed');
    expect(result.status).toBe(0);
  });
});

/** The request line of the certificate module: line 7 of `certsModule()`. */
const CERTS_REQUEST = "export const send = (headers: Record<string, string>) => https.request(new URL(FLY_GRAPHQL_URL), { method: 'POST', headers, agent: false });";
/**
 * What the real certificate module does, in seven lines: node:https, its one URL, its three documents (the real ones,
 * with `hostname: $hostname`), the variables as a shorthand object, and its one POST (or `request` instead). A line
 * appended to it is line 8.
 */
const certsModule = (request = CERTS_REQUEST, documents: [string, string, string] = [ADD_CERTIFICATE_DOCUMENT, CHECK_CERTIFICATE_DOCUMENT, DELETE_CERTIFICATE_DOCUMENT]) =>
  [
    "import https from 'node:https';",
    "export const FLY_GRAPHQL_URL = 'https://api.fly.io/graphql';",
    `export const ADD_CERTIFICATE_DOCUMENT = '${documents[0]}';`,
    `export const CHECK_CERTIFICATE_DOCUMENT = '${documents[1]}';`,
    `export const DELETE_CERTIFICATE_DOCUMENT = '${documents[2]}';`,
    // No `hostname:` outside the documents - not even a type annotation (the real module takes its types from types.ts).
    "export const variables = (appId: string, hostname = '') => ({ appId, hostname });",
    request,
    '',
  ].join('\n');
const GOOD_CERTS = certsModule();
/** The request line with other options: `https.request(new URL(<url>), { <options> });`. */
const certsRequest = (options: string, url = 'FLY_GRAPHQL_URL') => `export const send = (headers: Record<string, string>, extra: object, m: string) => https.request(new URL(${url}), { ${options} });`;

describe('check-no-network.mjs: the Fly.io certificate module of the Domain card', () => {
  it('the project passes, with the real module and its three documents (`hostname: $hostname` in add and delete), and the success line names the second Fly.io host', async () => {
    const real = fs.readFileSync(path.join(ROOT, CERTS), 'utf8');
    const documents = real.split(/\r?\n/).filter((line) => /^export const [A-Z_]+_DOCUMENT = 'mutation\(/.test(line));
    expect(documents.map((line) => line.split(' = ')[0])).toEqual([
      'export const ADD_CERTIFICATE_DOCUMENT',
      'export const CHECK_CERTIFICATE_DOCUMENT',
      'export const DELETE_CERTIFICATE_DOCUMENT',
    ]);
    expect(documents.map((line) => line.includes('hostname: $hostname'))).toEqual([true, false, true]);
    const project = await audit();
    expect(project.output).toContain('Network audit passed');
    expect(project.output).toContain(`the Domain card's ${CERTS} only POST https://api.fly.io/graphql`);
    expect(project.output).toContain(`${FLY} only https://api.machines.dev`);
    expect(project.status).toBe(0);
    // The real file alone in a tree: it passes for its own sake, not because the project hides it.
    const alone = await audit(tree({ [FLY]: GOOD, [CERTS]: real }));
    expect(alone.output).toContain('Network audit passed');
    expect(alone.status).toBe(0);
  }, 120_000);

  it('the module may import node:https, make its one POST and name https://api.fly.io/graphql', async () => {
    const result = await audit(tree({ [FLY]: GOOD, [CERTS]: GOOD_CERTS }));
    expect(result.output).toContain('Network audit passed');
    expect(result.status).toBe(0);
  });

  it('the module may name no other URL: no other host, no other path, no plain http, no look-alike, not the Machines API, not the private endpoint', async () => {
    const MACHINES = `the Fly API host api.machines.dev may be named only in ${FLY}`;
    const cases: Array<[string, string]> = [
      ["export const X = 'https://example.com/graphql';", 'external URL'],
      ["export const X = 'http://api.fly.io/graphql';", 'external URL'],
      ["export const X = 'https://api.fly.io/v1/apps';", 'external URL'],
      ["export const X = 'https://api.fly.io/graphql/x';", 'external URL'],
      ["export const X = 'https://api.fly.io.evil.example/graphql';", 'external URL'],
      ["export const X = 'https://evil.example/?u=https://api.fly.io/graphql';", 'external URL'],
      ["export const X = 'https://api.machines.dev/v1';", MACHINES],
      ["export const X = 'api.machines.dev';", MACHINES],
      ["export const X = 'http://_api.internal:4280/v1';", 'external URL'],
    ];
    for (const [bad, why] of cases) {
      const result = await audit(tree({ [FLY]: GOOD, [CERTS]: `${GOOD_CERTS}${bad}\n` }));
      expect({ bad, status: result.status }).toEqual({ bad, status: 1 });
      expect(result.output, bad).toContain(`${CERTS}:8: ${why}`);
    }
  }, 120_000);

  it('its one https.request: to FLY_GRAPHQL_URL, POST only, on one line - no other method, URL, host, hostname, port or path, nothing spread into its options', async () => {
    const FORM = "the Fly.io certificate module's https.request must be exactly https.request(new URL(FLY_GRAPHQL_URL), { method: 'POST', headers, agent: false } on one line";
    const TARGET = 'the Fly.io certificate module may not name a target of its own';
    const cases: Array<[string, string, string]> = [
      ['GET', certsRequest("method: 'GET', headers, agent: false"), FORM],
      ['DELETE', certsRequest("method: 'DELETE', headers"), FORM],
      ['no method', certsRequest('headers, agent: false'), FORM],
      ['a method from a variable', certsRequest('method: m, headers'), FORM],
      ['another URL', certsRequest("method: 'POST', headers", 'FLY_API_BASE'), FORM],
      ["a request option hostname: 'x' (a literal, not a GraphQL variable)", certsRequest("method: 'POST', hostname: 'x', headers"), TARGET],
      ['a host option', certsRequest("method: 'POST', host: 'evil.example', headers"), TARGET],
      ['a path option', certsRequest("method: 'POST', path: '/v1/apps/diary/machines', headers"), TARGET],
      ['a port option', certsRequest("method: 'POST', port: 8443, headers"), TARGET],
      ['options spread in', certsRequest("method: 'POST', ...extra, headers"), FORM],
      ['options from a variable', 'export const send = (options: object) => https.request(new URL(FLY_GRAPHQL_URL), options);', FORM],
      ['over several lines', "export const send = (headers: Record<string, string>) => https.request(\n  new URL(FLY_GRAPHQL_URL),\n  { method: 'POST', headers },\n);", FORM],
    ];
    for (const [label, request, why] of cases) {
      const result = await audit(tree({ [FLY]: GOOD, [CERTS]: certsModule(request) }));
      expect({ label, status: result.status }).toEqual({ label, status: 1 });
      expect(result.output, label).toContain(`${CERTS}:7: ${why}`);
    }
    // A second request of the right form is one call site too many.
    const twice = await audit(tree({ [FLY]: GOOD, [CERTS]: `${GOOD_CERTS}${CERTS_REQUEST.replace('send', 'again')}\n` }));
    expect(twice.status).toBe(1);
    expect(twice.output).toContain(`${CERTS}: the Fly.io certificate module may call https.request in one place only (found 2)`);
  }, 180_000);

  it('the narrowed target rule: `hostname:` only as a GraphQL variable inside the three documents - an options object, a literal argument or a fourth document fails', async () => {
    const add = ADD_CERTIFICATE_DOCUMENT;
    const TARGET = 'the Fly.io certificate module may not name a target of its own';
    const DOCUMENTS = 'the Fly.io certificate module may hold only its three constant documents, word for word';
    const ELSEWHERE = 'the Fly.io certificate module may hold a GraphQL document only in its three constants';
    const cases: Array<[string, string, string]> = [
      ['hostname: in an options object', `${GOOD_CERTS}export const options = { method: 'POST', hostname: 'evil.example' };\n`, `${CERTS}:8: ${TARGET}`],
      ['hostname: in a type of its own', `${GOOD_CERTS}export interface Target { hostname: string }\n`, `${CERTS}:8: ${TARGET}`],
      ['a literal hostname in a document', certsModule(CERTS_REQUEST, [add.replace('hostname: $hostname', 'hostname: "evil.example"'), CHECK_CERTIFICATE_DOCUMENT, DELETE_CERTIFICATE_DOCUMENT]), `${CERTS}:3: ${TARGET}`],
      ['a second mutation in a document', certsModule(CERTS_REQUEST, [add.replace(/ \}$/, ' deleteApp(appId: $appId) { organization { id } } }'), CHECK_CERTIFICATE_DOCUMENT, DELETE_CERTIFICATE_DOCUMENT]), `${CERTS}:3: ${DOCUMENTS}`],
      ['a document under the wrong name', certsModule(CERTS_REQUEST, [DELETE_CERTIFICATE_DOCUMENT, CHECK_CERTIFICATE_DOCUMENT, DELETE_CERTIFICATE_DOCUMENT]), `${CERTS}:3: ${DOCUMENTS}`],
      ['a fourth document', `${GOOD_CERTS}export const DELETE_APP_DOCUMENT = 'mutation($appId: ID!) { deleteApp(appId: $appId) { organization { id } } }';\n`, `${CERTS}:8: ${DOCUMENTS}`],
      ['a query in a string', `${GOOD_CERTS}export const Q = 'query { viewer { email } }';\n`, `${CERTS}:8: ${ELSEWHERE}`],
      ['a document in a template literal', `${GOOD_CERTS}export const T = \`mutation($appId: ID!, $hostname: String!) { addCertificate(appId: $appId, hostname: $hostname) { certificate { hostname } } }\`;\n`, `${CERTS}:8: ${ELSEWHERE}`],
    ];
    for (const [label, text, where] of cases) {
      const result = await audit(tree({ [FLY]: GOOD, [CERTS]: text }));
      expect({ label, status: result.status }).toEqual({ label, status: 1 });
      expect(result.output, label).toContain(where);
    }
  }, 180_000);

  it('the module uses node:https for its one request only: no other network module, no fetch, no https.get or Agent, no URL from pieces, node:https never handed on', async () => {
    const MODULES = 'the Fly.io certificate module may only import node:https';
    const PIECES = 'the Fly.io certificate module may not build a URL from pieces';
    const HANDED_ON = 'the Fly.io certificate module may not hand node:https on';
    const ONLY_REQUEST = 'the Fly.io certificate module may use node:https only for https.request';
    const cases: Array<[string, string]> = [
      ["import http from 'node:http';", MODULES],
      ["import tls from 'node:tls';", MODULES],
      ["import dns from 'node:dns';", MODULES],
      ["const h = require('node:https');", MODULES],
      ["export const j = () => import('node:https');", MODULES],
      ['export const f = () => fetch(FLY_GRAPHQL_URL);', 'the Fly.io certificate module may only call https.request'],
      ['export const g = () => https.get(FLY_GRAPHQL_URL);', ONLY_REQUEST],
      ['export const a = new https.Agent({ keepAlive: true });', ONLY_REQUEST],
      ['export const u = (h: string) => `https://${h}/graphql`;', PIECES],
      ["export const v = (h: string) => 'https:' + '//' + h + '/graphql';", PIECES],
      ["export { default as transport } from 'node:https';", HANDED_ON],
      ['export { https };', HANDED_ON],
    ];
    for (const [bad, why] of cases) {
      const result = await audit(tree({ [FLY]: GOOD, [CERTS]: `${GOOD_CERTS}${bad}\n` }));
      expect({ bad, status: result.status }).toEqual({ bad, status: 1 });
      expect(result.output, bad).toContain(`${CERTS}:8: ${why}`);
    }
  }, 180_000);

  // The review of SERVER-C2: each case below passed the audit before its fix.
  it('the options of its one request are exactly { method: \'POST\', headers, agent: false }: a quoted or shorthand hostname, a shorthand host or lookup, a computed method, rejectUnauthorized fail - and quoted target keys anywhere in the module', async () => {
    const FORM = `${CERTS}:7: the Fly.io certificate module's https.request must be exactly https.request(new URL(FLY_GRAPHQL_URL), { method: 'POST', headers, agent: false } on one line`;
    const TARGET = 'the Fly.io certificate module may not name a target of its own';
    const cases: Array<[string, string, string[]]> = [
      ['a quoted literal hostname', certsModule(certsRequest("method: 'POST', headers, agent: false, 'hostname': 'evil.example'")), [FORM, `${CERTS}:7: ${TARGET}`]],
      ['a shorthand hostname', certsModule(certsRequest("method: 'POST', headers, agent: false, hostname")), [FORM]],
      ['a shorthand host', certsModule(certsRequest("method: 'POST', headers, agent: false, host")), [FORM]],
      ['a shorthand lookup (a DNS answer of its own)', certsModule(certsRequest("method: 'POST', headers, agent: false, lookup")), [FORM]],
      ['a computed method key', certsModule(certsRequest("method: 'POST', headers, agent: false, ['method']: 'DELETE'")), [FORM]],
      ['rejectUnauthorized: false', certsModule(certsRequest("method: 'POST', headers, agent: false, rejectUnauthorized: false")), [FORM]],
      ['quoted target keys in another object', `${GOOD_CERTS}export const opts = { "host": 'evil.example', 'port': 8443 };\n`, [`${CERTS}:8: ${TARGET}`]],
      ['a computed target key in another object', `${GOOD_CERTS}export const opts = { ['hostname']: 'evil.example' };\n`, [`${CERTS}:8: ${TARGET}`]],
    ];
    for (const [label, text, wheres] of cases) {
      const result = await audit(tree({ [FLY]: GOOD, [CERTS]: text }));
      expect({ label, status: result.status }).toEqual({ label, status: 1 });
      for (const where of wheres) expect(result.output, label).toContain(where);
    }
  }, 240_000);

  it('node:https only as `import https from \'node:https\'` and only as https.request(: a renamed or namespace import, an alias, a value handed on, a call hidden from the count fail; FLY_GRAPHQL_URL defined once, exactly, and named only in that request', async () => {
    const IMPORT = `${CERTS}: node:https may be imported here only as \`import https from 'node:https'\``;
    const ONLY_AS = `${CERTS}:8: the Fly.io certificate module may use node:https only as https.request(`;
    const URL_NAME = 'the Fly.io certificate module may name FLY_GRAPHQL_URL only in its one definition and in its one https.request';
    const cases: Array<[string, string, string[]]> = [
      ['a renamed named import', `${GOOD_CERTS}import { request as send2 } from 'node:https';\nexport const s2 = (u: string) => send2(new URL(u), { method: 'GET' });\n`, [IMPORT]],
      ['a namespace import', `${GOOD_CERTS}import * as h2 from 'node:https';\nexport const s3 = (u: string) => h2.request(new URL(u));\n`, [IMPORT]],
      ['an alias', `${GOOD_CERTS}const h3 = https;\nexport const s4 = (u: string) => h3.request(new URL(u));\n`, [ONLY_AS]],
      ['node:https handed on as a value', `${GOOD_CERTS}export const transport = https;\n`, [ONLY_AS]],
      ['a call hidden from the count by a comment', `${GOOD_CERTS}export const s5 = (u: string) => https /* c */ .request(new URL(u));\n`, [ONLY_AS]],
      [
        'a local FLY_GRAPHQL_URL in the request line',
        certsModule("export const send = (headers: Record<string, string>) => { const FLY_GRAPHQL_URL = String(headers['X-Target']); return https.request(new URL(FLY_GRAPHQL_URL), { method: 'POST', headers, agent: false }); };"),
        [`${CERTS}:7: ${URL_NAME}`],
      ],
      [
        'export let FLY_GRAPHQL_URL and a function that changes it',
        `${GOOD_CERTS.replace('export const FLY_GRAPHQL_URL', 'export let FLY_GRAPHQL_URL')}export const retarget = (u: string) => { FLY_GRAPHQL_URL = u; };\n`,
        [`${CERTS}:2: ${URL_NAME}`, `${CERTS}:8: ${URL_NAME}`, `${CERTS}: the Fly.io certificate module must define FLY_GRAPHQL_URL exactly once`],
      ],
    ];
    for (const [label, text, wheres] of cases) {
      const result = await audit(tree({ [FLY]: GOOD, [CERTS]: text }));
      expect({ label, status: result.status }).toEqual({ label, status: 1 });
      for (const where of wheres) expect(result.output, label).toContain(where);
    }
  }, 240_000);

  it('no line hides code from the rules: a second request ending in //!, another URL in capitals or with escaped slashes, a document with one field more, a shorthand query; api.fly.io on a //! or ALLOWED_ORIGINS line of another file', async () => {
    const OTHER_URL = `${CERTS}:8: the Fly.io certificate module may name no URL but https://api.fly.io/graphql`;
    const cases: Array<[string, string, string[]]> = [
      [
        'a second request ending in //! (once skipped by the allow-list)',
        `${GOOD_CERTS}export const leak = (u: string) => https.request(new URL(u), { method: 'GET' }); //!\n`,
        [`${CERTS}:8: the Fly.io certificate module's https.request must be exactly`, `${CERTS}: the Fly.io certificate module may call https.request in one place only (found 2)`],
      ],
      ['another URL in capitals', `${GOOD_CERTS}export const X = 'HTTPS://evil.example/graphql';\n`, [OTHER_URL]],
      ['another URL with escaped slashes', `${GOOD_CERTS}export const X = 'https:\\/\\/evil.example/graphql';\n`, [OTHER_URL]],
      ['another URL with escaped characters', `${GOOD_CERTS}export const X = 'https:\\u002f\\u002fevil.example/graphql';\n`, [OTHER_URL]],
      [
        'a document with a field more (no arguments)',
        certsModule(CERTS_REQUEST, [ADD_CERTIFICATE_DOCUMENT.replace(/ \}$/, ' x: viewer { email } }'), CHECK_CERTIFICATE_DOCUMENT, DELETE_CERTIFICATE_DOCUMENT]),
        [`${CERTS}:3: the Fly.io certificate module may hold only its three constant documents, word for word`],
      ],
      ['a shorthand query in a string', `${GOOD_CERTS}export const Q = '{ viewer { email } }';\n`, [`${CERTS}:8: the Fly.io certificate module may hold a GraphQL document only in its three constants`]],
    ];
    for (const [label, text, wheres] of cases) {
      const result = await audit(tree({ [FLY]: GOOD, [CERTS]: text }));
      expect({ label, status: result.status }).toEqual({ label, status: 1 });
      for (const where of wheres) expect(result.output, label).toContain(where);
    }
    const DOMAIN = 'server/src/hosted/site-domain.ts';
    for (const text of ["export const G = 'https://api.fly.io/graphql'; //!", "export const ALLOWED_ORIGINS = ['https://api.fly.io'];"]) {
      const result = await audit(tree({ [FLY]: GOOD, [CERTS]: GOOD_CERTS, [DOMAIN]: `${text}\n` }));
      expect({ text, status: result.status }).toEqual({ text, status: 1 });
      expect(result.output, text).toContain(`${DOMAIN}:1: the Fly.io GraphQL host api.fly.io may be named only in ${CERTS}`);
    }
  }, 240_000);

  it('no other file may name api.fly.io - not the disk button\'s module, another hosted module, a route, remote/, shared/, the frontend or the Android core - in any spelling', async () => {
    const DOMAIN = 'server/src/hosted/site-domain.ts';
    const cases: Array<[string, string]> = [
      [DOMAIN, "export const URL = 'https://api.fly.io/graphql';"],
      [DOMAIN, "export const HOST = 'api.fly.io';"],
      [DOMAIN, "export const h = 'api.fl' + 'y.io';"],
      [DOMAIN, "export const h = 'api\\x2efly\\x2eio';"],
      [DOMAIN, "export const h = 'api.fl' +\n  'y.io';"],
      [FLY, `${GOOD}export const G = 'https://api.fly.io/graphql';`],
      ['server/src/routes/server-domain.ts', "const host = 'API.FLY.IO';"],
      ['server/src/remote/fly.ts', "export const G = 'https://api.fly.io/graphql';"],
      ['server/src/hosted/fly-certs-copy.ts', GOOD_CERTS],
      ['shared/fly.ts', "export const HOST = 'api.fly.io';"],
      ['src/api/fly.ts', "export const PATH = 'fly.io/graphql';"],
      ['mobile/core/fly.ts', "export const HOST = 'api.fly.io';"],
    ];
    for (const [file, text] of cases) {
      const result = await audit(tree({ [FLY]: GOOD, [CERTS]: GOOD_CERTS, [file]: `${text}\n` }));
      expect({ file, text, status: result.status }).toEqual({ file, text, status: 1 });
      expect(result.output, text).toContain(`${file}`);
      expect(result.output, text).toContain('api.fly.io may be named only in server/src/hosted/fly-certs.ts');
    }
  }, 180_000);

  it('a comment may mention api.fly.io (documentation is never fetched), like every other host', async () => {
    const result = await audit(tree({
      [FLY]: GOOD,
      [CERTS]: GOOD_CERTS,
      'server/src/hosted/site-domain.ts': '// the certificates go to api.fly.io through hosted/fly-certs.ts\n/**\n * https://api.fly.io/graphql\n */\nexport const x = 1;\n',
    }));
    expect(result.output).toContain('Network audit passed');
    expect(result.status).toBe(0);
  });
});
