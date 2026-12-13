/**
 * The Website card's "Contact us" address through a real hosted server (startHosted) with a capturing mail transport -
 * nothing leaves the machine (docs/server-tasks/SITE-CARD.md; server/src/routes/server-site.ts,
 * server/src/hosted/site-contact.ts, the composition in server/src/hosted.ts):
 *   - who may call the routes: the owner over HTTPS only; no session, another account, a guest, plain HTTP and an
 *     unset owner are refused; a hosted app built without the controller answers 403 'server.site.unavailable', the
 *     local server 404;
 *   - "change": the cheap checks in their order before the password (a refused one spends no password attempt), the
 *     shared password lockout (the code does not count toward it), the address check, the address in use, the reset
 *     path (the published address typed), sending not set up;
 *   - the code: right, wrong five times, malformed (not counted), expired, "send again" (the same code, its minutes
 *     restarted, no tries back, at most 3), the hourly and the daily limits (failed sends counted too), a new change
 *     ending a waiting one, another session of the owner, the lock screen, never in an answer or a log line;
 *   - the races: "back" while a change waits, every step while a code is being sent ("cancel" still answers), a failed
 *     send, a "send again" cancelled meanwhile, two confirms at once, the owner changing between the gate and the
 *     commit;
 *   - the contact form reads the address once per message (a change takes effect at the next message; another owner
 *     id means the published address; an invalid value means no address);
 *   - the notices: the account address and the published copy, one message when they are the same, the outcome in the
 *     answer (sent, noAddress, notConfigured, failed), a failed notice keeps the change;
 *   - deleting another account (by itself, by the operator) changes nothing; deleting the owner's releases the address;
 *   - the composition: HostedStartOptions.siteContact, RunningHosted.siteContact, the published address by default.
 * Every address here is fictional.
 */
import fs from 'node:fs';
import path from 'node:path';
import supertest from 'supertest';
import { afterAll, afterEach, describe, expect, it, vi } from 'vitest';
import { t } from '@shared/i18n';
import type { AuthResponse, ServerSiteContact } from '@shared/types';
import { loadConfig, loadHostedEnv } from '../src/config';
import { startHosted, type HostedStartOptions, type RunningHosted } from '../src/hosted';
import { contactRecipient } from '../src/hosted/contact';
import { OWNER_UNSET_KEY } from '../src/hosted/owner';
import {
  SITE_ADDRESS_INVALID_KEY,
  SITE_ALREADY_PUBLISHED_KEY,
  SITE_ADDRESS_LATIN_ONLY_KEY,
  SITE_BAD_BODY_KEY,
  SITE_BUSY_KEY,
  SITE_CODE_MALFORMED_KEY,
  SITE_CODE_WRONG_KEY,
  SITE_CODE_WRONG_LAST_KEY,
  SITE_EXPIRED_KEY,
  SITE_NO_PENDING_KEY,
  SITE_NO_RESENDS_LEFT_KEY,
  SITE_NOT_GMAIL_KEY,
  SITE_PASSWORD_REQUIRED_KEY,
  SITE_SAME_AS_NOW_KEY,
  SITE_SENDING_OFF_KEY,
  SITE_TOO_MANY_CODES_DAY_KEY,
  SITE_TOO_MANY_CODES_KEY,
  SITE_UNAVAILABLE_KEY,
  SITE_WRONG_PASSWORD_KEY,
} from '../src/hosted/site-errors';
import { SmtpError } from '../src/mail/errors';
import type { SmtpTransport } from '../src/mail/transport';
import { SECURE_ONLY_KEY } from '../src/routes/server-status';
import { LOGIN_LOCKED_KEY } from '../src/security/auth-service';
import { cleanupTempDirs, makeTestApp, tempDataDir, testHostedOptions } from './helpers';
import { decodeWords, headersOf, partsOf } from './mail-fixtures';

const PASSWORD = 'Passw0rd!';
const FAST = { kdf: { N: 1024, r: 8, p: 1 } };
const HOST = 'diary.example';
const PUBLIC_URL = `https://${HOST}`;
const SENDER = 'sender@example.test';
/** Fictional Gmail addresses: the published one (a release's legal/settings.json) and those the owner chooses. */
const PUBLISHED = 'diary.help.example@gmail.com';
const NEW = 'site.owner.new@gmail.com';
const NEW2 = 'Second.Box+form@googlemail.com';
const OWNER_USERNAME = 'siteowner';
const OWNER_EMAIL = `${OWNER_USERNAME}@example.test`;
const CODE = '370914';
const CODE2 = '582063';
const CODE3 = '614205';
const START = Date.parse('2026-12-11T09:00:00.000Z');
const MINUTE = 60_000;
const CONTACT = '/api/server/site/contact';
const DOMAINS = ['gmail.com', 'googlemail.com'];
const RECIPIENT_REFUSED = new SmtpError('server.mail.error.recipient', { host: 'smtp.mail.test', port: 465, code: 550 }, 550);
const VISITOR = { firstName: 'Dana', lastName: 'Visitor', email: 'dana.visitor@example.org', message: 'A question about the calendar.', lang: 'en', website: '' };

/** A character given by its number, so that no invisible character stands in this file. */
const ch = (code: number): string => String.fromCharCode(code);
const iso = (ms: number): string => new Date(ms).toISOString();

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
}

let ipSerial = 0;
/** Another client address for every request: no per-address limiter decides anything here. */
const nextIp = (): string => {
  ipSerial += 1;
  return `10.${(ipSerial >> 16) & 255}.${(ipSerial >> 8) & 255}.${ipSerial & 255}`;
};

async function boot(o: { dataDir?: string; published?: string | null; env?: Record<string, string>; codes?: string[]; siteContact?: HostedStartOptions['siteContact']; start?: HostedStartOptions } = {}) {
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
  let ownerId = '';
  const clock = { now: START };
  const codes = [...(o.codes ?? [CODE])];
  const release = o.published === undefined ? PUBLISHED : o.published;
  const env = loadHostedEnv({
    DIARY_MODE: 'hosted',
    DIARY_PUBLIC_URL: PUBLIC_URL,
    DIARY_BIND: '127.0.0.1',
    DIARY_CLIENT_IP_HEADER: 'x-forwarded-for',
    DIARY_TRUST_PROXY: '1',
    DIARY_AUTH_GLOBAL_PER_MINUTE: '100000',
    DIARY_MAX_GUESTS: '1000',
    ...o.env,
  });
  const config = loadConfig(['--data-dir', dataDir], { DIARY_MODE: 'hosted' });
  const srv = await startHosted(config, env, {
    port: 0,
    quiet: true,
    auth: FAST,
    mailTransport: transport,
    ownerId: () => ownerId,
    log: (line) => logs.push(line),
    // The release's original address (legal/settings.json): the default of both addresses, the copy of every notice,
    // and the one account the Mail card may send from (Owner settings, design B.13).
    release,
    siteContact: {
      now: () => clock.now,
      newCode: () => (codes.length > 1 ? (codes.shift() as string) : codes[0]),
      ...o.siteContact,
    },
    ...o.start,
  });
  running.push(srv);
  const agent = supertest(srv.localUrl);
  const common = (r: supertest.Test, secure = true): supertest.Test => {
    r.set('Host', HOST).set('Accept-Language', 'en').set('X-Forwarded-For', nextIp());
    return secure ? r.set('X-Forwarded-Proto', 'https') : r;
  };
  const as = (token: string, secure = true): Client => ({
    get: (url) => common(agent.get(url), secure).set('Authorization', `Bearer ${token}`),
    post: (url, body) => {
      const r = common(agent.post(url), secure).set('Authorization', `Bearer ${token}`);
      return body === undefined ? r : r.send(body);
    },
  });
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
  /**
   * The Mail card: sending set up (Gmail's server and the original address, as a hosted server demands - the transport
   * is the fake one) or switched off. The Mail card's own notice of the change (B.13; hosted-mail-rule.test.ts) is
   * waited for and taken out of the mailbox, so that the mailbox holds only what the Website card sends.
   */
  const setMail = async (token: string, enabled: boolean): Promise<void> => {
    const body = enabled ? { enabled: true, host: 'smtp.gmail.com', port: 465, security: 'tls', username: release ?? SENDER, smtpPassword: 'abcdefghijklmnop', password: PASSWORD } : { enabled: false, password: PASSWORD };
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
  /** Another sign-in of an account (another device). */
  const login = async (username: string): Promise<AuthResponse> => {
    const res = await common(agent.post('/api/auth/login')).send({ username, password: PASSWORD });
    expect(res.status, JSON.stringify(res.body)).toBe(200);
    return res.body as AuthResponse;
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
  /** The operator's deletion (the loopback admin API, as /app/admin.cjs calls it). */
  const adminDelete = (id: string, username: string) => {
    const token = (JSON.parse(fs.readFileSync(srv.adminToken.file, 'utf8')) as { token: string }).token;
    return agent.post(`/api/admin/accounts/${id}/delete`).set('X-Admin-Token', token).send({ username });
  };
  const subjectOf = (m: Sent): string => decodeWords(headersOf(m.data).subject ?? '');
  const codeMails = (locale: 'en' | 'he' = 'en') => mailbox.sent.filter((m) => subjectOf(m) === t(locale, 'server.email.siteContact.code.subject'));
  const notices = (locale: 'en' | 'he' = 'en') => mailbox.sent.filter((m) => subjectOf(m) === t(locale, 'server.email.siteContact.changed.subject'));
  return {
    srv,
    dataDir,
    logs,
    mailbox,
    clock,
    agent,
    common,
    as,
    register,
    setMail,
    owner,
    login,
    hold,
    adminDelete,
    subjectOf,
    codeMails,
    notices,
    setOwner: (id: string) => void (ownerId = id),
    file: path.join(dataDir, 'site', 'contact.json'),
  };
}

const view = async (o: Client): Promise<ServerSiteContact> => {
  const res = await o.get(CONTACT);
  expect(res.status, JSON.stringify(res.body)).toBe(200);
  return res.body as ServerSiteContact;
};
/**
 * "Change" with the right password - or with the one given; an explicit `undefined` sends none at all (a default
 * parameter would put the right one back).
 */
const change = (o: Client, address: unknown, ...password: [unknown?]) => o.post(`${CONTACT}/change`, { address, password: password.length ? password[0] : PASSWORD });
const confirm = (o: Client, code: unknown) => o.post(`${CONTACT}/confirm`, { code });
const resend = (o: Client) => o.post(`${CONTACT}/resend`);
const cancel = (o: Client) => o.post(`${CONTACT}/cancel`);
const reset = (o: Client, ...password: [unknown?]) => o.post(`${CONTACT}/reset`, { password: password.length ? password[0] : PASSWORD });

/** Status, error code, field and message of an answer. */
const what = (res: supertest.Response) => [res.status, res.body?.code, res.body?.field ?? null, res.body?.message];
const refused = (status: number, code: string, field: string | null, key: string, params?: Record<string, string | number>) => [status, code, field, t('en', key, params)];
const NO_PENDING = refused(409, 'FORBIDDEN', null, SITE_NO_PENDING_KEY);
const BUSY = refused(429, 'FORBIDDEN', null, SITE_BUSY_KEY);

async function changeAndConfirm(o: Client, address: string, code = CODE): Promise<void> {
  const sent = await change(o, address);
  expect(sent.status, JSON.stringify(sent.body)).toBe(200);
  const done = await confirm(o, code);
  expect(done.status, JSON.stringify(done.body)).toBe(200);
}

// Who may call the routes ------------------------------------------------------------------------------

describe('who may use the routes', () => {
  it('the owner over HTTPS only: no session, another account, a guest, plain HTTP and an unset owner are refused, and nothing reaches the store', async () => {
    const b = await boot();
    const { o, auth } = await b.owner();
    const stranger = await b.register('stranger1');
    const tour = await b.common(b.agent.post('/api/auth/guest')).send({});
    expect(tour.status, JSON.stringify(tour.body)).toBe(201);
    const guest = (tour.body as AuthResponse).token;
    const spy = vi.spyOn(b.srv.auth, 'verifyPassword');
    const routes: Array<[string, (c: Client) => supertest.Test]> = [
      ['view', (c) => c.get(CONTACT)],
      ['change', (c) => change(c, NEW)],
      ['resend', (c) => resend(c)],
      ['confirm', (c) => confirm(c, CODE)],
      ['cancel', (c) => cancel(c)],
      ['reset', (c) => reset(c)],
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
    expect(b.logs.filter((line) => line.startsWith('contact address:'))).toEqual([]);
    expect((await o.get(CONTACT)).status).toBe(200);

    // A hosted app built by hand without the controller: 403 'server.site.unavailable'; the local server: no such route.
    const bare = await makeTestApp({ hosted: testHostedOptions({ ownerId: () => 'u_test' }) });
    const secure = (r: supertest.Test) => r.set('X-Forwarded-Proto', 'https').set('Host', 'diary.example');
    for (const res of [await secure(bare.get(CONTACT)), await secure(bare.post(`${CONTACT}/change`, { address: NEW, password: PASSWORD })), await secure(bare.post(`${CONTACT}/cancel`))]) {
      expect([res.status, res.body.code, res.body.message]).toEqual([403, 'FORBIDDEN', t('he', SITE_UNAVAILABLE_KEY)]);
    }
    const local = await makeTestApp();
    expect((await local.get(CONTACT)).status).toBe(404);
    expect((await local.post(`${CONTACT}/change`, { address: NEW, password: PASSWORD })).status).toBe(404);
  });

  it('the view: the published address in use, the e-mail state, the form switch, the domains; no waiting change', async () => {
    const b = await boot();
    const { o, auth } = await b.owner();
    expect(await view(o)).toEqual({ inUse: PUBLISHED, source: 'published', published: PUBLISHED, original: PUBLISHED, shownSource: 'original', shownChangedAt: null, shownUnreadable: false, shownAvailable: false, changedAt: null, savedUnreadable: false, pending: null, email: 'ready', formEnabled: true, domains: DOMAINS });
    // The owner's account has no e-mail address: codes can be sent, the notice goes only to the published address.
    const record = b.srv.auth.accounts.findById(auth.user.id);
    if (!record) throw new Error('the owner account is missing');
    b.srv.auth.accounts.update({ ...record, email: undefined, emailLower: undefined });
    expect((await view(o)).email).toBe('noAddress');
    // Sending switched off in the Mail card.
    await b.setMail(auth.token, false);
    expect((await view(o)).email).toBe('notConfigured');

    // The form switched off (DIARY_CONTACT_FORM=off), and a release without a published address.
    const c = await boot({ env: { DIARY_CONTACT_FORM: 'off' }, published: null });
    const { o: other } = await c.owner({}, false);
    expect(await view(other)).toEqual({ inUse: null, source: 'none', published: null, original: null, shownSource: 'none', shownChangedAt: null, shownUnreadable: false, shownAvailable: false, changedAt: null, savedUnreadable: false, pending: null, email: 'notConfigured', formEnabled: false, domains: DOMAINS });
  });
});

// "Change" ---------------------------------------------------------------------------------------------

describe('"change": the checks before the password', () => {
  it('the refusals in their order - none of them spends a password attempt; then the password', async () => {
    const b = await boot({ siteContact: { perHour: 2, perDay: 3 } });
    const { o, auth } = await b.owner();
    const spy = vi.spyOn(b.srv.auth, 'verifyPassword');
    // The body.
    expect(what(await o.post(`${CONTACT}/change`, [NEW]))).toEqual(refused(400, 'VALIDATION', null, SITE_BAD_BODY_KEY));
    // The address, before a missing password.
    for (const [address, key] of [
      [undefined, SITE_ADDRESS_INVALID_KEY],
      [42, SITE_ADDRESS_INVALID_KEY],
      ['', SITE_ADDRESS_INVALID_KEY],
      ['owner', SITE_ADDRESS_INVALID_KEY],
      [`own${ch(1)}er@gmail.com`, SITE_ADDRESS_INVALID_KEY],
      [`${ch(0x5d3)}${ch(0x5e0)}@gmail.com`, SITE_ADDRESS_LATIN_ONLY_KEY],
      [`dan${ch(0xe9)}@gmail.com`, SITE_ADDRESS_LATIN_ONLY_KEY],
      ['owner@example.org', SITE_NOT_GMAIL_KEY],
    ] as Array<[unknown, string]>) {
      expect([JSON.stringify(address), ...what(await change(o, address, undefined))]).toEqual([JSON.stringify(address), ...refused(400, 'VALIDATION', 'address', key)]);
    }
    // The address in use (the published one, in other letters).
    expect(what(await change(o, PUBLISHED.toUpperCase(), undefined))).toEqual(refused(409, 'VALIDATION', 'address', SITE_SAME_AS_NOW_KEY));
    // Sending not set up - after the address in use.
    await b.setMail(auth.token, false);
    spy.mockClear();
    expect(what(await change(o, ` ${PUBLISHED} `, undefined))).toEqual(refused(409, 'VALIDATION', 'address', SITE_SAME_AS_NOW_KEY));
    expect(what(await change(o, NEW, undefined))).toEqual(refused(409, 'FORBIDDEN', null, SITE_SENDING_OFF_KEY));
    expect(spy).not.toHaveBeenCalled();
    await b.setMail(auth.token, true);
    spy.mockClear();
    // Busy: a code on its way (this change passed its password).
    const release = b.hold();
    const first = change(o, NEW).then((r) => r);
    await vi.waitFor(() => expect(b.mailbox.waiting).toBe(1), { timeout: 10_000, interval: 10 });
    expect(spy).toHaveBeenCalledTimes(1);
    expect(what(await change(o, NEW2, undefined))).toEqual(BUSY);
    release();
    expect((await first).status).toBe(200);
    // The hourly limit (2 on this server): the second code, then the minutes are named - before a missing password.
    expect((await change(o, NEW2)).status).toBe(200);
    spy.mockClear();
    const hourly = await change(o, NEW, undefined);
    expect(what(hourly)).toEqual(refused(429, 'FORBIDDEN', null, SITE_TOO_MANY_CODES_KEY, { max: 2, minutes: 60 }));
    expect(hourly.headers['retry-after']).toBe('3600');
    // The 24-hour limit (3 on this server): an hour later one more code, then the hours are named.
    b.clock.now += 60 * MINUTE;
    expect((await change(o, NEW)).status).toBe(200);
    spy.mockClear();
    const daily = await change(o, NEW2, undefined);
    expect(what(daily)).toEqual(refused(429, 'FORBIDDEN', null, SITE_TOO_MANY_CODES_DAY_KEY, { max: 3, hours: 23 }));
    expect(daily.headers['retry-after']).toBe(String(23 * 3600));
    expect(spy).not.toHaveBeenCalled();
    // Only now the password: missing, then wrong (that one is counted by the lockout).
    b.clock.now += 24 * 60 * MINUTE;
    expect(what(await change(o, NEW2, undefined))).toEqual(refused(400, 'VALIDATION', 'password', SITE_PASSWORD_REQUIRED_KEY));
    expect(spy).not.toHaveBeenCalled();
    expect(what(await change(o, NEW2, 'Wrong-pass1'))).toEqual(refused(400, 'WRONG_PASSWORD', 'password', SITE_WRONG_PASSWORD_KEY));
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('"back": the body, nothing to undo and busy before the password; then the password - a refusal keeps the address and the waiting change', async () => {
    const b = await boot({ codes: [CODE, CODE2] });
    const { o } = await b.owner();
    const spy = vi.spyOn(b.srv.auth, 'verifyPassword');
    expect(what(await reset(o, undefined))).toEqual(refused(409, 'FORBIDDEN', null, SITE_ALREADY_PUBLISHED_KEY));
    expect(what(await o.post(`${CONTACT}/reset`, [PASSWORD]))).toEqual(refused(400, 'VALIDATION', null, SITE_BAD_BODY_KEY));
    expect(spy).not.toHaveBeenCalled();
    await changeAndConfirm(o, NEW, CODE);
    const release = b.hold();
    const waiting = change(o, NEW2).then((r) => r);
    await vi.waitFor(() => expect(b.mailbox.waiting).toBe(1), { timeout: 10_000, interval: 10 });
    spy.mockClear();
    expect(what(await reset(o, undefined))).toEqual(BUSY);
    expect(spy).not.toHaveBeenCalled();
    release();
    expect((await waiting).status).toBe(200);
    expect(what(await reset(o, undefined))).toEqual(refused(400, 'VALIDATION', 'password', SITE_PASSWORD_REQUIRED_KEY));
    expect(spy).not.toHaveBeenCalled();
    expect(what(await reset(o, 'Wrong-pass1'))).toEqual(refused(400, 'WRONG_PASSWORD', 'password', SITE_WRONG_PASSWORD_KEY));
    expect(spy).toHaveBeenCalledTimes(1);
    expect(await view(o)).toMatchObject({ inUse: NEW, source: 'owner', pending: { address: NEW2 } });
    expect(fs.existsSync(b.file)).toBe(true);
  });

  it('the shared password lockout: the tenth wrong password locks every confirmation of the account; wrong codes do not count toward it', async () => {
    const b = await boot();
    const { o } = await b.owner();
    expect((await change(o, NEW)).status).toBe(200);
    // Four wrong codes: the code has its own tries.
    for (const left of [4, 3, 2, 1]) expect(what(await confirm(o, '000000'))).toEqual(refused(400, 'VALIDATION', 'code', SITE_CODE_WRONG_KEY, { left }));
    // Nine wrong passwords are answered as wrong - none locked by the codes before them ...
    for (let i = 0; i < 9; i++) expect([i, ...what(await change(o, NEW2, `Wrong${i}pass`))]).toEqual([i, ...refused(400, 'WRONG_PASSWORD', 'password', SITE_WRONG_PASSWORD_KEY)]);
    // ... the tenth, wherever a password is confirmed, locks them all for 15 minutes - the right one too.
    const tenth = await o.post('/api/auth/verify-password', { password: 'Wrong9pass' });
    expect([tenth.status, tenth.body.message]).toEqual([429, t('en', LOGIN_LOCKED_KEY, { minutes: 15 })]);
    expect([(await change(o, NEW2)).status, (await reset(o)).status]).toEqual([429, 409]);
    const locked = await change(o, NEW2);
    expect([locked.status, locked.body.message]).toEqual([429, t('en', LOGIN_LOCKED_KEY, { minutes: 15 })]);
  });

  it('the published address typed: back to it at once, without a code; typed again it is the address in use', async () => {
    const b = await boot();
    const { o } = await b.owner();
    await changeAndConfirm(o, NEW);
    const before = b.mailbox.sent.length;
    const back = await change(o, PUBLISHED.toUpperCase());
    expect(back.status, JSON.stringify(back.body)).toBe(200);
    expect(back.body).toEqual({
      contact: { inUse: PUBLISHED, source: 'published', published: PUBLISHED, original: PUBLISHED, shownSource: 'original', shownChangedAt: null, shownUnreadable: false, shownAvailable: false, changedAt: null, savedUnreadable: false, pending: null, email: 'ready', formEnabled: true, domains: DOMAINS },
      email: 'sent',
    });
    expect(fs.existsSync(b.file)).toBe(false);
    // No code: the notice and its copy only.
    expect(b.mailbox.sent.slice(before).map((m) => [m.envelope.to, b.subjectOf(m)])).toEqual([
      [OWNER_EMAIL, t('en', 'server.email.siteContact.changed.subject')],
      [PUBLISHED, t('en', 'server.email.siteContact.changed.subject')],
    ]);
    expect(what(await change(o, PUBLISHED))).toEqual(refused(409, 'VALIDATION', 'address', SITE_SAME_AS_NOW_KEY));
    // "Back to the website's address" now: nothing to undo.
    expect(what(await reset(o))).toEqual(refused(409, 'FORBIDDEN', null, SITE_ALREADY_PUBLISHED_KEY));
  });

  it('sending not set up: no change can start; "back" - by the button or by typing the published address - still works', async () => {
    const b = await boot();
    const { o, auth } = await b.owner();
    await changeAndConfirm(o, NEW);
    await b.setMail(auth.token, false);
    expect(await view(o)).toMatchObject({ inUse: NEW, source: 'owner', email: 'notConfigured' });
    expect(what(await change(o, NEW2))).toEqual(refused(409, 'FORBIDDEN', null, SITE_SENDING_OFF_KEY));
    const back = await reset(o);
    expect([back.status, back.body.email, back.body.contact.source, back.body.contact.inUse]).toEqual([200, 'notConfigured', 'published', PUBLISHED]);
    expect(fs.existsSync(b.file)).toBe(false);
  });
});

// The code -------------------------------------------------------------------------------------------

describe('the code', () => {
  it('the right code: the new address in use, written down, in the answer and in the view', async () => {
    const b = await boot();
    const { o, auth } = await b.owner();
    const sent = await change(o, ` ${NEW} `);
    expect(sent.status, JSON.stringify(sent.body)).toBe(200);
    expect(sent.body).toEqual({
      contact: { inUse: PUBLISHED, source: 'published', published: PUBLISHED, original: PUBLISHED, shownSource: 'original', shownChangedAt: null, shownUnreadable: false, shownAvailable: false, changedAt: null, savedUnreadable: false, pending: { kind: 'arrival', address: NEW, expiresAt: iso(START + 30 * MINUTE), resendsLeft: 3 }, email: 'ready', formEnabled: true, domains: DOMAINS },
      email: null,
    });
    expect(b.codeMails().map((m) => m.envelope.to)).toEqual([NEW]);
    // White space inside the code is ignored, as the e-mail shows it.
    const done = await confirm(o, ' 370 914 ');
    expect(done.status, JSON.stringify(done.body)).toBe(200);
    expect(done.body).toEqual({
      contact: { inUse: NEW, source: 'owner', published: PUBLISHED, original: PUBLISHED, shownSource: 'original', shownChangedAt: null, shownUnreadable: false, shownAvailable: false, changedAt: iso(START), savedUnreadable: false, pending: null, email: 'ready', formEnabled: true, domains: DOMAINS },
      email: 'sent',
    });
    expect(JSON.parse(fs.readFileSync(b.file, 'utf8'))).toEqual({ address: NEW, ownerUserId: auth.user.id, changedAt: iso(START) });
    expect(await view(o)).toEqual(done.body.contact);
    expect(b.srv.siteContact.recipient()).toBe(NEW);
  });

  it('wrong codes: the tries left in each answer, the fifth ends the change; a malformed code is refused and not counted', async () => {
    const b = await boot();
    const { o } = await b.owner();
    await change(o, NEW);
    for (const code of ['12345', '1234567', 'abcdef', '', '12a456', '12-34-56', `${ch(0xff11)}23456`, 123456, null, undefined]) {
      expect([JSON.stringify(code), ...what(await confirm(o, code))]).toEqual([JSON.stringify(code), ...refused(400, 'VALIDATION', 'code', SITE_CODE_MALFORMED_KEY)]);
    }
    for (const left of [4, 3, 2, 1]) expect(what(await confirm(o, '000000'))).toEqual(refused(400, 'VALIDATION', 'code', SITE_CODE_WRONG_KEY, { left }));
    expect(what(await confirm(o, '000000'))).toEqual(refused(409, 'FORBIDDEN', null, SITE_CODE_WRONG_LAST_KEY, { max: 5 }));
    expect(what(await confirm(o, CODE))).toEqual(NO_PENDING);
    expect((await view(o)).pending).toBeNull();
    expect(b.srv.siteContact.recipient()).toBe(PUBLISHED);
  });

  it('a code works 30 minutes; then the change ends at its next use', async () => {
    const b = await boot();
    const { o } = await b.owner();
    await change(o, NEW);
    b.clock.now = START + 30 * MINUTE - 1;
    expect((await view(o)).pending).toMatchObject({ address: NEW });
    b.clock.now = START + 30 * MINUTE;
    expect((await view(o)).pending).toBeNull();
    expect(what(await confirm(o, CODE))).toEqual(refused(409, 'FORBIDDEN', null, SITE_EXPIRED_KEY));
    expect(what(await confirm(o, CODE))).toEqual(NO_PENDING);
    // "Send again" after the 30 minutes: expired as well.
    await change(o, NEW);
    b.clock.now += 31 * MINUTE;
    expect(what(await resend(o))).toEqual(refused(409, 'FORBIDDEN', null, SITE_EXPIRED_KEY));
    expect(what(await resend(o))).toEqual(NO_PENDING);
  });

  it('"send again": the same code to the same address, its 30 minutes restarted, no tries given back, at most 3 times', async () => {
    const b = await boot({ codes: [CODE, CODE2] });
    const { o } = await b.owner();
    await change(o, NEW);
    for (const left of [4, 3]) expect(what(await confirm(o, '000000'))).toEqual(refused(400, 'VALIDATION', 'code', SITE_CODE_WRONG_KEY, { left }));
    b.clock.now += 20 * MINUTE;
    const again = await resend(o);
    expect(again.status, JSON.stringify(again.body)).toBe(200);
    expect(again.body).toMatchObject({ contact: { pending: { address: NEW, expiresAt: iso(b.clock.now + 30 * MINUTE), resendsLeft: 2 } }, email: null });
    // The tries are not given back.
    expect(what(await confirm(o, '000000'))).toEqual(refused(400, 'VALIDATION', 'code', SITE_CODE_WRONG_KEY, { left: 2 }));
    b.clock.now += 5 * MINUTE;
    expect((await resend(o)).body.contact.pending.resendsLeft).toBe(1);
    expect((await resend(o)).body.contact.pending.resendsLeft).toBe(0);
    expect(what(await resend(o))).toEqual(refused(409, 'FORBIDDEN', null, SITE_NO_RESENDS_LEFT_KEY));
    // Every e-mail went to the new address with the same code.
    expect(b.codeMails().map((m) => [m.envelope.to, partsOf(m.data).text.includes(CODE)])).toEqual([
      [NEW, true],
      [NEW, true],
      [NEW, true],
      [NEW, true],
    ]);
    // 29 minutes after the last one, the code still works.
    b.clock.now += 29 * MINUTE;
    expect((await confirm(o, CODE)).status).toBe(200);
  });

  it('the limits: 5 code e-mails an hour and 10 in 24 hours for the whole server, failed sends counted too; the minutes and the hours are named', async () => {
    const b = await boot();
    const { o } = await b.owner();
    // Five in the first hour: a change, three resends, and a new change whose e-mail fails.
    await change(o, NEW);
    for (let i = 0; i < 3; i++) expect((await resend(o)).status).toBe(200);
    b.mailbox.fail = () => RECIPIENT_REFUSED;
    expect((await change(o, NEW2)).status).toBe(502);
    b.mailbox.fail = null;
    const hourly = await change(o, NEW2);
    expect(what(hourly)).toEqual(refused(429, 'FORBIDDEN', null, SITE_TOO_MANY_CODES_KEY, { max: 5, minutes: 60 }));
    expect(hourly.headers['retry-after']).toBe('3600');
    // An hour later five more; then the 24 hours are full - also for "send again".
    b.clock.now = START + 60 * MINUTE;
    for (let i = 0; i < 5; i++) expect((await change(o, i % 2 ? NEW : NEW2)).status).toBe(200);
    for (const res of [await resend(o), await change(o, NEW2)]) {
      expect(what(res)).toEqual(refused(429, 'FORBIDDEN', null, SITE_TOO_MANY_CODES_DAY_KEY, { max: 10, hours: 23 }));
    }
    b.clock.now = START + 121 * MINUTE;
    expect(what(await change(o, NEW2))).toEqual(refused(429, 'FORBIDDEN', null, SITE_TOO_MANY_CODES_DAY_KEY, { max: 10, hours: 22 }));
    // 24 hours after the first five, five places are free again.
    b.clock.now = START + 24 * 60 * MINUTE;
    expect((await change(o, NEW2)).status).toBe(200);
    expect(b.codeMails()).toHaveLength(10);
  });

  it('a new change ends a waiting one at once: its code is then refused', async () => {
    const b = await boot({ codes: [CODE, CODE2] });
    const { o } = await b.owner();
    await change(o, NEW);
    await change(o, NEW2);
    expect((await view(o)).pending).toMatchObject({ address: NEW2, resendsLeft: 3 });
    expect(what(await confirm(o, CODE))).toEqual(refused(400, 'VALIDATION', 'code', SITE_CODE_WRONG_KEY, { left: 4 }));
    expect((await confirm(o, CODE2)).body.contact).toMatchObject({ inUse: NEW2, source: 'owner', pending: null });
  });

  it('any session of the owner may confirm, send again or cancel; locking and unlocking a session changes nothing', async () => {
    const b = await boot();
    const { o } = await b.owner();
    const phone = b.as((await b.login(OWNER_USERNAME)).token);
    expect((await change(o, NEW)).status).toBe(200);
    expect((await view(phone)).pending).toMatchObject({ address: NEW });
    expect((await resend(phone)).status).toBe(200);
    const cancelled = await cancel(phone);
    expect([cancelled.status, cancelled.body.contact.pending, cancelled.body.email]).toEqual([200, null, null]);
    expect((await change(o, NEW)).status).toBe(200);
    // The lock screen of the first device: its session answers 423 until the password is typed again.
    expect((await o.post('/api/auth/lock')).status).toBe(204);
    expect((await o.get(CONTACT)).status).toBe(423);
    expect((await confirm(o, CODE)).status).toBe(423);
    expect((await o.post('/api/auth/verify-password', { password: PASSWORD })).status).toBe(200);
    expect((await view(o)).pending).toMatchObject({ address: NEW, resendsLeft: 3 });
    const done = await confirm(phone, CODE);
    expect(done.body.contact).toMatchObject({ inUse: NEW, source: 'owner', pending: null });
    // "Cancel" with nothing waiting: 200, and nothing changes.
    const idle = await cancel(o);
    expect([idle.status, idle.body]).toEqual([200, { contact: await view(o), email: null }]);
  });

  it('the code never appears in an answer, a log line, a subject or the file; the log lines of the card hold no address and no account id', async () => {
    const b = await boot();
    const { o, auth } = await b.owner();
    const answers: string[] = [];
    const keep = (res: supertest.Response): supertest.Response => {
      answers.push(res.text);
      return res;
    };
    keep(await change(o, NEW));
    keep(await o.get(CONTACT));
    keep(await resend(o));
    keep(await confirm(o, '000000'));
    keep(await confirm(o, CODE));
    keep(await o.get(CONTACT));
    keep(await reset(o));
    for (const text of [...answers, ...b.logs]) expect(text.includes(CODE)).toBe(false);
    for (const m of b.mailbox.sent) {
      const isCode = b.subjectOf(m) === t('en', 'server.email.siteContact.code.subject');
      expect(b.subjectOf(m).includes(CODE)).toBe(false);
      expect([m.envelope.to, partsOf(m.data).text.includes(CODE)]).toEqual([m.envelope.to, isCode]);
    }
    const lines = b.logs.filter((line) => line.startsWith('contact address:'));
    expect(lines).toEqual([
      'contact address: code sent',
      'contact address: code sent again',
      'contact address: code refused',
      'contact address: changed',
      'contact address: back to the published address',
    ]);
    for (const line of lines) {
      for (const secret of [NEW, PUBLISHED, OWNER_EMAIL, OWNER_USERNAME, auth.user.id]) expect({ line, secret, found: line.toLowerCase().includes(secret.toLowerCase()) }).toMatchObject({ found: false });
    }
  });

  it('"send again", "confirm" and "cancel": a body that is not an object is refused; "send again" needs sending set up, the code already sent still works', async () => {
    const b = await boot();
    const { o, auth } = await b.owner();
    expect((await change(o, NEW)).status).toBe(200);
    for (const route of ['resend', 'confirm', 'cancel']) {
      expect([route, ...what(await o.post(`${CONTACT}/${route}`, [CODE]))]).toEqual([route, ...refused(400, 'VALIDATION', null, SITE_BAD_BODY_KEY)]);
    }
    expect((await view(o)).pending).toMatchObject({ address: NEW, resendsLeft: 3 });
    await b.setMail(auth.token, false);
    expect(what(await resend(o))).toEqual(refused(409, 'FORBIDDEN', null, SITE_SENDING_OFF_KEY));
    expect((await view(o)).pending).toMatchObject({ address: NEW, resendsLeft: 3 });
    const done = await confirm(o, CODE);
    expect([done.status, done.body.email, done.body.contact.inUse, done.body.contact.source]).toEqual([200, 'notConfigured', NEW, 'owner']);
  });
});

// The races ------------------------------------------------------------------------------------------

describe('two actions at the same moment', () => {
  it('"back" while a change waits ends it: its code is refused afterwards - by the button and by typing the published address', async () => {
    const b = await boot({ codes: [CODE, CODE2, CODE3] });
    const { o } = await b.owner();
    await changeAndConfirm(o, NEW, CODE);
    await change(o, NEW2);
    const back = await reset(o);
    expect(back.body).toMatchObject({ contact: { source: 'published', pending: null }, email: 'sent' });
    expect(what(await confirm(o, CODE2))).toEqual(NO_PENDING);
    await changeAndConfirm(o, NEW, CODE3);
    await change(o, NEW2);
    expect((await change(o, PUBLISHED)).body).toMatchObject({ contact: { source: 'published', pending: null }, email: 'sent' });
    expect(what(await confirm(o, CODE3))).toEqual(NO_PENDING);
    expect(b.srv.siteContact.recipient()).toBe(PUBLISHED);
  });

  it('while a code is handed over: "change", "send again", "confirm" and "back" answer 429 busy; "cancel" answers, and the change it ends is not stored', async () => {
    const b = await boot({ codes: [CODE, CODE2] });
    const { o } = await b.owner();
    await changeAndConfirm(o, NEW, CODE);
    const release = b.hold();
    const first = change(o, NEW2).then((r) => r);
    await vi.waitFor(() => expect(b.mailbox.waiting).toBe(1), { timeout: 10_000, interval: 10 });
    expect(what(await change(o, 'third.box@gmail.com'))).toEqual(BUSY);
    expect(what(await change(o, PUBLISHED))).toEqual(BUSY);
    expect(what(await resend(o))).toEqual(BUSY);
    expect(what(await confirm(o, CODE2))).toEqual(BUSY);
    expect(what(await reset(o))).toEqual(BUSY);
    // The view and "cancel" answer at once.
    expect((await view(o)).pending).toBeNull();
    expect((await cancel(o)).status).toBe(200);
    release();
    expect(what(await first)).toEqual(NO_PENDING);
    expect(await view(o)).toMatchObject({ inUse: NEW, source: 'owner', pending: null });
    expect(what(await confirm(o, CODE2))).toEqual(NO_PENDING);
  });

  it('a code e-mail that fails leaves no waiting change; the answer is the mail server\'s sentence, never the text of the failure', async () => {
    const b = await boot();
    const { o } = await b.owner();
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    b.mailbox.fail = () => RECIPIENT_REFUSED;
    expect(what(await change(o, NEW))).toEqual([502, 'OTHER', null, t('en', 'server.mail.error.recipient', { host: 'smtp.mail.test', port: 465, code: 550 })]);
    expect((await view(o)).pending).toBeNull();
    b.mailbox.fail = () => new Error(`${NEW} ${CODE} the mail server said something secret`);
    const odd = await change(o, NEW);
    expect(what(odd)).toEqual([502, 'OTHER', null, t('en', 'server.mail.error.closed', { host: '', port: '' })]);
    expect(odd.text.includes('secret')).toBe(false);
    expect((await view(o)).pending).toBeNull();
    // Nothing reached the error handler (which writes unexpected errors whole).
    expect(errors.mock.calls.filter((call) => String(call[0]).includes('unhandled'))).toEqual([]);
    expect(b.logs.filter((line) => line.startsWith('contact address:'))).toEqual(['contact address: code not sent (server.mail.error.recipient (SMTP 550))', 'contact address: code not sent (unexpected error)']);
  });

  it('a "send again" whose change was cancelled meanwhile restarts nothing', async () => {
    const b = await boot();
    const { o } = await b.owner();
    await change(o, NEW);
    const release = b.hold();
    const again = resend(o).then((r) => r);
    await vi.waitFor(() => expect(b.mailbox.waiting).toBe(1), { timeout: 10_000, interval: 10 });
    expect((await cancel(o)).status).toBe(200);
    release();
    expect(what(await again)).toEqual(NO_PENDING);
    expect((await view(o)).pending).toBeNull();
    expect(what(await confirm(o, CODE))).toEqual(NO_PENDING);
  });

  it('two confirms at once: one change, one notice', async () => {
    const b = await boot();
    const { o } = await b.owner();
    const phone = b.as((await b.login(OWNER_USERNAME)).token);
    await change(o, NEW);
    // The first confirm waits for the mail server with its notice ...
    const release = b.hold();
    const one = confirm(o, CODE).then((r) => r);
    await vi.waitFor(() => expect(b.mailbox.waiting).toBe(1), { timeout: 10_000, interval: 10 });
    // ... and the second finds nothing waiting.
    expect(what(await confirm(phone, CODE))).toEqual(NO_PENDING);
    release();
    const done = await one;
    expect([done.status, done.body.email, done.body.contact.inUse]).toEqual([200, 'sent', NEW]);
    expect(b.notices().map((m) => m.envelope.to)).toEqual([OWNER_EMAIL, PUBLISHED]);
  });

  it('the owner changing between the gate and the commit is refused: "change", "back" and "confirm"', async () => {
    const b = await boot();
    const { o, auth } = await b.owner();
    const next = await b.register('nextowner');
    const real = b.srv.auth.verifyPassword.bind(b.srv.auth);
    const switching = () =>
      vi.spyOn(b.srv.auth, 'verifyPassword').mockImplementation(async (account, password) => {
        const ok = await real(account, password);
        // DIARY_OWNER_ID names another account while the password is being checked.
        b.setOwner(next.user.id);
        return ok;
      });
    switching();
    expect((await change(o, NEW)).status).toBe(403);
    vi.restoreAllMocks();
    b.setOwner(auth.user.id);
    expect(b.mailbox.sent).toEqual([]);
    expect((await view(o)).pending).toBeNull();

    await changeAndConfirm(o, NEW);
    switching();
    expect((await reset(o)).status).toBe(403);
    vi.restoreAllMocks();
    b.setOwner(auth.user.id);
    expect((await view(o)).inUse).toBe(NEW);
    expect(fs.existsSync(b.file)).toBe(true);

    // A change the owner started, and then another account became the owner: his confirm is refused at the gate,
    // and the change is not the new owner's.
    await change(o, NEW2);
    b.setOwner(next.user.id);
    expect((await confirm(o, CODE)).status).toBe(403);
    expect(what(await confirm(b.as(next.token), CODE))).toEqual(NO_PENDING);
    b.setOwner(auth.user.id);
    expect(b.srv.siteContact.recipient()).toBe(NEW);
  });
});

// The contact form -----------------------------------------------------------------------------------

describe('the contact form reads the address once per message', () => {
  async function postForm(b: Awaited<ReturnType<typeof boot>>): Promise<string> {
    const res = await b.agent
      .post('/api/contact')
      .set('Host', HOST)
      .set('X-Forwarded-Proto', 'https')
      .set('X-Forwarded-For', nextIp())
      .set('Origin', PUBLIC_URL)
      .type('form')
      .send(new URLSearchParams(VISITOR).toString());
    expect(res.status).toBe(303);
    return String(res.headers.location);
  }

  it('the composition without contact.recipient: the published address; a confirmed address from the next message on; the published one while the owner id names another account', async () => {
    const b = await boot();
    const { o, auth } = await b.owner();
    const stranger = await b.register('stranger3');
    const lastTo = (): string => b.mailbox.sent[b.mailbox.sent.length - 1].envelope.to;
    expect(await postForm(b)).toMatch(/\/contact\/sent\/$/);
    expect(lastTo()).toBe(PUBLISHED);
    await changeAndConfirm(o, NEW);
    expect(await postForm(b)).toMatch(/\/contact\/sent\/$/);
    expect(lastTo()).toBe(NEW);
    b.setOwner(stranger.user.id);
    await postForm(b);
    expect(lastTo()).toBe(PUBLISHED);
    b.setOwner(auth.user.id);
    await postForm(b);
    expect(lastTo()).toBe(NEW);
    await reset(o);
    await postForm(b);
    expect(lastTo()).toBe(PUBLISHED);
  });

  it('an invalid value read for a message is no address: the visitor gets the "not sent" page', async () => {
    const b = await boot({ start: { contact: { recipient: () => 'not an address' } } });
    await b.owner();
    const sentBefore = b.mailbox.sent.length;
    expect(await postForm(b)).toMatch(/\/contact\/error\/$/);
    expect(b.mailbox.sent.length).toBe(sentBefore);
    expect(b.logs).toContain('contact form: refused (no contact address)');
  });
});

// The notices ----------------------------------------------------------------------------------------

describe('the e-mails about a change', () => {
  it('the code e-mail leaves the owner out; after a change and after "back": the account address and a copy to the published address, the address on a left-to-right line of its own', async () => {
    const b = await boot();
    const { o } = await b.owner({ language: 'he' });
    await change(o, NEW);
    const [code] = b.mailbox.sent;
    expect(code.envelope.to).toBe(NEW);
    const headers = headersOf(code.data);
    expect(headers['reply-to']).toBeUndefined();
    expect(decodeWords(headers.subject ?? '')).toBe(t('he', 'server.email.siteContact.code.subject'));
    const parts = partsOf(code.data);
    expect(parts.text).toContain(CODE);
    expect(parts.text).toContain(PUBLIC_URL);
    for (const other of [OWNER_EMAIL, PUBLISHED, 'Zebulon']) expect([other, parts.text.includes(other), parts.html.includes(other)]).toEqual([other, false, false]);

    const done = await confirm(o, CODE);
    expect(done.body.email).toBe('sent');
    const after = b.mailbox.sent.slice(1);
    expect(after.map((m) => m.envelope.to)).toEqual([OWNER_EMAIL, PUBLISHED]);
    for (const m of after) {
      expect(b.subjectOf(m)).toBe(t('he', 'server.email.siteContact.changed.subject'));
      const { text, html } = partsOf(m.data);
      // (The message carries its text with CRLF line ends.)
      expect(text).toContain(`\r\n\r\n${NEW}\r\n\r\n`);
      expect(text).toContain(t('he', 'server.email.greeting', { firstName: 'Zebulon' }));
      expect(html).toContain('dir="rtl"');
      expect(html).toContain(`<p dir="ltr" style="margin:0 0 14px;direction:ltr;text-align:left;word-break:break-all;">${NEW}</p>`);
      expect(text.includes(CODE)).toBe(false);
    }

    const back = await reset(o);
    expect(back.body.email).toBe('sent');
    const last = b.mailbox.sent.slice(3);
    expect(last.map((m) => m.envelope.to)).toEqual([OWNER_EMAIL, PUBLISHED]);
    for (const m of last) expect(partsOf(m.data).text).toContain(`\r\n\r\n${PUBLISHED}\r\n\r\n`);
    // No e-mail to the address chosen before.
    expect(b.mailbox.sent.map((m) => m.envelope.to)).toEqual([NEW, OWNER_EMAIL, PUBLISHED, OWNER_EMAIL, PUBLISHED]);
  });

  it('one message when the account address is the published address (compared without regard to case)', async () => {
    const b = await boot();
    const { o } = await b.owner({ email: 'Diary.Help.Example@Gmail.com' });
    await change(o, NEW);
    const done = await confirm(o, CODE);
    expect(done.body.email).toBe('sent');
    expect(b.notices().map((m) => m.envelope.to.toLowerCase())).toEqual([PUBLISHED]);
  });

  it('the outcome in the answer - sent, noAddress, notConfigured, failed - and a notice that fails keeps the change', async () => {
    // No address on the owner's account: only the copy.
    const b = await boot();
    const { o, auth } = await b.owner();
    const record = b.srv.auth.accounts.findById(auth.user.id);
    if (!record) throw new Error('the owner account is missing');
    b.srv.auth.accounts.update({ ...record, email: undefined, emailLower: undefined });
    await change(o, NEW);
    expect((await confirm(o, CODE)).body.email).toBe('noAddress');
    expect(b.notices().map((m) => m.envelope.to)).toEqual([PUBLISHED]);

    // Sending switched off after the code was sent: the change takes effect, no e-mail.
    const c = await boot();
    const { o: oc, auth: ac } = await c.owner();
    await change(oc, NEW);
    await c.setMail(ac.token, false);
    const off = await confirm(oc, CODE);
    expect([off.status, off.body.email, off.body.contact.inUse]).toEqual([200, 'notConfigured', NEW]);
    expect(c.notices()).toEqual([]);

    // The mail server refuses the notice to the account address: 'failed', the copy still goes, the change stays.
    const d = await boot();
    const { o: od } = await d.owner();
    await change(od, NEW);
    d.mailbox.fail = (to) => (to === OWNER_EMAIL ? RECIPIENT_REFUSED : null);
    const failed = await confirm(od, CODE);
    expect([failed.status, failed.body.email, failed.body.contact.inUse]).toEqual([200, 'failed', NEW]);
    expect(d.notices().map((m) => m.envelope.to)).toEqual([PUBLISHED]);
    expect(d.logs).toContain('contact address: the e-mail about it was not sent (server.mail.error.recipient (SMTP 550))');
    expect(fs.existsSync(d.file)).toBe(true);
    expect(d.srv.siteContact.recipient()).toBe(NEW);
  });
});

// Deleting an account --------------------------------------------------------------------------------

describe('deleting an account', () => {
  it("another account's deletion - by itself or by the operator - leaves the address and a waiting change as they are", async () => {
    const b = await boot({ codes: [CODE, CODE2] });
    const { o } = await b.owner();
    await changeAndConfirm(o, NEW, CODE);
    await change(o, NEW2);
    const one = await b.register('stranger1');
    const two = await b.register('stranger2');
    expect((await b.as(one.token).post('/api/auth/delete-account', { password: PASSWORD })).status).toBe(204);
    const byOperator = await b.adminDelete(two.user.id, 'stranger2');
    expect([byOperator.status, byOperator.body]).toEqual([200, { deleted: true, wasOwner: false }]);
    expect(await view(o)).toMatchObject({ inUse: NEW, source: 'owner', pending: { address: NEW2 } });
    expect(fs.existsSync(b.file)).toBe(true);
    expect(b.logs.filter((line) => line.includes('released'))).toEqual([]);
    expect((await confirm(o, CODE2)).body.contact).toMatchObject({ inUse: NEW2 });
  });

  it("the owner's deletion - by itself or by the operator - removes the file, puts the published address in use and drops the waiting change", async () => {
    for (const by of ['itself', 'the operator'] as const) {
      const b = await boot({ codes: [CODE, CODE2] });
      const { o, auth } = await b.owner();
      await changeAndConfirm(o, NEW, CODE);
      await change(o, NEW2);
      const res = by === 'itself' ? await o.post('/api/auth/delete-account', { password: PASSWORD }) : await b.adminDelete(auth.user.id, OWNER_USERNAME);
      expect([by, res.status]).toEqual([by, by === 'itself' ? 204 : 200]);
      expect([by, fs.existsSync(b.file)]).toEqual([by, false]);
      expect(b.srv.siteContact.recipient()).toBe(PUBLISHED);
      expect(b.srv.siteContact.view('')).toMatchObject({ inUse: PUBLISHED, source: 'published', pending: null });
      expect(b.logs).toContain('contact address: released (the owner account was deleted)');
    }
  });
});

// The composition ------------------------------------------------------------------------------------

describe('the composition', () => {
  it('HostedStartOptions.siteContact and RunningHosted.siteContact; without options the published address is contactRecipient()', async () => {
    // (Compared, never written down: that is the release's real address.) No `release` option: the composition's own.
    const plain = await boot({ start: { release: undefined, siteContact: { now: () => START } } });
    expect(plain.srv.siteContact.view('').published).toBe(contactRecipient());
    expect(plain.srv.siteContact.recipient()).toBe(contactRecipient());
    const b = await boot();
    expect(b.srv.siteContact.view('')).toMatchObject({ published: PUBLISHED, inUse: PUBLISHED });
    // The routes work on the same controller.
    const { o } = await b.owner();
    await change(o, NEW);
    expect(b.srv.siteContact.view('').pending).toMatchObject({ address: NEW });
  });
});
