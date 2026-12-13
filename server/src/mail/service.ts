/**
 * Sending e-mail (password reset): the owner's SMTP settings + delivery.
 *
 * Owner-only, exactly like remote access (security/owner.ts): the settings belong to the owner of
 * this computer - the stored owner (the account that saved them), or while none is stored the first
 * account created on this computer - from the start, before anything is configured. Every other
 * account gets 403 'server.mail.notOwner', also when it tries to save first. Deleting the owner
 * account turns mail off and forgets the settings; only then does the next-oldest account own them.
 *
 * Mail is sent only while it is enabled and complete, only to the configured SMTP host, and never
 * logs or returns the SMTP password.
 *
 * The SMTP conversation itself is done by the injected `SmtpTransport` (mail/transport.ts): the
 * node:net / node:tls client on the desktop (mail/node-transport.ts, passed in by server.ts), a
 * native plugin on Android. This module - like the routes that use it - imports no socket code.
 *
 * On a hosted server (`useHostedRule`, called by hosted.ts only; docs/server-tasks/OWNER-PAGE.md B.13)
 * every e-mail of the server goes through these settings, so a change is held to a rule and never goes
 * unnoticed:
 *   1-2. a change must leave settings that send through Gmail's SMTP server and, when the release has
 *        an original address, from that one account (`hostedRuleError` of mail/settings.ts);
 *   3.   a new App Password for the same host and account, the port, the security and the switch stay
 *        allowed;
 *   4.   every accepted change writes one fixed log line - "E-mail sending: the settings were changed."
 *        - with no host, account or address;
 *   5.   every accepted change sends one notice (server.email.mailChanged.*) to the account address of
 *        the owner who made it and a copy to the original address (one message when they are the same),
 *        after the answer, through the settings in force BEFORE the change when those were ready - so a
 *        change cannot silence its own notice - and otherwise (the first setup, or the old settings
 *        fail) through the new ones; a failure writes "E-mail sending: the notice about the change was
 *        not sent (<tag>)." and the change stands;
 *   6.   stored settings that break the rule are kept and used, with one log line at start.
 * The view then carries `hostedRule`. A local server, the desktop's own server and the phone's core
 * never call `useHostedRule`: they accept any host, write no such line and send no such notice.
 */
import { sameContactAddress } from '@shared/contact-address';
import type { Locale } from '@shared/i18n';
import type { MailSettingsView } from '@shared/types';
import type { ServerConfig } from '../config';
import { ApiError } from '../errors';
import { settingsOwner, UNREADABLE_OWNER } from '../security/owner';
import { isSmtpError, MAIL_NOT_CONFIGURED_KEY, mailFailureTag, SmtpError } from './errors';
import { buildMessage, type MailContent } from './mime';
import {
  applyMailUpdate,
  effectiveFrom,
  hasMailSetup,
  hostedRuleError,
  isMailReady,
  MAIL_DEFAULTS,
  readMailConfig,
  toMailView,
  writeMailConfig,
  type HostedMailRule,
  type MailChangeNotice,
  type MailConfig,
} from './settings';
import { mailChangedEmail, testEmail } from './templates';
import { assertSafeAddress, type SmtpOptions, type SmtpTransport } from './transport';

export type { MailChangeNotice } from './settings';

/** The log line of every accepted change on a hosted server (B.13 rule 4): no host, no account, no address. */
export const MAIL_CHANGED_LOG_LINE = 'E-mail sending: the settings were changed.';
/** The log line at start when the stored settings break the hosted rule (B.13 rule 6); they are kept and used. */
export const MAIL_RULE_BROKEN_LOG_LINE = "E-mail sending: the stored settings do not send through the operator's own Gmail account; the next change must.";

/** The tag of a failed notice for a log line: the catalogue key and the SMTP code only - never the text of a failure. */
function failureTagOf(e: unknown): string {
  return isSmtpError(e) ? mailFailureTag(e) : 'unexpected error';
}

export interface MailServiceOptions {
  /** SMTP overrides for tests: trusted CA of the mock server, TCP target, shorter timeout. */
  smtp?: Pick<SmtpOptions, 'ca' | 'connectHost' | 'timeoutMs'>;
  now?: () => Date;
  /** Human-readable log line (default: stderr, which the desktop shell appends to server.log). */
  log?: (line: string) => void;
}

export interface MailServiceDeps {
  config: ServerConfig;
  /** Encrypts the SMTP password in server-settings.json. */
  deviceKey: Buffer;
  /**
   * Id of the first account created on this computer ('' while there is none; security/owner.ts
   * `firstAccountId`): the owner of the mail settings while they store no owner. The server always
   * passes it. Tests that build the service alone may leave it out: then the account that saves
   * first is accepted as the owner at write time (the routes still let only the first account in).
   */
  firstAccountId?: () => string;
  /**
   * Carries out the SMTP conversation (mail/transport.ts). Always injected, so this module never
   * imports socket code: the desktop server passes `nodeSmtpTransport` (mail/node-transport.ts,
   * the default of `startServer`), the Android core its native plugin.
   */
  transport: SmtpTransport;
  options?: MailServiceOptions;
}

export class MailService {
  private cfg: MailConfig;
  private readonly opts: MailServiceOptions;
  /** The hosted rule (B.13); null on every other server. */
  private rule: HostedMailRule | null = null;
  /** The notices of changes still being handed over (`idle`). */
  private readonly notices = new Set<Promise<void>>();

  constructor(private readonly deps: MailServiceDeps) {
    this.opts = deps.options ?? {};
    this.cfg = readMailConfig(deps.config, deps.deviceKey);
  }

  private now(): Date {
    return this.opts.now ? this.opts.now() : new Date();
  }

  private log(line: string): void {
    if (this.opts.log) this.opts.log(line);
    else console.error(`[diary-server] ${line}`);
  }

  /**
   * Hosted servers only (hosted.ts, next to `checkOwner`): from now on a change must keep the rule of the file comment,
   * is logged and is reported by e-mail. Stored settings that break the rule are kept and used, with one log line.
   */
  useHostedRule(rule: HostedMailRule): void {
    const account = typeof rule.account === 'string' && rule.account.trim() !== '' ? rule.account.trim() : null;
    this.rule = { account };
    if (hostedRuleError(this.cfg, this.rule)) this.log(MAIL_RULE_BROKEN_LOG_LINE);
  }

  /** The settings as the owner sees them (never the SMTP password); on a hosted server with the rule they keep. */
  view(): MailSettingsView {
    return {
      ...toMailView(this.cfg),
      hasOwner: this.owner() !== '',
      ...(this.rule ? { hostedRule: { gmailOnly: true as const, account: this.rule.account } } : {}),
    };
  }

  /**
   * The owner stored in server-settings.json: the account that saved the settings ('' while none is
   * stored - then the first account created on this computer owns them, see `owner()`).
   */
  ownerId(): string {
    return this.cfg.ownerUserId;
  }

  /** The account that owns the mail settings now: the stored owner, otherwise the first account ('' when there is none). */
  owner(): string {
    return settingsOwner(this.cfg.ownerUserId, this.deps.firstAccountId?.() ?? '');
  }

  /**
   * Startup, after an owner whose account is gone was released (server.ts):
   *   - a stored owner that is not the first account (settings saved before the owner became "the
   *     first account") is kept - never transferred silently - and one log line says so;
   *   - settings present without a stored owner (written before owners were stored) are given to
   *     the first account now (`pinOwner`), so deleting that account later clears them before the
   *     next account takes over.
   */
  checkOwner(): void {
    const first = this.deps.firstAccountId?.() ?? '';
    const stored = this.cfg.ownerUserId;
    if (first && stored && stored !== first) {
      this.log('E-mail sending: kept its existing owner (the account that set it up), which is not the first account on this computer - only that account can view or change it until it is deleted.');
    } else {
      this.pinOwner();
    }
  }

  /**
   * Settings without a stored owner that have something set up (written before owners were stored)
   * are written down as the first account's - `releaseOwner` clears only a stored owner's settings,
   * so without this, deleting the first account would hand them, uncleared, to the next-oldest
   * account. The server calls it at startup (`checkOwner`), right after an account is registered
   * (the first account may be created after the start) and right before an account is deleted.
   * Nothing happens while there is no account, when an owner is stored, or when nothing is set up.
   * Returns true when it wrote the owner.
   */
  pinOwner(): boolean {
    const first = this.deps.firstAccountId?.() ?? '';
    if (!first || this.cfg.ownerUserId || !hasMailSetup(this.cfg)) return false;
    const next: MailConfig = { ...this.cfg, ownerUserId: first };
    writeMailConfig(this.deps.config, this.deps.deviceKey, next);
    this.cfg = next;
    this.log('E-mail sending: settings without an owner now belong to the first account on this computer.');
    return true;
  }

  /** True while e-mails can be sent (enabled and complete). */
  ready(): boolean {
    return isMailReady(this.cfg);
  }

  /**
   * Saves a settings patch for `actorId`, who must be the owner (`owner()`); the saver is stored as
   * the owner. The owner is checked again here, at the moment of writing: a request that passed the
   * route's gate and then waited for its password check is refused with 403 'server.mail.notOwner'
   * when the owner changed meanwhile, and a stored owner whose account is gone keeps its settings
   * (nobody else can save over them) until it has been released. On a hosted server the change must
   * keep the hosted rule; once saved it writes the fixed log line and sends the notice to `notice.to`
   * (the account that made it, given by the route) and the original address, after the answer.
   */
  update(body: unknown, actorId: string, notice?: MailChangeNotice): MailSettingsView {
    const owner = this.cfg.ownerUserId || (this.deps.firstAccountId ? this.deps.firstAccountId() : actorId);
    if (!actorId || owner !== actorId) throw ApiError.forbidden('server.mail.notOwner');
    const before = this.cfg;
    const next = applyMailUpdate(body, this.cfg, this.rule);
    next.ownerUserId = actorId;
    writeMailConfig(this.deps.config, this.deps.deviceKey, next);
    this.cfg = next;
    if (this.rule) {
      this.log(MAIL_CHANGED_LOG_LINE);
      this.notifyChange(before, next, notice);
    }
    return this.view();
  }

  /**
   * The notice of B.13 rule 5, after the answer: one e-mail to each recipient - the account that made the change and
   * the original address, once when they are the same - through the settings in force before the change when those
   * were ready, else through the new ones. A failure is logged with its tag only; the change stands.
   */
  private notifyChange(before: MailConfig, after: MailConfig, notice: MailChangeNotice | undefined): void {
    const account = this.rule?.account ?? null;
    const to = notice?.to.trim() ?? '';
    const recipients = to ? [to] : [];
    if (account && !sameContactAddress(to, account)) recipients.push(account);
    if (!recipients.length) return;
    const at = this.now().toISOString();
    const locale: Locale = notice?.locale ?? 'en';
    const firstName = notice?.firstName ?? '';
    // A timer, not the current turn: not even the synchronous start of a send runs before the route has answered.
    const job = new Promise<void>((resolve) => setTimeout(resolve, 0)).then(async () => {
      for (const recipient of recipients) {
        try {
          await this.deliverNotice(before, after, mailChangedEmail(locale, { to: recipient, firstName, at }));
        } catch (e) {
          this.log(`E-mail sending: the notice about the change was not sent (${failureTagOf(e)}).`);
        }
      }
    });
    this.notices.add(job);
    void job.finally(() => this.notices.delete(job));
  }

  /** One notice: through `before` while it was ready and works, else through `after` (B.13 rule 5). */
  private async deliverNotice(before: MailConfig, after: MailConfig, content: MailContent): Promise<void> {
    if (isMailReady(before)) {
      try {
        await this.sendWith(before, content);
        return;
      } catch (e) {
        // The settings in force before fail: the new ones, when they can send at all.
        if (!isMailReady(after)) throw e;
      }
    }
    await this.sendWith(after, content);
  }

  /** Resolves when every notice of a change has been handed over (or failed). Tests / shutdown. */
  async idle(): Promise<void> {
    while (this.notices.size) await Promise.all([...this.notices]);
  }

  /**
   * The owner account is gone: mail off and every setting forgotten (stored owner included) - only
   * now does the first remaining account own the mail settings. False when `userId` is not the
   * stored owner.
   */
  releaseOwner(userId: string): boolean {
    if (!this.cfg.ownerUserId || this.cfg.ownerUserId !== userId) return false;
    const next: MailConfig = { ...MAIL_DEFAULTS };
    writeMailConfig(this.deps.config, this.deps.deviceKey, next);
    this.cfg = next;
    if (userId === UNREADABLE_OWNER) {
      this.log('E-mail sending: the owner stored in server-settings.json is not a valid account id - sending e-mail is off and its settings were removed.');
    }
    return true;
  }

  /**
   * Delivers one e-mail with the saved settings. Throws SmtpError ('server.mail.error.*', or
   * 'server.mail.notConfigured' while mail is off or incomplete).
   */
  async send(content: MailContent): Promise<void> {
    await this.sendWith(this.cfg, content);
  }

  /**
   * Delivers one e-mail with the settings `c` - the saved ones (`send`), or those in force before a change
   * (the notice of B.13 rule 5, the only other caller). Throws like `send`.
   */
  async sendWith(c: MailConfig, content: MailContent): Promise<void> {
    if (!isMailReady(c)) throw new SmtpError(MAIL_NOT_CONFIGURED_KEY);
    const from = effectiveFrom(c);
    let data: string;
    try {
      data = buildMessage(from, content, this.now()).data;
    } catch {
      throw new SmtpError('server.mail.error.address');
    }
    const smtp: SmtpOptions = {
      host: c.host,
      port: c.port,
      security: c.security,
      username: c.username,
      password: c.password,
      ...this.opts.smtp,
    };
    // Checked here for every transport (the node client checks again): an address must never be
    // able to add SMTP commands, whoever carries out the conversation.
    assertSafeAddress(from);
    assertSafeAddress(content.to);
    await this.deps.transport.send(smtp, { from, to: content.to }, data);
  }

  /** Sends the test e-mail to `to` (the owner's own address) in `locale`. */
  async sendTest(to: string, firstName: string, locale: Locale): Promise<void> {
    await this.send(testEmail(locale, { to, firstName, from: effectiveFrom(this.cfg) }));
  }
}
