/**
 * Strings of the owner's "Domain" card (DomainSection.tsx; catalogue keys 'settings.domain.*' in
 * shared/i18n/messages/<locale>/settings.ts; docs/server-tasks/OWNER-PAGE.md E.7), resolved in the current UI language.
 * As `SITE` (siteTexts.ts) and `SVT` (serverTexts.ts), every member is a getter or a function, so call sites always read
 * the live language. The card also reuses texts of the app: "The text was copied." / "The text could not be copied."
 * (shell.sync.action.*, here as `copied` and `copyFailed`), the account password and its missing-password sentence and
 * the e-mail outcome (`SVT`, `emailOutcome` in serverTexts.ts), and "Try again" (`T.retry`).
 *
 * Cloudflare's own screen words stay in English in every language (design E.1): the two values the card shows in
 * every record, `PROXY_DNS_ONLY` and `TTL_AUTO`, are therefore constants here and not catalogue texts.
 *
 * `domainTime` writes every `{time}` of the card: the clock time alone for a moment of today, and the date with the
 * clock time for another day (Let's Encrypt can ask to wait up to 34 hours; "reached" may be from an earlier day).
 */
import type { DomainNameProblem } from '@shared/domain-name';
import type { ServerDomain, ServerDomainState } from '@shared/types';
import { tr } from '@/i18n/runtime';
import { formatClock, formatLongDate, nowHHMM, toIsoDate } from '@/utils/dates';

/** Cloudflare's value of "Proxy status" that the records need, in Cloudflare's English (its form shows it so). */
export const PROXY_DNS_ONLY = 'DNS only';
/** Cloudflare's value of "TTL" in its record form, in Cloudflare's English. */
export const TTL_AUTO = 'Auto';

export const DMT = {
  get title() {
    return tr('settings.domain.title');
  },
  /** The intro; `{host}` is the host of the server's own public address (ServerInfo.publicUrl). */
  intro: (host: string) => tr('settings.domain.intro', { host }),
  get olderServer() {
    return tr('settings.domain.olderServer');
  },
  get notOnFly() {
    return tr('settings.domain.notOnFly');
  },

  // The key the server needs to talk to Fly.io
  /** Why the card shows the set-up line: the key is missing, is not a valid Fly.io key, or was refused. */
  keyState: (key: Exclude<ServerDomain['key'], 'ready'>) => tr(`settings.domain.key.${key}`),
  get setupCommand() {
    return tr('settings.domain.key.setupCommand');
  },
  get copySetup() {
    return tr('settings.domain.key.copySetup');
  },
  get keyHint() {
    return tr('settings.domain.key.hint');
  },
  get keyRisk() {
    return tr('settings.domain.key.risk');
  },
  get keyReadyNow() {
    return tr('settings.domain.key.readyNow');
  },

  // Connect a domain
  get connectTitle() {
    return tr('settings.domain.connectTitle');
  },
  get before() {
    return tr('settings.domain.before');
  },
  get name() {
    return tr('settings.domain.name');
  },
  get nameHint() {
    return tr('settings.domain.nameHint');
  },
  get www() {
    return tr('settings.domain.www');
  },
  get connect() {
    return tr('settings.domain.connect');
  },
  /** The sentence at the field for a name that `checkDomainName` refuses. */
  nameError: (reason: DomainNameProblem) => tr(`settings.domain.error.${reason}`),
  /** Said before sending when only the domain name of what was typed is used. */
  cleaned: (name: string) => tr('settings.domain.note.cleaned', { name }),

  // Step 1: the records at Cloudflare
  get connectedNow() {
    return tr('settings.domain.connectedNow');
  },
  get wwwFailed() {
    return tr('settings.domain.wwwFailed');
  },
  get step1Title() {
    return tr('settings.domain.step1Title');
  },
  get step1Intro() {
    return tr('settings.domain.step1Intro');
  },
  /** In step 1 in place of the list while Fly.io has not given the records yet; said after such a Connect in place of `connectedNow`. */
  get recordsPending() {
    return tr('settings.domain.recordsPending');
  },
  recordLabel: (n: number, count: number) => tr('settings.domain.record.label', { n, count }),
  get recordType() {
    return tr('settings.domain.record.type');
  },
  get recordName() {
    return tr('settings.domain.record.name');
  },
  get recordApex() {
    return tr('settings.domain.record.apex');
  },
  get recordIpv4() {
    return tr('settings.domain.record.ipv4');
  },
  get recordIpv6() {
    return tr('settings.domain.record.ipv6');
  },
  get recordTarget() {
    return tr('settings.domain.record.target');
  },
  copyName: (n: number) => tr('settings.domain.record.copyName', { n }),
  copyValue: (n: number) => tr('settings.domain.record.copyValue', { n }),
  get recordProxy() {
    return tr('settings.domain.record.proxy');
  },
  get recordTtl() {
    return tr('settings.domain.record.ttl');
  },
  get dnsOnly() {
    return tr('settings.domain.dnsOnly');
  },
  get copyZone() {
    return tr('settings.domain.copyZone');
  },

  // Step 2: the certificates
  get step2Title() {
    return tr('settings.domain.step2Title');
  },
  get step2Intro() {
    return tr('settings.domain.step2Intro');
  },
  /** A name's new state as one announcement: "{name}: {state}". */
  statusAnnounce: (name: string, state: string) => tr('settings.domain.status.announce', { name, state }),
  /** The sentence of a state; `time` only for 'rateLimited' (when Let's Encrypt lets Fly.io try again). */
  state: (state: Exclude<ServerDomainState, 'rateLimited'>) => tr(`settings.domain.state.${state}`),
  rateLimited: (time: string) => tr('settings.domain.state.rateLimited', { time }),
  /** flyProblem with the problem 'caa': a CAA record does not allow Let's Encrypt. */
  get caa() {
    return tr('settings.domain.state.caa');
  },
  checkedAt: (time: string) => tr('settings.domain.checkedAt', { time }),
  get checkNow() {
    return tr('settings.domain.checkNow');
  },
  checkWait: (time: string) => tr('settings.domain.checkWait', { time }),
  get noChange() {
    return tr('settings.domain.noChange');
  },

  // Ready
  works: (address: string) => tr('settings.domain.works', { address }),
  get copyAddress() {
    return tr('settings.domain.copyAddress');
  },
  reached: (time: string) => tr('settings.domain.reached', { time }),
  get rootNote() {
    return tr('settings.domain.rootNote');
  },

  // Removal
  get remove() {
    return tr('settings.domain.remove');
  },
  get removeTitle() {
    return tr('settings.domain.removeTitle');
  },
  removeMessage: (domain: string) => tr('settings.domain.removeMessage', { domain }),
  get removeNote() {
    return tr('settings.domain.removeNote');
  },
  get removeConfirm() {
    return tr('settings.domain.removeConfirm');
  },
  get removed() {
    return tr('settings.domain.removed');
  },
  get removedFlyKept() {
    return tr('settings.domain.removedFlyKept');
  },

  // Trouble
  get notAnswering() {
    return tr('settings.domain.notAnswering');
  },
  get flyUnavailable() {
    return tr('settings.domain.flyUnavailable');
  },
  get flyChanged() {
    return tr('settings.domain.flyChanged');
  },

  // Reused texts of the app
  /** "The text was copied." */
  get copied() {
    return tr('shell.sync.action.copied');
  },
  /** "The text could not be copied." */
  get copyFailed() {
    return tr('shell.sync.action.copyFailed');
  },
};

/**
 * An ISO moment as the card's `{time}`, on this device's clock: "14:30" when it is today, otherwise the long date and
 * the clock time joined as the language joins them ("13 December 2026 at 14:30", shell.format.dateTime).
 */
export function domainTime(iso: string, now: Date = new Date()): string {
  const at = new Date(iso);
  if (Number.isNaN(at.getTime())) return iso;
  const time = formatClock(nowHHMM(at));
  const day = toIsoDate(at);
  return day === toIsoDate(now) ? time : tr('shell.format.dateTime', { date: formatLongDate(day), time });
}
