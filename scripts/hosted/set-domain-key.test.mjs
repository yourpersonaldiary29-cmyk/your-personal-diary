/**
 * scripts/hosted/set-domain-key.ps1 - what can be checked without Fly.io (docs/server-tasks/OWNER-PAGE.md C.3, as the
 * staging probes of 2026-12-12 changed it: the self-test is a round trip, and the earlier keys come from a table):
 *   - the caveat it gives the key, exactly: one IfPresent caveat whose branch allows only the three certificate
 *     mutations and no command, with the else mask "r" - no Apps caveat, no "*" and no other mask;
 *   - the four GraphQL documents, exactly as the probes sent them, and its own HTTP guard: only GET of the app's list of
 *     certificates and POST to the one GraphQL URL with one of the four bodies (this app, this run's test name, the
 *     secret that was never set) - every other method, path, host, document or variable is refused before anything is
 *     sent, and never a DELETE;
 *   - how it reads Fly.io's answers: the GraphQL codes first (UNAUTHORIZED and NOT_FOUND come with HTTP 200), the
 *     message only as a fallback; the refused change passes only as it was recorded;
 *   - the self-test against a fake Fly.io that answers with the recorded staging answers: the round trip, every step
 *     that fails, and the clean-up with your own sign-in ("certs remove", no token) when the delete fails;
 *   - its flyctl guard: the deploy token only for "tokens attenuate", the stored line only for "secrets import",
 *     "tokens revoke" only for a listed earlier key after YES, "certs remove" only for this run's test name;
 *   - the table of "flyctl tokens list" (flyctl v0.5.12 has no JSON there): real rows, a revoked row, the header, and
 *     the owner's e-mail address (CREATED BY) never shown;
 *   - the earlier keys: revoked only after YES and only those, Enter alone revokes nothing, a first run lists nothing
 *     and asks nothing;
 *   - whole runs against a fake flyctl and a fake Fly.io: what goes where, what is said, where it stops;
 *   - -DryRun calls nothing (flyctl does not even exist here) and exits 0, with the card's own parameters;
 *   - the stop advice and the final lines name flyctl tokens list -a <app> and flyctl tokens revoke <ID>;
 *   - the source: ASCII only, a header, no HTTP DELETE, the only flyctl revoke and remove are the guarded ones, the
 *     token never on a command line, on the screen, in a file or in this process.
 *
 *   node --test scripts/hosted/set-domain-key.test.mjs
 *
 * The PowerShell checks run on Windows only (powershell.exe); the source checks run everywhere. Nothing here talks to
 * the internet or runs flyctl: the script is dot-sourced with -FunctionsOnly and its two transports (Send-FlyRequest,
 * Start-Flyctl) are replaced by fakes, or it runs with -DryRun. Fictional ids, tokens and addresses only; the recorded
 * answers carry documentation values (abc1234, names under example.com) in place of the staging app's own, with every
 * field name, code and English message as Fly.io sent it.
 */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const script = path.join(here, 'set-domain-key.ps1');
const source = readFileSync(script, 'utf8');
const canRun = process.platform === 'win32';
const skip = !canRun && 'Windows PowerShell only';

/** A string as PowerShell code that yields it (base64, so no quoting can go wrong). */
const psString = (text) => `([Text.Encoding]::UTF8.GetString([Convert]::FromBase64String('${Buffer.from(text, 'utf8').toString('base64')}')))`;
/** A single-quoted PowerShell string. */
const psQuote = (text) => `'${text.replace(/'/g, "''")}'`;

const APP = 'diary-test-app';
const NAME = 'Website domain card 2026-12-13 10:05 UTC';
const CHECK = 'diary-key-check-0a1b2c3d.example.com';
const DEPLOY = 'FlyV1 fm2_deployfictional0123';
const LIMITED = 'FlyV1 fm2_limitedfictional4567';
const EMAIL = 'owner.fictional@example.com';
const BAR = '\u2502';
const GQL = 'https://api.fly.io/graphql';
const LIST = `https://api.machines.dev/v1/apps/${APP}/certificates`;
const CAVEATS_FILE = /^tokens attenuate --file "(.*\\diary-domain-key-caveats-[0-9a-f]{32}\.json)"$/;

/** The key K1 of the staging probes (K1-PROBES.md), word for word. */
const K1_CAVEATS =
  '[{"type":"IfPresent","body":{"ifs":[{"type":"Mutations","body":{"mutations":["addCertificate","checkCertificate","deleteCertificate"]}},{"type":"Commands","body":[]}],"else":"r"}}]';

/** The four GraphQL documents the probes sent (and that worked), word for word. */
const DOCS = {
  add: 'mutation($appId: ID!, $hostname: String!) { addCertificate(appId: $appId, hostname: $hostname) { certificate { hostname configured clientStatus dnsValidationHostname dnsValidationTarget isApex validationErrors { errorCode message remediation timestamp } } check { aRecords aaaaRecords cnameRecords dnsProvider resolvedAddresses } } }',
  check:
    'mutation($input: CheckCertificateInput!) { checkCertificate(input: $input) { certificate { hostname configured acmeDnsConfigured acmeAlpnConfigured clientStatus dnsProvider dnsValidationHostname dnsValidationTarget isApex isWildcard issued { nodes { type expiresAt } } validationErrors { errorCode message remediation timestamp } } check { aRecords aaaaRecords cnameRecords soa dnsProvider dnsVerificationRecord resolvedAddresses } } }',
  delete: 'mutation($appId: ID!, $hostname: String!) { deleteCertificate(appId: $appId, hostname: $hostname) { app { name } certificate { hostname id } } }',
  unset: 'mutation($input: UnsetSecretsInput!) { unsetSecrets(input: $input) { release { id version } } }',
};
const body = (query, variables) => JSON.stringify({ query, variables });
const BODIES = {
  add: body(DOCS.add, { appId: APP, hostname: CHECK }),
  check: body(DOCS.check, { input: { appId: APP, hostname: CHECK } }),
  delete: body(DOCS.delete, { appId: APP, hostname: CHECK }),
  unset: body(DOCS.unset, { input: { appId: APP, keys: ['DIARY_DOMAIN_KEY_CHECK_NEVER_SET'] } }),
};

// The answers recorded on staging (2026-12-12), with documentation values: names under example.com, abc1234 for the
// app code. Field names, codes and English messages exactly as Fly.io sent them.
const IPV6_NOT_FOUND = {
  errorCode: 'IPV6_NOT_FOUND',
  message: 'No AAAA records were found for your domain',
  remediation: "Add AAAA records pointing to your app's IPv6 addresses, or add a _fly-ownership TXT record to verify domain ownership",
};
const addOk = (hostname) => ({
  data: {
    addCertificate: {
      certificate: {
        hostname,
        configured: false,
        clientStatus: 'Awaiting configuration',
        dnsValidationHostname: `_acme-challenge.${hostname}`,
        dnsValidationTarget: `${hostname}.abc1234.flydns.net.`,
        isApex: false,
        validationErrors: [{ ...IPV6_NOT_FOUND, timestamp: '2026-12-12T05:15:38Z' }],
      },
      check: { aRecords: [], aaaaRecords: [], cnameRecords: [], dnsProvider: 'cloudflare', resolvedAddresses: [] },
    },
  },
});
const CHECK_OK = {
  data: {
    checkCertificate: {
      certificate: {
        hostname: CHECK,
        configured: false,
        acmeDnsConfigured: false,
        acmeAlpnConfigured: false,
        clientStatus: 'Awaiting configuration',
        dnsProvider: 'cloudflare',
        dnsValidationHostname: `_acme-challenge.${CHECK}`,
        dnsValidationTarget: `${CHECK}.abc1234.flydns.net.`,
        isApex: false,
        isWildcard: false,
        issued: { nodes: [] },
        validationErrors: [{ ...IPV6_NOT_FOUND, timestamp: '2026-12-12T05:15:39Z' }],
      },
      check: { aRecords: [], aaaaRecords: [], cnameRecords: [], soa: 'elliott.ns.cloudflare.com', dnsProvider: 'cloudflare', dnsVerificationRecord: null, resolvedAddresses: [] },
    },
  },
};
const DELETE_OK = { data: { deleteCertificate: { app: { name: APP }, certificate: { hostname: CHECK, id: 'cert_abc123' } } } };
const gqlError = (field, message, code, column) =>
  JSON.stringify({ errors: [{ message, locations: [{ line: 1, column }], path: [field], extensions: { code } }], data: { [field]: null } });

/** Each answer of the fake Fly.io: [HTTP status, body]; status 0 = no answer, -1 = the transport itself fails. */
const FLY = {
  // The list was not recorded: the shape of Fly.io's documentation of GET /v1/apps/{app_name}/certificates.
  LIST_OK: [200, JSON.stringify({ certificates: [], total_count: 0 })],
  ADD_OK: [200, JSON.stringify(addOk(CHECK))],
  ADD_OTHER_NAME: [200, JSON.stringify(addOk('diary-key-check-ffffffff.example.com'))],
  CHECK_OK: [200, JSON.stringify(CHECK_OK)],
  DELETE_OK: [200, JSON.stringify(DELETE_OK)],
  // The refused change (key K1) and the refusals of the certificate mutations (key K0, an empty Mutations list).
  UNSET_REFUSED: [200, gqlError('unsetSecrets', 'Not authorized to manage this app.', 'UNAUTHORIZED', 40)],
  ADD_REFUSED: [200, gqlError('addCertificate', 'Not authorized to manage this certificate.', 'UNAUTHORIZED', 45)],
  CHECK_REFUSED: [200, gqlError('checkCertificate', 'Not authorized to show this appcertificate.', 'UNAUTHORIZED', 44)],
  DELETE_REFUSED: [200, gqlError('deleteCertificate', 'Not authorized to manage this appcertificate.', 'UNAUTHORIZED', 45)],
  DELETE_NOT_FOUND: [200, gqlError('deleteCertificate', 'Could not find AppCertificate', 'NOT_FOUND', 45)],
  CHECK_NOT_FOUND: [200, gqlError('checkCertificate', 'Could not find AppCertificate', 'NOT_FOUND', 44)],
  // The Machines API: a revoked key, and its two refusals.
  REVOKED: [401, '{"message":"Unauthorized"}'],
  REST_REFUSED: [403, '{"error":"unauthorized"}'],
  REST_NOT_AUTHORIZED: [403, '{"error":"not authorized"}'],
  // Never recorded - Fly.io refused it on staging: what an allowed change would answer (the document's selection).
  UNSET_ALLOWED: [200, '{"data":{"unsetSecrets":{"release":{"id":"rel_fictional","version":7}}}}'],
  // Never recorded for the add: a refusal that comes WITH the certificate. Probe 3b showed that Fly.io answers the
  // allowed part of a document next to an UNAUTHORIZED error of a refused part - so the name may have been made.
  ADD_PARTIAL: [200, JSON.stringify({ data: { addCertificate: { certificate: { hostname: CHECK } } }, errors: [{ message: 'Not authorized', extensions: { code: 'UNAUTHORIZED' } }] })],
  NO_ANSWER: [0, ''],
  TRANSPORT_FAILS: [-1, ''],
  // Fictional (the list was not recorded): the Machines API's 404 for an app it does not have.
  NO_SUCH_APP: [404, '{"error":"app not found"}'],
};

/** "flyctl tokens list --app <app>" as flyctl v0.5.12 prints it: a title, the column names, cells padded, separated by U+2502. */
function tokenTable(rows, { app = APP, trimEnd = false, eol = '\n' } = {}) {
  const head = ['ID', 'NAME', 'CREATED BY', 'EXPIRES AT', 'REVOKED AT'];
  const all = [head, ...rows];
  const widths = head.map((_, i) => Math.max(...all.map((row) => row[i].length)));
  const lines = all.map((row) => ` ${row.map((cell, i) => cell.padEnd(widths[i])).join(` ${BAR} `)} `);
  return [`Tokens for app "${app}":`, ...lines.map((line) => (trimEnd ? line.trimEnd() : line))].join(eol) + eol;
}
const ROW = {
  new: ['tok_new0001', NAME, EMAIL, '2031-12-12 10:05:41 +0000 UTC', ''],
  old1: ['tok_old0001', 'Website domain card 2026-12-01 08:00 UTC', EMAIL, '2031-11-30 08:00:12 +0000 UTC', ''],
  old2: ['tok_old0002', 'Website domain card 2026-12-05 19:30 UTC', EMAIL, '2031-12-04 19:30:59 +0000 UTC', ''],
  revoked: ['tok_rev0001', 'Website domain card 2026-11-20 07:00 UTC', EMAIL, '2031-11-19 07:00:00 +0000 UTC', '2026-11-21 09:15:00 +0000 UTC'],
  disk: ['tok_disk001', 'Server card disk button 2026-11-22 10:00 UTC', EMAIL, '2031-11-21 10:00:00 +0000 UTC', ''],
  probe: ['tok_probe01', 'K1 probe 2026-12-12 05:15 UTC', EMAIL, '2026-12-12 08:15:33 +0000 UTC', '2026-12-12 05:17:46 +0000 UTC'],
  // Two runs in the same minute share the name of the new key: never offered, it may be the new one.
  sameMinute: ['tok_same001', NAME, EMAIL, '2031-12-12 10:05:02 +0000 UTC', ''],
  // K1-PROBES.md allows "-" anywhere in an ID: such a key is named, never revoked by the script (it would read as an option).
  dash: ['-dash00001', 'Website domain card 2026-12-03 08:00 UTC', EMAIL, '2031-12-02 08:00:00 +0000 UTC', ''],
  noSpace: ['tok_nospace', 'Website domain cardX', EMAIL, '2031-12-01 00:00:00 +0000 UTC', ''],
  lower: ['tok_lower01', 'website domain card 2026-12-02 08:00 UTC', EMAIL, '2031-12-01 08:00:00 +0000 UTC', ''],
};

/** The fakes: Fly.io and flyctl answer from tables and print one "@@<kind> <json>" line per call; Say and the
 *  question print theirs too. Written to a temporary .ps1 file (ASCII only: everything else is base64). */
function fakesSource() {
  return [
    '# The fakes of set-domain-key.test.mjs (generated, ASCII only).',
    ...Object.entries(FLY).map(([name, [status, text]]) => `$F_${name} = [pscustomobject]@{ Status = ${status}; Body = ${psString(text)} }`),
    'function Out-Record([string]$Kind, $Record) { [Console]::Out.WriteLine("@@$Kind " + (ConvertTo-Json -Compress -Depth 8 -InputObject $Record)) }',
    'function Say([string]$Message) { Out-Record SAY $Message }',
    '$script:Typed = New-Object System.Collections.Queue',
    "function Read-Answer([string]$Prompt) { Out-Record ASKED $Prompt; if ($script:Typed.Count -gt 0) { return [string]$script:Typed.Dequeue() }; return '' }",
    `function New-CheckName { return '${CHECK}' }`,
    // Fly.io: which of the four documents a POST carries, recorded with the Authorization value it would send.
    'function Reset-Fly { $script:FlyAnswers = @{ list = $F_LIST_OK; add = $F_ADD_OK; check = $F_CHECK_OK; delete = $F_DELETE_OK; unset = $F_UNSET_REFUSED } }',
    'Reset-Fly',
    [
      "function Send-FlyRequest { param([string]$Method, [string]$Url, [string]$Token, [string]$Body = '')",
      "  $op = 'list'",
      "  if ($Method -ceq 'POST') { $op = '?'; $query = [string](Get-Prop (ConvertFrom-Json -InputObject $Body) @('query')); if ($query -ceq $GqlAdd) { $op = 'add' } elseif ($query -ceq $GqlCheck) { $op = 'check' } elseif ($query -ceq $GqlDelete) { $op = 'delete' } elseif ($query -ceq $GqlUnset) { $op = 'unset' } }",
      '  Out-Record SENT ([ordered]@{ op = $op; method = $Method; url = $Url; auth = (Get-FlyAuthorization $Token); body = $Body })',
      '  $answer = $script:FlyAnswers[$op]',
      '  if ($null -eq $answer) { throw "the fake Fly.io has no answer for $op" }',
      "  if ($answer.Status -lt 0) { throw 'a fictional failure inside the transport' }",
      '  return [pscustomobject]@{ Status = $answer.Status; Body = $answer.Body }',
      '}',
    ].join('\n'),
    // flyctl: rules tried newest first; the caveats file is read while it exists (during the call).
    "function Add-FlyctlRule([string]$Pattern, [int]$ExitCode, [string]$StdOut = '', [string]$StdErr = '') { $script:FlyctlRules.Insert(0, [pscustomobject]@{ Pattern = $Pattern; ExitCode = $ExitCode; StdOut = $StdOut; StdErr = $StdErr }) }",
    [
      'function Reset-Flyctl {',
      '  $script:FlyctlRules = New-Object System.Collections.ArrayList',
      `  Add-FlyctlRule '^auth whoami\\z' 0 ${psString(`${EMAIL}\n`)}`,
      `  Add-FlyctlRule '^tokens create deploy ' 0 ${psString(`${DEPLOY}\n`)}`,
      `  Add-FlyctlRule '^tokens attenuate ' 0 ${psString(`${LIMITED}\n`)}`,
      "  Add-FlyctlRule '^secrets import ' 0 'Secrets are deployed'",
      `  Add-FlyctlRule '^tokens list ' 0 ${psString(tokenTable([ROW.new, ROW.disk]))}`,
      "  Add-FlyctlRule '^tokens revoke ' 0 ''",
      "  Add-FlyctlRule '^certs remove ' 0 ''",
      '}',
    ].join('\n'),
    'Reset-Flyctl',
    [
      "function Start-Flyctl { param([string]$Arguments, [string]$Token = '', [string]$StdinText = '')",
      "  $file = ''",
      "  if ($Arguments -cmatch '^tokens attenuate --file \"([^\"]+)\"\\z') { $file = [System.IO.File]::ReadAllText($Matches[1]) }",
      '  Out-Record RAN ([ordered]@{ args = $Arguments; token = $Token; input = $StdinText; file = $file })',
      '  foreach ($rule in $script:FlyctlRules) { if ($Arguments -cmatch $rule.Pattern) { return [pscustomobject]@{ ExitCode = $rule.ExitCode; StdOut = $rule.StdOut; StdErr = $rule.StdErr } } }',
      '  throw "the fake flyctl has no answer for: $Arguments"',
      '}',
    ].join('\n'),
    // No key in this process to begin with: what the run leaves there is checked.
    'Remove-Item Env:FLY_API_TOKEN, Env:FLY_ACCESS_TOKEN -ErrorAction SilentlyContinue',
  ].join('\n');
}

let workDir = '';
let fakesFile = '';
let caseCount = 0;
before(() => {
  if (!canRun) return;
  workDir = mkdtempSync(path.join(os.tmpdir(), 'set-domain-key-test-'));
  fakesFile = path.join(workDir, 'fakes.ps1');
  // With a byte-order mark: Windows PowerShell 5.1 reads a file without one as ANSI.
  writeFileSync(fakesFile, `﻿${fakesSource()}\r\n`, 'utf8');
});
after(() => {
  if (workDir) rmSync(workDir, { recursive: true, force: true });
});

/** Parses the "@@<kind> <json>" lines of a run; everything else is what the host printed (Write-Host). */
function parseRun(stdout) {
  const events = [];
  const host = [];
  for (const line of stdout.split(/\r?\n/)) {
    const m = /^@@([A-Z]+) (.*)$/.exec(line);
    if (m) events.push({ kind: m[1], value: JSON.parse(m[2]) });
    else if (line.trim()) host.push(line);
  }
  return summarize(events, host);
}
function summarize(events, host = []) {
  const of = (kind) => events.filter((e) => e.kind === kind).map((e) => e.value);
  return { RAN: of('RAN'), SENT: of('SENT'), SAY: of('SAY'), ASKED: of('ASKED'), RESULT: of('RESULT'), host: host.join('\n'), folded: host.join(' ').replace(/\s+/g, ' ') };
}
/** The events of a batched run, by the "@@CASE" marker before them. */
function byCase(stdout) {
  const groups = {};
  let current = null;
  for (const line of stdout.split(/\r?\n/)) {
    const m = /^@@([A-Z]+) (.*)$/.exec(line);
    if (!m) continue;
    if (m[1] === 'CASE') {
      current = JSON.parse(m[2]);
      groups[current] = [];
    } else if (current !== null) groups[current].push({ kind: m[1], value: JSON.parse(m[2]) });
  }
  return Object.fromEntries(Object.entries(groups).map(([name, events]) => [name, summarize(events)]));
}

/** Runs PowerShell code from a temporary .ps1 file (-File, hidden, no profile): a batch of cases is longer than the
 *  32K characters a Windows command line holds, and -File hands the script's exit code to this process. */
function spawnPs(command) {
  const file = path.join(workDir, `case-${++caseCount}.ps1`);
  writeFileSync(file, `﻿${command}\r\n`, 'utf8');
  try {
    return spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-File', file], { encoding: 'utf8', timeout: 180000, windowsHide: true });
  } finally {
    rmSync(file, { force: true });
  }
}

/** Dot-sources the script with -FunctionsOnly (for the app APP, with `flags`) and the fakes, then runs `code`. */
function run(code, { flags = '-Now', status = 0, raw = false } = {}) {
  const command = ["$ErrorActionPreference = 'Stop'", `. ${psQuote(script)} -FunctionsOnly -App ${psQuote(APP)} ${flags}`, `$TokenName = ${psQuote(NAME)}`, `. ${psQuote(fakesFile)}`, code].join('\r\n');
  const result = spawnPs(command);
  assert.equal(result.status, status, `${result.stdout}\n${result.stderr}`);
  return raw ? result : parseRun(result.stdout);
}

/** Dot-sources the script alone (no fakes) and runs `code`; returns its standard output. */
function ps(code) {
  const result = spawnPs(`$ErrorActionPreference = 'Stop'\r\n. ${psQuote(script)} -FunctionsOnly\r\n${code}`);
  assert.equal(result.status, 0, `${result.stdout}\n${result.stderr}`);
  return result.stdout.trim();
}

/** Every permission letter string of a caveat set. */
function masksOf(caveats) {
  const out = [];
  for (const caveat of caveats) {
    if (caveat.type === 'IfPresent') {
      out.push(caveat.body.else, ...masksOf(caveat.body.ifs));
      continue;
    }
    for (const key of ['apps', 'volumes', 'machines']) if (caveat.body && caveat.body[key]) out.push(...Object.values(caveat.body[key]));
  }
  return out;
}

test('the caveat: one IfPresent caveat - only the three certificate mutations, no command, everything else read only; no Apps caveat, no "*", no other mask', { skip }, () => {
  const text = run('Out-Record RESULT $KeyCaveats').RESULT[0];
  // Exactly the key K1 that the staging probes tested.
  assert.equal(text, K1_CAVEATS);
  const caveats = JSON.parse(text);
  assert.deepEqual(caveats, [
    {
      type: 'IfPresent',
      body: {
        ifs: [
          { type: 'Mutations', body: { mutations: ['addCertificate', 'checkCertificate', 'deleteCertificate'] } },
          { type: 'Commands', body: [] },
        ],
        else: 'r',
      },
    },
  ]);
  assert.equal(caveats.length, 1);
  assert.equal(caveats.some((c) => c.type === 'Apps'), false);
  assert.equal(text.includes('*'), false);
  assert.deepEqual(masksOf(caveats), ['r']);
  // The source holds it as one constant, and the attenuation writes that constant and nothing else (see the whole run).
  assert.equal(source.split(K1_CAVEATS).length - 1, 1);
  assert.match(source, /\[System\.IO\.File\]::WriteAllText\(\$file, \$KeyCaveats, /);
});

test('the four GraphQL documents are the probes\' own, and each body carries only this app, the test name or the never-set secret', { skip }, () => {
  const r = run(
    [
      `$script:CheckName = '${CHECK}'`,
      'Out-Record RESULT @($GqlAdd, $GqlCheck, $GqlDelete, $GqlUnset)',
      "foreach ($op in @('add', 'check', 'delete')) { Out-Record RESULT (New-GraphqlBody -Operation $op -Hostname $script:CheckName) }",
      "Out-Record RESULT (New-GraphqlBody -Operation 'unset')",
      // Another name, another app or another document is refused before any body exists.
      ...[
        "-Operation 'add' -Hostname 'yourpersonaldiary.app'",
        "-Operation 'delete' -Hostname 'www.yourpersonaldiary.app'",
        "-Operation 'check' -Hostname ''",
        `-Operation 'add' -Hostname '${CHECK}' -ForApp 'Other App'`,
        `-Operation 'unsetSecrets' -Hostname '${CHECK}'`,
        `-Operation 'ADD' -Hostname '${CHECK}'`,
      ].map((args) => `try { [void](New-GraphqlBody ${args}); Out-Record RESULT 'made' } catch { Out-Record RESULT 'refused' }`),
    ].join('; '),
  );
  assert.deepEqual(r.RESULT[0], [DOCS.add, DOCS.check, DOCS.delete, DOCS.unset]);
  // Byte for byte what the probes sent (the variables "appId" hold the app NAME).
  assert.deepEqual(r.RESULT.slice(1, 5), [BODIES.add, BODIES.check, BODIES.delete, BODIES.unset]);
  assert.deepEqual(r.RESULT.slice(5), ['refused', 'refused', 'refused', 'refused', 'refused', 'refused']);
});

test('the test name: diary-key-check-<8 random hex>.example.com, and nothing else counts as one', { skip }, () => {
  const names = ps('1..12 | ForEach-Object { New-CheckName }').split(/\r?\n/);
  assert.equal(names.length, 12);
  for (const name of names) assert.match(name, /^diary-key-check-[0-9a-f]{8}\.example\.com$/);
  assert.ok(new Set(names).size >= 11, names.join(' '));
  const tries = [
    [CHECK, 'True'],
    ['DIARY-KEY-CHECK-0A1B2C3D.example.com', 'False'],
    ['diary-key-check-0a1b2c3.example.com', 'False'],
    ['diary-key-check-0a1b2c3d.example.com.evil.example', 'False'],
    ['x.diary-key-check-0a1b2c3d.example.com', 'False'],
    [`${CHECK}\n`, 'False'],
    ['yourpersonaldiary.app', 'False'],
    ['', 'False'],
  ];
  assert.deepEqual(ps(tries.map(([name]) => `Test-CheckName ${psString(name)}`).join('; ')).split(/\r?\n/), tries.map(([, expected]) => expected));
});

test("its own HTTP guard: only GET of the app's list of certificates and POST of the four bodies to the one GraphQL URL - never a DELETE, refused before anything is sent", { skip }, () => {
  const allowed = [
    ['GET', LIST, ''],
    ['POST', GQL, BODIES.add],
    ['POST', GQL, BODIES.check],
    ['POST', GQL, BODIES.delete],
    ['POST', GQL, BODIES.unset],
  ];
  const unsetInput = { input: { appId: APP, keys: ['DIARY_DOMAIN_KEY_CHECK_NEVER_SET'] } };
  const refused = [
    ['DELETE', `${LIST}/${CHECK}`, ''],
    ['DELETE', GQL, BODIES.delete],
    ['DELETE', LIST, ''],
    ['delete', LIST, ''],
    ['post', GQL, BODIES.add],
    ['get', LIST, ''],
    ['PUT', LIST, ''],
    ['PATCH', GQL, BODIES.add],
    // Reads: only the list - not one certificate, not the app, not its secrets, not another app.
    ['GET', `${LIST}/${CHECK}`, ''],
    ['GET', `${LIST}/`, ''],
    ['GET', `${LIST}?filter=x`, ''],
    ['GET', `${LIST}\n`, ''],
    ['GET', 'https://api.machines.dev/v1/apps/other-app/certificates', ''],
    ['GET', `https://api.machines.dev/v1/apps/${APP}`, ''],
    ['GET', `https://api.machines.dev/v1/apps/${APP}/secrets`, ''],
    ['GET', LIST, '{"x":1}'],
    ['GET', GQL, ''],
    // The Machines API changes of certificates: refused (the key may not make them either).
    ['POST', `${LIST}/acme`, JSON.stringify({ hostname: CHECK })],
    ['POST', `${LIST}/${CHECK}/check`, ''],
    // Another GraphQL URL.
    ['POST', `${GQL}/`, BODIES.add],
    ['POST', 'http://api.fly.io/graphql', BODIES.add],
    ['POST', `${GQL}?x=1`, BODIES.add],
    ['POST', 'https://api.fly.io/graphql#x', BODIES.add],
    // Another name, app, secret or document.
    ['POST', GQL, ''],
    ['POST', GQL, body(DOCS.add, { appId: APP, hostname: 'yourpersonaldiary.app' })],
    ['POST', GQL, body(DOCS.delete, { appId: APP, hostname: 'yourpersonaldiary.app' })],
    ['POST', GQL, body(DOCS.add, { appId: APP, hostname: 'diary-key-check-ffffffff.example.com' })],
    ['POST', GQL, body(DOCS.add, { appId: 'other-app', hostname: CHECK })],
    ['POST', GQL, body(DOCS.unset, { input: { appId: APP, keys: ['DIARY_FLY_DOMAIN_TOKEN'] } })],
    ['POST', GQL, body(DOCS.unset, { input: { appId: APP, keys: ['DIARY_DOMAIN_KEY_CHECK_NEVER_SET', 'DIARY_FLY_API_TOKEN'] } })],
    ['POST', GQL, body(DOCS.unset, { input: { appId: 'yourpersonaldiary', keys: ['DIARY_DOMAIN_KEY_CHECK_NEVER_SET'] } })],
    // The probes' variants a and c: the refused change under the operation name or the alias of an allowed one.
    ['POST', GQL, body('mutation addCertificate($input: UnsetSecretsInput!) { unsetSecrets(input: $input) { release { id version } } }', unsetInput)],
    ['POST', GQL, body('mutation($input: UnsetSecretsInput!) { addCertificate: unsetSecrets(input: $input) { release { id version } } }', unsetInput)],
    // The same body, written another way: refused (only the exact bytes pass).
    ['POST', GQL, `${BODIES.add}\n`],
    ['POST', GQL, BODIES.add.replace('{"query"', '{ "query"')],
    ['POST', GQL, body(`${DOCS.add} `, { appId: APP, hostname: CHECK })],
    ['POST', GQL, body(DOCS.add, { appId: APP, hostname: CHECK, extra: 1 })],
    ['POST', GQL, JSON.stringify({ query: DOCS.add, variables: { appId: APP, hostname: CHECK }, operationName: 'x' })],
  ];
  const r = run(
    [
      `$script:CheckName = '${CHECK}'`,
      ...[...allowed, ...refused].map(([m, u, b]) => `if (Test-SelfTestRequest ${psQuote(m)} ${psString(u)} ${psString(b)}) { Out-Record RESULT 'yes' } else { Out-Record RESULT 'no' }`),
      ...refused.map(([m, u, b]) => `try { [void](Invoke-FlyRequest -Method ${psQuote(m)} -Url ${psString(u)} -Token 'FlyV1 fm2_fictional' -Body ${psString(b)}); Out-Record RESULT 'sent' } catch { Out-Record RESULT 'refused' }`),
      // Without a test name of this run, no certificate call passes at all; the refused change still does.
      "$script:CheckName = ''",
      ...allowed.map(([m, u, b]) => `if (Test-SelfTestRequest ${psQuote(m)} ${psString(u)} ${psString(b)}) { Out-Record RESULT 'yes' } else { Out-Record RESULT 'no' }`),
    ].join('; '),
  );
  const n = allowed.length + refused.length;
  assert.deepEqual(r.RESULT.slice(0, n), [...allowed.map(() => 'yes'), ...refused.map(() => 'no')]);
  assert.deepEqual(r.RESULT.slice(n, n + refused.length), refused.map(() => 'refused'));
  assert.deepEqual(r.RESULT.slice(n + refused.length), ['yes', 'no', 'no', 'no', 'yes']);
  // Nothing reached the transport.
  assert.deepEqual(r.SENT, []);
  // The guard is bound to this run's app: the same requests for another app are refused.
  const other = run(
    [`$script:CheckName = '${CHECK}'`, ...allowed.map(([m, u, b]) => `if (Test-SelfTestRequest ${psQuote(m)} ${psString(u)} ${psString(b)} -ForApp 'other-app') { Out-Record RESULT 'yes' } else { Out-Record RESULT 'no' }`)].join('; '),
  );
  assert.deepEqual(other.RESULT, allowed.map(() => 'no'));
});

test("reading Fly.io's answers: the GraphQL codes first (UNAUTHORIZED and NOT_FOUND with HTTP 200), the message only as a fallback; the refused change only as recorded", { skip }, () => {
  const add = 'addCertificate';
  const gql = [
    [...FLY.ADD_OK, add, 'ok'],
    [...FLY.CHECK_OK, 'checkCertificate', 'ok'],
    [...FLY.DELETE_OK, 'deleteCertificate', 'ok'],
    [200, JSON.stringify({ errors: [], ...addOk(CHECK) }), add, 'ok'],
    // The answer of another field, or of another name: not what was asked.
    [...FLY.ADD_OK, 'checkCertificate', 'invalid'],
    [...FLY.ADD_OTHER_NAME, add, 'invalid'],
    [200, '{"data":{"addCertificate":null}}', add, 'invalid'],
    [...FLY.ADD_REFUSED, add, 'unauthorized'],
    [...FLY.CHECK_REFUSED, 'checkCertificate', 'unauthorized'],
    [...FLY.DELETE_REFUSED, 'deleteCertificate', 'unauthorized'],
    [...FLY.UNSET_REFUSED, 'unsetSecrets', 'unauthorized'],
    [...FLY.DELETE_NOT_FOUND, 'deleteCertificate', 'not-found'],
    [...FLY.CHECK_NOT_FOUND, 'checkCertificate', 'not-found'],
    // The code wins over the message; without a code, the message counts.
    [200, '{"errors":[{"message":"Could not find AppCertificate","extensions":{"code":"UNAUTHORIZED"}}]}', add, 'unauthorized'],
    [200, '{"errors":[{"message":"Not authorized to manage this app.","extensions":{"code":"NOT_FOUND"}}]}', add, 'not-found'],
    [200, '{"errors":[{"message":"Not authorized to manage this app."}],"data":{"addCertificate":null}}', add, 'unauthorized'],
    [200, '{"errors":[{"message":"Could not find AppCertificate"}],"data":{"deleteCertificate":null}}', 'deleteCertificate', 'not-found'],
    [200, '{"errors":[{"message":"Cannot query field \\"addCertificate\\" on type \\"Mutations\\".","extensions":{"code":"GRAPHQL_VALIDATION_FAILED"}}]}', add, 'invalid'],
    // HTTP refusals; a 404 of the GraphQL endpoint is no "not found" of a certificate.
    [...FLY.REVOKED, add, 'unauthorized'],
    [...FLY.REST_NOT_AUTHORIZED, add, 'unauthorized'],
    [404, '', add, 'invalid'],
    [400, '{"errors":[{"message":"Not authorized"}]}', add, 'invalid'],
    [500, '', add, 'server-error'],
    [502, 'Bad Gateway', add, 'server-error'],
    [0, '', add, 'unreachable'],
    [200, 'not json', add, 'invalid'],
    [200, '[]', add, 'invalid'],
  ];
  const refusedWrite = [
    [...FLY.UNSET_REFUSED, 'refused'],
    // Without "data" the field is null as well.
    [200, '{"errors":[{"message":"Not authorized to manage this app.","extensions":{"code":"UNAUTHORIZED"}}]}', 'refused'],
    [...FLY.UNSET_ALLOWED, 'allowed'],
    // The change was made: "allowed", whatever error comes with it.
    [200, '{"errors":[{"message":"Not authorized to manage this app.","extensions":{"code":"UNAUTHORIZED"}}],"data":{"unsetSecrets":{"release":{"id":"rel_fictional","version":7}}}}', 'allowed'],
    // Anything that is not the recorded refusal fails the test.
    [200, '{"errors":[{"message":"Not authorized to manage this app."}],"data":{"unsetSecrets":null}}', 'invalid'],
    [200, gqlError('unsetSecrets', 'Could not find App', 'NOT_FOUND', 40), 'invalid'],
    [200, '{"data":{"unsetSecrets":null}}', 'invalid'],
    [...FLY.REST_REFUSED, 'invalid'],
    [...FLY.REVOKED, 'invalid'],
    [500, '', 'server-error'],
    [0, '', 'unreachable'],
    [200, '', 'invalid'],
  ];
  const list = [
    [200, 'ok'],
    [201, 'ok'],
    [401, 'unauthorized'],
    [403, 'unauthorized'],
    [404, 'not-found'],
    [500, 'server-error'],
    [0, 'unreachable'],
    [409, 'invalid'],
  ];
  const r = run(
    [
      ...gql.map(([status, text, field]) => `Out-Record RESULT (Get-GraphqlVerdict ${status} ${psString(text)} '${field}' '${CHECK}')`),
      ...refusedWrite.map(([status, text]) => `Out-Record RESULT (Get-RefusedWriteVerdict ${status} ${psString(text)})`),
      ...list.map(([status]) => `Out-Record RESULT (Get-ProbeVerdict ${status} '')`),
      `Out-Record RESULT @((Get-GraphqlCode ${psString(FLY.DELETE_REFUSED[1])}), (Get-GraphqlCode ${psString(FLY.DELETE_NOT_FOUND[1])}), (Get-GraphqlCode ${psString(FLY.ADD_OK[1])}), (Get-GraphqlCode 'no json'))`,
    ].join('; '),
  );
  assert.deepEqual(r.RESULT.slice(0, gql.length), gql.map((c) => c[3]));
  assert.deepEqual(r.RESULT.slice(gql.length, gql.length + refusedWrite.length), refusedWrite.map((c) => c[2]));
  assert.deepEqual(r.RESULT.slice(gql.length + refusedWrite.length, -1), list.map((c) => c[1]));
  assert.deepEqual(r.RESULT.at(-1), ['UNAUTHORIZED', 'NOT_FOUND', '', '']);
});

test('the self-test against a fake Fly.io with the answers recorded on staging: the round trip, each step that fails, and the clean-up with your own sign-in', { skip }, () => {
  const cases = [
    ['every step passes', {}],
    ['a revoked key', { list: 'REVOKED' }],
    ['the list is refused', { list: 'REST_REFUSED' }],
    ['the add is refused', { add: 'ADD_REFUSED' }],
    ['the add is refused, but its answer holds the certificate', { add: 'ADD_PARTIAL' }],
    ['the add gets no answer', { add: 'NO_ANSWER' }],
    ['the add answers another name', { add: 'ADD_OTHER_NAME' }],
    ['the check is refused', { check: 'CHECK_REFUSED' }],
    ['the delete is refused', { delete: 'DELETE_REFUSED' }],
    ['the delete is refused and the clean-up fails', { delete: 'DELETE_REFUSED' }, `Add-FlyctlRule '^certs remove ' 1 '' ${psString(`Error: certificate not found (asked by ${EMAIL})`)}`],
    ['the delete gets no answer', { delete: 'NO_ANSWER' }],
    ['the delete finds nothing', { delete: 'DELETE_NOT_FOUND' }],
    ['the refused change is allowed', { unset: 'UNSET_ALLOWED' }],
    ['the refused change gets HTTP 403', { unset: 'REST_REFUSED' }],
  ];
  const code = cases.map(([name, answers, flyctl = '']) =>
    [
      `Out-Record CASE ${psQuote(name)}`,
      'Reset-Fly',
      'Reset-Flyctl',
      ...Object.entries(answers).map(([op, fixture]) => `$script:FlyAnswers['${op}'] = $F_${fixture}`),
      flyctl,
      `$r = Invoke-SelfTest -Token ${psQuote(LIMITED)} -App '${APP}'`,
      'Out-Record RESULT ([ordered]@{ result = $r; mayExist = $script:CheckMayExist; adviceShown = $script:CheckAdviceShown; name = $script:CheckName })',
    ]
      .filter(Boolean)
      .join('; '),
  );
  const result = run(code.join('; '), { raw: true });
  const by = byCase(result.stdout);
  const ops = (name) => by[name].SENT.map((s) => s.op);
  const failed = (name) => by[name].RESULT[0].result;
  const REMOVE = { args: `certs remove ${CHECK} --app ${APP} --yes`, token: '', input: '', file: '' };

  // Every step, in this order, with the limited key, each request exactly as the probes sent it; nothing to clean up.
  assert.deepEqual(ops('every step passes'), ['list', 'add', 'check', 'delete', 'unset']);
  assert.deepEqual(
    by['every step passes'].SENT.map((s) => [s.method, s.url, s.body]),
    [['GET', LIST, ''], ['POST', GQL, BODIES.add], ['POST', GQL, BODIES.check], ['POST', GQL, BODIES.delete], ['POST', GQL, BODIES.unset]],
  );
  for (const name of Object.keys(by)) for (const s of by[name].SENT) assert.equal(s.auth, LIMITED, name);
  assert.deepEqual(by['every step passes'].RESULT[0], { result: { Ok: true, Step: '', Verdict: 'ok', Status: 200, Code: '' }, mayExist: false, adviceShown: false, name: CHECK });
  assert.deepEqual(by['every step passes'].RAN, []);
  assert.deepEqual(by['every step passes'].SAY, []);

  // A refusal before the add: nothing was made, nothing is removed.
  assert.deepEqual(ops('a revoked key'), ['list']);
  assert.deepEqual(failed('a revoked key'), { Ok: false, Step: 'list', Verdict: 'unauthorized', Status: 401, Code: '' });
  assert.deepEqual(failed('the list is refused'), { Ok: false, Step: 'list', Verdict: 'unauthorized', Status: 403, Code: '' });
  assert.deepEqual(ops('the add is refused'), ['list', 'add']);
  assert.deepEqual(failed('the add is refused'), { Ok: false, Step: 'add', Verdict: 'unauthorized', Status: 200, Code: 'UNAUTHORIZED' });
  for (const name of ['a revoked key', 'the list is refused', 'the add is refused']) {
    assert.deepEqual(by[name].RAN, [], name);
    assert.equal(by[name].RESULT[0].mayExist, false, name);
  }

  // The add may have made the name (no answer, an unexpected answer, a refusal that came with the certificate), or it
  // surely did (a later step failed): the name is removed with your own sign-in - "certs remove", no token, no input -
  // and the window says so (the name once: JAWS just read it).
  for (const name of [
    'the add is refused, but its answer holds the certificate',
    'the add gets no answer',
    'the add answers another name',
    'the check is refused',
    'the delete is refused',
    'the delete gets no answer',
  ]) {
    assert.deepEqual(by[name].RAN, [REMOVE], name);
    assert.equal(by[name].RESULT[0].mayExist, false, name);
    assert.deepEqual(by[name].SAY, ['The key did not pass the test.', `The test name ${CHECK} may still be at Fly.io. Removing it with your sign-in...`, 'Removed: the test name is gone from Fly.io.'], name);
  }
  assert.deepEqual(ops('the add is refused, but its answer holds the certificate'), ['list', 'add']);
  assert.deepEqual(failed('the add is refused, but its answer holds the certificate'), { Ok: false, Step: 'add', Verdict: 'unauthorized', Status: 200, Code: 'UNAUTHORIZED' });
  assert.deepEqual(failed('the add gets no answer'), { Ok: false, Step: 'add', Verdict: 'unreachable', Status: 0, Code: '' });
  assert.deepEqual(failed('the add answers another name'), { Ok: false, Step: 'add', Verdict: 'invalid', Status: 200, Code: '' });
  assert.deepEqual(ops('the check is refused'), ['list', 'add', 'check']);
  assert.deepEqual(failed('the check is refused'), { Ok: false, Step: 'check', Verdict: 'unauthorized', Status: 200, Code: 'UNAUTHORIZED' });
  assert.deepEqual(ops('the delete is refused'), ['list', 'add', 'check', 'delete']);
  assert.deepEqual(failed('the delete is refused'), { Ok: false, Step: 'delete', Verdict: 'unauthorized', Status: 200, Code: 'UNAUTHORIZED' });
  assert.deepEqual(failed('the delete gets no answer'), { Ok: false, Step: 'delete', Verdict: 'unreachable', Status: 0, Code: '' });

  // The clean-up fails too: the name may stay, and the window gives the command to remove it by hand - no table to read
  // first - without the e-mail address flyctl put into its message.
  const stuck = by['the delete is refused and the clean-up fails'];
  assert.deepEqual(stuck.RAN, [REMOVE]);
  assert.equal(stuck.RESULT[0].mayExist, true);
  assert.equal(stuck.RESULT[0].adviceShown, true);
  assert.deepEqual(stuck.SAY, [
    'The key did not pass the test.',
    `The test name ${CHECK} may still be at Fly.io. Removing it with your sign-in...`,
    'flyctl could not remove it: Error: certificate not found (asked by <e-mail>)',
    `To remove it, run: flyctl certs remove ${CHECK} --app ${APP} --yes`,
    'If the name is already gone, flyctl only answers with an error, and nothing changes.',
  ]);

  // The delete found nothing: nothing is left, nothing to remove - but the test failed.
  assert.deepEqual(failed('the delete finds nothing'), { Ok: false, Step: 'delete', Verdict: 'not-found', Status: 200, Code: 'NOT_FOUND' });
  assert.deepEqual(by['the delete finds nothing'].RAN, []);
  assert.equal(by['the delete finds nothing'].RESULT[0].mayExist, false);

  // The change the key must not make: allowed, or answered in any other way than the recorded refusal - the test
  // fails (the test name was deleted before, so nothing is removed).
  assert.deepEqual(ops('the refused change is allowed'), ['list', 'add', 'check', 'delete', 'unset']);
  assert.deepEqual(failed('the refused change is allowed'), { Ok: false, Step: 'refused-write', Verdict: 'allowed', Status: 200, Code: '' });
  assert.deepEqual(failed('the refused change gets HTTP 403'), { Ok: false, Step: 'refused-write', Verdict: 'invalid', Status: 403, Code: '' });
  for (const name of ['the refused change is allowed', 'the refused change gets HTTP 403']) {
    assert.deepEqual(by[name].RAN, [], name);
    assert.equal(by[name].RESULT[0].mayExist, false, name);
  }
  for (const name of Object.keys(by)) for (const line of by[name].SAY) assert.doesNotMatch(line, /@|fm2_/, name);
  // Each line fits a window of 120 columns (with the prefix and the production app's name).
  for (const name of Object.keys(by)) {
    for (const line of by[name].SAY) {
      const shown = `[domain-key] ${line.split(APP).join('yourpersonaldiary')}`;
      assert.ok(shown.length <= 120, `${name}: ${shown.length}: ${shown}`);
    }
  }
});

test('its flyctl guard: the token only for "tokens attenuate", the stored line only for "secrets import", "tokens revoke" only after YES for a listed key, "certs remove" only for the test name', { skip }, () => {
  const tmp = 'C:\\Temp\\diary-domain-key-caveats-0123456789abcdef0123456789abcdef.json';
  const allowed = [
    ['auth whoami', false, false],
    [`tokens create deploy --app ${APP} --name "${NAME}" --expiry 43800h`, false, false],
    [`tokens attenuate --file "${tmp}"`, true, false],
    [`secrets import --app ${APP}`, false, true],
    [`secrets import --app ${APP} --stage`, false, true],
    [`tokens list --app ${APP}`, false, false],
    ['tokens revoke tok_old0001', false, false],
    [`certs remove ${CHECK} --app ${APP} --yes`, false, false],
  ];
  const refused = [
    // The token goes to "tokens attenuate" only, the stored line to "secrets import" only.
    ['auth whoami', true, false],
    [`tokens create deploy --app ${APP} --name "${NAME}" --expiry 43800h`, true, false],
    [`tokens attenuate --file "${tmp}"`, false, false],
    [`tokens attenuate --file "${tmp}"`, true, true],
    [`tokens attenuate --file "C:\\Temp\\other.json"`, true, false],
    [`secrets import --app ${APP}`, false, false],
    [`secrets import --app ${APP}`, true, true],
    [`secrets import --app other-app`, false, true],
    [`tokens list --app ${APP}`, false, true],
    [`tokens revoke tok_old0001`, true, false],
    [`certs remove ${CHECK} --app ${APP} --yes`, true, false],
    // Only this run's token, for this app, with this name and lifetime.
    [`tokens create deploy --app ${APP} --name "${NAME}" --expiry 87600h`, false, false],
    [`tokens create deploy --app other-app --name "${NAME}" --expiry 43800h`, false, false],
    [`tokens create org --name "${NAME}" --expiry 43800h`, false, false],
    [`tokens create deploy --app ${APP} --name "Website domain card 2026-12-14 09:00 UTC" --expiry 43800h`, false, false],
    // Nothing is ever unset, set, revoked or removed but these.
    [`secrets unset DIARY_FLY_DOMAIN_TOKEN --app ${APP}`, false, false],
    [`secrets unset DIARY_FLY_API_TOKEN --app ${APP}`, false, false],
    [`secrets set DIARY_FLY_DOMAIN_TOKEN=x --app ${APP}`, false, false],
    [`tokens list --app other-app`, false, false],
    [`tokens list --app ${APP} --json`, false, false],
    ['tokens revoke tok_other01', false, false],
    ['tokens revoke tok_old0001 tok_other01', false, false],
    ['tokens revoke -a', false, false],
    // Listed after YES, but it would read as an option of flyctl.
    ['tokens revoke -flag00001', false, false],
    ['tokens revoke tok_old0001\n', false, false],
    [`certs remove ${CHECK} --app ${APP}`, false, false],
    [`certs remove yourpersonaldiary.app --app ${APP} --yes`, false, false],
    [`certs remove www.yourpersonaldiary.app --app ${APP} --yes`, false, false],
    [`certs remove diary-key-check-ffffffff.example.com --app ${APP} --yes`, false, false],
    [`certs remove ${CHECK} --app other-app --yes`, false, false],
    [`certs add ${CHECK} --app ${APP}`, false, false],
    [`apps destroy ${APP} --yes`, false, false],
    [`machines restart --app ${APP}`, false, false],
    [`volumes destroy vol_fictional --app ${APP} --yes`, false, false],
    [`ssh console --app ${APP}`, false, false],
    ['auth whoami --access-token x', false, false],
  ];
  const ask = ([args, withToken, withInput]) => `if (Test-FlyctlCall ${psString(args)} $${withToken} $${withInput}) { Out-Record RESULT 'yes' } else { Out-Record RESULT 'no' }`;
  const r = run(
    [
      // As after YES for earlier keys, during a run whose test name is CHECK.
      `$script:RevokeIds = @('tok_old0001', '-flag00001'); $script:CheckName = '${CHECK}'`,
      ...[...allowed, ...refused].map(ask),
      // Refused commands never reach flyctl: Invoke-Flyctl throws before the (fake) process starts.
      ...refused.map(([args, withToken, withInput]) => `try { [void](Invoke-Flyctl -Arguments ${psString(args)} -Token '${withToken ? 'FlyV1 fm2_fictional' : ''}' -StdinText '${withInput ? 'X=1' : ''}'); Out-Record RESULT 'ran' } catch { Out-Record RESULT 'refused' }`),
      // Before YES (no listed key) no revoke passes; without a test name no "certs remove" passes.
      "$script:RevokeIds = @(); $script:CheckName = ''",
      ask(['tokens revoke tok_old0001', false, false]),
      ask([`certs remove ${CHECK} --app ${APP} --yes`, false, false]),
    ].join('; '),
  );
  const n = allowed.length + refused.length;
  assert.deepEqual(r.RESULT.slice(0, n), [...allowed.map(() => 'yes'), ...refused.map(() => 'no')]);
  assert.deepEqual(r.RESULT.slice(n, n + refused.length), refused.map(() => 'refused'));
  assert.deepEqual(r.RESULT.slice(n + refused.length), ['no', 'no']);
  assert.deepEqual(r.RAN, []);
});

test('the table of "flyctl tokens list" (no JSON in flyctl v0.5.12): the rows, a revoked row, the header - and never the e-mail address of CREATED BY', { skip }, () => {
  const rows = [ROW.new, ROW.old1, ROW.revoked, ROW.disk, ROW.probe, ROW.old2, ROW.sameMinute, ROW.noSpace, ROW.lower];
  const odd = [
    ['tok_bar0001', `Website domain card ${BAR} 2026-12-03 08:00 UTC`, EMAIL, '2031-12-02 08:00:00 +0000 UTC', ''],
    ['-flag00001', 'Website domain card 2026-12-04 08:00 UTC', EMAIL, '2031-12-03 08:00:00 +0000 UTC', ''],
    ['tok 00001', 'Website domain card 2026-12-04 09:00 UTC', EMAIL, '2031-12-03 09:00:00 +0000 UTC', ''],
    [`t${'x'.repeat(80)}`, 'Website domain card 2026-12-04 10:00 UTC', EMAIL, '2031-12-03 10:00:00 +0000 UTC', ''],
    ['tok_noname1', '', EMAIL, '2031-12-03 11:00:00 +0000 UTC', ''],
  ];
  const tables = {
    padded: tokenTable(rows),
    trimmed: tokenTable(rows, { trimEnd: true }),
    crlf: tokenTable(rows, { eol: '\r\n' }),
    odd: tokenTable([ROW.old1, ...odd]),
    // Read in another code page, U+2502 is lost: then nothing is read, never a wrong cell.
    lost: tokenTable(rows).split(BAR).join('?'),
    firstRun: tokenTable([ROW.new, ROW.disk]),
    empty: '',
  };
  const code = Object.entries(tables).map(([name, text]) =>
    [`Out-Record CASE '${name}'`, `$rows = ConvertFrom-TokenTable ${psString(text)}`, 'Out-Record RESULT @($rows)', `$earlier = Select-EarlierKeys $rows ${psQuote(NAME)}`, 'Out-Record RESULT @($earlier | ForEach-Object { $_.Id })'].join('; '),
  );
  const result = run([...code, `Out-Record CASE 'expiry'`, "Out-Record RESULT @((Get-ExpiryText '2031-11-30 08:00:12 +0000 UTC'), (Get-ExpiryText ''), (Get-ExpiryText 'never'))"].join('; '), { raw: true });
  const by = byCase(result.stdout);
  const expected = rows.map(([Id, Name, , Expires, Revoked]) => ({ Id, Name, Expires, Revoked }));
  for (const name of ['padded', 'trimmed', 'crlf']) {
    // Every key row with its four cells - the title line and the row of column names are no rows.
    assert.deepEqual(by[name].RESULT[0], expected, name);
    // Only the earlier keys of the Domain card: not revoked, not the new key (nor one of the same name), not the
    // disk key, not a probe key, not a name that only looks alike.
    assert.deepEqual(by[name].RESULT[1], ['tok_old0001', 'tok_old0002'], name);
  }
  // CREATED BY holds the owner's e-mail address: it is never read into a row.
  assert.doesNotMatch(result.stdout, /owner\.fictional|@example\.com/);
  for (const row of by.padded.RESULT[0]) assert.deepEqual(Object.keys(row), ['Id', 'Name', 'Expires', 'Revoked']);
  // A revoked key stays listed, with its time: read, then left out.
  assert.equal(by.padded.RESULT[0][2].Revoked, '2026-11-21 09:15:00 +0000 UTC');
  // Rows that cannot be read safely are left out: a name with U+2502, an ID that is no ID (a space, too long), no name.
  // An ID that starts with a dash is read (K1-PROBES.md allows it): step 6 names that key, never revokes it.
  assert.deepEqual(by.odd.RESULT[0].map((r) => r.Id), ['tok_old0001', '-flag00001']);
  assert.deepEqual(by.lost.RESULT[0], []);
  assert.deepEqual(by.firstRun.RESULT[1], []);
  assert.deepEqual(by.empty.RESULT[0], []);
  assert.deepEqual(by.expiry.RESULT[0], ['2031-11-30', 'unknown', 'unknown']);
});

test('the earlier keys: named with their expiry date only, revoked only after YES and only those; Enter alone revokes nothing; a first run lists nothing and asks nothing', { skip }, () => {
  const table = (...rows) => psString(tokenTable(rows));
  const cases = [
    ['a first run', `Add-FlyctlRule '^tokens list ' 0 ${table(ROW.new, ROW.revoked, ROW.disk, ROW.probe)}`, []],
    ['two earlier keys, YES', `Add-FlyctlRule '^tokens list ' 0 ${table(ROW.new, ROW.old1, ROW.revoked, ROW.old2, ROW.disk)}`, ['YES']],
    ['one earlier key, yes in small letters', `Add-FlyctlRule '^tokens list ' 0 ${table(ROW.old1, ROW.new)}`, ['yes']],
    ['two earlier keys, Enter alone', `Add-FlyctlRule '^tokens list ' 0 ${table(ROW.new, ROW.old1, ROW.old2)}`, ['']],
    ['two earlier keys, no', `Add-FlyctlRule '^tokens list ' 0 ${table(ROW.new, ROW.old1, ROW.old2)}`, ['no']],
    ['two earlier keys, nothing typed (no console)', `Add-FlyctlRule '^tokens list ' 0 ${table(ROW.new, ROW.old1, ROW.old2)}`, []],
    ['two earlier keys, YES, one revoke fails', `Add-FlyctlRule '^tokens list ' 0 ${table(ROW.new, ROW.old1, ROW.old2)}; Add-FlyctlRule '^tokens revoke tok_old0001\\z' 1 '' 'Error: token not found'`, ['YES']],
    ['the list fails', `Add-FlyctlRule '^tokens list ' 1 '' ${psString(`Error: not authorized for ${EMAIL}`)}`, ['YES']],
    ['an earlier key whose ID starts with a dash, YES', `Add-FlyctlRule '^tokens list ' 0 ${table(ROW.new, ROW.old1, ROW.dash)}`, ['YES']],
    ['only a key whose ID starts with a dash', `Add-FlyctlRule '^tokens list ' 0 ${table(ROW.dash, ROW.new)}`, ['YES']],
    ['two earlier keys and one whose ID starts with a dash, Enter alone', `Add-FlyctlRule '^tokens list ' 0 ${table(ROW.new, ROW.old1, ROW.dash, ROW.old2)}`, ['']],
    // The review of SERVER-C2: a list that exits 0 but cannot be read (another separator, as a later flyctl might
    // print), and a list whose row of the new key carries a cut name - which would make the new key look earlier.
    ['a list that cannot be read', `Add-FlyctlRule '^tokens list ' 0 ${psString(tokenTable([ROW.new, ROW.old1]).split(BAR).join('|'))}`, ['YES']],
    ['the new key with a cut name', `Add-FlyctlRule '^tokens list ' 0 ${table(['tok_new0001', NAME.slice(0, 30), EMAIL, '2031-12-12 10:05:41 +0000 UTC', ''], ROW.old1)}`, ['YES']],
  ];
  const code = cases.map(([name, rules, typed]) =>
    [
      `Out-Record CASE ${psQuote(name)}`,
      'Reset-Flyctl',
      rules,
      '$script:Typed.Clear()',
      ...typed.map((t) => `$script:Typed.Enqueue(${psQuote(t)})`),
      `$read = Invoke-EarlierKeys -App '${APP}' -NewName ${psQuote(NAME)}`,
      'Out-Record RESULT ([ordered]@{ read = $read; revokeIds = @($script:RevokeIds) })',
    ].join('; '),
  );
  const result = run(code.join('; '), { raw: true });
  const by = byCase(result.stdout);
  const args = (name) => by[name].RAN.map((r) => r.args);
  const LISTED = `tokens list --app ${APP}`;
  const QUESTION2 = 'Revoke these 2 earlier keys? Type YES and press Enter; Enter alone keeps them.';
  const NAMED = ['There are 2 earlier domain keys:', 'Website domain card 2026-12-01 08:00 UTC, expires 2031-11-30.', 'Website domain card 2026-12-05 19:30 UTC, expires 2031-12-04.', QUESTION2];
  const KEPT = `Kept. To revoke one: flyctl tokens list -a ${APP}, then flyctl tokens revoke <ID> of its row.`;

  // A first run: the list is read (with your own sign-in), nothing is named, nothing is asked, nothing revoked.
  assert.deepEqual(args('a first run'), [LISTED]);
  assert.deepEqual(by['a first run'].SAY, ['Looking for earlier domain keys...', 'There are no earlier domain keys.']);
  assert.deepEqual(by['a first run'].ASKED, []);

  // YES: exactly the listed keys are revoked, in the order of the list; the guard allows nothing else afterwards.
  assert.deepEqual(args('two earlier keys, YES'), [LISTED, 'tokens revoke tok_old0001', 'tokens revoke tok_old0002']);
  assert.deepEqual(by['two earlier keys, YES'].SAY, [
    'Looking for earlier domain keys...',
    ...NAMED,
    'Revoked: Website domain card 2026-12-01 08:00 UTC.',
    'Revoked: Website domain card 2026-12-05 19:30 UTC.',
  ]);
  assert.deepEqual(by['two earlier keys, YES'].ASKED, ['[domain-key] Your answer']);
  for (const r of by['two earlier keys, YES'].RAN) assert.equal(r.token, '');
  assert.deepEqual(args('one earlier key, yes in small letters'), [LISTED, 'tokens revoke tok_old0001']);
  assert.deepEqual(by['one earlier key, yes in small letters'].SAY.slice(1, 4), [
    'There is 1 earlier domain key:',
    'Website domain card 2026-12-01 08:00 UTC, expires 2031-11-30.',
    'Revoke this earlier key? Type YES and press Enter; Enter alone keeps it.',
  ]);

  // Anything but YES keeps them all.
  for (const name of ['two earlier keys, Enter alone', 'two earlier keys, no', 'two earlier keys, nothing typed (no console)']) {
    assert.deepEqual(args(name), [LISTED], name);
    assert.deepEqual(by[name].SAY, ['Looking for earlier domain keys...', ...NAMED, KEPT], name);
    assert.deepEqual(by[name].ASKED, ['[domain-key] Your answer'], name);
  }

  // One revoke fails: it says so and goes on with the next one.
  assert.deepEqual(args('two earlier keys, YES, one revoke fails'), [LISTED, 'tokens revoke tok_old0001', 'tokens revoke tok_old0002']);
  assert.deepEqual(by['two earlier keys, YES, one revoke fails'].SAY.slice(-2), [
    'Could not revoke Website domain card 2026-12-01 08:00 UTC: Error: token not found',
    'Revoked: Website domain card 2026-12-05 19:30 UTC.',
  ]);

  // The list fails: nothing is asked or revoked, and the run goes on (the final lines say how to revoke by hand).
  assert.deepEqual(args('the list fails'), [LISTED]);
  assert.deepEqual(by['the list fails'].SAY, ['Looking for earlier domain keys...', 'flyctl could not list the keys: Error: not authorized for <e-mail>']);
  assert.deepEqual(by['the list fails'].ASKED, []);
  assert.equal(by['the list fails'].RESULT[0].read, false);

  // A key whose ID starts with a dash: named, with how to revoke it by hand; YES revokes only the others.
  const DASH = [
    'This script does not revoke Website domain card 2026-12-03 08:00 UTC: its ID starts with a dash.',
    `To revoke it: flyctl tokens list -a ${APP}, then flyctl tokens revoke -- <ID> of its row.`,
  ];
  assert.deepEqual(args('an earlier key whose ID starts with a dash, YES'), [LISTED, 'tokens revoke tok_old0001']);
  assert.deepEqual(by['an earlier key whose ID starts with a dash, YES'].SAY, [
    'Looking for earlier domain keys...',
    'There are 2 earlier domain keys:',
    'Website domain card 2026-12-01 08:00 UTC, expires 2031-11-30.',
    'Website domain card 2026-12-03 08:00 UTC, expires 2031-12-02.',
    ...DASH,
    'Revoke the one key that this script can revoke? Type YES and press Enter; Enter alone keeps it.',
    'Revoked: Website domain card 2026-12-01 08:00 UTC.',
  ]);
  // Only such a key: named, nothing asked, nothing revoked.
  assert.deepEqual(args('only a key whose ID starts with a dash'), [LISTED]);
  assert.deepEqual(by['only a key whose ID starts with a dash'].SAY, ['Looking for earlier domain keys...', 'There is 1 earlier domain key:', 'Website domain card 2026-12-03 08:00 UTC, expires 2031-12-02.', ...DASH]);
  assert.deepEqual(by['only a key whose ID starts with a dash'].ASKED, []);
  // Two the script can revoke next to such a key: the question counts them.
  assert.deepEqual(args('two earlier keys and one whose ID starts with a dash, Enter alone'), [LISTED]);
  assert.deepEqual(by['two earlier keys and one whose ID starts with a dash, Enter alone'].SAY.slice(-2), [
    'Revoke the 2 keys that this script can revoke? Type YES and press Enter; Enter alone keeps them.',
    KEPT,
  ]);

  // The list was read but the new key is not in it (another table, a cut name): nothing is offered, asked or revoked -
  // not even the key the run just stored - and the final lines say how to revoke the earlier keys by hand (read false).
  const UNREAD = ['Looking for earlier domain keys...', 'The list of keys could not be read: the new key is not in it, so this script revokes nothing.'];
  for (const name of ['a list that cannot be read', 'the new key with a cut name']) {
    assert.deepEqual(args(name), [LISTED], name);
    assert.deepEqual(by[name].SAY, UNREAD, name);
    assert.deepEqual(by[name].ASKED, [], name);
    assert.equal(by[name].RESULT[0].read, false, name);
  }

  const notRead = ['the list fails', 'a list that cannot be read', 'the new key with a cut name'];
  for (const [name] of cases) {
    // The guard's list is empty again after the step; the e-mail address and the IDs are never said.
    assert.deepEqual(by[name].RESULT[0].revokeIds, [], name);
    for (const line of by[name].SAY) assert.doesNotMatch(line, /@|tok_/, name);
    if (!notRead.includes(name)) assert.equal(by[name].RESULT[0].read, true, name);
    // Each line fits a window of 120 columns (with the prefix and the production app's name), the error text of
    // flyctl aside.
    for (const line of by[name].SAY.filter((l) => !l.startsWith('flyctl could not') && !l.startsWith('Could not revoke'))) {
      const shown = `[domain-key] ${line.split(APP).join('yourpersonaldiary')}`;
      assert.ok(shown.length <= 120, `${name}: ${shown.length}: ${shown}`);
    }
  }
});

test('the two real transports, offline: the key reaches flyctl only in its own environment and on its input (no byte-order mark), a token left in this window never does; HTTP refuses other methods', { skip }, () => {
  // A hidden child Windows PowerShell stands in for flyctl (flyctl never runs here): it reports the bytes on its
  // standard input, its FLY_API_TOKEN and FLY_ACCESS_TOKEN, and a U+2502 in UTF-8, then exits with 7.
  // No cmdlet in it (a module loading for the first time could print progress on standard error).
  const child = [
    '$ms = [System.IO.MemoryStream]::new()',
    '[Console]::OpenStandardInput().CopyTo($ms)',
    '$in = [Convert]::ToBase64String($ms.ToArray())',
    "$api = [Environment]::GetEnvironmentVariable('FLY_API_TOKEN')",
    "$access = [Environment]::GetEnvironmentVariable('FLY_ACCESS_TOKEN')",
    '$bytes = [Text.Encoding]::UTF8.GetBytes("in=[$in] api=[$api] access=[$access] bar=[" + [char]0x2502 + "]")',
    '$out = [Console]::OpenStandardOutput()',
    '$out.Write($bytes, 0, $bytes.Length)',
    '$out.Flush()',
    "[Console]::Error.Write('err-line')",
    'exit 7',
  ].join('\n');
  const childArgs = `-NoProfile -NonInteractive -ExecutionPolicy Bypass -EncodedCommand ${Buffer.from(child, 'utf16le').toString('base64')}`;
  const SECRET = 'FlyV1 fm2_childonlyfictional';
  const out = ps(
    [
      '$FlyctlPath = (Get-Command powershell.exe).Source',
      // Tokens left in this window by chance: they must not reach the child.
      "$env:FLY_API_TOKEN = 'FlyV1 fm2_leftoverfictional'",
      "$env:FLY_ACCESS_TOKEN = 'fo1_leftoverfictional'",
      '$before = [Console]::InputEncoding.CodePage',
      `$a = Start-Flyctl -Arguments '${childArgs}' -Token '${SECRET}' -StdinText "DIARY_FLY_DOMAIN_TOKEN=${SECRET}\`n"`,
      `$b = Start-Flyctl -Arguments '${childArgs}'`,
      "function Out-Run($r) { [Console]::Out.WriteLine('@@RUN ' + (ConvertTo-Json -Compress -InputObject ([ordered]@{ exit = $r.ExitCode; out = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($r.StdOut)); err = $r.StdErr }))) }",
      'Out-Run $a',
      'Out-Run $b',
      "[Console]::Out.WriteLine('@@AFTER ' + (ConvertTo-Json -Compress -InputObject ([ordered]@{ api = $env:FLY_API_TOKEN; access = $env:FLY_ACCESS_TOKEN; encodingKept = ([Console]::InputEncoding.CodePage -eq $before) })))",
      // HTTP: a relative address fails inside .NET before anything leaves this computer - the answer is "no answer".
      "$r = Send-FlyRequest -Method 'POST' -Url 'not-a-url' -Token 'FlyV1 fm2_fictional' -Body '{}'",
      "[Console]::Out.WriteLine('@@HTTP ' + (ConvertTo-Json -Compress -InputObject ([ordered]@{ status = $r.Status; body = $r.Body; timeout = $script:Http.Timeout.TotalSeconds; maxAnswer = $script:Http.MaxResponseContentBufferSize })))",
      ...['DELETE', 'PUT', 'post'].map((m) => `try { [void](Send-FlyRequest -Method '${m}' -Url 'not-a-url' -Token 'x'); [Console]::Out.WriteLine('@@REFUSED sent') } catch { [Console]::Out.WriteLine('@@REFUSED ' + $_.Exception.Message) }`),
    ].join('\r\n'),
  );
  const records = (kind) => out.split(/\r?\n/).filter((l) => l.startsWith(`@@${kind} `)).map((l) => l.slice(kind.length + 3));
  const [withKey, without] = records('RUN').map((l) => JSON.parse(l));
  const decode = (b64) => Buffer.from(b64, 'base64').toString('utf8');
  const stdinOf = (text) => Buffer.from(text, 'utf8').toString('base64');
  // With the key: in the child's FLY_API_TOKEN, and the line on its input exactly - no byte-order mark in front.
  assert.equal(decode(withKey.out), `in=[${stdinOf(`DIARY_FLY_DOMAIN_TOKEN=${SECRET}\n`)}] api=[${SECRET}] access=[] bar=[${BAR}]`);
  assert.equal(withKey.exit, 7);
  assert.equal(withKey.err, 'err-line');
  // Without: your own sign-in - neither token of this window, no input.
  assert.equal(decode(without.out), `in=[] api=[] access=[] bar=[${BAR}]`);
  // This window keeps what it had (the key never enters its environment), and its input encoding is restored.
  assert.deepEqual(JSON.parse(records('AFTER')[0]), { api: 'FlyV1 fm2_leftoverfictional', access: 'fo1_leftoverfictional', encodingKept: true });
  // At most 1 MiB of an answer is read, as the server's own Fly.io transports (HttpClient's default would be 2 GB).
  assert.deepEqual(JSON.parse(records('HTTP')[0]), { status: 0, body: '', timeout: 30, maxAnswer: 1048576 });
  assert.deepEqual(records('REFUSED'), ['DELETE', 'PUT', 'post'].map((m) => `refused: this script sends only GET and POST, never ${m}`));
});

test('the answer typed in the window is trimmed, and is empty when there is no console (Read-Host fails under -NonInteractive)', { skip }, () => {
  const out = ps(
    [
      // This process runs with -NonInteractive: the real Read-Host throws, and the answer is empty - never YES.
      "$a = Read-Answer 'x'; \"[$a]\"",
      "function Read-Host { param($Prompt) '  yes  ' }",
      "$a = Read-Answer 'x'; \"[$a]\"",
      'function Read-Host { param($Prompt) $null }',
      "$a = Read-Answer 'x'; \"[$a]\"",
    ].join('\r\n'),
  );
  assert.deepEqual(out.split(/\r?\n/), ['[]', '[yes]', '[]']);
});

test("a whole first run with -Now (the card's line): what goes where, and that a first run asks nothing", { skip }, () => {
  const r = run('Invoke-Setup; Out-Record RESULT ([ordered]@{ env = [string]$env:FLY_API_TOKEN; madeToken = $script:MadeToken; storing = $script:Storing })');
  const args = r.RAN.map((x) => x.args);
  assert.equal(args.length, 5, JSON.stringify(args));
  assert.equal(args[0], 'auth whoami');
  assert.equal(args[1], `tokens create deploy --app ${APP} --name "${NAME}" --expiry 43800h`);
  const caveatsFile = CAVEATS_FILE.exec(args[2]);
  assert.ok(caveatsFile, args[2]);
  assert.equal(args[3], `secrets import --app ${APP}`);
  assert.equal(args[4], `tokens list --app ${APP}`);
  // The deploy token goes only to "tokens attenuate", in that program's environment; every other command runs with
  // your own sign-in. The caveats file holds the caveat and nothing else, and it is gone afterwards.
  assert.deepEqual(r.RAN.map((x) => x.token), ['', '', DEPLOY, '', '']);
  assert.equal(r.RAN[2].file, K1_CAVEATS);
  assert.equal(existsSync(caveatsFile[1]), false);
  // The limited key goes only to Fly.io (the self-test) and to "secrets import", on its standard input.
  assert.deepEqual(r.RAN.map((x) => x.input), ['', '', '', `DIARY_FLY_DOMAIN_TOKEN=${LIMITED}\n`, '']);
  assert.deepEqual(r.SENT.map((s) => s.op), ['list', 'add', 'check', 'delete', 'unset']);
  for (const s of r.SENT) assert.equal(s.auth, LIMITED);
  // No token on a command line or in this process; nothing asked; nothing printed outside Say.
  for (const a of args) assert.doesNotMatch(a, /fm2_|FlyV1/);
  assert.deepEqual(r.RESULT[0], { env: '', madeToken: NAME, storing: false });
  assert.deepEqual(r.ASKED, []);
  assert.equal(r.host, '');
  assert.deepEqual(r.SAY, [
    `Creating the deploy token '${NAME}' (valid 5 years)...`,
    "Limiting it to the app's security certificates...",
    'Testing the limited key at Fly.io with a test name. This takes a few seconds.',
    'The key passed the test.',
    "Fly.io let it add, check and delete a test name, and refused it a change of the app's secrets.",
    'Storing the key and restarting the server, for about a minute...',
    // Said before the question about the earlier keys: flyctl returned only once the server restarted with the key.
    'Stored. The server restarted with the new key.',
    'Looking for earlier domain keys...',
    'There are no earlier domain keys.',
    'Done. The domain key is stored on the server as the secret DIARY_FLY_DOMAIN_TOKEN.',
    'The Domain card shows the next step by itself within about a minute.',
    `The key is the deploy token named "${NAME}".`,
    "It can read the app and add, check and delete the app's security certificates.",
    'According to the tests at Fly.io, it cannot change anything else.',
    "Whoever got hold of it, for example by breaking into the server, could delete your domain's certificates.",
    'The domain would then stop working until it is connected again in the card.',
    'They could also add certificates for other names, which can cost money at Fly.io.',
    `If you suspect that, revoke the key at once: flyctl tokens list -a ${APP},`,
    `then flyctl tokens revoke <ID> of the key named "${NAME}".`,
    `To turn the card's key off: flyctl secrets unset DIARY_FLY_DOMAIN_TOKEN --app ${APP}`,
    'The server then restarts, for about a minute.',
  ]);
  for (const line of r.SAY) assert.doesNotMatch(line, /fm2_|@/);
  // A PowerShell window is 120 columns wide and cuts a longer line in the middle of a word (JAWS then reads two halves):
  // every line of the run fits, with the prefix and the production app's name.
  for (const line of r.SAY) {
    const shown = `[domain-key] ${line.split(APP).join('yourpersonaldiary')}`;
    assert.ok(shown.length <= 120, `${shown.length}: ${shown}`);
  }
});

test('whole runs: earlier keys after YES, -Stage, the question without -Now or -Stage', { skip }, () => {
  const earlier = run(`Add-FlyctlRule '^tokens list ' 0 ${psString(tokenTable([ROW.old1, ROW.new, ROW.old2]))}; $script:Typed.Enqueue('YES'); Invoke-Setup`);
  assert.deepEqual(earlier.RAN.map((x) => x.args).slice(3), [`secrets import --app ${APP}`, `tokens list --app ${APP}`, 'tokens revoke tok_old0001', 'tokens revoke tok_old0002']);
  assert.deepEqual(earlier.ASKED, ['[domain-key] Your answer']);
  assert.equal(earlier.SAY.some((l) => l.startsWith('Every run of this script makes a new key')), false);

  // -Stage: stored for the next update, no restart, and no earlier key is touched (the old one is still in use).
  const staged = run('Invoke-Setup', { flags: '-Stage' });
  assert.deepEqual(staged.RAN.map((x) => x.args).slice(3), [`secrets import --app ${APP} --stage`]);
  assert.deepEqual(staged.ASKED, []);
  assert.ok(staged.SAY.includes('Storing the key for the next update of the server...'));
  assert.ok(staged.SAY.includes('The server starts using it with its next update. Until then nothing changes.'));
  assert.deepEqual(staged.SAY.slice(-2), ['Every run of this script makes a new key.', 'Once this one is in use, revoke the earlier "Website domain card ..." keys the same way.']);
  // Nothing says "stored, restarted" for a key that waits for the next update.
  assert.equal(staged.SAY.includes('Stored. The server restarted with the new key.'), false);

  // -Now, but the list of keys cannot be read: nothing is revoked, and the key is already in use - so the last line
  // says "in use now", not "once it is in use".
  const unreadable = run(`Add-FlyctlRule '^tokens list ' 0 ${psString(tokenTable([ROW.old1]))}; $script:Typed.Enqueue('YES'); Invoke-Setup`);
  assert.deepEqual(unreadable.RAN.map((x) => x.args).slice(3), [`secrets import --app ${APP}`, `tokens list --app ${APP}`]);
  assert.deepEqual(unreadable.ASKED, []);
  assert.ok(unreadable.SAY.includes('The list of keys could not be read: the new key is not in it, so this script revokes nothing.'));
  assert.deepEqual(unreadable.SAY.slice(-2), ['Every run of this script makes a new key.', 'This one is in use now. Revoke the earlier "Website domain card ..." keys the same way.']);

  // Neither -Now nor -Stage: the question; Enter stages, NOW (any case) stores now and then looks for earlier keys.
  const asked = run("$script:Typed.Enqueue(''); Invoke-Setup", { flags: '' });
  assert.deepEqual(asked.ASKED, ['[domain-key] Your choice']);
  assert.deepEqual(asked.RAN.map((x) => x.args).slice(3), [`secrets import --app ${APP} --stage`]);
  assert.ok(asked.SAY.includes('Type NOW and press Enter: now. The server restarts, and the diary is away for about a minute.'));
  const now = run("$script:Typed.Enqueue('now'); Invoke-Setup", { flags: '' });
  assert.deepEqual(now.RAN.map((x) => x.args).slice(3), [`secrets import --app ${APP}`, `tokens list --app ${APP}`]);
  assert.deepEqual(now.ASKED, ['[domain-key] Your choice']);
});

/** What a stop says about the deploy token (Write-TokenAdvice), as the host prints it. */
const tokenAdvice = (app = APP) => [
  `[domain-key] The deploy token '${NAME}' may exist at Fly.io. It is stored nowhere.`,
  '[domain-key] The next run that stores a key at once asks at its end whether to revoke it: type YES there.',
  `[domain-key] Or revoke it by hand: flyctl tokens list -a ${app}, then flyctl tokens revoke <ID> of its row.`,
];
const TELL_CLAUDE = '[domain-key] Tell Claude before you run this script again.';
/** The lines the host printed (Write-Host), one per line. */
const hostLines = (r) => r.host.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

test('whole runs that stop: the self-test fails and the test name is removed, nothing is stored, the stop advice names the token and how to revoke it, and the next step comes last', { skip }, () => {
  // The delete is refused: the test name is removed with your own sign-in, nothing is stored; the stop names the
  // token, the next run that offers to revoke it and the way by hand - and ends with what to do now.
  const deleteRefused = run('$script:FlyAnswers["delete"] = $F_DELETE_REFUSED; Invoke-Setup', { status: 1 });
  assert.deepEqual(deleteRefused.RAN.map((x) => [x.args, x.token]).slice(3), [[`certs remove ${CHECK} --app ${APP} --yes`, '']]);
  assert.deepEqual(deleteRefused.SENT.map((s) => s.op), ['list', 'add', 'check', 'delete']);
  assert.ok(deleteRefused.SAY.includes('Removed: the test name is gone from Fly.io.'));
  assert.deepEqual(hostLines(deleteRefused), [
    '[domain-key] STOPPED: Fly.io refused the limited key for deleting the test name (HTTP 200, UNAUTHORIZED).',
    '[domain-key] Nothing was stored on the server: the Domain card stays as it was.',
    ...tokenAdvice(),
    TELL_CLAUDE,
  ]);

  // The clean-up fails too: the hand advice is said once (not again by the last word of the run).
  const stuck = run(`$script:FlyAnswers["delete"] = $F_DELETE_REFUSED; Add-FlyctlRule '^certs remove ' 1 '' 'Error: failed'; Invoke-Setup`, { status: 1 });
  assert.ok(stuck.SAY.includes(`To remove it, run: flyctl certs remove ${CHECK} --app ${APP} --yes`));
  assert.ok(stuck.folded.includes('STOPPED: Fly.io refused the limited key for deleting the test name (HTTP 200, UNAUTHORIZED).'));
  assert.doesNotMatch(stuck.host, /may still be at Fly\.io|STOPPED before the end/);
  assert.equal(hostLines(stuck).at(-1), TELL_CLAUDE);

  // Fly.io allows the change the key must not make: stopped, nothing stored, nothing to remove - and Claude first.
  const allowed = run('$script:FlyAnswers["unset"] = $F_UNSET_ALLOWED; Invoke-Setup', { status: 1 });
  assert.deepEqual(allowed.RAN.map((x) => x.args).length, 3);
  assert.equal(hostLines(allowed)[0], '[domain-key] STOPPED: Fly.io ALLOWED a change that the key must never make (HTTP 200): the key is not limited enough.');
  assert.ok(allowed.folded.includes('Nothing was stored on the server'));
  assert.equal(hostLines(allowed).at(-1), TELL_CLAUDE);

  // The refused change gets another answer (HTTP 403): the step reads as a sentence, and Claude first.
  const forbidden = run('$script:FlyAnswers["unset"] = $F_REST_REFUSED; Invoke-Setup', { status: 1 });
  assert.equal(hostLines(forbidden)[0], '[domain-key] STOPPED: Fly.io answered unexpectedly for testing a change that the key must not make (HTTP 403).');
  assert.equal(hostLines(forbidden).at(-1), TELL_CLAUDE);

  // The key is refused at the first read (revoked or expired at once): nothing added, nothing removed.
  const revoked = run('$script:FlyAnswers["list"] = $F_REVOKED; Invoke-Setup', { status: 1 });
  assert.deepEqual(revoked.SENT.map((s) => s.op), ['list']);
  assert.equal(revoked.RAN.length, 3);
  assert.equal(hostLines(revoked)[0], "[domain-key] STOPPED: Fly.io refused the limited key for reading the app's certificates (HTTP 401).");
  assert.equal(hostLines(revoked).at(-1), TELL_CLAUDE);

  // The add is refused, but its answer holds the certificate (an allowed part next to a refused one, probe 3b): the
  // name may be at Fly.io, so it is removed with your own sign-in before the stop; nothing is stored.
  const partial = run('$script:FlyAnswers["add"] = $F_ADD_PARTIAL; Invoke-Setup', { status: 1 });
  assert.deepEqual(partial.SENT.map((s) => s.op), ['list', 'add']);
  assert.deepEqual(partial.RAN.map((x) => [x.args, x.token]).slice(3), [[`certs remove ${CHECK} --app ${APP} --yes`, '']]);
  assert.equal(hostLines(partial)[0], '[domain-key] STOPPED: Fly.io refused the limited key for adding the test name (HTTP 200, UNAUTHORIZED).');

  // Stops with a cause the owner can fix end with that, never with "Tell Claude".
  const noAnswer = run('$script:FlyAnswers["check"] = $F_NO_ANSWER; Invoke-Setup', { status: 1 });
  assert.equal(hostLines(noAnswer)[0], '[domain-key] STOPPED: Fly.io did not answer while checking the test name.');
  assert.equal(hostLines(noAnswer).at(-1), '[domain-key] Check the internet connection, then run this script again.');
  const appGone = run(`$script:FlyAnswers["list"] = $F_NO_SUCH_APP; Invoke-Setup`, { status: 1 });
  assert.equal(hostLines(appGone).at(-1), `[domain-key] Check that the app '${APP}' exists, then run this script again.`);

  for (const r of [deleteRefused, stuck, allowed, forbidden, revoked, partial, noAnswer, appGone]) {
    assert.equal(r.RAN.some((x) => x.args.startsWith('secrets import')), false);
    assert.doesNotMatch(`${r.host}\n${r.SAY.join('\n')}`, /fm2_|@/);
    // Each line of the stop fits a window of 120 columns, with the production app's name.
    for (const line of hostLines(r)) {
      const shown = line.split(APP).join('yourpersonaldiary');
      assert.ok(shown.length <= 120, `${shown.length}: ${shown}`);
    }
  }
});

test('whole runs that stop elsewhere: not signed in, the token not made or not limited, the store failed, an unexpected error', { skip }, () => {
  const fold = (r) => r.folded;
  const notSignedIn = run("Add-FlyctlRule '^auth whoami' 1 '' 'Error: No access token available. Please login with flyctl auth login'; Invoke-Setup", { status: 1 });
  assert.deepEqual(notSignedIn.RAN.map((x) => x.args), ['auth whoami']);
  // No token was made yet: no advice about one; the next step comes last.
  assert.deepEqual(hostLines(notSignedIn), [
    '[domain-key] STOPPED: flyctl could not confirm your sign-in to Fly.io.',
    '[domain-key] Nothing was stored on the server: the Domain card stays as it was.',
    '[domain-key] Run flyctl auth login, then this script again.',
  ]);

  const notMade = run(`Add-FlyctlRule '^tokens create deploy ' 1 '' ${psString(`Error: not allowed for ${EMAIL}`)}; Invoke-Setup`, { status: 1 });
  assert.ok(fold(notMade).includes('STOPPED: flyctl could not create the deploy token: Error: not allowed for <e-mail>'));
  // flyctl may have made it anyway (a stop does not stop flyctl): the advice names it.
  assert.deepEqual(hostLines(notMade).slice(-4), [...tokenAdvice(), TELL_CLAUDE]);

  const notLimited = run(`Add-FlyctlRule '^tokens attenuate ' 1 '' ${psString(`Error: bad token ${DEPLOY}`)}; Invoke-Setup`, { status: 1 });
  assert.ok(fold(notLimited).includes('STOPPED: flyctl could not limit the key: Error: bad token <hidden>'));
  assert.deepEqual(notLimited.SENT, []);
  assert.deepEqual(hostLines(notLimited).slice(-4), [...tokenAdvice(), TELL_CLAUDE]);

  // The store failed: flyctl may have stored it before it failed - so no "nothing was stored", but "run again", and
  // the next run's question covers this run's key.
  const notStored = run(`Add-FlyctlRule '^secrets import ' 1 '' ${psString(`Error: release failed (${LIMITED}) for ${EMAIL}`)}; Invoke-Setup`, { status: 1 });
  assert.deepEqual(hostLines(notStored), [
    '[domain-key] STOPPED: flyctl secrets import failed: Error: release failed (<hidden>) for <e-mail>',
    '[domain-key] It is not certain whether the key was stored. Run this script again to the end: it stores a new key.',
    "[domain-key] At its end it offers to revoke the earlier keys, this run's key included: type YES.",
  ]);
  assert.doesNotMatch(notStored.host, /Nothing was stored|tokens list/);

  // An unexpected error after the add: the test name is removed, the message is shown with the tokens hidden.
  const unexpected = run('$script:FlyAnswers["check"] = $F_TRANSPORT_FAILS; Invoke-Setup', { status: 1 });
  assert.deepEqual(unexpected.RAN.map((x) => x.args).slice(3), [`certs remove ${CHECK} --app ${APP} --yes`]);
  assert.ok(fold(unexpected).includes('STOPPED: an unexpected error: a fictional failure inside the transport'));
  assert.deepEqual(hostLines(unexpected).slice(-4), [...tokenAdvice(), TELL_CLAUDE]);

  for (const r of [notSignedIn, notMade, notLimited, notStored, unexpected]) assert.doesNotMatch(`${r.host}\n${r.SAY.join('\n')}`, /fm2_|@/);
});

test('-DryRun prints the plan, calls nothing and exits 0 (flyctl does not exist here), also with the parameters of the card\'s line', { skip }, () => {
  const dry = (...extra) => {
    const result = spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-File', script, ...extra, '-DryRun', '-FlyctlPath', 'C:\\does-not-exist\\flyctl.exe'], { encoding: 'utf8', timeout: 120000, windowsHide: true });
    const out = `${result.stdout}\n${result.stderr}`;
    assert.equal(result.status, 0, out);
    return out;
  };
  const out = dry();
  assert.match(out, /DRY RUN/);
  // Every run's key has its own name: the time it was made, so the owner can tell the keys apart when revoking.
  assert.match(out, /tokens create deploy --app yourpersonaldiary --name "Website domain card \d{4}-\d{2}-\d{2} \d{2}:\d{2} UTC" --expiry 43800h/);
  assert.match(out, /tokens attenuate --file <caveats file>/);
  assert.match(out, /caveats: IfPresent \[Mutations addCertificate, checkCertificate, deleteCertificate; Commands none\], else 'r' - no Apps caveat/);
  assert.match(out, /GET https:\/\/api\.machines\.dev\/v1\/apps\/yourpersonaldiary\/certificates/);
  assert.match(out, /POST https:\/\/api\.fly\.io\/graphql with addCertificate, checkCertificate and deleteCertificate of diary-key-check-<8 random hex>\.example\.com/);
  assert.match(out, /unsetSecrets of DIARY_DOMAIN_KEY_CHECK_NEVER_SET, which Fly\.io must refuse \(UNAUTHORIZED\)\. Never an HTTP DELETE\./);
  assert.match(out, /certs remove <test name> --app yourpersonaldiary --yes/);
  // Without -Now or -Stage the script asks: the plan says so.
  assert.match(out, /secrets import --app yourpersonaldiary \[--stage, as you answer\]  \(DIARY_FLY_DOMAIN_TOKEN=<hidden> on standard input\)/);
  assert.match(out, /6\. after a store that applies the key now: .*tokens list --app yourpersonaldiary, then tokens revoke <ID> of the earlier keys named 'Website domain card \.\.\.', only after YES/);
  assert.match(out, /nothing was called/);
  assert.doesNotMatch(out, /STOPPED/);
  // The line of the Domain card for the staging server (src/pages/settings/domainCommands.ts): -Now -App <app> - the
  // plan shows the store as it would run, without --stage.
  const staging = dry('-Now', '-App', 'yourpersonaldiary-staging');
  assert.match(staging, /for the Fly app 'yourpersonaldiary-staging'/);
  assert.match(staging, /secrets import --app yourpersonaldiary-staging  \(DIARY_FLY_DOMAIN_TOKEN=<hidden>/);
  assert.doesNotMatch(staging, /--stage/);
  const staged = dry('-Stage');
  assert.match(staged, /secrets import --app yourpersonaldiary --stage  \(DIARY_FLY_DOMAIN_TOKEN=<hidden>/);
});

test('wrong parameters stop before anything runs', { skip }, () => {
  const stop = (...extra) => {
    const result = spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-File', script, ...extra, '-FlyctlPath', 'C:\\does-not-exist\\flyctl.exe'], { encoding: 'utf8', timeout: 120000, windowsHide: true });
    const out = `${result.stdout}\n${result.stderr}`;
    assert.equal(result.status, 1, out);
    return out.replace(/\s+/g, ' ');
  };
  assert.match(stop('-App', 'Your Diary', '-Now'), /STOPPED: 'Your Diary' is not a valid Fly app name/);
  assert.match(stop('-App', 'diary-test-app;calc', '-DryRun'), /STOPPED: 'diary-test-app;calc' is not a valid Fly app name/);
  assert.match(stop('-Now', '-Stage'), /STOPPED: use either -Now or -Stage, not both/);
  assert.match(stop('-Now'), /STOPPED: flyctl was not found at C:\\does-not-exist\\flyctl\.exe/);
});

test('the stop advice names the token, the next run that offers to revoke it, and flyctl tokens list -a <app> / flyctl tokens revoke <ID>, once; the next step comes last; a stop while storing says "run again"', { skip }, () => {
  const lines = (text) => text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const PROD = tokenAdvice('yourpersonaldiary');
  const stopped = spawnPs(`. ${psQuote(script)} -FunctionsOnly; $script:MadeToken = ${psQuote(NAME)}; try { Stop-Setup 'a fictional reason' -Next 'A fictional next step.' } finally { Write-StopAdvice }`);
  assert.equal(stopped.status, 1, stopped.stdout + stopped.stderr);
  // After Stop-Setup named the token, the last word of the run adds nothing: no "STOPPED before the end".
  assert.deepEqual(lines(stopped.stdout), [
    '[domain-key] STOPPED: a fictional reason',
    '[domain-key] Nothing was stored on the server: the Domain card stays as it was.',
    ...PROD,
    '[domain-key] A fictional next step.',
  ]);
  // Every line of the advice fits a window of 120 columns.
  for (const line of lines(stopped.stdout)) assert.ok(line.length <= 120, `${line.length}: ${line}`);

  // Ctrl+C: only the finally block runs - its advice once, however often it is reached, the headline first; the test
  // name too, when it may still be at Fly.io, with the command alone (no table to read first).
  const once = ps(`$script:MadeToken = ${psQuote(NAME)}; $script:CheckName = '${CHECK}'; $script:CheckMayExist = $true; Write-StopAdvice 6>&1; Write-StopAdvice 6>&1`);
  const NAME_ADVICE = [
    `[domain-key] The test name ${CHECK} may still be at Fly.io.`,
    `[domain-key] To remove it, run: flyctl certs remove ${CHECK} --app yourpersonaldiary --yes`,
    '[domain-key] If the name is already gone, flyctl only answers with an error, and nothing changes.',
  ];
  assert.deepEqual(lines(once), ['[domain-key] STOPPED before the end.', ...NAME_ADVICE, ...PROD]);
  for (const line of lines(once)) assert.ok(line.length <= 120, `${line.length}: ${line}`);
  // Only the test name (no token made yet), or nothing at all.
  assert.deepEqual(lines(ps(`$script:CheckName = '${CHECK}'; $script:CheckMayExist = $true; Write-StopAdvice 6>&1`)), ['[domain-key] STOPPED before the end.', ...NAME_ADVICE]);
  assert.equal(ps("$script:MadeToken = ''; Write-StopAdvice 6>&1; 'end'"), 'end');
  // Stopped while flyctl stores the key (flyctl goes on): it may be stored and in use - run again, not "revoke it now".
  const storing = ps(`$script:MadeToken = ${psQuote(NAME)}; $script:Storing = $true; Write-StopAdvice 6>&1; Write-StopAdvice 6>&1`);
  assert.deepEqual(lines(storing), [
    '[domain-key] STOPPED while the key was being stored: it may or may not be stored now.',
    '[domain-key] Run this script again to the end: it stores a new key.',
    "[domain-key] At its end it offers to revoke the earlier keys, this run's key included: type YES.",
  ]);
});

test('the source: ASCII only, a header, no HTTP DELETE, the only flyctl revoke and remove are the guarded ones, the token never on a command line, on the screen, in a file or in this process', () => {
  assert.match(source, /^<#\r?\n\.SYNOPSIS\r?\n/);
  // Windows PowerShell 5.1 reads a script without a byte-order mark as ANSI: only ASCII then.
  assert.equal(/[^\x00-\x7f]/.test(source), false);
  const code = source
    .replace(/<#[\s\S]*?#>/g, '')
    .split(/\r?\n/)
    .filter((line) => !/^\s*#/.test(line));
  const text = code.join('\n');

  // No HTTP DELETE of any kind (set-disk-key.test.mjs's rule, adapted: the GraphQL operation "delete" of the test name
  // is a POST, so only the method name in capitals counts): every method the script names is GET or POST, no
  // HttpMethod constant is used, and both senders refuse every other method.
  assert.doesNotMatch(text, /-Method\s+['"]?Delete|HttpMethod\]::Delete/i);
  assert.doesNotMatch(text, /'DELETE'|"DELETE"|HttpMethod\]::/);
  for (const m of text.matchAll(/-Method\s+(\S+)/g)) assert.ok(["'GET'", "'POST'", '$Method'].includes(m[1]), m[0]);
  assert.equal(text.split("if ($Method -cnotin @('GET', 'POST')) { throw").length - 1, 2);

  // flyctl: exactly these command lines, each guarded by Test-FlyctlCall. Nothing is unset, destroyed, deleted or
  // restarted, and no token is passed on a command line (set-disk-key.test.mjs's rule). Adapted: one revoke (the
  // earlier keys you typed YES for) and one remove (this run's test name), each on its own line and allowed by the
  // guard only for those.
  const flyctlCode = code.filter((l) => /Invoke-Flyctl\s+-Arguments/.test(l));
  const flyctlLines = flyctlCode.map((l) => /Invoke-Flyctl\s+-Arguments\s+("(?:[^"`]|`.)*"|'[^']*'|\$\w+)/.exec(l)[1]);
  assert.deepEqual(flyctlLines.sort(), [
    '"certs remove $name --app $App --yes"',
    '"tokens attenuate --file `"$file`""',
    '"tokens create deploy --app $App --name `"$TokenName`" --expiry $TokenExpiry"',
    '"tokens list --app $App"',
    '"tokens revoke $($key.Id)"',
    '$importArguments',
    "'auth whoami'",
  ].sort());
  for (const line of flyctlCode) assert.doesNotMatch(line, /unset|destroy|delete|restart|--access-token|\s-t\s/i, line);
  assert.deepEqual(flyctlCode.filter((l) => /revoke/i.test(l)).map((l) => l.trim()), ['$revoked = Invoke-Flyctl -Arguments "tokens revoke $($key.Id)"']);
  assert.deepEqual(flyctlCode.filter((l) => /remove/i.test(l)).map((l) => l.trim()), ['try { $removed = Invoke-Flyctl -Arguments "certs remove $name --app $App --yes" } catch { $removed = $null }']);
  assert.ok(text.includes("if ($Arguments -cmatch '^tokens revoke ([A-Za-z0-9_][A-Za-z0-9_-]{0,79})\\z') { return (@($script:RevokeIds) -ccontains $Matches[1]) }"));
  assert.ok(text.includes('if ((Test-CheckName $script:CheckName) -and $Arguments -ceq "certs remove $($script:CheckName) --app $ForApp --yes") { return $true }'));
  // The IDs a revoke may name are set in one place: after the answer YES, from the listed earlier keys only.
  assert.equal(text.split('$script:RevokeIds = @($offered').length - 1, 1);
  assert.ok(text.indexOf("-cne 'YES'") > 0 && text.indexOf("-cne 'YES'") < text.indexOf('$script:RevokeIds = @($offered'));
  assert.equal(text.split(/\$script:RevokeIds = /).length - 1, 2);
  assert.match(text, /\$script:RevokeIds = @\(\)\r?\n/);
  assert.match(text, /\$importArguments = "secrets import --app \$App"\r?\n\s+if \(-not \$applyNow\) \{ \$importArguments \+= ' --stage' \}/);
  // The two transports are reached only through their guards.
  assert.equal(text.split(/\bStart-Flyctl\s+-Arguments/).length - 1, 1);
  assert.match(text, /if \(-not \(Test-FlyctlCall [^\n]*\)\) \{ throw [^\n]*\}\r?\n\s+return \(Start-Flyctl -Arguments/);
  assert.equal(text.split(/\bSend-FlyRequest\s+-Method/).length - 1, 1);
  assert.match(text, /if \(-not \(Test-SelfTestRequest \$Method \$Url \$Body\)\) \{ throw [^\n]*\}\r?\n\s+return \(Send-FlyRequest -Method/);

  // The token variables never reach the screen, a file or a command line; FLY_API_TOKEN only in the child's environment.
  // (PowerShell names are case-insensitive: so is this check.)
  const secretVar = /\$(deployToken|limitedToken|token)\b/i;
  for (const line of code) {
    if (/\b(Say|Write-Host|Write-Output|Write-Verbose|Out-File|Set-Content|Add-Content|Stop-Setup)\b/.test(line)) assert.doesNotMatch(line, secretVar, line);
    // The command line of flyctl: the text after -Arguments (a quoted string or one variable).
    const args = /-Arguments\s+("[^"]*"|'[^']*'|\$\w+)/.exec(line);
    if (args) assert.doesNotMatch(args[1], secretVar, line);
  }
  assert.doesNotMatch(text, /\$env:FLY_API_TOKEN\s*=|\$env:FLY_ACCESS_TOKEN\s*=/);
  assert.match(text, /\$psi\.EnvironmentVariables\['FLY_API_TOKEN'\] = \$Token/);
  // The key is stored through standard input only; the caveats file holds the constant caveat only.
  assert.match(text, /-StdinText \("DIARY_FLY_DOMAIN_TOKEN=\$limitedToken`n"\)/);
  assert.equal(text.split('WriteAllText(').length - 1, 1);
  // A redirect is never followed, so the key cannot be sent on to another host.
  assert.match(text, /\$handler\.AllowAutoRedirect = \$false\r?\n\s+\$script:Http = New-Object System\.Net\.Http\.HttpClient -ArgumentList \$handler/);
  // The two endpoints, and no other web address in the code.
  assert.match(text, /\$ApiBase = 'https:\/\/api\.machines\.dev\/v1'/);
  assert.match(text, /\$GraphqlUrl = 'https:\/\/api\.fly\.io\/graphql'/);
  assert.deepEqual([...new Set(text.match(/https?:\/\/[^\s'"`]+/g))].sort(), ['https://api.fly.io/graphql', 'https://api.machines.dev/v1']);
  // Every key is named with the time it was made, and every stop after the deploy token exists names it ...
  assert.match(text, /\$TokenPrefix = 'Website domain card'/);
  assert.match(text, /\$TokenName = "\$TokenPrefix \$\(\[DateTime\]::UtcNow\.ToString\('yyyy-MM-dd HH:mm'/);
  assert.match(text, /\$TokenExpiry = '43800h'/);
  // ... named just BEFORE flyctl is asked to make it: a Ctrl+C does not stop flyctl, so the token may exist from then on.
  const made = text.indexOf('$script:MadeToken = $TokenName');
  assert.ok(made > text.indexOf('Creating the deploy token') && made < text.indexOf('Invoke-Flyctl -Arguments "tokens create deploy'), 'right before the deploy token is made');
  assert.equal(text.split('$script:MadeToken = $TokenName').length - 1, 1);
  // ... and while flyctl stores the key, a stop says it may be stored (run again), not "revoke it".
  const storing = text.indexOf('$script:Storing = $true');
  const importAt = text.indexOf('Invoke-Flyctl -Arguments $importArguments');
  assert.ok(storing > 0 && storing < importAt && text.indexOf('$script:Storing = $false', importAt) > importAt, 'the flag covers the import');
  // In Invoke-Setup, everything from the deploy token to the stored key runs in one try / catch / finally.
  const setup = text.slice(text.indexOf('function Invoke-Setup'));
  const tryAt = setup.search(/\n {2}try \{\r?\n/);
  const catchAt = setup.indexOf('\n  } catch {', tryAt);
  const finallyAt = setup.indexOf('\n  } finally {', catchAt);
  assert.ok(tryAt > 0 && tryAt < setup.indexOf('Invoke-Flyctl -Arguments "tokens create deploy') && catchAt > setup.indexOf('secrets import failed') && finallyAt > catchAt, 'the try covers steps 2 to 5');
  assert.match(setup.slice(catchAt, finallyAt), /Protect-Text \$_\.Exception\.Message @\(\$deployToken, \$limitedToken\)[\s\S]*Remove-CheckName -App \$App[\s\S]*Stop-Setup "an unexpected error: \$unexpected"/);
  assert.match(setup.slice(finallyAt, finallyAt + 80), /if \(-not \$finished\) \{ Write-StopAdvice \}/);
  // The earlier keys come after the store, and only when the key is in use at once.
  assert.match(setup.slice(finallyAt), /\n {2}if \(\$applyNow\) \{\n {4}try \{\n {6}\$earlierRead = Invoke-EarlierKeys -App \$App -NewName \$TokenName\n/);
  assert.equal(text.split('Invoke-EarlierKeys -App').length - 1, 1);
  // The main section: the functions first, then the parameters, the dry run (before flyctl is looked for) and the run.
  const main = text.slice(text.indexOf('if ($FunctionsOnly) { return }'));
  assert.ok(main.indexOf('is not a valid Fly app name') < main.indexOf('if ($DryRun)'));
  assert.ok(main.indexOf('if ($DryRun)') < main.indexOf('Test-Path -LiteralPath $FlyctlPath'));
  assert.ok(main.indexOf('Test-Path -LiteralPath $FlyctlPath') < main.indexOf('Invoke-Setup'));
});
