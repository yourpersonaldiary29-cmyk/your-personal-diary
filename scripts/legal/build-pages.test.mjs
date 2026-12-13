/**
 * Tests of scripts/legal/build-pages.mjs (Node's own test runner - no vitest project covers scripts/):
 *
 *   node --test scripts/legal/build-pages.test.mjs
 *
 * Two kinds of checks. Against a fixture tree in a temp folder (its own settings, server address and 4 x 20
 * sources): the four documents give 4 x 21 pages, the footer of every document leads where PAGES says, every
 * placeholder is filled with the same-language address, public/ round-trips through writeAll / diffWithDisk,
 * and a source still marked TODO-TRANSLATE is reported. Against the real tree (fictional settings - the owner's
 * values are never written into a test): the support page carries the contact details before the first
 * question in every language (App Store "Support URL" rule, docs/apple-tasks/APPSTORE-FACTS.md 2.10), and the
 * policy names all five ways in, and its Mac item says nothing about Apple's signature in any of the 20 languages
 * (the owner's decision of 2026-11-23: the sentence was deleted), the account-deletion page says that nothing else
 * is kept ON THE SERVER, in every language (the owner's decision of 2026-12-09), the policy's device bullet names the
 * list of habit reminders already shown, in every language (the owner's decision of 2026-12-12), and the Terms of Use carry the one-account rule and the owner's other promises. src/components/legal/legal-pages.test.ts covers the rest (vitest).
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  buildAll,
  DEFAULT_LOCALE,
  diffWithDisk,
  existingPages,
  LOCALES,
  PAGES,
  pagePath,
  PLACEHOLDERS,
  readSettings,
  ROOT,
  readSiteUrl,
  renderPage,
  settingsProblems,
  sourceFile,
  UNTRANSLATED_MARKER,
  untranslatedSources,
  writeAll,
} from './build-pages.mjs';

const FILLED = { publisherName: 'Example Publisher', contactEmail: 'help@example.test', effectiveDate: '2026-11-08', termsEffectiveDate: '2026-11-12', minimumAge: 16 };
const FIXTURE_HOST = 'https://diary.example';

/** A complete fixture tree: settings, server address and one small source per document and locale. */
function fixture() {
  const root = mkdtempSync(path.join(os.tmpdir(), 'legal-pages-'));
  mkdirSync(path.join(root, 'legal'), { recursive: true });
  mkdirSync(path.join(root, 'src', 'config'), { recursive: true });
  writeFileSync(path.join(root, 'legal', 'settings.json'), JSON.stringify(FILLED));
  writeFileSync(path.join(root, 'src', 'config', 'server-default.json'), JSON.stringify({ url: FIXTURE_HOST }));
  for (const page of PAGES) {
    mkdirSync(path.join(root, page.sourceDir), { recursive: true });
    for (const l of LOCALES) {
      writeFileSync(
        sourceFile(root, page, l.code),
        [
          '---',
          `title: ${page.id} ${l.code} - Your Personal Diary`,
          `description: ${page.id} in ${l.code}`,
          `languages: Languages-${l.code}`,
          `otherPage: Other-${l.code}`,
          '---',
          '',
          `# ${page.id} ${l.code} - Your Personal Diary`,
          '',
          `Operator {{PUBLISHER_NAME}}, contact [{{CONTACT_EMAIL}}](mailto:{{CONTACT_EMAIL}}), since {{EFFECTIVE_DATE}}, terms since {{TERMS_EFFECTIVE_DATE}}, age {{MINIMUM_AGE}}.`,
          '',
          '- Site [{{SITE_URL}}]({{SITE_URL}})',
          '- Policy [{{PRIVACY_URL}}]({{PRIVACY_URL}})',
          '- Deletion [{{DELETE_URL}}]({{DELETE_URL}})',
          '- Support [{{SUPPORT_URL}}]({{SUPPORT_URL}})',
          '- Terms [{{TERMS_URL}}]({{TERMS_URL}})',
          '',
        ].join('\n'),
      );
    }
  }
  return root;
}

test('the four documents: ids, footers and every placeholder name', () => {
  assert.deepEqual(PAGES.map((p) => p.id), ['privacy', 'delete-account', 'support', 'terms']);
  assert.deepEqual(PAGES.map((p) => p.footer), ['delete-account', 'privacy', 'privacy', 'privacy']);
  for (const p of PAGES) assert.ok(PAGES.some((q) => q.id === p.footer), `${p.id}: footer ${p.footer} is a document`);
  assert.deepEqual([...PLACEHOLDERS].sort(), ['CONTACT_EMAIL', 'DELETE_URL', 'EFFECTIVE_DATE', 'MINIMUM_AGE', 'PRIVACY_URL', 'PUBLISHER_NAME', 'SITE_URL', 'SUPPORT_URL', 'TERMS_EFFECTIVE_DATE', 'TERMS_URL']);
  assert.equal(pagePath('support', DEFAULT_LOCALE), '/support/');
  assert.equal(pagePath('support', 'he'), '/support/he/');
  assert.equal(pagePath('terms', DEFAULT_LOCALE), '/terms/');
  assert.equal(pagePath('terms', 'he'), '/terms/he/');
});

test('fixture tree: 4 x 21 pages, same-language addresses, footer links, round trip through public/', () => {
  const root = fixture();
  try {
    const settings = readSettings(root);
    assert.deepEqual(settings, FILLED);
    assert.equal(readSiteUrl(root), FIXTURE_HOST);
    const files = buildAll({ root, settings, siteUrl: FIXTURE_HOST });
    assert.equal(files.size, 4 * 21);
    for (const page of PAGES) {
      assert.equal(files.get(`${page.id}/index.html`), files.get(`${page.id}/en/index.html`), `${page.id}: the default page is the English one`);
      for (const l of LOCALES) {
        const html = files.get(`${page.id}/${l.code}/index.html`);
        assert.ok(html, `${page.id}/${l.code}`);
        assert.ok(!html.includes('{{'), `${page.id}/${l.code}: every placeholder filled`);
        assert.ok(html.includes(`href="${FIXTURE_HOST}${pagePath('privacy', l.code)}"`), `${page.id}/${l.code}: PRIVACY_URL of the same language`);
        assert.ok(html.includes(`href="${FIXTURE_HOST}${pagePath('delete-account', l.code)}"`), `${page.id}/${l.code}: DELETE_URL of the same language`);
        assert.ok(html.includes(`href="${FIXTURE_HOST}${pagePath('support', l.code)}"`), `${page.id}/${l.code}: SUPPORT_URL of the same language`);
        assert.ok(html.includes(`href="${FIXTURE_HOST}${pagePath('terms', l.code)}"`), `${page.id}/${l.code}: TERMS_URL of the same language`);
        assert.ok(html.includes(`<a href="${pagePath(page.footer, l.code)}">Other-${l.code}</a>`), `${page.id}/${l.code}: footer leads to ${page.footer}`);
        assert.ok(html.includes(`<link rel="canonical" href="${FIXTURE_HOST}${pagePath(page.id, l.code)}">`), `${page.id}/${l.code}: canonical`);
        assert.ok(html.includes('Example Publisher') && html.includes('mailto:help@example.test'), `${page.id}/${l.code}: settings values`);
      }
    }
    // Nothing on disk yet, then everything, then one stale page and one stray file.
    assert.deepEqual(existingPages(root), []);
    assert.equal(diffWithDisk(files, root).length, 4 * 21);
    writeAll(files, root);
    assert.deepEqual(existingPages(root), [...files.keys()].sort());
    assert.deepEqual(diffWithDisk(files, root), []);
    writeFileSync(path.join(root, 'public', 'support', 'he', 'index.html'), 'old');
    writeFileSync(path.join(root, 'public', 'support', 'stray.html'), 'x');
    assert.deepEqual(diffWithDisk(files, root).sort(), ['public/support/he/index.html is out of date', 'public/support/stray.html is not produced by any source']);
    writeAll(files, root);
    assert.deepEqual(diffWithDisk(files, root), []);
    assert.ok(!existsSync(path.join(root, 'public', 'support', 'stray.html')), 'writeAll removes stray files');
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('fixture tree: a source still marked TODO-TRANSLATE is listed; a missing source is an error', () => {
  const root = fixture();
  try {
    assert.deepEqual(untranslatedSources(root), []);
    const file = sourceFile(root, PAGES[2], 'de');
    writeFileSync(file, readFileSync(file, 'utf8').replace('title: support de', `title: ${UNTRANSLATED_MARKER} support de`));
    assert.deepEqual(untranslatedSources(root), ['legal/support/support-de.md']);
    rmSync(sourceFile(root, PAGES[2], 'fr'));
    assert.throws(() => buildAll({ root, settings: FILLED, siteUrl: FIXTURE_HOST }), /missing sources: legal\/support\/support-fr\.md/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('renderPage: a support source gets the privacy footer and the same-language support address', () => {
  const source = ['---', 'title: Support - Your Personal Diary', 'description: d', 'languages: Languages', 'otherPage: Privacy policy', '---', '', '# Support - Your Personal Diary', '', 'Here: [{{SUPPORT_URL}}]({{SUPPORT_URL}})', ''].join('\n');
  const html = renderPage({ page: PAGES[2], locale: 'fr', source, settings: FILLED, siteUrl: FIXTURE_HOST });
  assert.ok(html.includes('<html lang="fr" dir="ltr">'));
  assert.ok(html.includes(`<a href="${FIXTURE_HOST}/support/fr/" dir="ltr">${FIXTURE_HOST}/support/fr/</a>`));
  assert.ok(html.includes('<footer>\n<a href="/privacy/fr/">Privacy policy</a><a href="/support/" hreflang="en" lang="en" dir="ltr">English</a>'));
});

test('real tree: the support page shows the operator and the contact e-mail before the first question, in every language', () => {
  const files = buildAll({ settings: FILLED });
  assert.equal(files.size, 4 * 21);
  for (const l of LOCALES) {
    const html = files.get(`support/${l.code}/index.html`);
    const firstQuestion = html.indexOf('<h3>');
    assert.ok(firstQuestion > 0, `support/${l.code}: has questions`);
    const head = html.slice(html.indexOf('<main>'), firstQuestion);
    assert.ok(head.includes('Example Publisher'), `support/${l.code}: operator before the questions`);
    assert.ok(head.includes('href="mailto:help@example.test"'), `support/${l.code}: contact e-mail before the questions`);
    assert.ok(html.includes(`href="${readSiteUrl()}${pagePath('privacy', l.code)}"`), `support/${l.code}: links the policy of its language`);
    assert.ok(html.includes(`href="${readSiteUrl()}${pagePath('delete-account', l.code)}"`), `support/${l.code}: links the deletion page of its language`);
  }
  const english = files.get('support/index.html');
  assert.equal((english.match(/<h3>/g) ?? []).length, 9, 'nine frequent questions');
  // The iPhone app is named like the other apps (the owner's wording of 2026-11-18): no "when it is published".
  assert.ok(!english.includes('when it is published'), 'the iPhone app is named without a qualifier');
  assert.ok(english.includes('<strong>iPhone</strong>, and on the website'), 'the iPhone app is in the list of devices');
  // Backup is a page of the menu, not a card of Settings (2026-11-19). Since 2026-11-25 (the owner's decision) the phone
  // apps have one "Menu" button at the top and no "More" tab, so the sentence names no tab.
  assert.ok(english.includes('On the <strong>Backup</strong> page in the menu you can create'), 'support: where Backup is');
  assert.ok(!english.includes('under More'), 'support: no "More" tab');
  assert.ok(!english.includes('Settings - Backup'), 'support: no Backup card in Settings');
  // "No connection": the page, the banner and the notices say Try again; Try now is only the offline status bar's.
  assert.ok(english.includes('then choose <strong>Try again</strong> or <strong>Try now</strong> in the app.'), 'support: both retry buttons');
});

// The menu names of Backup and Settings in one language, read from the app's own catalogues.
function menuLabel(code, key) {
  const text = readFileSync(path.join(ROOT, 'shared', 'i18n', 'messages', code, 'shell.ts'), 'utf8');
  const m = text.match(new RegExp(`'${key.replace(/\./g, '\\.')}':\\s*'((?:[^'\\\\]|\\\\.)*)'`));
  assert.ok(m, `${code}: ${key} in shell.ts`);
  return m[1].replace(/\\'/g, "'");
}

test('real tree: no document in any language sends the reader to a Backup card of Settings', () => {
  // Backup (with the export) is a page of the app's menu (on the phones the "Menu" button at the top) and Settings has
  // no Backup card; until 2026-11-19 the terms, the policy and the support page said "Settings - Backup".
  for (const l of LOCALES) {
    const pair = `${menuLabel(l.code, 'shell.nav.settings')} - ${menuLabel(l.code, 'shell.nav.backup')}`.toLowerCase();
    for (const page of PAGES) {
      const source = readFileSync(sourceFile(ROOT, page, l.code), 'utf8').toLowerCase();
      assert.ok(!source.includes(pair), `${page.id}/${l.code}: "${pair}"`);
    }
  }
});

test('real tree: the deletion page names the iPhone app with the others, in every language', () => {
  const files = buildAll({ settings: FILLED });
  const english = files.get('delete-account/index.html');
  assert.ok(english.includes('apps for Windows, Mac, Android and iPhone and for the website'), 'the apps the page is for');
  assert.ok(english.includes('app on Windows, Mac, Android or iPhone, or go to'), 'step 1');
  for (const l of LOCALES) {
    const html = files.get(`delete-account/${l.code}/index.html`);
    const intro = html.slice(html.indexOf('</h1>'), html.indexOf('<ol>'));
    // "iPhon": Czech and Polish inflect the name (iPhonu, iPhonie).
    assert.ok(/iPhon/.test(intro), `delete-account/${l.code}: the intro names the iPhone app`);
    const step1 = html.slice(html.indexOf('<ol>'), html.indexOf('</li>', html.indexOf('<ol>')));
    assert.ok(/iPhon/.test(step1), `delete-account/${l.code}: step 1 names the iPhone app`);
  }
});

test('real tree: the English policy names the five ways in and the four key stores', () => {
  const html = buildAll({ settings: FILLED }).get('privacy/index.html');
  for (const needle of ['Android app', 'Windows app', 'Mac app', 'iPhone app', 'Windows Data Protection', 'macOS Keychain', 'Android Keystore', 'iOS Keychain', 'Mac App Store', 'jailbroken']) {
    assert.ok(html.includes(needle), needle);
  }
  // The iPhone app is named like the other apps (the owner's wording of 2026-11-18): no "when it is published".
  assert.ok(!html.includes('when it is published'), 'no qualifier for the iPhone app');
  assert.ok(html.includes('the Mac app, the iPhone app and the website'), 'the iPhone app in the list the policy applies to');
  assert.ok(html.includes('the backup and the export on the <strong>Backup</strong> page create a copy'), 'your rights: where Backup is');
});

/**
 * THE OWNER'S DECISION OF 2026-11-23. The "Mac app" item of section 5 of the policy ended with a sentence that told
 * the reader that the Mac app is not distributed with Apple's signature yet: "Once the app is distributed with Apple's
 * signature, the item will move to the keychain that stays on this Mac only." Asked whether to replace the sentence or
 * to keep it, the owner answered: delete it. It was deleted - not reworded - in all 20 languages, and the policy got a
 * new effective date (legal/settings.json).
 *
 * The rule needs no translation: the item is found by the product names, which stay in Latin letters in every language
 * (docs/apple-tasks/LEGAL-DIFF.md, "Product names stay as they are"). Since the deletion the item names no "Apple" at
 * all, and the sentence about a Migration Assistant or Time Machine copy is its last one. (Thai writes no full stop, so
 * there only the first of the two speaks.) A text that brings the sentence back fails this test: change the text, not
 * the rule.
 */
const MAC_ITEM_NAMES = ['Migration Assistant', 'Time Machine', 'iCloud Keychain'];
const REMOVED_MAC_SENTENCE = "Once the app is distributed with Apple's signature, the item will move to the keychain that stays on this Mac only.";

/** The list items of a Markdown source, one text each (an indented line continues its item) - by this test's own walk. */
function listItems(md) {
  const items = [];
  let open = false;
  for (const raw of md.replace(/\r\n/g, '\n').split('\n')) {
    const start = /^(?:- |\d+\. )(.*)$/.exec(raw);
    const more = !start && open && /^\s+\S/.test(raw);
    if (start) items.push(start[1].trim());
    if (more) items[items.length - 1] += ` ${raw.trim()}`;
    open = Boolean(start) || more;
  }
  return items;
}

/** What is wrong with the Mac item of a policy source (empty = as the owner decided). */
function macItemProblems(source) {
  const items = listItems(source).filter((item) => item.includes(MAC_ITEM_NAMES[0]));
  if (items.length !== 1) return [`${items.length} list items name ${MAC_ITEM_NAMES[0]} - the Mac item is exactly one`];
  const [item] = items;
  const problems = MAC_ITEM_NAMES.filter((name) => !item.includes(name)).map((name) => `the Mac item no longer names ${name}`);
  if (item.includes('Apple')) problems.push("the Mac item names Apple - the sentence about Apple's signature is back");
  // From the last of the two names to the end of the item there is one sentence: no full stop with a text after it.
  const copies = item.slice(Math.max(item.lastIndexOf(MAC_ITEM_NAMES[0]), item.lastIndexOf(MAC_ITEM_NAMES[1])));
  if (/[.。।]\s*\S/.test(copies)) problems.push('a sentence follows the one about a Migration Assistant or Time Machine copy');
  return problems;
}

test("real tree: the Mac item of the policy says nothing about Apple's signature, in any language (the owner, 2026-11-23)", () => {
  const policy = PAGES.find((page) => page.id === 'privacy');
  for (const l of LOCALES) {
    assert.deepEqual(macItemProblems(readFileSync(sourceFile(ROOT, policy, l.code), 'utf8')), [], `legal/privacy/privacy-${l.code}.md`);
  }
  // The English item, word for word: it ends with the sentence about the copies.
  const english = readFileSync(sourceFile(ROOT, policy, 'en'), 'utf8');
  const [item] = listItems(english).filter((text) => text.includes(MAC_ITEM_NAMES[0]));
  assert.ok(item.startsWith('**Mac app:** '), 'the item of the Mac app');
  assert.ok(item.endsWith('A Migration Assistant or Time Machine copy of your user account carries the item, still protected by that password.'), 'the English Mac item ends with the sentence about the copies');
  // The rule is not blind: it catches the sentence that left the policy, a rewording that names no company, a lost
  // name and a lost item.
  const changed = (to) => {
    const source = english.replace(item, () => to);
    assert.notEqual(source, english, 'the item is one line of the English source');
    return source;
  };
  assert.deepEqual(macItemProblems(changed(`${item} ${REMOVED_MAC_SENTENCE}`)), ["the Mac item names Apple - the sentence about Apple's signature is back", 'a sentence follows the one about a Migration Assistant or Time Machine copy']);
  assert.deepEqual(macItemProblems(changed(`${item} Once the app is signed, the item will move to another keychain.`)), ['a sentence follows the one about a Migration Assistant or Time Machine copy']);
  assert.deepEqual(macItemProblems(changed(item.replace('Time Machine', 'backup'))), ['the Mac item no longer names Time Machine']);
  assert.deepEqual(macItemProblems(changed('**Mac app:** these copies are kept on your Mac.')), ['0 list items name Migration Assistant - the Mac item is exactly one']);
  // The pages that are published say the same: the item of every built page.
  const files = buildAll({ settings: FILLED });
  for (const l of LOCALES) {
    const built = [...files.get(`privacy/${l.code}/index.html`).matchAll(/<li>(.*?)<\/li>/g)].map((m) => m[1]).filter((text) => text.includes(MAC_ITEM_NAMES[0]));
    assert.equal(built.length, 1, `privacy/${l.code}: one item of the page names ${MAC_ITEM_NAMES[0]}`);
    assert.ok(!built[0].includes('Apple'), `privacy/${l.code}: the Mac item of the page names no Apple`);
    for (const name of MAC_ITEM_NAMES) assert.ok(built[0].includes(name), `privacy/${l.code}: the Mac item of the page names ${name}`);
  }
});

/**
 * THE OWNER'S DECISION OF 2026-12-09. The last item of "What is kept, and for how long" on the account-deletion page
 * began with "Nothing else is kept." - which says too much: the section "What is deleted" just before it names copies
 * that stay on the person's OTHER devices (the offline copies until sign-out there, reminders already planned on other
 * phones). Proposed on 2026-12-04 ("שום דבר אחר לא נשמר." -> "שום דבר אחר לא נשמר בשרת."), the owner answered "כן
 * לשנות" (yes, change). In all 20 languages only the words for "on the server" were added to that sentence; its second
 * sentence ("Uninstalling the app alone does not delete your account.") is unchanged.
 *
 * The rule needs no table of translations: every file already names the server in the lead-in of the first item of
 * "What is deleted" ("Immediately from the server") and in the first item of "What is kept" ("... of the server's
 * storage"). The longest word the two share is that file's own word for the server; the first sentence of the last item
 * must contain it, give or take one letter at either end (a case ending - Polish "serwera"/"serwerze", Russian
 * "сервера"/"сервере" - or a Hebrew prefix letter - "מהשרת"/"בשרת"). The old sentence fails this in every language.
 */
/** The longest text that a and b share (by this test's own walk). */
function sharedText(a, b) {
  let best = '';
  for (let i = 0; i < a.length; i++) {
    for (let j = i + best.length + 1; j <= a.length && b.includes(a.slice(i, j)); j++) best = a.slice(i, j);
  }
  return best;
}

/** The file's word for the server and the first sentence of the last "What is kept" item of a deletion-page source. */
function keptOnServer(source) {
  // By position, so a section added after them changes nothing: 1 delete it yourself, 2 if you cannot sign in,
  // 3 what is deleted, 4 what is kept.
  const sections = source.replace(/\r\n/g, '\n').split(/^## /m).slice(1);
  const [deleted, kept] = sections.slice(2, 4).map(listItems);
  const lead = deleted[0].split(/[:：]/)[0];
  const server = sharedText(lead, kept[0]).split(/\s+/).reduce((longest, word) => (word.length > longest.length ? word : longest), '');
  const last = kept[kept.length - 1];
  // Thai writes no full stop: there the first sentence ends at the first space.
  const first = (/^.*?[.。।]/.exec(last) ?? /^\S+/.exec(last))[0];
  return { server, first, last };
}

/** What is wrong with the sentence of a deletion-page source (empty = as the owner decided). */
function keptOnServerProblems(source) {
  const { server, first } = keptOnServer(source);
  // A short common word ("the") is not the server: if an edit takes the server out of the first kept item, say so
  // instead of passing. Every file's word has at least 4 letters; Chinese has 3 characters (服务器).
  const letters = [...server];
  if (letters.length < (/\p{Script=Han}/u.test(server) ? 3 : 4)) return [`no word for the server shared by "What is deleted" and "What is kept" (found "${server}")`];
  // One letter off at either end only for words of 4 letters or more: 服务 (service) is not 服务器 (server).
  const named = letters.length < 4 ? first.includes(server) : first.includes(letters.slice(0, -1).join('')) || first.includes(letters.slice(1).join(''));
  return named ? [] : [`the first sentence of the last kept item does not name the server ("${server}"): ${first}`];
}

test('real tree: the account-deletion page says "Nothing else is kept on the server." in every language (the owner, 2026-12-09)', () => {
  const deletion = PAGES.find((page) => page.id === 'delete-account');
  const sources = Object.fromEntries(LOCALES.map((l) => [l.code, readFileSync(sourceFile(ROOT, deletion, l.code), 'utf8')]));
  for (const l of LOCALES) assert.deepEqual(keptOnServerProblems(sources[l.code]), [], `legal/delete-account/delete-account-${l.code}.md`);
  // English and the owner's own Hebrew, word for word, with the item's second sentence.
  assert.equal(keptOnServer(sources.en).last, 'Nothing else is kept on the server. Uninstalling the app alone does **not** delete your account.');
  assert.equal(keptOnServer(sources.he).last, 'שום דבר אחר לא נשמר בשרת. הסרת האפליקציה לבדה **לא** מוחקת את החשבון.');
  assert.equal(keptOnServer(sources.en).server, 'server');
  assert.equal(keptOnServer(sources.he).server, 'השרת');
  // The rule is not blind: the old sentence of 2026-12-03, in English and in Hebrew, fails it.
  const back = (code, from, to) => {
    const source = sources[code].replace(from, to);
    assert.notEqual(source, sources[code], `${code}: the sentence is in the source`);
    return keptOnServerProblems(source);
  };
  assert.equal(back('en', 'Nothing else is kept on the server.', 'Nothing else is kept.').length, 1);
  assert.equal(back('he', 'שום דבר אחר לא נשמר בשרת.', 'שום דבר אחר לא נשמר.').length, 1);
  // Nor 服务 (service) for 服务器 (server).
  assert.equal(back('zh', '服务器上不会保留', '服务上不会保留').length, 1);
  // It does not go blind when the first kept item stops naming the server: it says so.
  const blind = sources.en.replace("daily snapshots of the server's storage", "hosting provider's daily snapshots").replace('Nothing else is kept on the server.', 'Nothing else is kept.');
  assert.notEqual(blind, sources.en);
  assert.match(keptOnServerProblems(blind).join(''), /no word for the server/);
  // A section added after "What is kept" changes nothing.
  assert.deepEqual(keptOnServerProblems(`${sources.en}\n## Questions\n\n- Write to us.\n`), []);
  // The published pages say the same.
  const files = buildAll({ settings: FILLED });
  assert.equal(files.get('delete-account/index.html'), files.get('delete-account/en/index.html'));
  assert.ok(files.get('delete-account/index.html').includes('<li>Nothing else is kept on the server. Uninstalling the app alone does <strong>not</strong> delete your account.</li>'));
  assert.ok(files.get('delete-account/he/index.html').includes('<li>שום דבר אחר לא נשמר בשרת. הסרת האפליקציה לבדה <strong>לא</strong> מוחקת את החשבון.</li>'));
  for (const l of LOCALES) {
    const { first } = keptOnServer(sources[l.code]);
    assert.ok(files.get(`delete-account/${l.code}/index.html`).includes(`<li>${first}`), `delete-account/${l.code}: the page carries the sentence`);
  }
});

/**
 * THE OWNER'S DECISION OF 2026-12-12 ("להוסיף משפטים במדיניות" - add sentences in the policy). Since db9b756 the
 * computer apps, the website and a phone whose notifications are off keep the list of habit reminders already shown
 * (`mpd.habitReminders.<userId>`: `<habit id>:<date>`, never a name; removed at sign-out - src/hooks/habit-reminders.ts).
 * The device bullet of the policy (section 5, its first list item) names it after the list of event reminders, in all
 * 20 languages, and its "both removed when you sign out" became "all three".
 *
 * The rule needs no table of translations: the bullet holds exactly three bracketed groups ("so you stay signed in",
 * the event list's, the habit list's), and the closing words of the last two - the text after the last separator
 * inside the brackets, "never its name" in that language - are the same words, give or take the noun or its gender
 * (Arabic اسمه/اسمها, German "sein"/"ihr", Russian "события"/"привычки", Chinese 日程/习惯): once their common beginning
 * and end are taken away, what is left on each side lies inside one word (no space) and is shorter than half of its
 * closing words. A dropped word ("nie", "jamais", 決して) leaves a space or a long piece and fails. Every old line (two
 * groups) fails it.
 *
 * "All three": the old "both" word of each language (a list of the 20 OLD words, not of translations) must no longer
 * follow the bullet's last bracket.
 */
const OLD_BOTH = { en: 'both', he: 'שתיהן', ar: 'كلتاهما', bg: 'и двете', cs: 'obojí', de: 'beides', el: 'και τα δύο', es: 'ambas', fr: 'toutes deux', hi: 'दोनों', hu: 'mindkettő', it: 'entrambi', ja: 'どちらも', pl: 'jak i lista', pt: 'ambas', ro: 'ambele', ru: 'и то и другое', th: 'ทั้งสองอย่าง', tr: 'ikisi de', zh: '两者' };
const GROUP = /[(（][^()（）]*[)）]/g;

/** The device bullet (section 5, first list item - by position) of a policy source. */
function deviceBullet(source) {
  const section = source.replace(/\r\n/g, '\n').split(/^## /m).slice(1)[5];
  // Without its heading line: "5. What is stored ..." would read as a numbered item.
  return listItems(section.slice(section.indexOf('\n')))[0];
}

/** The closing words of a bracketed group: after the last separator inside it (Thai: after the last space). */
function closingWords(group) {
  const inner = group.slice(1, -1).trim();
  const cut = Math.max(...[',', '،', '、', '。', ';', '，'].map((s) => inner.lastIndexOf(s)));
  return (cut >= 0 ? inner.slice(cut + 1) : inner.slice(inner.lastIndexOf(' ') + 1)).trim();
}

/** What is wrong with the device bullet of a policy source (empty = as the owner decided). */
function habitListProblems(source, code) {
  const bullet = deviceBullet(source);
  const groups = bullet.match(GROUP) ?? [];
  if (groups.length !== 3) return [`the device bullet holds ${groups.length} bracketed groups - three: sign-in, the event list, the habit list`];
  const problems = [];
  const [a, b] = groups.slice(1).map(closingWords);
  const [x, y] = [[...a], [...b]];
  const shorter = Math.min(x.length, y.length);
  let start = 0;
  while (start < shorter && x[start] === y[start]) start++;
  let end = 0;
  while (end < shorter - start && x[x.length - 1 - end] === y[y.length - 1 - end]) end++;
  const rest = [x.slice(start, x.length - end), y.slice(start, y.length - end)];
  const lengths = [x.length, y.length];
  if (rest.some((r, i) => r.some((c) => /\s/.test(c)) || r.length * 2 >= lengths[i])) {
    problems.push(`the habit list does not end like the event list ("${a}" / "${b}")`);
  }
  const tail = bullet.slice(Math.max(bullet.lastIndexOf(')'), bullet.lastIndexOf('）')) + 1);
  if (tail.includes(OLD_BOTH[code])) problems.push(`the bullet still says "${OLD_BOTH[code]}" after its last bracket - all three are removed`);
  return problems;
}

test('real tree: the policy names the list of habit reminders a device keeps, in every language (the owner, 2026-12-12)', () => {
  const policy = PAGES.find((page) => page.id === 'privacy');
  const sources = Object.fromEntries(LOCALES.map((l) => [l.code, readFileSync(sourceFile(ROOT, policy, l.code), 'utf8')]));
  for (const l of LOCALES) assert.deepEqual(habitListProblems(sources[l.code], l.code), [],`legal/privacy/privacy-${l.code}.md`);
  // English and the owner's own Hebrew, word for word.
  const en = "your sign-in token (so you stay signed in), the last user name, your language and display preferences, your recent search questions and, in the Windows and Mac apps, on the website and on a phone whose notifications for the app are off, the list of calendar-event reminders already shown (the event's internal numbers, date, start time and reminder choice, never its name) and the list of habit reminders already shown (the habit's internal number and the date, never its name) - all three removed when you sign out.";
  const he = 'אסימון הכניסה שלכם (כדי שתישארו מחוברים), שם המשתמש האחרון, העדפות השפה והתצוגה, השאלות האחרונות ששאלתם בחיפוש, ובאפליקציות Windows ו-Mac, באתר ובטלפון שההתראות של האפליקציה כבויות בו - רשימת התזכורות של אירועים בלוח השנה שכבר הוצגו (המספרים הפנימיים של האירוע, התאריך, שעת ההתחלה ובחירת התזכורת, אף פעם לא השם) ורשימת התזכורות של הרגלים שכבר הוצגו (המספר הפנימי של ההרגל והתאריך, אף פעם לא השם) - שלושתן נמחקות כשאתם מתנתקים.';
  assert.equal(deviceBullet(sources.en), en);
  assert.equal(deviceBullet(sources.he), he);
  // The rule is not blind: the old bullets (without the habit list), a bullet whose habit group was moved out of it,
  // and a third group that does not end like the event's fail it.
  const changed = (code, from, to) => {
    const source = sources[code].replace(from, () => to);
    assert.notEqual(source, sources[code], `${code}: the text is in the source`);
    return habitListProblems(source, code);
  };
  const habitEn = " and the list of habit reminders already shown (the habit's internal number and the date, never its name)";
  assert.equal(changed('en', habitEn, '').length, 1);
  assert.equal(changed('en', en, en.replace(habitEn, '')).length, 1);
  assert.equal(changed('en', `${en}\n`, `${en.replace(habitEn, '')}\n\nThe list of habit reminders already shown (the habit's internal number and the date, never its name).\n`).length, 1);
  assert.equal(changed('he', ' ורשימת התזכורות של הרגלים שכבר הוצגו (המספר הפנימי של ההרגל והתאריך, אף פעם לא השם)', '').length, 1);
  assert.equal(changed('en', '(the habit\'s internal number and the date, never its name)', '(the habit\'s internal number and the date)').length, 1);
  // Only the negation dropped, so that the policy would say the name IS kept (the reviewers' cases), and an old
  // "both" back in place of "all three".
  assert.equal(changed('de', 'das Datum, nie ihr Name)', 'das Datum, ihr Name)').length, 1);
  assert.equal(changed('fr', 'la date, jamais son nom)', 'la date, son nom)').length, 1);
  assert.equal(changed('ja', '習慣の名前は決して含みません）', '習慣の名前は含みません）').length, 1);
  assert.equal(changed('zh', '从不包含习惯名称）', '包含习惯名称）').length, 1);
  assert.equal(changed('de', 'alle drei werden beim Abmelden', 'beides wird beim Abmelden').length, 1);
  assert.equal(changed('zh', '三者', '两者').length, 1);
  assert.equal(changed('en', 'all three removed', 'both removed').length, 1);
  // The published pages say the same.
  const files = buildAll({ settings: FILLED });
  assert.equal(files.get('privacy/index.html'), files.get('privacy/en/index.html'));
  assert.ok(files.get('privacy/en/index.html').includes(`<li>${en}</li>`), 'privacy/en: the bullet word for word');
  assert.ok(files.get('privacy/he/index.html').includes(`<li>${he}</li>`), 'privacy/he: the bullet word for word');
  for (const l of LOCALES) {
    const [group] = deviceBullet(sources[l.code]).match(GROUP).slice(2);
    assert.ok(files.get(`privacy/${l.code}/index.html`).includes(group), `privacy/${l.code}: the page carries the habit list`);
  }
});

test('settings: termsEffectiveDate is required and must be a date', () => {
  assert.deepEqual(settingsProblems(FILLED), []);
  const { termsEffectiveDate: _omit, ...without } = FILLED;
  assert.deepEqual(settingsProblems(without), ['"termsEffectiveDate" is missing']);
  assert.deepEqual(settingsProblems({ ...FILLED, termsEffectiveDate: '12.11.2026' }), ['"termsEffectiveDate" must look like 2026-10-26']);
});

test('fixture tree: the terms date and the policy date are printed separately', () => {
  const source = ['---', 'title: Terms - Your Personal Diary', 'description: d', 'languages: Languages', 'otherPage: Privacy Policy', '---', '', '# Terms', '', 'Terms: {{TERMS_EFFECTIVE_DATE}}. Policy: {{EFFECTIVE_DATE}}.', ''].join('\n');
  const html = renderPage({ page: PAGES[3], locale: 'en', source, settings: FILLED, siteUrl: FIXTURE_HOST });
  assert.ok(html.includes('Terms: 12 November 2026. Policy: 8 November 2026.'));
  assert.ok(html.includes('<footer>\n<a href="/privacy/">Privacy Policy</a>\n</footer>'));
});

test('real tree: the Terms of Use - fifteen numbered sections, the one-account rule, the 30-day notice, in every language', () => {
  const files = buildAll({ settings: FILLED });
  const english = files.get('terms/index.html');
  assert.equal(english, files.get('terms/en/index.html'));
  for (const needle of ['You may open and keep only one account.', 'prior written approval', 'at least 30 days', 'We never ask for your password', 'please write to us first', 'free of charge', '12 November 2026']) {
    assert.ok(english.includes(needle), needle);
  }
  // The iPhone app is named like the other apps (the owner's wording of 2026-11-18): no "when it is published".
  assert.ok(!english.includes('when it is published'), 'no qualifier for the iPhone app');
  assert.ok(english.includes('the Android app, the iPhone app and the website'), 'the iPhone app in the list the terms apply to');
  assert.ok(english.includes('the <strong>Backup</strong> page in the menu creates an encrypted backup'), 'your content: where Backup is');
  assert.ok(english.includes('(the Backup page in the menu)'), 'keep a backup: where Backup is');
  // The user name can never be changed; the name and the e-mail address can (Settings - Account - Edit details).
  assert.ok(english.includes('You can change your name and e-mail address later in Settings.'), 'registration details: what can change');
  assert.ok(!english.includes('You can change them later in Settings'), 'registration details: not the user name');
  for (const l of LOCALES) {
    const html = files.get(`terms/${l.code}/index.html`);
    const sections = (html.match(/<h2>\d+\. /g) ?? []).length;
    assert.equal(sections, 15, `terms/${l.code}: fifteen numbered sections`);
    assert.ok(html.includes('href="mailto:help@example.test"'), `terms/${l.code}: the contact e-mail (one-account approval)`);
    assert.ok(html.includes(`href="${readSiteUrl()}${pagePath('privacy', l.code)}"`), `terms/${l.code}: links the policy of its language`);
    assert.ok(html.includes(`href="${readSiteUrl()}${pagePath('delete-account', l.code)}"`), `terms/${l.code}: links the deletion page of its language`);
    assert.ok(html.includes(`<a href="${pagePath('privacy', l.code)}">`), `terms/${l.code}: footer leads to the policy`);
  }
});
