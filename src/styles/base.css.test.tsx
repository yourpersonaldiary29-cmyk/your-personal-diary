/**
 * src/styles/base.css: Japanese line breaking (PHONE-SMALL part B). Japanese rules forbid a line that
 * starts with the long-vowel mark "ー" or a small kana (ぁ ァ っ ッ ゃ ャ ...); browsers keep them under
 * `line-break: strict` and may break before them under the default (`auto`). The Japanese message
 * "この端末に保存しました。接続が戻るとサーバーにアップロードされます。" wrapped "サ|ーバー" on a phone.
 *
 * What this test proves: the rule is there, it is scoped to Japanese (`:lang(ja)`, which the page's
 * <html lang="ja"> - set by the app from the UI language, applyDocumentLocale - matches), nothing in the
 * app's stylesheets resets it, and base.css is part of the one style entry both builds use. What only a
 * real browser proves - that no line of the message starts with "ー" any more - was measured with headless
 * Microsoft Edge (jsdom has no line breaking): every width of the message from 160 to 520 px, before and
 * after, in the phone build and in the desktop build.
 */
import { beforeAll, describe, expect, it } from 'vitest';
import { applyDocumentLocale } from '@/context/LanguageContext';

async function readText(fromHere: string): Promise<string> {
  const load = (specifier: string) => import(/* @vite-ignore */ specifier);
  const { readFileSync } = (await load('node:fs')) as { readFileSync(file: string, encoding: 'utf8'): string };
  const { fileURLToPath } = (await load('node:url')) as { fileURLToPath(url: string): string };
  const { dirname, join } = (await load('node:path')) as { dirname(p: string): string; join(...parts: string[]): string };
  return readFileSync(join(dirname(fileURLToPath(import.meta.url)), fromHere), 'utf8');
}

/** Every stylesheet under src/ (path relative to src/), as text without comments. */
async function allStylesheets(): Promise<Record<string, string>> {
  const load = (specifier: string) => import(/* @vite-ignore */ specifier);
  const { readFileSync, readdirSync } = (await load('node:fs')) as {
    readFileSync(file: string, encoding: 'utf8'): string;
    readdirSync(dir: string, options: { recursive: true }): string[];
  };
  const { fileURLToPath } = (await load('node:url')) as { fileURLToPath(url: string): string };
  const { dirname, join } = (await load('node:path')) as { dirname(p: string): string; join(...parts: string[]): string };
  const src = join(dirname(fileURLToPath(import.meta.url)), '..');
  const out: Record<string, string> = {};
  for (const file of readdirSync(src, { recursive: true })) {
    if (String(file).endsWith('.css')) out[String(file).split('\\').join('/')] = readFileSync(join(src, String(file)), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  }
  return out;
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

let baseCss = '';
let sheets: Record<string, string> = {};
beforeAll(async () => {
  baseCss = (await readText('base.css')).replace(/\/\*[\s\S]*?\*\//g, '');
  sheets = await allStylesheets();
});

describe('base.css: Japanese text never starts a line with "ー" or a small kana', () => {
  it('`line-break: strict` for Japanese, on every element (the property is inherited)', () => {
    const ja = rules(baseCss, ':lang(ja)');
    expect(ja).toHaveLength(1);
    expect(ja[0]['line-break']).toBe('strict');
  });

  it('only Japanese: Chinese and Korean keep the default line breaking', () => {
    for (const [file, css] of Object.entries(sheets)) {
      for (const m of css.matchAll(/([^{}]+)\{([^{}]*line-break[^{}]*)\}/g)) {
        expect(`${file}: ${m[1].trim()}`).toBe('styles/base.css: :lang(ja)');
      }
    }
    expect(baseCss).not.toMatch(/:lang\((zh|ko)/);
  });

  it('nothing in the app resets it for the message box or anywhere else (no word-break: keep-all / break-all on the message)', () => {
    for (const [file, css] of Object.entries(sheets)) {
      for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
        if (/toast/.test(m[1])) expect(m[2], `${file}: ${m[1].trim()}`).not.toMatch(/line-break|word-break/);
      }
    }
  });

  it('the page is marked Japanese the way the rule needs: <html lang="ja"> matches :lang(ja); English and Chinese do not', () => {
    const root = document.documentElement;
    const before = { lang: root.lang, dir: root.dir };
    try {
      applyDocumentLocale('ja');
      expect(root.lang).toBe('ja');
      expect(root.matches(':lang(ja)')).toBe(true);
      const message = document.createElement('div');
      document.body.appendChild(message);
      expect(message.matches(':lang(ja)')).toBe(true);
      message.remove();
      applyDocumentLocale('zh');
      expect(root.matches(':lang(ja)')).toBe(false);
      applyDocumentLocale('en');
      expect(root.matches(':lang(ja)')).toBe(false);
    } finally {
      root.lang = before.lang;
      root.dir = before.dir;
    }
  });

  it('both builds load base.css: it is imported by the one style entry (src/styles/index.css, from src/main.tsx)', async () => {
    const index = await readText('index.css');
    expect(index).toMatch(/@import "\.\/base\.css";/);
    const main = await readText('../main.tsx');
    expect(main).toMatch(/import '\.\/styles\/index\.css';/);
  });
});
