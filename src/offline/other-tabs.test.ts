import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import type { CalendarEvent, CalendarEventInput, EntryInput } from '@shared/types';
import type { SyncOp } from '@shared/sync';
import { addDaysIso } from '@shared/calendars/civil';
import { calendarEventReminderMoment } from '@shared/calendar-events';
import * as api from '@/api';
import { __resetCalEventFiredMemoryForTests, calEventAlreadyFired, calEventFiredKeys, dueCalendarEventReminders, readCalEventFired, rememberCalEventFired } from '@/hooks/calendar-event-reminders';
import { setApiTransport } from '@/api/client';
import { todayIso } from '@/utils/dates';
import { OfflineEngine } from './engine';
import { warmUp } from './facade';
import { pendingOpIdOf } from './optimistic';
import { offline } from './index';
import { aokBytes, armKeys, fetchSyncKey } from './keys';
import { tokenTagOf } from './session';
import { getSyncStatus, subscribeSyncStatus } from './status';
import type { OfflineStore, StoreName } from './store/types';
import { bootDevice, DANA, installWebCrypto, resetOfflineTestEnv, waitFor, waitForAsync, wireDevice } from './test-utils/env';
import { FakeSyncServer } from './test-utils/fake-sync-server';

// ---------------------------------------------------------------------------------------------------
// Round 2 of the reminders, item C: the id map of a tab follows the other tabs (`IdMap.follow`, the
// message handler of `OfflineEngine.openChannel`). Two engines on ONE account database in one process
// stand for two tabs of the browser, the way replayer.test.ts ("single flight") and start.test.ts do.
// ---------------------------------------------------------------------------------------------------

beforeAll(() => installWebCrypto());

/**
 * The decryptions of id-map rows (scope 'idmap'), counted; while `hold` is set each one waits for it. Every
 * other decryption, and every id-map one while nothing is held, is the real one unchanged.
 */
const idmapCrypto = vi.hoisted(() => ({ decrypts: 0, hold: null as Promise<void> | null }));
vi.mock('./crypto', async (importOriginal) => {
  const real = await importOriginal<typeof import('./crypto')>();
  const decryptValue: typeof real.decryptValue = async (keys, scope, recordKey, blob) => {
    if (scope === 'idmap') {
      idmapCrypto.decrypts++;
      if (idmapCrypto.hold) await idmapCrypto.hold;
    }
    return real.decryptValue(keys, scope, recordKey, blob);
  };
  return { ...real, decryptValue };
});

/** Holds the start of the next read-write transaction over `idmap` of `store` until `open()`. */
function holdNextIdmapWrite(store: OfflineStore) {
  const s = store as unknown as { tx: OfflineStore['tx'] };
  const realTx = s.tx.bind(store);
  const started = gate();
  const release = gate();
  let armed = true;
  s.tx = ((stores: readonly StoreName[], mode: 'readonly' | 'readwrite', body: never, options: never) => {
    if (armed && mode === 'readwrite' && stores.includes('idmap')) {
      armed = false;
      started.open();
      return release.done.then(() => realTx(stores, mode, body, options));
    }
    return realTx(stores, mode, body, options);
  }) as OfflineStore['tx'];
  return { started: started.done, open: release.open };
}

let uuidCounter = 0;
function uuid(): string {
  uuidCounter++;
  return `00000000-0000-4000-8000-${String(uuidCounter).padStart(12, '0')}`;
}

function eventInput(name: string, over: Partial<CalendarEventInput> = {}): CalendarEventInput {
  return { date: '2026-10-23', name, description: '', startTime: '09:30', endTime: null, reminder: '1h', ...over };
}

const ENTRY: EntryInput = { date: '2026-10-23', time: '08:00', title: 'Written in tab A', body: 'x', mood: null, emotions: [], energy: null, stress: null, sleepQuality: null, sleepHours: null, exerciseMinutes: null, exerciseType: '', events: [], people: [], location: '', notes: '', tags: [] };

/** Queues a calendar-event create the way the facade does (`writeCalEventCreate`), in `e`'s tab. */
async function queueEventCreate(e: OfflineEngine, input: CalendarEventInput): Promise<{ localId: number; clientId: string; editedAt: string }> {
  const clientId = uuid();
  const localId = await e.idmap.allocate();
  const editedAt = new Date().toISOString();
  const op = { v: 1, account: DANA, opId: uuid(), editedAt, epoch: e.epoch, kind: 'calEvent.create', clientId, payload: input } as SyncOp;
  await e.enqueue({ q: { op, chain: `calEvent:c:${clientId}`, record: `c:${clientId}`, localId, hint: { createdAt: editedAt, displayId: localId }, queuedAt: Date.now() }, deps: [], idmap: [{ localId, kind: 'calEvent', clientId }] });
  return { localId, clientId, editedAt };
}

/** Queues an entry create the way the facade does, in `e`'s tab. */
async function queueEntryCreate(e: OfflineEngine): Promise<{ localId: number; clientId: string }> {
  const clientId = uuid();
  const localId = await e.idmap.allocate();
  const editedAt = new Date().toISOString();
  const op = { v: 1, account: DANA, opId: uuid(), editedAt, epoch: e.epoch, kind: 'entry.create', clientId, payload: ENTRY } as SyncOp;
  await e.enqueue({ q: { op, chain: `entry:c:${clientId}`, record: `c:${clientId}`, localId, hint: { createdAt: editedAt, displayId: localId }, queuedAt: Date.now() }, deps: [], idmap: [{ localId, kind: 'entry', clientId }] });
  return { localId, clientId };
}

const opened: OfflineEngine[] = [];

/** Two tabs of one account: two engines opened directly on the account's database (no facade, no warm-up). */
async function twoTabs(server: FakeSyncServer): Promise<{ a: OfflineEngine; b: OfflineEngine }> {
  const { account } = wireDevice({ server, rememberMe: true, app: true });
  const tokenTag = await tokenTagOf(account.token);
  const keys = await armKeys(aokBytes(await fetchSyncKey()), DANA);
  const open = async () => {
    const e = await OfflineEngine.open({ userId: DANA, keys, persistentCache: false, tokenTag, probe: async () => true });
    opened.push(e);
    return e;
  };
  return { a: await open(), b: await open() };
}

/** The channel of a tab (private): its messages can be held and let through later. */
function channelOf(e: OfflineEngine): BroadcastChannel {
  const ch = (e as unknown as { channel: BroadcastChannel | null }).channel;
  if (!ch) throw new Error('no channel');
  return ch;
}

/** Holds the messages of another tab that reach `e` until `release()` hands them to its handler, in order. */
function holdMessages(e: OfflineEngine) {
  const ch = channelOf(e);
  const handler = ch.onmessage as (this: BroadcastChannel, ev: MessageEvent) => void;
  const held: MessageEvent[] = [];
  ch.onmessage = (ev: MessageEvent) => {
    held.push(ev);
  };
  return {
    count: () => held.length,
    release() {
      ch.onmessage = handler;
      for (const ev of held.splice(0)) handler.call(ch, ev);
    },
  };
}

/** A promise and the function that resolves it. */
function gate() {
  let open: () => void = () => undefined;
  const done = new Promise<void>((resolve) => {
    open = resolve;
  });
  return { done, open: () => open() };
}

/**
 * Counts the reads of the id map at rest of `store` (the read-only transaction over `idmap` and `meta`:
 * `IdMap.load` and `IdMap.follow`) and lets `hold(n)` keep the n-th read's result back until its gate opens.
 */
function idmapReads(store: OfflineStore) {
  const s = store as unknown as { tx: OfflineStore['tx'] };
  const realTx = s.tx.bind(store);
  let reads = 0;
  const gates = new Map<number, ReturnType<typeof gate>>();
  const started = new Map<number, ReturnType<typeof gate>>();
  s.tx = ((stores: readonly StoreName[], mode: 'readonly' | 'readwrite', body: never, options: never) => {
    const p = realTx(stores, mode, body, options);
    if (mode === 'readonly' && [...stores].sort().join() === 'idmap,meta') {
      const n = ++reads;
      started.get(n)?.open();
      const g = gates.get(n);
      if (g) return p.then(async (v: unknown) => (await g.done, v));
    }
    return p;
  }) as OfflineStore['tx'];
  return {
    get count() {
      return reads;
    },
    /** The n-th read (counted from now, 1-based) waits for the returned gate. */
    hold(n: number) {
      const g = gate();
      gates.set(n, g);
      return g;
    },
    /** Resolves when the n-th read has started. */
    started(n: number): Promise<void> {
      if (reads >= n) return Promise.resolve();
      const g = gate();
      started.set(n, g);
      return g.done;
    },
  };
}

function localToday(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

describe('the id map of a tab follows the other tabs (round 2 of the reminders, item C)', () => {
  let server: FakeSyncServer;

  beforeEach(() => {
    server = new FakeSyncServer();
  });

  afterEach(async () => {
    idmapCrypto.hold = null;
    for (const e of opened.splice(0)) e.stop();
    __resetCalEventFiredMemoryForTests();
    await resetOfflineTestEnv();
  });

  it('a create queued in tab A without a connection: tab B (open since before) knows its local id and can edit and delete it', async () => {
    const { engine: b } = await bootDevice({ server, rememberMe: true, app: true });
    server.mode = 'down';
    await api.calendar.events('2026-10-01', '2026-10-31').catch(() => undefined); // tab B notices the missing connection
    const a = await OfflineEngine.open({ userId: DANA, keys: b.keys, persistentCache: false, tokenTag: b.tokenTag, probe: async () => true });
    opened.push(a);
    a.replayer.stop();
    const { localId, clientId } = await queueEventCreate(a, eventInput('Dentist'));
    expect(localId).toBe(-1);

    await waitFor(() => b.idmap.get(-1) !== undefined && offline.hasPending('calEvent', -1));
    expect(b.idmap.get(-1)).toMatchObject({ localId: -1, kind: 'calEvent', clientId });
    expect(b.idmap.displayId('calEvent', `c:${clientId}`)).toBe(-1);
    expect(offline.serverIdOf(-1)).toBeNull();

    const edited = await api.calendar.updateEvent(-1, eventInput('Dentist, Dr Cohen', { startTime: '11:00' }));
    expect(edited).toMatchObject({ id: -1, name: 'Dentist, Dr Cohen', startTime: '11:00' });
    expect(offline.hasPending('calEvent', -1)).toBe(true);
    await expect(api.calendar.removeEvent(-1)).resolves.not.toThrow();
  }, 20000);

  it("tab A's upload is acknowledged: tab B's serverIdOf(-1) is N, already when the data version moves", async () => {
    const { a, b } = await twoTabs(server);
    b.replayer.stop(); // the upload is tab A's
    const held = holdMessages(b);
    const { localId } = await queueEventCreate(a, eventInput('Dentist'));
    await a.replayer.settle();
    const [stored] = [...server.diary(DANA).calEvents.values()];
    expect(stored).toBeDefined();
    expect(a.idmap.serverIdOf(localId)).toBe(stored.id);
    expect(b.idmap.serverIdOf(localId)).toBeNull();
    await waitFor(() => held.count() >= 2); // 'enqueued' and 'changed'

    // From here only tab B moves the data version: what a page that re-reads on it would see.
    const seen: (number | null)[] = [];
    let version = getSyncStatus().dataVersion;
    const unsubscribe = subscribeSyncStatus(() => {
      if (getSyncStatus().dataVersion === version) return;
      version = getSyncStatus().dataVersion;
      seen.push(b.idmap.serverIdOf(localId));
    });
    try {
      held.release();
      await waitFor(() => b.idmap.serverIdOf(localId) === stored.id && seen.length > 0);
      await new Promise((r) => setTimeout(r, 50));
    } finally {
      unsubscribe();
    }
    expect(seen[0]).toBe(stored.id);
    expect(seen.every((id) => id === stored.id)).toBe(true);
    expect(b.idmap.byServerId('calEvent', stored.id)?.localId).toBe(localId);
  }, 20000);

  it('the other direction: tab B holds the outbox lock and uploads the create of tab A; tab A learns N', async () => {
    const { a, b } = await twoTabs(server);
    a.replayer.stop(); // the upload is tab B's
    const { localId } = await queueEventCreate(a, eventInput('Dentist'));
    await waitFor(() => server.diary(DANA).calEvents.size === 1);
    await b.replayer.settle();
    const [stored] = [...server.diary(DANA).calEvents.values()];
    expect(b.idmap.serverIdOf(localId)).toBe(stored.id);
    await waitFor(() => a.idmap.serverIdOf(localId) === stored.id);
    expect(a.idmap.get(localId)).toMatchObject({ kind: 'calEvent', serverId: stored.id });
  }, 20000);

  it('after the follow, learnCalEventIds in the following tab learns nothing and tells no other tab (no ping-pong)', async () => {
    const { a, b } = await twoTabs(server);
    b.replayer.stop();
    const { localId } = await queueEventCreate(a, eventInput('Dentist'));
    await a.replayer.settle();
    const [stored] = [...server.diary(DANA).calEvents.values()];
    await waitFor(() => b.idmap.serverIdOf(localId) === stored.id);
    await new Promise((r) => setTimeout(r, 50));

    const listener = new BroadcastChannel(`ypd-offline-${DANA}`);
    const messages: unknown[] = [];
    listener.onmessage = (ev: MessageEvent) => messages.push(ev.data);
    try {
      const before = getSyncStatus().dataVersion;
      expect(await b.learnCalEventIds([{ events: [stored], at: Date.now() }])).toBe(false);
      expect(await a.learnCalEventIds([{ events: [stored], at: Date.now() }])).toBe(false);
      await new Promise((r) => setTimeout(r, 100));
      expect(messages).toEqual([]);
      expect(getSyncStatus().dataVersion).toBe(before);
    } finally {
      listener.close();
    }
  }, 20000);

  it("a 401 purge in tab A (the id map cleared at rest) does not take tab B's entry of a create still in its outbox", async () => {
    const { a, b } = await twoTabs(server);
    a.replayer.stop();
    b.replayer.stop();
    const { localId, clientId } = await queueEventCreate(b, eventInput('Written in tab B'));
    await waitFor(() => a.idmap.get(localId) !== undefined);
    await a.purgeSensitive();
    const reads = idmapReads(b.store);
    a.broadcast('changed');
    await waitFor(() => reads.count >= 1);
    await new Promise((r) => setTimeout(r, 50));
    expect(b.idmap.get(localId)).toMatchObject({ kind: 'calEvent', clientId });
    expect(b.idmap.ref('calEvent', localId)).toEqual({ clientId });
  }, 20000);

  it('a restore handled in tab A (dropServerMappings): tab B drops its server ids at the next message', async () => {
    const { a, b } = await twoTabs(server);
    b.replayer.stop();
    const { localId } = await queueEventCreate(a, eventInput('Dentist'));
    await a.replayer.settle();
    const [stored] = [...server.diary(DANA).calEvents.values()];
    await waitFor(() => b.idmap.serverIdOf(localId) === stored.id);
    // Tab B's own create, still waiting: it keeps its local id.
    a.replayer.stop();
    const own = await queueEventCreate(b, eventInput('Still waiting in tab B'));
    const restoredAt = Date.now();
    await a.forgetAfterRestore();
    a.broadcast('changed');
    await waitFor(() => b.idmap.serverIdOf(localId) === null);
    expect(b.idmap.byServerId('calEvent', stored.id)).toBeUndefined();
    expect(b.idmap.restoredSince(restoredAt)).toBe(true);
    expect(b.idmap.get(own.localId)).toMatchObject({ clientId: own.clientId });
    expect(b.idmap.get(own.localId)?.serverId).toBeUndefined();
  }, 20000);

  it("a restore handled in tab A is at rest in one step: a follow of tab B in the middle of it brings no dropped server id", async () => {
    const { a, b } = await twoTabs(server);
    b.replayer.stop();
    const { localId } = await queueEventCreate(a, eventInput('Dentist'));
    await a.replayer.settle();
    const [stored] = [...server.diary(DANA).calEvents.values()];
    await waitFor(() => b.idmap.serverIdOf(localId) === stored.id);
    await new Promise((r) => setTimeout(r, 50));
    a.replayer.stop();
    const reads = idmapReads(b.store);
    const write = holdNextIdmapWrite(a.store);
    const restoring = a.forgetAfterRestore();
    await write.started; // tab A is in the middle of dropping its server mappings
    a.broadcast('changed'); // a message (of tab A, or of a third tab) reaches tab B now
    await waitFor(() => reads.count >= 1);
    await new Promise((r) => setTimeout(r, 50));
    write.open();
    await restoring;
    a.broadcast('changed');
    await waitFor(() => reads.count >= 2);
    await new Promise((r) => setTimeout(r, 50));
    expect(b.idmap.serverIdOf(localId)).toBeNull();
    expect(b.idmap.byServerId('calEvent', stored.id)).toBeUndefined();
  }, 20000);

  it('a row another tab writes while tab A decrypts for its restore is checked too: an older answer teaches nothing that stays', async () => {
    const { a, b } = await twoTabs(server);
    a.replayer.stop();
    b.replayer.stop();
    await queueEventCreate(a, eventInput('Dentist')); // a row at rest to decrypt
    await waitFor(() => b.idmap.get(-1) !== undefined);
    await new Promise((r) => setTimeout(r, 50));
    const decrypting = gate();
    idmapCrypto.decrypts = 0;
    idmapCrypto.hold = decrypting.done;
    const restoredAt = Date.now();
    const restoring = a.forgetAfterRestore();
    await waitFor(() => idmapCrypto.decrypts >= 1); // tab A reads the rows of its restore
    // Tab B learns from an answer obtained BEFORE the restore; the floor is not at rest yet.
    expect(await b.idmap.learn([{ entry: { localId: -50, kind: 'calEvent', clientId: uuid(), serverId: 500 }, at: restoredAt - 1000 }])).toHaveLength(1);
    idmapCrypto.hold = null;
    decrypting.open();
    await restoring;
    const reads = idmapReads(b.store);
    a.broadcast('changed');
    await waitFor(() => reads.count >= 1);
    await new Promise((r) => setTimeout(r, 50));
    expect(b.idmap.restoredSince(restoredAt)).toBe(true);
    expect(b.idmap.serverIdOf(-50)).toBeNull();
    expect(a.idmap.serverIdOf(-50)).toBeNull();
  }, 20000);

  it('a row whose local id this tab already holds with a server id is not even decrypted', async () => {
    const { a, b } = await twoTabs(server);
    b.replayer.stop();
    const { localId } = await queueEventCreate(a, eventInput('Dentist'));
    await a.replayer.settle();
    const [stored] = [...server.diary(DANA).calEvents.values()];
    await waitFor(() => b.idmap.serverIdOf(localId) === stored.id);
    await new Promise((r) => setTimeout(r, 50));
    a.replayer.stop();
    const reads = idmapReads(b.store);
    idmapCrypto.decrypts = 0;
    a.broadcast('changed');
    await waitFor(() => reads.count >= 1);
    await new Promise((r) => setTimeout(r, 50));
    expect(idmapCrypto.decrypts).toBe(0);
    expect(b.idmap.serverIdOf(localId)).toBe(stored.id);
  }, 20000);

  it('a server id this tab learns while the follow decrypts is never replaced by the row read before', async () => {
    const { a, b } = await twoTabs(server);
    a.replayer.stop();
    b.replayer.stop();
    const { localId, clientId } = await queueEventCreate(a, eventInput('Dentist'));
    await waitFor(() => b.idmap.get(localId) !== undefined);
    await new Promise((r) => setTimeout(r, 50));
    // At rest the same create names server id 777; tab B holds it without a server id.
    await a.idmap.learn([{ entry: { localId, kind: 'calEvent', clientId, serverId: 777 }, at: Date.now() }]);
    const reads = idmapReads(b.store);
    const decrypting = gate();
    idmapCrypto.hold = decrypting.done;
    a.broadcast('changed');
    await waitFor(() => reads.count >= 1 && idmapCrypto.decrypts >= 1);
    // Tab B's own acknowledgement lands while the follow decrypts the row it read.
    b.idmap.remember({ localId, kind: 'calEvent', clientId, serverId: 555 });
    idmapCrypto.hold = null;
    decrypting.open();
    await new Promise((r) => setTimeout(r, 100));
    expect(b.idmap.serverIdOf(localId)).toBe(555);
    expect(b.idmap.byServerId('calEvent', 555)?.localId).toBe(localId);
    expect(b.idmap.byServerId('calEvent', 777)).toBeUndefined();
  }, 20000);

  it('nothing this tab learns is lost: what it remembers between the read of a follow and its end stays in memory', async () => {
    const { a, b } = await twoTabs(server);
    a.replayer.stop();
    server.mode = 'down';
    const reads = idmapReads(b.store);
    const first = reads.hold(1);
    const fromA = await queueEventCreate(a, eventInput('Written in tab A'));
    await reads.started(1); // tab B's follow has read the map at rest: -1 without a server id, nothing of -2
    // While that read is held, tab B writes its own create and uploads both: it remembers -2, then both server ids.
    const fromB = await queueEventCreate(b, eventInput('Written in tab B'));
    expect(b.idmap.get(fromB.localId)).toBeDefined();
    server.mode = 'online';
    await b.replayer.tryNow();
    await b.replayer.settle();
    const byClient = new Map([...server.diary(DANA).calEvents.values()].map((e) => [e.clientId, e.id]));
    const idA = byClient.get(fromA.clientId)!;
    const idB = byClient.get(fromB.clientId)!;
    expect(b.idmap.serverIdOf(fromA.localId)).toBe(idA);
    expect(b.idmap.serverIdOf(fromB.localId)).toBe(idB);
    first.open();
    await new Promise((r) => setTimeout(r, 100));
    expect(b.idmap.get(fromB.localId)).toMatchObject({ clientId: fromB.clientId, serverId: idB });
    expect(b.idmap.get(fromA.localId)).toMatchObject({ clientId: fromA.clientId, serverId: idA });
    expect(b.idmap.byServerId('calEvent', idA)?.localId).toBe(fromA.localId);
    expect(b.idmap.byServerId('calEvent', idB)?.localId).toBe(fromB.localId);
  }, 20000);

  it("a restore handled in tab A that tab B's own learn met before the message: the follow still drops B's server ids", async () => {
    const { a, b } = await twoTabs(server);
    b.replayer.stop();
    const { localId } = await queueEventCreate(a, eventInput('Dentist'));
    await a.replayer.settle();
    const [stored] = [...server.diary(DANA).calEvents.values()];
    await waitFor(() => b.idmap.serverIdOf(localId) === stored.id);
    await new Promise((r) => setTimeout(r, 50));
    const held = holdMessages(b);
    const restoredAt = Date.now();
    await a.forgetAfterRestore();
    a.broadcast('changed');
    // Before tab B hears it, its own learn reads the new floor (an answer obtained after the restore).
    await new Promise((r) => setTimeout(r, 5));
    expect(await b.idmap.learn([{ entry: { localId: -50, kind: 'calEvent', clientId: uuid(), serverId: 500 }, at: Date.now() }])).toHaveLength(1);
    expect(b.idmap.restoredSince(restoredAt)).toBe(true);
    expect(b.idmap.serverIdOf(localId)).toBe(stored.id);
    await waitFor(() => held.count() >= 1);
    held.release();
    await waitFor(() => b.idmap.serverIdOf(localId) === null);
    expect(b.idmap.byServerId('calEvent', stored.id)).toBeUndefined();
    expect(b.idmap.serverIdOf(-50)).toBe(500); // learned after the restore: at rest, so kept
  }, 20000);

  it('a restore handled in tab A after a 401 purge there: tab B keeps the entry of its create still waiting', async () => {
    const { a, b } = await twoTabs(server);
    a.replayer.stop();
    b.replayer.stop();
    const { localId, clientId } = await queueEventCreate(b, eventInput('Written in tab B'));
    await a.purgeSensitive(); // the id map at rest is empty now; the outbox stays
    const restoredAt = Date.now();
    await a.idmap.dropServerMappings(restoredAt);
    a.broadcast('changed');
    await waitFor(() => b.idmap.restoredSince(restoredAt));
    expect(b.idmap.get(localId)).toMatchObject({ kind: 'calEvent', clientId });
    expect(b.idmap.ref('calEvent', localId)).toEqual({ clientId });
  }, 20000);

  it('a restore handled in tab A: what tab B remembers while its follow reads (its own upload) is kept', async () => {
    const { a, b } = await twoTabs(server);
    a.replayer.stop();
    server.mode = 'down';
    const { localId, clientId } = await queueEventCreate(b, eventInput('Written in tab B'));
    await new Promise((r) => setTimeout(r, 50));
    const reads = idmapReads(b.store);
    const first = reads.hold(1);
    const restoredAt = Date.now();
    await a.forgetAfterRestore();
    a.broadcast('changed');
    await reads.started(1); // the snapshot: the floor of the restore, the create without a server id
    server.mode = 'online';
    await b.replayer.tryNow();
    await b.replayer.settle();
    const [stored] = [...server.diary(DANA).calEvents.values()];
    expect(b.idmap.serverIdOf(localId)).toBe(stored.id);
    first.open();
    await waitFor(() => b.idmap.restoredSince(restoredAt));
    await new Promise((r) => setTimeout(r, 50));
    expect(b.idmap.get(localId)).toMatchObject({ clientId, serverId: stored.id });
    expect(b.idmap.byServerId('calEvent', stored.id)?.localId).toBe(localId);
  }, 20000);

  it("a restore this tab handles itself while a follow reads: the follow's older snapshot brings no dropped server id back", async () => {
    const { a, b } = await twoTabs(server);
    b.replayer.stop();
    const { localId } = await queueEventCreate(a, eventInput('Dentist'));
    await a.replayer.settle();
    const [stored] = [...server.diary(DANA).calEvents.values()];
    await waitFor(() => b.idmap.serverIdOf(localId) === stored.id);
    await new Promise((r) => setTimeout(r, 50));
    const reads = idmapReads(b.store);
    const first = reads.hold(1);
    a.broadcast('changed');
    await reads.started(1); // the snapshot still holds -1 -> N
    await b.forgetAfterRestore();
    expect(b.idmap.serverIdOf(localId)).toBeNull();
    const version = getSyncStatus().dataVersion;
    first.open();
    await waitFor(() => getSyncStatus().dataVersion > version); // the follow is through
    expect(b.idmap.serverIdOf(localId)).toBeNull();
    expect(b.idmap.byServerId('calEvent', stored.id)).toBeUndefined();
    expect(reads.count).toBe(3); // the held read, the own restore's, and the follow's read again
  }, 20000);

  it('a row whose local id or server id this tab holds for another record is left alone', async () => {
    const { a, b } = await twoTabs(server);
    a.replayer.stop();
    b.replayer.stop();
    // Tab B holds -7 -> 99 and -8 (client X); at rest tab A writes -9 -> 99 and -8 under client Y.
    b.idmap.remember({ localId: -7, kind: 'calEvent', clientId: uuid(), serverId: 99 });
    const x = uuid();
    b.idmap.remember({ localId: -8, kind: 'calEvent', clientId: x });
    await a.idmap.learn([
      { entry: { localId: -9, kind: 'calEvent', clientId: uuid(), serverId: 99 }, at: Date.now() },
      { entry: { localId: -8, kind: 'calEvent', clientId: uuid(), serverId: 98 }, at: Date.now() },
    ]);
    const version = getSyncStatus().dataVersion;
    a.broadcast('changed');
    await waitFor(() => getSyncStatus().dataVersion > version);
    expect(b.idmap.byServerId('calEvent', 99)?.localId).toBe(-7);
    expect(b.idmap.get(-9)).toBeUndefined();
    expect(b.idmap.get(-8)).toEqual({ localId: -8, kind: 'calEvent', clientId: x });
    expect(b.idmap.byServerId('calEvent', 98)).toBeUndefined();
  }, 20000);

  it('a burst of messages starts at most one follow more; the last message is followed by a read that started after it', async () => {
    const { a, b } = await twoTabs(server);
    a.stop(); // only tab B listens
    b.replayer.stop();
    const reads = idmapReads(b.store);
    const first = reads.hold(1);
    const second = reads.hold(2);
    const otherTab = new BroadcastChannel(`ypd-offline-${DANA}`);
    const versions: number[] = [];
    const start = getSyncStatus().dataVersion;
    const unsubscribe = subscribeSyncStatus(() => versions.push(getSyncStatus().dataVersion));
    try {
      for (let i = 0; i < 3; i++) otherTab.postMessage({ type: 'changed' });
      await reads.started(1);
      await new Promise((r) => setTimeout(r, 50));
      expect(reads.count).toBe(1);
      first.open();
      await reads.started(2);
      otherTab.postMessage({ type: 'changed' }); // arrives while the second follow runs
      await new Promise((r) => setTimeout(r, 50));
      expect(reads.count).toBe(2);
      second.open();
      await waitFor(() => reads.count === 3);
      await new Promise((r) => setTimeout(r, 100));
      expect(reads.count).toBe(3);
      expect(new Set(versions.filter((v) => v !== start)).size).toBe(3); // the data version moved once per follow
    } finally {
      unsubscribe();
      otherTab.close();
    }
  }, 20000);

  it('when the follow fails (the store was closed under the engine) the data version still moves', async () => {
    const { a, b } = await twoTabs(server);
    a.stop(); // only tab B listens
    b.replayer.stop();
    const otherTab = new BroadcastChannel(`ypd-offline-${DANA}`);
    try {
      b.store.close(); // as another tab's delete of the database does (onversionchange)
      const before = getSyncStatus().dataVersion;
      otherTab.postMessage({ type: 'changed' });
      await waitFor(() => getSyncStatus().dataVersion > before);
      expect(b.isStopped).toBe(false);
    } finally {
      otherTab.close();
    }
  }, 20000);

  it('a follow under way when the engine stops moves nothing afterwards', async () => {
    const { a, b } = await twoTabs(server);
    a.stop(); // only tab B listens
    b.replayer.stop();
    const otherTab = new BroadcastChannel(`ypd-offline-${DANA}`);
    try {
      const reads = idmapReads(b.store);
      const held = reads.hold(1);
      otherTab.postMessage({ type: 'changed' });
      await reads.started(1);
      b.stop();
      const atStop = getSyncStatus().dataVersion;
      held.open();
      await new Promise((r) => setTimeout(r, 100));
      expect(getSyncStatus().dataVersion).toBe(atStop);
    } finally {
      otherTab.close();
    }
  }, 20000);

  it("the reminders' own case: shown under -1 by tab A's tick, never again under N in tab B (its real id map)", async () => {
    const { a, b } = await twoTabs(server);
    b.replayer.stop();
    server.mode = 'down';
    const today = localToday();
    const input = eventInput('Dentist', { date: addDaysIso(today, 3), startTime: '09:30', reminder: '1d' });
    const { localId, editedAt } = await queueEventCreate(a, input);
    const shownAsLocal: CalendarEvent = { ...input, id: localId, description: '', endTime: null, reminder: '1d', createdAt: editedAt, updatedAt: editedAt } as CalendarEvent;
    const at = calendarEventReminderMoment(shownAsLocal)!.getTime() + 60_000;
    // What `offline.clientIdOf` answers, read from a tab's own id map.
    const clientIdIn = (e: OfflineEngine) => (id: number) => (id < 0 ? e.idmap.get(id) : e.idmap.byServerId('calEvent', id))?.clientId ?? null;

    // Tab A's tick shows it (under -1) and keeps its keys in the account's shown set.
    const due = dueCalendarEventReminders([shownAsLocal], at, readCalEventFired(DANA, today), clientIdIn(a));
    expect(due.map((e) => e.id)).toEqual([localId]);
    rememberCalEventFired(DANA, calEventFiredKeys(shownAsLocal, clientIdIn(a)), today);

    // The connection returns; tab A uploads and learns -1 -> N; tab B re-reads the event as N.
    server.mode = 'online';
    await a.replayer.tryNow();
    await a.replayer.settle();
    const [stored] = [...server.diary(DANA).calEvents.values()];
    expect(stored.id).toBeGreaterThan(0);
    await waitFor(() => b.idmap.serverIdOf(localId) === stored.id);

    __resetCalEventFiredMemoryForTests(); // tab B has its own memory: only the shared storage carries the key
    const fired = readCalEventFired(DANA, today);
    expect(calEventAlreadyFired(stored, fired, clientIdIn(b))).toBe(true);
    expect(dueCalendarEventReminders([stored], at, fired, clientIdIn(b))).toEqual([]);
  }, 20000);

  it("entries too: a second tab learns an ENTRY's local id and, after the upload, its server id", async () => {
    const { a, b } = await twoTabs(server);
    b.replayer.stop();
    server.mode = 'down';
    const { localId, clientId } = await queueEntryCreate(a);
    await waitFor(() => b.idmap.get(localId) !== undefined);
    expect(b.idmap.get(localId)).toMatchObject({ kind: 'entry', clientId });
    expect(b.idmap.ref('entry', localId)).toEqual({ clientId });
    server.mode = 'online';
    await a.replayer.tryNow();
    await a.replayer.settle();
    const [stored] = [...server.diary(DANA).entries.values()];
    await waitFor(() => b.idmap.serverIdOf(localId) === stored.id);
    expect(b.idmap.byServerId('entry', stored.id)?.localId).toBe(localId);
    expect(b.idmap.byServerId('calEvent', stored.id)).toBeUndefined();
  }, 20000);
});

// ---------------------------------------------------------------------------------------------------
// The package BASE (E2): the base of a save is the version the page showed. Tab A is the armed engine (the
// facade's); tab B is a second engine on the same account database.
// ---------------------------------------------------------------------------------------------------

describe('two tabs: the base of a save is the version the page showed (package BASE, E2)', () => {
  let server: FakeSyncServer;

  beforeEach(() => {
    server = new FakeSyncServer();
  });

  afterEach(async () => {
    for (const e of opened.splice(0)) e.stop();
    await resetOfflineTestEnv();
  });

  const minutesAgo = (n: number) => new Date(Date.now() - n * 60_000).toISOString();

  /** Queues an entry update the way the facade does, in `e`'s tab, on the version `base`. */
  async function queueEntryUpdate(e: OfflineEngine, id: number, title: string, base: string): Promise<string> {
    const opId = uuid();
    const key = e.idmap.recordKey('entry', id) as string;
    const op = { v: 1, account: DANA, opId, editedAt: new Date().toISOString(), epoch: e.epoch, kind: 'entry.update', target: { id }, base, payload: { ...ENTRY, title, date: todayIso() } } as SyncOp;
    await e.enqueue({ q: { op, chain: `entry:${key}`, record: key, hint: { displayId: id }, queuedAt: Date.now() }, deps: [], idmap: [] });
    return opId;
  }

  /** Tab A (the app's armed engine, its start-up warm-up done) and tab B (a second engine on its database). */
  async function tabs(entryId: number) {
    const { engine: a } = await bootDevice({ server, rememberMe: true, app: true });
    await waitForAsync(async () => (await a.cache.get('/api/entries/meta/locations')) !== null, 6000);
    await waitForAsync(async () => (await a.cache.get(`/api/entries/${entryId}`)) !== null, 6000);
    const b = await OfflineEngine.open({ userId: DANA, keys: a.keys, persistentCache: false, tokenTag: a.tokenTag, probe: async () => true });
    opened.push(b);
    return { a, b };
  }

  it('(h1) tab A shows the entry, tab B changes it and the change is acknowledged, A\'s warm-up takes it in: A\'s save gets a "won" note that keeps B\'s text', async () => {
    const seeded = server.seedEntry(DANA, { title: 'desk', date: todayIso() }, minutesAgo(10));
    const { a, b } = await tabs(seeded.id);
    const shown = await api.entries.get(seeded.id);
    await queueEntryUpdate(b, seeded.id, 'Written in tab B', shown.updatedAt);
    await waitFor(() => server.diary(DANA).entries.get(seeded.id)?.title === 'Written in tab B', 6000);
    await waitForAsync(async () => (await a.outbox.load()).length === 0, 6000);
    await warmUp(a);
    const seen = a.seenEntry(seeded.id);
    expect(seen?.kind === 'entry' ? seen.entry.title : null).toBe('Written in tab B');
    await api.entries.update(seeded.id, { ...ENTRY, title: 'Written in tab A', date: todayIso() }, shown);
    await offline.drain();
    expect(server.diary(DANA).entries.get(seeded.id)?.title).toBe('Written in tab A');
    const notes = offline.notes.list();
    expect(notes.map((n) => n.reason)).toEqual(['won']);
    expect(notes[0].other).toMatchObject({ title: 'Written in tab B' });
  }, 20000);

  it('(h2) tab B\'s change Z is in flight and tab A re-reads the entry marked with Z: A\'s save on its earlier unmarked copy has base = that copy\'s version, never Z (rule 1 takes only this tab\'s own writes)', async () => {
    const seeded = server.seedEntry(DANA, { title: 'desk', date: todayIso() }, minutesAgo(10));
    const { a, b } = await tabs(seeded.id);
    const shown = await api.entries.get(seeded.id);
    // The first upload is held before it reaches the server; everything else goes through.
    const inner = server.transport();
    let release!: () => void;
    const gate = new Promise<void>((r) => (release = r));
    let held = false;
    setApiTransport(async (url, init) => {
      if (!held && init.method === 'POST' && url.startsWith('/api/sync/op')) {
        held = true;
        await gate;
      }
      return inner(url, init);
    });
    const z = await queueEntryUpdate(b, seeded.id, 'Written in tab B', shown.updatedAt);
    await waitFor(() => held, 6000);
    const reread = await api.entries.get(seeded.id);
    expect(pendingOpIdOf(reread)).toBe(z);
    expect(a.seenEntry(seeded.id)).toMatchObject({ kind: 'entry', opId: z });
    const saving = api.entries.update(seeded.id, { ...ENTRY, title: 'Written in tab A', date: todayIso() }, shown);
    await waitForAsync(async () => (await a.outbox.load()).length === 2, 6000);
    const mine = (await a.outbox.load())[1].q;
    expect(mine.op.opId).not.toBe(z);
    expect(mine.op).toMatchObject({ kind: 'entry.update', base: shown.updatedAt });
    expect(mine.baseOp).toBeUndefined();
    release();
    await saving;
    await offline.drain();
    // B's change reached the server first; A's save was made on the version before it: a note, never silent.
    expect(server.diary(DANA).entries.get(seeded.id)?.title).toBe('Written in tab A');
    expect(offline.notes.list().map((n) => n.reason)).toEqual(['won']);
  }, 20000);
});
