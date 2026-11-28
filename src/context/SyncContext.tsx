/**
 * The automatic offline mode in the app (docs/android-tasks/OFFLINE-DESIGN.md sections 4.3, 4.8, 4.9, 6;
 * WP-H10c). The engine itself lives in src/offline/** and is started by the AuthProvider; this provider
 * adds what needs React:
 *
 *  - the review dialog of the changes on this device and their notes (`useSync().openReview()`, opened
 *    by the status bar, the sign-out question and the badges' pages);
 *  - the sign-out question "{n} changes on this device have not been uploaded yet" (it installs the
 *    confirmer the AuthProvider's `logout` asks, src/components/sync/syncGate.ts);
 *  - the toasts: "Saved on this device..." when a change goes to the outbox while the server cannot be
 *    reached (one per save: a page that noticed the optimistic record first wins), and "Recovered {n}
 *    changes saved on this device" after the native mirror refilled an evicted database.
 *
 * The dialogs render after the children, outside the app root (#app-root), so they stay usable while
 * the lock screen makes the app inert. Without this provider (page tests) nothing of it exists: the
 * sign-out goes ahead as today and `openReview` does nothing.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { LogoutPendingDialog, type LogoutDialogChoice } from '@/components/sync/LogoutPendingDialog';
import { PendingChangesDialog } from '@/components/sync/PendingChangesDialog';
import { MAIN_ID } from '@/components/layout/shell-ids';
import { PAGE_TITLE_ID } from '@/components/ui/PageTitle';
import { useSyncEnabled, useSyncStatus } from '@/components/sync/hooks';
import {
  currentLockTerm,
  isLockScreenUp,
  onLockScreenUp,
  setLogoutConfirmer,
  showSavedOnDevice,
  type LogoutChoice,
  type LogoutPrompt,
} from '@/components/sync/syncGate';
import { tr } from '@/i18n/runtime';
import { AuthContext } from './AuthContext';
import { useToast } from './ToastContext';

export { useOfflineNow, useSyncEnabled, useSyncItems, useSyncStatus } from '@/components/sync/hooks';

export interface SyncContextValue {
  /** Opens the review of the changes on this device. */
  openReview: () => void;
}

const NOOP: SyncContextValue = { openReview: () => undefined };

export const SyncContext = createContext<SyncContextValue>(NOOP);

/** The offline-mode actions; safe outside the provider (they do nothing there). */
export function useSync(): SyncContextValue {
  return useContext(SyncContext);
}

type OpenPrompt = LogoutPrompt & {
  resolve: (choice: LogoutChoice) => void;
  /**
   * The lock the question was asked under (the lock screen's own "Log out"): its term
   * (syncGate `currentLockTerm`), or null when the diary was not locked. Only that same lock spares it.
   */
  underLock: number | null;
};

export function SyncProvider({ children }: { children: ReactNode }) {
  const status = useSyncStatus();
  const enabled = useSyncEnabled();
  const auth = useContext(AuthContext);
  const userId = auth?.user?.id ?? null;
  const toast = useToast();
  const [reviewOpen, setReviewOpen] = useState(false);
  const [prompt, setPrompt] = useState<OpenPrompt | null>(null);
  const promptRef = useRef<OpenPrompt | null>(null);
  promptRef.current = prompt;

  // The sign-out question (the AuthProvider's logout asks it before it signs out).
  useEffect(() => {
    setLogoutConfirmer(
      (p) =>
        new Promise<LogoutChoice>((resolve) => {
          // A second sign-out while the question is open: the first one stays signed in.
          promptRef.current?.resolve('stay');
          const next = { ...p, resolve, underLock: isLockScreenUp() ? currentLockTerm() : null };
          promptRef.current = next;
          setPrompt(next);
        }),
    );
    return () => setLogoutConfirmer(null);
  }, []);

  // The lock coming up answers an open question: stay. A question asked before the lock would be under the
  // lock screen (shown last, it is the top modal dialog: the question cannot be reached there), and the
  // sign-out waiting for it would hold every log-out control - the lock screen's "Log out" too. So it ends
  // as "Stay signed in" does: nothing is deleted, nobody is signed out, and the lock screen's "Log out" can
  // ask again (without "Review", above the lock screen). A question the lock screen asked under THIS lock
  // stays: it is the one above the lock screen (a lock screen mounted again while up would tell this again).
  // One asked under an earlier lock, open since the diary was unlocked, is an ordinary open question.
  // A spared question is shown again (a new key: its dialog calls showModal once more), because a lock
  // screen mounted again while the diary stays locked has just called showModal and would be on top of it.
  const [promptShow, setPromptShow] = useState(0);
  useEffect(
    () =>
      onLockScreenUp(() => {
        const current = promptRef.current;
        if (!current) return;
        if (current.underLock === currentLockTerm()) {
          setPromptShow((n) => n + 1);
          return;
        }
        promptRef.current = null;
        setPrompt(null);
        current.resolve('stay');
      }),
    [],
  );

  const onLogoutChoice = useCallback((choice: LogoutDialogChoice) => {
    const current = promptRef.current;
    promptRef.current = null;
    // "Review": the question is closed completely first (flushSync: its native dialog closed, the focus
    // back at the control that started the log-out), then the review opens - one dialog at a time, and
    // the review gives the focus back to that control, not to the vanished "Review" button (<body>).
    if (choice === 'review') flushSync(() => setPrompt(null));
    else if (choice === 'stay') {
      // "Stay signed in" (also Escape): the dialog gives the focus back to the control that asked. A question
      // the lock screen asked outlives that control when the diary was unlocked meanwhile; then the focus
      // would drop to <body>, so it goes to the page's heading (or main), as the lock screen does after an
      // unlock. While the lock screen is up its "Log out" normally gets it back; when that lock screen was
      // mounted again meanwhile, the focus goes to the new lock screen's first control.
      flushSync(() => setPrompt(null));
      const active = document.activeElement;
      if (!active || active === document.body) {
        const target = isLockScreenUp()
          ? document.querySelector<HTMLElement>('dialog.dialog--lock[open] :is(input, button):not([disabled])')
          : (document.getElementById(PAGE_TITLE_ID) ?? document.getElementById(MAIN_ID));
        target?.focus();
      }
    } else setPrompt(null);
    current?.resolve(choice === 'delete' ? 'delete' : 'stay');
    if (choice === 'review') setReviewOpen(true);
  }, []);

  // Another account (or none): the review of the previous one closes.
  useEffect(() => {
    setReviewOpen(false);
  }, [userId]);

  // "Saved on this device": the outbox grew while the server could not be reached.
  const prev = useRef({ pending: status.pending, userId: status.userId });
  useEffect(() => {
    const grew = status.enabled && status.userId !== null && status.userId === prev.current.userId && status.pending > prev.current.pending;
    prev.current = { pending: status.pending, userId: status.userId };
    if (grew && (status.phase === 'offline' || status.phase === 'suspect')) showSavedOnDevice((message) => toast.info(message));
  }, [status.pending, status.userId, status.enabled, status.phase, toast]);

  // "Recovered {n} changes saved on this device" (the mirror refilled an evicted database), once per account.
  const recoveredFor = useRef<string | null>(null);
  useEffect(() => {
    if (!status.enabled || !status.userId || !status.recovered || status.recovered <= 0) return;
    if (recoveredFor.current === status.userId) return;
    recoveredFor.current = status.userId;
    toast.info(tr('shell.sync.recovered', { count: status.recovered }));
  }, [status.enabled, status.userId, status.recovered, toast]);

  const openReview = useCallback(() => setReviewOpen(true), []);
  const value = useMemo<SyncContextValue>(() => ({ openReview }), [openReview]);

  return (
    <SyncContext.Provider value={value}>
      {children}
      <PendingChangesDialog open={reviewOpen && enabled} onClose={() => setReviewOpen(false)} />
      <LogoutPendingDialog key={promptShow} prompt={prompt} onChoose={onLogoutChoice} />
    </SyncContext.Provider>
  );
}
