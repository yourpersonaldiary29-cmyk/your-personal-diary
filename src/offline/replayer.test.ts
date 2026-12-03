import { afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import type { CalendarEvent, CalendarEventInput, Entry, EntryInput, Habit, HabitInput } from '@shared/types';
import * as api from '@/api';
import { request } from '@/api/client';
import { labelText, noteActions, noteCopyText, noteRecordId, noteRecordKind, noteText } from '@/components/sync/labels';
import { tr } from '@/i18n/runtime';
import { formatClock, formatLongDate, formatShortDate } from '@/utils/dates';
import { OfflineEngine } from './engine';
import { IdMap } from './ids';
import { MemoryStore } from './store/memory';
import type { QueuedOp } from './types';
import { offline } from './index';
import { aokBytes, armKeys, fetchSyncKey, META } from './keys';
import { isPendingRecord } from './optimistic';
import { CLAIMED_ANSWER_MS, __setOpTimeoutForTests, createdVersionOf, displayIdOf } from './replayer';
import { ONLINE_CONFIRM_MS } from './facade';
import { BINDING_KEY, tokenTagOf } from './session';
import { getSyncStatus } from './status';
import { openAccountStore } from './store/idb';
import { MIRROR_NAME_RE } from './mirror';
import { bootDevice, DANA, fakeKeyVault, fakeMirror, flush, freshIndexedDb, installWebCrypto, LIOR, resetOfflineTestEnv, testKeys, waitFor, wireDevice } from './test-utils/env';
import { FakeSyncServer } from './test-utils/fake-sync-server';

beforeAll(() => installWebCrypto());

function entryInput(title: string, over: Partial<EntryInput> = {}): EntryInput {
  return { date: '2026-10-23', time: '08:00', title, body: `${title} - טיול בוקר 🌤️`, mood: 7, emotions: [], energy: null, stress: null, sleepQuality: null, sleepHours: null, exerciseMinutes: null, exerciseType: '', events: [], people: [], location: '', notes: '', tags: ['walk'], ...over };
}

const HABIT: HabitInput = { name: 'Water', description: '', target: 8, unit: 'glasses', frequency: 'daily', reminderTime: null, reminderEnabled: false };

/** Rows of the account's database as they are on disk (the engine is bypassed). */
async function onDisk(userId = DANA) {
  const { store } = await openAccountStore(userId);
  const out = await store.tx(['outbox', 'notes', 'cache', 'journal', 'idmap', 'meta'], 'readonly', async (t) => ({
    outbox: await t.count('outbox'),
    notes: await t.count('notes'),
    cache: await t.count('cache'),
    journal: await t.count('journal'),
    idmap: await t.count('idmap'),
    wrappedKey: !!(await t.get('meta', META.wrappedKey)),
    snapshot: !!(await t.get('meta', META.snapshot)),
  }));
  store.close();
  return out;
}

describe('replayer (section 4.5) against the fake hosted server', () => {
  let server: FakeSyncServer;

  beforeEach(() => {
    server = new FakeSyncServer();
    __setOpTimeoutForTests(null);
  });

  afterEach(async () => {
    __setOpTimeoutForTests(null);
    await resetOfflineTestEnv();
  });

  it('uploads in order, coalesced, exactly once; local ids map to server ids', async () => {
    await bootDevice({ server, rememberMe: true, app: true, mirror: fakeMirror(), keyVault: fakeKeyVault() });
    server.mode = 'down';
    const e1 = await api.entries.create(entryInput('E1'));
    expect(e1.id).toBe(-1);
    expect(isPendingRecord(e1)).toBe(true);
    const edited = await api.entries.update(-1, entryInput('E1 edited'));
    expect(edited.id).toBe(-1);
    const h = await api.habits.create(HABIT);
    expect(h.id).toBeLessThan(0);
    await api.habits.log({ habitId: h.id, date: '2026-10-23', value: 3 });
    await api.settings.update({ theme: 'dark' });
    expect(offline.pending().map((p) => p.label.kind)).toEqual(['entry.create', 'habit.create', 'log.set', 'settings.patch']);
    expect(getSyncStatus().pending).toBe(4);
    expect(server.calls('/api/sync/op')).toHaveLength(0);

    server.mode = 'online';
    const drained = await offline.drain();
    expect(drained).toEqual({ remaining: 0, attention: 0 });
    const diary = server.diary(DANA);
    expect([...diary.entries.values()].map((e) => e.title)).toEqual(['E1 edited']);
    expect([...diary.habits.values()].map((x) => x.name)).toEqual(['Water']);
    expect([...diary.logs.values()].map((l) => l.value)).toEqual([3]);
    expect(diary.settings.theme).toBe('dark');
    expect(offline.serverIdOf(-1)).toBe(1);
    expect(offline.serverIdOf(h.id)).toBe(1);
    expect(offline.notes.list()).toEqual([]);
    expect(getSyncStatus()).toMatchObject({ pending: 0, attention: 0, halted: null });
    // Every operation was applied once, in the order they were queued.
    const kinds = server.calls('/api/sync/op').map((r) => (r.body as { kind: string }).kind);
    expect(kinds).toEqual(['entry.create', 'habit.create', 'log.set', 'settings.patch']);
    expect([...server.applied.values()].every((n) => n === 1)).toBe(true);
    expect((await onDisk()).outbox).toBe(0);
  });

  it('a lost response followed by a retry gives exactly one record', async () => {
    await bootDevice({ server, rememberMe: true, app: true });
    server.mode = 'down';
    await api.entries.create(entryInput('Once'));
    server.mode = 'online';
    server.dropOpResponses = 1;
    // The send is applied, its answer is lost; the probe says the server is there, so the retry follows at once.
    await offline.drain();
    expect(offline.pending()).toHaveLength(0);
    expect(server.diary(DANA).entries.size).toBe(1);
    const ops = server.calls('/api/sync/op');
    expect(ops).toHaveLength(2);
    expect(ops[0].body).toEqual(ops[1].body); // byte-identical retry
    expect(server.applied.get((ops[0].body as { opId: string }).opId)).toBe(1);
    expect(offline.serverIdOf(-1)).toBe(1);
    expect(offline.notes.list()).toEqual([]);
  });

  it('a timeout during a write gives one record', async () => {
    __setOpTimeoutForTests(150);
    await bootDevice({ server, rememberMe: true, app: true });
    server.mode = 'down';
    await api.entries.create(entryInput('Slow'));
    server.mode = 'online';
    server.hangOpResponses = 1;
    await offline.drain();
    expect(server.diary(DANA).entries.size).toBe(1);
    await offline.drain();
    expect(offline.pending()).toHaveLength(0);
    expect(server.diary(DANA).entries.size).toBe(1);
    expect(server.calls('/api/sync/op')).toHaveLength(2);
  });

  it('401 keeps the outbox and notes, wipes the cache, wrapped key, snapshot and binding', async () => {
    const { account } = await bootDevice({ server, rememberMe: true, app: true, keyVault: fakeKeyVault(), mirror: fakeMirror() });
    await waitFor(() => (offline.__engineForTests()?.cache.bytes ?? 0) > 0);
    expect(window.localStorage.getItem(BINDING_KEY)).toContain(DANA);
    server.mode = 'down';
    await api.entries.create(entryInput('Kept'));
    const before = await onDisk();
    expect(before).toMatchObject({ outbox: 1, wrappedKey: true, snapshot: true });
    expect(before.cache).toBeGreaterThan(0);
    server.revoke(account.token);
    server.mode = 'online';
    await offline.drain();
    await waitFor(() => !offline.isActive());
    const after = await onDisk();
    expect(after).toEqual({ outbox: 1, notes: 0, cache: 0, journal: 0, idmap: 0, wrappedKey: false, snapshot: false });
    expect(window.localStorage.getItem(BINDING_KEY)).toBeNull();
    expect(getSyncStatus().enabled).toBe(false);
  });

  it('423 pauses the replay until the session is unlocked', async () => {
    const { account } = await bootDevice({ server, rememberMe: true, app: true });
    server.mode = 'down';
    await api.entries.create(entryInput('Locked'));
    server.mode = 'online';
    server.lockedTokens.add(account.token);
    await offline.drain();
    expect(getSyncStatus()).toMatchObject({ halted: 'locked', pending: 1 });
    expect(server.diary(DANA).entries.size).toBe(0);
    server.lockedTokens.delete(account.token);
    offline.notifyUnlocked();
    await offline.drain();
    expect(getSyncStatus()).toMatchObject({ halted: null, pending: 0 });
    expect(server.diary(DANA).entries.size).toBe(1);
  });

  it('429 honours Retry-After and then continues by itself', async () => {
    await bootDevice({ server, rememberMe: true, app: true });
    server.mode = 'down';
    await api.entries.create(entryInput('Later'));
    server.mode = 'online';
    server.failNext({ status: 429, pathPrefix: '/api/sync/op', headers: { 'Retry-After': '1' } });
    await offline.drain();
    expect(offline.pending()).toHaveLength(1);
    await waitFor(() => server.diary(DANA).entries.size === 1, 4000);
    const ops = server.calls('/api/sync/op');
    expect(ops).toHaveLength(2);
    expect(ops[1].at - ops[0].at).toBeGreaterThanOrEqual(900);
  });

  it('507 makes the growing chain wait while a delete in another chain passes', async () => {
    const e0 = server.seedEntry(DANA, { title: 'Old' });
    await bootDevice({ server, rememberMe: true, app: true });
    await api.entries.get(e0.id); // shown: its version is the base of the delete
    server.mode = 'down';
    await api.entries.create(entryInput('Big'));
    await api.entries.remove(e0.id);
    server.mode = 'online';
    server.quotaFull = true;
    await offline.drain();
    expect(server.diary(DANA).entries.has(e0.id)).toBe(false);
    expect(offline.pending().map((p) => p.label.kind)).toEqual(['entry.create']);
    server.quotaFull = false;
    await offline.tryNow();
    await offline.drain();
    expect(offline.pending()).toHaveLength(0);
    expect([...server.diary(DANA).entries.values()].map((e) => e.title)).toEqual(['Big']);
  });

  it('400 turns the operation into a note and its dependants into blocked notes', async () => {
    await bootDevice({ server, rememberMe: true, app: true });
    server.mode = 'down';
    const h = await api.habits.create({ ...HABIT, name: 'x'.repeat(150) });
    await api.habits.log({ habitId: h.id, date: '2026-10-23', value: 1 });
    await api.entries.create(entryInput('Fine'));
    server.mode = 'online';
    await offline.drain();
    expect(offline.pending()).toHaveLength(0);
    const notes = offline.notes.list();
    expect(notes.map((n) => n.reason)).toEqual(['rejected', 'blocked']);
    expect(notes[0].message).toMatch(/name/);
    expect(notes[0].label.kind).toBe('habit.create');
    expect(notes[1].label.kind).toBe('log.set');
    expect(getSyncStatus().attention).toBe(2);
    expect(server.diary(DANA).entries.size).toBe(1);
    await offline.notes.dismiss(notes[0].id);
    expect(getSyncStatus().attention).toBe(1);
  });

  it('conflicts: lost, won (with the other version), gone and stale leave the right notes', async () => {
    const e7 = server.seedEntry(DANA, { title: 'Morning walk' }, '2026-10-20T08:00:00.000Z');
    const e8 = server.seedEntry(DANA, { title: 'Second' }, '2026-10-20T08:00:00.000Z');
    const e9 = server.seedEntry(DANA, { title: 'Third' }, '2026-10-20T08:00:00.000Z');
    await bootDevice({ server, rememberMe: true, app: true });
    for (const e of [e7, e8, e9]) await api.entries.get(e.id);
    server.mode = 'down';
    await api.entries.update(e7.id, entryInput('Mine 7'));
    await api.entries.update(e8.id, entryInput('Mine 8'));
    await api.entries.update(e9.id, entryInput('Mine 9'));
    // Another device: E7 changed AFTER ours (we lose), E8 changed BEFORE ours but after what we saw (we win), E9 deleted.
    const soon = new Date(Date.now() + 60_000).toISOString();
    server.editEntry(DANA, e7.id, { title: 'Other 7' }, soon);
    server.editEntry(DANA, e8.id, { title: 'Other 8' }, '2026-10-21T08:00:00.000Z');
    server.deleteEntry(DANA, e9.id);
    server.mode = 'online';
    await offline.drain();
    const notes = offline.notes.list();
    expect(notes.map((n) => n.reason).sort()).toEqual(['gone', 'lost', 'won']);
    const lost = notes.find((n) => n.reason === 'lost')!;
    expect(lost.mine?.title).toBe('Mine 7');
    expect((lost.other as { title: string }).title).toBe('Other 7');
    const won = notes.find((n) => n.reason === 'won')!;
    expect((won.other as { title: string }).title).toBe('Other 8');
    expect(server.diary(DANA).entries.get(e7.id)?.title).toBe('Other 7');
    expect(server.diary(DANA).entries.get(e8.id)?.title).toBe('Mine 8');
    expect(server.diary(DANA).entries.has(e9.id)).toBe(false);
    expect(notes.find((n) => n.reason === 'gone')?.mine?.title).toBe('Mine 9');

    // Stale: a restore on the server after the change was queued.
    server.mode = 'down';
    await api.entries.update(e7.id, entryInput('After restore'));
    server.restore(DANA);
    server.mode = 'online';
    await offline.drain();
    expect(offline.notes.list().map((n) => n.reason)).toContain('stale');
    expect(server.diary(DANA).entries.get(e7.id)?.title).toBe('Other 7');
    expect(offline.__engineForTests()?.epoch).toBe(server.epochOf(DANA));
  });

  it('base resolution at seal time: a successor of an acknowledged operation uses the version it produced', async () => {
    const e5 = server.seedEntry(DANA, { title: 'Five' }, '2026-10-20T08:00:00.000Z');
    const { engine } = await bootDevice({ server, rememberMe: true, app: true });
    await api.entries.get(e5.id);
    const first = await api.entries.update(e5.id, entryInput('Five v2'));
    expect(first.id).toBe(e5.id);
    const journal = engine.journal.all();
    expect(journal).toHaveLength(1);
    const producedAt = (journal[0].result.record as { updatedAt: string }).updatedAt;
    // A successor queued while the first was in flight: base `{ op: P }`, resolved when it is sealed.
    const q = {
      op: { v: 1 as const, account: DANA, opId: '22222222-2222-4222-8222-222222222222', editedAt: new Date().toISOString(), epoch: engine.epoch, kind: 'entry.update' as const, target: { id: e5.id }, payload: entryInput('Five v3') },
      baseOp: journal[0].opId,
      record: `i:${e5.id}`,
      chain: `entry:i:${e5.id}`,
      hint: { displayId: e5.id },
      queuedAt: Date.now(),
    };
    await engine.enqueue({ q, deps: [], idmap: [] });
    await offline.drain();
    const sent = server.calls('/api/sync/op').at(-1)!.body as { base?: string; opId: string };
    expect(sent.base).toBe(producedAt);
    const result = server.requests.length && engine.journal.get(sent.opId)?.result;
    expect(result && result.outcome).toBe('applied');
  });

  it('CORS / proxy trap: three failed sends while the probe succeeds mark the chain blocked; "Try now" clears it', async () => {
    await bootDevice({ server, rememberMe: true, app: true });
    server.mode = 'down';
    await api.entries.create(entryInput('Trapped'));
    server.mode = 'online';
    server.opNetworkErrors = 3;
    await offline.drain();
    expect(offline.pending()[0]?.state).toBe('blocked');
    expect(getSyncStatus().attention).toBe(1);
    await offline.tryNow();
    await offline.drain();
    expect(offline.pending()).toHaveLength(0);
    expect(server.diary(DANA).entries.size).toBe(1);
  });

  it("account switch: Dana's operations are never sent with Lior's token; her outbox stays in her database", async () => {
    const { idb } = await bootDevice({ server, rememberMe: true, app: true });
    server.mode = 'down';
    await api.entries.create(entryInput("Dana's"));
    server.mode = 'online';
    // Lior signs in on the same device.
    const lior = wireDevice({ server, userId: LIOR, token: 'tok-lior', rememberMe: false, app: true, idb });
    const started = await offline.start({ user: lior.account.user, rememberMe: false, token: 'tok-lior' });
    expect(started.enabled).toBe(true);
    expect(offline.activeUserId()).toBe(LIOR);
    await offline.drain();
    await flush();
    const sent = server.calls('/api/sync/op');
    expect(sent.filter((r) => r.token === 'tok-lior')).toHaveLength(0);
    expect((await onDisk(DANA)).outbox).toBe(1);
    expect(await offline.otherAccountsWithPending(LIOR)).toEqual([{ userId: DANA, count: 1 }]);
    // A hand-made operation of Dana's account with Lior's token is refused by the server.
    const err = await request('/api/sync/op', { method: 'POST', body: { v: 1, account: DANA, opId: '33333333-3333-4333-8333-333333333333', editedAt: new Date().toISOString(), epoch: server.epochOf(LIOR), kind: 'settings.patch', payload: { theme: 'dark' } } }).catch((e: unknown) => e);
    expect((err as { status: number }).status).toBe(409);
    expect(server.diary(DANA).entries.size).toBe(0);
  });

  it('single flight: two engines on one database send each operation once (in-process lock)', async () => {
    const { account } = wireDevice({ server, rememberMe: true, app: true });
    const tokenTag = await tokenTagOf(account.token);
    const a = await OfflineEngine.open({ userId: DANA, keys: await armKeys(aokBytes(await fetchSyncKey()), DANA), persistentCache: false, tokenTag, probe: async () => true });
    const b = await OfflineEngine.open({ userId: DANA, keys: await armKeys(aokBytes(await fetchSyncKey()), DANA), persistentCache: false, tokenTag, probe: async () => true });
    a.start();
    b.start();
    const clientId = '44444444-4444-4444-8444-444444444444';
    await a.enqueue({
      q: { op: { v: 1, account: DANA, opId: '55555555-5555-4555-8555-555555555555', editedAt: new Date().toISOString(), epoch: a.epoch, kind: 'entry.create', clientId, payload: entryInput('Once') }, record: `c:${clientId}`, chain: `entry:c:${clientId}`, localId: -1, queuedAt: Date.now() },
      deps: [],
      idmap: [{ localId: -1, kind: 'entry', clientId }],
    });
    a.replayer.kick();
    b.replayer.kick();
    await Promise.all([a.replayer.settle(), b.replayer.settle()]);
    expect(server.diary(DANA).entries.size).toBe(1);
    expect(server.applied.size).toBe(1);
    expect(await a.outbox.load()).toHaveLength(0);
    a.stop();
    b.stop();
  });
});

/** A `navigator.locks` stand-in: exclusive named locks, granted in order, one task after the request. */
function stubWebLocks() {
  const holders = new Map<string, Promise<void>>();
  let requests = 0;
  const locks = {
    async request(name: string, a: unknown, b?: unknown) {
      requests++;
      const cb = (typeof a === 'function' ? a : b) as (lock: { name: string } | null) => Promise<unknown>;
      const opts = (typeof a === 'object' && a !== null ? a : {}) as { ifAvailable?: boolean };
      await new Promise((r) => setTimeout(r, 0));
      if (opts.ifAvailable && holders.has(name)) return cb(null);
      while (holders.has(name)) await holders.get(name);
      let release!: () => void;
      holders.set(name, new Promise<void>((r) => (release = r)));
      try {
        return await cb({ name });
      } finally {
        holders.delete(name);
        release();
      }
    },
    async query() {
      return { held: [], pending: [] };
    },
  };
  return {
    install() {
      Object.defineProperty(navigator, 'locks', { value: locks, configurable: true });
    },
    uninstall() {
      delete (navigator as unknown as Record<string, unknown>).locks;
    },
    get requests() {
      return requests;
    },
    /** Another tab takes the lock; resolves with its release once it holds it. */
    async holdElsewhere(name: string): Promise<() => void> {
      let release!: () => void;
      const done = new Promise<void>((r) => (release = r));
      let granted!: () => void;
      const held = new Promise<void>((r) => (granted = r));
      void locks.request(name, async () => {
        granted();
        await done;
      });
      await held;
      return release;
    },
  };
}

/**
 * Runs `action` once, right after the first readwrite transaction of `engine.store` over exactly the
 * stores `scope` (sorted, comma-joined) has committed - before its caller's next step. Returns
 * whether it ran.
 */
function afterCommitOf(engine: OfflineEngine, scope: string, action: () => void): () => boolean {
  const store = engine.store as { tx: OfflineEngine['store']['tx'] };
  const origTx = store.tx.bind(engine.store);
  let ran = false;
  store.tx = (async (...args: Parameters<typeof origTx>) => {
    const out = await origTx(...args);
    if (!ran && args[1] === 'readwrite' && [...args[0]].sort().join() === scope) {
      ran = true;
      action();
    }
    return out;
  }) as typeof origTx;
  return () => ran;
}

describe('replayer fixes (verified findings)', () => {
  let server: FakeSyncServer;

  beforeEach(() => {
    server = new FakeSyncServer();
    __setOpTimeoutForTests(null);
  });

  afterEach(async () => {
    __setOpTimeoutForTests(null);
    await resetOfflineTestEnv();
  });

  it.each([
    ['a sign-out (offline.stop())', 'stop'],
    ['another tab closing the connection', 'close'],
  ] as const)('a 400 for a save whose page waits: %s right after the rejection is committed still tells the page, or leaves a note', async (_name, how) => {
    const { engine } = await bootDevice({ server, rememberMe: true, app: true });
    // Right after the rejection's transaction (outbox + notes) has committed, the row is gone from the outbox.
    const injected = afterCommitOf(engine, 'notes,outbox', () => (how === 'stop' ? offline.stop() : engine.store.close()));
    const answer = await api.entries.create(entryInput('x'.repeat(300))).then(
      (r) => ({ saved: r as Entry }),
      (err: unknown) => ({ error: err as { status?: number } }),
    );
    expect(injected()).toBe(true);
    const disk = await onDisk();
    expect(disk.outbox).toBe(0);
    expect(server.diary(DANA).entries.size).toBe(0);
    // Never silently lost: either the page heard "rejected" (the user still has the text in the form), or a note holds it.
    if ('saved' in answer) expect(disk.notes).toBe(1);
    else expect(answer.error.status).toBe(400);
  });

  it('a save the server applied, with the engine stopped right after the answer is committed, gives the page the server record', async () => {
    const { engine } = await bootDevice({ server, rememberMe: true, app: true });
    const injected = afterCommitOf(engine, 'idmap,journal,notes,outbox', () => offline.stop());
    const saved = await api.entries.create(entryInput('Applied'));
    expect(injected()).toBe(true);
    expect(server.diary(DANA).entries.size).toBe(1);
    // Not "saved on this device": the row is no longer on the device, the server has it.
    expect(isPendingRecord(saved)).toBe(false);
    expect(saved.id).toBe([...server.diary(DANA).entries.values()][0].id);
    expect((await onDisk()).outbox).toBe(0);
  });

  it('stale drops the id map: after a restore a local id no longer resolves to the record that reused its server id', async () => {
    await bootDevice({ server, rememberMe: true, app: true });
    server.mode = 'down';
    await api.entries.create(entryInput('A created offline'));
    server.mode = 'online';
    await offline.drain();
    expect(offline.serverIdOf(-1)).toBe(1);

    server.mode = 'down';
    await api.entries.update(-1, entryInput('A v2'));
    const d = await api.entries.create(entryInput('D still waiting'));
    expect(d.id).toBe(-2);
    // Another device restores a backup in which id 1 is a different entry, C.
    const a = server.diary(DANA).entries.get(1)!;
    const c: Entry = { ...a, title: 'C written by another device after the restore', updatedAt: '2026-10-22T08:00:00.000Z' };
    server.restore(DANA, { entries: [c] });
    server.mode = 'online';
    await offline.drain();

    expect(offline.notes.list().map((n) => n.reason)).toContain('stale');
    expect(offline.serverIdOf(-1)).toBeNull();
    await expect(api.entries.get(-1)).rejects.toMatchObject({ status: 404 });
    await expect(api.entries.update(-1, entryInput('A v3'))).rejects.toMatchObject({ status: 404 });
    await offline.drain();
    expect(server.diary(DANA).entries.get(1)?.title).toBe('C written by another device after the restore');
    // The create that was still waiting kept its local id and was applied after the restore.
    const dId = offline.serverIdOf(-2);
    expect(dId).not.toBeNull();
    expect(server.diary(DANA).entries.get(dId!)?.title).toBe('D still waiting');
    // The journal of results from before the restore is gone too (a synthesised view must not apply them).
    expect(offline.__engineForTests()!.journal.all().map((j) => j.queued.op.kind)).toEqual(['entry.create']);
    expect((offline.__engineForTests()!.journal.all()[0].result.record as Entry).title).toBe('D still waiting');
  });

  it('settings: a key that lost inside an "applied" patch leaves a note for that key', async () => {
    await bootDevice({ server, rememberMe: true, app: true });
    await api.settings.get(); // shown: the base is known
    server.mode = 'down';
    await api.settings.update({ theme: 'dark', fontScale: 1.25 });
    // Another device changed the theme LATER; fontScale is untouched there.
    server.setSetting(DANA, 'theme', 'light', new Date(Date.now() + 60_000).toISOString());
    server.mode = 'online';
    await offline.drain();
    const op = server.calls('/api/sync/op').at(-1)!.body as { opId: string };
    const result = offline.__engineForTests()!.journal.get(op.opId)?.result;
    expect(result).toMatchObject({ outcome: 'applied', keys: { theme: 'conflict-lost', fontScale: 'applied' } });
    const notes = offline.notes.list();
    expect(notes).toHaveLength(1);
    expect(notes[0]).toMatchObject({ reason: 'otherLost', label: { kind: 'settings.patch', settingKeys: ['theme'] } });
    expect(getSyncStatus().attention).toBe(1);
    expect(server.diary(DANA).settings).toMatchObject({ theme: 'light', fontScale: 1.25 });
  });

  it('settings: a "conflict-won" patch reports the key that lost separately from the key that won', async () => {
    await bootDevice({ server, rememberMe: true, app: true });
    await api.settings.get();
    server.mode = 'down';
    await api.settings.update({ theme: 'dark', fontScale: 1.25 });
    server.setSetting(DANA, 'fontScale', 1.5, '2026-10-21T08:00:00.000Z'); // earlier than our edit: ours wins
    server.setSetting(DANA, 'theme', 'light', new Date(Date.now() + 60_000).toISOString()); // later: ours loses
    server.mode = 'online';
    await offline.drain();
    const op = server.calls('/api/sync/op').at(-1)!.body as { opId: string };
    expect(offline.__engineForTests()!.journal.get(op.opId)?.result).toMatchObject({ outcome: 'conflict-won', keys: { theme: 'conflict-lost', fontScale: 'conflict-won' } });
    const notes = offline.notes.list();
    expect(notes.map((n) => [n.reason, n.label.settingKeys])).toEqual([
      ['otherLost', ['theme']],
      ['otherWon', ['fontScale']],
    ]);
    expect(notes[1].other).toEqual({ fontScale: 1.5 });
    expect(server.diary(DANA).settings).toMatchObject({ theme: 'light', fontScale: 1.25 });
  });

  it('Web Locks: while another tab holds the outbox lock this tab waits once instead of re-requesting, then drains', async () => {
    const stub = stubWebLocks();
    stub.install();
    try {
      await bootDevice({ server, rememberMe: true, app: true, probe: async () => server.mode === 'online' });
      const engine = offline.__engineForTests()!;
      await engine.replayer.settle();
      server.mode = 'down';
      await api.entries.list().catch(() => undefined);
      await api.entries.create(entryInput('Behind the other tab'));
      await engine.replayer.settle();
      const release = await stub.holdElsewhere(`ypd-outbox-${DANA}`);
      const before = stub.requests;
      server.mode = 'online';
      await engine.connectivity.probeNow('test', true); // the reconnect kicks the replayer: it queues behind the other tab
      for (let i = 0; i < 5; i++) engine.replayer.kick();
      await new Promise((r) => setTimeout(r, 300));
      expect(stub.requests - before).toBeLessThanOrEqual(1);
      expect(server.diary(DANA).entries.size).toBe(0);
      release();
      await engine.replayer.settle();
      expect(server.diary(DANA).entries.size).toBe(1);
      expect(stub.requests - before).toBeLessThanOrEqual(3);
    } finally {
      stub.uninstall();
    }
  });

  it('a reconnect noticed by an ordinary request (no probe) starts the upload; the bar does not stay on "Uploading"', async () => {
    // The probe never succeeds: only the ordinary request can notice the server is back.
    await bootDevice({ server, rememberMe: true, app: true, probe: async () => false });
    server.mode = 'down';
    await api.entries.list().catch(() => undefined);
    await api.entries.create(entryInput('Uploaded after me()'));
    await waitFor(() => getSyncStatus().showOffline);
    server.mode = 'online';
    await api.auth.me();
    await waitFor(() => server.diary(DANA).entries.size === 1, 3000);
    await waitFor(() => getSyncStatus().phase === 'online' && getSyncStatus().pending === 0, 3000);
    expect(server.calls('/api/sync/op').length).toBe(1);
  });

  it('a halted replayer never leaves the bar on "Uploading" after a reconnect', async () => {
    const { account } = await bootDevice({ server, rememberMe: true, app: true, probe: async () => false });
    server.mode = 'down';
    await api.entries.list().catch(() => undefined);
    await api.entries.create(entryInput('Locked session'));
    server.mode = 'online';
    server.lockedTokens.add(account.token);
    await api.auth.me(); // the reconnect kicks the replayer: 423, halted 'locked'
    await waitFor(() => getSyncStatus().halted === 'locked', 3000);
    // The connection drops and returns again while the replay is halted.
    server.mode = 'down';
    await api.entries.list().catch(() => undefined);
    server.mode = 'online';
    await api.auth.me();
    await waitFor(() => getSyncStatus().phase === 'online', 3000);
    expect(getSyncStatus()).toMatchObject({ halted: 'locked', pending: 1 });
  });
});

/**
 * A native mirror whose `remove` never answers while `hang` is set. `release()` lets every call that
 * hung go on (the test's end: the replay loop holds the account's lock until its step is through).
 */
function hangingRemoveMirror() {
  const mirror = fakeMirror();
  const realRemove = mirror.remove.bind(mirror);
  const hung: Array<() => void> = [];
  let hang = false;
  mirror.remove = (userId: string, name: string) => {
    if (!hang) return realRemove(userId, name);
    return new Promise<void>((resolve) => hung.push(() => void realRemove(userId, name).then(resolve)));
  };
  return {
    mirror,
    hangFromNow: () => {
      hang = true;
    },
    hungCalls: () => hung.length,
    release: () => {
      hang = false;
      for (const go of hung.splice(0)) go();
    },
  };
}

/** The page's answer, or 'none' when it has not come after `ms`. */
async function answerWithin<T>(p: Promise<T>, ms: number): Promise<{ value: T } | { error: unknown } | 'none'> {
  let timer: ReturnType<typeof setTimeout> | null = null;
  try {
    return await Promise.race([
      p.then(
        (value) => ({ value }),
        (error: unknown) => ({ error }),
      ),
      new Promise<'none'>((r) => {
        timer = setTimeout(() => r('none'), ms);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

describe('a claimed page hears its answer within a bound (section 4.8 "A rejection while its page waits")', () => {
  let server: FakeSyncServer;

  beforeEach(() => {
    server = new FakeSyncServer();
    __setOpTimeoutForTests(null);
  });

  afterEach(async () => {
    __setOpTimeoutForTests(null);
    await resetOfflineTestEnv();
  });

  it('the bound is not longer than the page\'s own window', () => {
    expect(CLAIMED_ANSWER_MS).toBeGreaterThan(0);
    expect(CLAIMED_ANSWER_MS).toBeLessThanOrEqual(ONLINE_CONFIRM_MS);
  });

  it('a 400 whose mirror.remove never answers: the page hears "rejected" within the bound, the row is out of the outbox, no note', async () => {
    const m = hangingRemoveMirror();
    await bootDevice({ server, rememberMe: true, app: true, mirror: m.mirror });
    m.hangFromNow();
    try {
      const t0 = Date.now();
      const answer = await answerWithin(api.entries.create(entryInput('x'.repeat(300))), ONLINE_CONFIRM_MS + CLAIMED_ANSWER_MS + 2000);
      const elapsed = Date.now() - t0;
      expect(answer).not.toBe('none');
      expect(answer).toMatchObject({ error: { status: 400 } });
      expect(elapsed).toBeLessThan(ONLINE_CONFIRM_MS + CLAIMED_ANSWER_MS + 1000);
      expect(m.hungCalls()).toBe(1); // the native remove of the operation's file is still under way
      const disk = await onDisk();
      expect(disk.outbox).toBe(0);
      expect(disk.notes).toBe(0); // the page holds the text (the form): no note
      expect(server.diary(DANA).entries.size).toBe(0);
    } finally {
      m.release();
    }
    await offline.drain();
    expect(offline.notes.list()).toEqual([]);
    expect(offline.pending()).toEqual([]);
  }, 20000);

  it('an applied save whose mirror.remove never answers: the page gets the server\'s record within the bound', async () => {
    const m = hangingRemoveMirror();
    await bootDevice({ server, rememberMe: true, app: true, mirror: m.mirror });
    m.hangFromNow();
    try {
      const t0 = Date.now();
      const answer = await answerWithin(api.entries.create(entryInput('Applied, mirror slow')), ONLINE_CONFIRM_MS + CLAIMED_ANSWER_MS + 2000);
      const elapsed = Date.now() - t0;
      expect(answer).not.toBe('none');
      expect(answer).toHaveProperty('value');
      const saved = (answer as { value: Entry }).value;
      expect(elapsed).toBeLessThan(ONLINE_CONFIRM_MS + CLAIMED_ANSWER_MS + 1000);
      expect(m.hungCalls()).toBe(1);
      // Not "saved on this device": the row is no longer on the device, the server has it.
      expect(isPendingRecord(saved)).toBe(false);
      expect(saved.id).toBe([...server.diary(DANA).entries.values()][0].id);
      expect((await onDisk()).outbox).toBe(0);
    } finally {
      m.release();
    }
    await offline.drain();
    expect(server.diary(DANA).entries.size).toBe(1);
  }, 20000);

  it('stop() while the claimed page waits for the bound: the page still hears the committed answer, and a bound that runs out after stop() changes nothing', async () => {
    const m = hangingRemoveMirror();
    await bootDevice({ server, rememberMe: true, app: true, mirror: m.mirror });
    m.hangFromNow();
    try {
      const pending = api.entries.create(entryInput('y'.repeat(300)));
      await waitFor(() => m.hungCalls() === 1, 4000);
      await offline.stop();
      const answer = await answerWithin(pending, CLAIMED_ANSWER_MS + 2000);
      expect(answer).toMatchObject({ error: { status: 400 } });
      expect((await onDisk()).outbox).toBe(0);
      expect((await onDisk()).notes).toBe(0);
    } finally {
      m.release();
    }
    await flush();
  }, 20000);
});

describe('a note made from an operation carries that operation\'s row id (section 4.8 "The end of a sign-out")', () => {
  let server: FakeSyncServer;

  beforeEach(() => {
    server = new FakeSyncServer();
    __setOpTimeoutForTests(null);
  });

  afterEach(async () => {
    __setOpTimeoutForTests(null);
    await resetOfflineTestEnv();
  });

  /** The note rows on disk (no key: the plaintext fields only). */
  async function noteRowsOnDisk(): Promise<Array<{ id: number; rid: string }>> {
    const { store } = await openAccountStore(DANA);
    const rows = await store.tx(['notes'], 'readonly', (t) => t.getAll('notes'));
    store.close();
    return rows.map((r) => ({ id: r.id!, rid: r.rid }));
  }

  it('two notes of one operation share its row id and both survive the save, a reload and a recovery from the mirror', async () => {
    const mirror = fakeMirror();
    const keyVault = fakeKeyVault();
    const { idb, account } = await bootDevice({ server, rememberMe: true, app: true, mirror, keyVault });
    await api.settings.get();
    server.mode = 'down';
    await api.settings.update({ theme: 'dark', fontScale: 1.25 });
    const opRid = (await offline.changesAtRest(DANA))!.operations[0];
    server.setSetting(DANA, 'fontScale', 1.5, '2026-10-21T08:00:00.000Z'); // earlier than our edit: ours wins
    server.setSetting(DANA, 'theme', 'light', new Date(Date.now() + 60_000).toISOString()); // later: ours loses
    server.mode = 'online';
    await offline.drain();
    const reasons = () => offline.notes.list().map((n) => [n.reason, n.label.settingKeys]);
    const expected = [
      ['otherLost', ['theme']],
      ['otherWon', ['fontScale']],
    ];
    expect(reasons()).toEqual(expected);

    // The save: two rows, two ids, one row id - the operation's (the format at rest is unchanged).
    const rows = await noteRowsOnDisk();
    expect(rows).toHaveLength(2);
    expect(new Set(rows.map((r) => r.id)).size).toBe(2);
    expect(rows.map((r) => r.rid)).toEqual([opRid, opRid]);
    const noteFiles = () => [...(mirror.files.get(DANA)?.keys() ?? [])].filter((n) => n.endsWith('.note')).sort();
    expect(noteFiles()).toEqual(rows.map((r) => `${r.id}-${opRid}.note`).sort());
    expect(noteFiles().every((n) => MIRROR_NAME_RE.test(n))).toBe(true);
    expect(await offline.changesAtRest(DANA)).toEqual({ operations: [], notes: [opRid, opRid] });

    // A reload of the app: both notes decrypt; the orphan cleanup keeps both mirror copies.
    await offline.__resetForTests();
    await bootDevice({ server, rememberMe: true, app: true, mirror, keyVault, idb });
    expect(reasons()).toEqual(expected);
    expect(noteFiles()).toHaveLength(2);

    // IndexedDB is evicted: both notes come back from the mirror.
    await offline.__resetForTests();
    const evicted = freshIndexedDb();
    wireDevice({ server, rememberMe: true, app: true, mirror, keyVault, idb: evicted, token: account.token });
    expect(await offline.start({ user: account.user, rememberMe: true, token: account.token })).toMatchObject({ enabled: true });
    expect(reasons()).toEqual(expected);
    expect((await noteRowsOnDisk()).map((r) => r.rid)).toEqual([opRid, opRid]);
    expect(noteFiles()).toHaveLength(2);
  }, 30000);

  it('a 400 with no page waiting: the rejection note and the blocked note carry the row ids of their operations; a note that no operation made keeps a random one', async () => {
    await bootDevice({ server });
    server.mode = 'down';
    offline.__engineForTests()!.connectivity.noteFailure();
    const h = await api.habits.create({ ...HABIT, name: 'x'.repeat(150) });
    await api.habits.log({ habitId: h.id, date: '2026-10-23', value: 1 });
    const ops = (await offline.changesAtRest(DANA))!.operations;
    expect(ops).toHaveLength(2);
    server.mode = 'online';
    await offline.drain();
    expect(offline.notes.list().map((n) => n.reason)).toEqual(['rejected', 'blocked']);
    expect(await offline.changesAtRest(DANA)).toEqual({ operations: [], notes: ops });
    // A note that no operation made (`Notes.add`) keeps a random row id of its own.
    await offline.__engineForTests()!.notes.add([{ reason: 'rejected', label: { kind: 'entry.delete' }, op: { kind: 'entry.delete' }, message: 'x' } as never]);
    const own = (await offline.changesAtRest(DANA))!.notes.filter((rid) => !ops.includes(rid));
    expect(own).toHaveLength(1);
    expect(own[0]).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  }, 30000);
});

describe('a full wipe fences the mirror: a native call that answers after it writes no copy (section 5.5)', () => {
  let server: FakeSyncServer;

  beforeEach(() => {
    server = new FakeSyncServer();
    __setOpTimeoutForTests(null);
  });

  afterEach(async () => {
    __setOpTimeoutForTests(null);
    await resetOfflineTestEnv();
  });

  const filesOf = (mirror: ReturnType<typeof fakeMirror>, userId = DANA) => [...(mirror.files.get(userId)?.keys() ?? [])].sort();

  /** A change saved offline that the server will reject (400) with no page waiting: the replayer makes a rejection note of it. */
  async function rejectedLater(): Promise<void> {
    server.mode = 'down';
    offline.__engineForTests()!.connectivity.noteFailure();
    const saved = await api.entries.create(entryInput('z'.repeat(300)));
    expect(isPendingRecord(saved)).toBe(true); // "saved on this device": no page waits for the upload
    server.mode = 'online';
  }

  it('a 400 whose native mirror.remove answers after the wipe: the rejection note is not written to the mirror, and the next sign-in shows nothing', async () => {
    const m = hangingRemoveMirror();
    const keyVault = fakeKeyVault();
    const { idb } = await bootDevice({ server, rememberMe: true, app: true, mirror: m.mirror, keyVault });
    await rejectedLater();
    m.hangFromNow();
    void offline.tryNow();
    await waitFor(() => m.hungCalls() === 1, 6000); // reject() committed: the outbox row is gone, the note row written
    await offline.wipeAccount(DANA); // "Delete them and sign out" while that native call is under way
    expect(filesOf(m.mirror)).toEqual([]);
    m.release(); // the native remove answers now; the replayer goes on to the note's mirror copy
    await flush(20);
    await new Promise((r) => setTimeout(r, 200));
    expect(filesOf(m.mirror)).toEqual([]);
    expect(m.mirror.calls.filter((c) => c.startsWith('put ') && c.endsWith('.note'))).toEqual([]);

    // The next sign-in of the account: a new database, nothing in the mirror to recover.
    await offline.__resetForTests();
    await bootDevice({ server, rememberMe: true, app: true, mirror: m.mirror, keyVault, idb });
    expect(offline.notes.list()).toEqual([]);
    expect(offline.pending()).toEqual([]);
    expect(await offline.changesAtRest(DANA)).toEqual({ operations: [], notes: [] });
  }, 30000);

  it('a mirror put that was already under way when the wipe ran and lands after its clear is removed again', async () => {
    const mirror = fakeMirror();
    const realPut = mirror.put.bind(mirror);
    const held: Array<() => void> = [];
    let hold = false;
    mirror.put = (userId, name, bytes) => {
      if (!hold) return realPut(userId, name, bytes);
      return new Promise<void>((resolve) => held.push(() => void realPut(userId, name, bytes).then(resolve)));
    };
    await bootDevice({ server, rememberMe: true, app: true, mirror, keyVault: fakeKeyVault() });
    server.mode = 'down';
    offline.__engineForTests()!.connectivity.noteFailure();
    hold = true;
    const save = api.entries.create(entryInput('Under way when the wipe ran'));
    await waitFor(() => held.length === 1, 4000); // the outbox row committed, its native put not answered yet
    await offline.wipeAccount(DANA);
    hold = false;
    for (const go of held.splice(0)) go(); // the native put lands after the wipe's clear
    await save.catch(() => undefined);
    await flush(20);
    expect(filesOf(mirror)).toEqual([]);
  }, 20000);

  it('a sign-out that keeps the changes is not a wipe: a note made while the native call was under way is still mirrored', async () => {
    const m = hangingRemoveMirror();
    await bootDevice({ server, rememberMe: true, app: true, mirror: m.mirror, keyVault: fakeKeyVault() });
    await rejectedLater();
    m.hangFromNow();
    void offline.tryNow();
    await waitFor(() => m.hungCalls() === 1, 6000);
    await offline.stop();
    m.release();
    await waitFor(() => filesOf(m.mirror).some((n) => n.endsWith('.note')), 4000);
    expect(filesOf(m.mirror).filter((n) => n.endsWith('.op'))).toEqual([]);
    expect((await onDisk()).notes).toBe(1);
  }, 20000);
});

// ---------------------------------------------------------------------------
// Calendar events (the engine package of the calendar events feature)
// ---------------------------------------------------------------------------

function eventInput(name: string, over: Partial<CalendarEventInput> = {}): CalendarEventInput {
  return { date: '2026-10-23', name, description: `${name} - לא לשכוח את הכרטיס 🦷`, startTime: '09:30', endTime: '10:00', reminder: '1h', ...over };
}

/** The kinds of the operations the fake server received, in order. */
function sentKinds(server: FakeSyncServer): string[] {
  return server.calls('/api/sync/op').map((r) => (r.body as { kind: string }).kind);
}

describe('calendar events: written without a connection, uploaded later', () => {
  let server: FakeSyncServer;

  beforeEach(() => {
    server = new FakeSyncServer();
    __setOpTimeoutForTests(null);
  });

  afterEach(async () => {
    __setOpTimeoutForTests(null);
    await resetOfflineTestEnv();
  });

  it('create, edit, edit again offline: shown at once with a local id, uploaded as ONE create; the local id becomes the server id and keeps working', async () => {
    await bootDevice({ server, rememberMe: true, app: true, mirror: fakeMirror(), keyVault: fakeKeyVault() });
    server.mode = 'down';
    const created = await api.calendar.createEvent(eventInput('Dentist', { description: '  Bring the card  ' }));
    expect(created.id).toBe(-1);
    expect(isPendingRecord(created)).toBe(true);
    // Shown as the server will store it: trimmed, the defaults filled in.
    expect(created).toMatchObject({ date: '2026-10-23', name: 'Dentist', description: 'Bring the card', startTime: '09:30', endTime: '10:00', reminder: '1h' });
    expect(typeof created.createdAt).toBe('string');
    expect(created.updatedAt).toBe(created.createdAt);

    const edited = await api.calendar.updateEvent(-1, eventInput('Dentist', { startTime: '11:00', endTime: null, reminder: '1d' }));
    expect(edited).toMatchObject({ id: -1, startTime: '11:00', endTime: null, reminder: '1d', createdAt: created.createdAt });
    expect(isPendingRecord(edited)).toBe(true);
    const again = await api.calendar.updateEvent(-1, eventInput('Dentist, Dr Cohen', { date: '2026-10-24', startTime: '11:00', endTime: '11:30', reminder: 'none' }));
    expect(again).toMatchObject({ id: -1, name: 'Dentist, Dr Cohen', date: '2026-10-24' });
    expect(offline.pending().map((p) => p.label)).toEqual([{ kind: 'calEvent.create', title: 'Dentist, Dr Cohen', date: '2026-10-24' }]);
    expect(offline.hasPending('calEvent', -1)).toBe(true);
    expect(offline.hasPending('entry', -1)).toBe(false);
    expect(getSyncStatus().pending).toBe(1);
    expect(server.calls('/api/sync/op')).toHaveLength(0);

    server.mode = 'online';
    expect(await offline.drain()).toEqual({ remaining: 0, attention: 0 });
    const stored = [...server.diary(DANA).calEvents.values()];
    expect(stored).toHaveLength(1);
    expect(stored[0]).toMatchObject({ name: 'Dentist, Dr Cohen', date: '2026-10-24', description: `Dentist, Dr Cohen - לא לשכוח את הכרטיס 🦷`, startTime: '11:00', endTime: '11:30', reminder: 'none' });
    expect(sentKinds(server)).toEqual(['calEvent.create']);
    expect([...server.applied.values()]).toEqual([1]);
    expect(offline.serverIdOf(-1)).toBe(stored[0].id);
    expect(offline.__engineForTests()!.idmap.byServerId('calEvent', stored[0].id)?.localId).toBe(-1);
    expect(offline.__engineForTests()!.idmap.byServerId('entry', stored[0].id)).toBeUndefined();
    expect(offline.hasPending('calEvent', -1)).toBe(false);

    // The page still holds -1: an edit and a delete by the local id reach the server's record, with the base the device showed.
    const online = await api.calendar.updateEvent(-1, eventInput('Dentist at noon', { date: '2026-10-24', startTime: '12:00', endTime: '12:30' }));
    expect(online.id).toBe(stored[0].id);
    expect(isPendingRecord(online)).toBe(false);
    await offline.drain();
    expect(server.diary(DANA).calEvents.get(stored[0].id)?.name).toBe('Dentist at noon');
    const update = server.calls('/api/sync/op').at(-1)!.body as { kind: string; target: unknown };
    expect(update).toMatchObject({ kind: 'calEvent.update', target: { id: stored[0].id } });
    await api.calendar.removeEvent(-1);
    await offline.drain();
    expect(server.diary(DANA).calEvents.size).toBe(0);
    expect(offline.__engineForTests()!.journal.all().map((j) => j.result.outcome)).toEqual(['applied', 'applied', 'applied']);
    expect(offline.notes.list()).toEqual([]);
  }, 20000);

  it('a create followed by a delete uploads nothing; a create whose answer was lost is uploaded once (its client id)', async () => {
    await bootDevice({ server, rememberMe: true, app: true });
    server.mode = 'down';
    const gone = await api.calendar.createEvent(eventInput('Never mind'));
    await api.calendar.removeEvent(gone.id);
    expect(offline.pending()).toEqual([]);
    expect(offline.hasPending('calEvent', gone.id)).toBe(false);
    await api.calendar.createEvent(eventInput('Once'));
    server.mode = 'online';
    server.dropOpResponses = 1;
    await offline.drain();
    expect(offline.pending()).toHaveLength(0);
    expect([...server.diary(DANA).calEvents.values()].map((e) => e.name)).toEqual(['Once']);
    const ops = server.calls('/api/sync/op');
    expect(ops).toHaveLength(2);
    expect(ops[0].body).toEqual(ops[1].body); // byte-identical retry
    expect(server.applied.get((ops[0].body as { opId: string }).opId)).toBe(1);
    expect(offline.__engineForTests()!.journal.all().map((j) => j.result.outcome)).toEqual(['unchanged']);
    expect(offline.notes.list()).toEqual([]);
  });

  it('event 7 and entry 7 are different records everywhere: the id map, the pending marks, the uploads, the notes', async () => {
    const old = '2026-10-20T08:00:00.000Z';
    for (let i = 0; i < 7; i++) {
      server.seedEntry(DANA, { title: `Entry ${i + 1}` }, old);
      server.seedCalEvent(DANA, { name: `Event ${i + 1}` }, old);
    }
    await bootDevice({ server, rememberMe: true, app: true });
    await api.entries.get(7);
    expect((await api.calendar.events('2026-10-01', '2026-10-31')).map((e) => e.id)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    server.mode = 'down';
    await api.calendar.updateEvent(7, eventInput('Event seven, mine'));
    expect(offline.hasPending('calEvent', 7)).toBe(true);
    expect(offline.hasPending('entry', 7)).toBe(false);
    expect(offline.hasPending('habit', 7)).toBe(false);
    await api.entries.update(7, entryInput('Entry seven, mine'));
    expect(offline.hasPending('entry', 7)).toBe(true);
    // Two chains: neither change is merged into the other.
    expect(offline.pending().map((p) => p.label.kind)).toEqual(['calEvent.update', 'entry.update']);
    // A new entry and a new event offline: -1 and -2, each in its own kind.
    const entry = await api.entries.create(entryInput('New entry'));
    const event = await api.calendar.createEvent(eventInput('New event'));
    expect([entry.id, event.id]).toEqual([-1, -2]);
    // Another device changes both 7s after us: both changes lose, each against its own record.
    const later = new Date(Date.now() + 60_000).toISOString();
    server.editEntry(DANA, 7, { title: 'Entry seven, other' }, later);
    server.editCalEvent(DANA, 7, { name: 'Event seven, other' }, later);
    server.mode = 'online';
    await offline.drain();

    const e = offline.__engineForTests()!;
    // Both creates got the server id 8 (one counter per table): two rows of the id map, never one.
    expect(server.diary(DANA).entries.get(8)?.title).toBe('New entry');
    expect(server.diary(DANA).calEvents.get(8)?.name).toBe('New event');
    expect(e.idmap.byServerId('entry', 8)?.localId).toBe(-1);
    expect(e.idmap.byServerId('calEvent', 8)?.localId).toBe(-2);
    expect([offline.serverIdOf(-1), offline.serverIdOf(-2)]).toEqual([8, 8]);
    expect(e.idmap.displayId('calEvent', e.idmap.recordKey('calEvent', -2)!)).toBe(8);
    expect(e.idmap.displayId('entry', e.idmap.recordKey('calEvent', -2)!)).toBeNull();

    const notes = offline.notes.list();
    expect(notes.map((n) => [n.label.kind, n.reason])).toEqual([
      ['calEvent.update', 'lost'],
      ['entry.update', 'lost'],
    ]);
    const [eventNote, entryNote] = notes;
    expect(noteRecordKind(eventNote)).toBe('calEvent');
    expect(noteRecordId(eventNote)).toBe(7);
    expect(noteRecordKind(entryNote)).toBe('entry');
    expect(noteRecordId(entryNote)).toBe(7);
    expect(eventNote.mine).toBeNull();
    expect(eventNote.mineCalEvent).toMatchObject({ id: 7, name: 'Event seven, mine' });
    expect((eventNote.other as { name: string }).name).toBe('Event seven, other');
    expect(entryNote.mine).toMatchObject({ id: 7, title: 'Entry seven, mine' });

    // Edits by the local ids after the upload reach the right record of the right kind.
    server.mode = 'down';
    await api.entries.update(-1, entryInput('New entry, edited'));
    await api.calendar.updateEvent(-2, eventInput('New event, edited'));
    expect(offline.hasPending('entry', -1)).toBe(true);
    expect(offline.hasPending('calEvent', -1)).toBe(false);
    expect(offline.hasPending('calEvent', -2)).toBe(true);
    server.mode = 'online';
    await offline.drain();
    expect(server.diary(DANA).entries.get(8)?.title).toBe('New entry, edited');
    expect(server.diary(DANA).calEvents.get(8)?.name).toBe('New event, edited');
    expect(server.diary(DANA).entries.get(7)?.title).toBe('Entry seven, other');
    expect(server.diary(DANA).calEvents.get(7)?.name).toBe('Event seven, other');
  }, 30000);

  it('habit 7 and entry 7 are different records for the pending marks: a waiting habit change (or log) never marks entry 7, and a waiting entry change never marks habit 7', async () => {
    const old = '2026-10-20T08:00:00.000Z';
    for (let i = 0; i < 7; i++) {
      server.seedEntry(DANA, { title: `Entry ${i + 1}` }, old);
      server.seedHabit(DANA, { name: `Habit ${i + 1}` }, old);
    }
    await bootDevice({ server, rememberMe: true, app: true });
    await api.entries.get(7);
    expect((await api.habits.list()).map((h) => h.id)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    server.mode = 'down';
    // A habit log alone: the habit waits, entry 7 does not.
    await api.habits.log({ habitId: 7, date: '2026-10-23', value: 3 });
    expect(offline.hasPending('habit', 7)).toBe(true);
    expect(offline.hasPending('entry', 7)).toBe(false);
    // A change of habit 7 itself: the same.
    await api.habits.update(7, { ...HABIT, name: 'Habit seven, mine' });
    expect(offline.pending().map((p) => p.label.kind)).toEqual(['log.set', 'habit.update']);
    expect(offline.hasPending('habit', 7)).toBe(true);
    expect(offline.hasPending('entry', 7)).toBe(false);
    expect(offline.hasPending('calEvent', 7)).toBe(false);
    // A change of entry 7: now the entry waits too.
    await api.entries.update(7, entryInput('Entry seven, mine'));
    expect(offline.hasPending('entry', 7)).toBe(true);
    expect(offline.hasPending('habit', 7)).toBe(true);
    server.mode = 'online';
    await offline.drain();
    expect(offline.hasPending('entry', 7)).toBe(false);
    expect(offline.hasPending('habit', 7)).toBe(false);
  }, 30000);

  it('an entry change alone leaves habit 7 unmarked', async () => {
    const old = '2026-10-20T08:00:00.000Z';
    for (let i = 0; i < 7; i++) {
      server.seedEntry(DANA, { title: `Entry ${i + 1}` }, old);
      server.seedHabit(DANA, { name: `Habit ${i + 1}` }, old);
    }
    await bootDevice({ server, rememberMe: true, app: true });
    await api.entries.get(7);
    await api.habits.list();
    server.mode = 'down';
    await api.entries.update(7, entryInput('Entry seven, mine'));
    expect(offline.pending().map((p) => p.label.kind)).toEqual(['entry.update']);
    expect(offline.hasPending('entry', 7)).toBe(true);
    expect(offline.hasPending('habit', 7)).toBe(false);
    expect(offline.hasPending('calEvent', 7)).toBe(false);
  }, 30000);

  it('every outcome of an event upload leaves the entry kinds\' note, and each keeps the person\'s text reachable through "Copy text"', async () => {
    const old = '2026-10-20T08:00:00.000Z';
    const names = ['Lost', 'Won', 'Gone', 'DeleteLost', 'DeleteWon', 'Stale'];
    const seeded = names.map((n) => server.seedCalEvent(DANA, { name: `${n} (as seen)` }, old));
    await bootDevice({ server, rememberMe: true, app: true });
    await api.calendar.events('2026-10-01', '2026-10-31'); // shown: the bases are known
    const [lost, won, gone, deleteLost, deleteWon, stale] = seeded;
    server.mode = 'down';
    await api.calendar.updateEvent(lost.id, eventInput('Lost, mine', { reminder: '1w' }));
    await api.calendar.updateEvent(won.id, eventInput('Won, mine'));
    await api.calendar.updateEvent(gone.id, eventInput('Gone, mine', { endTime: null }));
    await api.calendar.removeEvent(deleteLost.id);
    await api.calendar.removeEvent(deleteWon.id);
    // Another device: changes after ours (we lose), before ours but after what we saw (we win), deletes.
    const later = new Date(Date.now() + 60_000).toISOString();
    const earlier = '2026-10-21T08:00:00.000Z';
    server.editCalEvent(DANA, lost.id, { name: 'Lost, other' }, later);
    server.editCalEvent(DANA, won.id, { name: 'Won, other' }, earlier);
    server.deleteCalEvent(DANA, gone.id);
    server.editCalEvent(DANA, deleteLost.id, { name: 'DeleteLost, other' }, later);
    server.editCalEvent(DANA, deleteWon.id, { name: 'DeleteWon, other' }, earlier);
    server.mode = 'online';
    await offline.drain();
    // A restore on the server after the next change was queued.
    server.mode = 'down';
    await api.calendar.updateEvent(stale.id, eventInput('Stale, mine'));
    server.restore(DANA);
    server.mode = 'online';
    await offline.drain();

    const d = server.diary(DANA).calEvents;
    expect(d.get(lost.id)?.name).toBe('Lost, other');
    expect(d.get(won.id)?.name).toBe('Won, mine');
    expect(d.has(gone.id)).toBe(false);
    expect(d.get(deleteLost.id)?.name).toBe('DeleteLost, other');
    expect(d.has(deleteWon.id)).toBe(false);
    expect(d.get(stale.id)?.name).toBe('Stale (as seen)');

    const byReason = new Map(offline.notes.list().map((n) => [n.reason, n]));
    expect([...byReason.keys()].sort()).toEqual(['deleteLost', 'deleteWon', 'gone', 'lost', 'stale', 'won']);
    for (const n of byReason.values()) expect(n.label.kind.startsWith('calEvent.')).toBe(true);
    expect(noteActions(byReason.get('lost')!)).toEqual(['copyMine', 'ok']);
    expect(noteActions(byReason.get('won')!)).toEqual(['copyOther', 'ok']);
    expect(noteActions(byReason.get('gone')!)).toEqual(['copyMine', 'discard']);
    expect(noteActions(byReason.get('stale')!)).toEqual(['copyMine', 'discard']);
    expect(noteActions(byReason.get('deleteLost')!)).toEqual(['ok']);
    expect(noteActions(byReason.get('deleteWon')!)).toEqual(['copyOther', 'ok']);
    // "Copy text": the name, the date, the times, the description and the reminder of the version.
    const lostText = noteCopyText(byReason.get('lost')!, 'mine')!;
    for (const part of ['Lost, mine', formatLongDate('2026-10-23'), formatClock('09:30'), formatClock('10:00'), 'Lost, mine - לא לשכוח את הכרטיס 🦷', tr('calendar.event.reminder.1w')]) expect(lostText).toContain(part);
    expect(noteCopyText(byReason.get('won')!, 'other')).toContain('Won, other');
    expect(noteCopyText(byReason.get('won')!, 'mine')).toContain('Won, mine');
    expect(noteCopyText(byReason.get('gone')!, 'mine')).toContain('Gone, mine');
    expect(noteCopyText(byReason.get('stale')!, 'mine')).toContain('Stale, mine');
    expect(noteCopyText(byReason.get('deleteWon')!, 'other')).toContain('DeleteWon, other');
    expect(byReason.get('deleteLost')!.other).toMatchObject({ name: 'DeleteLost, other' });
    expect(noteText(byReason.get('gone')!)).toBe(tr('shell.sync.reason.calEventGone', { name: 'Gone, mine' }));
    expect(noteText(byReason.get('lost')!)).toBe(tr('shell.sync.reason.calEventLost', { name: 'Lost, mine' }));
    expect(labelText(byReason.get('deleteWon')!.label)).toBe(tr('shell.sync.label.calEvent', { name: 'DeleteWon (as seen)', date: formatShortDate('2026-10-20') }));
  }, 30000);

  it('a server that does not know the kind (an older one, a rollback): 400 "kind" -> a "not saved" note that keeps the event and offers "Copy text"', async () => {
    server.calendarEvents = false;
    await bootDevice({ server, rememberMe: true, app: true });
    server.mode = 'down';
    await api.calendar.createEvent(eventInput('Queued before the rollback'));
    server.mode = 'online';
    await offline.drain();
    expect(offline.pending()).toEqual([]);
    const [note] = offline.notes.list();
    expect(note).toMatchObject({ reason: 'rejected', label: { kind: 'calEvent.create', title: 'Queued before the rollback' } });
    expect(note.mineCalEvent).toMatchObject({ id: -1, name: 'Queued before the rollback', startTime: '09:30' });
    expect(noteActions(note)).toEqual(['copyMine', 'discard']);
    expect(noteCopyText(note, 'mine')).toContain('Queued before the rollback');
    expect(noteRecordKind(note)).toBe('calEvent');
    expect(noteRecordId(note)).toBe(-1);
    // The server's own refusal of a payload is a note too (an invalid end time).
    server.calendarEvents = true;
    server.mode = 'down';
    await api.calendar.createEvent(eventInput('Ends before it starts', { startTime: '10:00', endTime: '09:00' }));
    server.mode = 'online';
    await offline.drain();
    const refused = offline.notes.list().find((n) => n.label.title === 'Ends before it starts')!;
    expect(refused.reason).toBe('rejected');
    expect(refused.message).toMatch(/endAfterStart/);
    expect(noteActions(refused)).toEqual(['copyMine', 'discard']);
  }, 20000);

  it('a rollback in the middle of an event chain: the refused update and the blocked one behind it both keep the person\'s text ("Copy text")', async () => {
    const ev = server.seedCalEvent(DANA, { name: 'Five' }, '2026-10-20T08:00:00.000Z');
    await bootDevice({ server, rememberMe: true, app: true });
    await api.calendar.events('2026-10-01', '2026-10-31');
    // The first upload of the first edit fails (500): the row stays in the outbox, sealed.
    server.failNext({ status: 500, pathPrefix: '/api/sync/op' });
    await api.calendar.updateEvent(ev.id, eventInput('Five, first edit'));
    server.mode = 'down';
    expect(sentKinds(server)).toEqual(['calEvent.update']);
    // The second edit cannot merge into a sealed row: a second update waits behind it, with the latest text.
    await api.calendar.updateEvent(ev.id, eventInput('Five, latest text', { startTime: '15:00', endTime: null }));
    expect(offline.pending().map((p) => p.label.kind)).toEqual(['calEvent.update', 'calEvent.update']);
    server.calendarEvents = false; // the server is rolled back to 1.1.0
    server.mode = 'online';
    await offline.drain();
    expect(offline.pending()).toEqual([]);
    const notes = offline.notes.list();
    expect(notes.map((n) => n.reason)).toEqual(['rejected', 'blocked']);
    expect(notes[0].mineCalEvent).toMatchObject({ id: ev.id, name: 'Five, first edit' });
    const blocked = notes[1];
    expect(blocked.mine).toBeNull();
    expect(blocked.mineCalEvent).toMatchObject({ id: ev.id, name: 'Five, latest text', startTime: '15:00', endTime: null });
    expect(noteActions(blocked)).toEqual(['copyMine', 'discard']);
    expect(noteCopyText(blocked, 'mine')).toContain('Five, latest text');
  }, 20000);

  it('a delete queued before a rollback: a "not saved" note that offers only Discard, and the event stays on the server', async () => {
    const ev = server.seedCalEvent(DANA, { name: 'Keep me', date: '2026-10-21' });
    await bootDevice({ server, rememberMe: true, app: true });
    await api.calendar.events('2026-10-01', '2026-10-31');
    server.mode = 'down';
    await api.calendar.removeEvent(ev.id);
    server.calendarEvents = false;
    server.mode = 'online';
    await offline.drain();
    expect(sentKinds(server)).toEqual(['calEvent.delete']);
    const [note] = offline.notes.list();
    expect(note).toMatchObject({ reason: 'rejected', label: { kind: 'calEvent.delete', title: 'Keep me', date: '2026-10-21' } });
    expect(noteActions(note)).toEqual(['discard']);
    expect(server.diary(DANA).calEvents.get(ev.id)?.name).toBe('Keep me');
  }, 20000);

  it('base resolution at seal time: an event update queued behind a sealed one uses the version its answer produced', async () => {
    const ev = server.seedCalEvent(DANA, { name: 'Five' }, '2026-10-20T08:00:00.000Z');
    const { engine } = await bootDevice({ server, rememberMe: true, app: true });
    await api.calendar.events('2026-10-01', '2026-10-31');
    const first = await api.calendar.updateEvent(ev.id, eventInput('Five v2'));
    expect(first.id).toBe(ev.id);
    expect(server.calls('/api/sync/op').at(-1)!.body).toMatchObject({ kind: 'calEvent.update', base: '2026-10-20T08:00:00.000Z' });
    const journal = engine.journal.all();
    const producedAt = (journal[0].result.record as CalendarEvent).updatedAt;
    const q = {
      op: { v: 1 as const, account: DANA, opId: '66666666-6666-4666-8666-666666666666', editedAt: new Date().toISOString(), epoch: engine.epoch, kind: 'calEvent.update' as const, target: { id: ev.id }, payload: eventInput('Five v3') },
      baseOp: journal[0].opId,
      record: `i:${ev.id}`,
      chain: `calEvent:i:${ev.id}`,
      hint: { displayId: ev.id },
      queuedAt: Date.now(),
    };
    await engine.enqueue({ q, deps: [], idmap: [] });
    await offline.drain();
    const sent = server.calls('/api/sync/op').at(-1)!.body as { base?: string; opId: string };
    expect(sent.base).toBe(producedAt);
    expect(engine.journal.get(sent.opId)?.result.outcome).toBe('applied');
  });

  it('after a 401 (the id map is dropped) a pending event with a local id stays editable and deletable; it is uploaded at the next sign-in', async () => {
    const keyVault = fakeKeyVault();
    const mirror = fakeMirror();
    const { account, idb } = await bootDevice({ server, rememberMe: true, app: true, keyVault, mirror });
    server.mode = 'down';
    await api.entries.list().catch(() => undefined); // the data layer notices the lost connection
    const kept = await api.calendar.createEvent(eventInput('Waiting through a 401'));
    const dropped = await api.calendar.createEvent(eventInput('Deleted after the 401'));
    expect([kept.id, dropped.id]).toEqual([-1, -2]);
    server.revoke(account.token);
    server.mode = 'online';
    await offline.drain();
    await waitFor(() => !offline.isActive());
    expect(await onDisk()).toMatchObject({ outbox: 2, idmap: 0 });

    // The same account signs in again (section 4.8). The waiting creates cannot be uploaded yet (507), so
    // nothing but the outbox can give their local ids back.
    const again = wireDevice({ server, rememberMe: true, app: true, keyVault, mirror, idb, token: 'tok-again' });
    server.quotaFull = true;
    expect(await offline.start({ user: again.account.user, rememberMe: true, token: 'tok-again' })).toMatchObject({ enabled: true });
    await offline.drain();
    expect(getSyncStatus().pending).toBe(2);
    expect(offline.serverIdOf(-1)).toBeNull();
    server.mode = 'down';
    await api.entries.list().catch(() => undefined);
    const edited = await api.calendar.updateEvent(-1, eventInput('Waiting through a 401, edited'));
    expect(edited).toMatchObject({ id: -1, name: 'Waiting through a 401, edited' });
    await api.calendar.removeEvent(-2);
    expect(offline.hasPending('calEvent', -1)).toBe(true);
    // A new create never reuses a local id still in use.
    expect((await api.calendar.createEvent(eventInput('After the sign-in'))).id).toBe(-3);
    server.mode = 'online';
    server.quotaFull = false;
    await offline.tryNow();
    await offline.drain();
    expect([...server.diary(DANA).calEvents.values()].map((e) => e.name).sort()).toEqual(['After the sign-in', 'Waiting through a 401, edited']);
    expect(getSyncStatus().pending).toBe(0);
    // The edit was made without a view of the event since the sign-in (no base: the time rule, as for an
    // entry): the edit and the delete win, with "won" / "deleteWon" notes - never a lost text. A page that
    // read the event first (the overlay marks it pending) gives the pending opId as the base: no note.
    expect(offline.notes.list().map((n) => n.reason)).toEqual(['won', 'deleteWon']);
  }, 30000);

  it('after a recovery from the mirror (an evicted database) a pending event stays editable and deletable by its local id', async () => {
    const mirror = fakeMirror();
    const keyVault = fakeKeyVault();
    const { account } = await bootDevice({ server, rememberMe: true, app: true, mirror, keyVault });
    server.mode = 'down';
    await api.calendar.createEvent(eventInput('A before the eviction'));
    await api.calendar.createEvent(eventInput('B before the eviction'));
    await offline.__resetForTests();

    const evicted = freshIndexedDb();
    wireDevice({ server, rememberMe: true, app: true, mirror, keyVault, idb: evicted, token: account.token });
    server.mode = 'online';
    server.quotaFull = true; // the recovered creates wait (507)
    expect(await offline.start({ user: account.user, rememberMe: true, token: account.token })).toMatchObject({ enabled: true, recovered: 2 });
    await offline.drain();
    expect(getSyncStatus().pending).toBe(2);

    server.mode = 'down';
    await api.entries.list().catch(() => undefined);
    expect(await api.calendar.updateEvent(-1, eventInput('A edited after the recovery'))).toMatchObject({ id: -1, name: 'A edited after the recovery' });
    await api.calendar.removeEvent(-2);
    expect(offline.hasPending('calEvent', -1)).toBe(true);
    expect((await api.calendar.createEvent(eventInput('C after the recovery'))).id).toBe(-3);

    server.mode = 'online';
    server.quotaFull = false;
    await offline.tryNow();
    await offline.drain();
    expect([...server.diary(DANA).calEvents.values()].map((e) => e.name).sort()).toEqual(['A edited after the recovery', 'C after the recovery']);
    expect(getSyncStatus().pending).toBe(0);
    // As after the 401: edited without a view since the recovery (no base), so the time rule applies it.
    expect(offline.notes.list().map((n) => n.reason)).toEqual(['won', 'deleteWon']);
  }, 30000);

  it('a wipe of the account leaves no event on the device; another account on the device never sees or sends it', async () => {
    const mirror = fakeMirror();
    const keyVault = fakeKeyVault();
    const { idb } = await bootDevice({ server, rememberMe: true, app: true, mirror, keyVault });
    server.mode = 'down';
    await api.calendar.createEvent(eventInput("Dana's event"));
    expect(offline.pending()).toHaveLength(1);

    // Lior signs in on the same device: Dana's event is not his.
    server.mode = 'online';
    const lior = wireDevice({ server, userId: LIOR, token: 'tok-lior', rememberMe: false, app: true, idb, mirror, keyVault });
    expect(await offline.start({ user: lior.account.user, rememberMe: false, token: 'tok-lior' })).toMatchObject({ enabled: true });
    expect(offline.pending()).toEqual([]);
    await offline.drain();
    expect(server.calls('/api/sync/op').filter((r) => r.token === 'tok-lior')).toHaveLength(0);
    expect(server.diary(LIOR).calEvents.size).toBe(0);

    // Dana's account is wiped ("Delete them and sign out"): nothing of the event is left, on disk or in the mirror.
    await offline.stop();
    await offline.wipeAccount(DANA);
    expect([...(mirror.files.get(DANA)?.keys() ?? [])]).toEqual([]);
    await offline.__resetForTests();
    await bootDevice({ server, rememberMe: true, app: true, mirror, keyVault, idb });
    expect(offline.pending()).toEqual([]);
    expect(offline.notes.list()).toEqual([]);
    await offline.drain();
    expect(server.diary(DANA).calEvents.size).toBe(0);
  }, 30000);
});

describe('displayIdOf: an explicit kind per operation (the old kinds get exactly the id they had)', () => {
  it('entry, habit, log and settings operations: the same id as the old "habit* -> habit, else entry" rule; events: their own kind', async () => {
    const idmap = new IdMap(new MemoryStore(), await testKeys());
    const cE = '77777777-7777-4777-8777-777777777771';
    const cH = '77777777-7777-4777-8777-777777777772';
    const cV = '77777777-7777-4777-8777-777777777773';
    idmap.remember({ localId: -1, kind: 'entry', clientId: cE, serverId: 7 });
    idmap.remember({ localId: -2, kind: 'habit', clientId: cH, serverId: 7 });
    idmap.remember({ localId: -3, kind: 'calEvent', clientId: cV, serverId: 7 });
    const base = { v: 1 as const, account: DANA, opId: 'x', editedAt: '2026-10-23T08:00:00.000Z', epoch: 'e' };
    const E = entryInput('e');
    const H = HABIT;
    const qs: QueuedOp[] = [];
    for (const record of [`c:${cE}`, `c:${cH}`, `c:${cV}`, 'i:7', 'c:unknown']) {
      qs.push(
        { op: { ...base, kind: 'entry.create', clientId: cE, payload: E }, record, chain: 'x', localId: -9, queuedAt: 1 },
        { op: { ...base, kind: 'entry.update', target: { id: 7 }, payload: E }, record, chain: 'x', hint: { displayId: 5 }, queuedAt: 1 },
        { op: { ...base, kind: 'entry.delete', target: { id: 7 } }, record, chain: 'x', queuedAt: 1 },
        { op: { ...base, kind: 'habit.create', clientId: cH, payload: H }, record, chain: 'habits', localId: -8, queuedAt: 1 },
        { op: { ...base, kind: 'habit.update', target: { id: 7 }, payload: H }, record, chain: 'habits', queuedAt: 1 },
        { op: { ...base, kind: 'habit.archive', target: { id: 7 }, payload: { archived: true } }, record, chain: 'habits', hint: { displayId: 4 }, queuedAt: 1 },
      );
    }
    qs.push(
      { op: { ...base, kind: 'log.set', habit: { id: 7 }, date: '2026-10-23', payload: { value: 1, note: '' } }, record: `l:c:${cH}:2026-10-23`, chain: `log:c:${cH}:2026-10-23`, localId: -6, hint: { displayId: -2 }, queuedAt: 1 },
      { op: { ...base, kind: 'log.delete', habit: { id: 7 }, date: '2026-10-23' }, record: 'l:i:7:2026-10-23', chain: 'log:i:7:2026-10-23', hint: { displayId: 7 }, queuedAt: 1 },
      { op: { ...base, kind: 'settings.patch', payload: { theme: 'dark' } }, record: 'settings', chain: 'settings', queuedAt: 1 },
    );
    const oldRule = (q: QueuedOp) => idmap.displayId(q.op.kind.startsWith('habit') ? 'habit' : 'entry', q.record) ?? q.hint?.displayId ?? q.localId ?? 0;
    for (const q of qs) expect([q.op.kind, q.record, displayIdOf(idmap, q)]).toEqual([q.op.kind, q.record, oldRule(q)]);
    // An event operation is looked up as an event: its own mapping, never the entry's or the habit's.
    const ev = (record: string): QueuedOp => ({ op: { ...base, kind: 'calEvent.update', target: { clientId: cV }, payload: eventInput('v') }, record, chain: `calEvent:${record}`, hint: { displayId: -3 }, queuedAt: 1 });
    expect(displayIdOf(idmap, ev(`c:${cV}`))).toBe(7);
    expect(displayIdOf(idmap, ev(`c:${cE}`))).toBe(-3); // an entry's client id is not an event's: the hint
    expect(displayIdOf(idmap, ev('i:7'))).toBe(7);
  });
});

describe('createdVersionOf: the create\'s own version, for entries and calendar events only (hygiene 1, E5)', () => {
  it('an entry or event change gets the record\'s createdAt; a habit, log or settings operation never does, even when its record carries a createdAt', () => {
    const base = { v: 1 as const, account: DANA, opId: 'x', editedAt: '2026-10-23T08:00:00.000Z', epoch: 'e' };
    const created = '2026-10-20T08:00:00.000Z';
    const later = '2026-10-21T08:00:00.000Z';
    const entry = { id: 7, ...entryInput('e'), createdAt: created, updatedAt: later } as Entry;
    const event = { id: 7, ...eventInput('v'), createdAt: created, updatedAt: later, clientId: null } as CalendarEvent;
    // A real habit record carries a createdAt too (shared/types.ts): the kind check alone must keep it out.
    const habit: Habit = { id: 7, ...HABIT, isArchived: false, sortOrder: 0, createdAt: created };
    expect(createdVersionOf({ ...base, kind: 'entry.update', target: { id: 7 }, payload: entryInput('e') }, entry)).toBe(created);
    expect(createdVersionOf({ ...base, kind: 'entry.delete', target: { id: 7 } }, entry)).toBe(created);
    expect(createdVersionOf({ ...base, kind: 'calEvent.update', target: { id: 7 }, payload: eventInput('v') }, event)).toBe(created);
    expect(createdVersionOf({ ...base, kind: 'calEvent.delete', target: { id: 7 } }, event)).toBe(created);
    // The server no longer holds the record, or the record is of another kind: no base from here.
    expect(createdVersionOf({ ...base, kind: 'entry.update', target: { id: 7 }, payload: entryInput('e') }, null)).toBeUndefined();
    expect(createdVersionOf({ ...base, kind: 'entry.update', target: { id: 7 }, payload: entryInput('e') }, event)).toBeUndefined();
    expect(createdVersionOf({ ...base, kind: 'calEvent.update', target: { id: 7 }, payload: eventInput('v') }, entry)).toBeUndefined();
    // Every other kind: undefined, whatever the record holds.
    expect(createdVersionOf({ ...base, kind: 'habit.update', target: { id: 7 }, payload: HABIT }, habit)).toBeUndefined();
    expect(createdVersionOf({ ...base, kind: 'habit.update', target: { id: 7 }, payload: HABIT }, entry)).toBeUndefined();
    expect(createdVersionOf({ ...base, kind: 'habit.archive', target: { id: 7 }, payload: { archived: true } }, entry)).toBeUndefined();
    expect(createdVersionOf({ ...base, kind: 'log.set', habit: { id: 7 }, date: '2026-10-23', payload: { value: 1, note: '' } }, entry)).toBeUndefined();
    expect(createdVersionOf({ ...base, kind: 'settings.patch', payload: { theme: 'dark' } }, entry)).toBeUndefined();
  });
});
