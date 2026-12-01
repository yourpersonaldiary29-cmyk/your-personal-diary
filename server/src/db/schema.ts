/**
 * SQLite schema of a user's diary database. Migrations are applied by
 * `applySchema` which is idempotent and versioned (`schema_version` table).
 *
 * A database written by a NEWER version of the app (schema_version > SCHEMA_VERSION - e.g. a
 * backup made on an updated phone, restored on a computer that was not updated yet) is refused
 * with `NewerSchemaError`: this version does not know its tables, and writing to it could damage
 * it. The callers turn that into a localised message ('server.vault.newerVersion' when a diary
 * is opened, 'server.backup.newerVersion' when a backup is restored).
 *
 * Arrays (emotions, events, people, tags) are stored as JSON text columns -
 * simple to read/write and queryable with SQLite's json_each().
 */
import type { DiaryDb } from './database';

export const SCHEMA_VERSION = 1;

/** The database was written by a newer version of the app: `found` > `supported` (SCHEMA_VERSION). */
export class NewerSchemaError extends Error {
  constructor(
    readonly found: number,
    readonly supported: number = SCHEMA_VERSION,
  ) {
    super(`database schema version ${found} is newer than the supported version ${supported}`);
    this.name = 'NewerSchemaError';
  }
}

const MIGRATIONS: Record<number, string> = {
  1: `
    CREATE TABLE IF NOT EXISTS schema_version (
      version INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS entries (
      id               INTEGER PRIMARY KEY AUTOINCREMENT,
      date             TEXT    NOT NULL,                 -- YYYY-MM-DD
      time             TEXT    NOT NULL,                 -- HH:MM
      title            TEXT    NOT NULL DEFAULT '',
      body             TEXT    NOT NULL DEFAULT '',
      mood             INTEGER,                          -- 1..10
      emotions_json    TEXT    NOT NULL DEFAULT '[]',
      energy           INTEGER,                          -- 1..10
      stress           INTEGER,                          -- 1..10
      sleep_quality    INTEGER,                          -- 1..10
      sleep_hours      REAL,                             -- 0..24
      exercise_minutes INTEGER,                          -- NULL = not reported
      exercise_type    TEXT    NOT NULL DEFAULT '',
      events_json      TEXT    NOT NULL DEFAULT '[]',
      people_json      TEXT    NOT NULL DEFAULT '[]',
      location         TEXT    NOT NULL DEFAULT '',
      notes            TEXT    NOT NULL DEFAULT '',
      tags_json        TEXT    NOT NULL DEFAULT '[]',
      created_at       TEXT    NOT NULL,
      updated_at       TEXT    NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_entries_date ON entries(date, time);

    CREATE TABLE IF NOT EXISTS habits (
      id               INTEGER PRIMARY KEY AUTOINCREMENT,
      name             TEXT    NOT NULL,
      description      TEXT    NOT NULL DEFAULT '',
      target           REAL    NOT NULL DEFAULT 1,
      unit             TEXT    NOT NULL DEFAULT '',
      frequency        TEXT    NOT NULL DEFAULT 'daily', -- 'daily' | 'weekly'
      reminder_time    TEXT,                             -- HH:MM
      reminder_enabled INTEGER NOT NULL DEFAULT 0,
      is_archived      INTEGER NOT NULL DEFAULT 0,
      sort_order       INTEGER NOT NULL DEFAULT 0,
      created_at       TEXT    NOT NULL
    );

    CREATE TABLE IF NOT EXISTS habit_logs (
      id        INTEGER PRIMARY KEY AUTOINCREMENT,
      habit_id  INTEGER NOT NULL REFERENCES habits(id) ON DELETE CASCADE,
      date      TEXT    NOT NULL,
      value     REAL    NOT NULL DEFAULT 0,
      completed INTEGER NOT NULL DEFAULT 0,
      note      TEXT    NOT NULL DEFAULT '',
      UNIQUE(habit_id, date)
    );
    CREATE INDEX IF NOT EXISTS idx_habit_logs_date ON habit_logs(date);

    CREATE TABLE IF NOT EXISTS settings (
      key   TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    -- Free-text metadata kept inside the encrypted DB (e.g. owner name for exports).
    CREATE TABLE IF NOT EXISTS meta (
      key   TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `,
};

/**
 * Tables that are ensured on EVERY opening, after the migrations, without a version step.
 *
 * calendar_events is ensured without a version step so the 1.1.0 image can still open every diary
 * (docs/API.md rollback rule); a future migration 2 must keep these IF NOT EXISTS statements and must
 * not assume version 1 means no calendar_events.
 *
 * Plain DDL through `exec`, which does not mark the diary dirty (database.ts): opening an untouched
 * diary writes nothing, and a diary that never gets a write keeps its file as it was (the table is
 * ensured again at its next opening). Never inside a transaction, never together with VACUUM.
 *
 * `client_id` (the clientId of the offline-sync `calEvent.create` that made the event, NULL for an
 * event made by the plain REST call) is part of the table from the start; a table made before it
 * existed gets it from the ensured step `ENSURE_CALENDAR_EVENT_CLIENT_ID` below.
 */
export const ENSURE_SQL = `
  CREATE TABLE IF NOT EXISTS calendar_events (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    date        TEXT    NOT NULL,                 -- YYYY-MM-DD
    name        TEXT    NOT NULL,
    description TEXT    NOT NULL DEFAULT '',
    start_time  TEXT    NOT NULL,                 -- HH:MM
    end_time    TEXT,                             -- HH:MM after start_time, NULL = no end time
    reminder    TEXT    NOT NULL DEFAULT 'none',  -- '1w' | '3d' | '1d' | '1h' | 'none'
    created_at  TEXT    NOT NULL,
    updated_at  TEXT    NOT NULL,                 -- ISO UTC, also the offline sync version
    client_id   TEXT                              -- clientId of the synced create; NULL = made by REST
  );
  CREATE INDEX IF NOT EXISTS idx_calendar_events_date ON calendar_events(date, start_time);
`;

/**
 * Ensured step 2 of calendar_events (after `ENSURE_SQL`, on every opening, no version step - the
 * rollback rule above): the column `client_id` for a table that was made before it existed (the
 * first calendar-events build), then the unique index over the rows that have one, so two events
 * can never carry the same clientId. SQLite has no `ADD COLUMN IF NOT EXISTS`, so the column is
 * looked up first; the index is `IF NOT EXISTS`. Plain DDL through `exec` like `ENSURE_SQL` (it
 * does not mark the diary dirty). No backfill: the clientId of an older row is not known here.
 */
export const ENSURE_CALENDAR_EVENT_CLIENT_ID = {
  hasColumn: "SELECT COUNT(*) AS n FROM pragma_table_info('calendar_events') WHERE name = 'client_id'",
  addColumn: 'ALTER TABLE calendar_events ADD COLUMN client_id TEXT;',
  index: 'CREATE UNIQUE INDEX IF NOT EXISTS idx_calendar_events_client_id ON calendar_events(client_id) WHERE client_id IS NOT NULL;',
} as const;

function ensureCalendarEventClientId(db: DiaryDb): void {
  const found = db.get<{ n: number }>(ENSURE_CALENDAR_EVENT_CLIENT_ID.hasColumn);
  if (!found || Number(found.n) === 0) db.exec(ENSURE_CALENDAR_EVENT_CLIENT_ID.addColumn);
  db.exec(ENSURE_CALENDAR_EVENT_CLIENT_ID.index);
}

export function currentVersion(db: DiaryDb): number {
  const hasTable = db.get<{ n: number }>(
    "SELECT COUNT(*) AS n FROM sqlite_master WHERE type='table' AND name='schema_version'",
  );
  if (!hasTable || Number(hasTable.n) === 0) return 0;
  const row = db.get<{ version: number }>('SELECT MAX(version) AS version FROM schema_version');
  return row && row.version != null ? Number(row.version) : 0;
}

/**
 * Applies all pending migrations, then the ensured tables (`ENSURE_SQL`, then
 * `ENSURE_CALENDAR_EVENT_CLIENT_ID`). Safe to call on every open. Throws `NewerSchemaError` -
 * before anything is written - for a database of a newer schema version.
 */
export function applySchema(db: DiaryDb): void {
  const from = currentVersion(db);
  if (from > SCHEMA_VERSION) throw new NewerSchemaError(from);
  if (from < SCHEMA_VERSION) {
    db.transaction(() => {
      for (let v = from + 1; v <= SCHEMA_VERSION; v++) {
        const sql = MIGRATIONS[v];
        if (!sql) throw new Error(`missing migration ${v}`);
        db.exec(sql);
        db.run('INSERT INTO schema_version(version) VALUES (?)', [v]);
      }
    });
  }
  db.exec(ENSURE_SQL);
  ensureCalendarEventClientId(db);
}
