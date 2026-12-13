/**
 * The Website card's "Contact us" address without a server (docs/server-tasks/SITE-CARD.md):
 *   - the shared address check (shared/contact-address.ts) is never looser than the mailer's own `isMailAddress`;
 *   - the keys of hosted/site-errors.ts and of the two e-mails exist in the English and the Hebrew catalogue;
 *   - the store (server/src/hosted/site-contact.ts): every case of reading <dataDir>/site/contact.json at start, the
 *     atomic write (the shape, mode 0600, no temporary file left), a write or a removal that fails (nothing changes, a
 *     waiting change stays), the release after an account deletion, the owner checked again at the commit;
 *   - the two e-mails (server/src/mail/templates.ts): what the code e-mail holds and leaves out, the notice's address
 *     on a left-to-right line of its own;
 *   - the log: every path writes one of the fixed lines, and no line holds an address, a code or an account id;
 *   - a server archive keeps contact.json and leaves its temporary file out;
 *   - the address WRITTEN on the website (docs/server-tasks/OWNER-PAGE.md part B: <dataDir>/site/shown-contact.json in
 *     the same store): the rules of the file at start, the steps and their order (B.5), the one waiting change, the one
 *     count of code e-mails and the one busy flag of both kinds, either "back" ending a waiting change of either kind,
 *     how the two addresses work together (B.6), the e-mails with their copy to the ORIGINAL address (B.9), the log
 *     lines of the website (B.10), the release of both files.
 * The routes, the code rules, the races, the contact form and the notices through a real hosted server:
 * hosted-site-routes.test.ts; the page filter and the routes of the address written on the website:
 * hosted-site-shown.test.ts. Every address here is fictional.
 */
import fs from 'node:fs';
import path from 'node:path';
import { afterAll, afterEach, describe, expect, it, vi } from 'vitest';
import { checkContactAddress, CONTACT_ADDRESS_DOMAINS } from '@shared/contact-address';
import { formatTimestamp, hasMessage, lookup, t } from '@shared/i18n';
import { isArchivedPath } from '../src/hosted/archive';
import { OWNER_UNSET_KEY } from '../src/hosted/owner';
import {
  CONTACT_ADDRESS_FILE,
  createSiteContactController,
  MAX_CONTACT_FILE_BYTES,
  SHOWN_ADDRESS_FILE,
  storedContactOf,
  storedShownOf,
  type SiteContactOptions,
} from '../src/hosted/site-contact';
import * as siteErrors from '../src/hosted/site-errors';
import {
  SITE_ALREADY_ORIGINAL_KEY,
  SITE_ALREADY_PUBLISHED_KEY,
  SITE_BUSY_KEY,
  SITE_CODE_WRONG_KEY,
  SITE_CODE_WRONG_LAST_KEY,
  SITE_EXPIRED_KEY,
  SITE_FAILED_KEY,
  SITE_NO_PENDING_KEY,
  SITE_SAME_AS_NOW_KEY,
  SITE_SENDING_OFF_KEY,
  SITE_SHOWN_SAME_AS_NOW_KEY,
  SITE_SHOWN_UNAVAILABLE_KEY,
  SITE_TOO_MANY_CODES_KEY,
} from '../src/hosted/site-errors';
import type { DownloadNotice } from '../src/hosted/types';
import { SmtpError } from '../src/mail/errors';
import { isMailAddress, type MailContent } from '../src/mail/mime';
import { siteContactChangedEmail, siteContactCodeEmail } from '../src/mail/templates';
import { cleanupTempDirs, tempDataDir } from './helpers';

afterEach(() => {
  vi.restoreAllMocks();
});
afterAll(cleanupTempDirs);

const OWNER_ID = 'u_siteowner01';
const OTHER_ID = 'u_stranger002';
const PUBLIC_URL = 'https://diary.example';
/** Fictional Gmail addresses: the published one (a release's legal/settings.json) and two the owner chooses. */
const PUBLISHED = 'diary.help.example@gmail.com';
const NEW = 'site.owner.new@gmail.com';
const NEW2 = 'Second.Box+form@googlemail.com';
const OWNER_EMAIL = 'zebulon.owner@example.test';
const NOTICE: DownloadNotice = { to: OWNER_EMAIL, firstName: 'Zebulon', locale: 'en' };
const CODE = '370914';
const CODE2 = '582063';
const START = Date.parse('2026-12-11T09:00:00.000Z');
const MINUTE = 60_000;

/** A character given by its number, so that no invisible character stands in this file. */
const ch = (code: number): string => String.fromCharCode(code);

interface FakeMail {
  ready: boolean;
  sent: MailContent[];
  /** Every message handed over (also those that failed or still wait). */
  calls: number;
  /** While set, every send waits for it (a slow mail server). */
  gate: Promise<void> | null;
  /** Decides per message whether it fails (an error to throw) or is delivered (undefined). */
  fail: ((content: MailContent) => unknown) | null;
}

/** A store over a fresh data folder, with a fake mailer, a clock, a log and a code generator. */
function makeStore(o: { dataDir?: string; owner?: string; accounts?: string[]; original?: string | null; codes?: string[]; options?: Partial<SiteContactOptions> } = {}) {
  const dataDir = o.dataDir ?? tempDataDir();
  const state = { owner: o.owner ?? OWNER_ID, accounts: new Set(o.accounts ?? [OWNER_ID, OTHER_ID]), clock: START };
  const logs: string[] = [];
  const mail: FakeMail = { ready: true, sent: [], calls: 0, gate: null, fail: null };
  const codes = [...(o.codes ?? [CODE])];
  const store = createSiteContactController({
    dataDir,
    // The release's original address (legal/settings.json): written on the website while the owner shows none of his own.
    original: o.original === undefined ? PUBLISHED : o.original,
    publicUrl: PUBLIC_URL,
    ownerId: () => state.owner,
    accountExists: (id) => state.accounts.has(id),
    mail: {
      ready: () => mail.ready,
      send: async (content: MailContent) => {
        mail.calls += 1;
        if (mail.gate) await mail.gate;
        const error = mail.fail?.(content);
        if (error) throw error;
        mail.sent.push(content);
      },
    },
    now: () => state.clock,
    log: (line) => logs.push(line),
    newCode: () => (codes.length > 1 ? (codes.shift() as string) : codes[0]),
    ...o.options,
  });
  return { store, dataDir, state, logs, mail, file: path.join(dataDir, 'site', CONTACT_ADDRESS_FILE) };
}

type Store = ReturnType<typeof makeStore>;

/** "Change" as the route calls it: the cheap checks, then (the password,) then the work. */
const startChange = (s: Store, address: string, actor = OWNER_ID) => s.store.change(s.store.checkChange(address), actor, NOTICE);

/** A change that took effect: the code sent and confirmed. */
async function ownAddress(s: Store, address = NEW, code = CODE): Promise<void> {
  await startChange(s, address);
  await s.store.confirm(code, OWNER_ID, NOTICE);
}

function writeContactFile(dataDir: string, content: unknown): string {
  const file = path.join(dataDir, 'site', CONTACT_ADDRESS_FILE);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, typeof content === 'string' ? content : JSON.stringify(content));
  return file;
}

/** What a refusal looks like to a test: status, key, field, parameters. */
async function refusal(promise: Promise<unknown> | (() => unknown)): Promise<{ status: number; key?: string; field?: string; params?: unknown }> {
  try {
    if (typeof promise === 'function') promise();
    else await promise;
  } catch (e) {
    const err = e as { status: number; key?: string; field?: string; params?: unknown };
    return { status: err.status, key: err.key, field: err.field, params: err.params };
  }
  throw new Error('not refused');
}

const filesIn = (dir: string): string[] => (fs.existsSync(dir) ? fs.readdirSync(dir).sort() : []);

// The shared check and the mailer --------------------------------------------------------------------

describe('the shared address check (shared/contact-address.ts) and the mailer (isMailAddress)', () => {
  /** The table of the gaps check, the Gmail samples of the design, and the shapes isMailAddress refuses. */
  const SAMPLES = [
    'owner@gmail.com',
    'Owner.Name@GMAIL.COM',
    'owner@googlemail.com',
    'owner+site@gmail.com',
    'owner.name+contact-form_1@gmail.com',
    '  owner@gmail.com  ',
    `own${ch(1)}er@gmail.com`,
    `own${ch(0x7f)}er@gmail.com`,
    `own${ch(0x85)}er@gmail.com`,
    `dan${ch(0xe9)}@gmail.com`,
    `${ch(0x5d3)}${ch(0x5e0)}@gmail.com`,
    'owner@gmail.com.',
    'own<er@gmail.com',
    'own,er@gmail.com',
    'owner name@gmail.com',
    'owner@gmail',
    'owner@@gmail.com',
    'owner@-gmail.com',
    'owner@gmail..com',
    '"owner"@gmail.com',
    'owner@[127.0.0.1]',
    `owner@gmail.com${ch(13)}${ch(10)}Bcc: x@gmail.com`,
    `owner${ch(0x2028)}@gmail.com`,
    'owner@outlook.com',
    'owner@example.org',
    `${'a'.repeat(244)}@gmail.com`,
    `${'a'.repeat(245)}@gmail.com`,
  ];

  /** Every domain list a check could be given: the default, and the sample's own domain (so that only the shape decides). */
  const domainLists = (value: string): Array<readonly string[]> => {
    const domain = value.slice(value.lastIndexOf('@') + 1).trim();
    return [CONTACT_ADDRESS_DOMAINS, [domain], [domain.toUpperCase()]];
  };

  it('every address the check accepts also passes isMailAddress - the samples of the design and a generated set', () => {
    let accepted = 0;
    const check = (value: string): void => {
      for (const domains of domainLists(value)) {
        const result = checkContactAddress(value, domains);
        if (!result.ok) continue;
        accepted += 1;
        expect({ value, mailer: isMailAddress(result.address) }).toEqual({ value, mailer: true });
      }
    };
    for (const value of SAMPLES) check(value);
    expect(accepted).toBeGreaterThanOrEqual(15);

    // A generated set: local parts and domains built from the characters that make addresses go wrong.
    const LOCAL = ['a', 'Z', '0', '9', '.', '-', '_', '+', '!', '#', '$', '%', '&', "'", '*', '/', '=', '?', '^', '`', '{', '|', '}', '~', '<', '>', '(', ')', '[', ']', '\\', ',', ';', ':', '"', ' ', '@', ch(0), ch(9), ch(0x7f), ch(0xe9)];
    const DOMAINS = ['gmail.com', 'GMAIL.com', 'googlemail.com', 'gmail..com', '-gmail.com', 'gmail-.com', 'gmail', 'gmail.com.', 'g_mail.com', 'x.gmail.com', '[1.2.3.4]', 'gmail.c', ''];
    let seed = 20261211;
    const next = (n: number): number => {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      return seed % n;
    };
    const before = accepted;
    for (let i = 0; i < 6000; i++) {
      let local = '';
      const length = 1 + next(12);
      for (let j = 0; j < length; j++) local += next(3) === 0 ? LOCAL[next(LOCAL.length)] : 'abcdefgh'[next(8)];
      check(`${local}@${DOMAINS[next(DOMAINS.length)]}`);
    }
    // The generated set reached the accepting side often enough to mean something.
    expect(accepted - before).toBeGreaterThan(500);
  });

  it('the check is stricter than isMailAddress exactly where the gaps check found the mailer too loose', () => {
    for (const value of [`own${ch(1)}er@gmail.com`, `own${ch(0x7f)}er@gmail.com`, `own${ch(0x85)}er@gmail.com`, `dan${ch(0xe9)}@gmail.com`]) {
      expect({ value: JSON.stringify(value), mailer: isMailAddress(value), check: checkContactAddress(value).ok }).toEqual({ value: JSON.stringify(value), mailer: true, check: false });
    }
  });
});

// The texts ------------------------------------------------------------------------------------------

describe('the texts', () => {
  const EMAIL_KEYS = [
    'server.email.siteContact.code.subject',
    'server.email.siteContact.code.intro',
    'server.email.siteContact.code.codeIntro',
    'server.email.siteContact.code.expiry',
    'server.email.siteContact.code.ignore',
    'server.email.siteContact.changed.subject',
    'server.email.siteContact.changed.ownBody',
    'server.email.siteContact.changed.publishedBody',
    'server.email.siteContact.changed.notYou',
    'server.email.greeting',
    'server.email.footer',
  ];

  it('the 24 keys of hosted/site-errors.ts and the keys of the two e-mails are in English and in Hebrew (the other 18 languages: the parity test)', () => {
    const keys = Object.entries(siteErrors)
      .filter(([name, value]) => name.endsWith('_KEY') && typeof value === 'string')
      .map(([, value]) => value as string);
    // 20 of the arrival part, and 4 of the address written on the website (owner page, design B.5).
    expect(keys).toHaveLength(24);
    expect(new Set(keys).size).toBe(24);
    for (const key of keys) expect(key.startsWith('server.site.')).toBe(true);
    expect(Object.values(siteErrors.SITE_ADDRESS_KEYS).every((key) => keys.includes(key))).toBe(true);
    expect(Object.values(siteErrors.SITE_SHOWN_ADDRESS_KEYS).every((key) => keys.includes(key))).toBe(true);
    for (const key of [...keys, ...EMAIL_KEYS]) {
      expect({ key, en: hasMessage('en', key), he: hasMessage('he', key) }).toEqual({ key, en: true, he: true });
      expect({ key, translated: lookup('he', key) !== lookup('en', key) }).toEqual({ key, translated: true });
    }
  });
});

// Reading contact.json at start ----------------------------------------------------------------------

describe('contact.json at start', () => {
  it('missing: the published address is used; no log line, and no folder is made', () => {
    const s = makeStore();
    expect(s.store.view(OWNER_EMAIL)).toEqual({
      inUse: PUBLISHED,
      source: 'published',
      published: PUBLISHED,
      original: PUBLISHED,
      shownSource: 'original',
      shownChangedAt: null,
      shownUnreadable: false,
      shownAvailable: false,
      changedAt: null,
      savedUnreadable: false,
      pending: null,
      email: 'ready',
      formEnabled: true,
      domains: ['gmail.com', 'googlemail.com'],
    });
    expect(s.store.recipient()).toBe(PUBLISHED);
    expect(s.logs).toEqual([]);
    expect(fs.existsSync(path.join(s.dataDir, 'site'))).toBe(false);
    // No published address at all: no address, the form answers "error".
    const none = makeStore({ original: null });
    expect(none.store.view('')).toMatchObject({ inUse: null, source: 'none', published: null, email: 'noAddress' });
    expect(none.store.recipient()).toBeNull();
  });

  it('damaged - not JSON, a wrong shape or type, an address that fails the check, too big: kept, not used, shown, one line without values', () => {
    const good = { address: NEW, ownerUserId: OWNER_ID, changedAt: '2026-12-01T10:00:00.000Z' };
    const damaged: unknown[] = [
      '{ not json',
      '',
      '[]',
      'null',
      '"site.owner.new@gmail.com"',
      { ...good, address: undefined },
      { ...good, address: 42 },
      { ...good, address: 'owner@example.org' },
      { ...good, address: `own${ch(1)}er@gmail.com` },
      { ...good, address: 'not an address' },
      { ...good, ownerUserId: '' },
      { ...good, ownerUserId: 7 },
      { ...good, ownerUserId: undefined },
      { ...good, changedAt: 'yesterday' },
      { ...good, changedAt: undefined },
      JSON.stringify({ ...good, padding: 'x'.repeat(MAX_CONTACT_FILE_BYTES) }),
    ];
    for (const content of damaged) {
      const dataDir = tempDataDir();
      const file = writeContactFile(dataDir, content);
      const before = fs.readFileSync(file, 'utf8');
      const s = makeStore({ dataDir });
      const label = JSON.stringify(content).slice(0, 80);
      expect({ label, view: s.store.view(OWNER_EMAIL) }).toMatchObject({ label, view: { inUse: PUBLISHED, source: 'published', changedAt: null, savedUnreadable: true } });
      expect(s.store.recipient()).toBe(PUBLISHED);
      expect({ label, kept: fs.readFileSync(file, 'utf8') === before }).toEqual({ label, kept: true });
      expect({ label, logs: s.logs }).toEqual({ label, logs: ['contact address: file ignored (damaged)'] });
    }
    // The reader of the store: the same rules.
    expect(storedContactOf(good)).toEqual(good);
    expect(storedContactOf({ ...good, changedAt: '2026-12-01' })).toEqual({ ...good, changedAt: '2026-12-01T00:00:00.000Z' });
    expect(storedContactOf({ ...good, address: `  ${NEW}  ` })).toEqual(good);
  });

  it('written for another owner: removed, one line', () => {
    const dataDir = tempDataDir();
    const file = writeContactFile(dataDir, { address: NEW, ownerUserId: OTHER_ID, changedAt: '2026-12-01T10:00:00.000Z' });
    const s = makeStore({ dataDir });
    expect(fs.existsSync(file)).toBe(false);
    expect(s.store.view('')).toMatchObject({ inUse: PUBLISHED, source: 'published', savedUnreadable: false });
    expect(s.logs).toEqual(['contact address: file removed (other owner)']);
  });

  it('written for an account that no longer exists: removed, also while DIARY_OWNER_ID is not set', () => {
    for (const owner of [OWNER_ID, '']) {
      const dataDir = tempDataDir();
      const file = writeContactFile(dataDir, { address: NEW, ownerUserId: OWNER_ID, changedAt: '2026-12-01T10:00:00.000Z' });
      const s = makeStore({ dataDir, owner, accounts: [OTHER_ID] });
      expect(fs.existsSync(file)).toBe(false);
      expect(s.store.recipient()).toBe(PUBLISHED);
      expect(s.logs).toEqual(['contact address: file removed (the owner account no longer exists)']);
    }
  });

  it('DIARY_OWNER_ID not set: kept and not used; used once the variable names its owner', () => {
    const dataDir = tempDataDir();
    const file = writeContactFile(dataDir, { address: NEW, ownerUserId: OWNER_ID, changedAt: '2026-12-01T10:00:00.000Z' });
    const s = makeStore({ dataDir, owner: '' });
    expect(fs.existsSync(file)).toBe(true);
    expect(s.store.recipient()).toBe(PUBLISHED);
    expect(s.store.view('')).toMatchObject({ inUse: PUBLISHED, source: 'published', changedAt: null });
    expect(s.logs).toEqual(['contact address: file kept (no owner configured)']);
    // The owner configured (a restart in production; the clock of the rule is the same).
    s.state.owner = OWNER_ID;
    expect(s.store.recipient()).toBe(NEW);
    expect(s.store.view('')).toMatchObject({ inUse: NEW, source: 'owner', changedAt: '2026-12-01T10:00:00.000Z' });
  });

  it("the owner's: used, and one line says so - a restored snapshot never brings an old address back without a trace", () => {
    const dataDir = tempDataDir();
    writeContactFile(dataDir, { address: NEW2, ownerUserId: OWNER_ID, changedAt: '2026-12-01T10:00:00.000Z' });
    const s = makeStore({ dataDir });
    expect(s.store.recipient()).toBe(NEW2);
    expect(s.store.view(OWNER_EMAIL)).toMatchObject({ inUse: NEW2, source: 'owner', published: PUBLISHED, changedAt: '2026-12-01T10:00:00.000Z', savedUnreadable: false });
    expect(s.logs).toEqual(['contact address: an address chosen by the owner is in use']);
    // While the configured owner is another account, its address is not used (one comparison per message).
    s.state.owner = OTHER_ID;
    expect(s.store.recipient()).toBe(PUBLISHED);
    expect(s.store.view('')).toMatchObject({ source: 'published', changedAt: null });
  });
});

// Writing contact.json -------------------------------------------------------------------------------

describe('writing contact.json', () => {
  it('a change is written atomically: the shape of the file, mode 0600, no temporary file left; "back" removes the file', async () => {
    const s = makeStore();
    await ownAddress(s);
    const raw = JSON.parse(fs.readFileSync(s.file, 'utf8')) as Record<string, unknown>;
    expect(raw).toEqual({ address: NEW, ownerUserId: OWNER_ID, changedAt: new Date(START).toISOString() });
    expect(Object.keys(raw)).toEqual(['address', 'ownerUserId', 'changedAt']);
    if (process.platform !== 'win32') expect(fs.statSync(s.file).mode & 0o777).toBe(0o600);
    expect(filesIn(path.dirname(s.file))).toEqual([CONTACT_ADDRESS_FILE]);
    // A new store reads it back (the next start).
    expect(makeStore({ dataDir: s.dataDir }).store.recipient()).toBe(NEW);
    // "Back": no file - never an `address: null` shape.
    await s.store.reset(OWNER_ID, NOTICE);
    expect(filesIn(path.dirname(s.file))).toEqual([]);
  });

  it('a temporary file left by an earlier run is replaced, never read', async () => {
    const s = makeStore();
    fs.mkdirSync(path.dirname(s.file), { recursive: true });
    fs.writeFileSync(`${s.file}.tmp`, '{"address":"old.left.over@gmail.com"}');
    await ownAddress(s);
    expect(filesIn(path.dirname(s.file))).toEqual([CONTACT_ADDRESS_FILE]);
    expect(JSON.parse(fs.readFileSync(s.file, 'utf8'))).toMatchObject({ address: NEW });
  });

  it('a write that fails changes nothing - in memory or on disk - keeps the waiting change and its temporary file goes', async () => {
    const s = makeStore({ codes: [CODE, CODE2] });
    await ownAddress(s, NEW, CODE);
    const before = fs.readFileSync(s.file, 'utf8');
    await startChange(s, NEW2);
    const waiting = s.store.view(OWNER_EMAIL).pending;
    expect(waiting).toMatchObject({ address: NEW2 });
    const rename = vi.spyOn(fs, 'renameSync').mockImplementation(() => {
      throw Object.assign(new Error('the disk said no'), { code: 'EIO' });
    });
    expect(await refusal(s.store.confirm(CODE2, OWNER_ID, NOTICE))).toEqual({ status: 500, key: SITE_FAILED_KEY, field: undefined });
    rename.mockRestore();
    expect(fs.readFileSync(s.file, 'utf8')).toBe(before);
    expect(filesIn(path.dirname(s.file))).toEqual([CONTACT_ADDRESS_FILE]);
    expect(s.store.recipient()).toBe(NEW);
    expect(s.store.view(OWNER_EMAIL)).toMatchObject({ inUse: NEW, source: 'owner', pending: waiting });
    expect(s.logs).toContain('contact address: could not be saved (EIO)');
    // No e-mail about a change that did not happen.
    expect(s.mail.sent.map((m) => m.to)).toEqual([NEW, OWNER_EMAIL, PUBLISHED, NEW2]);
    // The waiting change stayed: "confirm" can be tried again.
    const again = await s.store.confirm(CODE2, OWNER_ID, NOTICE);
    expect(again.contact).toMatchObject({ inUse: NEW2, source: 'owner', pending: null });
    expect(JSON.parse(fs.readFileSync(s.file, 'utf8'))).toMatchObject({ address: NEW2 });
  });

  it('a temporary file that cannot be written whole (a full volume) is removed as well', async () => {
    const s = makeStore();
    await startChange(s, NEW);
    vi.spyOn(fs, 'writeSync').mockImplementation(() => {
      throw Object.assign(new Error('no space'), { code: 'ENOSPC' });
    });
    expect(await refusal(s.store.confirm(CODE, OWNER_ID, NOTICE))).toMatchObject({ status: 500, key: SITE_FAILED_KEY });
    vi.restoreAllMocks();
    expect(filesIn(path.join(s.dataDir, 'site'))).toEqual([]);
    expect(s.store.recipient()).toBe(PUBLISHED);
    expect(s.store.view('').pending).toMatchObject({ address: NEW });
    expect(s.logs).toContain('contact address: could not be saved (ENOSPC)');
  });

  it('a removal that fails ("back") changes nothing and answers 500; the address and its file stay', async () => {
    const s = makeStore();
    await ownAddress(s);
    const original = fs.rmSync;
    vi.spyOn(fs, 'rmSync').mockImplementation((target, options) => {
      if (String(target).endsWith(CONTACT_ADDRESS_FILE)) throw Object.assign(new Error('busy'), { code: 'EBUSY' });
      return original(target, options);
    });
    s.store.checkReset();
    expect(await refusal(s.store.reset(OWNER_ID, NOTICE))).toMatchObject({ status: 500, key: SITE_FAILED_KEY });
    vi.restoreAllMocks();
    expect(fs.existsSync(s.file)).toBe(true);
    expect(s.store.recipient()).toBe(NEW);
    expect(s.logs).toContain('contact address: could not be saved (EBUSY)');
    // No notice about a "back" that did not happen.
    expect(s.mail.sent.filter((m) => m.subject === t('en', 'server.email.siteContact.changed.subject'))).toHaveLength(2);
  });
});

// The release after an account deletion and the owner at the commit ------------------------------------

describe('the release and the owner at the commit', () => {
  it("another account's deletion changes nothing: the address, its file and a waiting change stay", async () => {
    const s = makeStore({ codes: [CODE, CODE2] });
    await ownAddress(s);
    await startChange(s, NEW2);
    s.state.accounts.delete(OTHER_ID);
    expect(s.store.releaseOwner(OTHER_ID)).toBe(false);
    expect(s.store.releaseOwner('')).toBe(false);
    expect(fs.existsSync(s.file)).toBe(true);
    expect(s.store.view('')).toMatchObject({ inUse: NEW, source: 'owner', pending: { address: NEW2 } });
    expect(s.logs.filter((l) => l.includes('released'))).toEqual([]);
  });

  it("the owner's deletion forgets the waiting change and the address - in memory first, then the file", async () => {
    const s = makeStore({ codes: [CODE, CODE2] });
    await ownAddress(s);
    await startChange(s, NEW2);
    s.state.accounts.delete(OWNER_ID);
    expect(s.store.releaseOwner(OWNER_ID)).toBe(true);
    expect(fs.existsSync(s.file)).toBe(false);
    expect(s.store.recipient()).toBe(PUBLISHED);
    expect(s.store.view('')).toMatchObject({ inUse: PUBLISHED, source: 'published', pending: null });
    expect(s.logs).toContain('contact address: released (the owner account was deleted)');
    // Nothing is left to release.
    expect(s.store.releaseOwner(OWNER_ID)).toBe(false);
  });

  it('a waiting change alone is released with its account', async () => {
    const s = makeStore();
    await startChange(s, NEW);
    expect(s.store.releaseOwner(OWNER_ID)).toBe(true);
    expect(s.store.view('').pending).toBeNull();
    expect(await refusal(s.store.confirm(CODE, OWNER_ID, NOTICE))).toMatchObject({ status: 409, key: SITE_NO_PENDING_KEY });
  });

  it('a damaged file goes when the configured owner is deleted - and only then', () => {
    const dataDir = tempDataDir();
    const file = writeContactFile(dataDir, '{ not json');
    const s = makeStore({ dataDir });
    expect(s.store.releaseOwner(OTHER_ID)).toBe(false);
    expect(fs.existsSync(file)).toBe(true);
    expect(s.store.view('').savedUnreadable).toBe(true);
    expect(s.store.releaseOwner(OWNER_ID)).toBe(true);
    expect(fs.existsSync(file)).toBe(false);
    expect(s.store.view('').savedUnreadable).toBe(false);
  });

  it('a removal that fails still releases the address in memory (the next start removes the file: its account is gone)', async () => {
    const s = makeStore();
    await ownAddress(s);
    const original = fs.rmSync;
    vi.spyOn(fs, 'rmSync').mockImplementation((target, options) => {
      if (String(target).endsWith(CONTACT_ADDRESS_FILE)) throw Object.assign(new Error('busy'), { code: 'EBUSY' });
      return original(target, options);
    });
    s.state.accounts.delete(OWNER_ID);
    expect(s.store.releaseOwner(OWNER_ID)).toBe(true);
    vi.restoreAllMocks();
    expect(s.store.recipient()).toBe(PUBLISHED);
    expect(fs.existsSync(s.file)).toBe(true);
    expect(s.logs.slice(-2)).toEqual(['contact address: could not be saved (EBUSY)', 'contact address: released (the owner account was deleted)']);
    // The next start: the account no longer exists, so the file goes.
    const next = makeStore({ dataDir: s.dataDir, accounts: [OTHER_ID] });
    expect(fs.existsSync(s.file)).toBe(false);
    expect(next.logs).toEqual(['contact address: file removed (the owner account no longer exists)']);
  });

  it('the owner is checked again at the commit: the right code for another account is refused with 403, and the change ends', async () => {
    const s = makeStore();
    await startChange(s, NEW);
    expect(await refusal(s.store.confirm(CODE, OTHER_ID, NOTICE))).toMatchObject({ status: 403 });
    expect(s.store.view('').pending).toBeNull();
    expect(s.store.recipient()).toBe(PUBLISHED);
    expect(fs.existsSync(s.file)).toBe(false);
    // ... and after the password of "change" and "back": the actor must still be the configured owner.
    expect(await refusal(startChange(s, NEW, OTHER_ID))).toMatchObject({ status: 403 });
    s.state.owner = '';
    expect(await refusal(startChange(s, NEW))).toEqual({ status: 403, key: OWNER_UNSET_KEY, field: undefined });
    s.state.owner = OWNER_ID;
    await ownAddress(s);
    expect(await refusal(s.store.reset(OTHER_ID, NOTICE))).toMatchObject({ status: 403 });
    expect(s.store.recipient()).toBe(NEW);
  });

  it("a waiting change belongs to the account that started it: while another account is the owner it is none (D17)", async () => {
    const s = makeStore();
    await startChange(s, NEW);
    s.state.owner = OTHER_ID;
    expect(s.store.view('').pending).toBeNull();
    expect(await refusal(s.store.confirm(CODE, OTHER_ID, NOTICE))).toMatchObject({ status: 409, key: SITE_NO_PENDING_KEY });
    expect(await refusal(s.store.resend(NOTICE))).toMatchObject({ status: 409, key: SITE_NO_PENDING_KEY });
    s.state.owner = OWNER_ID;
    expect(s.store.view('').pending).toMatchObject({ address: NEW });
  });
});

// The rules of the store that the routes rely on -------------------------------------------------------

describe('the store: checks and steps', () => {
  it('checkChange: the address in use, the published address (then no code), sending not set up (busy: below)', async () => {
    const s = makeStore();
    expect(await refusal(() => s.store.checkChange(PUBLISHED.toUpperCase()))).toMatchObject({ status: 409, key: SITE_SAME_AS_NOW_KEY, field: 'address' });
    expect(s.store.checkChange(NEW)).toEqual({ address: NEW, toPublished: false });
    await ownAddress(s);
    expect(await refusal(() => s.store.checkChange(NEW.toUpperCase()))).toMatchObject({ status: 409, key: SITE_SAME_AS_NOW_KEY });
    expect(s.store.checkChange(PUBLISHED.toUpperCase())).toEqual({ address: PUBLISHED, toPublished: true });
    s.mail.ready = false;
    expect(await refusal(() => s.store.checkChange(NEW2))).toMatchObject({ status: 409, key: SITE_SENDING_OFF_KEY });
    // The way back needs no e-mail.
    expect(s.store.checkChange(PUBLISHED)).toEqual({ address: PUBLISHED, toPublished: true });
    s.store.checkReset();
  });

  it('checkReset: nothing to undo is "already published"; a damaged file is something to undo', async () => {
    const s = makeStore();
    expect(await refusal(() => s.store.checkReset())).toMatchObject({ status: 409, key: SITE_ALREADY_PUBLISHED_KEY });
    expect(await refusal(s.store.reset(OWNER_ID, NOTICE))).toMatchObject({ status: 409, key: SITE_ALREADY_PUBLISHED_KEY });
    // The reset path of "change" with nothing to undo: the typed address is the one in use.
    expect(await refusal(s.store.change({ address: PUBLISHED, toPublished: true }, OWNER_ID, NOTICE))).toMatchObject({ status: 409, key: SITE_SAME_AS_NOW_KEY });
    const dataDir = tempDataDir();
    const file = writeContactFile(dataDir, '{ not json');
    const damaged = makeStore({ dataDir });
    damaged.store.checkReset();
    const back = await damaged.store.reset(OWNER_ID, NOTICE);
    expect(back.contact).toMatchObject({ savedUnreadable: false, source: 'published' });
    expect(fs.existsSync(file)).toBe(false);
  });

  it('wrong codes count down and the fifth ends the change; an expired change ends at its next use', async () => {
    const s = makeStore();
    await startChange(s, NEW);
    for (const left of [4, 3, 2, 1]) {
      expect(await refusal(s.store.confirm('000000', OWNER_ID, NOTICE))).toEqual({ status: 400, key: SITE_CODE_WRONG_KEY, field: 'code', params: { left } });
      expect(s.store.view('').pending).toMatchObject({ address: NEW });
    }
    expect(await refusal(s.store.confirm('000000', OWNER_ID, NOTICE))).toEqual({ status: 409, key: SITE_CODE_WRONG_LAST_KEY, field: undefined, params: { max: 5 } });
    expect(await refusal(s.store.confirm(CODE, OWNER_ID, NOTICE))).toMatchObject({ status: 409, key: SITE_NO_PENDING_KEY });
    // Expired.
    await startChange(s, NEW);
    s.state.clock += 30 * MINUTE;
    expect(s.store.view('').pending).toBeNull();
    expect(await refusal(s.store.confirm(CODE, OWNER_ID, NOTICE))).toMatchObject({ status: 409, key: SITE_EXPIRED_KEY });
    expect(await refusal(s.store.confirm(CODE, OWNER_ID, NOTICE))).toMatchObject({ status: 409, key: SITE_NO_PENDING_KEY });
  });

  it('busy while a code is handed over: change, resend, confirm and back wait their turn; cancel always answers', async () => {
    const s = makeStore();
    await ownAddress(s);
    let release: () => void = () => {};
    s.mail.gate = new Promise<void>((resolve) => (release = resolve));
    const first = startChange(s, NEW2);
    await vi.waitFor(() => expect(s.mail.calls).toBe(4), { timeout: 10_000, interval: 10 });
    expect(await refusal(() => s.store.checkChange('third.box@gmail.com'))).toMatchObject({ status: 429, key: SITE_BUSY_KEY });
    expect(await refusal(s.store.change({ address: 'third.box@gmail.com', toPublished: false }, OWNER_ID, NOTICE))).toMatchObject({ status: 429, key: SITE_BUSY_KEY });
    expect(await refusal(s.store.resend(NOTICE))).toMatchObject({ status: 429, key: SITE_BUSY_KEY });
    expect(await refusal(s.store.confirm(CODE, OWNER_ID, NOTICE))).toMatchObject({ status: 429, key: SITE_BUSY_KEY });
    expect(await refusal(() => s.store.checkReset())).toMatchObject({ status: 429, key: SITE_BUSY_KEY });
    expect(await refusal(s.store.reset(OWNER_ID, NOTICE))).toMatchObject({ status: 429, key: SITE_BUSY_KEY });
    expect(await refusal(() => s.store.checkChange(PUBLISHED))).toMatchObject({ status: 429, key: SITE_BUSY_KEY });
    expect(s.store.view('').pending).toBeNull();
    // Cancel answers at once and forgets the change whose code is on its way.
    expect(s.store.cancel(OWNER_EMAIL)).toEqual({ contact: s.store.view(OWNER_EMAIL), email: null });
    s.mail.gate = null;
    release();
    expect(await refusal(first)).toMatchObject({ status: 409, key: SITE_NO_PENDING_KEY });
    expect(s.store.view('')).toMatchObject({ inUse: NEW, pending: null });
    expect(s.logs.slice(-2)).toEqual(['contact address: change cancelled', 'contact address: code sent']);
  });

  it('a "send again" that fails keeps the waiting change exactly as it was - its minutes, its resends, its code', async () => {
    const s = makeStore();
    await startChange(s, NEW);
    s.state.clock += 10 * MINUTE;
    const before = s.store.view('').pending;
    expect(before).toEqual({ kind: 'arrival', address: NEW, expiresAt: new Date(START + 30 * MINUTE).toISOString(), resendsLeft: 3 });
    s.mail.fail = () => new SmtpError('server.mail.error.recipient', { host: 'smtp.mail.test', port: 465, code: 550 }, 550);
    expect(await refusal(s.store.resend(NOTICE))).toMatchObject({ status: 502, key: 'server.mail.error.recipient' });
    expect(s.store.view('').pending).toEqual(before);
    s.mail.fail = null;
    const done = await s.store.confirm(CODE, OWNER_ID, NOTICE);
    expect(done.contact).toMatchObject({ inUse: NEW, source: 'owner', pending: null });
  });
});

// The e-mails ----------------------------------------------------------------------------------------

describe('the two e-mails', () => {
  it('the code e-mail: to the new address; the site, where to type it, the code, its minutes, "ignore"; no greeting, name, other address or Reply-To; never the code in the subject', () => {
    for (const locale of ['en', 'he'] as const) {
      const mail = siteContactCodeEmail(locale, { to: NEW, code: CODE, url: PUBLIC_URL, minutes: 30 });
      expect(mail.to).toBe(NEW);
      expect(mail.replyTo).toBeUndefined();
      expect(mail.subject).toBe(t(locale, 'server.email.siteContact.code.subject'));
      expect(mail.subject).not.toContain(CODE);
      expect(mail.text.split('\n\n')).toEqual([
        t(locale, 'server.email.siteContact.code.intro', { url: PUBLIC_URL }),
        t(locale, 'server.email.siteContact.code.codeIntro'),
        CODE,
        t(locale, 'server.email.siteContact.code.expiry', { minutes: 30 }),
        t(locale, 'server.email.siteContact.code.ignore'),
        t(locale, 'server.email.footer'),
        'Your Personal Diary\n',
      ]);
      expect(mail.html).toContain(`>${CODE}</p>`);
      expect(mail.html).toContain(`lang="${locale}" dir="${locale === 'he' ? 'rtl' : 'ltr'}"`);
      for (const other of [OWNER_EMAIL, PUBLISHED, 'Zebulon', t(locale, 'server.email.greeting', { firstName: '' }).trim()]) {
        expect({ other, inText: mail.text.includes(other), inHtml: mail.html.includes(other) }).toEqual({ other, inText: false, inHtml: false });
      }
    }
  });

  it('the notice: greeting, when, the address on a left-to-right line of its own (also in Hebrew), "not you", footer', () => {
    const at = '2026-12-11T09:30:00.000Z';
    for (const locale of ['en', 'he'] as const) {
      for (const kind of ['own', 'published'] as const) {
        const address = kind === 'own' ? NEW2 : PUBLISHED;
        const mail = siteContactChangedEmail(locale, { to: OWNER_EMAIL, firstName: 'Zebulon', address, kind, at });
        const body = t(locale, kind === 'own' ? 'server.email.siteContact.changed.ownBody' : 'server.email.siteContact.changed.publishedBody', { when: formatTimestamp(locale, at) });
        expect(mail.to).toBe(OWNER_EMAIL);
        expect(mail.subject).toBe(t(locale, 'server.email.siteContact.changed.subject'));
        expect(mail.text.split('\n\n')).toEqual([
          t(locale, 'server.email.greeting', { firstName: 'Zebulon' }),
          body,
          address,
          t(locale, 'server.email.siteContact.changed.notYou'),
          t(locale, 'server.email.footer'),
          'Your Personal Diary\n',
        ]);
        // The body ends with a colon: the address follows on a line of its own, in its own direction.
        expect(body.endsWith(':')).toBe(true);
        expect(mail.html).toContain(`lang="${locale}" dir="${locale === 'he' ? 'rtl' : 'ltr'}"`);
        expect(mail.html).toContain(`<p dir="ltr" style="margin:0 0 14px;direction:ltr;text-align:left;word-break:break-all;">${address}</p>`);
      }
    }
    // No address at all (no published address after "back"): no empty line.
    const none = siteContactChangedEmail('en', { to: OWNER_EMAIL, firstName: 'Zebulon', address: '', kind: 'published', at });
    expect(none.text.split('\n\n')).toHaveLength(5);
    expect(none.html).not.toContain('<p dir="ltr"');
  });

  it('the store sends the code e-mail and the notices exactly so: the code to the new address, the notice and its copy', async () => {
    const s = makeStore();
    await ownAddress(s);
    expect(s.mail.sent.map((m) => [m.to, m.subject])).toEqual([
      [NEW, t('en', 'server.email.siteContact.code.subject')],
      [OWNER_EMAIL, t('en', 'server.email.siteContact.changed.subject')],
      [PUBLISHED, t('en', 'server.email.siteContact.changed.subject')],
    ]);
    expect(s.mail.sent[0].text).toContain(CODE);
    expect(s.mail.sent[0].text).toContain(PUBLIC_URL);
    for (const notice of s.mail.sent.slice(1)) {
      expect(notice.text).toContain(`\n\n${NEW}\n\n`);
      expect(notice.text).not.toContain(CODE);
    }
  });
});

// The log --------------------------------------------------------------------------------------------

describe('the log', () => {
  /** Values no log line may ever hold. */
  const SECRETS = [NEW, NEW2, PUBLISHED, OWNER_EMAIL, OWNER_ID, OTHER_ID, CODE, CODE2, 'Zebulon', 'the-disk-said-SECRET'];

  it('every path writes one of the fixed lines, and no line holds an address, a code or an account id', async () => {
    const lines: string[] = [];
    const collect = (s: Store): void => void lines.push(...s.logs);
    const smtp = new SmtpError('server.mail.error.recipient', { host: 'smtp.mail.test', port: 465, code: 550 }, 550);
    const leaky = new Error(`${NEW} ${CODE} ${OWNER_EMAIL} the-disk-said-SECRET`);

    // Loading: damaged, other owner, deleted owner, no owner configured, the owner's.
    for (const [content, owner, accounts] of [
      ['{ not json', OWNER_ID, [OWNER_ID]],
      [{ address: NEW, ownerUserId: OTHER_ID, changedAt: '2026-12-01T10:00:00.000Z' }, OWNER_ID, [OWNER_ID, OTHER_ID]],
      [{ address: NEW, ownerUserId: OTHER_ID, changedAt: '2026-12-01T10:00:00.000Z' }, OTHER_ID, [OWNER_ID]],
      [{ address: NEW, ownerUserId: OWNER_ID, changedAt: '2026-12-01T10:00:00.000Z' }, '', [OWNER_ID]],
      [{ address: NEW, ownerUserId: OWNER_ID, changedAt: '2026-12-01T10:00:00.000Z' }, OWNER_ID, [OWNER_ID]],
    ] as Array<[unknown, string, string[]]>) {
      const dataDir = tempDataDir();
      writeContactFile(dataDir, content);
      collect(makeStore({ dataDir, owner, accounts }));
    }

    // Change, resend, wrong codes until the change ends, an expired change, cancel, the right code, back, release.
    // (Larger limits: this run sends more codes than an hour allows.)
    const many = { perHour: 100, perDay: 100 };
    const a = makeStore({ codes: [CODE, CODE2], options: many });
    await startChange(a, NEW);
    await a.store.resend(NOTICE);
    for (let i = 0; i < 5; i++) await refusal(a.store.confirm('999999', OWNER_ID, NOTICE));
    await startChange(a, NEW);
    a.state.clock += 31 * MINUTE;
    await refusal(a.store.confirm(CODE2, OWNER_ID, NOTICE));
    await startChange(a, NEW2);
    a.store.cancel('');
    await startChange(a, NEW2);
    await a.store.confirm(CODE2, OWNER_ID, NOTICE);
    await a.store.reset(OWNER_ID, NOTICE);
    await ownAddress(a, NEW, CODE2);
    a.state.accounts.delete(OWNER_ID);
    a.store.releaseOwner(OWNER_ID);
    collect(a);

    // A write that fails; notices that fail (an SmtpError, a raw Error that holds secrets); code e-mails that fail.
    const b = makeStore({ options: many });
    await startChange(b, NEW);
    vi.spyOn(fs, 'renameSync').mockImplementation(() => {
      throw Object.assign(new Error(`${NEW} the-disk-said-SECRET`), { code: 'EIO' });
    });
    await refusal(b.store.confirm(CODE, OWNER_ID, NOTICE));
    vi.restoreAllMocks();
    b.mail.fail = (m) => (m.to === OWNER_EMAIL ? smtp : leaky);
    await b.store.confirm(CODE, OWNER_ID, NOTICE);
    b.mail.fail = (m) => (m.to === OWNER_EMAIL ? leaky : smtp);
    await b.store.reset(OWNER_ID, NOTICE);
    b.mail.fail = () => smtp;
    expect(await refusal(startChange(b, NEW2))).toMatchObject({ status: 502, key: 'server.mail.error.recipient' });
    b.mail.fail = () => leaky;
    expect(await refusal(startChange(b, NEW2))).toMatchObject({ status: 502, key: 'server.mail.error.closed' });
    b.mail.fail = null;
    await startChange(b, NEW2);
    b.mail.fail = () => leaky;
    await refusal(b.store.resend(NOTICE));
    collect(b);

    // Every line of the fixed set was written at least once ...
    expect([...new Set(lines)].sort()).toEqual(
      [
        'contact address: an address chosen by the owner is in use',
        'contact address: back to the published address',
        'contact address: change cancelled',
        'contact address: change ended (expired)',
        'contact address: change ended (too many wrong codes)',
        'contact address: changed',
        'contact address: code not sent (server.mail.error.recipient (SMTP 550))',
        'contact address: code not sent (unexpected error)',
        'contact address: code refused',
        'contact address: code sent',
        'contact address: code sent again',
        'contact address: could not be saved (EIO)',
        'contact address: file ignored (damaged)',
        'contact address: file kept (no owner configured)',
        'contact address: file removed (other owner)',
        'contact address: file removed (the owner account no longer exists)',
        'contact address: released (the owner account was deleted)',
        'contact address: the copy of the e-mail about it was not sent (server.mail.error.recipient (SMTP 550))',
        'contact address: the copy of the e-mail about it was not sent (unexpected error)',
        'contact address: the e-mail about it was not sent (server.mail.error.recipient (SMTP 550))',
        'contact address: the e-mail about it was not sent (unexpected error)',
      ].sort(),
    );
    // ... and none of them carries an address, a code, an account id or the text of an error.
    for (const line of lines) {
      expect(line).toMatch(/^contact address: [a-z]+(?: [a-z-]+)*(?: \([A-Za-z0-9 ._()-]+\))?$/);
      for (const secret of SECRETS) expect({ line, secret, found: line.toLowerCase().includes(secret.toLowerCase()) }).toMatchObject({ found: false });
    }
  });
});

// The archive ----------------------------------------------------------------------------------------

describe('server archives', () => {
  it('an archive keeps site/contact.json and site/shown-contact.json and leaves their temporary files out', () => {
    for (const [rel, dir, kept] of [
      ['site', true, true],
      [`site/${CONTACT_ADDRESS_FILE}`, false, true],
      [`site/${CONTACT_ADDRESS_FILE}.tmp`, false, false],
      [`site/${SHOWN_ADDRESS_FILE}`, false, true],
      [`site/${SHOWN_ADDRESS_FILE}.tmp`, false, false],
    ] as const) {
      expect([rel, isArchivedPath(rel, dir)]).toEqual([rel, kept]);
    }
  });
});

// The address written on the website (Owner settings, design part B) ----------------------------------

/** Fictional Gmail addresses for the website: they pass Gmail's username rule (`checkShownAddress`). */
const SHOWN = 'site.help.shown@gmail.com';
const SHOWN2 = 'Another.Shown2@googlemail.com';

/** A store whose pages hold the original address (`releaseInPages` said yes at start), so the address can change. */
const makeShownStore = (o: Parameters<typeof makeStore>[0] = {}) => makeStore({ ...o, options: { shownAvailable: true, ...o.options } });

const shownFileOf = (dataDir: string): string => path.join(dataDir, 'site', SHOWN_ADDRESS_FILE);

function writeShownFile(dataDir: string, content: unknown): string {
  const file = shownFileOf(dataDir);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, typeof content === 'string' ? content : JSON.stringify(content));
  return file;
}

/** "Change the address written on the website" as the route calls it: the cheap checks, (the password,) the work. */
const startShown = (s: Store, address: string, actor = OWNER_ID) => s.store.changeShown(s.store.checkShownChange(address), actor, NOTICE);

/** A shown address that took effect: the code sent and confirmed. */
async function ownShown(s: Store, address = SHOWN, code = CODE): Promise<void> {
  await startShown(s, address);
  await s.store.confirm(code, OWNER_ID, NOTICE);
}

const subjects = (s: Store): Array<[string, string]> => s.mail.sent.map((m) => [m.to, m.subject]);
const SHOWN_CODE_SUBJECT = t('en', 'server.email.siteContact.code.shownSubject');
const CHANGED_SUBJECT = t('en', 'server.email.siteContact.changed.subject');
const SHOWN_CHANGED_SUBJECT = t('en', 'server.email.siteContact.changed.shownSubject');

describe('shown-contact.json at start', () => {
  it('missing: the original address is written on the website; no log line, and no folder is made', () => {
    const s = makeShownStore();
    expect(s.store.shownAddress()).toBeNull();
    expect(s.store.view(OWNER_EMAIL)).toMatchObject({ published: PUBLISHED, original: PUBLISHED, shownSource: 'original', shownChangedAt: null, shownUnreadable: false, shownAvailable: true });
    expect(s.logs).toEqual([]);
    expect(fs.existsSync(path.join(s.dataDir, 'site'))).toBe(false);
    // No original address at all.
    const none = makeShownStore({ original: null });
    expect(none.store.view('')).toMatchObject({ published: null, original: null, shownSource: 'none', inUse: null, source: 'none' });
    expect(none.store.shownAddress()).toBeNull();
  });

  it('damaged - not JSON, a wrong shape or type, an address that fails checkShownAddress (also one the form would take), too big: kept, not used, shown, one line', () => {
    const good = { address: SHOWN, ownerUserId: OWNER_ID, changedAt: '2026-12-01T10:00:00.000Z' };
    const damaged: unknown[] = [
      '{ not json',
      '',
      '[]',
      { ...good, address: 42 },
      { ...good, address: 'owner@example.org' },
      // A "+tag" and other characters a `mailto:` link would need encoded: the form's check takes them, the website's does not.
      { ...good, address: NEW2 },
      { ...good, address: 'a?cc=x@gmail.com' },
      { ...good, address: '.dot.first@gmail.com' },
      { ...good, ownerUserId: '' },
      { ...good, changedAt: 'yesterday' },
      JSON.stringify({ ...good, padding: 'x'.repeat(MAX_CONTACT_FILE_BYTES) }),
    ];
    for (const content of damaged) {
      const dataDir = tempDataDir();
      const file = writeShownFile(dataDir, content);
      const before = fs.readFileSync(file, 'utf8');
      const s = makeShownStore({ dataDir });
      const label = JSON.stringify(content).slice(0, 80);
      expect({ label, view: s.store.view(OWNER_EMAIL) }).toMatchObject({
        label,
        view: { published: PUBLISHED, shownSource: 'original', shownChangedAt: null, shownUnreadable: true, inUse: PUBLISHED, source: 'published', savedUnreadable: false },
      });
      expect(s.store.shownAddress()).toBeNull();
      expect(s.store.recipient()).toBe(PUBLISHED);
      expect({ label, kept: fs.readFileSync(file, 'utf8') === before }).toEqual({ label, kept: true });
      expect({ label, logs: s.logs }).toEqual({ label, logs: ['website address: file ignored (damaged)'] });
    }
    // The readers: the website's is the stricter one.
    expect(storedShownOf(good)).toEqual(good);
    expect(storedShownOf({ ...good, address: `  ${SHOWN}  ` })).toEqual(good);
    expect(storedShownOf({ ...good, address: NEW2 })).toBeNull();
    expect(storedContactOf({ ...good, address: NEW2 })).toEqual({ ...good, address: NEW2 });
  });

  it('another owner, an account that no longer exists: removed; no owner configured: kept and not used; the owner\'s: used, one line', () => {
    const record = (ownerUserId: string) => ({ address: SHOWN, ownerUserId, changedAt: '2026-12-01T10:00:00.000Z' });
    const other = tempDataDir();
    const otherFile = writeShownFile(other, record(OTHER_ID));
    expect(makeShownStore({ dataDir: other }).logs).toEqual(['website address: file removed (other owner)']);
    expect(fs.existsSync(otherFile)).toBe(false);
    for (const owner of [OWNER_ID, '']) {
      const gone = tempDataDir();
      const goneFile = writeShownFile(gone, record(OWNER_ID));
      const s = makeShownStore({ dataDir: gone, owner, accounts: [OTHER_ID] });
      expect(fs.existsSync(goneFile)).toBe(false);
      expect(s.store.shownAddress()).toBeNull();
      expect(s.logs).toEqual(['website address: file removed (the owner account no longer exists)']);
    }
    // DIARY_OWNER_ID not set: kept and not used; used once the variable names its owner.
    const unset = tempDataDir();
    const unsetFile = writeShownFile(unset, record(OWNER_ID));
    const kept = makeShownStore({ dataDir: unset, owner: '' });
    expect(fs.existsSync(unsetFile)).toBe(true);
    expect(kept.store.shownAddress()).toBeNull();
    expect(kept.store.view('')).toMatchObject({ published: PUBLISHED, shownSource: 'original' });
    expect(kept.logs).toEqual(['website address: file kept (no owner configured)']);
    kept.state.owner = OWNER_ID;
    expect(kept.store.shownAddress()).toBe(SHOWN);
    expect(kept.store.view('')).toMatchObject({ published: SHOWN, shownSource: 'owner', shownChangedAt: '2026-12-01T10:00:00.000Z' });
    // The owner's: used - and so is the form's own file next to it; one line each, the form's first.
    const both = tempDataDir();
    writeShownFile(both, record(OWNER_ID));
    writeContactFile(both, { address: NEW2, ownerUserId: OWNER_ID, changedAt: '2026-12-02T10:00:00.000Z' });
    const s = makeShownStore({ dataDir: both });
    expect(s.store.shownAddress()).toBe(SHOWN);
    expect(s.store.recipient()).toBe(NEW2);
    expect(s.store.view(OWNER_EMAIL)).toMatchObject({ inUse: NEW2, source: 'owner', published: SHOWN, shownSource: 'owner', changedAt: '2026-12-02T10:00:00.000Z', shownChangedAt: '2026-12-01T10:00:00.000Z' });
    expect(s.logs).toEqual(['contact address: an address chosen by the owner is in use', 'website address: an address chosen by the owner is in use']);
    // While the configured owner is another account, neither is used.
    s.state.owner = OTHER_ID;
    expect([s.store.shownAddress(), s.store.recipient()]).toEqual([null, PUBLISHED]);
  });

  it("the owner's file naming the original address itself (written before a release that took it): nothing to write in its place, and Back still removes it", async () => {
    const dataDir = tempDataDir();
    const file = writeShownFile(dataDir, { address: PUBLISHED.toUpperCase(), ownerUserId: OWNER_ID, changedAt: '2026-12-01T10:00:00.000Z' });
    const s = makeShownStore({ dataDir });
    expect(s.store.shownAddress()).toBeNull();
    expect(s.store.view('')).toMatchObject({ published: PUBLISHED, shownSource: 'original', shownChangedAt: null });
    s.store.checkShownReset();
    await s.store.resetShown(OWNER_ID, NOTICE);
    expect(fs.existsSync(file)).toBe(false);
  });

  it("the owner's file on a server whose pages cannot show it: kept and not used - the original address everywhere, its time kept for Back, which removes it", async () => {
    const changedAt = '2026-12-01T10:00:00.000Z';
    const dataDir = tempDataDir();
    const file = writeShownFile(dataDir, { address: SHOWN, ownerUserId: OWNER_ID, changedAt });
    const s = makeStore({ dataDir });
    expect(fs.existsSync(file)).toBe(true);
    // The start line says the truth: kept, not in use.
    expect(s.logs).toEqual(['website address: an address chosen by the owner is kept, not used (the pages cannot show it)']);
    expect([s.store.shownAddress(), s.store.recipient()]).toEqual([null, PUBLISHED]);
    expect(s.store.view(OWNER_EMAIL)).toMatchObject({
      inUse: PUBLISHED,
      source: 'published',
      published: PUBLISHED,
      original: PUBLISHED,
      shownSource: 'original',
      shownChangedAt: changedAt,
      shownUnreadable: false,
      shownAvailable: false,
    });
    // The form already follows what the website shows: the original address is the address in use; the saved address
    // is just another address for it.
    expect(await refusal(() => s.store.checkChange(PUBLISHED.toUpperCase()))).toMatchObject({ status: 409, key: SITE_SAME_AS_NOW_KEY, field: 'address' });
    expect(s.store.checkChange(SHOWN)).toEqual({ address: SHOWN, toPublished: false });
    // "Back to the original address" removes it; then nothing is left to undo there.
    s.store.checkShownReset();
    const back = await s.store.resetShown(OWNER_ID, NOTICE);
    expect(back.contact).toMatchObject({ published: PUBLISHED, shownSource: 'original', shownChangedAt: null, shownAvailable: false });
    expect(fs.existsSync(file)).toBe(false);
    expect(await refusal(() => s.store.checkShownReset())).toMatchObject({ status: 409, key: SITE_SHOWN_UNAVAILABLE_KEY });
    // A kept file that names the original address itself is nothing to show there either: no time in the view.
    const same = tempDataDir();
    writeShownFile(same, { address: PUBLISHED, ownerUserId: OWNER_ID, changedAt });
    expect(makeStore({ dataDir: same }).store.view('')).toMatchObject({ published: PUBLISHED, shownSource: 'original', shownChangedAt: null });
  });
});

describe('the address written on the website: the steps', () => {
  it('a change: the code to the new address only, then the file, the view, the form that follows, and the notices to the account and the ORIGINAL address', async () => {
    const s = makeShownStore();
    const started = await startShown(s, SHOWN);
    expect(started).toEqual({ contact: s.store.view(OWNER_EMAIL), email: null });
    expect(started.contact.pending).toEqual({ kind: 'shown', address: SHOWN, expiresAt: new Date(START + 30 * MINUTE).toISOString(), resendsLeft: 3 });
    // Nothing is written on the website before the code.
    expect(s.store.shownAddress()).toBeNull();
    expect(fs.existsSync(shownFileOf(s.dataDir))).toBe(false);
    s.state.clock += 5 * MINUTE;
    const at = new Date(START + 5 * MINUTE).toISOString();
    const done = await s.store.confirm(CODE, OWNER_ID, NOTICE);
    expect(done).toEqual({ contact: s.store.view(OWNER_EMAIL), email: 'sent' });
    expect(done.contact).toEqual({
      inUse: SHOWN,
      source: 'published',
      published: SHOWN,
      original: PUBLISHED,
      shownSource: 'owner',
      changedAt: null,
      shownChangedAt: at,
      savedUnreadable: false,
      shownUnreadable: false,
      shownAvailable: true,
      pending: null,
      email: 'ready',
      formEnabled: true,
      domains: ['gmail.com', 'googlemail.com'],
    });
    expect([s.store.shownAddress(), s.store.recipient()]).toEqual([SHOWN, SHOWN]);
    // The file: its shape, mode 0600, no temporary file; no contact.json.
    const file = shownFileOf(s.dataDir);
    const raw = JSON.parse(fs.readFileSync(file, 'utf8')) as Record<string, unknown>;
    expect(raw).toEqual({ address: SHOWN, ownerUserId: OWNER_ID, changedAt: at });
    expect(Object.keys(raw)).toEqual(['address', 'ownerUserId', 'changedAt']);
    if (process.platform !== 'win32') expect(fs.statSync(file).mode & 0o777).toBe(0o600);
    expect(filesIn(path.dirname(file))).toEqual([SHOWN_ADDRESS_FILE]);
    expect(subjects(s)).toEqual([
      [SHOWN, SHOWN_CODE_SUBJECT],
      [OWNER_EMAIL, SHOWN_CHANGED_SUBJECT],
      [PUBLISHED, SHOWN_CHANGED_SUBJECT],
    ]);
    expect(s.logs).toEqual(['website address: code sent', 'website address: changed']);
    // The next start reads it back.
    const next = makeShownStore({ dataDir: s.dataDir });
    expect(next.store.shownAddress()).toBe(SHOWN);
    expect(next.logs).toEqual(['website address: an address chosen by the owner is in use']);
    // A second change: the copy still goes to the ORIGINAL address, never to the address shown before (D12, changed).
    s.mail.sent.length = 0;
    await ownShown(s, SHOWN2);
    expect(subjects(s)).toEqual([
      [SHOWN2, SHOWN_CODE_SUBJECT],
      [OWNER_EMAIL, SHOWN_CHANGED_SUBJECT],
      [PUBLISHED, SHOWN_CHANGED_SUBJECT],
    ]);
    // So does the copy of a change of the form's address.
    s.mail.sent.length = 0;
    await ownAddress(s, NEW);
    expect(subjects(s).slice(1)).toEqual([
      [OWNER_EMAIL, CHANGED_SUBJECT],
      [PUBLISHED, CHANGED_SUBJECT],
    ]);
  });

  it('checkShownChange in the order of B.5: the pages, the original address, the address shown now, sending; then busy and the limits', async () => {
    const off = makeStore();
    expect(off.store.view('').shownAvailable).toBe(false);
    expect(await refusal(() => off.store.checkShownChange(SHOWN))).toMatchObject({ status: 409, key: SITE_SHOWN_UNAVAILABLE_KEY, field: undefined });
    expect(await refusal(() => off.store.checkShownChange(PUBLISHED))).toMatchObject({ status: 409, key: SITE_SHOWN_UNAVAILABLE_KEY });
    // "Back" with nothing to undo says the same there (with a file to remove it works: below).
    expect(await refusal(() => off.store.checkShownReset())).toMatchObject({ status: 409, key: SITE_SHOWN_UNAVAILABLE_KEY });
    expect(await refusal(off.store.resetShown(OWNER_ID, NOTICE))).toMatchObject({ status: 409, key: SITE_SHOWN_UNAVAILABLE_KEY });
    const s = makeShownStore({ codes: [CODE, CODE2] });
    // The original address with nothing to undo: the website already shows it (before the password).
    expect(await refusal(() => s.store.checkShownChange(PUBLISHED.toUpperCase()))).toMatchObject({ status: 409, key: SITE_SHOWN_SAME_AS_NOW_KEY, field: 'address' });
    expect(s.store.checkShownChange(SHOWN)).toEqual({ address: SHOWN, toOriginal: false });
    await ownShown(s);
    expect(await refusal(() => s.store.checkShownChange(SHOWN.toUpperCase()))).toMatchObject({ status: 409, key: SITE_SHOWN_SAME_AS_NOW_KEY, field: 'address' });
    // The original address typed while another one is shown: the way back, without a code.
    expect(s.store.checkShownChange(PUBLISHED.toUpperCase())).toEqual({ address: PUBLISHED, toOriginal: true });
    // An address of the form's own is no obstacle: it is checked against the website's address only.
    await ownAddress(s, NEW, CODE2);
    expect(s.store.checkShownChange(NEW)).toEqual({ address: NEW, toOriginal: false });
    s.mail.ready = false;
    expect(await refusal(() => s.store.checkShownChange(SHOWN2))).toMatchObject({ status: 409, key: SITE_SENDING_OFF_KEY });
    // The way back needs no e-mail sending (D13).
    expect(s.store.checkShownChange(PUBLISHED)).toEqual({ address: PUBLISHED, toOriginal: true });
    s.store.checkShownReset();
  });

  it('the original address typed, or "Back to the original address": at once, with no code and no e-mail sending; nothing left to undo is refused', async () => {
    const s = makeShownStore();
    await ownShown(s);
    s.mail.ready = false;
    const back = await s.store.changeShown(s.store.checkShownChange(PUBLISHED), OWNER_ID, NOTICE);
    expect(back).toEqual({ contact: s.store.view(OWNER_EMAIL), email: 'notConfigured' });
    expect(back.contact).toMatchObject({ published: PUBLISHED, shownSource: 'original', shownChangedAt: null, inUse: PUBLISHED, source: 'published', pending: null });
    expect(fs.existsSync(shownFileOf(s.dataDir))).toBe(false);
    expect([s.store.shownAddress(), s.store.recipient()]).toEqual([null, PUBLISHED]);
    expect(s.logs.slice(-1)).toEqual(['website address: back to the original address']);
    // Nothing more to undo: "back" and the typed original address are refused (before the password).
    expect(await refusal(() => s.store.checkShownReset())).toMatchObject({ status: 409, key: SITE_ALREADY_ORIGINAL_KEY });
    expect(await refusal(s.store.resetShown(OWNER_ID, NOTICE))).toMatchObject({ status: 409, key: SITE_ALREADY_ORIGINAL_KEY });
    expect(await refusal(s.store.changeShown({ address: PUBLISHED, toOriginal: true }, OWNER_ID, NOTICE))).toMatchObject({ status: 409, key: SITE_SHOWN_SAME_AS_NOW_KEY });
    // The button: the same step, with the notice of the original address.
    s.mail.ready = true;
    await ownShown(s);
    s.mail.sent.length = 0;
    s.store.checkShownReset();
    const reset = await s.store.resetShown(OWNER_ID, NOTICE);
    expect(reset).toEqual({ contact: s.store.view(OWNER_EMAIL), email: 'sent' });
    expect(subjects(s)).toEqual([
      [OWNER_EMAIL, SHOWN_CHANGED_SUBJECT],
      [PUBLISHED, SHOWN_CHANGED_SUBJECT],
    ]);
    expect(s.mail.sent[0].text).toContain(t('en', 'server.email.siteContact.changed.shownBackBody', { when: formatTimestamp('en', new Date(START).toISOString()) }));
    expect(s.mail.sent[0].text).toContain(`\n\n${PUBLISHED}\n\n`);
    // A damaged file is something to undo; the pages that cannot take an address keep "back" too (B.8).
    for (const shownAvailable of [true, false]) {
      const dataDir = tempDataDir();
      const file = writeShownFile(dataDir, '{ not json');
      const damaged = makeStore({ dataDir, options: { shownAvailable } });
      damaged.store.checkShownReset();
      const removed = await damaged.store.resetShown(OWNER_ID, NOTICE);
      expect(removed.contact).toMatchObject({ shownUnreadable: false, shownSource: 'original', shownAvailable });
      expect(fs.existsSync(file)).toBe(false);
    }
  });

  it('a removal that fails ("back") changes nothing and answers 500; a write that fails keeps the waiting change', async () => {
    const s = makeShownStore({ codes: [CODE, CODE2] });
    await ownShown(s);
    const file = shownFileOf(s.dataDir);
    const original = fs.rmSync;
    vi.spyOn(fs, 'rmSync').mockImplementation((target, options) => {
      if (String(target).endsWith(SHOWN_ADDRESS_FILE)) throw Object.assign(new Error('busy'), { code: 'EBUSY' });
      return original(target, options);
    });
    expect(await refusal(s.store.resetShown(OWNER_ID, NOTICE))).toMatchObject({ status: 500, key: SITE_FAILED_KEY });
    vi.restoreAllMocks();
    expect(fs.existsSync(file)).toBe(true);
    expect(s.store.shownAddress()).toBe(SHOWN);
    expect(s.logs).toContain('website address: could not be saved (EBUSY)');
    // A write that fails: nothing changes, and the waiting change stays for another try.
    await startShown(s, SHOWN2);
    vi.spyOn(fs, 'renameSync').mockImplementation(() => {
      throw Object.assign(new Error('the disk said no'), { code: 'EIO' });
    });
    expect(await refusal(s.store.confirm(CODE2, OWNER_ID, NOTICE))).toMatchObject({ status: 500, key: SITE_FAILED_KEY });
    vi.restoreAllMocks();
    expect(s.store.shownAddress()).toBe(SHOWN);
    expect(JSON.parse(fs.readFileSync(file, 'utf8'))).toMatchObject({ address: SHOWN });
    expect(s.store.view('').pending).toMatchObject({ kind: 'shown', address: SHOWN2 });
    expect(s.logs).toContain('website address: could not be saved (EIO)');
    await s.store.confirm(CODE2, OWNER_ID, NOTICE);
    expect(s.store.shownAddress()).toBe(SHOWN2);
  });
});

describe('the two addresses together (B.6)', () => {
  it("the form's own address stays when the website's changes; with none, the form follows the website", async () => {
    const s = makeShownStore({ codes: [CODE, CODE2] });
    // No address of the form's own: the form follows the website.
    await ownShown(s, SHOWN, CODE);
    expect(s.store.recipient()).toBe(SHOWN);
    // An address of the form's own: it stays through a change of the website's.
    await ownAddress(s, NEW, CODE2);
    await ownShown(s, SHOWN2, CODE2);
    expect(s.store.recipient()).toBe(NEW);
    expect(s.store.view('')).toMatchObject({ inUse: NEW, source: 'owner', published: SHOWN2, shownSource: 'owner' });
    expect(fs.existsSync(s.file)).toBe(true);
    // "Set the form back to the website's address" goes to the address written on the website NOW (D6, changed).
    expect(s.store.checkChange(SHOWN2.toLowerCase())).toEqual({ address: SHOWN2, toPublished: true });
    const back = await s.store.reset(OWNER_ID, NOTICE);
    expect(back.contact).toMatchObject({ inUse: SHOWN2, source: 'published', published: SHOWN2 });
    expect(s.mail.sent.slice(-2).map((m) => [m.to, m.subject])).toEqual([
      [OWNER_EMAIL, CHANGED_SUBJECT],
      [PUBLISHED, CHANGED_SUBJECT],
    ]);
    expect(s.mail.sent[s.mail.sent.length - 1].text).toContain(`\n\n${SHOWN2}\n\n`);
    // Back to the original address: the form follows it again.
    await s.store.resetShown(OWNER_ID, NOTICE);
    expect(s.store.recipient()).toBe(PUBLISHED);
  });

  it("the form's own address that BECOMES the website's is dropped in the same step - the website's file first; a removal that fails is logged", async () => {
    const s = makeShownStore({ codes: [CODE, CODE2] });
    await ownAddress(s, SHOWN.toUpperCase(), CODE);
    expect(s.store.recipient()).toBe(SHOWN.toUpperCase());
    await ownShown(s, SHOWN, CODE2);
    expect(fs.existsSync(s.file)).toBe(false);
    expect(fs.existsSync(shownFileOf(s.dataDir))).toBe(true);
    expect(s.store.view('')).toMatchObject({ inUse: SHOWN, source: 'published', changedAt: null, published: SHOWN, shownSource: 'owner' });
    expect(s.logs.slice(-2)).toEqual(['website address: code sent', 'website address: changed']);
    // The removal fails: memory first - the recipient is that address all the same - and one line.
    const t2 = makeShownStore({ codes: [CODE, CODE2] });
    await ownAddress(t2, SHOWN, CODE);
    await startShown(t2, SHOWN);
    const original = fs.rmSync;
    vi.spyOn(fs, 'rmSync').mockImplementation((target, options) => {
      if (String(target).endsWith(CONTACT_ADDRESS_FILE)) throw Object.assign(new Error('busy'), { code: 'EBUSY' });
      return original(target, options);
    });
    const done = await t2.store.confirm(CODE2, OWNER_ID, NOTICE);
    vi.restoreAllMocks();
    expect(done.contact).toMatchObject({ inUse: SHOWN, source: 'published', shownSource: 'owner' });
    expect(fs.existsSync(t2.file)).toBe(true);
    expect(t2.logs.slice(-2)).toEqual(['website address: changed', 'contact address: could not be saved (EBUSY)']);
    // The next start reads the form's file again: the same address.
    expect(makeShownStore({ dataDir: t2.dataDir }).store.recipient()).toBe(SHOWN);
  });

  it('ONE waiting change for both kinds: a new change of either kind ends the other; resend, cancel and confirm act on the one that waits', async () => {
    const s = makeShownStore({ codes: [CODE, CODE2], options: { perHour: 100, perDay: 100 } });
    await startChange(s, NEW);
    await startShown(s, SHOWN);
    expect(s.store.view('').pending).toMatchObject({ kind: 'shown', address: SHOWN });
    // The form's code no longer works; it counts as a wrong code of the change that waits.
    expect(await refusal(s.store.confirm(CODE, OWNER_ID, NOTICE))).toMatchObject({ status: 400, key: SITE_CODE_WRONG_KEY, params: { left: 4 } });
    await s.store.resend(NOTICE);
    expect(subjects(s).slice(-1)).toEqual([[SHOWN, SHOWN_CODE_SUBJECT]]);
    expect(s.store.view('').pending).toMatchObject({ kind: 'shown', resendsLeft: 2 });
    s.store.cancel('');
    expect(s.store.view('').pending).toBeNull();
    await startShown(s, SHOWN);
    await startChange(s, NEW);
    expect(s.store.view('').pending).toMatchObject({ kind: 'arrival', address: NEW });
    await s.store.confirm(CODE2, OWNER_ID, NOTICE);
    expect([s.store.recipient(), s.store.shownAddress()]).toEqual([NEW, null]);
    expect(s.logs).toEqual([
      'contact address: code sent',
      'website address: code sent',
      'website address: code refused',
      'website address: code sent again',
      'website address: change cancelled',
      'website address: code sent',
      'contact address: code sent',
      'contact address: changed',
    ]);
  });

  it('either "back" ends a waiting change of either kind in the same step', async () => {
    const s = makeShownStore({ codes: [CODE, CODE2], options: { perHour: 100, perDay: 100 } });
    await ownAddress(s, NEW, CODE);
    await ownShown(s, SHOWN, CODE2);
    // A change of the form waits; "Back to the original address" ends it.
    await startChange(s, NEW2);
    await s.store.resetShown(OWNER_ID, NOTICE);
    expect(s.store.view('').pending).toBeNull();
    expect(await refusal(s.store.confirm(CODE2, OWNER_ID, NOTICE))).toMatchObject({ status: 409, key: SITE_NO_PENDING_KEY });
    // A change of the website waits; "Set the form back" ends it.
    await startShown(s, SHOWN2);
    await s.store.reset(OWNER_ID, NOTICE);
    expect(s.store.view('').pending).toBeNull();
    expect(await refusal(s.store.confirm(CODE2, OWNER_ID, NOTICE))).toMatchObject({ status: 409, key: SITE_NO_PENDING_KEY });
    expect([s.store.recipient(), s.store.shownAddress()]).toEqual([PUBLISHED, null]);
  });

  it('ONE count of code e-mails for both kinds, and ONE busy flag', async () => {
    const s = makeShownStore({ codes: [CODE, CODE2], options: { perHour: 3 } });
    await startChange(s, NEW);
    await startShown(s, SHOWN);
    await s.store.resend(NOTICE);
    expect(await refusal(() => s.store.checkChange(NEW2))).toMatchObject({ status: 429, key: SITE_TOO_MANY_CODES_KEY });
    expect(await refusal(() => s.store.checkShownChange(SHOWN2))).toMatchObject({ status: 429, key: SITE_TOO_MANY_CODES_KEY });
    // Busy: while a code of the website's change is handed over, every step of both kinds waits; cancel answers.
    const b = makeShownStore({ codes: [CODE, CODE2] });
    await ownAddress(b, NEW, CODE);
    await ownShown(b, SHOWN, CODE2);
    let release: () => void = () => {};
    b.mail.gate = new Promise<void>((resolve) => (release = resolve));
    const calls = b.mail.calls;
    const first = startShown(b, SHOWN2);
    await vi.waitFor(() => expect(b.mail.calls).toBe(calls + 1), { timeout: 10_000, interval: 10 });
    for (const [label, step] of [
      ['checkChange', () => b.store.checkChange(NEW2)],
      ['checkShownChange', () => b.store.checkShownChange('third.shown@gmail.com')],
      ['checkShownChange (original)', () => b.store.checkShownChange(PUBLISHED)],
      ['checkReset', () => b.store.checkReset()],
      ['checkShownReset', () => b.store.checkShownReset()],
      ['reset', () => b.store.reset(OWNER_ID, NOTICE)],
      ['resetShown', () => b.store.resetShown(OWNER_ID, NOTICE)],
      ['changeShown', () => b.store.changeShown({ address: 'third.shown@gmail.com', toOriginal: false }, OWNER_ID, NOTICE)],
      ['resend', () => b.store.resend(NOTICE)],
      ['confirm', () => b.store.confirm(CODE2, OWNER_ID, NOTICE)],
    ] as Array<[string, () => unknown]>) {
      // A synchronous check throws; a step returns a promise that rejects: both count.
      let result: { status: number; key?: string } = { status: 0, key: 'not refused' };
      try {
        await step();
      } catch (e) {
        result = { status: (e as { status: number }).status, key: (e as { key?: string }).key };
      }
      expect({ label, ...result }).toMatchObject({ label, status: 429, key: SITE_BUSY_KEY });
    }
    expect(b.store.cancel(OWNER_EMAIL)).toEqual({ contact: b.store.view(OWNER_EMAIL), email: null });
    b.mail.gate = null;
    release();
    expect(await refusal(first)).toMatchObject({ status: 409, key: SITE_NO_PENDING_KEY });
    expect([b.store.recipient(), b.store.shownAddress(), b.store.view('').pending]).toEqual([NEW, SHOWN, null]);
    expect(b.logs.slice(-2)).toEqual(['website address: change cancelled', 'website address: code sent']);
  });

  it("the owner's deletion releases both files and a waiting change of either kind - in memory first; another deletion changes nothing", async () => {
    const s = makeShownStore({ codes: [CODE, CODE2] });
    await ownAddress(s, NEW, CODE);
    await ownShown(s, SHOWN, CODE2);
    await startShown(s, SHOWN2);
    s.state.accounts.delete(OTHER_ID);
    expect(s.store.releaseOwner(OTHER_ID)).toBe(false);
    expect([s.store.recipient(), s.store.shownAddress()]).toEqual([NEW, SHOWN]);
    s.state.accounts.delete(OWNER_ID);
    expect(s.store.releaseOwner(OWNER_ID)).toBe(true);
    expect([s.store.recipient(), s.store.shownAddress()]).toEqual([PUBLISHED, null]);
    expect(filesIn(path.join(s.dataDir, 'site'))).toEqual([]);
    expect(s.store.view('')).toMatchObject({ published: PUBLISHED, shownSource: 'original', source: 'published', pending: null });
    expect(s.logs.slice(-2)).toEqual(['contact address: released (the owner account was deleted)', 'website address: released (the owner account was deleted)']);
    expect(s.store.releaseOwner(OWNER_ID)).toBe(false);
    // A waiting change of the website alone is released with its account, with the website's line only.
    const w = makeShownStore();
    await startShown(w, SHOWN);
    expect(w.store.releaseOwner(OWNER_ID)).toBe(true);
    expect(w.logs.slice(-1)).toEqual(['website address: released (the owner account was deleted)']);
    // A damaged website file goes when the configured owner is deleted - and only then.
    const dataDir = tempDataDir();
    const file = writeShownFile(dataDir, '{ not json');
    const d = makeShownStore({ dataDir });
    expect(d.store.releaseOwner(OTHER_ID)).toBe(false);
    expect(fs.existsSync(file)).toBe(true);
    expect(d.store.releaseOwner(OWNER_ID)).toBe(true);
    expect(fs.existsSync(file)).toBe(false);
    expect(d.store.view('').shownUnreadable).toBe(false);
  });
});

describe('the e-mails of the address written on the website (B.9)', () => {
  it('the code e-mail of kind "shown": its own subject, intro and "ignore"; the shared code lines; nothing else', () => {
    for (const locale of ['en', 'he'] as const) {
      const mail = siteContactCodeEmail(locale, { to: SHOWN, code: CODE, url: PUBLIC_URL, minutes: 30, kind: 'shown' });
      expect(mail.to).toBe(SHOWN);
      expect(mail.replyTo).toBeUndefined();
      expect(mail.subject).toBe(t(locale, 'server.email.siteContact.code.shownSubject'));
      expect(mail.subject).not.toContain(CODE);
      expect(mail.text.split('\n\n')).toEqual([
        t(locale, 'server.email.siteContact.code.shownIntro', { url: PUBLIC_URL }),
        t(locale, 'server.email.siteContact.code.codeIntro'),
        CODE,
        t(locale, 'server.email.siteContact.code.expiry', { minutes: 30 }),
        t(locale, 'server.email.siteContact.code.shownIgnore'),
        t(locale, 'server.email.footer'),
        'Your Personal Diary\n',
      ]);
      for (const other of [OWNER_EMAIL, PUBLISHED, 'Zebulon']) {
        expect({ other, inText: mail.text.includes(other), inHtml: mail.html.includes(other) }).toEqual({ other, inText: false, inHtml: false });
      }
      // Kind "arrival" (and no kind) stays the form's e-mail.
      expect(siteContactCodeEmail(locale, { to: NEW, code: CODE, url: PUBLIC_URL, minutes: 30, kind: 'arrival' })).toEqual(siteContactCodeEmail(locale, { to: NEW, code: CODE, url: PUBLIC_URL, minutes: 30 }));
    }
  });

  it('the notices "shown" and "shownBack": their own subject and body, the address on a left-to-right line of its own', () => {
    const at = '2026-12-11T09:30:00.000Z';
    for (const locale of ['en', 'he'] as const) {
      for (const kind of ['shown', 'shownBack'] as const) {
        const address = kind === 'shown' ? SHOWN : PUBLISHED;
        const mail = siteContactChangedEmail(locale, { to: OWNER_EMAIL, firstName: 'Zebulon', address, kind, at });
        const body = t(locale, kind === 'shown' ? 'server.email.siteContact.changed.shownBody' : 'server.email.siteContact.changed.shownBackBody', { when: formatTimestamp(locale, at) });
        expect(mail.subject).toBe(t(locale, 'server.email.siteContact.changed.shownSubject'));
        expect(mail.text.split('\n\n')).toEqual([
          t(locale, 'server.email.greeting', { firstName: 'Zebulon' }),
          body,
          address,
          t(locale, 'server.email.siteContact.changed.notYou'),
          t(locale, 'server.email.footer'),
          'Your Personal Diary\n',
        ]);
        expect(body.endsWith(':')).toBe(true);
        expect(mail.html).toContain(`<p dir="ltr" style="margin:0 0 14px;direction:ltr;text-align:left;word-break:break-all;">${address}</p>`);
      }
    }
  });

  it('one message when the account address is the original address (compared without regard to case); the outcome in the answer', async () => {
    const s = makeShownStore();
    const own: DownloadNotice = { ...NOTICE, to: PUBLISHED.toUpperCase() };
    await s.store.changeShown(s.store.checkShownChange(SHOWN), OWNER_ID, own);
    const done = await s.store.confirm(CODE, OWNER_ID, own);
    expect(done.email).toBe('sent');
    expect(subjects(s)).toEqual([
      [SHOWN, SHOWN_CODE_SUBJECT],
      [PUBLISHED.toUpperCase(), SHOWN_CHANGED_SUBJECT],
    ]);
    // No account address: only the copy goes, and the answer says 'noAddress'.
    s.mail.sent.length = 0;
    const back = await s.store.resetShown(OWNER_ID, { ...NOTICE, to: '' });
    expect(back.email).toBe('noAddress');
    expect(subjects(s)).toEqual([[PUBLISHED, SHOWN_CHANGED_SUBJECT]]);
  });
});

describe('the log of the address written on the website (B.10)', () => {
  const SECRETS = [SHOWN, SHOWN2, NEW, PUBLISHED, OWNER_EMAIL, OWNER_ID, OTHER_ID, CODE, CODE2, 'Zebulon', 'the-disk-said-SECRET'];

  it('every path writes one of the fixed lines with the prefix "website address:", and no line holds an address, a code or an account id', async () => {
    const lines: string[] = [];
    const collect = (s: Store): void => void lines.push(...s.logs);
    const smtp = new SmtpError('server.mail.error.recipient', { host: 'smtp.mail.test', port: 465, code: 550 }, 550);
    const leaky = new Error(`${SHOWN} ${CODE} ${OWNER_EMAIL} the-disk-said-SECRET`);
    const record = (ownerUserId: string) => ({ address: SHOWN, ownerUserId, changedAt: '2026-12-01T10:00:00.000Z' });

    // Loading: damaged, other owner, deleted owner, no owner configured, the owner's.
    for (const [content, owner, accounts] of [
      ['{ not json', OWNER_ID, [OWNER_ID]],
      [record(OTHER_ID), OWNER_ID, [OWNER_ID, OTHER_ID]],
      [record(OTHER_ID), OTHER_ID, [OWNER_ID]],
      [record(OWNER_ID), '', [OWNER_ID]],
      [record(OWNER_ID), OWNER_ID, [OWNER_ID]],
    ] as Array<[unknown, string, string[]]>) {
      const dataDir = tempDataDir();
      writeShownFile(dataDir, content);
      collect(makeShownStore({ dataDir, owner, accounts }));
    }

    // Change, resend, wrong codes until the change ends, an expired change, cancel, the right code, back, release.
    const many = { perHour: 100, perDay: 100 };
    const a = makeShownStore({ codes: [CODE, CODE2], options: many });
    await startShown(a, SHOWN);
    await a.store.resend(NOTICE);
    for (let i = 0; i < 5; i++) await refusal(a.store.confirm('999999', OWNER_ID, NOTICE));
    await startShown(a, SHOWN);
    a.state.clock += 31 * MINUTE;
    await refusal(a.store.confirm(CODE2, OWNER_ID, NOTICE));
    await startShown(a, SHOWN2);
    a.store.cancel('');
    await startShown(a, SHOWN2);
    await a.store.confirm(CODE2, OWNER_ID, NOTICE);
    await a.store.resetShown(OWNER_ID, NOTICE);
    await ownShown(a, SHOWN, CODE2);
    a.state.accounts.delete(OWNER_ID);
    a.store.releaseOwner(OWNER_ID);
    collect(a);

    // A write that fails; notices that fail (an SmtpError, a raw Error that holds secrets); code e-mails that fail.
    const b = makeShownStore({ options: many });
    await startShown(b, SHOWN);
    vi.spyOn(fs, 'renameSync').mockImplementation(() => {
      throw Object.assign(new Error(`${SHOWN} the-disk-said-SECRET`), { code: 'EIO' });
    });
    await refusal(b.store.confirm(CODE, OWNER_ID, NOTICE));
    vi.restoreAllMocks();
    b.mail.fail = (m) => (m.to === OWNER_EMAIL ? smtp : leaky);
    await b.store.confirm(CODE, OWNER_ID, NOTICE);
    b.mail.fail = (m) => (m.to === OWNER_EMAIL ? leaky : smtp);
    await b.store.resetShown(OWNER_ID, NOTICE);
    b.mail.fail = () => smtp;
    expect(await refusal(startShown(b, SHOWN2))).toMatchObject({ status: 502, key: 'server.mail.error.recipient' });
    b.mail.fail = () => leaky;
    expect(await refusal(startShown(b, SHOWN2))).toMatchObject({ status: 502, key: 'server.mail.error.closed' });
    collect(b);

    // Every line of the fixed set was written at least once ...
    expect([...new Set(lines)].sort()).toEqual(
      [
        'website address: an address chosen by the owner is in use',
        'website address: back to the original address',
        'website address: change cancelled',
        'website address: change ended (expired)',
        'website address: change ended (too many wrong codes)',
        'website address: changed',
        'website address: code not sent (server.mail.error.recipient (SMTP 550))',
        'website address: code not sent (unexpected error)',
        'website address: code refused',
        'website address: code sent',
        'website address: code sent again',
        'website address: could not be saved (EIO)',
        'website address: file ignored (damaged)',
        'website address: file kept (no owner configured)',
        'website address: file removed (other owner)',
        'website address: file removed (the owner account no longer exists)',
        'website address: released (the owner account was deleted)',
        'website address: the copy of the e-mail about it was not sent (server.mail.error.recipient (SMTP 550))',
        'website address: the copy of the e-mail about it was not sent (unexpected error)',
        'website address: the e-mail about it was not sent (server.mail.error.recipient (SMTP 550))',
        'website address: the e-mail about it was not sent (unexpected error)',
      ].sort(),
    );
    // ... and none of them carries an address, a code, an account id or the text of an error.
    for (const line of lines) {
      expect(line).toMatch(/^website address: [a-z]+(?: [a-z-]+)*(?: \([A-Za-z0-9 ._()-]+\))?$/);
      for (const secret of SECRETS) expect({ line, secret, found: line.toLowerCase().includes(secret.toLowerCase()) }).toMatchObject({ found: false });
    }
  });
});
