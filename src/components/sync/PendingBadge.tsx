/**
 * The badges of the automatic offline mode (docs/android-tasks/OFFLINE-DESIGN.md section 4.9 "Badges on
 * pages"): "Not uploaded yet" on an entry (card or page) whose change still waits on this device, and
 * "Needs attention" on one with a note. Renders nothing while offline mode is off - the cards and pages
 * stay exactly what they are today.
 */
import { Badge } from '@/components/ui/Badge';
import { isPendingRecord, offline, type IdKind } from '@/offline';
import { tr } from '@/i18n/runtime';
import { useSyncEnabled, useSyncItems } from './hooks';
import { noteRecordId, noteRecordKind } from './labels';
import './sync.css';

export interface PendingBadgeProps {
  /** The kind of the record (entry 7 and calendar event 7 are two records, each with its own badge). */
  kind: IdKind;
  /** The id the page shows (negative for a record created on this device). */
  id: number;
  /** The record as the page got it (an optimistic record carries the "pending" marker). */
  record?: unknown;
  /**
   * The badge stands in running text (the entry page's date line): a space comes before it, so a line
   * break before the badge leaves no gap at the start of its line (sync.css `.pending-badge-gap`). Not in
   * a flex row, where the space would be an item of its own.
   */
  inline?: boolean;
}

/** Which badge a record gets: 'attention' (a note), 'waiting' (a change not uploaded yet) or null. */
export function usePendingState(kind: IdKind, id: number, record?: unknown): 'attention' | 'waiting' | null {
  const enabled = useSyncEnabled();
  const { notes } = useSyncItems();
  if (!enabled) return null;
  if (notes.some((n) => noteRecordKind(n) === kind && noteRecordId(n) === id)) return 'attention';
  if (isPendingRecord(record) || offline.hasPending(kind, id)) return 'waiting';
  return null;
}

export function PendingBadge({ kind, id, record, inline = false }: PendingBadgeProps) {
  const state = usePendingState(kind, id, record);
  if (state === null) return null;
  const badge =
    state === 'attention' ? (
      <Badge kind="danger" className="pending-badge">
        {tr('shell.sync.badgeAttention')}
      </Badge>
    ) : (
      <Badge kind="primary" className="pending-badge">
        {tr('shell.sync.badgeWaiting')}
      </Badge>
    );
  if (!inline) return badge;
  return (
    <>
      <span className="pending-badge-gap"> </span>
      {badge}
    </>
  );
}
