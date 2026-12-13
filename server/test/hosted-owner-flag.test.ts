/**
 * The owner flag of the "Owner settings" page (docs/server-tasks/OWNER-PAGE.md; server/src/routes/auth.ts `withOwner`
 * with the owner rule of server/src/hosted/owner.ts): the hosted server marks its configured owner - DIARY_OWNER_ID,
 * while it names an existing account - on his own profile, `UserProfile.owner: true`, in the answers of register,
 * login, GET /me and PUT /profile, so that the apps offer the page without another request.
 *
 *   - the owner gets `owner: true` in all four answers, and nothing else of the answer changes;
 *   - every other account, a guest of the tour (even one whose id the variable names), and every account of a local
 *     server or of the phone's core get NO `owner` field - not `false`: older answers simply lack it;
 *   - the flag follows DIARY_OWNER_ID on every answer without a restart: unset, a stale id and a deleted owner
 *     account mark nobody; the variable from the environment (production) works like the test hook;
 *   - the flag is never stored or written: not in the auth context, the account records, accounts.json or any other
 *     file of the data directory, not in the export, not in a log line.
 * Fictional users and TEST-NET addresses only.
 */
import fs from 'node:fs';
import path from 'node:path';
import supertest from 'supertest';
import { afterAll, afterEach, describe, expect, it, vi } from 'vitest';
import type { AuthResponse, UserProfile } from '@shared/types';
import { loadConfig, loadHostedEnv } from '../src/config';
import { startHosted, type HostedStartOptions, type RunningHosted } from '../src/hosted';
import { createAuthService } from '../src/security/auth-service';
import type { AuthService } from '../src/security/session-types';
import { cleanupTempDirs, makeTestApp, tempDataDir, testConfig, type TestApp } from './helpers';

const PASSWORD = 'Passw0rd!';
const KDF = { N: 1024, r: 8, p: 1 };
const HOST = 'diary.example';
const running: RunningHosted[] = [];
const services: AuthService[] = [];

afterEach(async () => {
  vi.restoreAllMocks();
  for (const r of running.splice(0)) await r.stop();
  for (const s of services.splice(0)) await s.shutdown();
});
afterAll(cleanupTempDirs);

interface BootOptions {
  dataDir?: string;
  env?: Record<string, string>;
  start?: HostedStartOptions;
}

/** The hosted composition on a temporary data directory, reached over the TLS edge (X-Forwarded-Proto: https). */
async function boot(o: BootOptions = {}) {
  const dataDir = o.dataDir ?? tempDataDir();
  const env = loadHostedEnv({
    DIARY_MODE: 'hosted',
    DIARY_PUBLIC_URL: `https://${HOST}`,
    DIARY_BIND: '127.0.0.1',
    // Every case below makes more /api/auth requests than the 10 a minute per address of production.
    DIARY_LOGIN_PER_MINUTE: '1000',
    DIARY_AUTH_GLOBAL_PER_MINUTE: '5000',
    ...o.env,
  });
  const config = loadConfig(['--data-dir', dataDir], { DIARY_MODE: 'hosted' });
  const srv = await startHosted(config, env, { port: 0, quiet: true, auth: { kdf: KDF }, ...o.start });
  running.push(srv);
  const agent = supertest(srv.localUrl);
  const common = (r: supertest.Test) => r.set('Host', HOST).set('X-Forwarded-Proto', 'https').set('Accept-Language', 'en');
  /** A caller without a session, from its own address (the registration limiter counts per address). */
  const anon = (ip = '203.0.113.9') => ({
    post: (url: string, body: object = {}) => common(agent.post(url)).set('X-Forwarded-For', ip).send(body),
  });
  const as = (token: string) => ({
    get: (url: string) => common(agent.get(url)).set('Authorization', `Bearer ${token}`),
    post: (url: string, body: object = {}) => common(agent.post(url)).set('Authorization', `Bearer ${token}`).send(body),
    put: (url: string, body: object = {}) => common(agent.put(url)).set('Authorization', `Bearer ${token}`).send(body),
  });
  /** The `user` of GET /api/auth/me for this session. */
  const meOf = async (token: string): Promise<UserProfile> => {
    const res = await as(token).get('/api/auth/me');
    expect(res.status).toBe(200);
    return (res.body as { user: UserProfile }).user;
  };
  return { srv, anon, as, meOf, dataDir };
}

async function stop(srv: RunningHosted): Promise<void> {
  running.splice(running.indexOf(srv), 1);
  await srv.stop();
}

function registerBody(username: string, extra: object = {}) {
  // A hosted server creates no account without the privacy checkbox (docs/android-tasks/PRIVACY-CHECKBOX.md).
  return { firstName: 'Test', lastName: 'User', username, email: `${username}@example.com`, password: PASSWORD, confirmPassword: PASSWORD, privacyAccepted: true, termsAccepted: true, ...extra };
}

/** The profile of a registration answer as it was before the flag existed (what every other account still gets). */
function plainProfile(user: UserProfile, username: string): UserProfile {
  return { id: user.id, username, firstName: 'Test', lastName: 'User', email: `${username}@example.com`, createdAt: user.createdAt };
}

const hasOwnerField = (value: object): boolean => Object.prototype.hasOwnProperty.call(value, 'owner');

/** The files under `dir` (relative paths) whose bytes contain `needle`. */
function filesContaining(dir: string, needle: string): string[] {
  const found: string[] = [];
  const walk = (current: string): void => {
    for (const name of fs.readdirSync(current)) {
      const full = path.join(current, name);
      if (fs.statSync(full).isDirectory()) walk(full);
      else if (fs.readFileSync(full).includes(needle)) found.push(path.relative(dir, full).split(path.sep).join('/'));
    }
  };
  walk(dir);
  return found;
}

describe('the hosted server marks its owner on his own profile (UserProfile.owner)', () => {
  it('the DIARY_OWNER_ID account gets owner: true in the answers of register, login, GET /me and PUT /profile; nothing else changes', async () => {
    // An account id is random, so the variable cannot name an account before it exists. Here it names the account
    // "ownertest" from the moment that account is registered: the register answer is built after the account exists,
    // so it is marked like every later answer.
    let server: RunningHosted | null = null;
    const ownerId = () => server?.auth.listAccounts().find((a) => a.username === 'ownertest')?.id ?? '';
    const { srv, anon, as, meOf } = await boot({ start: { ownerId } });
    server = srv;

    const reg = await anon('203.0.113.9').post('/api/auth/register', registerBody('ownertest'));
    expect(reg.status).toBe(201);
    const owner = reg.body as AuthResponse;
    const plain = plainProfile(owner.user, 'ownertest');
    expect(owner.user).toEqual({ ...plain, owner: true });
    // The flag is part of the profile only: the answer keeps its keys, and a real account is no guest.
    expect(Object.keys(owner).sort()).toEqual(['expiresAt', 'rememberMe', 'token', 'user']);

    const me = await as(owner.token).get('/api/auth/me');
    expect(me.status).toBe(200);
    expect(me.body.user).toEqual({ ...plain, owner: true });
    expect(hasOwnerField(me.body.session)).toBe(false);

    const login = await anon('203.0.113.9').post('/api/auth/login', { username: 'ownertest', password: PASSWORD });
    expect(login.status).toBe(200);
    expect((login.body as AuthResponse).user).toEqual({ ...plain, owner: true });
    expect(Object.keys(login.body).sort()).toEqual(['expiresAt', 'rememberMe', 'token', 'user']);

    const profile = await as(owner.token).put('/api/auth/profile', { firstName: 'Avi' });
    expect(profile.status).toBe(200);
    expect(profile.body).toEqual({ ...plain, firstName: 'Avi', owner: true });
    expect(await meOf((login.body as AuthResponse).token)).toEqual({ ...plain, firstName: 'Avi', owner: true });
  });

  it('another account gets no owner field in any of the four answers - not false - while the owner keeps his', async () => {
    let ownerId = '';
    const { anon, as, meOf } = await boot({ start: { ownerId: () => ownerId } });
    const owner = (await anon('203.0.113.9').post('/api/auth/register', registerBody('ownertest'))).body as AuthResponse;
    ownerId = owner.user.id;

    const reg = await anon('203.0.113.10').post('/api/auth/register', registerBody('othertest'));
    expect(reg.status).toBe(201);
    const other = reg.body as AuthResponse;
    const plain = plainProfile(other.user, 'othertest');
    expect(other.user).toEqual(plain);
    expect(hasOwnerField(other.user)).toBe(false);
    expect(await meOf(other.token)).toEqual(plain);
    const login = await anon('203.0.113.10').post('/api/auth/login', { username: 'othertest', password: PASSWORD });
    expect(login.status).toBe(200);
    expect(hasOwnerField((login.body as AuthResponse).user)).toBe(false);
    const profile = await as(other.token).put('/api/auth/profile', { lastName: 'Other' });
    expect(profile.status).toBe(200);
    expect(profile.body).toEqual({ ...plain, lastName: 'Other' });

    // The same server still marks its owner.
    expect((await meOf(owner.token)).owner).toBe(true);
  });

  it('a guest of the tour never gets it - not even when the variable names the guest\'s own id', async () => {
    let ownerId = '';
    const { anon, meOf } = await boot({ start: { ownerId: () => ownerId } });
    const tour = await anon('198.51.100.7').post('/api/auth/guest', { language: 'en' });
    expect(tour.status).toBe(201);
    const guest = tour.body as AuthResponse;
    expect(guest.guest).toBe(true);
    expect(guest.user.guest).toBe(true);
    expect(hasOwnerField(guest.user)).toBe(false);
    // A guest is never listed among the accounts and its session is a guest's: naming its id marks nothing.
    ownerId = guest.user.id;
    const me = await meOf(guest.token);
    expect(me.guest).toBe(true);
    expect(hasOwnerField(me)).toBe(false);
    // A second tour while the variable names the first guest: no flag either.
    const second = await anon('192.0.2.44').post('/api/auth/guest', { language: 'en' });
    expect(second.status).toBe(201);
    expect(hasOwnerField((second.body as AuthResponse).user)).toBe(false);
  });
});

describe('the flag follows DIARY_OWNER_ID (hosted/owner.ts: only while it names an existing account)', () => {
  it('unset and a stale id mark nobody; set, the next answer has it without a restart; after the owner deletes his account nobody gets it', async () => {
    let ownerId = '';
    const { anon, as, meOf } = await boot({ start: { ownerId: () => ownerId } });
    const first = (await anon('203.0.113.9').post('/api/auth/register', registerBody('ownertest'))).body as AuthResponse;
    const second = (await anon('203.0.113.10').post('/api/auth/register', registerBody('othertest'))).body as AuthResponse;
    // (a) unset (the start-up stage, before the owner set the variable): nobody - not even the first account.
    expect(hasOwnerField(first.user)).toBe(false);
    expect(hasOwnerField(await meOf(first.token))).toBe(false);
    // (b) an id that names no account is as good as none.
    ownerId = 'u_00000000deadbeef';
    expect(hasOwnerField(await meOf(first.token))).toBe(false);
    expect(hasOwnerField(await meOf(second.token))).toBe(false);
    // (c) the id of an existing account: read on every answer, never cached.
    ownerId = first.user.id;
    expect((await meOf(first.token)).owner).toBe(true);
    expect(hasOwnerField(await meOf(second.token))).toBe(false);
    // (d) and unset again: gone from the next answer.
    ownerId = '';
    expect(hasOwnerField(await meOf(first.token))).toBe(false);
    // (e) the owner deletes his account while the variable still names it: nobody is promoted.
    ownerId = first.user.id;
    expect((await as(first.token).post('/api/auth/delete-account', { password: PASSWORD })).status).toBe(204);
    expect(hasOwnerField(await meOf(second.token))).toBe(false);
    const login = await anon('203.0.113.10').post('/api/auth/login', { username: 'othertest', password: PASSWORD });
    expect(login.status).toBe(200);
    expect(hasOwnerField((login.body as AuthResponse).user)).toBe(false);
    const profile = await as(second.token).put('/api/auth/profile', { lastName: 'Other' });
    expect(profile.status).toBe(200);
    expect(hasOwnerField(profile.body as UserProfile)).toBe(false);
    // The same username registered again is a new account with a new id: not the owner either.
    const again = await anon('192.0.2.44').post('/api/auth/register', registerBody('ownertest'));
    expect(again.status).toBe(201);
    expect((again.body as AuthResponse).user.id).not.toBe(first.user.id);
    expect(hasOwnerField((again.body as AuthResponse).user)).toBe(false);
  });

  it('DIARY_OWNER_ID from the environment (production) marks the owner after the restart that sets it', async () => {
    const dataDir = tempDataDir();
    const before = await boot({ dataDir });
    const owner = (await before.anon('203.0.113.9').post('/api/auth/register', registerBody('ownertest'))).body as AuthResponse;
    expect((await before.anon('203.0.113.10').post('/api/auth/register', registerBody('othertest'))).status).toBe(201);
    expect(hasOwnerField(owner.user)).toBe(false);
    await stop(before.srv);

    const after = await boot({ dataDir, env: { DIARY_OWNER_ID: owner.user.id } });
    const login = await after.anon('203.0.113.9').post('/api/auth/login', { username: 'ownertest', password: PASSWORD });
    expect(login.status).toBe(200);
    expect((login.body as AuthResponse).user).toEqual({ ...plainProfile(owner.user, 'ownertest'), owner: true });
    expect((await after.meOf((login.body as AuthResponse).token)).owner).toBe(true);
    const other = await after.anon('203.0.113.10').post('/api/auth/login', { username: 'othertest', password: PASSWORD });
    expect(other.status).toBe(200);
    expect(hasOwnerField((other.body as AuthResponse).user)).toBe(false);
  });
});

describe('a local server and the phone\'s core mark nobody', () => {
  /** The local composition with the real account service (makeTestApp: no hosted options), as security-auth.test.ts builds it. */
  async function local(guestAllowed?: boolean): Promise<TestApp> {
    const config = testConfig();
    const auth = await createAuthService(config, { kdf: KDF });
    services.push(auth);
    return makeTestApp({ auth, config, ...(guestAllowed === undefined ? {} : { guestAllowed }) });
  }
  const localRegister = (username: string) => ({ firstName: 'Dana', lastName: 'Cohen', username, email: `${username}@example.com`, password: PASSWORD, confirmPassword: PASSWORD });

  it('a local server: every account - the first one, which owns the computer\'s settings, included - gets no owner field', async () => {
    const app = await local();
    for (const username of ['dana', 'ron']) {
      const reg = await app.anon().post('/api/auth/register').set('Accept-Language', 'en').send(localRegister(username));
      expect(reg.status).toBe(201);
      const { token, user } = reg.body as AuthResponse;
      expect({ username, flagged: hasOwnerField(user) }).toEqual({ username, flagged: false });
      const authed = (r: supertest.Test) => r.set('Authorization', `Bearer ${token}`).set('Accept-Language', 'en');
      const me = await authed(app.anon().get('/api/auth/me'));
      expect(me.status).toBe(200);
      expect({ username, flagged: hasOwnerField(me.body.user) }).toEqual({ username, flagged: false });
      const login = await app.anon().post('/api/auth/login').set('Accept-Language', 'en').send({ username, password: PASSWORD });
      expect(login.status).toBe(200);
      expect({ username, flagged: hasOwnerField((login.body as AuthResponse).user) }).toEqual({ username, flagged: false });
      const profile = await authed(app.anon().put('/api/auth/profile')).send({ lastName: 'Levi' });
      expect(profile.status).toBe(200);
      expect({ username, flagged: hasOwnerField(profile.body) }).toEqual({ username, flagged: false });
    }
  });

  it('the phone\'s core (guestAllowed, no hosted options): the guest of the tour and a registered account get no owner field', async () => {
    const app = await local(true);
    const tour = await app.anon().post('/api/auth/guest').set('Accept-Language', 'en').send({});
    expect(tour.status).toBe(201);
    const guest = tour.body as AuthResponse;
    expect(guest.guest).toBe(true);
    expect(hasOwnerField(guest.user)).toBe(false);
    const guestMe = await app.anon().get('/api/auth/me').set('Authorization', `Bearer ${guest.token}`).set('Accept-Language', 'en');
    expect(guestMe.status).toBe(200);
    expect(hasOwnerField(guestMe.body.user)).toBe(false);
    // A real registration on the phone ends the tour and is the phone's first account: no flag either.
    const reg = await app.anon().post('/api/auth/register').set('Accept-Language', 'en').send(localRegister('dana'));
    expect(reg.status).toBe(201);
    expect(hasOwnerField((reg.body as AuthResponse).user)).toBe(false);
    const me = await app.anon().get('/api/auth/me').set('Authorization', `Bearer ${(reg.body as AuthResponse).token}`).set('Accept-Language', 'en');
    expect(me.status).toBe(200);
    expect(hasOwnerField(me.body.user)).toBe(false);
  });
});

describe('the flag is never stored or written', () => {
  it('not in the auth context, the account records, accounts.json or any file of the data directory, not in the export, not in a log line', async () => {
    const lines: string[] = [];
    for (const method of ['log', 'info', 'warn', 'error'] as const) {
      vi.spyOn(console, method).mockImplementation((...args: unknown[]) => void lines.push(args.map(String).join(' ')));
    }
    let ownerId = '';
    const { srv, anon, as, meOf, dataDir } = await boot({ start: { ownerId: () => ownerId, log: (line) => lines.push(line) } });
    // Remembered sessions, so that sessions.json is written too.
    const reg = (await anon('203.0.113.9').post('/api/auth/register', registerBody('ownertest', { rememberMe: true }))).body as AuthResponse;
    ownerId = reg.user.id;
    const owner = as(reg.token);
    expect((await meOf(reg.token)).owner).toBe(true);
    const login = await anon('203.0.113.9').post('/api/auth/login', { username: 'ownertest', password: PASSWORD, rememberMe: true });
    expect((login.body as AuthResponse).user.owner).toBe(true);
    const profile = await owner.put('/api/auth/profile', { firstName: 'Avi' });
    expect((profile.body as UserProfile).owner).toBe(true);

    // The export reads ctx.user (routes/export.ts), which never carries the flag: its user block is as before.
    const exported = await owner.post('/api/export', { format: 'json' });
    expect(exported.status).toBe(200);
    expect(exported.body.user).toEqual({ username: 'ownertest', firstName: 'Avi', lastName: 'User' });
    expect(JSON.stringify(exported.body)).not.toContain('"owner"');
    // The auth context the routes read, and the account records in memory and on disk.
    const ctx = await srv.auth.authenticate(reg.token);
    expect(ctx).not.toBeNull();
    expect(hasOwnerField(ctx!.user)).toBe(false);
    expect(hasOwnerField(ctx!.account)).toBe(false);
    expect(srv.auth.listAccounts().filter((a) => hasOwnerField(a))).toEqual([]);
    const accounts = JSON.parse(fs.readFileSync(path.join(dataDir, 'accounts.json'), 'utf8')) as { accounts: object[] };
    expect(accounts.accounts.length).toBe(1);
    expect(accounts.accounts.filter((a) => hasOwnerField(a))).toEqual([]);
    expect(fs.existsSync(path.join(dataDir, 'sessions.json'))).toBe(true);
    expect(filesContaining(dataDir, '"owner"')).toEqual([]);
    // No log line names the flag or the owner's account.
    expect(lines.filter((line) => /\bowner\b["']?\s*[:=]\s*true/i.test(line) || line.includes(reg.user.id))).toEqual([]);
  });
});
