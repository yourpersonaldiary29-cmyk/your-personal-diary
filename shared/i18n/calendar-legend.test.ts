/**
 * The legend under the month of the Calendar page (`calendar.legend`) explains what a day's cell prints: the mood
 * and energy abbreviations, the habits label, the entries mark ● and the events mark ◆.
 *
 * The Greek line was shortened on 2026-12-10 (and the French one with it) so that it stands on one line at the width
 * of the Mac App Store pictures: two lines pushed the Greek page title above the picture. A width cannot be measured
 * here; this test keeps a future shortening honest instead - in every language the legend still names the cell's own
 * abbreviations exactly as the cell prints them (each followed by "=", "＝", "-", "–", "—", ":" or "：" and a
 * non-empty explanation) and carries
 * each of the two marks exactly once.
 */
import { describe, expect, it } from 'vitest';
import { LOCALE_CODES, t, type Locale } from './index';

/**
 * What a cell prints besides its numbers: the cell text with every placeholder filled by a marker that is then
 * taken out ("Δι {value}" -> "Δι", "Hab. {done}/{total}" -> "Hab.").
 */
function cellLabel(locale: Locale, key: string, names: string[]): string {
  const text = t(locale, key, Object.fromEntries(names.map((n) => [n, '\u0001'])));
  return text.replace(/\u0001\/\u0001|\u0001/gu, '').trim();
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const count = (text: string, mark: string) => text.split(mark).length - 1;

/** The problems of one language's legend (empty = complete). */
function legendProblems(locale: Locale, legend: string): string[] {
  const problems: string[] = [];
  const labels = {
    mood: cellLabel(locale, 'calendar.cell.mood', ['value']),
    energy: cellLabel(locale, 'calendar.cell.energy', ['value']),
    habits: cellLabel(locale, 'calendar.cell.habits', ['done', 'total']),
  };
  for (const [name, label] of Object.entries(labels)) {
    if (!label) problems.push(`${locale}: the ${name} cell prints no label`);
    // The label as a word of its own (after the start, a space or a list separator), then a separator ("=", "＝",
    // "-", "–", "—", ":" or "："), then its explanation, which starts with a letter (an empty one does not count).
    else if (!new RegExp(`(?:^|[\\s:：,，、])${escape(label)}\\s*[=＝\\-–—:：]\\s*\\p{L}`, 'u').test(legend)) problems.push(`${locale}: the legend does not explain the ${name} label "${label}"`);
  }
  for (const mark of ['●', '◆']) {
    const n = count(legend, mark);
    if (n !== 1) problems.push(`${locale}: the legend has ${n} "${mark}" (want 1)`);
  }
  return problems;
}

describe('calendar.legend', () => {
  it('the cell labels are what the cell really prints', () => {
    expect(cellLabel('en', 'calendar.cell.mood', ['value'])).toBe('Md');
    expect(cellLabel('el', 'calendar.cell.mood', ['value'])).toBe('Δι');
    expect(cellLabel('el', 'calendar.cell.energy', ['value'])).toBe('Εν');
    expect(cellLabel('el', 'calendar.cell.habits', ['done', 'total'])).toBe('Συνήθειες');
    expect(cellLabel('fr', 'calendar.cell.habits', ['done', 'total'])).toBe('Hab.');
  });

  for (const code of LOCALE_CODES) {
    it(`${code}: explains the cell's mood, energy and habits labels and carries ● and ◆ once each`, () => {
      expect(legendProblems(code, t(code, 'calendar.legend'))).toEqual([]);
    });
  }

  // A fixed sample, not the live Greek line: a fault in the live line then fails only the el case above.
  const sample = 'Υπόμνημα: Δι = μέση διάθεση, Εν = μέση ενέργεια, Συνήθειες = ολοκληρωμένες. ● καταχώριση, ◆ συμβάντα.';

  it('bites: a legend without ◆, with ● twice, with a changed abbreviation or an empty explanation fails', () => {
    expect(legendProblems('el', sample)).toEqual([]);
    expect(legendProblems('el', sample.replace('◆', ''))).toEqual(['el: the legend has 0 "◆" (want 1)']);
    expect(legendProblems('el', `${sample} ●`)).toEqual(['el: the legend has 2 "●" (want 1)']);
    expect(legendProblems('el', sample.replace('Δι =', 'Δ ='))).toEqual(['el: the legend does not explain the mood label "Δι"']);
    expect(legendProblems('el', sample.replace('Συνήθειες =', 'Συν. ='))).toEqual(['el: the legend does not explain the habits label "Συνήθειες"']);
    expect(legendProblems('el', sample.replace('Εν = μέση ενέργεια', 'Εν ='))).toEqual(['el: the legend does not explain the energy label "Εν"']);
  });

  it('accepts the usual separators: an em dash (Russian style) and a colon', () => {
    expect(legendProblems('el', sample.replace(/ = /gu, ' — '))).toEqual([]);
    expect(legendProblems('el', sample.replace(/ = /gu, ': '))).toEqual([]);
    expect(legendProblems('el', sample.replace(/ = /gu, '：'))).toEqual([]);
  });
});
