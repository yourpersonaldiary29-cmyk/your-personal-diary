/**
 * src/components/sync/sync.css: where the "Not uploaded yet" badge (PendingBadge) starts. Checked as
 * text against the real markup it targets: jsdom has no layout and the root vitest config has
 * `css: false`, so a component test cannot see a line break or a position. What only a real browser
 * shows (the badge on a line of its own starting where the lines under it start, the same gap as
 * before beside the title) was measured with headless Microsoft Edge (PHONE-SMALL part C).
 *
 * Until 2026-12 the badge had `margin-inline-start: var(--space-2)` everywhere. Beside a title that is
 * part of the gap; on a line of its own (a long title in the card, a long date line on the entry's
 * page, every row of the calendar's window of a day) it kept that margin and stood 8 px further in
 * than the chips, the date line or the event's lines. Now:
 *  - the badge itself has no start margin;
 *  - the card's header (a wrapping flex row: time, title, badge) puts the extra 8 px at the end of the
 *    title and reaches 8 px further at its own end, so the title has exactly the room it had and the
 *    gap beside it is still the row's gap plus 8 px;
 *  - on the entry's page the badge stands in running text: the gap is a breakable space of 8 px
 *    (`.pending-badge-gap`), which a line break removes like any space at the end of a line;
 *  - in the calendar's row (a flex column) nothing else is needed.
 */
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import type { CalendarEvent, Entry, EntrySummary } from '@shared/types';
import * as api from '@/api';
import { pinLocaleForTests } from '@/i18n/test-utils';
import { markPending } from '@/offline/optimistic';
import { EntryCard } from '@/pages/entries/EntryCard';
import EntryPage from '@/pages/EntryPage';
import { CalendarDayDialog, calendarEventRowId } from '@/pages/calendar/CalendarDayDialog';
import { renderWithProviders } from '@/test/render';
import { PendingBadge } from './PendingBadge';

vi.mock('@/api', async (importOriginal) => {
  const { createApiMock } = await import('@/test/api-mock');
  return createApiMock(await importOriginal());
});
// Offline mode on, no note: a record carrying the "pending" marker gets "Not uploaded yet".
vi.mock('./hooks', async (importOriginal) => ({
  ...(await importOriginal<typeof import('./hooks')>()),
  useSyncEnabled: () => true,
  useSyncItems: () => ({ pending: [], notes: [] }),
}));

pinLocaleForTests('en');

/** A stylesheet of the project as text (comments removed). Read from disk: with `css: false` CSS imports come back empty. */
async function readCss(fromSrc: string): Promise<string> {
  const load = (specifier: string) => import(/* @vite-ignore */ specifier);
  const { readFileSync } = (await load('node:fs')) as { readFileSync(file: string, encoding: 'utf8'): string };
  const { fileURLToPath } = (await load('node:url')) as { fileURLToPath(url: string): string };
  const { dirname, join } = (await load('node:path')) as { dirname(p: string): string; join(...parts: string[]): string };
  return readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', '..', fromSrc), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
}

/** Declarations of every rule in `css` whose selector list is exactly `selector`. */
function rules(css: string, selector: string): Record<string, string>[] {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`(?:^|[{}])\\s*${escaped}\\s*\\{([^{}]*)\\}`, 'g');
  const found: Record<string, string>[] = [];
  for (const match of css.matchAll(re)) {
    const decls: Record<string, string> = {};
    for (const part of match[1].split(';')) {
      const i = part.indexOf(':');
      if (i > 0) decls[part.slice(0, i).trim()] = part.slice(i + 1).trim();
    }
    found.push(decls);
  }
  return found;
}

/** Every block whose selector list names the badge: selectors and declarations. */
function badgeBlocks(css: string) {
  return [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .filter((m) => /pending-badge/.test(m[1]))
    .map((m) => ({ selector: m[1].trim().replace(/\s+/g, ' '), body: m[2] }));
}

let syncCss = '';
let entriesCss = '';
let tokensCss = '';
beforeAll(async () => {
  syncCss = await readCss('components/sync/sync.css');
  entriesCss = await readCss('pages/entries/entries.css');
  tokensCss = await readCss('styles/tokens.css');
});

/** The value of a `--space-N` token in rem. */
function space(n: number): number {
  const m = new RegExp(`--space-${n}:\\s*([\\d.]+)rem;`).exec(tokensCss);
  expect(m, `--space-${n}`).not.toBeNull();
  return Number(m?.[1]);
}

const SPACE = (value: string) => {
  const m = /^var\(--space-(\d)\)$/.exec(value);
  expect(m, value).not.toBeNull();
  return space(Number(m?.[1]));
};

function summary(): EntrySummary {
  return markPending(
    {
      id: -1,
      date: '2026-10-23',
      time: '21:30',
      title: 'A long walk along the river with my sister after work',
      excerpt: 'We walked to the bridge and back.',
      mood: 7,
      energy: 6,
      stress: null,
      sleepHours: null,
      emotions: [],
      tags: [],
    } as unknown as EntrySummary,
    'op-1',
  );
}

describe('sync.css: the "Not uploaded yet" badge starts where the lines around it start', () => {
  it('the badge itself has no start margin, and no rule gives it one (nor a physical margin)', () => {
    const base = rules(syncCss, '.pending-badge');
    expect(base).toHaveLength(1);
    expect(base[0]['vertical-align']).toBe('middle');
    const onTheBadge = badgeBlocks(syncCss).filter((b) => b.selector.split(',').some((s) => /\.pending-badge$/.test(s.trim())));
    for (const block of onTheBadge) {
      expect(block.body, block.selector).not.toMatch(/(^|[;\s])margin(-inline-start|-inline)?\s*:/);
      expect(block.body, block.selector).not.toMatch(/margin-(left|right)\s*:/);
    }
    // The base rule and the card's rule (its end margin) at least.
    expect(onTheBadge.length).toBeGreaterThanOrEqual(2);
  });

  it('the card: the 8 px sit at the end of the title, and the header reaches 8 px further - the same room for the title, the same gap beside it', () => {
    const header = rules(entriesCss, '.entry-card__header');
    expect(header).toHaveLength(1);
    expect(header[0].display).toBe('flex');
    expect(header[0]['flex-wrap']).toBe('wrap');
    const [, columnGap] = header[0].gap.split(/\s+/);
    const extra = rules(syncCss, '.entry-card__header:has(> .pending-badge)');
    expect(extra).toHaveLength(1);
    expect(extra[0]['margin-inline-end']).toBe('calc(-1 * var(--space-2))');
    const title = rules(syncCss, '.entry-card__header:has(> .pending-badge) > .entry-card__title');
    expect(title).toHaveLength(1);
    const badge = rules(syncCss, '.entry-card__header > .pending-badge');
    expect(badge).toHaveLength(1);
    // The title and the badge end the same distance before the header's end as the header reaches past
    // the card's content: each has exactly the room it had before.
    expect(SPACE(title[0]['margin-inline-end'])).toBe(space(2));
    expect(SPACE(badge[0]['margin-inline-end'])).toBe(space(2));
    // Beside the title: the row's gap plus 8 px - 1.25rem (20 px), the gap of the committed code
    // (the row's gap plus the badge's old start margin).
    expect(SPACE(columnGap) + SPACE(title[0]['margin-inline-end'])).toBe(space(3) + space(2));
    expect((space(3) + space(2)) * 16).toBe(20);
  });

  it('the card: the markup the rules target - the badge is the header\'s last child, right after the title', () => {
    const { container } = render(
      <MemoryRouter>
        <EntryCard entry={summary()} />
      </MemoryRouter>,
    );
    const header = container.querySelector('.entry-card__header');
    const badge = screen.getByText('Not uploaded yet');
    expect(badge).toHaveClass('badge', 'pending-badge');
    expect(badge.parentElement).toBe(header);
    expect(header?.lastElementChild).toBe(badge);
    expect(badge.previousElementSibling).toHaveClass('entry-card__title');
    expect(header?.matches('.entry-card__header:has(> .pending-badge)')).toBe(true);
    // No gap element in a flex row (it would be a flex item of its own).
    expect(header?.querySelector('.pending-badge-gap')).toBeNull();
  });

  it('the entry page: in running text the gap is a breakable space of 8 px (no glyph of its own, the word spacing)', () => {
    const gap = rules(syncCss, '.pending-badge-gap');
    expect(gap).toHaveLength(1);
    expect(gap[0]['font-size']).toBe('0');
    expect(SPACE(gap[0]['word-spacing'])).toBe(space(2));
    expect(gap[0]['white-space'] ?? 'normal').toBe('normal');
  });

  it('the entry page: a space in the gap element, then the badge, at the end of the date line', async () => {
    const entry = markPending({ id: -1, date: '2026-10-23', time: '21:30', title: 'Quiet evening', body: 'x', emotions: [], tags: [], events: [], people: [], mood: null, energy: null, stress: null, sleepQuality: null, sleepHours: null, exerciseMinutes: null, exerciseType: '', location: '', notes: '', createdAt: '2026-10-23T21:30:00.000Z', updatedAt: '2026-10-23T21:30:00.000Z' } as unknown as Entry, 'op-1');
    vi.mocked(api.entries.get).mockResolvedValue(entry);
    renderWithProviders(
      <Routes>
        <Route path="/entry/:id" element={<EntryPage />} />
      </Routes>,
      { auth: 'authenticated', route: '/entry/-1', locale: 'en' },
    );
    const badge = await screen.findByText('Not uploaded yet');
    const subtitle = document.querySelector('.page-title__subtitle');
    expect(badge.parentElement).toBe(subtitle);
    const gap = badge.previousElementSibling;
    expect(gap).toHaveClass('pending-badge-gap');
    expect(gap?.textContent).toBe(' ');
    // The words stay apart for a screen reader too (before: "21:30Not uploaded yet").
    expect(subtitle?.textContent).toBe('Friday, 23 October 2026 at 21:30 Not uploaded yet');
  });

  it('no gap element and no space where no badge is shown', () => {
    const { container } = render(<PendingBadge kind="entry" id={5} record={{}} inline />);
    expect(container.innerHTML).toBe('');
  });

  it("the calendar's row is a flex column whose items start at its start edge: the badge starts where the event's lines start", () => {
    const row = rules(entriesCss, '.calendar-day__event.btn');
    expect(row).toHaveLength(1);
    expect(row[0]['flex-direction']).toBe('column');
    expect(row[0]['align-items']).toBe('flex-start');
    expect(badgeBlocks(syncCss).filter((b) => /calendar/.test(b.selector))).toEqual([]);
  });

  it("the calendar's row: the markup the rule relies on - the badge is the row's last child, with no gap element", async () => {
    const event = markPending(
      { id: -1, date: '2026-09-20', name: 'Picnic', description: '', startTime: '12:00', endTime: null, reminder: '1h', createdAt: '2026-09-01T08:00:00.000Z', updatedAt: '2026-09-01T08:00:00.000Z' } as CalendarEvent,
      'op-1',
    );
    renderWithProviders(
      <CalendarDayDialog date="2026-09-20" onClose={() => undefined} system="gregorian" day={null} eventsStatus="ready" events={[event]} onReloadEvents={() => undefined} />,
      { auth: 'authenticated', locale: 'en' },
    );
    const badge = await screen.findByText('Not uploaded yet');
    const row = document.getElementById(calendarEventRowId(-1));
    expect(row).toHaveClass('calendar-day__event', 'btn');
    expect(badge).toHaveClass('badge', 'pending-badge');
    // A direct item of the flex column, its last one; a gap element would be a flex item of its own
    // (and the column's gap would add to the row's height).
    expect(badge.parentElement).toBe(row);
    expect(row?.lastElementChild).toBe(badge);
    expect(row?.querySelector('.pending-badge-gap')).toBeNull();
  });
});
