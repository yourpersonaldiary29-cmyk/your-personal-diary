/**
 * WP-H3 (docs/HOSTED-PLAN.md 2.4, 5.8): the hosted composition must never carry remote access
 * (DuckDNS, ACME, UPnP - the only outbound code besides SMTP) or the Android shim. This test walks
 * the import graph from `src/hosted-index.ts` / `src/hosted.ts` - every `import` / `export ... from` /
 * `import()` / `require()` the TypeScript parser finds, type-only ones included - and fails when it
 * reaches `src/remote/**`, `mobile/**` or the desktop-only host check. It also asserts the other
 * direction: the portable graph of app.ts (what the Android core bundles) does not pull the hosted
 * composition or the hosted policy in.
 */
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';

const SERVER_ROOT = path.resolve(__dirname, '..');
const SRC = path.join(SERVER_ROOT, 'src');
const SHARED = path.resolve(SERVER_ROOT, '..', 'shared');

interface ImportRef {
  spec: string;
  typeOnly: boolean;
}

function importsOfSource(fileName: string, text: string): ImportRef[] {
  const source = ts.createSourceFile(fileName, text, ts.ScriptTarget.ES2022, true);
  const out: ImportRef[] = [];
  const visit = (node: ts.Node): void => {
    if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
      out.push({ spec: node.moduleSpecifier.text, typeOnly: node.importClause?.isTypeOnly === true });
    } else if (ts.isExportDeclaration(node) && node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier)) {
      out.push({ spec: node.moduleSpecifier.text, typeOnly: node.isTypeOnly });
    } else if (ts.isCallExpression(node) && node.arguments.length === 1 && ts.isStringLiteral(node.arguments[0])) {
      const callee = node.expression;
      if (callee.kind === ts.SyntaxKind.ImportKeyword || (ts.isIdentifier(callee) && callee.text === 'require')) {
        out.push({ spec: node.arguments[0].text, typeOnly: false });
      }
    } else if (ts.isImportTypeNode(node) && ts.isLiteralTypeNode(node.argument) && ts.isStringLiteral(node.argument.literal)) {
      out.push({ spec: node.argument.literal.text, typeOnly: true });
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return out;
}

function resolveLocal(from: string, spec: string): string | null {
  let base: string;
  if (spec.startsWith('@shared/')) base = path.join(SHARED, spec.slice('@shared/'.length));
  else if (spec === '@shared') base = SHARED;
  else if (spec.startsWith('.')) base = path.resolve(path.dirname(from), spec);
  else return null;
  for (const candidate of [base, `${base}.ts`, `${base}.tsx`, path.join(base, 'index.ts')]) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
  }
  throw new Error(`unresolved import '${spec}' in ${rel(from)}`);
}

function rel(file: string): string {
  return path.relative(SERVER_ROOT, file).split(path.sep).join('/');
}

/** Every project file reachable from `roots` -> who imported it first; value (non-type) edges only when `valuesOnly`. */
function walk(roots: string[], valuesOnly = false): Map<string, string | null> {
  const files = new Map<string, string | null>();
  const queue: Array<[string, string | null]> = roots.map((r) => [r, null]);
  while (queue.length) {
    const [file, parent] = queue.shift()!;
    if (files.has(file)) continue;
    files.set(file, parent);
    for (const { spec, typeOnly } of importsOfSource(file, fs.readFileSync(file, 'utf8'))) {
      if (valuesOnly && typeOnly) continue;
      const target = resolveLocal(file, spec);
      if (target) queue.push([target, file]);
    }
  }
  return files;
}

function chainTo(graph: Map<string, string | null>, file: string): string {
  const chain: string[] = [];
  let current: string | null | undefined = file;
  while (current) {
    chain.push(rel(current));
    current = graph.get(current);
  }
  return chain.join(' <- ');
}

describe('import graph of the hosted composition', () => {
  const graph = walk([path.join(SRC, 'hosted-index.ts'), path.join(SRC, 'hosted.ts')]);
  const reached = [...graph.keys()].map(rel);

  it('covers what it is meant to cover (the walk is not vacuous)', () => {
    for (const expected of ['src/hosted.ts', 'src/app.ts', 'src/routes/auth.ts', 'src/routes/server.ts', 'src/routes/server-status.ts', 'src/hosted/policy.ts', 'src/hosted/owner.ts', 'src/middleware/hosted-host.ts', 'src/middleware/quota.ts', 'src/middleware/disk-paths.ts', 'src/mail/service.ts', 'src/mail/node-transport.ts', 'src/security/auth-service.ts']) {
      expect(reached).toContain(expected);
    }
    // The Domain card (Owner settings, design C.5): its controller and its Fly.io client, which hosted.ts builds.
    for (const expected of ['src/hosted/site-domain.ts', 'src/hosted/fly-certs.ts', 'src/routes/server-domain.ts']) expect(reached).toContain(expected);
  });

  it('never reaches src/remote/** - not even through a type import', () => {
    const remote = [...graph.keys()].filter((f) => rel(f).startsWith('src/remote/'));
    expect(remote.map((f) => chainTo(graph, f))).toEqual([]);
  });

  it('never reaches the Android tree, the express shim or the desktop-only host check', () => {
    expect(reached.filter((f) => f.startsWith('../mobile/') || f.includes('express-shim'))).toEqual([]);
    const hostCheck = path.join(SRC, 'middleware', 'host-check.ts');
    expect(graph.has(hostCheck) ? chainTo(graph, hostCheck) : 'not reached').toBe('not reached');
    expect(reached).not.toContain('src/server.ts');
    expect(reached).not.toContain('src/index.ts');
  });

  it('the hosted modules name no remote host and open no outbound connection', () => {
    for (const file of [
      'src/hosted.ts',
      'src/hosted-index.ts',
      'src/hosted/policy.ts',
      'src/hosted/owner.ts',
      'src/hosted/types.ts',
      'src/hosted/site-contact.ts',
      'src/hosted/site-errors.ts',
      // The page filter of the address written on the website (Owner settings, design B.3).
      'src/hosted/site-pages.ts',
      // The Domain card (Owner settings, design C.5 and F.3): its controller, its keys and its routes reach Fly.io
      // only through the injected client of hosted/types.ts (hosted/fly-certs.ts, the audited exception).
      'src/hosted/site-domain.ts',
      'src/hosted/domain-errors.ts',
      'src/routes/server-domain.ts',
      'src/routes/server-site.ts',
      'src/routes/server-status.ts',
      'src/routes/debug.ts',
      'src/middleware/hosted-host.ts',
      'src/middleware/quota.ts',
    ]) {
      const text = fs.readFileSync(path.join(SERVER_ROOT, file), 'utf8');
      expect({ file, clean: !/duckdns\.org|letsencrypt\.org|\bfetch\(|https\.request\(|net\.connect\(|tls\.connect\(|from ['"]node:(?:https|dns|dgram|tls)['"]/.test(text) }).toEqual({ file, clean: true });
    }
  });
});

describe('the other direction: the portable app graph stays free of the hosted composition', () => {
  const routeFiles = fs
    .readdirSync(path.join(SRC, 'routes'))
    .filter((name) => name.endsWith('.ts'))
    .map((name) => path.join(SRC, 'routes', name));
  // Value imports only: the Android core bundles what app.ts and the routers actually load.
  const portable = walk([...routeFiles, path.join(SRC, 'app.ts')], true);
  const reached = [...portable.keys()].map(rel);

  it('app.ts and the routers do not load hosted.ts, hosted-index.ts, the registration policy or the Server card\'s hosted controllers', () => {
    for (const forbidden of [
      'src/hosted.ts',
      'src/hosted-index.ts',
      'src/hosted/policy.ts',
      'src/mail/node-transport.ts',
      'src/middleware/host-check.ts',
      // Server card v2: the disk button with its Fly.io client, the Downloads page's files and their shared markup -
      // hosted only, reached through hosted.ts; the routes import only their error keys.
      'src/hosted/disk.ts',
      'src/hosted/fly-volume.ts',
      'src/hosted/downloads.ts',
      '../scripts/site/downloads-shared.mjs',
      // The Website card: the store of the "Contact us" address, its file and its code - hosted only, reached through
      // hosted.ts; routes/server-site.ts imports only its error keys and the pure address check of shared/.
      'src/hosted/site-contact.ts',
      // The page filter of the address written on the website (Owner settings, design B.3): app.ts reaches it only
      // through `HostedAppOptions.shownPages`, as it reaches the Downloads site.
      'src/hosted/site-pages.ts',
      // The Domain card's store and controller (Owner settings, design C.5): hosted only, reached through hosted.ts;
      // app.ts reaches it only through `HostedAppOptions.domain`, `liveHosts` and `onLiveHost`.
      'src/hosted/site-domain.ts',
      // ... and its Fly.io certificate client (node:https to api.fly.io, the audited exception of C.4): built by
      // hosted.ts only, handed to the controller as a FlyCertsClient of hosted/types.ts.
      'src/hosted/fly-certs.ts',
    ]) {
      const abs = path.join(SERVER_ROOT, forbidden);
      expect({ forbidden, chain: portable.has(abs) ? chainTo(portable, abs) : 'not reached' }).toEqual({ forbidden, chain: 'not reached' });
    }
    // The pure hosted pieces the shared app needs are fine (they have no node:net / node:os).
    expect(reached).toContain('src/middleware/hosted-host.ts');
    expect(reached).toContain('src/hosted/owner.ts');
    expect(reached).toContain('src/hosted/disk-errors.ts');
    expect(reached).toContain('src/hosted/downloads-errors.ts');
    expect(reached).toContain('src/hosted/site-errors.ts');
    expect(reached).toContain('src/routes/server-site.ts');
    // The Domain card's routes, their keys and the pure name check of shared/ (design F.3).
    expect(reached).toContain('src/routes/server-domain.ts');
    expect(reached).toContain('src/hosted/domain-errors.ts');
    expect(reached).toContain('../shared/domain-name.ts');
  });

  it('the shared name check of the Domain card imports nothing, and its keys module only the errors module (plus a type)', () => {
    const file = path.join(SHARED, 'domain-name.ts');
    expect(importsOfSource(file, fs.readFileSync(file, 'utf8'))).toEqual([]);
    const keys = path.join(SRC, 'hosted', 'domain-errors.ts');
    expect(importsOfSource(keys, fs.readFileSync(keys, 'utf8'))).toEqual([
      { spec: '@shared/domain-name', typeOnly: true },
      { spec: '../errors', typeOnly: false },
    ]);
  });

  it('the shared address check of the Website card imports nothing (the client and every bundle carry it)', () => {
    const file = path.join(SHARED, 'contact-address.ts');
    expect(importsOfSource(file, fs.readFileSync(file, 'utf8'))).toEqual([]);
    // The keys module of the routes: the errors module and a type of the shared check, nothing of a controller.
    const keys = path.join(SRC, 'hosted', 'site-errors.ts');
    expect(importsOfSource(keys, fs.readFileSync(keys, 'utf8'))).toEqual([
      { spec: '@shared/contact-address', typeOnly: true },
      { spec: '../errors', typeOnly: false },
    ]);
  });
});

describe('scripts/build-hosted.mjs', () => {
  it('bundles hosted-index.ts into server-hosted.cjs and audits the forbidden strings', () => {
    const script = fs.readFileSync(path.resolve(SERVER_ROOT, '..', 'scripts', 'build-hosted.mjs'), 'utf8');
    expect(script).toContain("'src', 'hosted-index.ts'");
    expect(script).toContain("'server-hosted.cjs'");
    // Code-only markers of remote access (the i18n texts mention yourpersonaldiary.duckdns.org in every bundle):
    // the one shared list of scripts/hosted/bundle-audit.mjs (asserted in detail by hosted-bundle-audit.test.ts).
    expect(script).toContain("from './hosted/bundle-audit.mjs'");
    const audit = fs.readFileSync(path.resolve(SERVER_ROOT, '..', 'scripts', 'hosted', 'bundle-audit.mjs'), 'utf8');
    for (const s of ['www.duckdns.org', 'acme-v02.api.letsencrypt.org', '239.255.255.250', 'express-shim']) expect(audit).toContain(`'${s}'`);
    // The desktop build script is untouched by hosted mode.
    const desktop = fs.readFileSync(path.resolve(SERVER_ROOT, '..', 'scripts', 'build-server.mjs'), 'utf8');
    expect(desktop).not.toContain('hosted');
  });
});
