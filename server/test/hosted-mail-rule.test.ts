/**
 * The Mail card on a hosted server (docs/server-tasks/OWNER-PAGE.md B.13, decision I.25; tests F.1 part B): every
 * e-mail of the hosted server - every account's reset codes, the "password changed" notices, the contact form, the
 * Website card's codes and notices - goes through these settings, so a change is held to a rule and never goes unseen.
 * The pure rule (mail/settings.ts `hostedRuleError`, `applyMailUpdate` with a rule), then PUT /api/server/mail of a
 * real hosted server (startHosted) with a capturing transport that records which settings sent each message - nothing
 * leaves the machine:
 *   1. a host that is not Gmail's SMTP server -> 400 VALIDATION on 'host', 'server.mail.gmailOnly'; nothing saved;
 *   2. with an original address: another user name or another non-empty sender -> 400 VALIDATION on that field,
 *      'server.mail.accountFixed' with {address}; compared as sameContactAddress does (case, spaces); without an
 *      original address only the Gmail rule;
 *   3. a new App Password, the port, the security and the switch are accepted;
 *   4. every accepted change writes exactly one fixed line, without host, account or address;
 *   5. every accepted change sends the notice server.email.mailChanged.* to the account address and a copy to the
 *      original address (one message when they are the same), after the answer, through the settings in force BEFORE
 *      the change when those were ready (the first setup: the new ones); a failure writes the fixed line, the change
 *      stands;
 *   6. at start, stored settings that break the rule are kept and used, with one log line;
 * and the view carries `hostedRule` on a hosted server only. A local server (the desktop's own server) accepts any host,
 * writes no such line and sends no such notice (the mail tests of the local server stay as they are).
 * Every address and App Password here is fictional.
 */
import fs from 'node:fs';
import supertest from 'supertest';
import { afterAll, afterEach, describe, expect, it } from 'vitest';
import { t } from '@shared/i18n';
import type { AuthResponse, MailSettingsView } from '@shared/types';
import { loadConfig, loadHostedEnv, readRawServerSettings } from '../src/config';
import type { ApiError } from '../src/errors';
import { startHosted, type RunningHosted } from '../src/hosted';
import { MAIL_ACCOUNT_FIXED_KEY, MAIL_GMAIL_ONLY_KEY, SmtpError } from '../src/mail/errors';
import { MAIL_CHANGED_LOG_LINE, MAIL_RULE_BROKEN_LOG_LINE } from '../src/mail/service';
import { applyMailUpdate, hostedRuleError, MAIL_DEFAULTS, writeMailConfig, type MailConfig } from '../src/mail/settings';
import type { SmtpOptions, SmtpTransport } from '../src/mail/transport';
import { loadOrCreateDeviceKey } from '../src/security/device-key';
import { startServer, type RunningServer } from '../src/server';
import { cleanupTempDirs, tempDataDir, testConfig } from './helpers';
import { decodeWords, headersOf, partsOf } from './mail-fixtures';

const PASSWORD = 'Passw0rd!';
const FAST = { kdf: { N: 1024, r: 8, p: 1 } };
const HOST = 'diary.example';
const PUBLIC_URL = `https://${HOST}`;
/** The release's original address (legal/settings.json contactEmail): the one account the card may send from. */
const ORIGINAL = 'site.original.example@gmail.com';
const OWNER_USERNAME = 'mailowner';
const OWNER_EMAIL = `${OWNER_USERNAME}@example.test`;
/** Fictional App Passwords (16 letters, as Google shows them). */
const APP1 = 'abcdefghijklmnop';
const APP2 = 'qrstuvwxyzabcdef';
const APP3 = 'ghijklmnopqrstuv';
const SETUP = { enabled: true, host: 'smtp.gmail.com', port: 465, security: 'tls', username: ORIGINAL, smtpPassword: APP1 };
const REFUSED = new SmtpError('server.mail.error.recipient', { host: 'smtp.gmail.com', port: 465, code: 550 }, 550);
const FAILED_LINE = 'E-mail sending: the notice about the change was not sent (server.mail.error.recipient (SMTP 550)).';

const running: RunningHosted[] = [];
const locals: RunningServer[] = [];
afterEach(async () => {
  for (const r of running.splice(0)) await r.stop();
  for (const r of locals.splice(0)) await r.stop();
});
afterAll(cleanupTempDirs);

/** What the transport was given for one message: the settings that sent it, and the message. */
interface Sent {
  to: string;
  host: string;
  port: number;
  security: string;
  username: string;
  password: string;
  data: string;
}

let ipSerial = 0;
const nextIp = (): string => {
  ipSerial += 1;
  return `10.${(ipSerial >> 16) & 255}.${(ipSerial >> 8) & 255}.${ipSerial & 255}`;
};

async function boot(o: { dataDir?: string; release?: string | null; ownerId?: string } = {}) {
  const dataDir = o.dataDir ?? tempDataDir();
  const logs: string[] = [];
  const mailbox = {
    sent: [] as Sent[],
    /** While set, every message waits for it (a slow mail server). */
    gate: null as Promise<void> | null,
    /** Decides per message whether the mail server refuses it (an error to throw). */
    fail: null as ((m: { smtp: SmtpOptions; to: string }) => unknown) | null,
  };
  const transport: SmtpTransport = {
    send: async (smtp, envelope, data) => {
      if (mailbox.gate) await mailbox.gate;
      const error = mailbox.fail?.({ smtp, to: envelope.to });
      if (error) throw error;
      mailbox.sent.push({ to: envelope.to, host: smtp.host, port: smtp.port, security: smtp.security, username: smtp.username, password: smtp.password, data });
    },
  };
  let ownerId = o.ownerId ?? '';
  const env = loadHostedEnv({
    DIARY_MODE: 'hosted',
    DIARY_PUBLIC_URL: PUBLIC_URL,
    DIARY_BIND: '127.0.0.1',
    DIARY_CLIENT_IP_HEADER: 'x-forwarded-for',
    DIARY_TRUST_PROXY: '1',
    DIARY_AUTH_GLOBAL_PER_MINUTE: '100000',
  });
  const config = loadConfig(['--data-dir', dataDir], { DIARY_MODE: 'hosted' });
  const srv = await startHosted(config, env, {
    port: 0,
    quiet: true,
    auth: FAST,
    mailTransport: transport,
    ownerId: () => ownerId,
    log: (line) => logs.push(line),
    release: o.release === undefined ? ORIGINAL : o.release,
  });
  running.push(srv);
  const agent = supertest(srv.localUrl);
  const common = (r: supertest.Test): supertest.Test => r.set('Host', HOST).set('Accept-Language', 'en').set('X-Forwarded-For', nextIp()).set('X-Forwarded-Proto', 'https');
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
  /** The owner registers and becomes DIARY_OWNER_ID. */
  const owner = async (extra: object = {}): Promise<AuthResponse> => {
    const auth = await register(OWNER_USERNAME, extra);
    ownerId = auth.user.id;
    return auth;
  };
  const login = async (username: string): Promise<AuthResponse> => {
    const res = await common(agent.post('/api/auth/login')).send({ username, password: PASSWORD });
    expect(res.status, JSON.stringify(res.body)).toBe(200);
    return res.body as AuthResponse;
  };
  /** The Mail card's save, with the account password. */
  const put = (token: string, body: object) => common(agent.put('/api/server/mail')).set('Authorization', `Bearer ${token}`).send({ ...body, password: PASSWORD });
  const get = async (token: string): Promise<MailSettingsView> => {
    const res = await common(agent.get('/api/server/mail')).set('Authorization', `Bearer ${token}`);
    expect(res.status, JSON.stringify(res.body)).toBe(200);
    return res.body as MailSettingsView;
  };
  const subjectOf = (m: Sent): string => decodeWords(headersOf(m.data).subject ?? '');
  /** The notices about a change, once every one of them was handed over. */
  const notices = async (locale: 'en' | 'he' = 'en'): Promise<Sent[]> => {
    await srv.mail.idle();
    return mailbox.sent.filter((m) => subjectOf(m) === t(locale, 'server.email.mailChanged.subject'));
  };
  const changedLines = (): number => logs.filter((line) => line === MAIL_CHANGED_LOG_LINE).length;
  return { srv, config, dataDir, logs, mailbox, agent, common, register, owner, login, put, get, subjectOf, notices, changedLines };
}

/** Status, error code, field and message of an answer. */
const what = (res: supertest.Response) => [res.status, res.body?.code, res.body?.field ?? null, res.body?.message];
const refused = (status: number, code: string, field: string | null, key: string, params?: Record<string, string | number>) => [status, code, field, t('en', key, params)];
const GMAIL_ONLY_ANSWER = refused(400, 'VALIDATION', 'host', MAIL_GMAIL_ONLY_KEY);
const fixedAnswer = (field: string) => refused(400, 'VALIDATION', field, MAIL_ACCOUNT_FIXED_KEY, { address: ORIGINAL });

// The rule itself ----------------------------------------------------------------------------------------

/** What a refusal of the rule says: status, code, field, key and parameters. */
const shape = (e: ApiError | null) => (e ? { status: e.status, code: e.code, field: e.field, key: e.key, params: e.params } : null);
const thrown = (step: () => unknown) => {
  try {
    step();
  } catch (e) {
    return shape(e as ApiError);
  }
  return null;
};
const RULE = { account: ORIGINAL };
const GMAIL_ONLY = { status: 400, code: 'VALIDATION', field: 'host', key: MAIL_GMAIL_ONLY_KEY, params: undefined };
const fixed = (field: string) => ({ status: 400, code: 'VALIDATION', field, key: MAIL_ACCOUNT_FIXED_KEY, params: { address: ORIGINAL } });
const READY: MailConfig = { ...MAIL_DEFAULTS, enabled: true, host: 'smtp.gmail.com', username: ORIGINAL, password: APP1, ownerUserId: 'u_owner' };

describe('the hosted rule (mail/settings.ts)', () => {
  it("hostedRuleError: Gmail's SMTP server only; with an account, only that user name and sender - without regard to case and spaces; the defaults and an empty user name keep it", () => {
    expect(hostedRuleError({ ...MAIL_DEFAULTS }, RULE)).toBeNull();
    expect(hostedRuleError(READY, RULE)).toBeNull();
    for (const host of ['smtp.gmail.com', 'smtp.googlemail.com', 'smtp-relay.gmail.com', 'aspmx.l.google.com']) expect([host, hostedRuleError({ ...READY, host }, RULE)]).toEqual([host, null]);
    for (const host of ['smtp.mail.test', 'smtp.office365.com', 'gmail.com.example', 'smtp.gmail.com.example', '127.0.0.1']) {
      expect([host, shape(hostedRuleError({ ...READY, host }, RULE))]).toEqual([host, GMAIL_ONLY]);
    }
    expect(hostedRuleError({ ...READY, username: ` ${ORIGINAL.toUpperCase()} ` }, RULE)).toBeNull();
    expect(hostedRuleError({ ...READY, username: '' }, RULE)).toBeNull();
    expect(shape(hostedRuleError({ ...READY, username: 'intruder@gmail.com' }, RULE))).toEqual(fixed('username'));
    expect(hostedRuleError({ ...READY, fromAddress: ORIGINAL.toUpperCase() }, RULE)).toBeNull();
    expect(shape(hostedRuleError({ ...READY, fromAddress: 'intruder@gmail.com' }, RULE))).toEqual(fixed('fromAddress'));
    // The host first, then the user name, then the sender.
    expect(shape(hostedRuleError({ ...READY, host: 'smtp.mail.test', username: 'intruder@gmail.com' }, RULE))).toEqual(GMAIL_ONLY);
    expect(shape(hostedRuleError({ ...READY, username: 'intruder@gmail.com', fromAddress: 'other@gmail.com' }, RULE))).toEqual(fixed('username'));
    // A release without an original address: Gmail only.
    expect(hostedRuleError({ ...READY, username: 'anyone@gmail.com', fromAddress: 'other@gmail.com' }, { account: null })).toBeNull();
    expect(shape(hostedRuleError({ ...READY, host: 'smtp.mail.test' }, { account: null }))).toEqual(GMAIL_ONLY);
  });

  it('applyMailUpdate with the rule: the checks of each field first, then the rule on the settings the change leaves; without the rule any host as before', () => {
    expect(thrown(() => applyMailUpdate({ host: 'smtp.mail.test', port: 0 }, READY, RULE))).toMatchObject({ field: 'port', key: 'server.mail.portInvalid' });
    expect(thrown(() => applyMailUpdate({ host: 'not a host' }, READY, RULE))).toMatchObject({ field: 'host', key: 'server.mail.hostInvalid' });
    // The rule comes before the fields an enabled setting needs.
    expect(thrown(() => applyMailUpdate({ host: 'smtp.mail.test', username: '', enabled: true }, READY, RULE))).toEqual(GMAIL_ONLY);
    expect(thrown(() => applyMailUpdate({ username: 'intruder@gmail.com' }, READY, RULE))).toEqual(fixed('username'));
    expect(thrown(() => applyMailUpdate({ fromAddress: 'intruder@gmail.com' }, READY, RULE))).toEqual(fixed('fromAddress'));
    // Accepted: a new App Password, the port and the security, the switch, the account in other letters, no sender.
    expect(applyMailUpdate({ smtpPassword: APP2 }, READY, RULE)).toMatchObject({ host: 'smtp.gmail.com', username: ORIGINAL, password: APP2 });
    expect(applyMailUpdate({ port: 587, security: 'starttls' }, READY, RULE)).toMatchObject({ port: 587, security: 'starttls', password: APP1 });
    expect(applyMailUpdate({ enabled: false }, READY, RULE)).toMatchObject({ enabled: false });
    expect(applyMailUpdate({ username: ` ${ORIGINAL.toUpperCase()} ` }, READY, RULE).username).toBe(ORIGINAL.toUpperCase());
    expect(applyMailUpdate({ fromAddress: ` ${ORIGINAL} ` }, READY, RULE).fromAddress).toBe(ORIGINAL);
    expect(applyMailUpdate({ fromAddress: '' }, READY, RULE).fromAddress).toBe('');
    // Stored settings that break the rule: the next change must put them right (B.13 rule 6) - also a change of the port or the switch alone.
    const broken: MailConfig = { ...READY, host: 'smtp.mail.test', password: 'mock-app-secret-0005' };
    expect(thrown(() => applyMailUpdate({ port: 587 }, broken, RULE))).toEqual(GMAIL_ONLY);
    expect(thrown(() => applyMailUpdate({ enabled: false }, broken, RULE))).toEqual(GMAIL_ONLY);
    expect(applyMailUpdate({ host: 'smtp.gmail.com', smtpPassword: APP1 }, broken, RULE)).toMatchObject({ host: 'smtp.gmail.com', username: ORIGINAL, password: APP1 });
    // Without the rule - a local server, the desktop's own server, the phone's core - any host and any account.
    const local = { host: 'smtp.mail.test', username: 'intruder@mail.test', smtpPassword: 'mock-app-secret-0006' };
    expect(applyMailUpdate(local, READY)).toMatchObject({ host: 'smtp.mail.test', username: 'intruder@mail.test' });
    expect(applyMailUpdate(local, READY, null)).toMatchObject({ host: 'smtp.mail.test', username: 'intruder@mail.test' });
  });
});

// PUT /api/server/mail on a hosted server ----------------------------------------------------------------

describe('PUT /api/server/mail on a hosted server', () => {
  it("a host that is not Gmail's, another account or another sender: 400 on that field, nothing saved, no line, no notice", async () => {
    const b = await boot();
    const auth = await b.owner();
    const before = await b.get(auth.token);
    for (const host of ['smtp.mail.test', 'smtp.office365.com', 'smtp.gmail.com.example']) {
      expect([host, ...what(await b.put(auth.token, { ...SETUP, host }))]).toEqual([host, ...GMAIL_ONLY_ANSWER]);
    }
    expect(what(await b.put(auth.token, { ...SETUP, username: 'intruder@gmail.com' }))).toEqual(fixedAnswer('username'));
    expect(what(await b.put(auth.token, { ...SETUP, fromAddress: 'intruder@gmail.com' }))).toEqual(fixedAnswer('fromAddress'));
    expect(what(await b.put(auth.token, { ...SETUP, host: 'smtp.mail.test', username: 'intruder@gmail.com' }))).toEqual(GMAIL_ONLY_ANSWER);
    expect(await b.get(auth.token)).toEqual(before);
    expect(readRawServerSettings(b.config).mail).toBeUndefined();
    expect(await b.notices()).toEqual([]);
    expect(b.mailbox.sent).toEqual([]);
    expect(b.logs.filter((line) => line.startsWith('E-mail sending:'))).toEqual([]);
  });

  it('accepted: the original address in other letters, a new App Password, the port and the security, the switch - each one fixed line and one notice, through the settings in force before when those were ready', async () => {
    const b = await boot();
    const auth = await b.owner();
    const step = async (body: object): Promise<Sent[]> => {
      const res = await b.put(auth.token, body);
      expect(res.status, JSON.stringify(res.body)).toBe(200);
      const sent = await b.notices();
      b.mailbox.sent.length = 0;
      return sent;
    };
    const via = (sent: Sent[]) => sent.map((m) => [m.to, m.host, m.username, m.password, m.port, m.security]);
    // The first setup: the settings before could not send - the new ones do.
    expect(via(await step({ ...SETUP, username: ` ${ORIGINAL.toUpperCase()} ` }))).toEqual([
      [OWNER_EMAIL, 'smtp.gmail.com', ORIGINAL.toUpperCase(), APP1, 465, 'tls'],
      [ORIGINAL, 'smtp.gmail.com', ORIGINAL.toUpperCase(), APP1, 465, 'tls'],
    ]);
    expect(b.changedLines()).toBe(1);
    // A new App Password: the notice goes with the old one.
    expect(via(await step({ smtpPassword: APP2 })).map((row) => row[3])).toEqual([APP1, APP1]);
    // The port and the security: with the old ones.
    expect(via(await step({ port: 587, security: 'starttls' })).map((row) => [row[3], row[4], row[5]])).toEqual([
      [APP2, 465, 'tls'],
      [APP2, 465, 'tls'],
    ]);
    // Switched off: the settings before could still send.
    expect(via(await step({ enabled: false })).map((row) => [row[3], row[4]])).toEqual([
      [APP2, 587],
      [APP2, 587],
    ]);
    // Switched on again: the settings before were off - the new ones send it.
    expect(via(await step({ enabled: true })).map((row) => [row[0], row[3], row[4]])).toEqual([
      [OWNER_EMAIL, APP2, 587],
      [ORIGINAL, APP2, 587],
    ]);
    // The whole form as the card sends it, unchanged: still a change, still reported.
    expect(via(await step({ ...SETUP, port: 587, security: 'starttls', smtpPassword: APP2 }))).toHaveLength(2);
    expect(b.changedLines()).toBe(6);
    expect(await b.get(auth.token)).toMatchObject({ enabled: true, host: 'smtp.gmail.com', port: 587, security: 'starttls', username: ORIGINAL, ready: true, hostedRule: { gmailOnly: true, account: ORIGINAL } });
    // The log lines hold no host, account, address or App Password.
    for (const line of b.logs) {
      for (const secret of ['smtp.gmail.com', ORIGINAL, OWNER_EMAIL, APP1, APP2]) expect([line, line.toLowerCase().includes(secret.toLowerCase())]).toEqual([line, false]);
    }
  });

  it("the notice: its texts in the owner's language; one message when the account address is the original address; only the copy without an account address; only the account without an original address", async () => {
    const b = await boot();
    const auth = await b.owner({ language: 'he' });
    expect((await b.put(auth.token, SETUP)).status).toBe(200);
    const sent = await b.notices('he');
    expect(sent.map((m) => m.to)).toEqual([OWNER_EMAIL, ORIGINAL]);
    for (const m of sent) {
      const { text, html } = partsOf(m.data);
      expect(text).toContain(t('he', 'server.email.greeting', { firstName: 'Zebulon' }));
      expect(text).toContain(t('he', 'server.email.mailChanged.notYou'));
      expect(html).toContain('dir="rtl"');
      for (const secret of [APP1, 'smtp.gmail.com']) expect([secret, m.data.includes(secret)]).toEqual([secret, false]);
    }

    // The account address is the original address, in other letters: one message.
    const same = await boot();
    const sameOwner = await same.owner({ email: ORIGINAL.toUpperCase() });
    expect((await same.put(sameOwner.token, SETUP)).status).toBe(200);
    expect((await same.notices()).map((m) => m.to.toLowerCase())).toEqual([ORIGINAL]);

    // An owner account without an address: the copy only.
    const none = await boot();
    const noneOwner = await none.owner();
    const record = none.srv.auth.accounts.findById(noneOwner.user.id);
    if (!record) throw new Error('the owner account is missing');
    none.srv.auth.accounts.update({ ...record, email: undefined, emailLower: undefined });
    expect((await none.put(noneOwner.token, SETUP)).status).toBe(200);
    expect((await none.notices()).map((m) => m.to)).toEqual([ORIGINAL]);

    // A release without an original address: only Gmail is required, and only the account gets the notice.
    const open = await boot({ release: null });
    const openOwner = await open.owner();
    expect((await open.put(openOwner.token, { ...SETUP, username: 'any.sender@gmail.com' })).status).toBe(200);
    expect(what(await open.put(openOwner.token, { host: 'smtp.mail.test', smtpPassword: 'mock-app-secret-0007' }))).toEqual(GMAIL_ONLY_ANSWER);
    expect((await open.notices()).map((m) => m.to)).toEqual([OWNER_EMAIL]);
    expect((await open.get(openOwner.token)).hostedRule).toEqual({ gmailOnly: true, account: null });
  });

  it('sent after the answer; settings before that fail hand it to the new ones; when both fail the fixed line is written and the change stands', async () => {
    const b = await boot();
    const auth = await b.owner();
    // After the answer: the mail server holds every message, and the save has answered all the same.
    let release: () => void = () => {};
    b.mailbox.gate = new Promise<void>((resolve) => (release = resolve));
    const res = await b.put(auth.token, SETUP);
    expect(res.status).toBe(200);
    expect(b.mailbox.sent).toEqual([]);
    b.mailbox.gate = null;
    release();
    expect((await b.notices()).map((m) => m.to)).toEqual([OWNER_EMAIL, ORIGINAL]);
    b.mailbox.sent.length = 0;

    // The settings before refuse it (the old App Password no longer works): the new ones send it.
    b.mailbox.fail = ({ smtp }) => (smtp.password === APP1 ? REFUSED : null);
    expect((await b.put(auth.token, { smtpPassword: APP2 })).status).toBe(200);
    expect((await b.notices()).map((m) => [m.to, m.password])).toEqual([
      [OWNER_EMAIL, APP2],
      [ORIGINAL, APP2],
    ]);
    expect(b.logs.filter((line) => line.includes('notice about the change'))).toEqual([]);
    b.mailbox.sent.length = 0;

    // Both refuse it: one fixed line per message, and the change stands.
    b.mailbox.fail = () => REFUSED;
    expect((await b.put(auth.token, { smtpPassword: APP3, port: 587 })).status).toBe(200);
    expect(await b.notices()).toEqual([]);
    expect(b.logs.filter((line) => line.includes('notice about the change'))).toEqual([FAILED_LINE, FAILED_LINE]);
    expect(await b.get(auth.token)).toMatchObject({ port: 587, ready: true });
    // Not an error of the mail server: its text never reaches the log.
    b.mailbox.fail = () => new Error(`something about ${ORIGINAL}`);
    expect((await b.put(auth.token, { port: 465 })).status).toBe(200);
    await b.srv.mail.idle();
    expect(b.logs.filter((line) => line.includes('notice about the change')).slice(2)).toEqual([
      'E-mail sending: the notice about the change was not sent (unexpected error).',
      'E-mail sending: the notice about the change was not sent (unexpected error).',
    ]);
    expect(b.logs.some((line) => line.includes(ORIGINAL))).toBe(false);
    expect(b.changedLines()).toBe(4);
  });
});

// At start --------------------------------------------------------------------------------------------

describe('stored settings at start', () => {
  /** A hosted server whose data holds Mail settings `stored` of the owner (written as an older server wrote them). */
  async function restartWith(stored: Partial<MailConfig>, release: string | null = ORIGINAL) {
    const dataDir = tempDataDir();
    const first = await boot({ dataDir, release });
    const auth = await first.owner();
    await first.srv.stop();
    const config = loadConfig(['--data-dir', dataDir], { DIARY_MODE: 'hosted' });
    writeMailConfig(config, loadOrCreateDeviceKey(config.deviceKeyFile), { ...MAIL_DEFAULTS, ownerUserId: auth.user.id, ...stored });
    const b = await boot({ dataDir, release, ownerId: auth.user.id });
    return { b, token: (await b.login(OWNER_USERNAME)).token };
  }

  it('settings that break the rule are kept and used, with one log line; the next change must keep the rule', async () => {
    const { b, token } = await restartWith({ enabled: true, host: 'smtp.mail.test', port: 465, security: 'tls', username: 'other.sender@mail.test', password: 'mock-app-secret-0008' });
    expect(b.logs.filter((line) => line === MAIL_RULE_BROKEN_LOG_LINE)).toHaveLength(1);
    expect(await b.get(token)).toMatchObject({ enabled: true, host: 'smtp.mail.test', username: 'other.sender@mail.test', ready: true, hostedRule: { gmailOnly: true, account: ORIGINAL } });
    // Used: the test e-mail goes through them.
    const test = await b.common(b.agent.post('/api/server/mail/test')).set('Authorization', `Bearer ${token}`).send({});
    expect(test.status, JSON.stringify(test.body)).toBe(200);
    expect(b.mailbox.sent.map((m) => [m.to, m.host, m.username])).toEqual([[OWNER_EMAIL, 'smtp.mail.test', 'other.sender@mail.test']]);
    b.mailbox.sent.length = 0;
    // The next change must keep the rule - a change of the port alone too.
    expect(what(await b.put(token, { port: 587 }))).toEqual(GMAIL_ONLY_ANSWER);
    expect(what(await b.put(token, { host: 'smtp.gmail.com', smtpPassword: APP1 }))).toEqual(fixedAnswer('username'));
    expect((await b.put(token, SETUP)).status).toBe(200);
    // Its notice goes through the settings in force before the change: they were ready.
    expect((await b.notices()).map((m) => [m.to, m.host])).toEqual([
      [OWNER_EMAIL, 'smtp.mail.test'],
      [ORIGINAL, 'smtp.mail.test'],
    ]);
    expect(b.logs.filter((line) => line === MAIL_RULE_BROKEN_LOG_LINE)).toHaveLength(1);
  });

  it('Gmail with another account breaks it too; the defaults, the original account and a release without an address keep it', async () => {
    const other = await restartWith({ enabled: true, host: 'smtp.gmail.com', username: 'other.sender@gmail.com', password: APP1 });
    expect(other.b.logs.filter((line) => line === MAIL_RULE_BROKEN_LOG_LINE)).toHaveLength(1);
    const own = await restartWith({ enabled: true, host: 'smtp.gmail.com', username: ORIGINAL, password: APP1 });
    expect(own.b.logs.filter((line) => line === MAIL_RULE_BROKEN_LOG_LINE)).toEqual([]);
    const open = await restartWith({ enabled: true, host: 'smtp.gmail.com', username: 'other.sender@gmail.com', password: APP1 }, null);
    expect(open.b.logs.filter((line) => line === MAIL_RULE_BROKEN_LOG_LINE)).toEqual([]);
    const fresh = await boot();
    expect(fresh.logs.filter((line) => line === MAIL_RULE_BROKEN_LOG_LINE)).toEqual([]);
  });
});

// A local server ----------------------------------------------------------------------------------------

describe('a local server keeps the old rules', () => {
  it('any host and any account; the view has no hostedRule; no line and no notice', async () => {
    const config = testConfig();
    const logs: string[] = [];
    const sent: string[] = [];
    const srv = await startServer(config, {
      port: 0,
      quiet: true,
      auth: { kdf: FAST.kdf },
      mail: { log: (line) => logs.push(line) },
      mailTransport: { send: async (_smtp, envelope) => void sent.push(envelope.to) },
    });
    locals.push(srv);
    const http = supertest(`http://127.0.0.1:${srv.port}`);
    const registered = await http.post('/api/auth/register').send({ firstName: 'dana', lastName: 'Test', username: 'dana', email: 'dana@example.com', password: PASSWORD, confirmPassword: PASSWORD });
    expect(registered.status, JSON.stringify(registered.body)).toBe(201);
    const token = (registered.body as AuthResponse).token;
    const saved = await http
      .put('/api/server/mail')
      .set('Authorization', `Bearer ${token}`)
      .send({ enabled: true, host: 'smtp.mail.test', port: 465, security: 'tls', username: 'diary.sender@mail.test', smtpPassword: 'mock-app-secret-0009', password: PASSWORD });
    expect(saved.status, JSON.stringify(saved.body)).toBe(200);
    expect(saved.body as MailSettingsView).toMatchObject({ enabled: true, host: 'smtp.mail.test', username: 'diary.sender@mail.test', ready: true });
    expect('hostedRule' in saved.body).toBe(false);
    expect('hostedRule' in (await http.get('/api/server/mail').set('Authorization', `Bearer ${token}`)).body).toBe(false);
    await srv.mail.idle();
    expect(sent).toEqual([]);
    expect(logs.filter((line) => line.startsWith('E-mail sending:'))).toEqual([]);
    expect(fs.existsSync(config.settingsFile)).toBe(true);
  });
});
