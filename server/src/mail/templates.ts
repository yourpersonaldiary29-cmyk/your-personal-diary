/**
 * The e-mails the app sends, in the recipient's language (catalogue keys 'server.email.*'):
 *   - password reset: greeting with the first name, the link, the 6-digit code, the expiry and
 *     "if you did not ask for this, ignore this e-mail";
 *   - "your password was changed" notice after a reset;
 *   - the owner's test e-mail from the mail settings card;
 *   - the owner's notice after every change of the server's disk (Server card, hosted mode);
 *   - the owner's notice after every publication or removal of a file of the Downloads page (the "Files on the
 *     Downloads page" part of the Website card; the Server card of apps before 1.3.0);
 *   - the code that confirms a new address for the website's "Contact us" form, sent to that NEW address (Website
 *     card, hosted mode): no greeting, no name, no other address, and never the code in the subject;
 *   - the owner's notice after the address of the "Contact us" form changed or went back to the address written on the
 *     website, to his account address and as a copy to the website's ORIGINAL address, with the address now in use on a
 *     line of its own;
 *   - the same two e-mails for the address WRITTEN on the website (Owner settings, design B.9): the code to the new
 *     address ('shown'), and the notice after it changed or went back to the original address, with the address the
 *     website shows now on a line of its own;
 *   - the owner's notice after every change of the Mail card on a hosted server (design B.13 rule 5), to his account
 *     address and as a copy to the website's original address;
 *   - the owner's notice after a domain was connected to the website or removed (the Domain card, design C.11), to his
 *     account address only, with the domain on a line of its own.
 * Each one has a plain-text and a small HTML version (lang/dir of the locale, no images, no
 * external resources). The brand "Your Personal Diary" is never translated.
 */
import { APP_NAME } from '@shared/constants';
import { formatTimestamp, localeDef, t, type Locale } from '@shared/i18n';
import type { MailContent } from './mime';

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/**
 * `ltr`: one value that is always written left to right - an e-mail address - on a line of its own. `render` puts the
 * `p` blocks into right-to-left pages without isolation, so an address inside them could be reordered; this block is
 * a paragraph of its own direction, like the address line under a link.
 */
type Block =
  | { kind: 'p'; text: string }
  | { kind: 'link'; href: string; label: string }
  | { kind: 'code'; text: string }
  | { kind: 'small'; text: string }
  | { kind: 'ltr'; text: string };

/** Renders blocks as plain text and as HTML in the locale's direction. */
function render(locale: Locale, to: string, subject: string, blocks: Block[]): MailContent {
  const text: string[] = [];
  const html: string[] = [];
  for (const b of blocks) {
    switch (b.kind) {
      case 'p':
      case 'small':
        text.push(b.text);
        html.push(`<p style="margin:0 0 14px;${b.kind === 'small' ? 'font-size:13px;color:#555;' : ''}">${escapeHtml(b.text)}</p>`);
        break;
      case 'link':
        text.push(b.href);
        html.push(
          `<p style="margin:0 0 14px;"><a href="${escapeHtml(b.href)}" style="display:inline-block;padding:10px 18px;background:#2f5d8a;color:#ffffff;text-decoration:none;border-radius:6px;font-weight:bold;">${escapeHtml(b.label)}</a></p>` +
            `<p style="margin:0 0 14px;font-size:13px;color:#555;direction:ltr;text-align:left;word-break:break-all;">${escapeHtml(b.href)}</p>`,
        );
        break;
      case 'code':
        text.push(b.text);
        html.push(
          `<p style="margin:0 0 14px;font-family:Consolas,'Courier New',monospace;font-size:26px;letter-spacing:6px;font-weight:bold;direction:ltr;">${escapeHtml(b.text)}</p>`,
        );
        break;
      case 'ltr':
        text.push(b.text);
        html.push(`<p dir="ltr" style="margin:0 0 14px;direction:ltr;text-align:left;word-break:break-all;">${escapeHtml(b.text)}</p>`);
        break;
    }
  }
  text.push('', APP_NAME);
  const { dir } = localeDef(locale);
  const page =
    `<!doctype html><html lang="${locale}" dir="${dir}"><head><meta charset="utf-8"><title>${escapeHtml(subject)}</title></head>` +
    `<body style="margin:0;padding:24px;background:#f6f6f4;color:#222;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;">` +
    `<div dir="${dir}" style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:8px;padding:24px;">` +
    html.join('') +
    `<p style="margin:24px 0 0;font-weight:bold;">${escapeHtml(APP_NAME)}</p></div></body></html>`;
  return { to, subject, text: text.join('\n\n').replace(/\n\n\n+/g, '\n\n') + '\n', html: page };
}

export interface ResetEmailInput {
  to: string;
  firstName: string;
  username: string;
  /** `<base>/#/reset-password?token=<token>` */
  link: string;
  code: string;
  minutes: number;
  /** True when the link points at this computer (http://127.0.0.1:<port>) - it works only there. */
  localLink: boolean;
}

/** The password-reset e-mail. */
export function resetEmail(locale: Locale, input: ResetEmailInput): MailContent {
  const tr = (key: string, params?: Record<string, string | number>) => t(locale, key, params);
  const blocks: Block[] = [
    { kind: 'p', text: tr('server.email.greeting', { firstName: input.firstName }) },
    { kind: 'p', text: tr('server.email.reset.intro', { username: input.username }) },
    { kind: 'p', text: tr('server.email.reset.linkIntro') },
    { kind: 'link', href: input.link, label: tr('server.email.reset.button') },
  ];
  if (input.localLink) blocks.push({ kind: 'small', text: tr('server.email.reset.localLink') });
  blocks.push(
    { kind: 'p', text: tr('server.email.reset.codeIntro') },
    { kind: 'code', text: input.code },
    { kind: 'p', text: tr('server.email.reset.expiry', { minutes: input.minutes }) },
    { kind: 'p', text: tr('server.email.reset.diaryKept') },
    { kind: 'p', text: tr('server.email.reset.ignore') },
    { kind: 'small', text: tr('server.email.footer') },
  );
  return render(locale, input.to, tr('server.email.reset.subject'), blocks);
}

/**
 * The answer to a reset request for an account that has no recovery key yet (registered before
 * password reset existed, not signed in since): no link and no code - its diary cannot be opened
 * without the password - but the reason and the way out ("sign in once"), so the owner of the
 * mailbox does not wait for a link. Sent only to the account's own address, like a reset e-mail,
 * so the requester learns nothing.
 */
export function resetUnavailableEmail(locale: Locale, input: { to: string; firstName: string; username: string }): MailContent {
  const tr = (key: string, params?: Record<string, string | number>) => t(locale, key, params);
  return render(locale, input.to, tr('server.email.reset.subject'), [
    { kind: 'p', text: tr('server.email.greeting', { firstName: input.firstName }) },
    { kind: 'p', text: tr('server.email.reset.intro', { username: input.username }) },
    { kind: 'p', text: tr('server.reset.unavailable') },
    { kind: 'p', text: tr('server.email.reset.ignore') },
    { kind: 'small', text: tr('server.email.footer') },
  ]);
}

export interface ChangedEmailInput {
  to: string;
  firstName: string;
  username: string;
  /** ISO time of the change. */
  at: string;
}

/** "Your password was changed" notice, sent after a reset. */
export function passwordChangedEmail(locale: Locale, input: ChangedEmailInput): MailContent {
  const tr = (key: string, params?: Record<string, string | number>) => t(locale, key, params);
  return render(locale, input.to, tr('server.email.changed.subject'), [
    { kind: 'p', text: tr('server.email.greeting', { firstName: input.firstName }) },
    { kind: 'p', text: tr('server.email.changed.body', { username: input.username, when: formatTimestamp(locale, input.at) }) },
    { kind: 'p', text: tr('server.email.changed.signedOut') },
    { kind: 'p', text: tr('server.email.changed.notYou') },
    { kind: 'small', text: tr('server.email.footer') },
  ]);
}

/**
 * "The e-mail address of your account was changed" notice, sent to the PREVIOUS address after an
 * e-mail change (the new address is not named, so a mistyped one leaks nothing).
 */
export function emailChangedEmail(locale: Locale, input: ChangedEmailInput): MailContent {
  const tr = (key: string, params?: Record<string, string | number>) => t(locale, key, params);
  return render(locale, input.to, tr('server.email.emailChanged.subject'), [
    { kind: 'p', text: tr('server.email.greeting', { firstName: input.firstName }) },
    { kind: 'p', text: tr('server.email.emailChanged.body', { username: input.username, when: formatTimestamp(locale, input.at) }) },
    { kind: 'p', text: tr('server.email.emailChanged.notYou') },
    { kind: 'small', text: tr('server.email.footer') },
  ]);
}

/** The owner's test e-mail (Settings > "E-mail for password reset" > "Send test e-mail"). */
export function testEmail(locale: Locale, input: { to: string; firstName: string; from: string }): MailContent {
  const tr = (key: string, params?: Record<string, string | number>) => t(locale, key, params);
  return render(locale, input.to, tr('server.email.test.subject'), [
    { kind: 'p', text: tr('server.email.greeting', { firstName: input.firstName }) },
    { kind: 'p', text: tr('server.email.test.body', { from: input.from }) },
    { kind: 'small', text: tr('server.email.footer') },
  ]);
}

/** The notices of a disk change: enlarged and in use ('done'), enlarged but waiting for a restart ('restart'), 'failed'. */
export type DiskEmailKind = 'done' | 'restart' | 'failed';

export interface DiskEmailInput {
  /** The owner's account address. */
  to: string;
  firstName: string;
  kind: DiskEmailKind;
  /** The sizes of the change, whole GB. */
  fromGb: number;
  toGb: number;
  /** ISO time of what the notice reports. */
  at: string;
  /** Catalogue key of why it failed ('failed'). */
  errorKey?: string | null;
  /** The disk's size after this outcome, for the cost line; null when it is not known (no cost line). */
  sizeGb: number | null;
  /** US dollars per GB and month. */
  pricePerGbMonth: number;
}

/**
 * The owner's notice after a change of the server's disk (docs/server-tasks/SERVER-CARD-V2.md B2), sent to
 * his account address after every change, done or failed: what happened, from and to which size, when,
 * what the disk now costs a month - and what to do if it was not him.
 */
export function diskChangeEmail(locale: Locale, input: DiskEmailInput): MailContent {
  const tr = (key: string, params?: Record<string, string | number>) => t(locale, key, params);
  const blocks: Block[] = [
    { kind: 'p', text: tr('server.email.greeting', { firstName: input.firstName }) },
    { kind: 'p', text: tr(`server.email.disk.${input.kind}.body`, { fromGb: input.fromGb, toGb: input.toGb, when: formatTimestamp(locale, input.at) }) },
  ];
  if (input.kind === 'failed' && input.errorKey) blocks.push({ kind: 'p', text: tr(input.errorKey) });
  if (input.sizeGb !== null) {
    const cost = new Intl.NumberFormat(localeDef(locale).intl, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(input.sizeGb * input.pricePerGbMonth);
    blocks.push({ kind: 'p', text: tr('server.email.disk.cost', { sizeGb: input.sizeGb, cost }) });
  }
  blocks.push({ kind: 'p', text: tr('server.email.disk.notYou') }, { kind: 'small', text: tr('server.email.footer') });
  return render(locale, input.to, tr(`server.email.disk.${input.kind}.subject`), blocks);
}

/** What an e-mail about a file of the Downloads page tells (docs/server-tasks/SERVER-CARD-V2.md A3). */
export interface DownloadEmailInput {
  /** The owner's account address. */
  to: string;
  firstName: string;
  /** The platform as the page names it: 'Windows', 'Android' or 'Mac' (product names, not translated). */
  platformName: string;
  version: string;
  /** The public file name. */
  file: string;
  bytes: number;
  sha256: string;
  /** ISO time of the publication or the removal. */
  at: string;
  /** Versions of the same platform taken off the page together with a publication (removeOlder). */
  olderRemoved?: string[];
}

/** The lines every e-mail about a file of the Downloads page has: platform, version, file, size, SHA-256. */
function downloadDetails(locale: Locale, input: DownloadEmailInput): Block[] {
  const tr = (key: string, params?: Record<string, string | number>) => t(locale, key, params);
  const megabytes = new Intl.NumberFormat(localeDef(locale).intl, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(input.bytes / (1024 * 1024));
  return [
    { kind: 'p', text: tr('server.email.downloads.platform', { platform: input.platformName }) },
    { kind: 'p', text: tr('server.email.downloads.version', { version: input.version }) },
    { kind: 'p', text: tr('server.email.downloads.file', { file: input.file }) },
    { kind: 'p', text: tr('server.email.downloads.size', { megabytes, bytes: String(input.bytes) }) },
    { kind: 'p', text: tr('server.email.downloads.sha256', { sha256: input.sha256 }) },
  ];
}

/**
 * The owner's notice after a file was published on the Downloads page from the "Files on the Downloads page" part of
 * the Website card (the Server card of apps before 1.3.0): what was published, when, its size and SHA-256 (to compare
 * with the file he uploaded), the older versions taken off with it, and what to do if it was not him. Sent to his own
 * account address.
 */
export function downloadPublishedEmail(locale: Locale, input: DownloadEmailInput): MailContent {
  const tr = (key: string, params?: Record<string, string | number>) => t(locale, key, params);
  const blocks: Block[] = [
    { kind: 'p', text: tr('server.email.greeting', { firstName: input.firstName }) },
    { kind: 'p', text: tr('server.email.downloads.published.body', { when: formatTimestamp(locale, input.at) }) },
    ...downloadDetails(locale, input),
  ];
  if (input.olderRemoved?.length) blocks.push({ kind: 'p', text: tr('server.email.downloads.olderRemoved', { versions: input.olderRemoved.join(', ') }) });
  blocks.push({ kind: 'p', text: tr('server.email.downloads.published.notYou') }, { kind: 'small', text: tr('server.email.footer') });
  return render(locale, input.to, tr('server.email.downloads.published.subject'), blocks);
}

/** The owner's notice after a file was taken off the Downloads page (the same part of the Website card). */
export function downloadRemovedEmail(locale: Locale, input: DownloadEmailInput): MailContent {
  const tr = (key: string, params?: Record<string, string | number>) => t(locale, key, params);
  return render(locale, input.to, tr('server.email.downloads.removed.subject'), [
    { kind: 'p', text: tr('server.email.greeting', { firstName: input.firstName }) },
    { kind: 'p', text: tr('server.email.downloads.removed.body', { when: formatTimestamp(locale, input.at) }) },
    ...downloadDetails(locale, input),
    { kind: 'p', text: tr('server.email.downloads.removed.notYou') },
    { kind: 'small', text: tr('server.email.footer') },
  ]);
}

/** What the owner's e-mail about a change of a required update needs (hosted/app-update.ts). */
export interface AppUpdateEmailInput {
  /** The owner's account address. */
  to: string;
  firstName: string;
  /** 'Android', 'iPhone', 'Windows' or 'Mac' (product names, not translated). */
  platformName: string;
  /** The new oldest version that may still be used; null = the rule was turned off. */
  minVersion: string | null;
  /** ISO time of the change. */
  at: string;
}

/**
 * The owner's notice after a required update was set or turned off in the Server card: which platform, the new
 * oldest version (or that it is off), when, and what to do if it was not him. Sent to his own account address.
 */
export function appUpdateChangedEmail(locale: Locale, input: AppUpdateEmailInput): MailContent {
  const tr = (key: string, params?: Record<string, string | number>) => t(locale, key, params);
  const when = formatTimestamp(locale, input.at);
  const body = input.minVersion
    ? tr('server.email.appUpdate.on.body', { platform: input.platformName, version: input.minVersion, when })
    : tr('server.email.appUpdate.off.body', { platform: input.platformName, when });
  return render(locale, input.to, tr(input.minVersion ? 'server.email.appUpdate.on.subject' : 'server.email.appUpdate.off.subject'), [
    { kind: 'p', text: tr('server.email.greeting', { firstName: input.firstName }) },
    { kind: 'p', text: body },
    { kind: 'p', text: tr('server.email.appUpdate.notYou') },
    { kind: 'small', text: tr('server.email.footer') },
  ]);
}

/** What the code e-mail of a new address for the "Contact us" form needs (hosted/site-contact.ts). */
export interface SiteContactCodeEmailInput {
  /** The NEW address: the code proves that the owner reads that mailbox. */
  to: string;
  /** The 6 digits. Only in the body, never in the subject (subjects show on lock screens). */
  code: string;
  /** The public address of the site (DIARY_PUBLIC_URL), named in the first sentence. */
  url: string;
  /** How long the code works (SITE_CONTACT_CODE_MINUTES). */
  minutes: number;
  /**
   * Which address the code confirms: 'arrival' (default) = where the messages of the "Contact us" form arrive;
   * 'shown' = the address written on the website (Owner settings, design B.9).
   */
  kind?: 'arrival' | 'shown';
}

/**
 * The code that confirms a new address for the website's "Contact us" form - or, of kind 'shown', a new address to be
 * written on the website - sent to that new address in the owner's account language: what was asked and for which
 * site, where to type the code (Owner settings, the "Website" card), the code itself, how long it works, and "if you
 * did not ask for this, ignore it". No greeting (the greeting names the owner's first name), no name, no other address,
 * no Reply-To: whoever owns the mailbox learns nothing about the owner.
 */
export function siteContactCodeEmail(locale: Locale, input: SiteContactCodeEmailInput): MailContent {
  const tr = (key: string, params?: Record<string, string | number>) => t(locale, key, params);
  const shown = input.kind === 'shown';
  return render(locale, input.to, tr(shown ? 'server.email.siteContact.code.shownSubject' : 'server.email.siteContact.code.subject'), [
    { kind: 'p', text: tr(shown ? 'server.email.siteContact.code.shownIntro' : 'server.email.siteContact.code.intro', { url: input.url }) },
    { kind: 'p', text: tr('server.email.siteContact.code.codeIntro') },
    { kind: 'code', text: input.code },
    { kind: 'p', text: tr('server.email.siteContact.code.expiry', { minutes: input.minutes }) },
    { kind: 'p', text: tr(shown ? 'server.email.siteContact.code.shownIgnore' : 'server.email.siteContact.code.ignore') },
    { kind: 'small', text: tr('server.email.footer') },
  ]);
}

/**
 * 'own' = an address the owner chose for the form took effect; 'published' = the form went back to the address written
 * on the website; 'shown' = a new address the owner chose is written on the website; 'shownBack' = the website went
 * back to its original address (Owner settings, design B.9).
 */
export type SiteContactChangedKind = 'own' | 'published' | 'shown' | 'shownBack';

/** The body key of each kind of notice; every one ends with a colon: the address follows on a line of its own. */
const SITE_CONTACT_CHANGED_BODY: Readonly<Record<SiteContactChangedKind, string>> = {
  own: 'server.email.siteContact.changed.ownBody',
  published: 'server.email.siteContact.changed.publishedBody',
  shown: 'server.email.siteContact.changed.shownBody',
  shownBack: 'server.email.siteContact.changed.shownBackBody',
};

/** What the notice about a change of an address of the Website card needs (hosted/site-contact.ts). */
export interface SiteContactChangedEmailInput {
  /** The owner's account address, or the website's original address for the copy. */
  to: string;
  firstName: string;
  /**
   * The address now in use, on a line of its own - where the form's messages arrive (kinds 'own' and 'published') or
   * what the website shows (kinds 'shown' and 'shownBack'); '' = none (the line is left out).
   */
  address: string;
  kind: SiteContactChangedKind;
  /** ISO time of the change. */
  at: string;
}

/**
 * The owner's notice after an address of the Website card changed: when, the address in use from now on (a
 * left-to-right line of its own, also in right-to-left languages), and what to do if it was not him - change the
 * password, then check the card or select one of its two Back buttons. Sent to his account address and, as a copy, to
 * the website's original address. The address of the "Contact us" form has its own subject; the address written on the
 * website ('shown', 'shownBack') has another one.
 */
export function siteContactChangedEmail(locale: Locale, input: SiteContactChangedEmailInput): MailContent {
  const tr = (key: string, params?: Record<string, string | number>) => t(locale, key, params);
  const when = formatTimestamp(locale, input.at);
  const shown = input.kind === 'shown' || input.kind === 'shownBack';
  const blocks: Block[] = [
    { kind: 'p', text: tr('server.email.greeting', { firstName: input.firstName }) },
    { kind: 'p', text: tr(SITE_CONTACT_CHANGED_BODY[input.kind], { when }) },
  ];
  if (input.address) blocks.push({ kind: 'ltr', text: input.address });
  blocks.push({ kind: 'p', text: tr('server.email.siteContact.changed.notYou') }, { kind: 'small', text: tr('server.email.footer') });
  return render(locale, input.to, tr(shown ? 'server.email.siteContact.changed.shownSubject' : 'server.email.siteContact.changed.subject'), blocks);
}

/** What the notice after a change of the Mail card on a hosted server needs (mail/service.ts, design B.13 rule 5). */
export interface MailChangedEmailInput {
  /** The owner's account address, or the website's original address for the copy. */
  to: string;
  /** The first name of the account that made the change ('' = the greeting has no name). */
  firstName: string;
  /** ISO time of the change. */
  at: string;
}

/**
 * The owner's notice after the settings of the "E-mail for password reset" card changed on a hosted server: when, that
 * every e-mail of the server is sent with them, and what to do if it was not him. It names no host, no account and no
 * address: the card shows them to the owner, and the copy reaches a mailbox that only reads it.
 */
export function mailChangedEmail(locale: Locale, input: MailChangedEmailInput): MailContent {
  const tr = (key: string, params?: Record<string, string | number>) => t(locale, key, params);
  return render(locale, input.to, tr('server.email.mailChanged.subject'), [
    { kind: 'p', text: tr('server.email.greeting', { firstName: input.firstName }) },
    { kind: 'p', text: tr('server.email.mailChanged.body', { when: formatTimestamp(locale, input.at) }) },
    { kind: 'p', text: tr('server.email.mailChanged.notYou') },
    { kind: 'small', text: tr('server.email.footer') },
  ]);
}

/** The two notices of the Domain card (hosted/site-domain.ts, design C.11): a domain was connected, or removed. */
export type DomainEmailKind = 'connected' | 'removed';

/** What a notice of the Domain card needs. */
export interface DomainEmailInput {
  /** The owner's account address (no copy goes anywhere else). */
  to: string;
  firstName: string;
  kind: DomainEmailKind;
  /** The domain, on a left-to-right line of its own ('yourpersonaldiary.app'; never the www name). */
  domain: string;
  /** ISO time of the change. */
  at: string;
}

/**
 * The owner's notice after a domain was connected to the website or removed in the Domain card: when, the domain (a
 * left-to-right line of its own, also in right-to-left languages), and what to do if it was not him - change the
 * password, then check the card. Sent to his account address only.
 */
export function domainChangedEmail(locale: Locale, input: DomainEmailInput): MailContent {
  const tr = (key: string, params?: Record<string, string | number>) => t(locale, key, params);
  return render(locale, input.to, tr(`server.email.domain.${input.kind}.subject`), [
    { kind: 'p', text: tr('server.email.greeting', { firstName: input.firstName }) },
    { kind: 'p', text: tr(`server.email.domain.${input.kind}.body`, { when: formatTimestamp(locale, input.at) }) },
    { kind: 'ltr', text: input.domain },
    { kind: 'p', text: tr('server.email.domain.notYou') },
    { kind: 'small', text: tr('server.email.footer') },
  ]);
}
