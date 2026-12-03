/**
 * The window of a day on the calendar page: ONE modal Dialog whose content switches between four views,
 * so that a second dialog never opens on top of it (ConfirmDialog and useUnsavedChangesGuard would each
 * open one):
 *   - 'day'     the day view: the way to the day's entries (or, without an entry, "New entry for this
 *               day" and "To the day summary"), the list of the day's calendar events (each row opens the
 *               event for editing) and "Add event";
 *   - 'form'    adding or editing an event (the body is CalendarEventForm.tsx);
 *   - 'discard' "Discard the changes?" for a form with unsaved changes;
 *   - 'confirm' "Delete the event?".
 * Escape, the ✕, the phone's Back button (back-handler sends 'cancel') and - in the day view only - the
 * backdrop all mean "one step back" (`stepBack`): confirm -> form, discard -> form, a clean form -> day, a
 * dirty form -> discard, day -> closed. While a save or a delete runs nothing steps back. The Dialog moves
 * the focus only when it opens, so every switch of view names the element to focus (`focus`), moved by a
 * layout effect; when the window closes the Dialog gives the focus back to the pressed day of the grid.
 * The focus also follows an event's row when its id changes under it (a local negative id that becomes
 * the server's, ENGINE-HANDOVER section 4) and never drops to <body> when a focused row leaves the list.
 * While the window is open everything outside it is inert - the page's announcer too - so every message
 * goes to a live region INSIDE it (polite: "The event ... was added."; assertive: "There are 2 errors in
 * the form." and a refusal).
 *
 * The page owns which day is open (`date`) and the reads (the month's data for the entry part, the events
 * of the shown month); this component owns the view, the event being edited, the form's draft (so the
 * discard and delete steps never lose it) and the focus.
 * Texts: CALENDAR_EVENT_TEXTS ('calendar.day.*', 'calendar.event.*').
 */
import { useEffect, useLayoutEffect, useRef, useState, type FocusEvent, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import type { CalendarSystem } from '@shared/calendars/month-view';
import type { CalendarDay, CalendarEvent } from '@shared/types';
import { calendar as calendarApi } from '@/api';
import { Dialog } from '@/components/a11y/Dialog';
import { LiveRegion } from '@/components/a11y/LiveRegion';
import { PartialViewHint } from '@/components/sync/PartialViewHint';
import { PendingBadge } from '@/components/sync/PendingBadge';
import { markSavedOnDeviceShown, savedOnDevice } from '@/components/sync/syncGate';
import { Button } from '@/components/ui/Button';
import { Spinner } from '@/components/ui/Spinner';
import { PATHS } from '@/constants/routes';
import { T } from '@/constants/texts';
import { useLocale } from '@/context/LanguageContext';
import { useSettings } from '@/context/SettingsContext';
import { isEditableTarget, isTextEntryTarget } from '@/hooks/useKeyboardShortcuts';
import { tr } from '@/i18n/runtime';
import { offline } from '@/offline';
import { isMacUserAgent } from '@/offline/session';
import { CX, ET } from '@/pages/entries';
import { systemDateText } from '@/utils/calendar-extras';
import { formatClock, formatHebrewDate } from '@/utils/dates';
import { errorField, errorMessage } from '@/utils/errors';
import {
  CALENDAR_EVENT_FIELD_IDS,
  CALENDAR_EVENT_FIELD_ORDER,
  CALENDAR_EVENT_FOR_DATE_ID,
  CalendarEventForm,
  checkCalendarEventDraft,
  draftHasChanges,
  draftOfEvent,
  EMPTY_CALENDAR_EVENT_DRAFT,
  type CalendarEventDraft,
  type CalendarEventFormErrors,
  type CalendarEventFormField,
} from './CalendarEventForm';
import { CALENDAR_EVENT_TEXTS as CET } from './texts';

/**
 * True while the window of a day holds something not saved yet: a form (or its discard / delete step)
 * whose content differs from what it was opened with, or a save or a delete still running. Kept
 * current by the open window and false whenever no window is open. Read by the phone's notification
 * tap (mobile/platform/index.ts): a change of the shown month closes the window and would drop the
 * form without the "Discard the changes?" step, so the tap then leaves the month alone.
 */
let unsavedChangesInWindow = false;

export function calendarDayWindowHasUnsavedChanges(): boolean {
  return unsavedChangesInWindow;
}

/** The four views of the window (see the module comment). */
export type CalendarDayView = 'day' | 'form' | 'discard' | 'confirm';

/** What the page knows about the events of the shown month, for the open day. */
export type CalendarDayEventsStatus =
  /** The server does not know calendar events (no `calendarEvents: 1` in its info): nothing was read. */
  | 'unavailable'
  /** The first read of the month is on its way. */
  | 'loading'
  /** The read failed: the window says so and offers "Try again". */
  | 'failed'
  /** `events` is the day's list (possibly empty). */
  | 'ready';

/** DOM ids of the window (also for the tests). */
export const CALENDAR_DAY_DIALOG_ID = 'calendar-day-dialog';
export const CALENDAR_DAY_TITLE_ID = `${CALENDAR_DAY_DIALOG_ID}-title`;
export const CALENDAR_DAY_ADD_EVENT_ID = 'calendar-day-add-event';
export const CALENDAR_DAY_EVENTS_HEADING_ID = 'calendar-day-events-heading';
/** "Try again" after a failed read of the events (the focus comes back to it when the read fails again). */
export const CALENDAR_DAY_RETRY_ID = 'calendar-day-retry';
/** The first field of the event form: the focus goes there when the form view is entered. */
export const CALENDAR_EVENT_NAME_FIELD_ID = CALENDAR_EVENT_FIELD_IDS.name;
/** The form's "Delete event" button: the focus comes back to it when the delete confirmation is cancelled. */
export const CALENDAR_EVENT_DELETE_BUTTON_ID = 'calendar-event-delete';
/** The discard step's "Keep editing" (focused when the step opens) and its sentence. */
export const CALENDAR_EVENT_DISCARD_KEEP_ID = 'calendar-event-discard-keep';
export const CALENDAR_EVENT_DISCARD_MESSAGE_ID = 'calendar-event-discard-message';
/** The delete confirmation's "Cancel" (focused when the step opens) and its sentence. */
export const CALENDAR_EVENT_CONFIRM_CANCEL_ID = 'calendar-event-delete-cancel';
export const CALENDAR_EVENT_CONFIRM_MESSAGE_ID = 'calendar-event-delete-message';

/**
 * How long a save or a delete waits for the list to be read again before the day view comes back (the
 * focus then lands on the row at once). The engine re-reads by itself as well; a row that arrives later
 * still gets the focus (see `pendingRow`).
 */
const RELOAD_WAIT_MS = 2000;

/** DOM id of an event's row in the day view (says the kind: event 7 and the cell of entry 7 never share an id; also for negative local ids). */
export function calendarEventRowId(id: number): string {
  return `calendar-event-${id}`;
}

/** The event id of a row's DOM id, or null for any other id. */
function rowIdOf(domId: string): number | null {
  const m = /^calendar-event-(-?\d+)$/.exec(domId);
  return m ? Number(m[1]) : null;
}

/** The events of one civil day, in the order the window lists them: start time, name, id. */
export function sortDayEvents(events: readonly CalendarEvent[]): CalendarEvent[] {
  return [...events].sort((a, b) => {
    if (a.startTime !== b.startTime) return a.startTime < b.startTime ? -1 : 1;
    const byName = a.name.localeCompare(b.name);
    if (byName !== 0) return byName;
    return a.id - b.id;
  });
}

/** Groups an events answer by civil day, each day sorted with `sortDayEvents`. */
export function groupEventsByDate(events: readonly CalendarEvent[]): Map<string, CalendarEvent[]> {
  const byDate = new Map<string, CalendarEvent[]>();
  for (const ev of events) {
    const list = byDate.get(ev.date);
    if (list) list.push(ev);
    else byDate.set(ev.date, [ev]);
  }
  for (const [date, list] of byDate) byDate.set(date, sortDayEvents(list));
  return byDate;
}

/**
 * A catalogue text with React nodes in place of some of its placeholders: `parts` maps a placeholder to its
 * node ("From {start} to {end}" with each time in <bdi><time>). The text is resolved with marker characters
 * that a translation never contains, then split around them.
 */
function textWithNodes(resolve: (marks: Record<string, string>) => string, parts: Record<string, ReactNode>): ReactNode {
  const names = Object.keys(parts);
  const marks: Record<string, string> = {};
  names.forEach((name, i) => {
    marks[name] = `\u0000${i}\u0000`;
  });
  const text = resolve(marks);
  const out: ReactNode[] = [];
  const re = /\u0000(\d+)\u0000/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const name = names[Number(m[1])];
    out.push(<span key={`${name}-${m.index}`}>{parts[name]}</span>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** A wall-clock time as the row shows it: in the language's own clock, isolated for bidirectional text. */
function clock(date: string, time: string): ReactNode {
  return (
    <bdi>
      <time dateTime={`${date}T${time}`}>{formatClock(time)}</time>
    </bdi>
  );
}

/** "From 10:00 to 11:30" / "At 10:00" in words, so that right-to-left text can never reverse the range. */
export function eventTimeText(ev: Pick<CalendarEvent, 'date' | 'startTime' | 'endTime'>): ReactNode {
  if (ev.endTime) {
    return textWithNodes((m) => CET.timeRange(m.start, m.end), { start: clock(ev.date, ev.startTime), end: clock(ev.date, ev.endTime) });
  }
  return textWithNodes((m) => CET.timeStart(m.start), { start: clock(ev.date, ev.startTime) });
}

/** What to focus after a switch of view: a DOM id, or the row of an event (resolved against the list when the view is drawn). */
type FocusRequest = string | { row: number };

/** The window's own state; reset whenever another day (or the same day again) is opened. */
interface WindowState {
  /** The day this state belongs to (a state of another day is never shown). */
  date: string | null;
  view: CalendarDayView;
  /** The event being edited (null: adding, or the day view). Looked up again by id before it is written. */
  event: CalendarEvent | null;
  /**
   * The version of the event the person was shown, passed with the save and the delete as their base
   * (src/offline/facade.ts `baseFromShown`): the event as the form opened it. It follows a newer listed version
   * only in the form view, only while it has followed so far (`opened === event`; a clash ends that for good),
   * and only when no field she changed was changed to another value there (the merge effect below). So a
   * newer version she did not see in the form - in the confirmation, the discard step, or with a clashing
   * field - ends in a note on the save, never in a silent overwrite or a silent delete.
   */
  opened: CalendarEvent | null;
  /** What to focus after this switch of view (null: leave the focus where the Dialog put it). */
  focus: FocusRequest | null;
  /** Counts the requests, so that asking for the same target twice moves the focus again. */
  focusSeq: number;
  /** The polite message of the window ("The event ... was added."), heard through its own live region. */
  message: string;
  /** The assertive message of the form ("There are 2 errors in the form.", a refusal). */
  alert: string;
  /** The form's content, kept across the discard and delete steps. */
  draft: CalendarEventDraft;
  /** What the form was opened with: the draft is "dirty" when it differs. */
  baseline: CalendarEventDraft;
  errors: CalendarEventFormErrors;
  /** A refusal that belongs to no field, shown at the top of the form. */
  serverError: string | null;
  /** A save or a delete is running: nothing steps back, the button keeps the focus. */
  busy: boolean;
  /** A failed delete, said in the confirmation. */
  deleteError: string | null;
}

function freshState(date: string | null): WindowState {
  return {
    date,
    view: 'day',
    event: null,
    opened: null,
    focus: null,
    focusSeq: 0,
    message: '',
    alert: '',
    draft: EMPTY_CALENDAR_EVENT_DRAFT,
    baseline: EMPTY_CALENDAR_EVENT_DRAFT,
    errors: {},
    serverError: null,
    busy: false,
    deleteError: null,
  };
}

/** Waits for the list to be read again, at most RELOAD_WAIT_MS; never throws. */
function settle(reload: void | Promise<void>): Promise<void> {
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, RELOAD_WAIT_MS);
    Promise.resolve(reload)
      .catch(() => undefined)
      .then(() => {
        clearTimeout(timer);
        resolve();
      });
  });
}

/**
 * The app's global keyboard shortcuts that would act BEHIND the open window (src/hooks/useKeyboardShortcuts.ts
 * listens on `window`): Alt+digit and Alt+← (navigation), Ctrl/⌘+N and Ctrl/⌘+K (a new entry, search) and
 * "?" outside a field (a second dialog, "Keyboard shortcuts"). The window keeps them: a page change would
 * drop the window and whatever the form holds without asking, and "?" would stack a second dialog. Ctrl+L
 * (lock) is left alone: the lock screen covers every dialog by design. Returns what to do with the key:
 * 'stop' (keep it from the global handler) or 'block' (also cancel the browser's own meaning of it - Alt+←
 * is the browser's Back, Ctrl+N a new window), or null for every other key. A key that macOS's text system
 * owns inside a text field (Option+digit types a character, Option+← moves a word back, Control+K deletes
 * to the end of the line) keeps its default; the global handler ignores those keys there too.
 */
export function windowShortcutAction(e: KeyboardEvent): 'stop' | 'block' | null {
  if (e.ctrlKey && e.altKey) return null; // AltGr types characters
  const ctrl = e.ctrlKey || e.metaKey;
  const macText = isTextEntryTarget(e.target) && typeof navigator !== 'undefined' && isMacUserAgent(navigator.userAgent);
  if (e.altKey && !ctrl && !e.shiftKey) {
    if (/^[0-9]$/.test(e.key) || /^(?:Digit|Numpad)[0-9]$/.test(e.code)) return 'stop';
    if (e.key === 'ArrowLeft') return macText ? 'stop' : 'block';
    return null;
  }
  if (ctrl && !e.altKey && !e.shiftKey) {
    const key = e.key.toLowerCase();
    if (key !== 'n' && key !== 'k') return null;
    return macText && !e.metaKey ? 'stop' : 'block';
  }
  if (e.key === '?' && !ctrl && !e.altKey && !isEditableTarget(e.target)) return 'block';
  return null;
}

/** A live-region message that differs from the one shown, so that the same words are said again (a zero-width space toggles). */
function freshAnnouncement(previous: string, text: string): string {
  return previous === text ? text + String.fromCharCode(0x200b) : text;
}

/** The server's field of a refusal, as a field of the form (null: the refusal belongs to no field). */
function formFieldOf(field: string | null): CalendarEventFormField | null {
  return field !== null && (CALENDAR_EVENT_FIELD_ORDER as readonly string[]).includes(field) ? (field as CalendarEventFormField) : null;
}

export interface CalendarDayDialogProps {
  /** The civil day whose window is open, or null when it is closed. */
  date: string | null;
  /** Closes the window (the page forgets the day; the Dialog gives the focus back to the pressed cell). */
  onClose: () => void;
  /** The calendar system the grid shows (the window's title says the date in it). */
  system: CalendarSystem;
  /** The grid's data of the day (its entries); null when the month has not reported it. */
  day: CalendarDay | null;
  /** See CalendarDayEventsStatus. */
  eventsStatus: CalendarDayEventsStatus;
  /** The day's events, sorted (sortDayEvents); empty unless `eventsStatus` is 'ready'. */
  events: readonly CalendarEvent[];
  /** The whole events answer of the month as the api gave it (it may carry the "partial" mark). */
  eventsSource?: unknown;
  /** Reads the month's events again ("Try again" after a failed read; the form after a save or a delete). */
  onReloadEvents: () => void | Promise<void>;
}

export function CalendarDayDialog({ date, onClose, system, day, eventsStatus, events, eventsSource, onReloadEvents }: CalendarDayDialogProps) {
  const navigate = useNavigate();
  const locale = useLocale();
  const { settings } = useSettings();
  const [stored, setStored] = useState<WindowState>(() => freshState(date));
  // A state left from another day (or from before the window closed) is never shown: a new opening starts in the day view.
  const state = stored.date === date ? stored : freshState(date);
  if (stored !== state) setStored(state);
  const open = date !== null;

  /** The row whose event should have the focus in the day view (followed when its id changes); null: none. */
  const pendingRow = useRef<number | null>(null);
  /** True while the window itself moves the focus (so the focus tracking can tell it from the person's own moves). */
  const programmatic = useRef(false);
  /** The browser sent a `cancel` that could not be prevented: its `close` follows (see stepBack). */
  const unpreventedCancel = useRef(false);

  /** Changes the window's state (of this day). */
  const update = (change: (s: WindowState) => Partial<WindowState>) => {
    setStored((prev) => {
      const base = prev.date === date ? prev : freshState(date);
      return { ...base, ...change(base) };
    });
  };

  /** Switches the view and names what gets the focus afterwards. */
  const go = (
    view: CalendarDayView,
    changes: {
      event?: CalendarEvent | null;
      focus?: FocusRequest | null;
      message?: string;
      form?: Partial<Pick<WindowState, 'draft' | 'baseline' | 'errors' | 'serverError' | 'busy'>>;
    } = {},
  ) => {
    update((base) => ({
      view,
      event: changes.event === undefined ? base.event : changes.event,
      opened: changes.event === undefined ? base.opened : changes.event,
      focus: changes.focus === undefined ? null : changes.focus,
      focusSeq: base.focusSeq + 1,
      message: changes.message ?? '',
      alert: '',
      deleteError: null,
      ...changes.form,
    }));
  };

  /** Opens the form for a new event (null) or for an event of the list: a fresh draft, the focus on the name. */
  const openForm = (event: CalendarEvent | null) => {
    const draft = event ? draftOfEvent(event) : EMPTY_CALENDAR_EVENT_DRAFT;
    go('form', { event, focus: CALENDAR_EVENT_NAME_FIELD_ID, form: { draft, baseline: draft, errors: {}, serverError: null, busy: false } });
  };

  /**
   * The id under which the list shows an event the window holds: the same id, or - when a local negative
   * id was replaced by the server's (ENGINE-HANDOVER section 4) - the server's id; null when the event is
   * no longer listed.
   */
  const listedIdOf = (id: number): number | null => {
    if (events.some((e) => e.id === id)) return id;
    const serverId = id < 0 ? offline.serverIdOf(id) : null;
    if (serverId !== null && events.some((e) => e.id === serverId)) return serverId;
    return null;
  };

  /**
   * The focus target of the day view for an event that was being edited: its row - also when its id
   * changed under it -, else (the event is gone) "Add event".
   */
  const rowFocusTarget = (id: number | null): string => {
    const listed = id === null ? null : listedIdOf(id);
    return listed === null ? CALENDAR_DAY_ADD_EVENT_ID : calendarEventRowId(listed);
  };

  const formDirty = state.view !== 'day' && draftHasChanges(state.draft, state.baseline);

  // The reading of calendarDayWindowHasUnsavedChanges (a layout effect: current before the browser paints).
  const holdsUnsaved = open && (formDirty || state.busy);
  useLayoutEffect(() => {
    unsavedChangesInWindow = holdsUnsaved;
    return () => {
      unsavedChangesInWindow = false;
    };
  }, [holdsUnsaved]);

  /** Back to the day view without saving: the focus on the edited event's row, or on "Add event". */
  const leaveForm = () => go('day', { event: null, focus: rowFocusTarget(state.event?.id ?? null) });

  /**
   * Escape, ✕, the phone's Back and the backdrop: one step back (see the module comment). Nothing while saving.
   *
   * The browser may close the native <dialog> on Escape by itself: Chromium's close watcher sends a `cancel`
   * that cannot be prevented when the page has had no user activation since the last prevented one (two
   * presses of Escape in a row - the form, then the discard step), then closes the element and sends
   * `close`, which the Dialog also reports here. The window is still open in its own state then, so it is
   * shown again (`showModal`), and that `close` is not a second step back.
   */
  const stepBack = () => {
    const dlg = document.getElementById(CALENDAR_DAY_DIALOG_ID) as HTMLDialogElement | null;
    const closedByBrowser = dlg !== null && !dlg.open;
    const tailOfCancel = closedByBrowser && unpreventedCancel.current;
    if (closedByBrowser) unpreventedCancel.current = false;
    if (closedByBrowser && (tailOfCancel || state.busy || state.view !== 'day')) {
      try {
        dlg.showModal();
      } catch {
        dlg.setAttribute('open', '');
      }
      // The browser gave the focus back to the pressed day: put it where this view had it.
      update((base) => ({ focusSeq: base.focusSeq + 1 }));
      if (tailOfCancel) return;
    }
    if (state.busy) return;
    switch (state.view) {
      case 'confirm':
        go('form', { focus: CALENDAR_EVENT_DELETE_BUTTON_ID });
        return;
      case 'discard':
        go('form', { focus: CALENDAR_EVENT_NAME_FIELD_ID });
        return;
      case 'form':
        if (formDirty) go('discard', { focus: CALENDAR_EVENT_DISCARD_KEEP_ID });
        else leaveForm();
        return;
      case 'day':
        onClose();
        return;
    }
  };

  /** Focuses an element on the window's own behalf. */
  const focusElement = (el: HTMLElement | null) => {
    if (!el) return;
    programmatic.current = true;
    try {
      el.focus();
    } finally {
      programmatic.current = false;
    }
  };

  /** Follows the person's own focus in the day view: a row they reach is the one to keep focused. */
  const trackFocus = (e: FocusEvent<HTMLElement>) => {
    const rowId = (e.target as HTMLElement).dataset?.eventId;
    if (rowId !== undefined) pendingRow.current = Number(rowId);
    else if (!programmatic.current) pendingRow.current = null;
  };

  // A `cancel` the page could not prevent (see stepBack): the `close` that follows is its tail.
  useEffect(() => {
    unpreventedCancel.current = false;
    const dlg = document.getElementById(CALENDAR_DAY_DIALOG_ID);
    if (!open || !dlg) return;
    const onCancel = (e: Event) => {
      if (!e.cancelable) unpreventedCancel.current = true;
    };
    // The global shortcuts stop at the window (windowShortcutAction): one window, nothing dropped by a key.
    const onKeyDown = (e: KeyboardEvent) => {
      const action = windowShortcutAction(e);
      if (action === null) return;
      e.stopPropagation();
      if (action === 'block') e.preventDefault();
    };
    dlg.addEventListener('cancel', onCancel);
    dlg.addEventListener('keydown', onKeyDown);
    return () => {
      dlg.removeEventListener('cancel', onCancel);
      dlg.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  // A new opening follows no row.
  useLayoutEffect(() => {
    pendingRow.current = null;
  }, [open, date]);

  // Moves the focus after a switch of view (the Dialog itself focuses only when it opens). The target
  // falls back to the title, which always exists, so the focus never drops to <body> behind the dialog.
  useLayoutEffect(() => {
    if (!open || !state.focus) return;
    const request = state.focus;
    let target: string;
    if (typeof request === 'string') {
      target = request;
      pendingRow.current = rowIdOf(request);
    } else {
      pendingRow.current = request.row;
      target = rowFocusTarget(request.row);
    }
    focusElement(document.getElementById(target) ?? document.getElementById(CALENDAR_DAY_TITLE_ID));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, state.view, state.event?.id, state.focus, state.focusSeq]);

  // The day view keeps the focus on its row when the list changes under it: a row that arrives after the
  // save (the list was read again later), a row whose id became the server's after the upload, or a row
  // that left the list ("Add event" then). The person's own focus elsewhere is never taken away.
  // A focused control that leaves the view without being pressed - "Add event" and the rows when the
  // server's info no longer offers events, "Try again" when a quiet re-read worked - would take the focus
  // to <body> inside the open window: it goes to "Add event", else to the heading of the list.
  useLayoutEffect(() => {
    if (!open || state.view !== 'day') return;
    const active = document.activeElement as HTMLElement | null;
    const dialogEl = document.getElementById(CALENDAR_DAY_DIALOG_ID) as HTMLDialogElement | null;
    const inside = active !== null && active !== document.body && dialogEl !== null && dialogEl.contains(active);
    if (pendingRow.current !== null) {
      const el = document.getElementById(rowFocusTarget(pendingRow.current));
      if (el && active === el) return;
      // "Add event" or the title hold the focus only because the window put it there while it waited for the row.
      const placedByWindow = inside && (active.id === CALENDAR_DAY_ADD_EVENT_ID || active.id === CALENDAR_DAY_TITLE_ID);
      if (el && (!inside || placedByWindow)) {
        focusElement(el);
        return;
      }
    }
    // Only while the window is shown (the Dialog opens it and records the pressed day after this effect).
    if (dialogEl?.open && (active === null || active === document.body)) {
      focusElement(document.getElementById(CALENDAR_DAY_ADD_EVENT_ID) ?? document.getElementById(CALENDAR_DAY_EVENTS_HEADING_ID));
    }
  });

  // "Try again" (onRetry): its answer is said in the window's own region - the button disappears while the
  // month is read again, so nothing else would tell a screen reader. A failure puts the focus back on it.
  const retrying = useRef(false);
  useEffect(() => {
    if (!retrying.current || !open) return;
    if (eventsStatus === 'failed') {
      retrying.current = false;
      update((base) => ({ message: freshAnnouncement(base.message, CET.eventsLoadFailed) }));
      focusElement(document.getElementById(CALENDAR_DAY_RETRY_ID));
    } else if (eventsStatus === 'ready') {
      retrying.current = false;
      update((base) => ({ message: freshAnnouncement(base.message, events.length > 0 ? ET.hasEvent(events.length) : CET.noEvents) }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eventsStatus]);

  // An event open in the form, confirmation or discard step that the list now shows in a newer version
  // (changed on another device, or its local id became the server's): the window holds the newer version,
  // so a save never writes the old content back over it. A field the person has not changed takes the
  // newer value; a field they changed keeps what they typed.
  useEffect(() => {
    if (!open || state.view === 'day' || !state.event) return;
    const id = listedIdOf(state.event.id);
    const listed = id === null ? undefined : events.find((e) => e.id === id);
    if (!listed) return;
    const fresh = draftOfEvent(listed);
    if (listed.id === state.event.id && listed.updatedAt === state.event.updatedAt && !draftHasChanges(fresh, state.baseline)) return;
    update((base) => {
      if (!base.event) return {};
      const keep = <K extends CalendarEventFormField>(k: K): CalendarEventDraft[K] => (base.draft[k] === base.baseline[k] ? fresh[k] : base.draft[k]);
      const draft: CalendarEventDraft = { name: keep('name'), description: keep('description'), startTime: keep('startTime'), endTime: keep('endTime'), reminder: keep('reminder') };
      // The base of the save (`opened`) follows the newer version only when she sees it in the form and nothing
      // she changed is overwritten by it: the form view, followed so far, the same day, no clashing field.
      const clash = CALENDAR_EVENT_FIELD_ORDER.some((k) => base.draft[k] !== base.baseline[k] && fresh[k] !== base.baseline[k] && fresh[k] !== base.draft[k]);
      const follows = base.view === 'form' && base.opened === base.event && listed.date === base.event.date && !clash;
      // focus null: the request of this view was served already; the person's place in the form stays.
      return { event: listed, opened: follows ? listed : base.opened, baseline: fresh, draft, focus: null };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, state.view, state.event, events]);

  /** Leaves for another page: the window closes first, in the same handler (one dialog, nothing left open). */
  const leave = (to: string) => {
    onClose();
    navigate(to);
  };

  /** Changes fields of the draft; editing a field clears its error. */
  const changeDraft = (changes: Partial<CalendarEventDraft>) => {
    update((base) => {
      const errors = { ...base.errors };
      for (const key of Object.keys(changes) as CalendarEventFormField[]) delete errors[key];
      // A message about the old content is not left standing: a new problem is said afresh.
      return { draft: { ...base.draft, ...changes }, errors, alert: '' };
    });
  };

  /** The add / save of the form: validate, send, then back to the day view with the focus on the row. */
  const submit = async () => {
    if (!date || state.view !== 'form' || state.busy) return;
    const check = checkCalendarEventDraft(date, state.draft);
    if (!check.input) {
      update((base) => ({ errors: check.errors, serverError: check.formError, alert: freshAnnouncement(base.alert, T.fixErrors(check.count)) }));
      const first = CALENDAR_EVENT_FIELD_ORDER.find((k) => check.errors[k]);
      if (first) focusElement(document.getElementById(CALENDAR_EVENT_FIELD_IDS[first]));
      return;
    }
    const editing = state.event;
    update(() => ({ errors: {}, serverError: null, alert: '', busy: true }));
    try {
      const listed = editing ? (listedIdOf(editing.id) ?? editing.id) : null;
      const saved = listed !== null ? await calendarApi.updateEvent(listed, check.input, state.opened ?? undefined) : await calendarApi.createEvent(check.input);
      const waiting = savedOnDevice(saved, { kind: 'calEvent', id: saved.id });
      if (waiting) markSavedOnDeviceShown();
      const said = editing ? CET.saved(saved.name) : CET.added(saved.name);
      await settle(onReloadEvents());
      go('day', {
        event: null,
        focus: { row: saved.id },
        message: waiting ? `${said} ${tr('shell.sync.savedOnDevice')}` : said,
        form: { busy: false },
      });
    } catch (e) {
      const message = errorMessage(e) || T.genericError;
      const field = formFieldOf(errorField(e));
      if (field) {
        update((base) => ({ busy: false, errors: { [field]: message }, alert: freshAnnouncement(base.alert, message) }));
        focusElement(document.getElementById(CALENDAR_EVENT_FIELD_IDS[field]));
      } else {
        update((base) => ({ busy: false, serverError: message, alert: freshAnnouncement(base.alert, message) }));
      }
    }
  };

  /** The delete of the confirmation: back to the day view, the focus on "Add event". */
  const confirmDelete = async () => {
    const ev = state.event;
    if (!ev || state.view !== 'confirm' || state.busy) return;
    update(() => ({ busy: true, deleteError: null }));
    try {
      const id = listedIdOf(ev.id) ?? ev.id;
      await calendarApi.removeEvent(id, state.opened ?? undefined);
      const waiting = savedOnDevice(undefined, { kind: 'calEvent', id });
      if (waiting) markSavedOnDeviceShown();
      const said = CET.deleted(ev.name);
      await settle(onReloadEvents());
      go('day', { event: null, focus: CALENDAR_DAY_ADD_EVENT_ID, message: waiting ? `${said} ${tr('shell.sync.savedOnDevice')}` : said, form: { busy: false } });
    } catch (e) {
      update(() => ({ busy: false, deleteError: errorMessage(e) || T.genericError }));
    }
  };

  const systemDate = date && system !== 'gregorian' ? systemDateText(system, date, locale) : null;
  const systemDateLine = systemDate === null ? null : system === 'hebrew' ? CX.hebrewDateValue(systemDate) : CX.hijriDateValue(systemDate);
  // The full date as the day page writes it, then (Hebrew / Hijri grid) the date in that calendar: one
  // string, so the dialog's accessible name reads exactly what is shown.
  const dayTitle = date ? (systemDateLine ? `${formatHebrewDate(date)} · ${systemDateLine}` : formatHebrewDate(date)) : null;
  const eventName = (ev: CalendarEvent) => <bdi>{ev.name}</bdi>;

  let title: ReactNode = dayTitle;
  let body: ReactNode = null;
  let footer: ReactNode = null;
  let describedBy: string | undefined;
  if (date) {
    switch (state.view) {
      case 'day':
        body = (
          <DayView
            date={date}
            day={day}
            eventsStatus={eventsStatus}
            events={events}
            eventsSource={eventsSource}
            onLeave={leave}
            onOpenEvent={(ev) => openForm(ev)}
            onAddEvent={() => openForm(null)}
            onFocusIn={trackFocus}
            onRetry={() => {
              // "Try again" disappears while the month is read again: the focus waits on the heading of the list.
              go('day', { focus: CALENDAR_DAY_EVENTS_HEADING_ID });
              retrying.current = true;
              void onReloadEvents();
            }}
          />
        );
        break;
      case 'form':
        title = state.event ? textWithNodes((m) => CET.editTitle(m.name), { name: eventName(state.event) }) : CET.addTitle;
        describedBy = CALENDAR_EVENT_FOR_DATE_ID;
        body = (
          <CalendarEventForm
            date={date}
            draft={state.draft}
            errors={state.errors}
            serverError={state.serverError}
            remindersEnabled={settings.remindersEnabled}
            onChange={changeDraft}
            onSubmit={() => void submit()}
          />
        );
        footer = (
          <>
            {state.event && (
              <Button
                id={CALENDAR_EVENT_DELETE_BUTTON_ID}
                variant="danger"
                className="calendar-event__delete"
                onClick={() => {
                  if (!state.busy) go('confirm', { focus: CALENDAR_EVENT_CONFIRM_CANCEL_ID });
                }}
              >
                {CET.deleteEvent}
              </Button>
            )}
            <Button variant="secondary" onClick={stepBack}>
              {T.cancel}
            </Button>
            <Button onClick={() => void submit()} loading={state.busy}>
              {state.event ? T.save : CET.submitAdd}
            </Button>
          </>
        );
        break;
      case 'discard':
        title = CET.discardTitle;
        describedBy = CALENDAR_EVENT_DISCARD_MESSAGE_ID;
        body = <p id={CALENDAR_EVENT_DISCARD_MESSAGE_ID}>{CET.discardMessage}</p>;
        footer = (
          <>
            <Button id={CALENDAR_EVENT_DISCARD_KEEP_ID} variant="secondary" onClick={() => go('form', { focus: CALENDAR_EVENT_NAME_FIELD_ID })}>
              {CET.discardKeep}
            </Button>
            <Button variant="danger" onClick={leaveForm}>
              {CET.discardConfirm}
            </Button>
          </>
        );
        break;
      case 'confirm':
        title = state.event ? textWithNodes((m) => CET.deleteConfirmTitle(m.name), { name: eventName(state.event) }) : CET.deleteEvent;
        describedBy = CALENDAR_EVENT_CONFIRM_MESSAGE_ID;
        body = (
          <>
            <p id={CALENDAR_EVENT_CONFIRM_MESSAGE_ID}>{CET.deleteConfirmMessage}</p>
            {state.deleteError && (
              <p role="alert" className="field__error">
                {state.deleteError}
              </p>
            )}
          </>
        );
        footer = (
          <>
            <Button id={CALENDAR_EVENT_CONFIRM_CANCEL_ID} variant="secondary" onClick={stepBack}>
              {T.cancel}
            </Button>
            <Button variant="danger" loading={state.busy} onClick={() => void confirmDelete()}>
              {T.delete}
            </Button>
          </>
        );
        break;
    }
  }

  return (
    <Dialog
      open={open}
      onClose={stepBack}
      title={title}
      footer={footer}
      describedBy={describedBy}
      id={CALENDAR_DAY_DIALOG_ID}
      className="calendar-day"
      closeOnBackdrop={state.view === 'day'}
    >
      {body}
      <LiveRegion politeness="polite" message={state.message} />
      <LiveRegion politeness="assertive" message={state.alert} />
    </Dialog>
  );
}

interface DayViewProps {
  date: string;
  day: CalendarDay | null;
  eventsStatus: CalendarDayEventsStatus;
  events: readonly CalendarEvent[];
  eventsSource?: unknown;
  onLeave: (to: string) => void;
  onOpenEvent: (event: CalendarEvent) => void;
  onAddEvent: () => void;
  onRetry: () => void;
  /** Every focus move inside the view (the window follows a focused row when its id changes). */
  onFocusIn: (e: FocusEvent<HTMLElement>) => void;
}

/** The day view: the entry part, then the events (or why there are none to show), then "Add event". */
function DayView({ date, day, eventsStatus, events, eventsSource, onLeave, onOpenEvent, onAddEvent, onRetry, onFocusIn }: DayViewProps) {
  const entryCount = day?.hasEntry ? Math.max(1, day.entryCount) : 0;
  return (
    <div className="calendar-day__view" onFocus={onFocusIn}>
      <div className="calendar-day__entries">
        {entryCount > 0 ? (
          <Button variant="primary" block onClick={() => onLeave(PATHS.day(date))}>
            {CET.viewEntries(entryCount)}
          </Button>
        ) : (
          <>
            <Button variant="secondary" block onClick={() => onLeave(`${PATHS.newEntry}?date=${date}`)}>
              {ET.newEntryForDay}
            </Button>
            <Button variant="ghost" block className="calendar-day__link" onClick={() => onLeave(PATHS.day(date))}>
              {ET.toDay}
            </Button>
          </>
        )}
      </div>

      <section className="calendar-day__events" aria-labelledby={CALENDAR_DAY_EVENTS_HEADING_ID}>
        <h3 id={CALENDAR_DAY_EVENTS_HEADING_ID} className="calendar-day__heading" tabIndex={-1}>
          {CET.eventsHeading}
        </h3>
        {eventsStatus === 'unavailable' && <p className="calendar-day__note">{CET.eventsUnavailable}</p>}
        {eventsStatus === 'loading' && <Spinner />}
        {eventsStatus === 'failed' && (
          <div className="calendar-day__failed">
            <p className="calendar-day__note">{CET.eventsLoadFailed}</p>
            <Button id={CALENDAR_DAY_RETRY_ID} variant="secondary" size="sm" onClick={onRetry}>
              {T.retry}
            </Button>
          </div>
        )}
        {eventsStatus === 'ready' && (
          <>
            <PartialViewHint value={eventsSource} />
            {/* role="list": WebKit (Safari, the iPhone and Mac apps) drops the list role of a list without bullets. */}
            {events.length > 0 ? (
              <ul className="calendar-day__list" role="list">
                {events.map((ev) => (
                  <li key={ev.id}>
                    <EventRow event={ev} onOpen={() => onOpenEvent(ev)} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="calendar-day__note">{CET.noEvents}</p>
            )}
          </>
        )}
        {eventsStatus !== 'unavailable' && (
          <Button id={CALENDAR_DAY_ADD_EVENT_ID} variant="primary" block onClick={onAddEvent}>
            {CET.addEvent}
          </Button>
        )}
      </section>
    </div>
  );
}

/** One event of the day: a button whose accessible name is what it shows (name, times, reminder, badge). */
function EventRow({ event, onOpen }: { event: CalendarEvent; onOpen: () => void }) {
  return (
    <Button id={calendarEventRowId(event.id)} data-event-id={event.id} variant="ghost" block className="calendar-day__event" onClick={onOpen}>
      {/* The spaces between the lines keep the words of the accessible name apart (the lines are flex items). */}
      <bdi className="calendar-day__event-name">{event.name}</bdi>{' '}
      <span className="calendar-day__event-line">{eventTimeText(event)}</span>{' '}
      {event.reminder !== 'none' && (
        <>
          <span className="calendar-day__event-line">{CET.reminderLine(CET.reminder(event.reminder))}</span>{' '}
        </>
      )}
      <PendingBadge kind="calEvent" id={event.id} record={event} />
    </Button>
  );
}
