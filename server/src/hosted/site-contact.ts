/**
 * The two addresses of the Website card (docs/server-tasks/SITE-CARD.md; docs/server-tasks/OWNER-PAGE.md part B):
 *   - the address WRITTEN on the website ("shown"): an address the owner chose in the card, or - by default - the
 *     ORIGINAL address, `contactEmail` of legal/settings.json, which the release wrote into the site, the legal pages
 *     and the store texts. The page filter (hosted/site-pages.ts) writes the owner's address into the site and the
 *     legal pages as it serves them; the store listings, the apps' bundled pages and the repository documents keep the
 *     original address;
 *   - where the messages of the website's "Contact us" form ARRIVE ("arrival"): an address the owner chose for the
 *     form, or - by default - the address written on the website (`published`).
 * Built only by the hosted composition (hosted.ts), before the contact form, which reads `recipient()` once per message
 * (hosted/contact.ts - this file never imports it), and before the page filter, which reads `shownAddress()` once per
 * page; the routes are routes/server-site.ts. The desktop sidecar and the Android core never load this file.
 *
 * The files - two, on the data volume, next to the files of the Downloads page, of one shape:
 *   <dataDir>/site/shown-contact.json   the address written on the website
 *   <dataDir>/site/contact.json         where the messages of the form arrive
 *   { "address": "<address>", "ownerUserId": "<account id>", "changedAt": "<ISO time>" }
 * No file means the default. "Back to the original address" removes shown-contact.json and "Set the form back to the
 * website's address" removes contact.json; no other shape is ever written. A change is written as hosted/admin-token.ts
 * writes its token: a new temporary file `<name>.tmp` with mode 0600, fsync, rename. The `.tmp` ending keeps that
 * temporary file out of a server archive, while the files themselves go in (hosted/archive.ts). A write that fails
 * changes nothing, on disk or in memory: the answer is 500 'server.site.failed', the log line holds only the error
 * code, and a waiting change stays, so that "confirm" can be tried again. Only file-system calls that the Android
 * facade has are used (mobile/test/vfs/server-usage.test.ts scans this file too), and nothing Node-only is imported.
 *
 * Each file is read once at start (with a size limit, as hosted/app-update.ts reads its small files) and kept in
 * memory; nothing reads the disk per message, per page or per request:
 *   - missing: the default is used (no log line);
 *   - damaged (not JSON, a wrong type, an address that fails its check - `checkShownAddress` for the address written on
 *     the website, `checkContactAddress` for the form): KEPT and not used. The view says `shownUnreadable` or
 *     `savedUnreadable`, so the owner sees it, and his next change or "back" of that part replaces or removes it;
 *   - written for another account than DIARY_OWNER_ID, or for an account that no longer exists: removed (the rule
 *     the mail settings follow in hosted.ts);
 *   - DIARY_OWNER_ID not set: kept and not used; it is used again once the variable names its owner;
 *   - the owner's: used, and one log line says that an address chosen by the owner is in use, so that a restored
 *     snapshot or archive never brings an old address back without a trace. The address written on the website, on a
 *     server whose pages cannot show it, is kept and not used, and its line says that instead.
 * An address of the owner's counts only while its `ownerUserId` is the configured owner (one comparison per call).
 * The address written on the website is `shownAddress() ?? original`, where `shownAddress()` is the owner's shown
 * address unless it is the original address itself, and only while the pages can show it (`shownAvailable`: on a server
 * whose pages cannot take another address a saved one is kept and not used, and "back" removes it); `recipient()` is
 * the owner's arrival address, else that. Deleting
 * an account (releaseDeletedOwner of routes/server.ts, after the account's own deletion and after the operator's)
 * releases both addresses only when that account is their owner. Any other deletion changes nothing: registration is
 * open on the public server, so any stranger can delete an account.
 *
 * How the two work together (design B.6): the owner's arrival address stays when the address written on the website
 * changes - no setting silently changes another one - except when it IS the new address written on the website: it has
 * become the default, so it is dropped in the same step (the shown file is written first, then contact.json removed;
 * a removal that fails is logged, and the form's messages go to the same address anyway). With no arrival address of
 * his own, the form follows the address written on the website.
 *
 * A new address takes effect only after a code (decision D5 of the design), for both kinds alike. The code is made by
 * `newResetCode()` (6 digits), e-mailed to the NEW address, and kept in this closure only: never in an answer, a log
 * line, a file or the message of an error. It is compared in constant time and works 30 minutes; 5 wrong codes end the
 * waiting change. "Send the code again" sends the SAME code again and restarts its 30 minutes, at most 3 times, and
 * gives no tries back. ONE change waits for its code at a time, of either kind (`pending.kind`), and a new change of
 * either kind ends a waiting one at once. At most 5 code e-mails an hour and 10 in 24 hours for the whole server (both
 * kinds, first sends and resends together), each counted when it is handed to the mail server, also when that fails.
 * The waiting change belongs to the owner ACCOUNT, not to a sign-in (D17): every session of the owner may confirm it,
 * send its code again or cancel it. A restart forgets it: the owner starts again.
 *
 * Why there is no counter of wrong codes beyond the 5 tries (do not add one: it would only lock the owner out). Only
 * someone who received a code can confirm it, so guessing helps only a holder of the owner's password who wants an
 * address to point at a mailbox he cannot read. With 5 tries per waiting change and 5 code e-mails an hour he gets at
 * most 25 guesses an hour against 1,000,000 values, and every new waiting change needs the password and sends an
 * e-mail that the target mailbox sees. The limits live in memory, but a restart is not in his hands: deploy/hosted/
 * fly.toml keeps the machine running, and the owner's disk restart is allowed only while a disk change waits
 * (routes/server-disk.ts).
 * Why the code is kept in memory as it is, and not only as a hash: a SHA-256 of 6 digits is reversed by trying all
 * the million values in milliseconds, salted or not, so a hash in memory would protect nothing - and the code itself
 * is what lets "send again" send the same code.
 *
 * One code e-mail at a time, for both kinds (D16). `busy` is set, synchronously, when a code is about to be handed to
 * the mail server, and cleared when the mail server has answered (each SMTP step may wait 20 seconds). Meanwhile
 * either "change", "send again", "confirm" and either "back" answer 429 'server.site.busy'; "cancel" and the view
 * always answer. Each "change" checks the address in use, the sending, `busy` and the limits among its cheap checks
 * (before the password), and checks them again, together with the owner, synchronously after the password. A new
 * waiting change is stored only after its code was handed to the mail server and the owner was checked once more: a
 * failed send leaves none, and a change cancelled while its code was being sent is not stored. "Confirm" takes the
 * waiting change out (or counts the wrong code) before anything is awaited, and checks the owner again before it
 * writes, so two confirms at once make one change. Either "back" ends a waiting change of either kind in the same step.
 * "Back to the original address" needs no e-mail sending (D13): only a change needs a code.
 *
 * After a change took effect, and after either "back": one e-mail to the owner's ACCOUNT address, in his language,
 * naming the address now in use on a line of its own, and a COPY to the website's ORIGINAL address when there is one
 * and it is not the account address itself (then one message only): the one mailbox nobody can change at run time (D12,
 * changed). The answer carries the outcome of the e-mail to the account address (ServerDownloadEmail, as the Downloads
 * part answers it); an e-mail that fails is logged and never undoes the change. No e-mail goes to an address the owner
 * chose before. These notices are the protection against someone who has the owner's password (a code to a Gmail
 * address he controls proves nothing); on a hosted server the Mail card sends only through the operator's own Gmail
 * account, and every change of it is logged and e-mailed (mail/service.ts, design B.13), so they cannot be silenced.
 *
 * The log (security finding 6 of the design review): a fixed set of lines, each starting with "contact address:" for
 * the form and with "website address:" for the address written on the website -
 *   "code sent", "code sent again", "code not sent (<tag>)", "code refused", "change ended (too many wrong codes)",
 *   "change ended (expired)", "changed", "change cancelled", "file ignored (damaged)", "file kept (no owner
 *   configured)", "file removed (other owner)", "file removed (the owner account no longer exists)", "released (the
 *   owner account was deleted)", "an address chosen by the owner is in use", "an address chosen by the owner is kept,
 *   not used (the pages cannot show it)" (the website only), "could not be saved (<error code>)" (also
 *   when a file could not be removed), "the e-mail about it was not sent (<tag>)", "the copy of the e-mail about it was
 *   not sent (<tag>)"; and "back to the published address" (the form) or "back to the original address" (the website).
 * The composition adds "website address: the pages do not hold the release address; changing it is off" (hosted.ts).
 * <tag> is the catalogue key and the SMTP code of an SmtpError, or "unexpected error" for anything else (mailFailureTag
 * alone would return the raw message of any other error); <error code> is an error code such as EIO, or "error". No
 * line ever holds an address, a code or an account id: the privacy policy promises in 20 languages that the technical
 * log holds no e-mail addresses. A failed code e-mail is answered through mailApiError, so no error of a send ever
 * reaches the error handler, which logs unexpected errors whole.
 */
import fs from 'node:fs';
import path from 'node:path';
import { checkContactAddress, checkShownAddress, CONTACT_ADDRESS_DOMAINS, sameContactAddress } from '@shared/contact-address';
import type { Locale } from '@shared/i18n';
import {
  SITE_CONTACT_CODE_MINUTES,
  SITE_CONTACT_CODES_PER_DAY,
  SITE_CONTACT_CODES_PER_HOUR,
  SITE_CONTACT_MAX_RESENDS,
  SITE_CONTACT_MAX_TRIES,
  type ServerDownloadEmail,
  type ServerSiteContact,
  type ServerSiteContactResult,
} from '@shared/types';
import type { ApiError } from '../errors';
import { isSmtpError, mailApiError, mailFailureTag } from '../mail/errors';
import { siteContactChangedEmail, siteContactCodeEmail, type SiteContactChangedKind } from '../mail/templates';
import { safeEqualHex, sha256Hex } from '../security/kdf';
import { newResetCode } from '../security/resets';
import { SITE_DATA_DIR, type DownloadsMailer } from './downloads';
import { hostedOwnerGate } from './owner';
import {
  siteAlreadyOriginal,
  siteAlreadyPublished,
  siteBusy,
  siteCodeWrong,
  siteCodeWrongLast,
  siteExpired,
  siteFailed,
  siteNoPending,
  siteNoResendsLeft,
  siteSameAsNow,
  siteSendingOff,
  siteShownSameAsNow,
  siteShownUnavailable,
  siteTooManyCodes,
  siteTooManyCodesDay,
} from './site-errors';
import type { DownloadNotice, SiteContactChange, SiteContactController, SiteShownChange } from './types';

/** <dataDir>/site/contact.json: where the messages of the "Contact us" form arrive. */
export const CONTACT_ADDRESS_FILE = 'contact.json';
/** <dataDir>/site/shown-contact.json: the address written on the website (Owner settings, design B.4). */
export const SHOWN_ADDRESS_FILE = 'shown-contact.json';
/** The largest file of either kind that is read (as MAX_SMALL_FILE_BYTES of app-update.ts; the real file has about 150 bytes). */
export const MAX_CONTACT_FILE_BYTES = 64 * 1024;

const MINUTE_MS = 60_000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

/** The two addresses of the card: where the form's messages arrive, and the address written on the website. */
export type SiteContactKind = 'arrival' | 'shown';

/** The start of every log line of each kind (the store's fixed lines, design B.10). */
const LOG_PREFIX: Readonly<Record<SiteContactKind, string>> = { arrival: 'contact address', shown: 'website address' };

export interface SiteContactOptions {
  dataDir: string;
  /**
   * The website's ORIGINAL address: `contactRecipient()` of hosted/contact.ts (legal/settings.json `contactEmail`), the
   * address the release wrote into the pages; null = none. Written on the website while the owner shows no address of
   * his own, and the copy of every notice goes to it.
   */
  original: string | null;
  /**
   * True when the pages hold the original address, so that the page filter can write another one in its place
   * (`releaseInPages` of hosted/site-pages.ts, checked once at start). False (the default) = a change of the address
   * written on the website is refused with 409 'server.site.shownUnavailable', a saved one is kept and not used (the
   * original address is written on the website and the form follows it), and "Back to the original address" still
   * removes it.
   */
  shownAvailable?: boolean;
  /** The public origin of the server (env.publicUrl): named in the code e-mail. */
  publicUrl: string;
  /** False while the form is switched off (DIARY_CONTACT_FORM=off): the view says so. Default: on. */
  formEnabled?: boolean;
  /** The configured owner id ('' while unset), read on every check. */
  ownerId: () => string;
  accountExists: (id: string) => boolean;
  /** The Mail card's service: the code e-mails and the e-mails about a change. */
  mail: DownloadsMailer;
  /** Clock of the code's minutes, the limits and the time of a change (tests). */
  now?: () => number;
  /** Log line sink (default: stderr). It never gets an address, a code or an account id. */
  log?: (line: string) => void;
  /** The code generator (tests); default `newResetCode`. */
  newCode?: () => string;
  /** Tests: other limits (defaults: the SITE_CONTACT_* constants of shared/types.ts). Each at least 1. */
  codeMinutes?: number;
  maxTries?: number;
  maxResends?: number;
  perHour?: number;
  perDay?: number;
}

/** What contact.json and shown-contact.json hold. */
interface StoredContact {
  address: string;
  ownerUserId: string;
  changedAt: string;
}

/** The change that waits for its code (memory only): one per server, of either kind. */
interface WaitingChange {
  kind: SiteContactKind;
  address: string;
  code: string;
  /** Epoch ms: the code stops working then. */
  expiresAt: number;
  triesLeft: number;
  resendsLeft: number;
  /** The owner account that started it (D17: any session of that account may finish it). */
  accountId: string;
}

/** One of the two files, as it is held in memory. */
interface Slot {
  kind: SiteContactKind;
  file: string;
  /** The record of a parsed file, or null when it is damaged. */
  parse: (raw: unknown) => StoredContact | null;
  /** The address the owner confirmed (in force only while it belongs to the configured owner). */
  current: StoredContact | null;
  /** A file that could not be read is kept, not used, and shown to the owner. */
  unreadable: boolean;
}

/** The text of a small file written by the server; throws when it is bigger than MAX_CONTACT_FILE_BYTES. */
function readSmallFile(file: string): string {
  if (fs.statSync(file).size > MAX_CONTACT_FILE_BYTES) throw new Error('too big');
  return fs.readFileSync(file, 'utf8');
}

/** The record of a parsed file whose address passes `check`, or null when it is damaged (wrong shape, wrong types, an address that fails). */
function storedRecordOf(raw: unknown, check: (value: unknown) => { ok: true; address: string } | { ok: false }): StoredContact | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const record = raw as Record<string, unknown>;
  const checked = check(record.address);
  if (!checked.ok) return null;
  if (typeof record.ownerUserId !== 'string' || record.ownerUserId === '') return null;
  if (typeof record.changedAt !== 'string') return null;
  const at = Date.parse(record.changedAt);
  if (!Number.isFinite(at)) return null;
  return { address: checked.address, ownerUserId: record.ownerUserId, changedAt: new Date(at).toISOString() };
}

/** The record of a parsed contact.json, or null when it is damaged (wrong shape, wrong types, an address that fails the check). */
export function storedContactOf(raw: unknown): StoredContact | null {
  return storedRecordOf(raw, (value) => checkContactAddress(value));
}

/** The record of a parsed shown-contact.json, or null when it is damaged - its address must pass `checkShownAddress` (Gmail's username rule too). */
export function storedShownOf(raw: unknown): StoredContact | null {
  return storedRecordOf(raw, (value) => checkShownAddress(value));
}

/** The error code of a failed file operation for a log line (EIO, ENOSPC, ...): a fixed identifier, never a path. */
function errorCodeOf(e: unknown): string {
  const code = (e as { code?: unknown } | null)?.code;
  return typeof code === 'string' && /^[A-Z][A-Z0-9_]{0,39}$/.test(code) ? code : 'error';
}

/** The tag of a failed e-mail for a log line: the catalogue key and the SMTP code only - never the text of a failure. */
function failureTagOf(e: unknown): string {
  return isSmtpError(e) ? mailFailureTag(e) : 'unexpected error';
}

export function createSiteContactController(opts: SiteContactOptions): SiteContactController {
  const now = opts.now ?? Date.now;
  const log = opts.log ?? ((line: string) => console.error(`[diary-server] ${line}`));
  const say = (kind: SiteContactKind, line: string): void => {
    try {
      log(`${LOG_PREFIX[kind]}: ${line}`);
    } catch {
      /* a log that cannot be written is no reason to fail a request */
    }
  };
  const original = typeof opts.original === 'string' && opts.original.trim() !== '' ? opts.original.trim() : null;
  const shownAvailable = opts.shownAvailable === true;
  const formEnabled = opts.formEnabled !== false;
  const newCode = opts.newCode ?? newResetCode;
  const codeMs = Math.max(1, opts.codeMinutes ?? SITE_CONTACT_CODE_MINUTES) * MINUTE_MS;
  const codeMinutes = Math.round(codeMs / MINUTE_MS);
  const maxTries = Math.max(1, opts.maxTries ?? SITE_CONTACT_MAX_TRIES);
  const maxResends = Math.max(0, opts.maxResends ?? SITE_CONTACT_MAX_RESENDS);
  const perHour = Math.max(1, opts.perHour ?? SITE_CONTACT_CODES_PER_HOUR);
  const perDay = Math.max(1, opts.perDay ?? SITE_CONTACT_CODES_PER_DAY);
  const owner = hostedOwnerGate({ ownerId: opts.ownerId, accountExists: opts.accountExists, ...(opts.log ? { log: opts.log } : {}) }, now);
  const siteDataDir = path.join(path.resolve(opts.dataDir), SITE_DATA_DIR);

  const arrival: Slot = { kind: 'arrival', file: path.join(siteDataDir, CONTACT_ADDRESS_FILE), parse: storedContactOf, current: null, unreadable: false };
  const shown: Slot = { kind: 'shown', file: path.join(siteDataDir, SHOWN_ADDRESS_FILE), parse: storedShownOf, current: null, unreadable: false };
  const slots: Readonly<Record<SiteContactKind, Slot>> = { arrival, shown };

  /** A code e-mail is being handed to the mail server (one flag for both kinds, D16). */
  let busy = false;
  let pending: WaitingChange | null = null;
  /** A "change" whose code is being sent: "cancel" (or the release of its account) takes it back. */
  let inFlight: { accountId: string; kind: SiteContactKind } | null = null;
  /** When each code e-mail of the last 24 hours was handed to the mail server (epoch ms, oldest first; both kinds). */
  const sends: number[] = [];

  // The files ---------------------------------------------------------------------------------------------

  const load = (slot: Slot): void => {
    if (!fs.existsSync(slot.file)) return;
    let record: StoredContact | null = null;
    try {
      record = slot.parse(JSON.parse(readSmallFile(slot.file)));
    } catch {
      record = null;
    }
    if (!record) {
      slot.unreadable = true;
      say(slot.kind, 'file ignored (damaged)');
      return;
    }
    const configured = opts.ownerId();
    const otherOwner = !!configured && record.ownerUserId !== configured;
    if (otherOwner || !opts.accountExists(record.ownerUserId)) {
      try {
        fs.rmSync(slot.file, { force: true });
      } catch (e) {
        say(slot.kind, `could not be saved (${errorCodeOf(e)})`);
        return;
      }
      say(slot.kind, otherOwner ? 'file removed (other owner)' : 'file removed (the owner account no longer exists)');
      return;
    }
    slot.current = record;
    // On a server whose pages cannot show another address, the owner's address written on the website is kept and not
    // used (`shownAddress`), so its line must not say "in use" there.
    const keptOnly = slot.kind === 'shown' && !shownAvailable && !sameContactAddress(record.address, original);
    say(
      slot.kind,
      !configured
        ? 'file kept (no owner configured)'
        : keptOnly
          ? 'an address chosen by the owner is kept, not used (the pages cannot show it)'
          : 'an address chosen by the owner is in use',
    );
  };

  /** Writes a file atomically (a new temporary file with mode 0600, fsync, rename); throws when it fails. */
  const writeFile = (slot: Slot, record: StoredContact): void => {
    fs.mkdirSync(siteDataDir, { recursive: true });
    const tmp = `${slot.file}.tmp`;
    try {
      fs.rmSync(tmp, { force: true });
      const fd = fs.openSync(tmp, 'w', 0o600);
      try {
        fs.writeSync(fd, `${JSON.stringify(record, null, 2)}\n`, null, 'utf8');
        fs.fsyncSync(fd);
      } finally {
        fs.closeSync(fd);
      }
      fs.renameSync(tmp, slot.file);
    } catch (e) {
      try {
        fs.rmSync(tmp, { force: true });
      } catch {
        /* best effort: the next write removes it first */
      }
      throw e;
    }
    try {
      fs.chmodSync(slot.file, 0o600);
    } catch {
      /* Windows development machines: permissions are ACLs there */
    }
  };

  load(arrival);
  load(shown);

  // The state ---------------------------------------------------------------------------------------------

  /** The owner's record of a kind while it belongs to the configured owner. */
  const ownOf = (slot: Slot): StoredContact | null => (slot.current && slot.current.ownerUserId === opts.ownerId() ? slot.current : null);
  /**
   * The owner's address written on the website, unless it is the original address itself - and only while the pages
   * can show it (`shownAvailable`). On a server whose pages cannot take another address the owner's record is kept and
   * not used: the pages, the view (`published`) and the form's recipient all say the original address, and "Back to the
   * original address" removes the record (B.8; the view keeps its time in `shownChangedAt` so that the card offers it).
   */
  const shownAddress = (): string | null => {
    const own = shownAvailable ? ownOf(shown) : null;
    return own && !sameContactAddress(own.address, original) ? own.address : null;
  };
  /** The address written on the website now (`ServerSiteContact.published`). */
  const published = (): string | null => shownAddress() ?? original;
  const recipient = (): string | null => ownOf(arrival)?.address ?? published();
  /** The waiting change of the configured owner's account (expired or not); a change of another account is none. */
  const waitingChange = (): WaitingChange | null => (pending && pending.accountId === opts.ownerId() ? pending : null);
  /** Something a "back" of this kind can undo: an address of the owner's in force, or a damaged file. */
  const somethingToUndo = (slot: Slot): boolean => ownOf(slot) !== null || slot.unreadable;
  /**
   * "Back to the original address" with nothing to undo: the website already shows it - or, on a server whose pages
   * cannot take another address, that this part is off (design F.1: both of its routes answer so there). With a file
   * to remove, "back" works there too (B.8).
   */
  const nothingShownToUndo = (): ApiError => (shownAvailable ? siteAlreadyOriginal() : siteShownUnavailable());

  /** The refusal of the hourly or the 24-hour limit, or null. When both are reached, the one that ends later answers. */
  const limitError = (): ApiError | null => {
    const t = now();
    while (sends.length && t - sends[0] >= DAY_MS) sends.shift();
    const lastHour = sends.filter((at) => t - at < HOUR_MS);
    const hourWait = lastHour.length >= perHour ? lastHour[lastHour.length - perHour] + HOUR_MS - t : 0;
    const dayWait = sends.length >= perDay ? sends[sends.length - perDay] + DAY_MS - t : 0;
    if (dayWait > hourWait) return siteTooManyCodesDay(perDay, dayWait);
    if (hourWait > 0) return siteTooManyCodes(perHour, hourWait);
    return null;
  };

  const view = (ownerEmail: string): ServerSiteContact => {
    const own = ownOf(arrival);
    const ownShown = shownAddress() !== null ? ownOf(shown) : null;
    // The owner's record kept and not used, on a server whose pages cannot show it: only its time is in the view.
    const saved = shownAvailable ? null : ownOf(shown);
    const keptShown = saved && !sameContactAddress(saved.address, original) ? saved : null;
    const written = ownShown ? ownShown.address : original;
    const waiting = waitingChange();
    const live = waiting && now() < waiting.expiresAt ? waiting : null;
    return {
      inUse: own ? own.address : written,
      source: own ? 'owner' : written ? 'published' : 'none',
      published: written,
      original,
      shownSource: ownShown ? 'owner' : original ? 'original' : 'none',
      changedAt: own ? own.changedAt : null,
      shownChangedAt: ownShown ? ownShown.changedAt : keptShown ? keptShown.changedAt : null,
      savedUnreadable: arrival.unreadable,
      shownUnreadable: shown.unreadable,
      shownAvailable,
      pending: live ? { kind: live.kind, address: live.address, expiresAt: new Date(live.expiresAt).toISOString(), resendsLeft: live.resendsLeft } : null,
      email: !opts.mail.ready() ? 'notConfigured' : ownerEmail ? 'ready' : 'noAddress',
      formEnabled,
      domains: [...CONTACT_ADDRESS_DOMAINS],
    };
  };

  // The e-mails -------------------------------------------------------------------------------------------

  /** Hands one code e-mail of a kind to the mail server, counted for the limits whatever the mail server says. */
  const sendCode = async (kind: SiteContactKind, to: string, code: string, locale: Locale): Promise<void> => {
    busy = true;
    try {
      sends.push(now());
      await opts.mail.send(siteContactCodeEmail(locale, { to, code, url: opts.publicUrl, minutes: codeMinutes, kind }));
    } catch (e) {
      say(kind, `code not sent (${failureTagOf(e)})`);
      throw mailApiError(e);
    } finally {
      busy = false;
    }
  };

  /** The e-mail about a change that took effect: to the account address, and a copy to the website's original address. */
  const notify = async (kind: SiteContactChangedKind, address: string, notice: DownloadNotice, at: number): Promise<ServerDownloadEmail> => {
    const logKind: SiteContactKind = kind === 'shown' || kind === 'shownBack' ? 'shown' : 'arrival';
    if (!opts.mail.ready()) return 'notConfigured';
    const input = { firstName: notice.firstName, address, kind, at: new Date(at).toISOString() };
    let outcome: ServerDownloadEmail = 'noAddress';
    if (notice.to) {
      try {
        await opts.mail.send(siteContactChangedEmail(notice.locale, { ...input, to: notice.to }));
        outcome = 'sent';
      } catch (e) {
        say(logKind, `the e-mail about it was not sent (${failureTagOf(e)})`);
        outcome = 'failed';
      }
    }
    // The original mailbox, which nobody can change at run time (D12, changed); one message when it is the account address.
    if (original && !sameContactAddress(notice.to, original)) {
      try {
        await opts.mail.send(siteContactChangedEmail(notice.locale, { ...input, to: original }));
      } catch (e) {
        say(logKind, `the copy of the e-mail about it was not sent (${failureTagOf(e)})`);
      }
    }
    return outcome;
  };

  // The steps ---------------------------------------------------------------------------------------------

  /** Takes an expired waiting change out; true when it was expired. */
  const endIfExpired = (waiting: WaitingChange): boolean => {
    if (now() < waiting.expiresAt) return false;
    if (pending === waiting) pending = null;
    say(waiting.kind, 'change ended (expired)');
    return true;
  };

  /**
   * "Set the form back to the website's address" (arrival) or "Back to the original address" (shown) - also the reset
   * path of each "change" (`typed`: the default address of that part was typed): after the password, synchronously
   * until the file is gone; a waiting change of either kind ends in the same step.
   */
  const goBack = async (kind: SiteContactKind, actorId: string, notice: DownloadNotice, typed: boolean): Promise<ServerSiteContactResult> => {
    owner.assert(actorId);
    if (busy) throw siteBusy();
    const slot = slots[kind];
    if (!somethingToUndo(slot)) {
      if (kind === 'shown') throw typed ? siteShownSameAsNow() : nothingShownToUndo();
      throw typed ? siteSameAsNow() : siteAlreadyPublished();
    }
    try {
      fs.rmSync(slot.file, { force: true });
    } catch (e) {
      say(kind, `could not be saved (${errorCodeOf(e)})`);
      throw siteFailed();
    }
    slot.current = null;
    slot.unreadable = false;
    pending = null;
    const at = now();
    if (kind === 'shown') {
      say('shown', 'back to the original address');
      return { contact: view(notice.to), email: await notify('shownBack', original ?? '', notice, at) };
    }
    say('arrival', 'back to the published address');
    return { contact: view(notice.to), email: await notify('published', published() ?? '', notice, at) };
  };

  /**
   * After the password: e-mails a code of `kind` to `address` and starts the one waiting change. A new change ends a
   * waiting one of either kind at once: its code no longer works.
   */
  const startChange = async (kind: SiteContactKind, address: string, actorId: string, notice: DownloadNotice): Promise<ServerSiteContactResult> => {
    pending = null;
    const flight = { accountId: actorId, kind };
    inFlight = flight;
    const code = newCode();
    let wanted = false;
    try {
      await sendCode(kind, address, code, notice.locale);
    } finally {
      wanted = inFlight === flight;
      if (wanted) inFlight = null;
    }
    say(kind, 'code sent');
    // Cancelled (or its account deleted) while the code was on its way: nothing waits.
    if (!wanted) throw siteNoPending();
    owner.assert(actorId);
    pending = { kind, address, code, expiresAt: now() + codeMs, triesLeft: maxTries, resendsLeft: maxResends, accountId: actorId };
    return { contact: view(notice.to), email: null };
  };

  const checkChange = (address: string): SiteContactChange => {
    if (sameContactAddress(address, recipient())) throw siteSameAsNow();
    // The address written on the website now: "back", without a code (the form's default).
    const written = published();
    if (written && sameContactAddress(address, written)) {
      if (busy) throw siteBusy();
      return { address: written, toPublished: true };
    }
    if (!opts.mail.ready()) throw siteSendingOff();
    if (busy) throw siteBusy();
    const limit = limitError();
    if (limit) throw limit;
    return { address, toPublished: false };
  };

  const checkShownChange = (address: string): SiteShownChange => {
    // The pages cannot take another address (design B.5 step 2).
    if (!shownAvailable) throw siteShownUnavailable();
    // The original address: "Back to the original address", without a code and without e-mail sending (step 3).
    if (original && sameContactAddress(address, original)) {
      if (!somethingToUndo(shown)) throw siteShownSameAsNow();
      if (busy) throw siteBusy();
      return { address: original, toOriginal: true };
    }
    // The address the website shows now (step 4), then sending, busy and the limits (steps 5 and 6).
    if (sameContactAddress(address, shownAddress())) throw siteShownSameAsNow();
    if (!opts.mail.ready()) throw siteSendingOff();
    if (busy) throw siteBusy();
    const limit = limitError();
    if (limit) throw limit;
    return { address, toOriginal: false };
  };

  return {
    recipient,
    shownAddress,
    view,
    checkChange,
    checkShownChange,

    async change(change: SiteContactChange, actorId: string, notice: DownloadNotice): Promise<ServerSiteContactResult> {
      if (change.toPublished) return goBack('arrival', actorId, notice, true);
      // After the password, synchronously: the owner, and every cheap check again (another session may have acted).
      owner.assert(actorId);
      const again = checkChange(change.address);
      if (again.toPublished) return goBack('arrival', actorId, notice, true);
      return startChange('arrival', again.address, actorId, notice);
    },

    async changeShown(change: SiteShownChange, actorId: string, notice: DownloadNotice): Promise<ServerSiteContactResult> {
      if (change.toOriginal) return goBack('shown', actorId, notice, true);
      owner.assert(actorId);
      const again = checkShownChange(change.address);
      if (again.toOriginal) return goBack('shown', actorId, notice, true);
      return startChange('shown', again.address, actorId, notice);
    },

    async resend(notice: DownloadNotice): Promise<ServerSiteContactResult> {
      if (busy) throw siteBusy();
      const waiting = waitingChange();
      if (!waiting) throw siteNoPending();
      if (endIfExpired(waiting)) throw siteExpired();
      if (waiting.resendsLeft <= 0) throw siteNoResendsLeft();
      if (!opts.mail.ready()) throw siteSendingOff();
      const limit = limitError();
      if (limit) throw limit;
      // The SAME code: whichever of the e-mails the owner opens, the code is right. A failure leaves the change as it was.
      await sendCode(waiting.kind, waiting.address, waiting.code, notice.locale);
      say(waiting.kind, 'code sent again');
      // Cancelled or ended meanwhile: nothing restarts.
      if (pending !== waiting) throw siteNoPending();
      waiting.expiresAt = now() + codeMs;
      waiting.resendsLeft -= 1;
      return { contact: view(notice.to), email: null };
    },

    async confirm(code: string, actorId: string, notice: DownloadNotice): Promise<ServerSiteContactResult> {
      // Synchronous until the file is written: a second confirm finds nothing waiting.
      if (busy) throw siteBusy();
      const waiting = waitingChange();
      if (!waiting) throw siteNoPending();
      if (endIfExpired(waiting)) throw siteExpired();
      if (!safeEqualHex(sha256Hex(code), sha256Hex(waiting.code))) {
        waiting.triesLeft -= 1;
        if (waiting.triesLeft <= 0) {
          pending = null;
          say(waiting.kind, 'change ended (too many wrong codes)');
          throw siteCodeWrongLast(maxTries);
        }
        say(waiting.kind, 'code refused');
        throw siteCodeWrong(waiting.triesLeft);
      }
      // The right code: out of `pending` first, then the owner once more (403 when it changed meanwhile).
      pending = null;
      owner.assert(waiting.accountId);
      owner.assert(actorId);
      const slot = slots[waiting.kind];
      const record: StoredContact = { address: waiting.address, ownerUserId: waiting.accountId, changedAt: new Date(now()).toISOString() };
      try {
        writeFile(slot, record);
      } catch (e) {
        // Nothing changed: the waiting change is back, so "confirm" can be tried again.
        pending = waiting;
        say(waiting.kind, `could not be saved (${errorCodeOf(e)})`);
        throw siteFailed();
      }
      slot.current = record;
      slot.unreadable = false;
      say(waiting.kind, 'changed');
      if (waiting.kind === 'shown') {
        // The owner's own arrival address stays - unless it is the address now written on the website: it has become
        // the default (design B.6 rule 3). Memory first: the form's messages go to that address whatever the disk does.
        const own = ownOf(arrival);
        if (own && sameContactAddress(own.address, record.address)) {
          arrival.current = null;
          try {
            fs.rmSync(arrival.file, { force: true });
          } catch (e) {
            say('arrival', `could not be saved (${errorCodeOf(e)})`);
          }
        }
      }
      const email = await notify(waiting.kind === 'shown' ? 'shown' : 'own', record.address, notice, Date.parse(record.changedAt));
      return { contact: view(notice.to), email };
    },

    cancel(ownerEmail: string): ServerSiteContactResult {
      // No password and no `busy` check: the owner's way to stop, from any device, a change he did not start.
      const kind = pending?.kind ?? inFlight?.kind ?? null;
      if (kind) {
        pending = null;
        inFlight = null;
        say(kind, 'change cancelled');
      }
      return { contact: view(ownerEmail), email: null };
    },

    checkReset(): void {
      if (!somethingToUndo(arrival)) throw siteAlreadyPublished();
      if (busy) throw siteBusy();
    },

    reset(actorId: string, notice: DownloadNotice): Promise<ServerSiteContactResult> {
      return goBack('arrival', actorId, notice, false);
    },

    checkShownReset(): void {
      if (!somethingToUndo(shown)) throw nothingShownToUndo();
      if (busy) throw siteBusy();
    },

    resetShown(actorId: string, notice: DownloadNotice): Promise<ServerSiteContactResult> {
      return goBack('shown', actorId, notice, false);
    },

    releaseOwner(userId: string): boolean {
      const released: Record<SiteContactKind, boolean> = { arrival: false, shown: false };
      if (pending && pending.accountId === userId) {
        released[pending.kind] = true;
        pending = null;
      }
      if (inFlight && inFlight.accountId === userId) {
        released[inFlight.kind] = true;
        inFlight = null;
      }
      for (const slot of [arrival, shown]) {
        const ownFile = slot.current !== null && slot.current.ownerUserId === userId;
        // A damaged file cannot say whose it is: it goes when the configured owner is the deleted account.
        const ownerUnreadable = slot.unreadable && userId !== '' && userId === opts.ownerId();
        if (!ownFile && !ownerUnreadable) continue;
        // Memory first: the default is used from now on, whatever the disk does.
        slot.current = null;
        slot.unreadable = false;
        released[slot.kind] = true;
        try {
          fs.rmSync(slot.file, { force: true });
        } catch (e) {
          // The next start removes it anyway: its account no longer exists.
          say(slot.kind, `could not be saved (${errorCodeOf(e)})`);
        }
      }
      if (released.arrival) say('arrival', 'released (the owner account was deleted)');
      if (released.shown) say('shown', 'released (the owner account was deleted)');
      return released.arrival || released.shown;
    },
  };
}
