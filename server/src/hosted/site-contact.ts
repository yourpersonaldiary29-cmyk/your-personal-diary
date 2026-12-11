/**
 * Where the messages of the website's "Contact us" form arrive (docs/server-tasks/SITE-CARD.md): an address the
 * owner chose in his Website card, or - by default - the published address, `contactEmail` of legal/settings.json,
 * which the site, the legal pages and the store texts print. Only where the form's messages ARRIVE changes here; the
 * printed address changes only with a release. Built only by the hosted composition (hosted.ts), before the contact
 * form, which reads `recipient()` once per message (hosted/contact.ts - this file never imports it); the routes are
 * routes/server-site.ts. The desktop sidecar and the Android core never load this file.
 *
 * The file - one, on the data volume, next to the files of the Downloads page:
 *   <dataDir>/site/contact.json   { "address": "<address>", "ownerUserId": "<account id>", "changedAt": "<ISO time>" }
 * No file means the published address. "Back to the website's address" removes the file; no other shape is ever
 * written. A change is written as hosted/admin-token.ts writes its token: a new temporary file `contact.json.tmp` with
 * mode 0600, fsync, rename. The `.tmp` ending keeps that temporary file out of a server archive, while contact.json
 * itself goes in (hosted/archive.ts). A write that fails changes nothing, on disk or in memory: the answer is 500
 * 'server.site.failed', the log line holds only the error code, and a waiting change stays, so that "confirm" can be
 * tried again. Only file-system calls that the Android facade has are used (mobile/test/vfs/server-usage.test.ts scans
 * this file too), and nothing Node-only is imported.
 *
 * The file is read once at start (with a size limit, as hosted/app-update.ts reads its small files) and kept in
 * memory; nothing reads the disk per message or per request:
 *   - missing: the published address is used (no log line);
 *   - damaged (not JSON, a wrong type, an address that fails checkContactAddress): KEPT and not used. The view says
 *     `savedUnreadable`, so the owner sees it, and his next change or "back" replaces or removes it;
 *   - written for another account than DIARY_OWNER_ID, or for an account that no longer exists: removed (the rule
 *     the mail settings follow in hosted.ts);
 *   - DIARY_OWNER_ID not set: kept and not used; it is used again once the variable names its owner;
 *   - the owner's: used, and one log line says that an address chosen by the owner is in use, so that a restored
 *     snapshot or archive never brings an old address back without a trace.
 * `recipient()` gives the owner's address only while its `ownerUserId` is the configured owner (one comparison per
 * message), and the published one otherwise. Deleting an account (releaseDeletedOwner of routes/server.ts, after the
 * account's own deletion and after the operator's) releases the address only when that account is its owner. Any
 * other deletion changes nothing: registration is open on the public server, so any stranger can delete an account.
 *
 * A new address takes effect only after a code (decision D5 of the design). The code is made by `newResetCode()` (6
 * digits), e-mailed to the NEW address, and kept in this closure only: never in an answer, a log line, a file or the
 * message of an error. It is compared in constant time and works 30 minutes; 5 wrong codes end the waiting change.
 * "Send the code again" sends the SAME code again and restarts its 30 minutes, at most 3 times, and gives no tries
 * back. At most 5 code e-mails an hour and 10 in 24 hours for the whole server (first sends and resends together),
 * each counted when it is handed to the mail server, also when that fails. A new change ends a waiting one at once.
 * The waiting change belongs to the owner ACCOUNT, not to a sign-in (D17): every session of the owner may confirm it,
 * send its code again or cancel it. A restart forgets it: the owner starts again.
 *
 * Why there is no counter of wrong codes beyond the 5 tries (do not add one: it would only lock the owner out). Only
 * someone who received a code can confirm it, so guessing helps only a holder of the owner's password who wants the
 * form to point at a mailbox he cannot read. With 5 tries per waiting change and 5 code e-mails an hour he gets at
 * most 25 guesses an hour against 1,000,000 values, and every new waiting change needs the password and sends an
 * e-mail that the target mailbox sees. The limits live in memory, but a restart is not in his hands: deploy/hosted/
 * fly.toml keeps the machine running, and the owner's disk restart is allowed only while a disk change waits
 * (routes/server-disk.ts).
 * Why the code is kept in memory as it is, and not only as a hash: a SHA-256 of 6 digits is reversed by trying all
 * the million values in milliseconds, salted or not, so a hash in memory would protect nothing - and the code itself
 * is what lets "send again" send the same code.
 *
 * One code e-mail at a time (D16). `busy` is set, synchronously, when a code is about to be handed to the mail server,
 * and cleared when the mail server has answered (each SMTP step may wait 20 seconds). Meanwhile "change", "send
 * again", "confirm" and "back" answer 429 'server.site.busy'; "cancel" and the view always answer. "Change" checks
 * the address in use, the sending, `busy` and the limits among its cheap checks (before the password), and checks
 * them again, together with the owner, synchronously after the password. A new waiting change is stored only after
 * its code was handed to the mail server and the owner was checked once more: a failed send leaves none, and a change
 * cancelled while its code was being sent is not stored. "Confirm" takes the waiting change out (or counts the wrong
 * code) before anything is awaited, and checks the owner again before it writes, so two confirms at once make one
 * change. "Back" ends a waiting change in the same step.
 *
 * After a change took effect, and after "back": one e-mail to the owner's ACCOUNT address, in his language, naming
 * the address now in use on a line of its own, and a COPY to the published address when there is one and it is not
 * the account address itself (then one message only). The answer carries the outcome of the e-mail to the account
 * address (ServerDownloadEmail, as the Downloads part answers it); an e-mail that fails is logged and never undoes the
 * change. No e-mail goes to an address the owner chose before.
 *
 * A risk this card does not close (section 5 of the design; decision 5 of the main session): the Mail card can still
 * be changed without a trace (PUT /api/server/mail of routes/server.ts, `update` of mail/service.ts). Someone who has
 * the owner's password can point the sending at his own SMTP server, which then drops every code and every e-mail of
 * this card, and send the form's messages wherever he wants without the owner being told. A log line and an e-mail
 * for every change of the Mail card come in the NEXT release (together with a warning in the Mail card when its
 * server is not Gmail), not in this one.
 *
 * The log (security finding 6 of the design review): a fixed set of lines, each starting with "contact address:" -
 *   "code sent", "code sent again", "code not sent (<tag>)", "code refused", "change ended (too many wrong codes)",
 *   "change ended (expired)", "changed", "back to the published address", "change cancelled",
 *   "file ignored (damaged)", "file kept (no owner configured)", "file removed (other owner)",
 *   "file removed (the owner account no longer exists)", "released (the owner account was deleted)",
 *   "an address chosen by the owner is in use", "could not be saved (<error code>)" (also when the file could not be
 *   removed), "the e-mail about it was not sent (<tag>)", "the copy of the e-mail about it was not sent (<tag>)".
 * <tag> is the catalogue key and the SMTP code of an SmtpError, or "unexpected error" for anything else (mailFailureTag
 * alone would return the raw message of any other error); <error code> is an error code such as EIO, or "error". No
 * line ever holds an address, a code or an account id: the privacy policy promises in 20 languages that the technical
 * log holds no e-mail addresses. A failed code e-mail is answered through mailApiError, so no error of a send ever
 * reaches the error handler, which logs unexpected errors whole.
 */
import fs from 'node:fs';
import path from 'node:path';
import { checkContactAddress, CONTACT_ADDRESS_DOMAINS, sameContactAddress } from '@shared/contact-address';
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
  siteTooManyCodes,
  siteTooManyCodesDay,
} from './site-errors';
import type { DownloadNotice, SiteContactChange, SiteContactController } from './types';

/** <dataDir>/site/contact.json */
export const CONTACT_ADDRESS_FILE = 'contact.json';
/** The largest contact.json that is read (as MAX_SMALL_FILE_BYTES of app-update.ts; the real file has about 150 bytes). */
export const MAX_CONTACT_FILE_BYTES = 64 * 1024;

const MINUTE_MS = 60_000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

export interface SiteContactOptions {
  dataDir: string;
  /** The published address: `contactRecipient()` of hosted/contact.ts (legal/settings.json `contactEmail`); null = none. */
  published: string | null;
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

/** What contact.json holds. */
interface StoredContact {
  address: string;
  ownerUserId: string;
  changedAt: string;
}

/** The change that waits for its code (memory only). */
interface WaitingChange {
  address: string;
  code: string;
  /** Epoch ms: the code stops working then. */
  expiresAt: number;
  triesLeft: number;
  resendsLeft: number;
  /** The owner account that started it (D17: any session of that account may finish it). */
  accountId: string;
}

/** The text of a small file written by the server; throws when it is bigger than MAX_CONTACT_FILE_BYTES. */
function readSmallFile(file: string): string {
  if (fs.statSync(file).size > MAX_CONTACT_FILE_BYTES) throw new Error('too big');
  return fs.readFileSync(file, 'utf8');
}

/** The record of a parsed contact.json, or null when it is damaged (wrong shape, wrong types, an address that fails the check). */
export function storedContactOf(raw: unknown): StoredContact | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const record = raw as Record<string, unknown>;
  const checked = checkContactAddress(record.address);
  if (!checked.ok) return null;
  if (typeof record.ownerUserId !== 'string' || record.ownerUserId === '') return null;
  if (typeof record.changedAt !== 'string') return null;
  const at = Date.parse(record.changedAt);
  if (!Number.isFinite(at)) return null;
  return { address: checked.address, ownerUserId: record.ownerUserId, changedAt: new Date(at).toISOString() };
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
  const say = (line: string): void => {
    try {
      log(`contact address: ${line}`);
    } catch {
      /* a log that cannot be written is no reason to fail a request */
    }
  };
  const published = typeof opts.published === 'string' && opts.published.trim() !== '' ? opts.published.trim() : null;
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
  const file = path.join(siteDataDir, CONTACT_ADDRESS_FILE);

  /** The address the owner confirmed (in force only while it belongs to the configured owner). */
  let current: StoredContact | null = null;
  /** A contact.json that could not be read is kept, not used, and shown to the owner. */
  let savedUnreadable = false;
  /** A code e-mail is being handed to the mail server. */
  let busy = false;
  let pending: WaitingChange | null = null;
  /** A "change" whose code is being sent: "cancel" (or the release of its account) takes it back. */
  let inFlight: { accountId: string } | null = null;
  /** When each code e-mail of the last 24 hours was handed to the mail server (epoch ms, oldest first). */
  const sends: number[] = [];

  // The file ----------------------------------------------------------------------------------------------

  const load = (): void => {
    if (!fs.existsSync(file)) return;
    let record: StoredContact | null = null;
    try {
      record = storedContactOf(JSON.parse(readSmallFile(file)));
    } catch {
      record = null;
    }
    if (!record) {
      savedUnreadable = true;
      say('file ignored (damaged)');
      return;
    }
    const configured = opts.ownerId();
    const otherOwner = !!configured && record.ownerUserId !== configured;
    if (otherOwner || !opts.accountExists(record.ownerUserId)) {
      try {
        fs.rmSync(file, { force: true });
      } catch (e) {
        say(`could not be saved (${errorCodeOf(e)})`);
        return;
      }
      say(otherOwner ? 'file removed (other owner)' : 'file removed (the owner account no longer exists)');
      return;
    }
    current = record;
    say(configured ? 'an address chosen by the owner is in use' : 'file kept (no owner configured)');
  };

  /** Writes contact.json atomically (a new temporary file with mode 0600, fsync, rename); throws when it fails. */
  const writeFile = (record: StoredContact): void => {
    fs.mkdirSync(siteDataDir, { recursive: true });
    const tmp = `${file}.tmp`;
    try {
      fs.rmSync(tmp, { force: true });
      const fd = fs.openSync(tmp, 'w', 0o600);
      try {
        fs.writeSync(fd, `${JSON.stringify(record, null, 2)}\n`, null, 'utf8');
        fs.fsyncSync(fd);
      } finally {
        fs.closeSync(fd);
      }
      fs.renameSync(tmp, file);
    } catch (e) {
      try {
        fs.rmSync(tmp, { force: true });
      } catch {
        /* best effort: the next write removes it first */
      }
      throw e;
    }
    try {
      fs.chmodSync(file, 0o600);
    } catch {
      /* Windows development machines: permissions are ACLs there */
    }
  };

  load();

  // The state ---------------------------------------------------------------------------------------------

  /** The owner's address while it belongs to the configured owner. */
  const ownAddress = (): StoredContact | null => (current && current.ownerUserId === opts.ownerId() ? current : null);
  const recipient = (): string | null => ownAddress()?.address ?? published;
  /** The waiting change of the configured owner's account (expired or not); a change of another account is none. */
  const waitingChange = (): WaitingChange | null => (pending && pending.accountId === opts.ownerId() ? pending : null);
  /** Something "back" can undo: an address of the owner's in force, or a damaged file. */
  const somethingToUndo = (): boolean => ownAddress() !== null || savedUnreadable;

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
    const own = ownAddress();
    const waiting = waitingChange();
    const live = waiting && now() < waiting.expiresAt ? waiting : null;
    return {
      inUse: own ? own.address : published,
      source: own ? 'owner' : published ? 'published' : 'none',
      published,
      changedAt: own ? own.changedAt : null,
      savedUnreadable,
      pending: live ? { address: live.address, expiresAt: new Date(live.expiresAt).toISOString(), resendsLeft: live.resendsLeft } : null,
      email: !opts.mail.ready() ? 'notConfigured' : ownerEmail ? 'ready' : 'noAddress',
      formEnabled,
      domains: [...CONTACT_ADDRESS_DOMAINS],
    };
  };

  // The e-mails -------------------------------------------------------------------------------------------

  /** Hands one code e-mail to the mail server, counted for the limits whatever the mail server says. */
  const sendCode = async (to: string, code: string, locale: Locale): Promise<void> => {
    busy = true;
    try {
      sends.push(now());
      await opts.mail.send(siteContactCodeEmail(locale, { to, code, url: opts.publicUrl, minutes: codeMinutes }));
    } catch (e) {
      say(`code not sent (${failureTagOf(e)})`);
      throw mailApiError(e);
    } finally {
      busy = false;
    }
  };

  /** The e-mail about a change that took effect: to the account address, and a copy to the published address. */
  const notify = async (kind: SiteContactChangedKind, address: string, notice: DownloadNotice, at: number): Promise<ServerDownloadEmail> => {
    if (!opts.mail.ready()) return 'notConfigured';
    const input = { firstName: notice.firstName, address, kind, at: new Date(at).toISOString() };
    let outcome: ServerDownloadEmail = 'noAddress';
    if (notice.to) {
      try {
        await opts.mail.send(siteContactChangedEmail(notice.locale, { ...input, to: notice.to }));
        outcome = 'sent';
      } catch (e) {
        say(`the e-mail about it was not sent (${failureTagOf(e)})`);
        outcome = 'failed';
      }
    }
    // The published mailbox, which the owner keeps reading anyway (D3); one message when it is the account address.
    if (published && !sameContactAddress(notice.to, published)) {
      try {
        await opts.mail.send(siteContactChangedEmail(notice.locale, { ...input, to: published }));
      } catch (e) {
        say(`the copy of the e-mail about it was not sent (${failureTagOf(e)})`);
      }
    }
    return outcome;
  };

  // The steps ---------------------------------------------------------------------------------------------

  /** Takes an expired waiting change out; true when it was expired. */
  const endIfExpired = (waiting: WaitingChange): boolean => {
    if (now() < waiting.expiresAt) return false;
    if (pending === waiting) pending = null;
    say('change ended (expired)');
    return true;
  };

  /**
   * "Back to the website's address" - also the reset path of "change" (`typed`: the published address was typed):
   * after the password, synchronously until the file is gone; a waiting change ends in the same step.
   */
  const goBack = async (actorId: string, notice: DownloadNotice, typed: boolean): Promise<ServerSiteContactResult> => {
    owner.assert(actorId);
    if (busy) throw siteBusy();
    if (!somethingToUndo()) throw typed ? siteSameAsNow() : siteAlreadyPublished();
    try {
      fs.rmSync(file, { force: true });
    } catch (e) {
      say(`could not be saved (${errorCodeOf(e)})`);
      throw siteFailed();
    }
    current = null;
    savedUnreadable = false;
    pending = null;
    const at = now();
    say('back to the published address');
    const email = await notify('published', published ?? '', notice, at);
    return { contact: view(notice.to), email };
  };

  const checkChange = (address: string): SiteContactChange => {
    if (sameContactAddress(address, recipient())) throw siteSameAsNow();
    // The published address itself: "back", without a code (the release's own address).
    if (published && sameContactAddress(address, published)) {
      if (busy) throw siteBusy();
      return { address: published, toPublished: true };
    }
    if (!opts.mail.ready()) throw siteSendingOff();
    if (busy) throw siteBusy();
    const limit = limitError();
    if (limit) throw limit;
    return { address, toPublished: false };
  };

  return {
    recipient,
    view,
    checkChange,

    async change(change: SiteContactChange, actorId: string, notice: DownloadNotice): Promise<ServerSiteContactResult> {
      if (change.toPublished) return goBack(actorId, notice, true);
      // After the password, synchronously: the owner, and every cheap check again (another session may have acted).
      owner.assert(actorId);
      const again = checkChange(change.address);
      if (again.toPublished) return goBack(actorId, notice, true);
      // A new change ends a waiting one at once: its code no longer works.
      pending = null;
      const flight = { accountId: actorId };
      inFlight = flight;
      const code = newCode();
      let wanted = false;
      try {
        await sendCode(again.address, code, notice.locale);
      } finally {
        wanted = inFlight === flight;
        if (wanted) inFlight = null;
      }
      say('code sent');
      // Cancelled (or its account deleted) while the code was on its way: nothing waits.
      if (!wanted) throw siteNoPending();
      owner.assert(actorId);
      pending = { address: again.address, code, expiresAt: now() + codeMs, triesLeft: maxTries, resendsLeft: maxResends, accountId: actorId };
      return { contact: view(notice.to), email: null };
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
      await sendCode(waiting.address, waiting.code, notice.locale);
      say('code sent again');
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
          say('change ended (too many wrong codes)');
          throw siteCodeWrongLast(maxTries);
        }
        say('code refused');
        throw siteCodeWrong(waiting.triesLeft);
      }
      // The right code: out of `pending` first, then the owner once more (403 when it changed meanwhile).
      pending = null;
      owner.assert(waiting.accountId);
      owner.assert(actorId);
      const record: StoredContact = { address: waiting.address, ownerUserId: waiting.accountId, changedAt: new Date(now()).toISOString() };
      try {
        writeFile(record);
      } catch (e) {
        // Nothing changed: the waiting change is back, so "confirm" can be tried again.
        pending = waiting;
        say(`could not be saved (${errorCodeOf(e)})`);
        throw siteFailed();
      }
      current = record;
      savedUnreadable = false;
      say('changed');
      const email = await notify('own', record.address, notice, Date.parse(record.changedAt));
      return { contact: view(notice.to), email };
    },

    cancel(ownerEmail: string): ServerSiteContactResult {
      // No password and no `busy` check: the owner's way to stop, from any device, a change he did not start.
      if (pending || inFlight) {
        pending = null;
        inFlight = null;
        say('change cancelled');
      }
      return { contact: view(ownerEmail), email: null };
    },

    checkReset(): void {
      if (!somethingToUndo()) throw siteAlreadyPublished();
      if (busy) throw siteBusy();
    },

    reset(actorId: string, notice: DownloadNotice): Promise<ServerSiteContactResult> {
      return goBack(actorId, notice, false);
    },

    releaseOwner(userId: string): boolean {
      let released = false;
      if (pending && pending.accountId === userId) {
        pending = null;
        released = true;
      }
      if (inFlight && inFlight.accountId === userId) {
        inFlight = null;
        released = true;
      }
      const ownFile = current !== null && current.ownerUserId === userId;
      // A damaged file cannot say whose it is: it goes when the configured owner is the deleted account.
      const ownerUnreadable = savedUnreadable && userId !== '' && userId === opts.ownerId();
      if (ownFile || ownerUnreadable) {
        // Memory first: the form uses the published address from now on, whatever the disk does.
        current = null;
        savedUnreadable = false;
        released = true;
        try {
          fs.rmSync(file, { force: true });
        } catch (e) {
          // The next start removes it anyway: its account no longer exists.
          say(`could not be saved (${errorCodeOf(e)})`);
        }
      }
      if (released) say('released (the owner account was deleted)');
      return released;
    },
  };
}
