/**
 * The other side of the newer-schema guard (schema-newer-version.test.ts): `applySchema` now
 * distinguishes "newer" (refused) from "current" (nothing to do) and "older" (migrate). A database
 * of an OLDER schema version - a diary or a backup written before a migration existed - must still
 * open and be migrated, a current one must open without a single write, and a diary on disk must
 * survive a restart untouched. Fictional data only.
 */
import fs from 'node:fs';
import { afterAll, afterEach, describe, expect, it } from 'vitest';
import { restoreBackup } from '../src/backup/backup';
import { createCalendarEvent, listCalendarEvents, validateCalendarEventInput } from '../src/db/calendar-events-repo';
import { DiaryDb, getSqlJs } from '../src/db/database';
import { applySchema, currentVersion, SCHEMA_VERSION } from '../src/db/schema';
import { encryptContainer } from '../src/security/container';
import { createAuthService, type DiaryAuthService } from '../src/security/auth-service';
import { deriveSecret, newSalt, splitSecret } from '../src/security/kdf';
import { vaultPathOf } from '../src/security/vault';
import { cleanupTempDirs, makeTestApp, sampleEntry, tempDataDir, testConfig } from './helpers';

afterAll(cleanupTempDirs);

const FAST = { N: 1024, r: 8, p: 1 };
const PASSWORD = 'Passw0rd!';
const services: DiaryAuthService[] = [];

afterEach(async () => {
  for (const s of services.splice(0)) await s.shutdown();
});

/** SQLite image of schema version 0: what a database looks like before migration 1 ran. */
async function olderImage(withEmptyVersionTable: boolean): Promise<Uint8Array> {
  const SQL = await getSqlJs();
  const raw = new SQL.Database();
  // Something must be in the file, or the image is empty; a table no migration knows is kept as it is.
  raw.run('CREATE TABLE legacy_note (id INTEGER PRIMARY KEY, text TEXT NOT NULL)');
  raw.run("INSERT INTO legacy_note(text) VALUES ('kept')");
  if (withEmptyVersionTable) raw.run('CREATE TABLE schema_version (version INTEGER NOT NULL)');
  const image = raw.export();
  raw.close();
  return image;
}

async function boot(dataDir = tempDataDir()) {
  const config = testConfig(dataDir);
  const auth = await createAuthService(config, { kdf: FAST });
  services.push(auth);
  const app = await makeTestApp({ auth, config });
  const as = (token: string) => ({
    get: (url: string) => app.anon().get(url).set('Authorization', `Bearer ${token}`),
    post: (url: string, body?: object) => app.anon().post(url).set('Authorization', `Bearer ${token}`).send(body ?? {}),
  });
  const register = async (username: string, rememberMe = false) => {
    const res = await app.anon().post('/api/auth/register').send({
      firstName: 'Dana',
      lastName: 'Cohen',
      username,
      email: `${username}@example.com`,
      password: PASSWORD,
      confirmPassword: PASSWORD,
      rememberMe,
    });
    expect(res.status).toBe(201);
    return res.body.token as string;
  };
  return { config, auth, app, as, register, dataDir };
}

describe('a database of an older schema version', () => {
  it.each([
    ['without a schema_version table', false],
    ['with an empty schema_version table', true],
  ])('is migrated when it is opened (%s)', async (_label, withTable) => {
    const image = await olderImage(withTable);
    const db = await DiaryDb.fromImage(image);
    expect(currentVersion(db)).toBe(SCHEMA_VERSION);
    expect(db.all('SELECT version FROM schema_version ORDER BY version').map((r) => Number(r.version))).toEqual(
      Array.from({ length: SCHEMA_VERSION }, (_v, i) => i + 1),
    );
    // The tables of the current schema exist and work; what was in the file is still there.
    expect(Number(db.scalar<number>('SELECT COUNT(*) FROM entries'))).toBe(0);
    expect(Number(db.scalar<number>('SELECT COUNT(*) FROM habits'))).toBe(0);
    expect(db.all('SELECT text FROM legacy_note')).toEqual([{ text: 'kept' }]);
    // A second run changes nothing.
    const seq = db.writeSequence;
    expect(() => applySchema(db)).not.toThrow();
    expect(db.writeSequence).toBe(seq);
    db.close();
  });

  it('a backup of an older schema version is restored and migrated', async () => {
    const { auth, as, register } = await boot();
    const token = await register('dana');
    expect((await as(token).post('/api/entries', sampleEntry({ title: 'replaced by the restore' }))).status).toBe(201);
    const ctx = (await auth.authenticate(token))!;

    // The backup file: the older image in a container with its own password.
    const salt = newSalt();
    const secret = await deriveSecret('Backup1pass', salt, FAST);
    const { key } = splitSecret(secret);
    const backup = encryptContainer(await olderImage(false), key, salt, FAST);

    await expect(restoreBackup(ctx.vault, backup, 'Backup1pass')).resolves.toMatchObject({ entries: 0, habits: 0 });
    expect(currentVersion(ctx.vault.db)).toBe(SCHEMA_VERSION);
    // The restored diary is usable right away, through the API.
    expect((await as(token).get('/api/entries')).body.total).toBe(0);
    expect((await as(token).post('/api/entries', sampleEntry({ title: 'first after the restore' }))).status).toBe(201);
    expect((await as(token).get('/api/entries')).body.items.map((e: { title: string }) => e.title)).toEqual(['first after the restore']);
  });
});

/**
 * SQLite image of schema version 1 as the 1.1.0 server wrote it: the tables of migration 1 and no
 * `calendar_events`. Made by the current code, then the ensured table and its index are dropped.
 */
async function versionOneImageWithoutCalendarEvents(fill?: (db: DiaryDb) => void): Promise<Uint8Array> {
  const db = await DiaryDb.create();
  fill?.(db);
  db.exec('DROP INDEX IF EXISTS idx_calendar_events_date; DROP TABLE IF EXISTS calendar_events;');
  const image = db.export();
  db.close();
  return image;
}

const tableNames = (db: DiaryDb): string[] =>
  db.all<{ name: string }>("SELECT name FROM sqlite_master WHERE type IN ('table', 'index') AND name NOT LIKE 'sqlite_%' ORDER BY name").map((r) => r.name);

describe('the calendar_events table is ensured on every opening (no version step)', () => {
  it('a version-1 diary without the table opens with it, is still version 1 and is not marked dirty', async () => {
    const image = await versionOneImageWithoutCalendarEvents((db) => {
      db.run("INSERT INTO entries (date, time, title, created_at, updated_at) VALUES ('2026-09-07', '21:30', 'kept', 'x', 'x')");
    });
    const raw = new (await getSqlJs()).Database(image);
    expect(raw.exec("SELECT name FROM sqlite_master WHERE name = 'calendar_events'")).toEqual([]);
    raw.close();

    const db = await DiaryDb.fromImage(image);
    expect(SCHEMA_VERSION).toBe(1);
    expect(currentVersion(db)).toBe(1);
    expect(db.all('SELECT version FROM schema_version').map((r) => Number(r.version))).toEqual([1]);
    expect(tableNames(db)).toEqual(expect.arrayContaining(['calendar_events', 'idx_calendar_events_client_id', 'idx_calendar_events_date']));
    expect(db.isDirty()).toBe(false);
    expect(db.writeSequence).toBe(0);
    expect(Number(db.scalar<number>('SELECT COUNT(*) FROM calendar_events'))).toBe(0);
    expect(db.all('SELECT title FROM entries')).toEqual([{ title: 'kept' }]);
    // The table works at once.
    db.run(
      "INSERT INTO calendar_events (date, name, start_time, created_at, updated_at) VALUES ('2026-12-03', 'Dentist', '09:30', 'x', 'x')",
    );
    expect(db.all('SELECT description, end_time, reminder FROM calendar_events')).toEqual([{ description: '', end_time: null, reminder: 'none' }]);
    db.close();
  });

  it('an image that already has events keeps them, and opening it again changes nothing', async () => {
    const first = await DiaryDb.create();
    first.run(
      "INSERT INTO calendar_events (date, name, description, start_time, end_time, reminder, created_at, updated_at) VALUES ('2026-12-03', 'Dentist', 'Bring the card', '09:30', '10:00', '1d', 'c', 'u')",
    );
    const image = first.export();
    first.close();
    const db = await DiaryDb.fromImage(image);
    expect(db.isDirty()).toBe(false);
    expect(db.all('SELECT name, description, start_time, end_time, reminder FROM calendar_events')).toEqual([
      { name: 'Dentist', description: 'Bring the card', start_time: '09:30', end_time: '10:00', reminder: '1d' },
    ]);
    const before = tableNames(db);
    applySchema(db);
    expect(tableNames(db)).toEqual(before);
    expect(db.writeSequence).toBe(0);
    db.close();
  });

  it("a diary of the first calendar-events build (table without client_id) gets the column and the unique index at its opening; its rows read clientId null", async () => {
    // The table exactly as the first calendar-events build ensured it, with one event in it.
    const first = await DiaryDb.create();
    first.exec('DROP TABLE calendar_events;');
    first.exec(`
      CREATE TABLE calendar_events (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        date        TEXT    NOT NULL,
        name        TEXT    NOT NULL,
        description TEXT    NOT NULL DEFAULT '',
        start_time  TEXT    NOT NULL,
        end_time    TEXT,
        reminder    TEXT    NOT NULL DEFAULT 'none',
        created_at  TEXT    NOT NULL,
        updated_at  TEXT    NOT NULL
      );
      CREATE INDEX idx_calendar_events_date ON calendar_events(date, start_time);
    `);
    first.run("INSERT INTO calendar_events (date, name, start_time, created_at, updated_at) VALUES ('2026-12-03', 'Dentist', '09:30', 'c', 'u')");
    const image = first.export();
    first.close();
    const raw = new (await getSqlJs()).Database(image);
    expect(raw.exec("SELECT name FROM pragma_table_info('calendar_events') WHERE name = 'client_id'")).toEqual([]);
    raw.close();

    const db = await DiaryDb.fromImage(image);
    expect(currentVersion(db)).toBe(1);
    expect(db.isDirty()).toBe(false);
    expect(db.writeSequence).toBe(0);
    expect(db.all<{ name: string }>("SELECT name FROM pragma_table_info('calendar_events') WHERE name = 'client_id'")).toEqual([{ name: 'client_id' }]);
    expect(tableNames(db)).toEqual(expect.arrayContaining(['calendar_events', 'idx_calendar_events_client_id', 'idx_calendar_events_date']));
    const [old] = listCalendarEvents(db, '2026-12-01', '2026-12-31');
    expect(old).toMatchObject({ name: 'Dentist', clientId: null });
    // Opening again (and applySchema once more) changes nothing.
    const before = tableNames(db);
    expect(() => applySchema(db)).not.toThrow();
    expect(tableNames(db)).toEqual(before);
    expect(db.writeSequence).toBe(0);
    // The column works at once: a synced create stores its clientId, the index refuses a second one.
    const clientId = '0f8fad5b-d9cb-469f-a165-70867728950e';
    const synced = createCalendarEvent(db, validateCalendarEventInput({ date: '2026-12-03', name: 'Synced', startTime: '10:00' }), { clientId });
    expect(synced.clientId).toBe(clientId);
    expect(() => createCalendarEvent(db, validateCalendarEventInput({ date: '2026-12-04', name: 'Twin', startTime: '10:00' }), { clientId })).toThrow(/UNIQUE/);
    expect(listCalendarEvents(db, '2026-12-01', '2026-12-31').map((e) => [e.name, e.clientId])).toEqual([
      ['Dentist', null],
      ['Synced', clientId],
    ]);
    // Saved and opened again: the same rows, the same schema.
    const again = await DiaryDb.fromImage(db.export());
    expect(tableNames(again)).toEqual(before);
    expect(listCalendarEvents(again, '2026-12-01', '2026-12-31').map((e) => e.clientId)).toEqual([null, clientId]);
    again.close();
    db.close();
  });

  it('an image of version 0 gets the table too (after migration 1)', async () => {
    const db = await DiaryDb.fromImage(await olderImage(false));
    expect(tableNames(db)).toEqual(expect.arrayContaining(['calendar_events', 'entries', 'habits', 'legacy_note']));
    db.close();
  });

  it('an old backup without the table is restored with an empty, usable table', async () => {
    const { auth, as, register } = await boot();
    const token = await register('dana');
    const ctx = (await auth.authenticate(token))!;
    const salt = newSalt();
    const secret = await deriveSecret('Backup1pass', salt, FAST);
    const { key } = splitSecret(secret);
    const backup = encryptContainer(await versionOneImageWithoutCalendarEvents(), key, salt, FAST);
    await expect(restoreBackup(ctx.vault, backup, 'Backup1pass')).resolves.toMatchObject({ entries: 0, habits: 0 });
    expect(currentVersion(ctx.vault.db)).toBe(1);
    expect((await as(token).get('/api/calendar/events?from=2026-12-01&to=2026-12-31')).body).toEqual([]);
    const created = await as(token).post('/api/calendar/events', { date: '2026-12-03', name: 'Dentist', startTime: '09:30' });
    expect(created.status).toBe(201);
  });
});

describe('a diary of the current schema version', () => {
  it('opens after a restart without being rewritten, by password and by a remember-me session', async () => {
    const first = await boot();
    const token = await first.register('ron', true);
    expect((await first.as(token).post('/api/entries', sampleEntry({ title: 'before the restart' }))).status).toBe(201);
    const account = (await first.auth.authenticate(token))!.account;
    await first.auth.shutdown();
    services.splice(services.indexOf(first.auth), 1);
    const file = vaultPathOf(first.config, account);
    const bytesBefore = fs.readFileSync(file);

    const second = await boot(first.dataDir);
    // The remember-me session reopens the diary...
    const viaSession = await second.as(token).get('/api/entries');
    expect(viaSession.status).toBe(200);
    expect(viaSession.body.items.map((e: { title: string }) => e.title)).toEqual(['before the restart']);
    // ...and so does the password; opening alone wrote nothing to the diary file.
    const login = await second.app.anon().post('/api/auth/login').send({ username: 'ron', password: PASSWORD });
    expect(login.status).toBe(200);
    expect(fs.readFileSync(file).equals(bytesBefore)).toBe(true);
    expect(currentVersion((await second.auth.authenticate(login.body.token))!.db)).toBe(SCHEMA_VERSION);
  });
});
