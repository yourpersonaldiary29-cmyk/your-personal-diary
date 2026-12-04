/**
 * src/styles/components.css: the list-marker rule for lists whose items are self-contained blocks,
 * checked as text against the real markup it targets (jsdom has no layout and the root vitest config
 * has `css: false`, so a component test cannot see the effect itself).
 *
 * - The Habits page's active list (`ul.stack > li > .card`, POLISH item 3) and the Home page's
 *   "Today's habits" list (`ul.stack > li > article`) are both matched: no bullet hangs outside the
 *   card / next to the heading and the list is not indented. The Home list was the regression: the
 *   first version of the rule matched `li > .card` only, so the Home page kept its bullets.
 * - An ordinary `ul.stack` of text items is not matched and keeps its bullets.
 * - The marker is the empty string (Safari / VoiceOver keep announcing the list), `none` only as the
 *   fallback for engines without string markers.
 */
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import type { Habit, HabitWithProgress, HomeSummary } from '@shared/types';
import * as api from '@/api';
import { renderWithProviders } from '@/test/render';
import HabitsPage, { HABITS_TEXTS } from '@/pages/HabitsPage';
import HomePage, { HOME_TEXTS } from '@/pages/HomePage';

vi.mock('@/api', async (importOriginal) => {
  const { createApiMock } = await import('@/test/api-mock');
  return createApiMock(await importOriginal());
});

/** The selector of the rule under test, exactly as written in components.css. */
const SELECTOR = ':is(ul, ol).stack:has(> li > :is(.card, article))';
/** The first version of the rule (POLISH item 3): matched the Habits page only. */
const OLD_SELECTOR = ':is(ul, ol).stack:has(> li > .card)';

/**
 * The stylesheet as text. Read from disk: with `css: false` even `?inline` / `?raw` CSS imports come
 * back empty. The Node modules are loaded through a computed specifier because the root tsconfig
 * deliberately has no Node types (it checks browser code).
 */
async function readComponentsCss(file = 'components.css'): Promise<string> {
  const load = (specifier: string) => import(/* @vite-ignore */ specifier);
  const { readFileSync } = (await load('node:fs')) as { readFileSync(file: string, encoding: 'utf8'): string };
  const { fileURLToPath } = (await load('node:url')) as { fileURLToPath(url: string): string };
  const { dirname, join } = (await load('node:path')) as { dirname(p: string): string; join(...parts: string[]): string };
  return readFileSync(join(dirname(fileURLToPath(import.meta.url)), file), 'utf8');
}

let componentsCss = '';
/** src/styles/tokens.css, the themes' colours (hygiene 2, H18). */
let tokensCss = '';
beforeAll(async () => {
  componentsCss = (await readComponentsCss()).replace(/\/\*[\s\S]*?\*\//g, '');
  tokensCss = (await readComponentsCss('tokens.css')).replace(/\/\*[\s\S]*?\*\//g, '');
});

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

const waterHabit: Habit = {
  id: 1,
  name: 'שתיית מים',
  description: 'כוסות מים במהלך היום',
  target: 8,
  unit: 'כוסות',
  frequency: 'daily',
  reminderTime: null,
  reminderEnabled: false,
  isArchived: false,
  sortOrder: 0,
  createdAt: '2026-09-01T08:00:00.000Z',
};
const readingHabit: Habit = { ...waterHabit, id: 2, name: 'קריאה', target: 20, unit: 'דקות', isArchived: true, sortOrder: 1 };

const water: HabitWithProgress = {
  habit: waterHabit,
  today: { id: 10, habitId: 1, date: '2026-09-23', value: 5, completed: false, note: '' },
  currentStreak: 3,
  bestStreak: 7,
  weekTotal: 20,
  completedLast30: 21,
  completionRate30: 0.7,
  targetMet: false,
};

const summary: HomeSummary = {
  today: '2026-09-23',
  todayWeekday: 'רביעי',
  todayEntryCount: 0,
  entryStreak: 0,
  lastEntry: null,
  weekMoodAvg: null,
  weekEnergyAvg: null,
  weekStressAvg: null,
  weekSleepAvg: null,
  habitsToday: [water],
  topInsight: null,
  totalEntries: 0,
};

describe('components.css: lists whose items are cards or articles show no markers', () => {
  beforeEach(() => {
    vi.mocked(api.insights.home).mockReset().mockResolvedValue(summary);
    vi.mocked(api.habits.progress).mockReset().mockResolvedValue([water]);
    vi.mocked(api.habits.list).mockReset().mockResolvedValue([waterHabit, readingHabit]);
    vi.mocked(api.habits.status).mockReset().mockResolvedValue([]);
  });

  it('removes the marker with an empty-string marker (list semantics survive) and removes the indent', () => {
    const found = rules(componentsCss, SELECTOR);
    expect(found).toHaveLength(1);
    expect(found[0]['list-style-type']).toBe('""');
    expect(found[0]['list-style']).toBe('none');
    expect(found[0]['padding-inline-start']).toBe('0');
    // The old, narrower selector is gone: one rule covers both pages.
    expect(rules(componentsCss, OLD_SELECTOR)).toHaveLength(0);
  });

  it('matches the active list of the Habits page (items are cards) - POLISH item 3', async () => {
    const { container } = renderWithProviders(<HabitsPage />, { auth: 'authenticated', route: '/habits' });
    await screen.findByRole('article', { name: 'שתיית מים' });

    const active = screen.getByRole('list', { name: HABITS_TEXTS.activeList });
    expect(active).toHaveClass('stack');
    expect(active.querySelector(':scope > li > .card')).not.toBeNull();
    expect(active.matches(SELECTOR)).toBe(true);

    // The archived sub-list inside the <details> card is a `.stack-sm` list of plain rows: not this
    // rule's business (unchanged by it).
    const archived = container.querySelector('details ul');
    expect(archived).not.toBeNull();
    expect(archived!.matches(SELECTOR)).toBe(false);
  });

  it('matches the "Today\'s habits" list of the Home page (items are <article>s with a heading) - the regression', async () => {
    renderWithProviders(<HomePage />, { auth: 'authenticated', route: '/' });
    const heading = await screen.findByRole('heading', { level: 3, name: 'שתיית מים' });

    const article = heading.closest('article');
    expect(article).not.toBeNull();
    const list = article!.closest('ul');
    expect(list).not.toBeNull();
    expect(list).toHaveClass('stack');
    expect(article!.parentElement?.tagName).toBe('LI');
    expect(article!.parentElement?.parentElement).toBe(list);

    // This is the markup the first version of the rule missed (its items are articles, not cards)...
    expect(list!.matches(OLD_SELECTOR)).toBe(false);
    // ...and the current rule covers it.
    expect(list!.matches(SELECTOR)).toBe(true);
    // The list is still a list for assistive technology (no role was taken away).
    expect(screen.getAllByRole('list')).toContain(list);

    // The week-averages grid is a different list with its own rule in base.css (ul.grid-2).
    const tiles = screen.getByRole('list', { name: HOME_TEXTS.weekAverages });
    expect(tiles.matches(SELECTOR)).toBe(false);
  });

  it('does not match an ordinary ul.stack of text items (they keep their bullets)', () => {
    const { container } = render(
      <ul className="stack">
        <li>First</li>
        <li>
          <p>Second, with a card deeper down (not a direct child of the item)</p>
          <div>
            <div className="card">nested</div>
          </div>
        </li>
      </ul>,
    );
    const list = container.querySelector('ul')!;
    expect(list.matches(SELECTOR)).toBe(false);
  });
});

// Hygiene 2, H18: the lock screen's background must hide the page completely, on every engine. It was
// `background: var(--color-bg); opacity: 0.97` - a 3% ghost of the page (and of a dialog left open under the
// lock), and on WebKit before 17.4 (iOS 16, macOS 12.3) a `::backdrop` did not inherit custom properties,
// so the colour resolved to nothing there. Now: one rule per theme, each with the theme's own colour
// written out (a selector on the root matches the originating element, which old engines support too) and
// no opacity. The colours are read from tokens.css, so a later change of a theme's colour fails here
// instead of leaving the lock in the wrong colour.
describe('components.css: the lock screen\'s background is opaque in every theme without a custom property (hygiene 2, H18)', () => {
  const LOCK = '.dialog--lock::backdrop';

  /** The one `--color-bg` of the rule of tokens.css with exactly this selector. */
  function themeBg(selector: string): string {
    const found = rules(tokensCss, selector).filter((d) => d['--color-bg'] !== undefined);
    expect(found, selector).toHaveLength(1);
    return found[0]['--color-bg'].toLowerCase();
  }

  /** The body of the one rule with exactly this selector inside `@media (prefers-color-scheme: dark)`. */
  function inDarkMedia(css: string, selector: string): Record<string, string> {
    const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`@media\\s*\\(prefers-color-scheme:\\s*dark\\)\\s*\\{\\s*${escaped}\\s*\\{([^{}]*)\\}`, 'g');
    const found = [...css.matchAll(re)];
    expect(found, selector).toHaveLength(1);
    const decls: Record<string, string> = {};
    for (const part of found[0][1].split(';')) {
      const i = part.indexOf(':');
      if (i > 0) decls[part.slice(0, i).trim()] = part.slice(i + 1).trim();
    }
    return decls;
  }

  /** An opaque colour written out: #rgb or #rrggbb (no alpha), never a custom property. */
  function expectOpaqueLiteral(decls: Record<string, string>, where: string): string {
    if (decls.opacity !== undefined) expect(Number(decls.opacity), `${where}: opacity`).toBe(1);
    const background = decls.background ?? decls['background-color'];
    expect(background, where).toMatch(/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i);
    expect(Object.values(decls).join(';'), where).not.toMatch(/var\(/);
    return background.toLowerCase();
  }

  it('tokens.css has exactly the four theme colours this test knows (light, dark, the system in dark, high contrast)', () => {
    expect(tokensCss.match(/--color-bg\s*:/g)).toHaveLength(4);
  });

  it('the light theme (the default, and "system" in a light preference): the light background, opaque, no opacity', () => {
    const found = rules(componentsCss, LOCK);
    expect(found).toHaveLength(1);
    expect(expectOpaqueLiteral(found[0], 'light')).toBe(themeBg(':root'));
  });

  it('the dark and the high-contrast themes: their own backgrounds, on the root\'s theme selector', () => {
    const dark = rules(componentsCss, `:root[data-theme="dark"] ${LOCK}`);
    expect(dark).toHaveLength(1);
    expect(expectOpaqueLiteral(dark[0], 'dark')).toBe(themeBg('[data-theme="dark"]'));
    const contrast = rules(componentsCss, `:root[data-theme="high-contrast"] ${LOCK}`);
    expect(contrast).toHaveLength(1);
    expect(expectOpaqueLiteral(contrast[0], 'high contrast')).toBe(themeBg('[data-theme="high-contrast"]'));
  });

  it('the "system" theme in a dark preference: the dark background, inside the same media query as its tokens', () => {
    const system = inDarkMedia(componentsCss, `:root[data-theme="system"] ${LOCK}`);
    expect(expectOpaqueLiteral(system, 'system, dark')).toBe(inDarkMedia(tokensCss, '[data-theme="system"]')['--color-bg'].toLowerCase());
  });

  it('no other rule in any stylesheet of the app styles a backdrop (an opacity or a colour elsewhere would bring the ghost back)', async () => {
    const load = (specifier: string) => import(/* @vite-ignore */ specifier);
    const fs = (await load('node:fs')) as {
      readdirSync(dir: string, options: { recursive: true }): string[];
      readFileSync(file: string, encoding: 'utf8'): string;
    };
    const { fileURLToPath } = (await load('node:url')) as { fileURLToPath(url: string): string };
    const { dirname, join } = (await load('node:path')) as { dirname(p: string): string; join(...parts: string[]): string };
    const srcDir = join(dirname(fileURLToPath(import.meta.url)), '..');
    const files = fs.readdirSync(srcDir, { recursive: true }).filter((f) => f.endsWith('.css'));
    expect(files.length).toBeGreaterThan(5);
    const seen: string[] = [];
    for (const file of files) {
      const css = fs.readFileSync(join(srcDir, file), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
      for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
        const selector = m[1].trim().replace(/\s+/g, ' ');
        if (!selector.includes('::backdrop')) continue;
        seen.push(selector);
        expect(m[2], `${file}: ${selector}`).not.toMatch(/(?:^|;)\s*opacity\s*:/);
      }
    }
    expect(seen.sort()).toEqual(
      [
        '.dialog::backdrop',
        LOCK,
        `:root[data-theme="dark"] ${LOCK}`,
        `:root[data-theme="system"] ${LOCK}`,
        `:root[data-theme="high-contrast"] ${LOCK}`,
      ].sort(),
    );
  });

  it('the ordinary dialogs\' dim is not part of this: still the backdrop token', () => {
    expect(rules(componentsCss, '.dialog::backdrop')).toEqual([{ background: 'var(--color-backdrop)' }]);
  });
});
