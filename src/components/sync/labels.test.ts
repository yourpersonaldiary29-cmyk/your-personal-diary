/**
 * The review's texts and the notes' actions (labels.ts) for every kind: the entry, habit, log and settings
 * notes keep exactly the actions they had, and a calendar event note keeps the person's text reachable
 * through "Copy text" (calendar events, the engine package).
 */
import { describe, expect, it } from 'vitest';
import type { CalendarEvent, Entry } from '@shared/types';
import type { SyncOp } from '@shared/sync';
import type { NoteReason, SyncNote } from '@/offline';
import { tr } from '@/i18n/runtime';
import { formatClock, formatLongDate, formatShortDate } from '@/utils/dates';
import { copyTextOf, labelText, mineOf, noteActions, noteCopyText, noteRecordId, noteRecordKind, noteText, otherOf } from './labels';

const COMMON = { v: 1 as const, account: 'u_1', opId: 'o', editedAt: '2026-10-23T08:00:00.000Z', epoch: 'e' };

const ENTRY: Entry = {
  id: 5,
  date: '2026-10-23',
  time: '08:00',
  title: 'Morning walk',
  body: 'A walk in the park.',
  mood: 7,
  emotions: [],
  energy: null,
  stress: null,
  sleepQuality: null,
  sleepHours: null,
  exerciseMinutes: null,
  exerciseType: '',
  events: [],
  people: [],
  location: '',
  notes: 'Bring water',
  tags: [],
  createdAt: '2026-10-23T08:00:00.000Z',
  updatedAt: '2026-10-23T08:00:00.000Z',
};

const EVENT: CalendarEvent = {
  id: -3,
  date: '2026-10-23',
  name: 'Dentist',
  description: 'Bring the card\nAsk about the bill',
  startTime: '09:30',
  endTime: '10:00',
  reminder: '1h',
  createdAt: '2026-10-23T08:00:00.000Z',
  updatedAt: '2026-10-23T08:00:00.000Z',
};

const REASONS: NoteReason[] = ['lost', 'won', 'gone', 'deleteLost', 'deleteWon', 'stale', 'otherLost', 'otherWon', 'rejected', 'tooLarge', 'blocked'];

function note(op: SyncOp, reason: NoteReason, extra: Partial<SyncNote> = {}): SyncNote {
  return { id: 1, createdAt: 1, reason, label: { kind: op.kind }, op, ...extra };
}

const entryUpdate: SyncOp = { ...COMMON, kind: 'entry.update', target: { id: 5 }, payload: ENTRY };
const habitUpdate: SyncOp = { ...COMMON, kind: 'habit.update', target: { id: 5 }, payload: { name: 'Water', description: '', target: 8, unit: 'glasses', frequency: 'daily', reminderTime: null, reminderEnabled: false } };
const logSet: SyncOp = { ...COMMON, kind: 'log.set', habit: { id: 5 }, date: '2026-10-23', payload: { value: 1, note: '' } };
const settingsPatch: SyncOp = { ...COMMON, kind: 'settings.patch', payload: { theme: 'dark' } };
const eventCreate: SyncOp = { ...COMMON, kind: 'calEvent.create', clientId: 'c', payload: EVENT };
const eventUpdate: SyncOp = { ...COMMON, kind: 'calEvent.update', target: { id: 7 }, payload: EVENT };
const eventDelete: SyncOp = { ...COMMON, kind: 'calEvent.delete', target: { id: 7 } };

describe('the old kinds keep their actions (the table as it was before calendar events)', () => {
  /** noteActions as it was before calendar events (labels.ts at the server package's commit). */
  function before(n: SyncNote): string[] {
    const mine = mineOf(n);
    const other = otherOf(n);
    const entry = n.op.kind === 'entry.create' || n.op.kind === 'entry.update' || n.op.kind === 'entry.delete';
    if (!entry) return n.reason === 'rejected' || n.reason === 'tooLarge' || n.reason === 'blocked' ? ['discard'] : ['ok'];
    switch (n.reason) {
      case 'lost':
        return [...(mine ? ['showMine', 'saveMineAsNew', 'copyMine'] : []), 'ok'];
      case 'won':
      case 'deleteWon':
        return [...(other ? ['showOther', 'saveOtherAsNew', 'copyOther'] : []), 'ok'];
      case 'gone':
      case 'stale':
        return [...(mine ? ['saveMineAsNew', 'copyMine'] : []), 'discard'];
      case 'deleteLost':
        return ['ok'];
      case 'rejected':
        return [...(mine ? ['openFix', 'copyMine'] : []), 'discard'];
      case 'tooLarge':
        return [...(mine ? ['copyMine'] : []), 'discard'];
      case 'blocked':
        return ['discard'];
      default:
        return ['ok'];
    }
  }

  it.each([
    ['entry', entryUpdate],
    ['habit', habitUpdate],
    ['log', logSet],
    ['settings', settingsPatch],
  ] as const)('%s notes, every reason, with and without the versions', (_name, op) => {
    for (const reason of REASONS) {
      for (const extra of [{}, { mine: ENTRY, other: { ...ENTRY, title: 'Other' } }]) {
        const n = note(op, reason, extra);
        expect([reason, noteActions(n)]).toEqual([reason, before(n)]);
      }
    }
  });

  it('the record kind of the badge: entry notes are entries, every other old kind is the habit side (as before)', () => {
    expect(noteRecordKind(note(entryUpdate, 'lost'))).toBe('entry');
    expect(noteRecordKind(note({ ...COMMON, kind: 'entry.delete', target: { id: 5 } }, 'deleteLost'))).toBe('entry');
    expect(noteRecordKind(note(habitUpdate, 'otherLost'))).toBe('habit');
    expect(noteRecordKind(note(logSet, 'otherLost'))).toBe('habit');
    expect(noteRecordKind(note(settingsPatch, 'otherLost'))).toBe('habit');
    expect(noteRecordId(note(entryUpdate, 'lost'))).toBe(5);
    expect(noteRecordId(note(habitUpdate, 'otherLost'))).toBe(5);
    expect(noteRecordId(note(logSet, 'otherLost'))).toBeNull();
  });

  it('"Copy text" of an entry note is the entry\'s text as before', () => {
    const n = note(entryUpdate, 'lost', { mine: ENTRY, other: { ...ENTRY, title: 'Other' } });
    expect(noteCopyText(n, 'mine')).toBe(copyTextOf(ENTRY));
    expect(noteCopyText(n, 'other')).toBe(copyTextOf({ ...ENTRY, title: 'Other' }));
    expect(noteCopyText(note(habitUpdate, 'otherLost'), 'mine')).toBeNull();
  });
});

describe('calendar event notes', () => {
  it('a note about an event is an event: its own record kind and its id (also a negative local id)', () => {
    expect(noteRecordKind(note(eventCreate, 'rejected', { mineCalEvent: EVENT }))).toBe('calEvent');
    expect(noteRecordId(note(eventCreate, 'rejected', { mineCalEvent: EVENT }))).toBe(-3);
    expect(noteRecordKind(note(eventUpdate, 'lost', { mineCalEvent: { ...EVENT, id: 7 } }))).toBe('calEvent');
    expect(noteRecordId(note(eventUpdate, 'lost', { mineCalEvent: { ...EVENT, id: 7 } }))).toBe(7);
    expect(noteRecordId(note(eventDelete, 'deleteLost'))).toBe(7);
    // Never "my version" of an entry: the entry actions (show, save as a new entry, open and fix) are not offered.
    expect(mineOf(note(eventUpdate, 'lost', { mineCalEvent: EVENT }))).toBeNull();
  });

  it('every reason offers "Copy text" wherever a version exists, besides OK / Discard', () => {
    const mine = { mineCalEvent: EVENT };
    const other = { other: { ...EVENT, name: 'Dentist (other device)' } };
    expect(noteActions(note(eventUpdate, 'lost', { ...mine, ...other }))).toEqual(['copyMine', 'ok']);
    expect(noteActions(note(eventUpdate, 'won', { ...mine, ...other }))).toEqual(['copyOther', 'ok']);
    expect(noteActions(note(eventUpdate, 'gone', mine))).toEqual(['copyMine', 'discard']);
    expect(noteActions(note(eventUpdate, 'stale', mine))).toEqual(['copyMine', 'discard']);
    expect(noteActions(note(eventDelete, 'deleteLost', other))).toEqual(['ok']);
    expect(noteActions(note(eventDelete, 'deleteWon', other))).toEqual(['copyOther', 'ok']);
    expect(noteActions(note(eventDelete, 'stale'))).toEqual(['discard']);
    expect(noteActions(note(eventCreate, 'rejected', mine))).toEqual(['copyMine', 'discard']);
    expect(noteActions(note(eventCreate, 'tooLarge', mine))).toEqual(['copyMine', 'discard']);
    // A change that waited for a refused one holds the person's latest text: it is copyable too.
    expect(noteActions(note(eventUpdate, 'blocked', mine))).toEqual(['copyMine', 'discard']);
    expect(noteActions(note(eventDelete, 'blocked'))).toEqual(['discard']);
    expect(noteActions(note(eventUpdate, 'lost'))).toEqual(['ok']);
  });

  it('"Copy text" holds the name, the date, the times, the description and the reminder', () => {
    const text = noteCopyText(note(eventUpdate, 'lost', { mineCalEvent: EVENT, other: { ...EVENT, name: 'Other', endTime: null, reminder: 'none', description: '' } }), 'mine')!;
    const range = tr('server.export.range.both', { from: formatClock('09:30'), to: formatClock('10:00') });
    expect(text).toBe(['Dentist', formatLongDate('2026-10-23'), range, 'Bring the card\nAsk about the bill', tr('server.export.label.calendarEventReminder', { when: tr('calendar.event.reminder.1h') })].join('\n'));
    // No end time, no description, no reminder: only what exists.
    const other = noteCopyText(note(eventUpdate, 'lost', { mineCalEvent: EVENT, other: { ...EVENT, name: 'Other', endTime: null, reminder: 'none', description: '' } }), 'other');
    expect(other).toBe(['Other', formatLongDate('2026-10-23'), formatClock('09:30')].join('\n'));
    expect(noteCopyText(note(eventDelete, 'deleteLost'), 'mine')).toBeNull();
  });

  it('the label of an event change is its name and its date; the note lines use the name', () => {
    expect(labelText({ kind: 'calEvent.create', title: 'Dentist', date: '2026-10-23' })).toBe(tr('shell.sync.label.calEvent', { name: 'Dentist', date: formatShortDate('2026-10-23') }));
    expect(labelText({ kind: 'calEvent.delete', title: 'Dentist', date: '2026-10-23' })).toContain('Dentist');
    expect(tr('shell.sync.label.calEvent', { name: 'Dentist', date: 'D' })).toBe('"Dentist", D');
    const n = note(eventUpdate, 'gone', { mineCalEvent: EVENT, label: { kind: 'calEvent.update', title: 'Dentist', date: '2026-10-23' } });
    expect(noteText(n)).toBe(tr('shell.sync.reason.gone', { title: 'Dentist' }));
    expect(noteText({ ...n, reason: 'lost' })).toBe(tr('shell.sync.reason.lost', { title: 'Dentist' }));
  });
});
