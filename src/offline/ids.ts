/**
 * Local ids and the id map (section 4.3 (c), 4.6 "Local ids after upload").
 *
 * A record created offline is shown with a negative id (-1, -2, ...) from a counter persisted in
 * `meta.nextLocalId`. The id map (`idmap` store, encrypted) remembers `localId -> { clientId,
 * serverId? }`; the server id is added in the same transaction that acknowledges the create, so
 * `entries.get(-3)` and `/entry/-3` keep working after the upload.
 *
 * A record key (chains, coalescing, overlay) is `c:<clientId>` for a record created on this device
 * and `i:<server id>` otherwise. A server id is unique only within its kind (`IdKind`): entry 7 and
 * calendar event 7 have the same key `i:7` and two different rows of `byServer` (`entry:7`,
 * `calEvent:7`); their operations never merge, since their chains differ (`entry:i:7`, `calEvent:i:7`). They
 * do share the record key `i:7`, so coalescing (which looks at the record's last operation) appends rather
 * than merges an event edit made after an edit of entry 7 (OFFLINE-DESIGN 4.4).
 *
 * The server id of a create is learned in two ways, by ONE rule (`taught`): from the acknowledgement of
 * the create (the replayer, in the transaction that removes the operation), and - for a calendar event,
 * whose every server answer names the clientId of the create that made it - from any answer that lists
 * the event while its create still waits after a lost answer (`learn`, in its own transaction;
 * `OfflineEngine.learnCalEventIds`).
 */
import type { SyncOpKind, SyncRef } from '@shared/sync';
import { decryptValue, encryptValue, type DerivedKeys } from './crypto';
import type { OfflineStore, StoreTx } from './store/types';
import type { IdKind, IdMapEntry } from './types';

export const NEXT_LOCAL_ID = 'nextLocalId';
/**
 * `meta` row: device ms of the last restore on the server this device handled (`dropServerMappings`). An
 * answer obtained at or before it never teaches a server id (`learn`): integer ids may name other records
 * after a restore (E11), so a mapping dropped there never comes back from an older answer - one another
 * tab still holds in memory, or one a failed cache clear left behind. One exception remains: a SECOND tab
 * without "Remember me" whose GET was under way while the first tab handled the restore caches that answer
 * with a later time (that tab's memory does not know the floor yet), and a later read of that cached copy
 * may teach from it. An answer that then contradicts the mapping (the server id under another clientId)
 * makes the engine forget again (`OfflineEngine.learnCalEventIds`), so no change lands on another record.
 */
export const LEARN_FLOOR = 'idLearnFloor';

/**
 * The id-map kind an operation's record is looked up under - one case per operation kind, so a new kind
 * does not compile without its own (it used to be "habit* -> habit, everything else -> entry", which
 * would have looked a calendar event up as an entry). Logs and settings keep 'entry', the answer they
 * always had: their record keys (`l:...`, `settings`) are never in the id map, so the kind does not
 * change their id.
 */
export function idKindOf(kind: SyncOpKind): IdKind {
  switch (kind) {
    case 'entry.create':
    case 'entry.update':
    case 'entry.delete':
      return 'entry';
    case 'habit.create':
    case 'habit.update':
    case 'habit.archive':
      return 'habit';
    case 'log.set':
    case 'log.delete':
    case 'settings.patch':
      return 'entry';
    case 'calEvent.create':
    case 'calEvent.update':
    case 'calEvent.delete':
      return 'calEvent';
  }
}

export class IdMap {
  private byLocal = new Map<number, IdMapEntry>();
  private byClient = new Map<string, IdMapEntry>();
  private byServer = new Map<string, IdMapEntry>();
  /** `LEARN_FLOOR` as this tab last saw it (device ms; -Infinity: no restore). */
  private restoredAt = Number.NEGATIVE_INFINITY;

  constructor(
    private readonly store: OfflineStore,
    private readonly keys: DerivedKeys,
  ) {}

  async load(): Promise<void> {
    const { rows, floor } = await this.store.tx(['idmap', 'meta'], 'readonly', async (t) => ({ rows: await t.getAll('idmap'), floor: await t.get('meta', LEARN_FLOOR) }));
    if (typeof floor?.value === 'number' && floor.value > this.restoredAt) this.restoredAt = floor.value;
    const entries: IdMapEntry[] = [];
    for (const row of rows) {
      try {
        entries.push(await decryptValue<IdMapEntry>(this.keys, 'idmap', row.localId, row.ct));
      } catch {
        /* unreadable row: ignored (never written by this key) */
      }
    }
    this.replaceAll(entries);
  }

  private replaceAll(entries: IdMapEntry[]): void {
    this.byLocal.clear();
    this.byClient.clear();
    this.byServer.clear();
    for (const e of entries) this.index(e);
  }

  private index(e: IdMapEntry): void {
    this.byLocal.set(e.localId, e);
    this.byClient.set(e.clientId, e);
    if (e.serverId !== undefined) this.byServer.set(`${e.kind}:${e.serverId}`, e);
  }

  /** Adds or updates an entry in memory (after its transaction committed). */
  remember(e: IdMapEntry): void {
    const old = this.byLocal.get(e.localId);
    if (old && old.serverId !== undefined) this.byServer.delete(`${old.kind}:${old.serverId}`);
    this.index(e);
  }

  /**
   * The ONE rule by which the id map learns a server id: "the create with `clientId` (local id
   * `localId`) made server id `serverId`". Used by the acknowledgement of a create (the replayer) and by
   * a server answer that names the clientId (`OfflineEngine.learnCalEventIds`). The entry to write, or
   * null when there is nothing to write: the local id belongs to another record (that mapping is never
   * overwritten), or the same thing is already known (learning twice, or learning what the other way
   * already taught, is a no-op).
   */
  taught(localId: number, kind: IdKind, clientId: string, serverId: number): IdMapEntry | null {
    const existing = this.byLocal.get(localId);
    if (existing && existing.clientId !== clientId) return null;
    if (existing && existing.kind === kind && existing.serverId === serverId) return null;
    return { localId, kind, clientId, serverId };
  }

  /**
   * Writes what a server answer taught (`taught` entries, each with the time its answer was obtained) in
   * its own committed transaction, then remembers it. An entry whose answer was obtained at or before the
   * last restore on the server (`LEARN_FLOOR`, read inside the transaction, so another tab's restore
   * counts too) is not written. Calls run one after the other, and each entry is checked against `taught`
   * again when its turn comes: two reads at the same time that learn the same id write it once (and the data
   * version moves once). Returns what was written.
   */
  learn(items: readonly { entry: IdMapEntry; at: number }[]): Promise<IdMapEntry[]> {
    const run = this.learning.then(() => this.learnNow(items));
    this.learning = run.catch(() => undefined);
    return run;
  }

  /** The tail of the `learn` calls (they run one after the other). */
  private learning: Promise<unknown> = Promise.resolve();

  private async learnNow(all: readonly { entry: IdMapEntry; at: number }[]): Promise<IdMapEntry[]> {
    const items = all.filter((i) => i.entry.serverId !== undefined && this.taught(i.entry.localId, i.entry.kind, i.entry.clientId, i.entry.serverId) !== null);
    if (!items.length) return [];
    const rows = await Promise.all(items.map((i) => this.encryptRow(i.entry)));
    const written = await this.store.tx(['idmap', 'meta'], 'readwrite', async (t) => {
      const row = await t.get('meta', LEARN_FLOOR);
      const floor = typeof row?.value === 'number' ? row.value : Number.NEGATIVE_INFINITY;
      if (floor > this.restoredAt) this.restoredAt = floor;
      const put: IdMapEntry[] = [];
      for (let i = 0; i < items.length; i++) {
        if (!(items[i].at > floor)) continue;
        await t.put('idmap', rows[i]);
        put.push(items[i].entry);
      }
      return put;
    });
    for (const e of written) this.remember(e);
    return written;
  }

  /** True when this device handled a restore on the server after `at` (device ms; this tab's knowledge). */
  restoredSince(at: number): boolean {
    return this.restoredAt >= at;
  }

  /** Forgets everything in memory (the store was cleared). */
  forgetAll(): void {
    this.replaceAll([]);
  }

  get(localId: number): IdMapEntry | undefined {
    return this.byLocal.get(localId);
  }

  byClientId(clientId: string): IdMapEntry | undefined {
    return this.byClient.get(clientId);
  }

  byServerId(kind: IdKind, serverId: number): IdMapEntry | undefined {
    return this.byServer.get(`${kind}:${serverId}`);
  }

  all(): IdMapEntry[] {
    return [...this.byLocal.values()];
  }

  /** The record key of an id as the pages see it (negative: created on this device). */
  recordKey(kind: IdKind, id: number): string | null {
    if (id < 0) {
      const e = this.byLocal.get(id);
      return e ? `c:${e.clientId}` : null;
    }
    const e = this.byServerId(kind, id);
    return e ? `c:${e.clientId}` : `i:${id}`;
  }

  /** The `SyncRef` for an id as the pages see it; null for an unknown local id. */
  ref(kind: IdKind, id: number): SyncRef | null {
    if (id < 0) {
      const e = this.byLocal.get(id);
      if (!e) return null;
      return e.serverId !== undefined ? { id: e.serverId } : { clientId: e.clientId };
    }
    return { id };
  }

  /** The id to show for a record key: the server id when known, else the local id. */
  displayId(kind: IdKind, recordKey: string): number | null {
    if (recordKey.startsWith('i:')) return Number(recordKey.slice(2));
    const e = this.byClient.get(recordKey.slice(2));
    if (!e || e.kind !== kind) return null;
    return e.serverId ?? e.localId;
  }

  /** The server id behind a page id (itself when positive), or null while not uploaded. */
  serverIdOf(id: number): number | null {
    if (id > 0) return id;
    return this.byLocal.get(id)?.serverId ?? null;
  }

  /**
   * Allocates the next local id (-1, -2, ...) in its own committed transaction. An id the map already
   * holds is never handed out again (a counter that came back lower than the ids in use - a recovery
   * from the native mirror, see `OfflineEngine.reconcileLocalIds` - must not alias two records).
   */
  async allocate(): Promise<number> {
    return this.store.tx(['meta'], 'readwrite', async (t) => {
      const row = await t.get('meta', NEXT_LOCAL_ID);
      let next = typeof row?.value === 'number' && row.value < 0 ? row.value : -1;
      while (this.byLocal.has(next)) next--;
      await t.put('meta', { name: NEXT_LOCAL_ID, value: next - 1 });
      return next;
    });
  }

  /**
   * Re-adds entries that are missing on disk (`entries`: the creates still in the outbox) and keeps
   * the counter below `lowest` (the lowest local id still in use). One transaction; nothing is written
   * when nothing is missing. Entries already on disk - even with another client id - are left alone.
   */
  async restore(entries: readonly IdMapEntry[], lowest: number): Promise<void> {
    const missing = entries.filter((e) => !this.byLocal.has(e.localId));
    const rows = await Promise.all(missing.map((e) => this.encryptRow(e)));
    const written = await this.store.tx(['idmap', 'meta'], 'readwrite', async (t) => {
      const put: IdMapEntry[] = [];
      for (let i = 0; i < rows.length; i++) {
        if (await t.get('idmap', rows[i].localId)) continue;
        await t.put('idmap', rows[i]);
        put.push(missing[i]);
      }
      const row = await t.get('meta', NEXT_LOCAL_ID);
      const next = typeof row?.value === 'number' && row.value < 0 ? row.value : -1;
      if (lowest < 0 && next >= lowest) await t.put('meta', { name: NEXT_LOCAL_ID, value: lowest - 1 });
      return put;
    });
    for (const e of written) this.remember(e);
  }

  /**
   * A restore on the server (the `stale` answer, section 4.5): every mapping to a SERVER id goes, since
   * integer ids may name other records after a restore (E11). Entries without a server id - creates
   * still in the outbox, addressed by their client id - stay. A create still in the outbox whose server
   * id was LEARNED from an answer (`learn`) has one, so its entry goes here too: the engine writes it again
   * without the server id right after (`OfflineEngine.forgetAfterRestore` -> `reconcileLocalIds`).
   * Re-reads the store first, so mappings written by another tab go too. First it records the restore's
   * time (`LEARN_FLOOR`): an answer obtained before it never teaches a server id again (`learn`).
   */
  async dropServerMappings(at: number = Date.now()): Promise<void> {
    this.restoredAt = Math.max(this.restoredAt, at);
    await this.store.tx(['meta'], 'readwrite', async (t) => {
      const row = await t.get('meta', LEARN_FLOOR);
      if (!(typeof row?.value === 'number' && row.value >= at)) await t.put('meta', { name: LEARN_FLOOR, value: at });
    });
    await this.load();
    const gone = [...this.byLocal.values()].filter((e) => e.serverId !== undefined).map((e) => e.localId);
    if (!gone.length) return;
    await this.store.tx(['idmap'], 'readwrite', async (t) => {
      for (const localId of gone) await t.delete('idmap', localId);
    });
    this.replaceAll([...this.byLocal.values()].filter((e) => e.serverId === undefined));
  }

  /** The encrypted row of an entry (encrypt BEFORE the transaction that writes it). */
  encryptRow(e: IdMapEntry): Promise<{ localId: number; ct: Uint8Array }> {
    return encryptValue(this.keys, 'idmap', e.localId, e).then((ct) => ({ localId: e.localId, ct }));
  }

  /** Writes prepared rows inside a caller's transaction (the store must include 'idmap'). */
  static async putRows(t: StoreTx, rows: { localId: number; ct: Uint8Array }[]): Promise<void> {
    for (const r of rows) await t.put('idmap', r);
  }
}
