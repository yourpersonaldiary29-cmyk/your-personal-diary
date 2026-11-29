/**
 * Small plain-data seams between the auth flow and the offline UI (docs/android-tasks/OFFLINE-DESIGN.md
 * sections 4.3, 4.8 and 6; WP-H10c). No React here: src/context/AuthContext.tsx imports it without
 * pulling the sync components in, and the components read and register through it.
 *
 *  - The sign-out gate: `logout` asks the registered confirmer before it signs out with changes still on
 *    the device ("{n} changes on this device have not been uploaded yet..."). Without a confirmer (a tree
 *    without the SyncProvider: page tests) the sign-out goes ahead as today.
 *  - The waiting line of the login page: a 401 remembers how many changes the account left on the device
 *    ("Sign in again to upload the {n} changes saved on this device"); the next sign-in forgets it.
 *  - "Saved on this device": one toast for one offline save, whoever notices it first (the page that got
 *    an optimistic record, or the provider that saw the outbox grow while offline).
 *  - "Drain first" for the online-only writes (habit delete / reorder, demo data, restore, profile,
 *    password, sessions): upload what is waiting, then go ahead only when nothing is left.
 *  - The full wipe of an account on this device (`wipeAccountQuietly`), called explicitly by the sign-out
 *    after the dialog - through `finishSignOut`, only when everything at rest was covered by the answer -
 *    and by the account deletion (section 4.8, E16) - never from `clearSignedOutAccountData`.
 */
import { getSyncStatus, isPendingRecord, offline, subscribeSyncStatus, type ChangesAtRest, type IdKind } from '@/offline';
import { getToken } from '@/api/client';
import { tr } from '@/i18n/runtime';

// ---------------------------------------------------------------------------
// What the device holds for the armed account (kept current from the status store)
// ---------------------------------------------------------------------------

/**
 * The last counts seen for an armed account. A 401 tears the engine down at once (its own listener), so
 * the login page's waiting line reads the count from here instead of from the stopped engine.
 */
let lastKnown: { userId: string; pending: number; notes: number } | null = null;

function trackStatus(): void {
  const s = getSyncStatus();
  if (!s.enabled || !s.userId) return;
  // The notes are read from the engine while it is armed for that account (they cannot be counted at rest).
  const armed = offline.isActive() && offline.activeUserId() === s.userId;
  const notes = armed ? offline.notes.list().length : lastKnown?.userId === s.userId ? lastKnown.notes : 0;
  lastKnown = { userId: s.userId, pending: s.pending, notes };
}
subscribeSyncStatus(trackStatus);

/** Operations of `userId` still waiting in the outbox (the armed engine, else the last count seen for it). */
export function pendingOnDevice(userId: string | null | undefined): number {
  if (!userId) return 0;
  const s = getSyncStatus();
  if (s.enabled && s.userId === userId) return s.pending;
  return lastKnown?.userId === userId ? lastKnown.pending : 0;
}

// ---------------------------------------------------------------------------
// Sign-out gate (section 4.8)
// ---------------------------------------------------------------------------

/** What the user chose in the "changes not uploaded yet" dialog. */
export type LogoutChoice = 'stay' | 'delete';

export interface LogoutPrompt {
  /** Changes on the device: waiting operations plus notes. */
  count: number;
  /** False on the lock screen: "Review" would show the diary's text without the password. */
  allowReview: boolean;
}

type LogoutConfirmer = (prompt: LogoutPrompt) => Promise<LogoutChoice>;

let logoutConfirmer: LogoutConfirmer | null = null;

/** The SyncProvider installs the dialog; null removes it. */
export function setLogoutConfirmer(fn: LogoutConfirmer | null): void {
  logoutConfirmer = fn;
}

/** Asks before a sign-out with changes on the device. Without a dialog the sign-out goes ahead. */
export function confirmLogoutWithPending(prompt: LogoutPrompt): Promise<LogoutChoice> {
  return logoutConfirmer ? logoutConfirmer(prompt) : Promise.resolve('delete');
}

/** True while the lock screen is up (the sign-out dialog then offers no "Review"). */
let lockScreenUp = false;
const lockScreenUpListeners = new Set<() => void>();
/**
 * The lock screen says whether it is up. Only the step from "down" to "up" tells the listeners
 * (`onLockScreenUp`): a re-render of a lock screen that is already up tells nobody.
 */
export function setLockScreenUp(up: boolean): void {
  const rising = up && !lockScreenUp;
  lockScreenUp = up;
  if (rising) for (const listener of [...lockScreenUpListeners]) listener();
}
export function isLockScreenUp(): boolean {
  return lockScreenUp;
}
/**
 * Which lock this is: the count of real unlocks so far. The lock screen raises it when it sees the diary
 * unlocked (`markDiaryUnlocked`, from the body of its effect - not from a cleanup, which also runs when the
 * lock screen is mounted again while the diary stays locked). A question asked under the lock remembers the
 * term; a later lock with another term is another lock (src/context/SyncContext.tsx). Plumbing only.
 */
let lockTerm = 0;
export function markDiaryUnlocked(): void {
  lockTerm += 1;
}
export function currentLockTerm(): number {
  return lockTerm;
}
/**
 * Called each time the lock screen comes up (the SyncProvider: the lock answers a question that was
 * open before it, src/context/SyncContext.tsx). Plumbing of the dialogs only, no rule of the sign-out.
 * Returns the unsubscribe function.
 */
export function onLockScreenUp(listener: () => void): () => void {
  lockScreenUpListeners.add(listener);
  return () => {
    lockScreenUpListeners.delete(listener);
  };
}

/** Waiting operations plus notes of the armed account (0 when the engine is off or armed for another account). */
export function changesOnDevice(userId: string | null | undefined): number {
  if (!userId || !offline.isActive() || offline.activeUserId() !== userId) return 0;
  return getSyncStatus().pending + offline.notes.list().length;
}

/** True while the engine is armed for `userId` (not stopped, not armed for another account). */
function armedFor(userId: string): boolean {
  return offline.isActive() && offline.activeUserId() === userId;
}

/**
 * True when every change in `now` is one of `covered` (compared by row id, never by count). A note
 * counts as covered when its row id is among the covered notes OR among the covered operations: the
 * replayer gives a note made from an operation (a rejection, a blocked dependant, a conflict) that
 * operation's row id, so an operation the user chose to delete is still covered after it became a note
 * while the dialog was open. A note made from an operation saved later has that later row id: not covered.
 */
function coveredBy(covered: ChangesAtRest | null, now: ChangesAtRest): boolean {
  if (!now.operations.length && !now.notes.length) return true;
  if (!covered) return false;
  const ops = new Set(covered.operations);
  const notes = new Set(covered.notes);
  return now.operations.every((id) => ops.has(id)) && now.notes.every((id) => notes.has(id) || ops.has(id));
}

/**
 * What the sign-out does with the account's copy on this device (section 4.8):
 *  - 'wipe': nothing is left, or the user chose "Delete them and sign out": the sign-out goes on and
 *    deletes the device's copy;
 *  - 'stay': "Stay signed in" / "Review": nothing is signed out;
 *  - 'keep': the session was lost while the sign-out waited (the upload before it was answered 401: the
 *    api client dropped the token, the engine was torn down) and changes are left. What a 401 does: the
 *    outbox and the notes stay (ciphertext; they upload after the next sign-in of this account), the
 *    cache and the key go, and the login page says "Sign in again to upload the {n} changes saved on
 *    this device". Never a wipe: nobody chose "Delete them and sign out", and "Stay signed in" can no
 *    longer be offered.
 */
export type SignOutDecision = 'wipe' | 'stay' | 'keep';

export interface SignOutAnswer {
  decision: SignOutDecision;
  /** The changes the decision was made about, as the dialog showed them (0: nothing was left). */
  count: number;
  /**
   * The same changes by row id, read at rest when the answer was given; null when they could not be read.
   * A 'wipe' deletes these and no more (`finishSignOut`): a change saved after the answer - while the
   * dialog is open or the sign-out waits for the server - was never part of it, even when the count is
   * the same (one change uploaded, another saved).
   */
  covered: ChangesAtRest | null;
}

/**
 * The sign-out's question (section 4.8 "Logout with pending operations or notes"): online, the outbox is
 * uploaded first; when anything is left, the dialog decides.
 *
 * What is left is counted at rest, on a connection of its own, after the upload: a 401 met by the upload
 * tears the engine down while this function waits (a stopped engine counts nothing), the engine's own
 * count lags behind a save whose transaction has just committed, and notes count as changes too. A session
 * that is gone ends as a 401, not as a sign-out that deletes what is waiting. When the database cannot be
 * read, the count is unknown - never "nothing": the dialog then asks with the engine's count when one is
 * armed, and the sign-out deletes nothing that it could not read (`covered` is null).
 *
 * `beforeQuestion` is called right before the dialog is asked to open, and never otherwise; it changes
 * nothing of the decision. A caller that shows its own "Log out?" closes it there: one dialog at a time
 * (AuthContext's `LogoutOptions.onQuestion`).
 */
export async function signOutDecision(userId: string, beforeQuestion?: () => void): Promise<SignOutAnswer> {
  if (armedFor(userId) && changesOnDevice(userId) > 0 && getSyncStatus().phase !== 'offline') {
    try {
      await offline.drain();
    } catch {
      /* what is left is counted below */
    }
  }
  const covered = await offline.changesAtRest(userId);
  const known = lastKnown?.userId === userId ? lastKnown.pending + lastKnown.notes : 0;
  const count = covered ? covered.operations.length + covered.notes.length : armedFor(userId) ? changesOnDevice(userId) : known;
  if (count <= 0) return { decision: 'wipe', count: 0, covered };
  // The session is gone (the api client drops the token at a 401 before anyone hears of it).
  if (!getToken()) return { decision: 'keep', count, covered };
  beforeQuestion?.();
  const choice = await confirmLogoutWithPending({ count, allowReview: !isLockScreenUp() && armedFor(userId) });
  return { decision: choice === 'delete' ? 'wipe' : 'stay', count, covered };
}

/** `signOutDecision` as a yes / no: true when the sign-out may go on (it then deletes what the answer covered). */
export async function mayEndSessionWithChanges(userId: string): Promise<boolean> {
  return (await signOutDecision(userId)).decision === 'wipe';
}

/**
 * The end of a sign-out the user did not cancel ('wipe'), after the server logout. First the engine
 * stops, so that no change can land any more: a save whose transaction was created before is in the
 * database (and its page is told "Saved on this device"), one that starts later is refused and its page
 * says so. Then the database is read at rest: it is deleted only when everything in it was covered by
 * the answer (row ids); otherwise - or when it cannot be read - the session ends as a 401 does and the
 * changes stay (`endSessionKeepingChanges`). Never throws. Resolves 'kept' or 'wiped'.
 */
export async function finishSignOut(userId: string, answer: SignOutAnswer): Promise<'wiped' | 'kept'> {
  if (offline.activeUserId() === userId) {
    try {
      await offline.stop();
    } catch {
      /* the store is closed either way */
    }
  }
  const now = await offline.changesAtRest(userId);
  if (now && coveredBy(answer.covered, now)) {
    await wipeAccountQuietly(userId);
    return 'wiped';
  }
  await endSessionKeepingChanges(userId, now);
  return 'kept';
}

/**
 * The session ends with changes on the device that nobody agreed to delete: it ends as a 401 does
 * (section 4.8). The outbox and the notes stay (ciphertext; they upload after the next sign-in of this
 * account), the cache, the journal, the id map, the snapshot, the key and the binding go - through the
 * engine's purge when one is armed (a real 401 has usually run it already; a second run finds nothing to
 * do), else straight from the account's database - and the login page says "Sign in again to upload the
 * {n} changes saved on this device". The line counts the waiting operations (what uploads); notes stay
 * on the device too and are shown after the next sign-in. Never throws.
 */
export async function endSessionKeepingChanges(userId: string, known?: ChangesAtRest | null): Promise<void> {
  const atRest = known ?? (await offline.changesAtRest(userId));
  const fallback = lastKnown?.userId === userId ? lastKnown.pending : 0;
  const operations = atRest ? atRest.operations.length : armedFor(userId) ? getSyncStatus().pending : fallback;
  try {
    await offline.onUnauthorized(userId);
  } catch {
    /* what is left is ciphertext */
  }
  if (operations > 0) rememberSignedOutPending(userId, operations);
}

/** How long a sign-out waits for the wipe of the device's copy before it goes on (a blocked IndexedDB delete). */
export const WIPE_WAIT_MS = 3000;

/** `offline.wipeAccount(userId)` that never throws and never holds a sign-out up for longer than WIPE_WAIT_MS. */
export async function wipeAccountQuietly(userId: string | null | undefined): Promise<void> {
  if (!userId) return;
  let timer: ReturnType<typeof setTimeout> | null = null;
  try {
    await Promise.race([
      offline.wipeAccount(userId),
      new Promise<void>((resolve) => {
        timer = setTimeout(resolve, WIPE_WAIT_MS);
      }),
    ]);
  } catch {
    /* best effort: what is left is ciphertext */
  } finally {
    if (timer) clearTimeout(timer);
  }
  if (lastKnown?.userId === userId) lastKnown = null;
}

// ---------------------------------------------------------------------------
// The login page's waiting line (section 4.8, row "401")
// ---------------------------------------------------------------------------

let signedOutPending: { userId: string; count: number } | null = null;
const signedOutListeners = new Set<() => void>();

function emitSignedOut(): void {
  for (const l of [...signedOutListeners]) l();
}

/** A 401 ended the session with `count` changes left on the device (kept: they upload after the next sign-in). */
export function rememberSignedOutPending(userId: string, count: number): void {
  signedOutPending = count > 0 ? { userId, count } : null;
  emitSignedOut();
}

/** A sign-in happened: the line goes. */
export function forgetSignedOutPending(): void {
  if (!signedOutPending) return;
  signedOutPending = null;
  emitSignedOut();
}

export function getSignedOutPending(): { userId: string; count: number } | null {
  return signedOutPending;
}

export function subscribeSignedOutPending(listener: () => void): () => void {
  signedOutListeners.add(listener);
  return () => {
    signedOutListeners.delete(listener);
  };
}

// ---------------------------------------------------------------------------
// "Saved on this device" (section 4.3 (c))
// ---------------------------------------------------------------------------

/** One toast per offline save: a second notice within this window is the same save. */
export const SAVED_ON_DEVICE_DEDUPE_MS = 1500;
let lastSavedOnDeviceAt = Number.NEGATIVE_INFINITY;

/** Shows "Saved on this device..." unless it was shown a moment ago for the same save. Returns true when shown now. */
export function showSavedOnDevice(show: (message: string) => void, now: number = Date.now()): boolean {
  if (now - lastSavedOnDeviceAt < SAVED_ON_DEVICE_DEDUPE_MS) return false;
  lastSavedOnDeviceAt = now;
  show(tr('shell.sync.savedOnDevice'));
  return true;
}

/** Marks a "Saved on this device" as just shown (a page that announced it itself). */
export function markSavedOnDeviceShown(now: number = Date.now()): void {
  lastSavedOnDeviceAt = now;
}

/** True when a write resolved from the device (an optimistic record, or a change still waiting for that record). */
export function savedOnDevice(result: unknown, record?: { kind: IdKind; id: number }): boolean {
  if (isPendingRecord(result)) return true;
  if (!record || !offline.isActive()) return false;
  return offline.hasPending(record.kind, record.id);
}

/** Tests only. */
export function __resetSyncGateForTests(): void {
  logoutConfirmer = null;
  lockScreenUp = false;
  lockScreenUpListeners.clear();
  lockTerm = 0;
  signedOutPending = null;
  lastKnown = null;
  lastSavedOnDeviceAt = Number.NEGATIVE_INFINITY;
  emitSignedOut();
}

// ---------------------------------------------------------------------------
// Drain first (section 4.3 "Online-only writes run only when the outbox is empty")
// ---------------------------------------------------------------------------

export interface DrainNotify {
  /** "Uploading your changes first..." (shown before the drain when something waits). */
  onDraining?: (message: string) => void;
  /** "Your changes have not been uploaded yet..." (the write is not made). */
  onLeft?: (message: string) => void;
}

/**
 * Uploads what is waiting before an online-only write. Resolves true when the write may go ahead
 * (offline mode off, or nothing left in the outbox), false when changes are still waiting.
 */
export async function drainBeforeOnlineWrite(notify: DrainNotify = {}): Promise<boolean> {
  if (!offline.isActive()) return true;
  const userId = offline.activeUserId();
  if (getSyncStatus().pending === 0) return true;
  notify.onDraining?.(tr('shell.sync.drainFirst'));
  let left = 1;
  try {
    left = (await offline.drain()).remaining;
  } catch {
    left = getSyncStatus().pending;
  }
  // The engine may have gone while the upload ran (a 401, a stop): its answer is then what it last knew,
  // while the database may hold more (another tab's save) - they are counted there. A database that
  // cannot be read counts as "something waits": the write does not go ahead on a guess.
  if (userId && !armedFor(userId)) {
    const atRest = await offline.changesAtRest(userId);
    left = Math.max(left, atRest ? atRest.operations.length : 1);
  }
  if (left > 0) {
    notify.onLeft?.(tr('shell.sync.drainFailed'));
    return false;
  }
  return true;
}
