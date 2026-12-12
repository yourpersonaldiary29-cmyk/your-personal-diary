/**
 * The window of a day on the calendar page, its DAY VIEW (package 3, part W1): a press on a day opens it;
 * the way to the day's entries (only with an entry, with its plural forms) or, without an entry, "New
 * entry for this day" and "To the day summary"; the list of the day's calendar events (or the sentence
 * that there are none), "Add event"; a failed read and a server without calendar events; Escape, the ✕
 * and the backdrop close the window and the focus comes back to the pressed day; one dialog at a time
 * (watchOpenDialogs, emulateModalLayer). Rendered through the real CalendarPage with a mocked api.
 * Part W2, THE FORM AND ITS STEPS: the fields in the owner's order and the five reminder choices; the
 * validation with the shared validator (each problem, the assertive count, the focus on the first invalid
 * field, end before start, a server refusal on its field or at the top); busy keeps the focus and nothing
 * steps back; a save goes back to the day view with the focus on the row and a polite message (also the
 * "saved on this device" sentence); editing; the discard step and the delete confirmation as views of the
 * same dialog (one dialog at a time, the exact history, the focus never on <body>); the three hints; the
 * phone frame; Arabic. Fictional data only.
 */
import { afterEach, beforeEach, describe, expect, it, onTestFinished, vi } from 'vitest';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { Route, Routes, useLocation, useNavigate, type NavigateFunction } from 'react-router-dom';
import type { CalendarDay, CalendarEvent, CalendarMonth } from '@shared/types';
import * as api from '@/api';
import { __resetConnectionForTests, ApiClientError, setServerInfo } from '@/api';
import { T } from '@/constants/texts';
import { setCurrentLocale } from '@/i18n/runtime';
import { pinLocaleForTests } from '@/i18n/test-utils';
import { fakeServerInfo } from '@/offline/test-utils/fake-sync-server';
import CalendarPage from '@/pages/CalendarPage';
import { CX, ET } from '@/pages/entries';
import { emulateModalLayer, watchOpenDialogs } from '@/test/dialog-watch';
import { renderWithProviders, type ProviderOptions } from '@/test/render';
import { handleBack } from '@/utils/back-handler';
import { daysInMonth, formatFullDate } from '@/utils/dates';
import { offline } from '@/offline';
import { markPending } from '@/offline/optimistic';
import { markPartial } from '@/offline/engine';
import { bumpDataVersion } from '@/offline/status';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import {
  CALENDAR_DAY_ADD_EVENT_ID,
  CALENDAR_DAY_EVENTS_HEADING_ID,
  CALENDAR_DAY_RETRY_ID,
  CALENDAR_EVENT_CONFIRM_CANCEL_ID,
  CALENDAR_EVENT_DELETE_BUTTON_ID,
  CALENDAR_EVENT_DISCARD_KEEP_ID,
  calendarDayWindowHasUnsavedChanges,
  calendarEventRowId,
  eventTimeText,
  groupEventsByDate,
  sortDayEvents,
} from './CalendarDayDialog';
import {
  CALENDAR_EVENT_FIELD_IDS,
  CALENDAR_EVENT_FOR_DATE_ID,
  CALENDAR_EVENT_HINT_IDS,
  CALENDAR_EVENT_SERVER_ERROR_ID,
  calendarEventReminderHints,
  checkCalendarEventDraft,
  draftHasChanges,
  EMPTY_CALENDAR_EVENT_DRAFT,
} from './CalendarEventForm';
import { CALENDAR_EVENT_TEXTS as CET } from './texts';

vi.mock('@/api', async (importOriginal) => {
  const { createApiMock } = await import('@/test/api-mock');
  return createApiMock(await importOriginal());
});

vi.setConfig({ testTimeout: 20_000 });

pinLocaleForTests('he');

const pad = (n: number) => String(n).padStart(2, '0');

/** Days with data: 7 September has one entry, 8 September two, 9 September three. */
const DATA: Record<string, Partial<CalendarDay>> = {
  '2026-09-07': { mood: 7, hasEntry: true, entryCount: 1 },
  '2026-09-08': { hasEntry: true, entryCount: 2 },
  '2026-09-09': { hasEntry: true, entryCount: 3 },
};

function monthData(year: number, month: number): CalendarMonth {
  const days: CalendarDay[] = Array.from({ length: daysInMonth(year, month) }, (_, i) => {
    const date = `${year}-${pad(month)}-${pad(i + 1)}`;
    return { date, mood: null, energy: null, stress: null, sleepHours: null, hasEntry: false, entryCount: 0, habitsCompleted: 0, habitsTotal: 0, titles: [], ...DATA[date] };
  });
  return { year, month, days };
}

function calEvent(id: number, date: string, startTime: string, name: string, extra: Partial<CalendarEvent> = {}): CalendarEvent {
  return { id, date, name, description: '', startTime, endTime: null, reminder: 'none', createdAt: '2026-09-01T08:00:00.000Z', updatedAt: '2026-09-01T08:00:00.000Z', ...extra };
}

/** 7 September: two events, listed by start time (not by id); 20 September: one. */
const EVENTS: CalendarEvent[] = [
  calEvent(5, '2026-09-07', '18:30', 'Choir rehearsal', { endTime: '20:00', reminder: '1d' }),
  calEvent(2, '2026-09-07', '10:00', 'רופא שיניים'),
  calEvent(3, '2026-09-20', '09:00', 'ארוחת בוקר'),
];

/** The diary's events as the mocked server holds them (a copy of EVENTS per test; the write mocks change it). */
let stored: CalendarEvent[] = [];

/** The address with its query (the new-entry link carries ?date=). */
function FullLocation() {
  const location = useLocation();
  return <p data-testid="full-location">{`${location.pathname}${location.search}`}</p>;
}

function renderPage(route = '/calendar?year=2026&month=9', options: Omit<ProviderOptions, 'route' | 'auth'> = {}) {
  return renderWithProviders(
    <Routes>
      <Route path="/calendar" element={<CalendarPage />} />
      <Route path="*" element={<FullLocation />} />
    </Routes>,
    { auth: 'authenticated', route, ...options },
  );
}

/**
 * Escape on the open dialog: the native <dialog> sends `cancel` (jsdom does not send it for the key
 * itself); the phone's Back button sends the same event (src/utils/back-handler.ts).
 */
function pressEscape(): void {
  const dialog = document.querySelector('dialog[open]');
  if (!dialog) throw new Error('no open dialog');
  fireEvent(dialog, new Event('cancel', { cancelable: true }));
}

/** The day button of the grid. */
function cell(date: string): HTMLElement {
  const el = document.querySelector<HTMLElement>(`button[data-date="${date}"]`);
  if (!el) throw new Error(`no cell for ${date}`);
  return el;
}

async function grid(): Promise<void> {
  await screen.findByText('ספטמבר 2026', { selector: 'caption' });
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(api.calendar.month).mockImplementation(async (year: number, month: number) => monthData(year, month));
  vi.mocked(api.calendar.range).mockImplementation(async (from: string, to: string) =>
    [...monthData(2026, 9).days, ...monthData(2026, 10).days].filter((d) => d.hasEntry && d.date >= from && d.date <= to),
  );
  stored = EVENTS.map((e) => ({ ...e }));
  vi.mocked(api.calendar.events).mockImplementation(async (from: string, to: string) => stored.filter((e) => e.date >= from && e.date <= to));
  act(() => setServerInfo(fakeServerInfo({ calendarEvents: 1 })));
});

afterEach(() => {
  __resetConnectionForTests();
});

describe('the window of a day: the way to the entries', () => {
  it('a day with one entry: "View the entry written on this day" has the focus and leads to the day summary', async () => {
    const { user } = renderPage();
    await grid();
    await user.click(cell('2026-09-07'));
    const dialog = await screen.findByRole('dialog', { name: formatFullDate('2026-09-07') });
    const view = within(dialog).getByRole('button', { name: 'לצפייה ברשומה שנכתבה ביום זה' });
    expect(view).toHaveFocus();
    // Never the two buttons of a day without an entry.
    expect(within(dialog).queryByRole('button', { name: ET.newEntryForDay })).toBeNull();
    expect(within(dialog).queryByRole('button', { name: ET.toDay })).toBeNull();

    const watch = watchOpenDialogs();
    await user.click(view);
    expect(await screen.findByTestId('full-location')).toHaveTextContent(/^\/day\/2026-09-07$/);
    watch.stop();
    // The window closed in the same handler: nothing stayed open.
    expect(watch.max).toBe(1);
    expect(watch.openNow()).toEqual([]);
  });

  it('the button says how many entries: two (Hebrew dual) and three; in English one and three', async () => {
    expect(CET.viewEntries(2)).toBe('לצפייה בשתי הרשומות שנכתבו ביום זה');
    expect(CET.viewEntries(3)).toBe('לצפייה ב-3 הרשומות שנכתבו ביום זה');
    const { user } = renderPage();
    await grid();
    await user.click(cell('2026-09-08'));
    expect(await screen.findByRole('button', { name: 'לצפייה בשתי הרשומות שנכתבו ביום זה' })).toHaveFocus();
    pressEscape();
    await user.click(cell('2026-09-09'));
    expect(await screen.findByRole('button', { name: 'לצפייה ב-3 הרשומות שנכתבו ביום זה' })).toHaveFocus();

    setCurrentLocale('en');
    expect(CET.viewEntries(1)).toBe('View the entry written on this day');
    expect(CET.viewEntries(3)).toBe('View the 3 entries written on this day');
  });

  it('a day without an entry: "New entry for this day" (to /new?date=) and "To the day summary"', async () => {
    const first = renderPage();
    await grid();
    await first.user.click(cell('2026-09-20'));
    const dialog = await screen.findByRole('dialog', { name: formatFullDate('2026-09-20') });
    const newEntry = within(dialog).getByRole('button', { name: ET.newEntryForDay });
    expect(newEntry).toHaveFocus();
    expect(within(dialog).queryByRole('button', { name: /לצפייה ב/ })).toBeNull();
    await first.user.click(newEntry);
    expect(await screen.findByTestId('full-location')).toHaveTextContent(/^\/new\?date=2026-09-20$/);
    first.unmount();

    const second = renderPage();
    await grid();
    await second.user.click(cell('2026-09-21'));
    await second.user.click(await screen.findByRole('button', { name: ET.toDay }));
    expect(await screen.findByTestId('full-location')).toHaveTextContent(/^\/day\/2026-09-21$/);
  });
});

describe('the window of a day: the events', () => {
  it('lists the day\'s events by start time, each a button with the name in <bdi>, the times in words and the reminder', async () => {
    const { user } = renderPage();
    await grid();
    await user.click(cell('2026-09-07'));
    const dialog = await screen.findByRole('dialog');
    const heading = await within(dialog).findByRole('heading', { level: 3, name: 'אירועים ביום זה' });
    const list = await within(dialog).findByRole('list');
    const rows = within(list).getAllByRole('button');
    expect(rows.map((r) => r.id)).toEqual([calendarEventRowId(2), calendarEventRowId(5)]);
    expect(heading.compareDocumentPosition(list) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

    // The accessible name is what the row shows.
    expect(rows[0]).toHaveAccessibleName('רופא שיניים בשעה 10:00');
    expect(rows[1]).toHaveAccessibleName('Choir rehearsal מ-18:30 עד 20:00 תזכורת: יום לפני');
    expect(rows[1].querySelector('bdi.calendar-day__event-name')).toHaveTextContent(/^Choir rehearsal$/);
    // Each time is its own isolated <time>, so right-to-left text cannot turn the range around.
    const times = rows[1].querySelectorAll('bdi > time');
    expect([...times].map((t) => t.getAttribute('datetime'))).toEqual(['2026-09-07T18:30', '2026-09-07T20:00']);
    expect(rows[0].querySelector('.calendar-day__event-line + .calendar-day__event-line')).toBeNull(); // no reminder line for "none"

    const add = within(dialog).getByRole('button', { name: 'הוספת אירוע' });
    expect(add).toHaveAttribute('id', CALENDAR_DAY_ADD_EVENT_ID);
    expect(list.compareDocumentPosition(add) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(dialog).queryByText(CET.noEvents)).toBeNull();
  });

  it('a day without events says so, and offers "Add event"', async () => {
    const { user } = renderPage();
    await grid();
    await user.click(cell('2026-09-01'));
    const dialog = await screen.findByRole('dialog');
    expect(await within(dialog).findByText('אין עדיין אירועים ביום זה.')).toBeInTheDocument();
    expect(within(dialog).queryByRole('list')).toBeNull();
    expect(within(dialog).getByRole('button', { name: 'הוספת אירוע' })).toBeInTheDocument();
  });

  it('a failed read: the sentence and "Try again", and "Add event" stays', async () => {
    vi.mocked(api.calendar.events).mockRejectedValue(new Error('boom'));
    const { user } = renderPage();
    await grid();
    await waitFor(() => expect(api.calendar.events).toHaveBeenCalled());
    await user.click(cell('2026-09-07'));
    const dialog = await screen.findByRole('dialog');
    expect(await within(dialog).findByText('לא ניתן היה לטעון את האירועים של היום הזה.')).toBeInTheDocument();
    expect(within(dialog).getByRole('button', { name: T.retry })).toBeInTheDocument();
    expect(within(dialog).getByRole('button', { name: 'הוספת אירוע' })).toBeInTheDocument();
    expect(within(dialog).queryByRole('list')).toBeNull();
    // The entry part is not touched by the events.
    expect(within(dialog).getByRole('button', { name: 'לצפייה ברשומה שנכתבה ביום זה' })).toHaveFocus();
  });

  it('a server without calendar events: the sentence instead of the list and "Add event", and no events request', async () => {
    act(() => setServerInfo(fakeServerInfo({ calendarEvents: undefined })));
    const { user } = renderPage();
    await grid();
    await user.click(cell('2026-09-07'));
    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByText('אירועים יהיו זמינים אחרי שהשרת של היומן יעודכן.')).toBeInTheDocument();
    expect(within(dialog).queryByRole('button', { name: 'הוספת אירוע' })).toBeNull();
    expect(within(dialog).queryByRole('list')).toBeNull();
    expect(within(dialog).getByRole('button', { name: 'לצפייה ברשומה שנכתבה ביום זה' })).toBeInTheDocument();
    expect(api.calendar.events).not.toHaveBeenCalled();
  });

  it('the Hebrew calendar: the title adds the Hebrew date; the events of the day are those of its civil date', async () => {
    const { user } = renderPage('/calendar?system=hebrew&year=5787&month=1');
    await screen.findByText('תשרי תשפ״ז', { selector: 'caption' });
    await waitFor(() => expect(cell('2026-09-20').querySelector('.calendar__events')).not.toBeNull());
    await user.click(cell('2026-09-20'));
    const dialog = await screen.findByRole('dialog');
    expect(dialog).toHaveAccessibleName(`${formatFullDate('2026-09-20')} · תאריך עברי: ט׳ בתשרי תשפ״ז`);
    const rows = within(await within(dialog).findByRole('list')).getAllByRole('button');
    expect(rows).toHaveLength(1);
    expect(rows[0]).toHaveAccessibleName('ארוחת בוקר בשעה 09:00');
  });
});

describe('the window of a day: closing, the focus, one dialog', () => {
  let restoreLayer: () => void;
  beforeEach(() => {
    restoreLayer = emulateModalLayer();
  });
  afterEach(() => restoreLayer());

  it('Escape, the ✕ and the backdrop close the day view; the focus comes back to the pressed day, still the tab stop', async () => {
    const { user } = renderPage();
    await grid();
    const day = cell('2026-09-07');
    const title = formatFullDate('2026-09-07');
    const watch = watchOpenDialogs();

    // Enter (keyboard) - then Escape.
    act(() => day.focus());
    await user.keyboard('{Enter}');
    await screen.findByRole('dialog', { name: title });
    expect(day).toHaveAttribute('tabindex', '0');
    pressEscape();
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(day).toHaveFocus();

    // Space - then the ✕.
    await user.keyboard(' ');
    const dialog = await screen.findByRole('dialog', { name: title });
    await user.click(within(dialog).getByRole('button', { name: T.close }));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(day).toHaveFocus();

    // A mouse press - then the backdrop (a click whose target is the <dialog> itself).
    await user.click(cell('2026-09-20'));
    const third = await screen.findByRole('dialog', { name: formatFullDate('2026-09-20') });
    fireEvent.click(third);
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(cell('2026-09-20')).toHaveFocus();
    expect(cell('2026-09-20')).toHaveAttribute('tabindex', '0');
    expect(day).toHaveAttribute('tabindex', '-1');

    watch.stop();
    expect(watch.max).toBe(1);
    expect(watch.history).toEqual([[], [title], [], [title], [], [formatFullDate('2026-09-20')], []]);
    expect(document.activeElement).not.toBe(document.body);
  });

  it('"Add event" and a row switch the view inside the same dialog; Escape steps back one view, onto the button or the row', async () => {
    const { user } = renderPage();
    await grid();
    const day = cell('2026-09-07');
    const title = formatFullDate('2026-09-07');
    act(() => day.focus());
    const watch = watchOpenDialogs();
    await user.keyboard('{Enter}');
    const dialog = await screen.findByRole('dialog', { name: title });
    await within(dialog).findByRole('list');

    // "Add event": the form view, in the same <dialog>; the backdrop does nothing there.
    await user.click(within(dialog).getByRole('button', { name: 'הוספת אירוע' }));
    await waitFor(() => expect(dialog).toHaveAccessibleName('הוספת אירוע'));
    expect(document.querySelectorAll('dialog[open]')).toHaveLength(1);
    expect(document.activeElement).not.toBe(document.body);
    expect(dialog.contains(document.activeElement)).toBe(true);
    fireEvent.click(dialog);
    expect(dialog).toHaveAccessibleName('הוספת אירוע');
    pressEscape();
    await waitFor(() => expect(dialog).toHaveAccessibleName(title));
    expect(within(dialog).getByRole('button', { name: 'הוספת אירוע' })).toHaveFocus();

    // A row: the event opens for editing; the phone's Back button comes back onto that row.
    await user.click(within(dialog).getByRole('button', { name: /^Choir rehearsal/ }));
    await waitFor(() => expect(dialog).toHaveAccessibleName('עריכת אירוע: Choir rehearsal'));
    expect(dialog.contains(document.activeElement)).toBe(true);
    act(() => {
      expect(handleBack()).toBe('closed-dialog');
    });
    await waitFor(() => expect(dialog).toHaveAccessibleName(title));
    expect(document.getElementById(calendarEventRowId(5))).toHaveFocus();

    // Escape in the day view closes; the focus is back on the pressed day.
    pressEscape();
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(day).toHaveFocus();
    watch.stop();
    expect(watch.max).toBe(1);
    expect(watch.history).toEqual([[], [title], ['הוספת אירוע'], [title], ['עריכת אירוע: Choir rehearsal'], [title], []]);
  });

  it('a new opening always starts in the day view', async () => {
    const { user } = renderPage();
    await grid();
    await user.click(cell('2026-09-07'));
    const dialog = await screen.findByRole('dialog');
    await user.click(await within(dialog).findByRole('button', { name: 'הוספת אירוע' }));
    await waitFor(() => expect(dialog).toHaveAccessibleName('הוספת אירוע'));
    // The ✕ in the form view is one step back too.
    await user.click(within(dialog).getByRole('button', { name: T.close }));
    await waitFor(() => expect(dialog).toHaveAccessibleName(formatFullDate('2026-09-07')));
    pressEscape();
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    await user.click(cell('2026-09-07'));
    expect(await screen.findByRole('dialog', { name: formatFullDate('2026-09-07') })).toBeInTheDocument();
  });
});

describe('the rows: order and times', () => {
  it('sorts a day by start time, then name, then id, and groups an answer by day', () => {
    const a = calEvent(9, '2026-09-07', '10:00', 'B');
    const b = calEvent(3, '2026-09-07', '10:00', 'A');
    const c = calEvent(-1, '2026-09-07', '08:00', 'Z');
    const d = calEvent(4, '2026-09-07', '10:00', 'A');
    expect(sortDayEvents([a, b, c, d]).map((e) => e.id)).toEqual([-1, 3, 4, 9]);
    const grouped = groupEventsByDate([a, calEvent(1, '2026-09-08', '07:00', 'X'), c]);
    expect([...grouped.keys()]).toEqual(['2026-09-07', '2026-09-08']);
    expect(grouped.get('2026-09-07')!.map((e) => e.id)).toEqual([-1, 9]);
  });

  it('writes the times with the 12-hour clock in Arabic, in words', () => {
    setCurrentLocale('ar');
    const { container } = render(<p>{eventTimeText({ date: '2026-09-07', startTime: '18:30', endTime: '20:00' })}</p>);
    const text = container.textContent ?? '';
    expect(text.startsWith('من ')).toBe(true);
    expect(text).toContain(' إلى ');
    expect(text).toMatch(/م/); // the evening mark of the 12-hour clock
    expect(container.querySelectorAll('bdi > time')).toHaveLength(2);
  });
});

// ---------------------------------------------------------------------------------------------------------
// Part W2: the form and its steps
// ---------------------------------------------------------------------------------------------------------

const DAY_TITLE = () => formatFullDate('2026-09-07');

/** A form control of the window by its DOM id. */
function control<E extends HTMLElement = HTMLInputElement>(id: string): E {
  const el = document.getElementById(id);
  if (!el) throw new Error(`no control #${id}`);
  return el as E;
}

/** Sets a native time input (jsdom has no picker): the value as the input reports it, 'HH:MM' or ''. */
function setTime(id: string, value: string): void {
  fireEvent.change(control(id), { target: { value } });
}

/** The window's own live regions (the page's announcer is inert under a modal): the dialog's are the last ones. */
function assertiveIn(dialog: HTMLElement): HTMLElement {
  const regions = dialog.querySelectorAll<HTMLElement>('[data-testid="live-region-assertive"]');
  return regions[regions.length - 1];
}
function politeIn(dialog: HTMLElement): HTMLElement {
  const regions = dialog.querySelectorAll<HTMLElement>('[data-testid="live-region-polite"]');
  return regions[regions.length - 1];
}

/** The footer's buttons, in order. */
function footerButtons(dialog: HTMLElement): string[] {
  return [...dialog.querySelectorAll<HTMLElement>('.dialog__footer button')].map((b) => b.textContent ?? '');
}

type PageUser = ReturnType<typeof renderPage>['user'];

/** Opens the window of a day and presses "Add event". */
async function openAddForm(user: PageUser, date = '2026-09-07'): Promise<HTMLElement> {
  await user.click(cell(date));
  const dialog = await screen.findByRole('dialog', { name: formatFullDate(date) });
  await user.click(await within(dialog).findByRole('button', { name: 'הוספת אירוע' }));
  await waitFor(() => expect(dialog).toHaveAccessibleName('הוספת אירוע'));
  return dialog;
}

/** The create mock: the server's (or the device's) answer, stored so that the next read lists it. */
function createAs(id: number, pending = false): void {
  vi.mocked(api.calendar.createEvent).mockImplementation(async (input) => {
    const ev = calEvent(id, input.date, input.startTime, input.name.trim(), {
      description: input.description ?? '',
      endTime: input.endTime ?? null,
      reminder: input.reminder ?? 'none',
    });
    stored.push(ev);
    return pending ? markPending({ ...ev }, 'op-1') : ev;
  });
}

describe('the form: the fields in the owner\'s order', () => {
  it('"Add event" opens the form: its title and date line, the five fields in order, the reminder on "no reminder", Cancel and Add event', async () => {
    const { user } = renderPage();
    await grid();
    const dialog = await openAddForm(user);
    expect(dialog).toHaveAccessibleDescription('ליום 7 בספטמבר 2026');
    expect(control(CALENDAR_EVENT_FOR_DATE_ID)).toHaveTextContent('ליום 7 בספטמבר 2026');

    const name = within(dialog).getByRole('textbox', { name: 'שם האירוע' });
    expect(name).toHaveFocus();
    expect(name).toHaveAttribute('aria-required', 'true');
    expect(name).toHaveAttribute('maxlength', '100');
    const description = within(dialog).getByRole('textbox', { name: 'תיאור האירוע' });
    expect(description).toHaveAttribute('maxlength', '2000');
    expect(description).not.toHaveAttribute('aria-required');
    const start = control(CALENDAR_EVENT_FIELD_IDS.startTime);
    const end = control(CALENDAR_EVENT_FIELD_IDS.endTime);
    expect(start).toHaveAccessibleName('שעת התחלה');
    expect(start).toHaveAttribute('aria-required', 'true');
    expect(start).toHaveValue('');
    expect(end).toHaveAccessibleName('שעת סיום');
    expect(end).not.toHaveAttribute('aria-required');
    expect(end).toHaveAccessibleDescription('אפשר להשאיר ריק אם אין שעת סיום.');
    const reminder = within(dialog).getByRole('combobox', { name: 'תזכורת על האירוע' });
    expect(reminder).toHaveValue('none');
    expect([...(reminder as HTMLSelectElement).options].map((o) => o.textContent)).toEqual(['שבוע לפני', '3 ימים לפני', 'יום לפני', 'שעה לפני', 'ללא תזכורת']);
    expect(reminder).toHaveAccessibleDescription('מתי לקבל תזכורת לפני שהאירוע מתחיל.');

    // The owner's order in the document.
    const order = [name, description, start, end, reminder];
    for (let i = 1; i < order.length; i++) expect(order[i - 1].compareDocumentPosition(order[i]) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(footerButtons(dialog)).toEqual(['ביטול', 'הוספת אירוע']);
    expect(document.getElementById(CALENDAR_EVENT_DELETE_BUTTON_ID)).toBeNull();
    // The backdrop does nothing in the form.
    fireEvent.click(dialog);
    expect(dialog).toHaveAccessibleName('הוספת אירוע');
  });
});

describe('the form: validation before sending', () => {
  it('each problem on its field with the form\'s own words, the count in the window\'s assertive region, the focus on the first invalid field; editing clears the error', async () => {
    const { user } = renderPage();
    await grid();
    const dialog = await openAddForm(user);
    const name = control(CALENDAR_EVENT_FIELD_IDS.name);

    // Nothing filled in: the name and the start time.
    await user.click(within(dialog).getByRole('button', { name: 'הוספת אירוע' }));
    expect(name).toHaveFocus();
    expect(name).toHaveAttribute('aria-invalid', 'true');
    expect(name).toHaveAccessibleDescription('יש למלא שם אירוע');
    expect(control(CALENDAR_EVENT_FIELD_IDS.startTime)).toHaveAccessibleDescription('יש לבחור שעת התחלה');
    expect(assertiveIn(dialog)).toHaveTextContent('יש 2 שגיאות בטופס.');
    expect(dialog).toHaveAccessibleName('הוספת אירוע');

    // Typing the name clears its error only.
    await user.type(name, 'Pilates');
    expect(name).not.toHaveAttribute('aria-invalid');
    expect(control(CALENDAR_EVENT_FIELD_IDS.startTime)).toHaveAttribute('aria-invalid', 'true');

    // An end that is not after the start: on the end field; Enter in a field submits too.
    setTime(CALENDAR_EVENT_FIELD_IDS.startTime, '10:00');
    setTime(CALENDAR_EVENT_FIELD_IDS.endTime, '09:30');
    await user.click(name);
    await user.keyboard('{Enter}');
    const end = control(CALENDAR_EVENT_FIELD_IDS.endTime);
    expect(end).toHaveFocus();
    expect(end).toHaveAccessibleDescription('אפשר להשאיר ריק אם אין שעת סיום. שעת הסיום חייבת להיות אחרי שעת ההתחלה');
    expect(assertiveIn(dialog)).toHaveTextContent('יש שגיאה אחת בטופס.');
    setTime(CALENDAR_EVENT_FIELD_IDS.endTime, '10:00');
    expect(end).not.toHaveAttribute('aria-invalid');
    await user.click(within(dialog).getByRole('button', { name: 'הוספת אירוע' }));
    expect(end).toHaveAttribute('aria-invalid', 'true'); // equal is not "after"

    // Too long (a paste that ignores maxLength): the name and the description, the focus on the first.
    setTime(CALENDAR_EVENT_FIELD_IDS.endTime, '');
    fireEvent.change(name, { target: { value: 'x'.repeat(101) } });
    fireEvent.change(control(CALENDAR_EVENT_FIELD_IDS.description), { target: { value: 'y'.repeat(2001) } });
    await user.click(within(dialog).getByRole('button', { name: 'הוספת אירוע' }));
    expect(name).toHaveFocus();
    expect(name).toHaveAccessibleDescription('השם יכול להכיל עד 100 תווים');
    expect(control(CALENDAR_EVENT_FIELD_IDS.description)).toHaveAccessibleDescription(CET.errorDescriptionTooLong(2000));
    expect(assertiveIn(dialog)).toHaveTextContent('יש 2 שגיאות בטופס.');

    expect(api.calendar.createEvent).not.toHaveBeenCalled();
  });

  it('the shared validator mapped to the form\'s words: a badly written time, a name of invisible marks, an impossible day', () => {
    const base = { ...EMPTY_CALENDAR_EVENT_DRAFT, name: 'Walk', startTime: '25:00', endTime: '7:5' };
    const check = checkCalendarEventDraft('2026-09-07', base);
    expect(check.input).toBeNull();
    expect(check.errors).toEqual({ startTime: 'השעה חייבת להיות בפורמט HH:MM', endTime: 'השעה חייבת להיות בפורמט HH:MM' });
    expect(checkCalendarEventDraft('2026-09-07', { ...base, name: '‏​ ', startTime: '08:00', endTime: '' }).errors).toEqual({ name: 'יש למלא שם אירוע' });
    const badDay = checkCalendarEventDraft('2026-02-30', { ...base, startTime: '08:00', endTime: '' });
    expect(badDay.formError).toBe('תאריך האירוע אינו תקין');
    expect(badDay.count).toBe(1);
    const ok = checkCalendarEventDraft('2026-09-07', { name: '  Walk ', description: ' by the sea \n', startTime: '08:00', endTime: '', reminder: '1h' });
    expect(ok.input).toEqual({ date: '2026-09-07', name: 'Walk', description: 'by the sea', startTime: '08:00', endTime: null, reminder: '1h' });
    expect(draftHasChanges(EMPTY_CALENDAR_EVENT_DRAFT, EMPTY_CALENDAR_EVENT_DRAFT)).toBe(false);
    expect(draftHasChanges({ ...EMPTY_CALENDAR_EVENT_DRAFT, reminder: '1d' }, EMPTY_CALENDAR_EVENT_DRAFT)).toBe(true);
  });

  it('a server refusal: on its field (focused) or, without a field, at the top of the form; the form keeps what was typed', async () => {
    vi.mocked(api.calendar.createEvent).mockRejectedValueOnce(new ApiClientError(400, { code: 'VALIDATION', message: 'שעת הסיום חייבת להיות אחרי שעת ההתחלה', field: 'endTime' }));
    const { user } = renderPage();
    await grid();
    const dialog = await openAddForm(user);
    await user.type(control(CALENDAR_EVENT_FIELD_IDS.name), 'Pilates');
    setTime(CALENDAR_EVENT_FIELD_IDS.startTime, '07:00');
    setTime(CALENDAR_EVENT_FIELD_IDS.endTime, '08:00');
    await user.click(within(dialog).getByRole('button', { name: 'הוספת אירוע' }));
    const end = control(CALENDAR_EVENT_FIELD_IDS.endTime);
    await waitFor(() => expect(end).toHaveFocus());
    expect(end).toHaveAttribute('aria-invalid', 'true');
    expect(end).toHaveAccessibleDescription('אפשר להשאיר ריק אם אין שעת סיום. שעת הסיום חייבת להיות אחרי שעת ההתחלה');
    expect(assertiveIn(dialog)).toHaveTextContent('שעת הסיום חייבת להיות אחרי שעת ההתחלה');
    expect(dialog).toHaveAccessibleName('הוספת אירוע');
    expect(control(CALENDAR_EVENT_FIELD_IDS.name)).toHaveValue('Pilates');

    vi.mocked(api.calendar.createEvent).mockRejectedValueOnce(new ApiClientError(507, { code: 'OTHER', message: 'אין מספיק מקום ביומן.' }));
    const submit = within(dialog).getByRole('button', { name: 'הוספת אירוע' });
    await user.click(submit);
    const alert = await within(dialog).findByText('אין מספיק מקום ביומן.', { selector: '.alert p' });
    expect(alert.closest(`#${CALENDAR_EVENT_SERVER_ERROR_ID}`)).not.toBeNull();
    expect(dialog.querySelector('form')).toHaveAccessibleDescription('אין מספיק מקום ביומן.');
    expect(assertiveIn(dialog)).toHaveTextContent('אין מספיק מקום ביומן.');
    expect(submit).toHaveFocus();
    expect(control(CALENDAR_EVENT_FIELD_IDS.startTime)).toHaveValue('07:00');
  });
});

describe('the form: saving', () => {
  it('busy: the button keeps the focus and says so; Escape, the ✕, Cancel and the phone\'s Back do nothing until the answer', async () => {
    let answer: (ev: CalendarEvent) => void = () => undefined;
    vi.mocked(api.calendar.createEvent).mockImplementation(
      () =>
        new Promise<CalendarEvent>((resolve) => {
          answer = (ev) => {
            stored.push(ev);
            resolve(ev);
          };
        }),
    );
    const { user } = renderPage();
    await grid();
    const dialog = await openAddForm(user);
    await user.type(control(CALENDAR_EVENT_FIELD_IDS.name), 'Pilates');
    setTime(CALENDAR_EVENT_FIELD_IDS.startTime, '07:00');
    const submit = within(dialog).getByRole('button', { name: 'הוספת אירוע' });
    await user.click(submit);
    expect(submit).toHaveAttribute('aria-busy', 'true');
    expect(submit).toHaveFocus();
    pressEscape();
    act(() => {
      handleBack();
    });
    fireEvent.click(within(dialog).getByRole('button', { name: T.close }));
    fireEvent.click(within(dialog).getByRole('button', { name: 'ביטול' }));
    await user.click(submit); // a second press sends nothing
    expect(dialog).toHaveAccessibleName('הוספת אירוע');
    expect(submit).toHaveFocus();
    expect(api.calendar.createEvent).toHaveBeenCalledTimes(1);

    await act(async () => answer(calEvent(9, '2026-09-07', '07:00', 'Pilates')));
    await waitFor(() => expect(dialog).toHaveAccessibleName(DAY_TITLE()));
    await waitFor(() => expect(document.getElementById(calendarEventRowId(9))).toHaveFocus());
  });

  it('success: back to the day view, the list read again, the focus on the new row, a polite "added", the grid\'s mark', async () => {
    createAs(9);
    const { user } = renderPage();
    await grid();
    const dialog = await openAddForm(user);
    await user.type(control(CALENDAR_EVENT_FIELD_IDS.name), '  Pilates ');
    await user.type(control(CALENDAR_EVENT_FIELD_IDS.description), 'Bring a mat');
    setTime(CALENDAR_EVENT_FIELD_IDS.startTime, '07:00');
    await user.selectOptions(within(dialog).getByRole('combobox', { name: 'תזכורת על האירוע' }), 'יום לפני');
    const readsBefore = vi.mocked(api.calendar.events).mock.calls.length;
    await user.click(within(dialog).getByRole('button', { name: 'הוספת אירוע' }));

    await waitFor(() => expect(dialog).toHaveAccessibleName(DAY_TITLE()));
    expect(api.calendar.createEvent).toHaveBeenCalledWith({ date: '2026-09-07', name: 'Pilates', description: 'Bring a mat', startTime: '07:00', endTime: null, reminder: '1d' });
    expect(vi.mocked(api.calendar.events).mock.calls.length).toBeGreaterThan(readsBefore);
    const row = document.getElementById(calendarEventRowId(9));
    expect(row).toHaveFocus();
    expect(row).toHaveAccessibleName('Pilates בשעה 07:00 תזכורת: יום לפני');
    expect(politeIn(dialog)).toHaveTextContent('האירוע "Pilates" נוסף.');
    // The grid's mark followed: three events on the 7th.
    expect(cell('2026-09-07').querySelector('.calendar__events-short')).toHaveTextContent('◆ 3');
  });

  it('a write that waits on the device: the row of its local negative id gets the focus, and the window says "saved on this device"', async () => {
    createAs(-1, true);
    const { user } = renderPage();
    await grid();
    const dialog = await openAddForm(user, '2026-09-20');
    await user.type(control(CALENDAR_EVENT_FIELD_IDS.name), 'Picnic');
    setTime(CALENDAR_EVENT_FIELD_IDS.startTime, '12:00');
    await user.click(within(dialog).getByRole('button', { name: 'הוספת אירוע' }));
    await waitFor(() => expect(dialog).toHaveAccessibleName(formatFullDate('2026-09-20')));
    expect(document.getElementById('calendar-event--1')).toHaveFocus();
    expect(politeIn(dialog)).toHaveTextContent('האירוע "Picnic" נוסף. נשמר במכשיר. יעלה לשרת כשהחיבור יחזור.');
  });

  it('edit: a row opens its event (title, fields filled in, Delete event at the start, Save); Save goes back onto the row', async () => {
    vi.mocked(api.calendar.updateEvent).mockImplementation(async (id, input) => {
      const i = stored.findIndex((e) => e.id === id);
      stored[i] = { ...stored[i], ...input, description: input.description ?? '', endTime: input.endTime ?? null, reminder: input.reminder ?? 'none' };
      return stored[i];
    });
    const opened = stored.find((e) => e.id === 5)!;
    const { user } = renderPage();
    await grid();
    await user.click(cell('2026-09-07'));
    const dialog = await screen.findByRole('dialog');
    await user.click(await within(dialog).findByRole('button', { name: /^Choir rehearsal/ }));
    await waitFor(() => expect(dialog).toHaveAccessibleName('עריכת אירוע: Choir rehearsal'));
    expect(dialog.querySelector('.dialog__title bdi')).toHaveTextContent(/^Choir rehearsal$/);
    const name = control(CALENDAR_EVENT_FIELD_IDS.name);
    expect(name).toHaveFocus();
    expect(name).toHaveValue('Choir rehearsal');
    expect(control(CALENDAR_EVENT_FIELD_IDS.startTime)).toHaveValue('18:30');
    expect(control(CALENDAR_EVENT_FIELD_IDS.endTime)).toHaveValue('20:00');
    expect(control(CALENDAR_EVENT_FIELD_IDS.reminder)).toHaveValue('1d');
    expect(footerButtons(dialog)).toEqual(['מחיקת אירוע', 'ביטול', 'שמירה']);

    await user.clear(name);
    await user.type(name, 'Choir concert');
    await user.click(within(dialog).getByRole('button', { name: 'שמירה' }));
    await waitFor(() => expect(dialog).toHaveAccessibleName(DAY_TITLE()));
    // The base of the save is the event the form opened (package BASE): the very object the list gave it.
    expect(api.calendar.updateEvent).toHaveBeenCalledWith(5, { date: '2026-09-07', name: 'Choir concert', description: '', startTime: '18:30', endTime: '20:00', reminder: '1d' }, opened);
    expect(vi.mocked(api.calendar.updateEvent).mock.calls[0][2]).toBe(opened);
    const row = document.getElementById(calendarEventRowId(5));
    expect(row).toHaveFocus();
    expect(row).toHaveAccessibleName('Choir concert מ-18:30 עד 20:00 תזכורת: יום לפני');
    expect(politeIn(dialog)).toHaveTextContent('האירוע "Choir concert" נשמר.');

    // A dirty edit dropped through the discard step comes back onto the row too.
    await user.click(row!);
    await waitFor(() => expect(dialog).toHaveAccessibleName('עריכת אירוע: Choir concert'));
    await user.type(control(CALENDAR_EVENT_FIELD_IDS.name), '!');
    pressEscape();
    await waitFor(() => expect(dialog).toHaveAccessibleName('לבטל את השינויים?'));
    await user.click(within(dialog).getByRole('button', { name: 'לא לשמור' }));
    await waitFor(() => expect(dialog).toHaveAccessibleName(DAY_TITLE()));
    expect(document.getElementById(calendarEventRowId(5))).toHaveFocus();
    expect(api.calendar.updateEvent).toHaveBeenCalledTimes(1);
  });
});

describe('the discard step and the delete confirmation: views of the same dialog', () => {
  let restoreLayer: () => void;
  beforeEach(() => {
    restoreLayer = emulateModalLayer();
  });
  afterEach(() => restoreLayer());

  it('a dirty form asks before it is dropped (Escape, Cancel, the phone\'s Back); a clean one does not; the backdrop is ignored', async () => {
    const { user } = renderPage();
    await grid();
    const day = cell('2026-09-07');
    const title = DAY_TITLE();
    act(() => day.focus());
    const watch = watchOpenDialogs();
    const focusChecks: boolean[] = [];
    const notOnBody = () => focusChecks.push(document.activeElement !== document.body && document.activeElement !== null);

    await user.keyboard('{Enter}');
    const dialog = await screen.findByRole('dialog', { name: title });
    await user.click(await within(dialog).findByRole('button', { name: 'הוספת אירוע' }));
    await waitFor(() => expect(dialog).toHaveAccessibleName('הוספת אירוע'));
    await user.type(control(CALENDAR_EVENT_FIELD_IDS.name), 'Draft');
    notOnBody();

    // Escape: the discard step, the focus on "Keep editing"; the backdrop does nothing here either.
    pressEscape();
    await waitFor(() => expect(dialog).toHaveAccessibleName('לבטל את השינויים?'));
    expect(dialog).toHaveAccessibleDescription('מה שכתבתם באירוע הזה לא יישמר.');
    expect(control(CALENDAR_EVENT_DISCARD_KEEP_ID)).toHaveFocus();
    expect(footerButtons(dialog)).toEqual(['המשך עריכה', 'לא לשמור']);
    fireEvent.click(dialog);
    expect(dialog).toHaveAccessibleName('לבטל את השינויים?');
    notOnBody();

    // The phone's Back: one step back, to the form with what was typed, the focus on the name.
    act(() => {
      expect(handleBack()).toBe('closed-dialog');
    });
    await waitFor(() => expect(dialog).toHaveAccessibleName('הוספת אירוע'));
    expect(control(CALENDAR_EVENT_FIELD_IDS.name)).toHaveValue('Draft');
    expect(control(CALENDAR_EVENT_FIELD_IDS.name)).toHaveFocus();

    // Cancel: the discard step again; "Don't save": the day view, the focus on "Add event".
    await user.click(within(dialog).getByRole('button', { name: 'ביטול' }));
    await waitFor(() => expect(dialog).toHaveAccessibleName('לבטל את השינויים?'));
    await user.click(within(dialog).getByRole('button', { name: 'לא לשמור' }));
    await waitFor(() => expect(dialog).toHaveAccessibleName(title));
    expect(control(CALENDAR_DAY_ADD_EVENT_ID)).toHaveFocus();
    notOnBody();

    // A clean form: Escape goes straight back, and the form opens empty again.
    await user.click(control(CALENDAR_DAY_ADD_EVENT_ID));
    await waitFor(() => expect(dialog).toHaveAccessibleName('הוספת אירוע'));
    expect(control(CALENDAR_EVENT_FIELD_IDS.name)).toHaveValue('');
    pressEscape();
    await waitFor(() => expect(dialog).toHaveAccessibleName(title));
    expect(control(CALENDAR_DAY_ADD_EVENT_ID)).toHaveFocus();

    pressEscape();
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(day).toHaveFocus();
    watch.stop();
    expect(watch.max).toBe(1);
    expect(watch.history).toEqual([[], [title], ['הוספת אירוע'], ['לבטל את השינויים?'], ['הוספת אירוע'], ['לבטל את השינויים?'], [title], ['הוספת אירוע'], [title], []]);
    expect(focusChecks.every(Boolean)).toBe(true);
    expect(api.calendar.createEvent).not.toHaveBeenCalled();
  });

  it('an Escape the browser does not let the page prevent (Chromium closes the native dialog itself): the window shows again, one step back only', async () => {
    const { user } = renderPage();
    await grid();
    const day = cell('2026-09-07');
    const title = DAY_TITLE();
    act(() => day.focus());
    const watch = watchOpenDialogs();
    await user.keyboard('{Enter}');
    const dialog = await screen.findByRole('dialog', { name: title });
    await user.click(await within(dialog).findByRole('button', { name: 'הוספת אירוע' }));
    await user.type(control(CALENDAR_EVENT_FIELD_IDS.name), 'Draft');
    pressEscape();
    await waitFor(() => expect(dialog).toHaveAccessibleName('לבטל את השינויים?'));

    // The second Escape in a row: a `cancel` that cannot be prevented, then the browser's own close.
    act(() => {
      fireEvent(dialog, new Event('cancel', { cancelable: false }));
    });
    act(() => {
      HTMLDialogElement.prototype.close.call(dialog);
    });
    await waitFor(() => expect(dialog).toHaveAccessibleName('הוספת אירוע'));
    expect(dialog).toHaveAttribute('open');
    expect(control(CALENDAR_EVENT_FIELD_IDS.name)).toHaveValue('Draft');
    await waitFor(() => expect(control(CALENDAR_EVENT_FIELD_IDS.name)).toHaveFocus());

    // A close of the browser's own without a cancel (the form is the view): shown again, then one step back.
    act(() => {
      HTMLDialogElement.prototype.close.call(dialog);
    });
    await waitFor(() => expect(dialog).toHaveAccessibleName('לבטל את השינויים?'));
    expect(dialog).toHaveAttribute('open');
    await waitFor(() => expect(control(CALENDAR_EVENT_DISCARD_KEEP_ID)).toHaveFocus());

    await user.click(within(dialog).getByRole('button', { name: 'לא לשמור' }));
    await waitFor(() => expect(dialog).toHaveAccessibleName(title));
    // In the day view the same unpreventable Escape simply closes the window.
    act(() => {
      fireEvent(dialog, new Event('cancel', { cancelable: false }));
    });
    act(() => {
      if (dialog.hasAttribute('open')) HTMLDialogElement.prototype.close.call(dialog);
    });
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(day).toHaveFocus();
    watch.stop();
    expect(watch.max).toBe(1);
    expect(watch.history).toEqual([[], [title], ['הוספת אירוע'], ['לבטל את השינויים?'], ['הוספת אירוע'], ['לבטל את השינויים?'], [title], []]);
  });

  it('add and edit through the window keep one dialog and the focus inside it at every step', async () => {
    createAs(9);
    vi.mocked(api.calendar.updateEvent).mockImplementation(async (id, input) => {
      const i = stored.findIndex((e) => e.id === id);
      stored[i] = { ...stored[i], ...input, description: input.description ?? '', endTime: input.endTime ?? null, reminder: input.reminder ?? 'none' };
      return stored[i];
    });
    const { user } = renderPage();
    await grid();
    const day = cell('2026-09-20');
    const title = formatFullDate('2026-09-20');
    act(() => day.focus());
    const watch = watchOpenDialogs();
    const outside: string[] = [];
    const onFocus = () => {
      const active = document.activeElement;
      if (!active || active === document.body) outside.push('body');
      else if (!active.closest('dialog[open]') && watch.openNow().length > 0) outside.push(active.id || active.tagName);
    };
    document.addEventListener('focusin', onFocus, true);

    await user.keyboard('{Enter}');
    const dialog = await screen.findByRole('dialog', { name: title });
    await user.click(await within(dialog).findByRole('button', { name: 'הוספת אירוע' }));
    await user.type(control(CALENDAR_EVENT_FIELD_IDS.name), 'Picnic');
    setTime(CALENDAR_EVENT_FIELD_IDS.startTime, '12:00');
    await user.keyboard('{Enter}');
    await waitFor(() => expect(document.getElementById(calendarEventRowId(9))).toHaveFocus());
    await user.keyboard('{Enter}'); // the focused row opens the event
    await waitFor(() => expect(dialog).toHaveAccessibleName('עריכת אירוע: Picnic'));
    setTime(CALENDAR_EVENT_FIELD_IDS.endTime, '14:00');
    await user.click(within(dialog).getByRole('button', { name: 'שמירה' }));
    await waitFor(() => expect(dialog).toHaveAccessibleName(title));
    expect(document.getElementById(calendarEventRowId(9))).toHaveFocus();
    pressEscape();
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(day).toHaveFocus();

    document.removeEventListener('focusin', onFocus, true);
    watch.stop();
    expect(watch.max).toBe(1);
    expect(watch.history).toEqual([[], [title], ['הוספת אירוע'], [title], ['עריכת אירוע: Picnic'], [title], []]);
    expect(outside).toEqual([]);
    expect(document.activeElement).not.toBe(document.body);
  });

  it('delete asks once inside the same dialog: Cancel and Escape step back onto "Delete event"; Delete goes back to the day, the focus on "Add event"', async () => {
    vi.mocked(api.calendar.removeEvent).mockImplementation(async (id) => {
      stored = stored.filter((e) => e.id !== id);
    });
    const opened = stored.find((e) => e.id === 5)!;
    const { user } = renderPage();
    await grid();
    const day = cell('2026-09-07');
    const title = DAY_TITLE();
    const edit = 'עריכת אירוע: Choir rehearsal';
    const confirm = 'למחוק את האירוע "Choir rehearsal"?';
    act(() => day.focus());
    const watch = watchOpenDialogs();
    await user.keyboard('{Enter}');
    const dialog = await screen.findByRole('dialog', { name: title });
    await user.click(await within(dialog).findByRole('button', { name: /^Choir rehearsal/ }));
    await waitFor(() => expect(dialog).toHaveAccessibleName(edit));

    await user.click(control(CALENDAR_EVENT_DELETE_BUTTON_ID));
    await waitFor(() => expect(dialog).toHaveAccessibleName(confirm));
    expect(dialog).toHaveAccessibleDescription('לא ניתן לשחזר אירוע שנמחק. גם התזכורת שלו מבוטלת.');
    expect(control(CALENDAR_EVENT_CONFIRM_CANCEL_ID)).toHaveFocus();
    expect(footerButtons(dialog)).toEqual(['ביטול', 'מחיקה']);
    fireEvent.click(dialog); // the backdrop: nothing
    expect(dialog).toHaveAccessibleName(confirm);
    pressEscape();
    await waitFor(() => expect(dialog).toHaveAccessibleName(edit));
    expect(control(CALENDAR_EVENT_DELETE_BUTTON_ID)).toHaveFocus();

    await user.click(control(CALENDAR_EVENT_DELETE_BUTTON_ID));
    await waitFor(() => expect(dialog).toHaveAccessibleName(confirm));
    await user.click(control(CALENDAR_EVENT_CONFIRM_CANCEL_ID));
    await waitFor(() => expect(dialog).toHaveAccessibleName(edit));
    expect(control(CALENDAR_EVENT_DELETE_BUTTON_ID)).toHaveFocus();

    await user.click(control(CALENDAR_EVENT_DELETE_BUTTON_ID));
    await waitFor(() => expect(dialog).toHaveAccessibleName(confirm));
    await user.click(within(dialog).getByRole('button', { name: 'מחיקה' }));
    await waitFor(() => expect(dialog).toHaveAccessibleName(title));
    // The base of the delete is the event the form opened (package BASE).
    expect(api.calendar.removeEvent).toHaveBeenCalledWith(5, opened);
    expect(vi.mocked(api.calendar.removeEvent).mock.calls[0][1]).toBe(opened);
    expect(api.calendar.removeEvent).toHaveBeenCalledTimes(1);
    expect(control(CALENDAR_DAY_ADD_EVENT_ID)).toHaveFocus();
    expect(document.getElementById(calendarEventRowId(5))).toBeNull();
    expect(politeIn(dialog)).toHaveTextContent('האירוע "Choir rehearsal" נמחק.');
    expect(document.activeElement).not.toBe(document.body);

    pressEscape();
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(day).toHaveFocus();
    watch.stop();
    expect(watch.max).toBe(1);
    expect(watch.history).toEqual([[], [title], [edit], [confirm], [edit], [confirm], [edit], [confirm], [title], []]);
  });

  it('a failed delete says so in the confirmation and keeps it open', async () => {
    vi.mocked(api.calendar.removeEvent).mockRejectedValue(new Error('האירוע לא נמחק.'));
    const { user } = renderPage();
    await grid();
    await user.click(cell('2026-09-07'));
    const dialog = await screen.findByRole('dialog');
    await user.click(await within(dialog).findByRole('button', { name: /^Choir rehearsal/ }));
    await user.click(await within(dialog).findByRole('button', { name: 'מחיקת אירוע' }));
    const remove = await within(dialog).findByRole('button', { name: 'מחיקה' });
    await user.click(remove);
    expect(await within(dialog).findByText('האירוע לא נמחק.')).toHaveAttribute('role', 'alert');
    expect(dialog).toHaveAccessibleName('למחוק את האירוע "Choir rehearsal"?');
    expect(remove).toHaveFocus();
  });
});

describe('the reminder choice: the three live hints', () => {
  it('on the computer and in the browser: "only while the diary is open" for a chosen reminder; "already passed" for a past moment; all in the choice\'s description', async () => {
    const { user } = renderPage();
    await grid();
    const dialog = await openAddForm(user);
    const reminder = within(dialog).getByRole('combobox', { name: 'תזכורת על האירוע' });
    expect(document.getElementById(CALENDAR_EVENT_HINT_IDS.whileOpen)).toBeNull();

    await user.selectOptions(reminder, 'שעה לפני');
    expect(reminder).toHaveAccessibleDescription('מתי לקבל תזכורת לפני שהאירוע מתחיל. במחשב ובדפדפן תזכורת מופיעה רק כשהיומן פתוח, או בפתיחה הבאה שלו אם האירוע עוד לא התחיל.');
    expect(document.getElementById(CALENDAR_EVENT_HINT_IDS.passed)).toBeNull(); // no start time yet

    // 7 September 2026 at 10:00 is in the past: the moment has passed.
    setTime(CALENDAR_EVENT_FIELD_IDS.startTime, '10:00');
    expect(reminder).toHaveAccessibleDescription(
      'מתי לקבל תזכורת לפני שהאירוע מתחיל. מועד התזכורת הזה כבר עבר, ולכן לא תישלח תזכורת. במחשב ובדפדפן תזכורת מופיעה רק כשהיומן פתוח, או בפתיחה הבאה שלו אם האירוע עוד לא התחיל.',
    );
    // Heard when they appear: a polite region inside the dialog.
    const regions = [...dialog.querySelectorAll('[data-testid="live-region-polite"]')];
    expect(regions.some((r) => r.textContent === 'מועד התזכורת הזה כבר עבר, ולכן לא תישלח תזכורת. במחשב ובדפדפן תזכורת מופיעה רק כשהיומן פתוח, או בפתיחה הבאה שלו אם האירוע עוד לא התחיל.')).toBe(true);

    await user.selectOptions(reminder, 'ללא תזכורת');
    expect(reminder).toHaveAccessibleDescription('מתי לקבל תזכורת לפני שהאירוע מתחיל.');
  });

  it('the account\'s reminders switched off: the form says that no reminder will be shown', async () => {
    const { user } = renderPage(undefined, { settings: { remindersEnabled: false } });
    await grid();
    const dialog = await openAddForm(user);
    expect(document.getElementById(CALENDAR_EVENT_HINT_IDS.off)).toBeNull();
    await user.selectOptions(within(dialog).getByRole('combobox', { name: 'תזכורת על האירוע' }), 'שבוע לפני');
    expect(document.getElementById(CALENDAR_EVENT_HINT_IDS.off)).toHaveTextContent('התזכורות כבויות בהגדרות - תזכורות. כל עוד הן כבויות, לא מוצגת תזכורת.');
  });

  it('the moment rule: a moment in the future is not "passed"; the phone app never shows "only while the diary is open"', () => {
    const now = new Date(2026, 8, 1, 12, 0).getTime();
    expect(calendarEventReminderHints('2026-09-07', { startTime: '10:00', reminder: '1w' }, { remindersEnabled: true, phone: false, now })).toEqual({ passed: true, off: false, whileOpen: true });
    expect(calendarEventReminderHints('2026-09-07', { startTime: '10:00', reminder: '3d' }, { remindersEnabled: true, phone: false, now })).toEqual({ passed: false, off: false, whileOpen: true });
    expect(calendarEventReminderHints('2026-09-07', { startTime: '10:00', reminder: '1h' }, { remindersEnabled: false, phone: true, now })).toEqual({ passed: false, off: true, whileOpen: false });
    expect(calendarEventReminderHints('2026-09-07', { startTime: '10:00', reminder: 'none' }, { remindersEnabled: false, phone: false, now })).toEqual({ passed: false, off: false, whileOpen: false });
  });
});

describe('the phone frame', () => {
  beforeEach(() => {
    vi.stubGlobal('__MOBILE__', true);
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('the same form and steps; only the computer\'s hint about the open diary is left out', async () => {
    const { user } = renderPage();
    await grid();
    const dialog = await openAddForm(user);
    await user.selectOptions(within(dialog).getByRole('combobox', { name: 'תזכורת על האירוע' }), 'יום לפני');
    expect(document.getElementById(CALENDAR_EVENT_HINT_IDS.whileOpen)).toBeNull();
    // The footer is rendered in the order the sheet shows it, top first (sheetOrder, owner's decision 4 of
    // 2026-12-04): the main button, then Cancel - a screen reader and Tab go from top to bottom.
    expect(footerButtons(dialog)).toEqual(['הוספת אירוע', 'ביטול']);
    // The phone's Back steps back one view as Escape does: a dirty form asks first.
    act(() => {
      expect(handleBack()).toBe('closed-dialog');
    });
    await waitFor(() => expect(dialog).toHaveAccessibleName('לבטל את השינויים?'));
    expect(footerButtons(dialog)).toEqual(['לא לשמור', 'המשך עריכה']);
    // The focus of the step is still the window's own choice, not the first button of the DOM.
    expect(control(CALENDAR_EVENT_DISCARD_KEEP_ID)).toHaveFocus();
  });

  it('the edit form and the delete confirmation: the rows top first, the focus where it was', async () => {
    const { user } = renderPage();
    await grid();
    await user.click(cell('2026-09-07'));
    const dialog = await screen.findByRole('dialog');
    await user.click(await within(dialog).findByRole('button', { name: /^Choir rehearsal/ }));
    await waitFor(() => expect(dialog).toHaveAccessibleName('עריכת אירוע: Choir rehearsal'));
    expect(footerButtons(dialog)).toEqual(['שמירה', 'ביטול', 'מחיקת אירוע']);
    expect(control(CALENDAR_EVENT_FIELD_IDS.name)).toHaveFocus();
    await user.click(control(CALENDAR_EVENT_DELETE_BUTTON_ID));
    await waitFor(() => expect(dialog).toHaveAccessibleName('למחוק את האירוע "Choir rehearsal"?'));
    expect(footerButtons(dialog)).toEqual(['מחיקה', 'ביטול']);
    expect(control(CALENDAR_EVENT_CONFIRM_CANCEL_ID)).toHaveFocus();
  });
});

describe('right to left and other clocks', () => {
  it('Arabic: the row\'s times in the 12-hour clock, the event\'s name isolated in the form\'s title', async () => {
    const { user } = renderPage(undefined, { locale: 'ar' });
    await waitFor(() => expect(cell('2026-09-07').querySelector('.calendar__events')).not.toBeNull());
    await user.click(cell('2026-09-07'));
    const dialog = await screen.findByRole('dialog');
    const row = await within(dialog).findByRole('button', { name: /^Choir rehearsal/ });
    expect(row.textContent).toMatch(/من .*م.* إلى /);
    await user.click(row);
    await waitFor(() => expect(dialog).toHaveAccessibleName('تعديل الحدث: Choir rehearsal'));
    expect(dialog.querySelector('.dialog__title bdi')).toHaveTextContent(/^Choir rehearsal$/);
    expect(footerButtons(dialog)).toEqual(['حذف الحدث', T.cancel, T.save]);
  });
});

// ---------------------------------------------------------------------------------------------------------
// The fixes after the four reviews of package 3
// ---------------------------------------------------------------------------------------------------------

/** The router's navigate, set by GrabNavigate (a link to another month, the browser's Back). */
let navigateTo: NavigateFunction = () => undefined;
function GrabNavigate() {
  navigateTo = useNavigate();
  return null;
}
function AppShortcuts({ onShow }: { onShow: () => void }) {
  useKeyboardShortcuts({ onShowShortcuts: onShow });
  return null;
}

/** The calendar page with the app's global keyboard shortcuts mounted, as the layout mounts them. */
function renderWithShortcuts(onShow: () => void, route = '/calendar?year=2026&month=9') {
  return renderWithProviders(
    <>
      <AppShortcuts onShow={onShow} />
      <GrabNavigate />
      <Routes>
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="*" element={<FullLocation />} />
      </Routes>
    </>,
    { auth: 'authenticated', route },
  );
}

describe('after the reviews: the window and the rest of the app', () => {
  let restoreLayer: () => void;
  beforeEach(() => {
    restoreLayer = emulateModalLayer();
  });
  afterEach(() => restoreLayer());

  it('the global shortcuts stop at the window: Ctrl+K, Ctrl+N, Alt+4 and Alt+← keep a half-written event, "?" opens no second dialog', async () => {
    const onShow = vi.fn();
    const { user } = renderWithShortcuts(onShow);
    await grid();
    const watch = watchOpenDialogs();
    const dialog = await openAddForm(user);
    const name = control(CALENDAR_EVENT_FIELD_IDS.name);
    await user.type(name, 'Grandma birthday');
    await user.type(control(CALENDAR_EVENT_FIELD_IDS.description), 'Buy flowers');
    act(() => name.focus());
    for (const keys of ['{Control>}k{/Control}', '{Control>}n{/Control}', '{Alt>}4{/Alt}', '{Alt>}{ArrowLeft}{/Alt}']) {
      await user.keyboard(keys);
      expect(screen.queryByTestId('full-location')).toBeNull();
      expect(screen.getByText('ספטמבר 2026', { selector: 'caption' })).toBeInTheDocument();
      expect(dialog).toHaveAccessibleName('הוספת אירוע');
      expect(name).toHaveValue('Grandma birthday');
    }
    // The browser's own meaning of Alt+← (its Back) is cancelled too; a plain letter is typed as always.
    const altLeft = new KeyboardEvent('keydown', { key: 'ArrowLeft', code: 'ArrowLeft', altKey: true, bubbles: true, cancelable: true });
    act(() => {
      name.dispatchEvent(altLeft);
    });
    expect(altLeft.defaultPrevented).toBe(true);
    await user.type(name, 's');
    expect(name).toHaveValue('Grandma birthdays');

    // Back in the day view (through the discard step): "?" on a button opens nothing on top.
    pressEscape();
    await user.click(await within(dialog).findByRole('button', { name: 'לא לשמור' }));
    await waitFor(() => expect(dialog).toHaveAccessibleName(DAY_TITLE()));
    expect(document.getElementById(CALENDAR_DAY_ADD_EVENT_ID)).toHaveFocus();
    await user.keyboard('?');
    expect(onShow).not.toHaveBeenCalled();
    watch.stop();
    expect(watch.max).toBe(1);

    // Closed: the shortcuts work again.
    pressEscape();
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    await user.keyboard('?');
    expect(onShow).toHaveBeenCalledTimes(1);
    await user.keyboard('{Control>}k{/Control}');
    expect(await screen.findByTestId('full-location')).toHaveTextContent(/^\/search$/);
  });

  it("the month changes under the open window (a link, the browser's Back): the window closes, the focus goes to the new month's grid, never <body>", async () => {
    const { user } = renderWithShortcuts(() => undefined);
    await grid();
    const watch = watchOpenDialogs();
    await user.click(cell('2026-09-07'));
    const dialog = await screen.findByRole('dialog', { name: DAY_TITLE() });
    await within(dialog).findByRole('list');
    act(() => {
      void navigateTo('/calendar?year=2026&month=12');
    });
    await screen.findByText('דצמבר 2026', { selector: 'caption' });
    expect(screen.queryByRole('dialog')).toBeNull();
    await waitFor(() => expect((document.activeElement as HTMLElement | null)?.dataset?.date ?? '').toMatch(/^2026-12-/));
    expect(document.activeElement).toHaveAttribute('tabindex', '0');
    watch.stop();
    expect(watch.max).toBe(1);
    expect(watch.openNow()).toEqual([]);
    // Back to September: the window does not come back by itself.
    act(() => {
      void navigateTo('/calendar?year=2026&month=9');
    });
    await grid();
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('the reading for the phone\'s notification tap: true exactly while the window holds something not saved (package 4)', async () => {
    const { user } = renderWithShortcuts(() => undefined);
    await grid();
    expect(calendarDayWindowHasUnsavedChanges()).toBe(false);
    // The day view, and a form nobody typed in: nothing to lose.
    const dialog = await openAddForm(user);
    expect(calendarDayWindowHasUnsavedChanges()).toBe(false);
    await user.type(control(CALENDAR_EVENT_FIELD_IDS.name), 'Grandma birthday');
    expect(calendarDayWindowHasUnsavedChanges()).toBe(true);
    // The discard step still holds it; "Keep editing" too; "Don't save" lets it go.
    pressEscape();
    await waitFor(() => expect(dialog).toHaveAccessibleName('לבטל את השינויים?'));
    expect(calendarDayWindowHasUnsavedChanges()).toBe(true);
    await user.click(within(dialog).getByRole('button', { name: 'לא לשמור' }));
    await waitFor(() => expect(dialog).toHaveAccessibleName(DAY_TITLE()));
    expect(calendarDayWindowHasUnsavedChanges()).toBe(false);

    // A changed reminder choice is a change too; going back to what it was is none.
    await user.click(control(CALENDAR_DAY_ADD_EVENT_ID));
    await waitFor(() => expect(dialog).toHaveAccessibleName('הוספת אירוע'));
    await user.selectOptions(control<HTMLSelectElement>(CALENDAR_EVENT_FIELD_IDS.reminder), '1h');
    expect(calendarDayWindowHasUnsavedChanges()).toBe(true);
    await user.selectOptions(control<HTMLSelectElement>(CALENDAR_EVENT_FIELD_IDS.reminder), 'none');
    expect(calendarDayWindowHasUnsavedChanges()).toBe(false);

    // The window closed by a change of the month (what the tap avoids while the reading is true): false again.
    await user.type(control(CALENDAR_EVENT_FIELD_IDS.name), 'x');
    expect(calendarDayWindowHasUnsavedChanges()).toBe(true);
    act(() => {
      void navigateTo('/calendar?year=2026&month=12');
    });
    await screen.findByText('דצמבר 2026', { selector: 'caption' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(calendarDayWindowHasUnsavedChanges()).toBe(false);
  });

  it('the reading for the tap: the delete step with typed changes and a running delete hold it; leaving the page with a dirty form lets it go', async () => {
    let answer: () => void = () => undefined;
    vi.mocked(api.calendar.removeEvent).mockImplementation(
      () =>
        new Promise<void>((resolve) => {
          answer = resolve;
        }),
    );
    const { user } = renderWithShortcuts(() => undefined);
    await grid();
    await user.click(cell('2026-09-07'));
    const dialog = await screen.findByRole('dialog', { name: DAY_TITLE() });
    const edit = 'עריכת אירוע: Choir rehearsal';
    await user.click(await within(dialog).findByRole('button', { name: /^Choir rehearsal/ }));
    await waitFor(() => expect(dialog).toHaveAccessibleName(edit));
    expect(calendarDayWindowHasUnsavedChanges()).toBe(false);

    // Typed changes, then the delete step: still held.
    await user.type(control(CALENDAR_EVENT_FIELD_IDS.name), '!');
    await user.click(control(CALENDAR_EVENT_DELETE_BUTTON_ID));
    await waitFor(() => expect(dialog).toHaveAccessibleName('למחוק את האירוע "Choir rehearsal"?'));
    expect(calendarDayWindowHasUnsavedChanges()).toBe(true);
    await user.click(control(CALENDAR_EVENT_CONFIRM_CANCEL_ID));
    await waitFor(() => expect(dialog).toHaveAccessibleName(edit));
    await user.type(control(CALENDAR_EVENT_FIELD_IDS.name), '{Backspace}');
    expect(calendarDayWindowHasUnsavedChanges()).toBe(false);

    // A delete of the unchanged event still running: held (the form is clean, the window busy).
    await user.click(control(CALENDAR_EVENT_DELETE_BUTTON_ID));
    await waitFor(() => expect(dialog).toHaveAccessibleName('למחוק את האירוע "Choir rehearsal"?'));
    expect(calendarDayWindowHasUnsavedChanges()).toBe(false);
    await user.click(within(dialog).getByRole('button', { name: 'מחיקה' }));
    await waitFor(() => expect(calendarDayWindowHasUnsavedChanges()).toBe(true));
    await act(async () => answer());
    await waitFor(() => expect(dialog).toHaveAccessibleName(DAY_TITLE()));
    expect(calendarDayWindowHasUnsavedChanges()).toBe(false);

    // A half-written event, then the page is left (a habit notification's tap goes to the Habits page):
    // the window is gone, so the reading is false - later event taps navigate again.
    await user.click(control(CALENDAR_DAY_ADD_EVENT_ID));
    await waitFor(() => expect(dialog).toHaveAccessibleName('הוספת אירוע'));
    await user.type(control(CALENDAR_EVENT_FIELD_IDS.name), 'Half written');
    expect(calendarDayWindowHasUnsavedChanges()).toBe(true);
    act(() => {
      void navigateTo('/habits');
    });
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(calendarDayWindowHasUnsavedChanges()).toBe(false);
  });

  it('the server\'s info loses calendar events while "Add event" has the focus: the focus goes to the heading of the list, never <body>', async () => {
    const { user } = renderPage();
    await grid();
    await user.click(cell('2026-09-07'));
    const dialog = await screen.findByRole('dialog');
    const add = await within(dialog).findByRole('button', { name: 'הוספת אירוע' });
    act(() => add.focus());
    act(() => setServerInfo(fakeServerInfo({ calendarEvents: undefined })));
    await within(dialog).findByText('אירועים יהיו זמינים אחרי שהשרת של היומן יעודכן.');
    expect(document.getElementById(CALENDAR_DAY_ADD_EVENT_ID)).toBeNull();
    expect(document.getElementById(CALENDAR_DAY_EVENTS_HEADING_ID)).toHaveFocus();
  });

  it('a press that does not focus the day (WebKit): the focus still comes back to the pressed day when the window closes', async () => {
    renderPage();
    await grid();
    act(() => (document.activeElement as HTMLElement | null)?.blur());
    expect(document.activeElement).toBe(document.body);
    fireEvent.click(cell('2026-09-20'));
    await screen.findByRole('dialog', { name: formatFullDate('2026-09-20') });
    pressEscape();
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(cell('2026-09-20')).toHaveFocus();
  });
});

describe('after the reviews: what the window says', () => {
  it('the Hijri calendar: the title adds the Hijri date (not the Hebrew one); the day\'s events are listed', async () => {
    const { user } = renderPage('/calendar?system=hijri&year=1448&month=3');
    await waitFor(() => expect(cell('2026-09-07').querySelector('.calendar__events')).not.toBeNull());
    await user.click(cell('2026-09-07'));
    const dialog = await screen.findByRole('dialog');
    expect(dialog).toHaveAccessibleName(`${formatFullDate('2026-09-07')} · ${CX.hijriDateValue('25 ברביע אל-אוול 1448')}`);
    expect(dialog.textContent).not.toContain('תאריך עברי');
    expect(within(within(dialog).getByRole('list')).getAllByRole('button')).toHaveLength(2);
  });

  it('an events answer the device put together (partial): the window says so above the list', async () => {
    vi.mocked(api.calendar.events).mockImplementation(async (from: string, to: string) => markPartial(stored.filter((e) => e.date >= from && e.date <= to)));
    const { user } = renderPage();
    await grid();
    await user.click(cell('2026-09-01'));
    const dialog = await screen.findByRole('dialog');
    expect(await within(dialog).findByTestId('partial-view-hint')).toBeInTheDocument();
    expect(within(dialog).getByText(CET.noEvents)).toBeInTheDocument();
  });

  it('"Try again": a second failure is said in the window and the focus is back on "Try again"; a success says what is there', async () => {
    vi.mocked(api.calendar.events).mockRejectedValue(new Error('boom'));
    const { user } = renderPage();
    await grid();
    await user.click(cell('2026-09-07'));
    const dialog = await screen.findByRole('dialog');
    await user.click(await within(dialog).findByRole('button', { name: T.retry }));
    await waitFor(() => expect(politeIn(dialog)).toHaveTextContent('לא ניתן היה לטעון את האירועים של היום הזה.'));
    expect(document.getElementById(CALENDAR_DAY_RETRY_ID)).toHaveFocus();

    vi.mocked(api.calendar.events).mockImplementation(async (from: string, to: string) => stored.filter((e) => e.date >= from && e.date <= to));
    await user.click(within(dialog).getByRole('button', { name: T.retry }));
    await within(dialog).findByRole('list');
    await waitFor(() => expect(politeIn(dialog)).toHaveTextContent(ET.hasEvent(2)));
    expect(dialog.contains(document.activeElement)).toBe(true);
  });

  it('the same number of problems twice is said twice; the count goes away once the person edits', async () => {
    const { user } = renderPage();
    await grid();
    const dialog = await openAddForm(user);
    const submit = within(dialog).getByRole('button', { name: 'הוספת אירוע' });
    await user.click(submit);
    const first = assertiveIn(dialog).textContent;
    expect(first).toContain('יש 2 שגיאות בטופס.');
    await user.click(submit);
    expect(assertiveIn(dialog).textContent).toContain('יש 2 שגיאות בטופס.');
    expect(assertiveIn(dialog).textContent).not.toBe(first);
    await user.type(control(CALENDAR_EVENT_FIELD_IDS.name), 'P');
    expect(assertiveIn(dialog).textContent).toBe('');
  });
});

describe('after the reviews: the focus and the content follow the list', () => {
  it('a row that arrives only after the wait: the focus moves from the "Add event" fallback to the new row', async () => {
    createAs(31);
    const { user } = renderPage();
    await grid();
    const dialog = await openAddForm(user);
    // From now on the events read answers only when the test lets it.
    let release: () => void = () => undefined;
    vi.mocked(api.calendar.events).mockImplementation(
      (from: string, to: string) =>
        new Promise<CalendarEvent[]>((resolve) => {
          release = () => resolve(stored.filter((e) => e.date >= from && e.date <= to));
        }),
    );
    await user.type(control(CALENDAR_EVENT_FIELD_IDS.name), 'Late');
    setTime(CALENDAR_EVENT_FIELD_IDS.startTime, '21:00');
    await user.click(within(dialog).getByRole('button', { name: 'הוספת אירוע' }));
    // The wait for the list ends (2 s): the day view, the focus on "Add event" while the row is missing.
    await waitFor(() => expect(dialog).toHaveAccessibleName(DAY_TITLE()), { timeout: 5000 });
    expect(document.getElementById(CALENDAR_DAY_ADD_EVENT_ID)).toHaveFocus();
    expect(document.getElementById(calendarEventRowId(31))).toBeNull();
    act(() => release());
    await waitFor(() => expect(document.getElementById(calendarEventRowId(31))).toHaveFocus());
  });

  it('an edit form whose event changed on another device: an untouched field takes the newer value, a changed field keeps what was typed', async () => {
    const { user } = renderPage();
    await grid();
    await user.click(cell('2026-09-07'));
    const dialog = await screen.findByRole('dialog');
    await user.click(await within(dialog).findByRole('button', { name: /^Choir rehearsal/ }));
    await waitFor(() => expect(dialog).toHaveAccessibleName('עריכת אירוע: Choir rehearsal'));
    setTime(CALENDAR_EVENT_FIELD_IDS.startTime, '19:00');
    const description = control(CALENDAR_EVENT_FIELD_IDS.description);
    act(() => description.focus());

    // The other device renamed it; the engine's data version moves and the list is read again.
    stored = stored.map((e) => (e.id === 5 ? { ...e, name: 'Choir CONCERT', updatedAt: '2026-09-02T08:00:00.000Z' } : e));
    act(() => bumpDataVersion());
    await waitFor(() => expect(control(CALENDAR_EVENT_FIELD_IDS.name)).toHaveValue('Choir CONCERT'));
    expect(dialog).toHaveAccessibleName('עריכת אירוע: Choir CONCERT');
    expect(control(CALENDAR_EVENT_FIELD_IDS.startTime)).toHaveValue('19:00');
    expect(description).toHaveFocus();

    vi.mocked(api.calendar.updateEvent).mockImplementation(async (id, input) => ({
      ...stored.find((e) => e.id === id)!,
      ...input,
      description: input.description ?? '',
      endTime: input.endTime ?? null,
      reminder: input.reminder ?? 'none',
    }));
    await user.click(within(dialog).getByRole('button', { name: T.save }));
    await waitFor(() => expect(api.calendar.updateEvent).toHaveBeenCalledTimes(1));
    expect(vi.mocked(api.calendar.updateEvent).mock.calls[0][1]).toMatchObject({ name: 'Choir CONCERT', startTime: '19:00' });
    // No field she changed was changed there: the base follows the newer version she now sees in the form.
    expect(vi.mocked(api.calendar.updateEvent).mock.calls[0][2]).toBe(stored.find((e) => e.id === 5));
    expect(vi.mocked(api.calendar.updateEvent).mock.calls[0][2]).toMatchObject({ id: 5, updatedAt: '2026-09-02T08:00:00.000Z' });
  });
});

describe('the base of a save is the version the window showed (package BASE, E2)', () => {
  /** Opens the edit form of event 5 ("Choir rehearsal") of 7 September; the event object it opened. */
  async function openChoir(user: ReturnType<typeof renderPage>['user']) {
    const opened = stored.find((e) => e.id === 5)!;
    await grid();
    await user.click(cell('2026-09-07'));
    const dialog = await screen.findByRole('dialog');
    await user.click(await within(dialog).findByRole('button', { name: /^Choir rehearsal/ }));
    await waitFor(() => expect(dialog).toHaveAccessibleName('עריכת אירוע: Choir rehearsal'));
    return { dialog, opened };
  }
  const echoUpdate = () =>
    vi.mocked(api.calendar.updateEvent).mockImplementation(async (id, input) => ({ ...stored.find((e) => e.id === id)!, ...input, description: input.description ?? '', endTime: input.endTime ?? null, reminder: input.reminder ?? 'none' }));
  /** Another device changes event 5; the list is read again. */
  async function otherDevice(change: Partial<CalendarEvent>, updatedAt: string) {
    stored = stored.map((e) => (e.id === 5 ? { ...e, ...change, updatedAt } : e));
    act(() => bumpDataVersion());
  }

  it('(1) she changed the name and the other device changed the name to something else: the save keeps the opened version as its base', async () => {
    const { user } = renderPage();
    const { dialog, opened } = await openChoir(user);
    const name = control(CALENDAR_EVENT_FIELD_IDS.name);
    await user.clear(name);
    await user.type(name, 'Choir (mine)');
    await otherDevice({ name: 'Choir (phone)' }, '2026-09-02T08:00:00.000Z');
    await waitFor(() => expect(dialog).toHaveAccessibleName('עריכת אירוע: Choir (phone)'));
    expect(name).toHaveValue('Choir (mine)');
    echoUpdate();
    await user.click(within(dialog).getByRole('button', { name: T.save }));
    await waitFor(() => expect(api.calendar.updateEvent).toHaveBeenCalledTimes(1));
    expect(vi.mocked(api.calendar.updateEvent).mock.calls[0][1]).toMatchObject({ name: 'Choir (mine)' });
    expect(vi.mocked(api.calendar.updateEvent).mock.calls[0][2]).toBe(opened);
  });

  it('(2) two newer versions, the first clashes and the second does not: the base stays the opened one (sticky)', async () => {
    const { user } = renderPage();
    const { dialog, opened } = await openChoir(user);
    const name = control(CALENDAR_EVENT_FIELD_IDS.name);
    await user.clear(name);
    await user.type(name, 'Choir (mine)');
    await otherDevice({ name: 'Choir (phone)' }, '2026-09-02T08:00:00.000Z');
    await waitFor(() => expect(dialog).toHaveAccessibleName('עריכת אירוע: Choir (phone)'));
    await otherDevice({ description: 'Bring the scores' }, '2026-09-03T08:00:00.000Z');
    await waitFor(() => expect(control(CALENDAR_EVENT_FIELD_IDS.description)).toHaveValue('Bring the scores'));
    echoUpdate();
    await user.click(within(dialog).getByRole('button', { name: T.save }));
    await waitFor(() => expect(api.calendar.updateEvent).toHaveBeenCalledTimes(1));
    expect(vi.mocked(api.calendar.updateEvent).mock.calls[0][2]).toBe(opened);
  });

  it('(3) a newer version arrives while the delete confirmation is open: the delete\'s base is the opened version', async () => {
    vi.mocked(api.calendar.removeEvent).mockImplementation(async (id) => {
      stored = stored.filter((e) => e.id !== id);
    });
    const { user } = renderPage();
    const { dialog, opened } = await openChoir(user);
    await user.click(control(CALENDAR_EVENT_DELETE_BUTTON_ID));
    await waitFor(() => expect(dialog).toHaveAccessibleName('למחוק את האירוע "Choir rehearsal"?'));
    await otherDevice({ description: 'Moved to the big hall' }, '2026-09-02T08:00:00.000Z');
    await waitFor(() => expect(api.calendar.events).toHaveBeenCalledTimes(2));
    await user.click(within(dialog).getByRole('button', { name: 'מחיקה' }));
    await waitFor(() => expect(api.calendar.removeEvent).toHaveBeenCalledTimes(1));
    expect(vi.mocked(api.calendar.removeEvent).mock.calls[0][0]).toBe(5);
    expect(vi.mocked(api.calendar.removeEvent).mock.calls[0][1]).toBe(opened);
  });

  it('(3\') a newer version (an untouched field) arrives during the discard step; she keeps editing and saves: the base is the opened version', async () => {
    const { user } = renderPage();
    const { dialog, opened } = await openChoir(user);
    const name = control(CALENDAR_EVENT_FIELD_IDS.name);
    await user.clear(name);
    await user.type(name, 'Choir (mine)');
    pressEscape();
    await waitFor(() => expect(dialog).toHaveAccessibleName('לבטל את השינויים?'));
    await otherDevice({ description: 'Moved to the big hall' }, '2026-09-02T08:00:00.000Z');
    await waitFor(() => expect(api.calendar.events).toHaveBeenCalledTimes(2));
    await user.click(control(CALENDAR_EVENT_DISCARD_KEEP_ID));
    await waitFor(() => expect(control(CALENDAR_EVENT_FIELD_IDS.name)).toHaveValue('Choir (mine)'));
    echoUpdate();
    await user.click(within(dialog).getByRole('button', { name: T.save }));
    await waitFor(() => expect(api.calendar.updateEvent).toHaveBeenCalledTimes(1));
    expect(vi.mocked(api.calendar.updateEvent).mock.calls[0][1]).toMatchObject({ name: 'Choir (mine)' });
    expect(vi.mocked(api.calendar.updateEvent).mock.calls[0][2]).toBe(opened);
  });

  it('(4) only the id changed (a local id became the server\'s): the base follows to the listed event', async () => {
    const local = calEvent(-3, '2026-09-07', '07:00', 'Run');
    stored = [...stored, local];
    const spy = vi.spyOn(offline, 'serverIdOf').mockImplementation((id: number) => (id === -3 ? 33 : null));
    onTestFinished(() => spy.mockRestore());
    const { user } = renderPage();
    await grid();
    await user.click(cell('2026-09-07'));
    const dialog = await screen.findByRole('dialog');
    await user.click(await within(dialog).findByRole('button', { name: /^Run/ }));
    await waitFor(() => expect(dialog).toHaveAccessibleName('עריכת אירוע: Run'));
    const uploaded = { ...local, id: 33, updatedAt: '2026-09-02T08:00:00.000Z' };
    stored = stored.map((e) => (e.id === -3 ? uploaded : e));
    act(() => bumpDataVersion());
    await waitFor(() => expect(api.calendar.events).toHaveBeenCalledTimes(2));
    setTime(CALENDAR_EVENT_FIELD_IDS.startTime, '07:30');
    echoUpdate();
    await user.click(within(dialog).getByRole('button', { name: T.save }));
    await waitFor(() => expect(api.calendar.updateEvent).toHaveBeenCalledTimes(1));
    expect(vi.mocked(api.calendar.updateEvent).mock.calls[0][0]).toBe(33);
    expect(vi.mocked(api.calendar.updateEvent).mock.calls[0][2]).toBe(uploaded);
  });
});

// Hygiene 2, W2: on plain /calendar the shown month follows today's date. At midnight on the last day of a
// month the first re-render of the PAGE (a re-read after a sync, a change of the connection state) used to
// move to the new month and close the window in the same render, dropping a half-written event without
// the "Discard the changes?" question. The day that chooses the default month now stays fixed while a
// window is open; every designed close (the browser's Back to another month, a link) still closes it.
describe('the window of a day at midnight on the last day of a month (hygiene 2, W2)', () => {
  let restoreLayer: () => void;
  beforeEach(() => {
    restoreLayer = emulateModalLayer();
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 8, 30, 23, 59));
  });
  afterEach(() => {
    vi.useRealTimers();
    restoreLayer();
  });

  /** A re-render of the page itself (as the connection store does when the server's info is read again). */
  const rerenderPage = () => act(() => setServerInfo(fakeServerInfo({ calendarEvents: 1 })));

  it('plain /calendar: the window survives midnight with what was typed; after the discard and the close the grid shows the new month, its tab stop the new today', async () => {
    const { user } = renderWithShortcuts(() => undefined, '/calendar');
    await grid();
    const dialog = await openAddForm(user, '2026-09-30');
    const name = control(CALENDAR_EVENT_FIELD_IDS.name);
    await user.type(name, 'Late call');

    vi.setSystemTime(new Date(2026, 9, 1, 0, 1));
    rerenderPage();
    await act(async () => {
      await new Promise((r) => setTimeout(r, 20));
    });
    expect(screen.getByRole('dialog', { name: 'הוספת אירוע' })).toBe(dialog);
    expect(dialog).toHaveAttribute('open');
    expect(control(CALENDAR_EVENT_FIELD_IDS.name)).toHaveValue('Late call');
    expect(screen.getByText('ספטמבר 2026', { selector: 'caption' })).toBeInTheDocument();

    // Escape asks first, as always; "Don't save", then Escape closes the window.
    pressEscape();
    await waitFor(() => expect(dialog).toHaveAccessibleName('לבטל את השינויים?'));
    await user.click(within(dialog).getByRole('button', { name: 'לא לשמור' }));
    await waitFor(() => expect(dialog).toHaveAccessibleName(formatFullDate('2026-09-30')));
    pressEscape();
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    await screen.findByText('אוקטובר 2026', { selector: 'caption' });
    await waitFor(() => expect(cell('2026-10-01')).toHaveAttribute('tabindex', '0'));
    expect(cell('2026-10-01')).toHaveAttribute('aria-current', 'date');
  });

  it('plain /calendar: closing a window held past midnight gives the focus to the new month\'s tab stop (the day that opened it is gone from the grid)', async () => {
    const { user } = renderWithShortcuts(() => undefined, '/calendar');
    await grid();
    await user.click(cell('2026-09-30'));
    const dialog = await screen.findByRole('dialog', { name: formatFullDate('2026-09-30') });

    vi.setSystemTime(new Date(2026, 9, 1, 0, 1));
    rerenderPage();
    await act(async () => {
      await new Promise((r) => setTimeout(r, 20));
    });
    expect(dialog).toHaveAttribute('open');

    pressEscape();
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    await screen.findByText('אוקטובר 2026', { selector: 'caption' });
    await waitFor(() => expect(document.activeElement).toBe(cell('2026-10-01')));
    expect(cell('2026-10-01')).toHaveAttribute('tabindex', '0');
  });

  it('plain /calendar: the same when nothing re-rendered the page after midnight (the window alone re-renders while she types): the close reads the date itself', async () => {
    const { user } = renderWithShortcuts(() => undefined, '/calendar');
    await grid();
    await user.click(cell('2026-09-30'));
    const dialog = await screen.findByRole('dialog', { name: formatFullDate('2026-09-30') });

    // Midnight passes; the page does not render again before the close.
    vi.setSystemTime(new Date(2026, 9, 1, 0, 1));
    expect(dialog).toHaveAttribute('open');
    expect(screen.getByText('ספטמבר 2026', { selector: 'caption' })).toBeInTheDocument();

    pressEscape();
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    await screen.findByText('אוקטובר 2026', { selector: 'caption' });
    await waitFor(() => expect(document.activeElement).toBe(cell('2026-10-01')));
    expect(cell('2026-10-01')).toHaveAttribute('tabindex', '0');
  });

  it('a Back from an address with a year and a month to plain /calendar still closes the window (the month changes under it)', async () => {
    const { user } = renderWithShortcuts(() => undefined, '/calendar');
    await grid();
    act(() => {
      void navigateTo('/calendar?year=2026&month=8');
    });
    await screen.findByText('אוגוסט 2026', { selector: 'caption' });
    await user.click(cell('2026-08-10'));
    await screen.findByRole('dialog', { name: formatFullDate('2026-08-10') });
    act(() => {
      void navigateTo(-1);
    });
    await grid();
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  });

  it('an address with a year and a month is unaffected: the window stays over midnight and the month stays after the close', async () => {
    const { user } = renderWithShortcuts(() => undefined, '/calendar?year=2026&month=9');
    await grid();
    const dialog = await openAddForm(user, '2026-09-30');
    await user.type(control(CALENDAR_EVENT_FIELD_IDS.name), 'Late call');
    vi.setSystemTime(new Date(2026, 9, 1, 0, 1));
    rerenderPage();
    await act(async () => {
      await new Promise((r) => setTimeout(r, 20));
    });
    expect(dialog).toHaveAccessibleName('הוספת אירוע');
    expect(control(CALENDAR_EVENT_FIELD_IDS.name)).toHaveValue('Late call');
    pressEscape();
    await user.click(await within(dialog).findByRole('button', { name: 'לא לשמור' }));
    await waitFor(() => expect(dialog).toHaveAccessibleName(formatFullDate('2026-09-30')));
    pressEscape();
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(screen.getByText('ספטמבר 2026', { selector: 'caption' })).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------------------------------------
// Ctrl+S / Cmd+S (owner's decision 2 of 2026-12-04): in the form view it does what the main button does; in
// the other views of the window it is only prevented (useDialogSaveShortcut).
// ---------------------------------------------------------------------------------------------------------

describe('Ctrl+S / Cmd+S in the window of a day', () => {
  const CTRL_S = { key: 's', code: 'KeyS', ctrlKey: true } as const;
  const CMD_S = { key: 's', code: 'KeyS', metaKey: true } as const;
  let restoreLayer: () => void;
  beforeEach(() => {
    restoreLayer = emulateModalLayer();
  });
  afterEach(() => restoreLayer());

  it('add form: Ctrl+S adds the event as the main button does - the day view, the polite message, the focus on the new row', async () => {
    createAs(9);
    const { user } = renderPage();
    await grid();
    const dialog = await openAddForm(user);
    await user.type(control(CALENDAR_EVENT_FIELD_IDS.name), 'Pilates');
    setTime(CALENDAR_EVENT_FIELD_IDS.startTime, '07:00');
    expect(fireEvent.keyDown(control(CALENDAR_EVENT_FIELD_IDS.name), CTRL_S)).toBe(false);
    await waitFor(() => expect(dialog).toHaveAccessibleName(DAY_TITLE()));
    expect(api.calendar.createEvent).toHaveBeenCalledTimes(1);
    expect(api.calendar.createEvent).toHaveBeenCalledWith({ date: '2026-09-07', name: 'Pilates', description: '', startTime: '07:00', endTime: null, reminder: 'none' });
    await waitFor(() => expect(document.getElementById(calendarEventRowId(9))).toHaveFocus());
    expect(politeIn(dialog)).toHaveTextContent('האירוע "Pilates" נוסף.');
  });

  it('after a click on a part of the form that takes no focus (the key comes from <body>): Ctrl+S still adds', async () => {
    createAs(9);
    const { user } = renderPage();
    await grid();
    const dialog = await openAddForm(user);
    await user.type(control(CALENDAR_EVENT_FIELD_IDS.name), 'Pilates');
    setTime(CALENDAR_EVENT_FIELD_IDS.startTime, '07:00');
    act(() => (document.activeElement as HTMLElement | null)?.blur());
    expect(document.activeElement).toBe(document.body);
    expect(fireEvent.keyDown(document.body, CTRL_S)).toBe(false);
    await waitFor(() => expect(dialog).toHaveAccessibleName(DAY_TITLE()));
    expect(api.calendar.createEvent).toHaveBeenCalledTimes(1);
  });

  it('edit form: Cmd+S saves with the shown version as the base', async () => {
    vi.mocked(api.calendar.updateEvent).mockImplementation(async (id, input) => {
      const i = stored.findIndex((e) => e.id === id);
      stored[i] = { ...stored[i], ...input, description: input.description ?? '', endTime: input.endTime ?? null, reminder: input.reminder ?? 'none' };
      return stored[i];
    });
    const opened = stored.find((e) => e.id === 5)!;
    const { user } = renderPage();
    await grid();
    await user.click(cell('2026-09-07'));
    const dialog = await screen.findByRole('dialog');
    await user.click(await within(dialog).findByRole('button', { name: /^Choir rehearsal/ }));
    await waitFor(() => expect(dialog).toHaveAccessibleName('עריכת אירוע: Choir rehearsal'));
    const name = control(CALENDAR_EVENT_FIELD_IDS.name);
    await user.clear(name);
    await user.type(name, 'Choir concert');
    // The focus on the reminder choice: anywhere inside the window counts.
    const reminder = within(dialog).getByRole('combobox', { name: 'תזכורת על האירוע' });
    act(() => reminder.focus());
    expect(fireEvent.keyDown(reminder, CMD_S)).toBe(false);
    await waitFor(() => expect(dialog).toHaveAccessibleName(DAY_TITLE()));
    expect(api.calendar.updateEvent).toHaveBeenCalledTimes(1);
    expect(api.calendar.updateEvent).toHaveBeenCalledWith(5, { date: '2026-09-07', name: 'Choir concert', description: '', startTime: '18:30', endTime: '20:00', reminder: '1d' }, opened);
    expect(vi.mocked(api.calendar.updateEvent).mock.calls[0][2]).toBe(opened);
    expect(politeIn(dialog)).toHaveTextContent('האירוע "Choir concert" נשמר.');
  });

  it('invalid form: Ctrl+S shows the errors, the count, and focuses the first invalid field; nothing is written', async () => {
    const { user } = renderPage();
    await grid();
    const dialog = await openAddForm(user);
    const description = control(CALENDAR_EVENT_FIELD_IDS.description);
    act(() => description.focus());
    expect(fireEvent.keyDown(description, CTRL_S)).toBe(false);
    const name = control(CALENDAR_EVENT_FIELD_IDS.name);
    expect(name).toHaveFocus();
    expect(name).toHaveAttribute('aria-invalid', 'true');
    expect(control(CALENDAR_EVENT_FIELD_IDS.startTime)).toHaveAttribute('aria-invalid', 'true');
    expect(assertiveIn(dialog)).toHaveTextContent('יש 2 שגיאות בטופס.');
    expect(dialog).toHaveAccessibleName('הוספת אירוע');
    expect(api.calendar.createEvent).not.toHaveBeenCalled();
  });

  it('a save running: a second Ctrl+S writes nothing (both presses prevented)', async () => {
    let answer: (ev: CalendarEvent) => void = () => undefined;
    vi.mocked(api.calendar.createEvent).mockImplementation(
      () =>
        new Promise<CalendarEvent>((resolve) => {
          answer = (ev) => {
            stored.push(ev);
            resolve(ev);
          };
        }),
    );
    const { user } = renderPage();
    await grid();
    const dialog = await openAddForm(user);
    const name = control(CALENDAR_EVENT_FIELD_IDS.name);
    await user.type(name, 'Pilates');
    setTime(CALENDAR_EVENT_FIELD_IDS.startTime, '07:00');
    expect(fireEvent.keyDown(name, CTRL_S)).toBe(false);
    expect(within(dialog).getByRole('button', { name: 'הוספת אירוע' })).toHaveAttribute('aria-busy', 'true');
    expect(fireEvent.keyDown(name, CTRL_S)).toBe(false);
    expect(api.calendar.createEvent).toHaveBeenCalledTimes(1);
    await act(async () => answer(calEvent(9, '2026-09-07', '07:00', 'Pilates')));
    await waitFor(() => expect(dialog).toHaveAccessibleName(DAY_TITLE()));
    expect(api.calendar.createEvent).toHaveBeenCalledTimes(1);
  });

  it('the day view, the discard step and the delete confirmation: Ctrl+S is prevented, nothing is written, the view stays', async () => {
    const { user } = renderPage();
    await grid();
    await user.click(cell('2026-09-07'));
    const dialog = await screen.findByRole('dialog', { name: DAY_TITLE() });
    const add = await within(dialog).findByRole('button', { name: 'הוספת אירוע' });
    act(() => add.focus());
    expect(fireEvent.keyDown(add, CTRL_S)).toBe(false);
    expect(dialog).toHaveAccessibleName(DAY_TITLE());

    // The discard step.
    await user.click(add);
    await waitFor(() => expect(dialog).toHaveAccessibleName('הוספת אירוע'));
    await user.type(control(CALENDAR_EVENT_FIELD_IDS.name), 'Draft');
    pressEscape();
    await waitFor(() => expect(dialog).toHaveAccessibleName('לבטל את השינויים?'));
    expect(fireEvent.keyDown(control(CALENDAR_EVENT_DISCARD_KEEP_ID), CTRL_S)).toBe(false);
    expect(dialog).toHaveAccessibleName('לבטל את השינויים?');
    await user.click(within(dialog).getByRole('button', { name: 'לא לשמור' }));
    await waitFor(() => expect(dialog).toHaveAccessibleName(DAY_TITLE()));

    // The delete confirmation.
    await user.click(await within(dialog).findByRole('button', { name: /^Choir rehearsal/ }));
    await waitFor(() => expect(dialog).toHaveAccessibleName('עריכת אירוע: Choir rehearsal'));
    await user.click(control(CALENDAR_EVENT_DELETE_BUTTON_ID));
    await waitFor(() => expect(dialog).toHaveAccessibleName('למחוק את האירוע "Choir rehearsal"?'));
    expect(fireEvent.keyDown(control(CALENDAR_EVENT_CONFIRM_CANCEL_ID), CTRL_S)).toBe(false);
    expect(dialog).toHaveAccessibleName('למחוק את האירוע "Choir rehearsal"?');

    expect(api.calendar.createEvent).not.toHaveBeenCalled();
    expect(api.calendar.updateEvent).not.toHaveBeenCalled();
    expect(api.calendar.removeEvent).not.toHaveBeenCalled();
  });

  it('Ctrl+S never reaches the page: the route does not change, no other handler acts, and a window listener added after the hook still gets the key, already prevented', async () => {
    createAs(9);
    const onShow = vi.fn();
    const seen: boolean[] = [];
    const atWindow = (e: KeyboardEvent) => {
      if (e.key === 's') seen.push(e.defaultPrevented);
    };
    const { user } = renderWithShortcuts(onShow);
    await grid();
    const dialog = await openAddForm(user);
    // Added after the hook's window listener (it comes with the open window): it sees the key after it,
    // already prevented - so the hook did not stop the key at window with stopImmediatePropagation. (A plain
    // stopPropagation at window would change nothing here or for anyone. The auto-lock's activity listeners,
    // useAutoLock.ts and LockContext.tsx, are added on window before the hook, so they get the key first.)
    window.addEventListener('keydown', atWindow);
    onTestFinished(() => window.removeEventListener('keydown', atWindow));
    await user.type(control(CALENDAR_EVENT_FIELD_IDS.name), 'Pilates');
    setTime(CALENDAR_EVENT_FIELD_IDS.startTime, '07:00');
    seen.length = 0;
    act(() => control(CALENDAR_EVENT_FIELD_IDS.name).focus());
    await user.keyboard('{Control>}s{/Control}');
    await waitFor(() => expect(dialog).toHaveAccessibleName(DAY_TITLE()));
    expect(api.calendar.createEvent).toHaveBeenCalledTimes(1);
    expect(seen).toEqual([true]);
    expect(screen.queryByTestId('full-location')).toBeNull();
    expect(onShow).not.toHaveBeenCalled();

    // In the day view: prevented, nothing else happens.
    await user.keyboard('{Control>}s{/Control}');
    expect(seen).toEqual([true, true]);
    expect(dialog).toHaveAccessibleName(DAY_TITLE());
    expect(screen.queryByTestId('full-location')).toBeNull();
    expect(api.calendar.createEvent).toHaveBeenCalledTimes(1);
  });
});
