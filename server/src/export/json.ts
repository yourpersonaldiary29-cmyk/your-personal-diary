/**
 * JSON export - a machine-readable dump of the entries, the calendar events and (optionally) the
 * habits with their logs, using exactly the shared `Entry` / `CalendarEvent` / `Habit` / `HabitLog` shapes.
 * Pretty-printed with two spaces, UTF-8 without BOM.
 */
import { APP_NAME, APP_VERSION } from '@shared/constants';
import type { CalendarEvent, Entry, Habit, HabitLog } from '@shared/types';
import type { ExportData } from './data';

export interface JsonExportDocument {
  app: string;
  version: string;
  /** ISO timestamp. */
  exportedAt: string;
  user: { username: string; firstName: string; lastName: string };
  /** Requested inclusive bounds; null = unbounded. */
  range: { from: string | null; to: string | null };
  entries: Entry[];
  /** Present only when the export was requested with `includeHabits`. */
  habits?: Habit[];
  habitLogs?: HabitLog[];
  /**
   * The calendar events inside the range, ALWAYS present (an empty list when there are none), as the
   * last key so every older part of the document stays as it was. Not `entries[].events`.
   */
  calendarEvents: CalendarEvent[];
}

export function buildJsonDocument(data: ExportData): JsonExportDocument {
  const doc: Omit<JsonExportDocument, 'calendarEvents'> = {
    app: APP_NAME,
    version: APP_VERSION,
    exportedAt: data.exportedAt,
    user: {
      username: data.user.username,
      firstName: data.user.firstName,
      lastName: data.user.lastName,
    },
    range: { from: data.from, to: data.to },
    entries: data.entries,
  };
  if (data.includeHabits) {
    doc.habits = data.habits;
    doc.habitLogs = data.habitLogs;
  }
  // Last, after the optional habit keys.
  return { ...doc, calendarEvents: data.calendarEvents };
}

export function exportJson(data: ExportData): Buffer {
  return Buffer.from(JSON.stringify(buildJsonDocument(data), null, 2) + '\n', 'utf8');
}
