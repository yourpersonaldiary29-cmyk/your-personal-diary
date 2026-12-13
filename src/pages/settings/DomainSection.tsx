/**
 * "Domain" card (docs/server-tasks/OWNER-PAGE.md C.9 and C.10): an address of the owner's own for the website, for
 * example yourpersonaldiary.app, bought at Cloudflare and connected to the hosted server on Fly.io. The apps, the
 * sign-in and the e-mails keep using the server's fly.dev address. Made for JAWS first: every state is said in words,
 * never by colour, and every sentence that goes with a move of the focus is said after the move.
 *
 * Where it is: on the "Owner settings" page only (src/pages/OwnerSettingsPage.tsx), between the Website and Server
 * cards. Who sees it: the Website card's rule through the same shared read (`useOwnerAccess('isMailOwner')`) -
 * `ServerInfo.mode === 'hosted'` and `ServerSettings.isServerOwner === true`. Its own read is GET /api/server/domain:
 * a 403 hides the card (also the answer of a server without the Domain controller), a 404 (a server from before the
 * card) shows one muted line.
 *
 * The states, tested in this order (the first that holds is shown):
 *   1. the server does not run on Fly.io: one sentence;
 *   2. the server's domain key is missing, invalid or refused: the sentence, the one PowerShell line that makes the key
 *      (CommandBlock, built in the app by domainSetupCommand - never taken from the server), and the paragraph about
 *      what the key can do. The card keeps reading; when the key is ready it moves the focus and says so;
 *   3. no domain: "Connect a domain" - the name (checked here with checkDomainName, as the server checks it), "Also
 *      with www in front", the account password, Connect;
 *   4. connected, not every name ready: Step 1, the records to add at Cloudflare (one named group per record with every
 *      field of Cloudflare's form, each value with its own Copy button, and the whole as a zone file for Cloudflare's
 *      import) - or, while Fly.io has not given them yet, one sentence in place of the list that says the card asks
 *      again by itself and shows them there; Step 2, the state of each name in words, "Last checked at", "Check now";
 *      "Remove the domain";
 *   5. every name ready: "Your domain works: https://<domain>", Copy, when a visit last came through the domain, a
 *      note, "Remove the domain".
 * At the top in every state: the trouble lines - the server does not answer (the last read failed through the network
 * or a proxy; the card keeps its last view and keeps reading) and Fly.io did not answer, in one polite live region;
 * Fly.io answered in an unknown way, in a box. "Fly.io did not answer" stands only while the card keeps reading a
 * connected domain whose names are not all ready, with the key ready (`flyUnavailableShown`): its sentence says that
 * the card keeps asking, and with no domain - after a Connect or a Remove that Fly.io did not answer, which say so
 * themselves - or with every name ready, nothing more is asked.
 *
 * Reading: a chain of timers - the next read DOMAIN_POLL_SECONDS after the previous ANSWER, so two reads never
 * overlap - while the key is not ready or a name is not ready; it pauses while the document is hidden and reads at
 * once when it is visible again. A read that failed through the network or a proxy keeps the chain going (the trouble
 * line says "the card keeps asking"). A first read that failed on the server shows the error and "Try again" and reads
 * nothing until it is pressed; when that "Try again" fails through the network, the error and its button stay and the
 * chain asks again by itself. A 401 stops the chain (the app shows the sign-in), a 403 hides the card, a 404 shows the
 * line about an older server.
 *
 * Memory: the last key state and each name's last state are kept in this module, with the ID of the user they belong
 * to, so a card that mounts again (the owner left the page and came back, or the page was opened during the restart
 * that the key's script causes) still says what it did not see - "The domain key is ready.", a name's new state - once,
 * and stays silent about what it already said. The first view a user's card ever sees is said by nobody: it is on
 * screen.
 *
 * Announcements: a name's new state once, politely ("{name}: {state}"); a new problem that needs the owner (a record
 * that is proxied or wrong, the AAAA record missing, a CAA record, the key refused) assertively; when the last name
 * becomes ready, the "works" line instead. The names that changed in one view are said with one politeness -
 * assertive when one of them needs the owner - so the announcer reads them as one message and an assertive line never
 * cuts off a polite one. After a Connect whose answer has no records yet (Fly.io did not answer the read after it),
 * the card says what step 1 shows in place of the list - that Fly.io has not given the records yet - instead of "Fly.io
 * now knows your domain. Next, add the records below"; that sentence is said when the records come in a later view.
 *
 * Focus when a view replaces the steps by itself: besides the moves of C.10 (the key ready or refused, the last name
 * ready), any other change of the start of the view (`startTarget`) - the domain connected or removed on another
 * device, the key gone after a restart - moves the focus to the start of the new state when it was in the card or on
 * the page body (the element it was on went with the old state), and what is said for that view follows the move.
 */
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { checkDomainName } from '@shared/domain-name';
import { DOMAIN_POLL_SECONDS, type ServerDomain, type ServerDomainName, type ServerDomainRecord, type ServerDomainState } from '@shared/types';
import { isApiClientError, isConnectionError, server as serverApi } from '@/api';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Checkbox } from '@/components/ui/Checkbox';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { Field } from '@/components/ui/Field';
import { PasswordInput } from '@/components/ui/PasswordInput';
import { Spinner } from '@/components/ui/Spinner';
import { TextInput } from '@/components/ui/TextInput';
import { T } from '@/constants/texts';
import { joinAnnouncements, useAnnouncer, type Politeness } from '@/context/AnnouncerContext';
import { useAuth } from '@/context/AuthContext';
import { useHostedServer } from '@/context/ConnectionContext';
import { useLock } from '@/context/LockContext';
import { useToast } from '@/context/ToastContext';
import { errorCode, errorField, errorMessage } from '@/utils/errors';
import { flyAppOf } from './adminCommands';
import { copyText } from './clipboard';
import { CommandBlock } from './CommandBlock';
import { domainSetupCommand } from './domainCommands';
import { DMT, PROXY_DNS_ONLY, TTL_AUTO, domainTime } from './domainTexts';
import { withIsolated } from './isolated';
import { SVT, emailOutcome } from './serverTexts';
import { useOwnerAccess } from './useOwnerCard';
import './server-card.css';

/** How often the card reads the state while it waits for something (after the previous answer). */
export const DOMAIN_POLL_MS = DOMAIN_POLL_SECONDS * 1000;
/**
 * The TTL of every line of the zone file (seconds). Cloudflare's "Auto" is 300 seconds for a record whose Proxy status
 * is DNS only; a plain number is accepted by every plan. The TTL does not decide whether the domain works.
 */
export const ZONE_FILE_TTL = 300;

export const DOMAIN_SECTION_ID = 'settings-domain';
export const DOMAIN_TITLE_ID = 'settings-domain-title';
/** The polite live region of the trouble lines. */
export const DOMAIN_TROUBLE_ID = 'settings-domain-trouble';
export const DOMAIN_RETRY_ID = 'settings-domain-retry';
export const DOMAIN_NOT_ON_FLY_ID = 'settings-domain-not-on-fly';
/** The sentence about the key (missing, invalid, refused). */
export const DOMAIN_KEY_ID = 'settings-domain-key';
export const DOMAIN_COPY_SETUP_ID = 'settings-domain-copy-setup';
export const DOMAIN_CONNECT_TITLE_ID = 'settings-domain-connect-title';
export const DOMAIN_NAME_ID = 'settings-domain-name';
export const DOMAIN_WWW_ID = 'settings-domain-www';
export const DOMAIN_PASSWORD_ID = 'settings-domain-password';
export const DOMAIN_CONNECT_ID = 'settings-domain-connect';
export const DOMAIN_STEP1_ID = 'settings-domain-step1';
/** The sentence in step 1 in place of the list while Fly.io has not given the records yet. */
export const DOMAIN_RECORDS_PENDING_ID = 'settings-domain-records-pending';
export const DOMAIN_STEP2_ID = 'settings-domain-step2';
/** Prefix of the id of each record's heading ("-1", "-2", ...). */
export const DOMAIN_RECORD_ID = 'settings-domain-record';
export const DOMAIN_COPY_ZONE_ID = 'settings-domain-copy-zone';
export const DOMAIN_CHECK_ID = 'settings-domain-check';
/** The line "Your domain works: https://<domain>". */
export const DOMAIN_WORKS_ID = 'settings-domain-works';
export const DOMAIN_COPY_ADDRESS_ID = 'settings-domain-copy-address';
export const DOMAIN_REMOVE_ID = 'settings-domain-remove';
/** The result line after "Remove the domain". */
export const DOMAIN_RESULT_ID = 'settings-domain-result';
/** A refusal of an action that belongs to no field. */
export const DOMAIN_ERROR_ID = 'settings-domain-error';
/** The class of every value that is written left to right (wraps anywhere at phone width, server-card.css). */
export const DOMAIN_VALUE_CLASS = 'domain-card__value';

/** The problems that need the owner: said assertively, the first time a name gets one. */
const PROBLEM_STATES: ReadonlySet<ServerDomainState> = new Set(['proxied', 'wrongAddress', 'missingAaaa']);

/** The decorative mark in front of each name; the state itself is the sentence under it. */
const STATE_MARKS: Record<ServerDomainState, string> = {
  waitingDns: '○',
  issuing: '◔',
  ready: '✓',
  rateLimited: '⧖',
  stalled: '⧗',
  proxied: '⚠',
  wrongAddress: '⚠',
  missingAaaa: '⚠',
  flyProblem: '⚠',
  notApex: '✗',
  notAtFly: '✗',
};

// ---------------------------------------------------------------------------------------------------------------------
// The view, as the card reads it

/** True when the card should keep reading: on Fly.io, while the key is not ready or a name is not ready. */
export function needsPolling(view: ServerDomain): boolean {
  return view.onFly && (view.key !== 'ready' || view.names.some((name) => name.state !== 'ready'));
}

/** True when a domain is connected and every one of its names is ready. */
export function allReady(view: ServerDomain): boolean {
  return view.names.length > 0 && view.names.every((name) => name.state === 'ready');
}

/** The records to add at Cloudflare, in the order of the names: three with www, two without. */
export function recordsOf(view: ServerDomain): ServerDomainRecord[] {
  return view.names.flatMap((name) => name.records);
}

/**
 * True when the records came with `next`: the same domain was on screen before without a single record - Fly.io did
 * not answer the read after Connect (the server makes it on a best-effort basis), or did not know the domain then.
 */
export function recordsCame(before: ServerDomain | null, next: ServerDomain): boolean {
  return before !== null && before.domain !== null && before.domain === next.domain && recordsOf(before).length === 0 && recordsOf(next).length > 0;
}

/**
 * True when the card shows the line "Fly.io did not answer, so the state below may be old. The card keeps asking.". It
 * stands only while its last sentence is true: Fly.io did not answer the last call about a connected domain whose names
 * are not all ready, with the key ready - only then does the card read again and the server ask Fly.io again. After a
 * Connect or a Remove that Fly.io did not answer there is no domain: the server keeps `fly: 'unavailable'` until its
 * next call to Fly.io, but nothing is asked any more, and the Connect's error or the Remove's result line already says
 * what Fly.io did not do.
 */
export function flyUnavailableShown(view: ServerDomain): boolean {
  return view.onFly && view.key === 'ready' && view.domain !== null && !allReady(view) && view.fly === 'unavailable';
}

/** `https://` and the domain: the address of the website through the domain. */
export function addressOf(domain: string): string {
  return `https://${domain}`;
}

/** True for a state that needs the owner (said assertively). */
export function isProblem(name: ServerDomainName): boolean {
  return PROBLEM_STATES.has(name.state) || (name.state === 'flyProblem' && name.problem === 'caa');
}

/** The sentence of a name's state. */
export function stateSentence(name: ServerDomainName): string {
  switch (name.state) {
    case 'rateLimited':
      // `until` always comes with this state; without it, the nearest sentence: Fly.io goes on by itself.
      return name.until ? DMT.rateLimited(domainTime(name.until)) : DMT.state('issuing');
    case 'flyProblem':
      return name.problem === 'caa' ? DMT.caa : DMT.state('flyProblem');
    default:
      return DMT.state(name.state);
  }
}

/** Fly.io's own English words about a problem, shown after the state sentence (only for an unknown problem). */
export function flyTextOf(name: ServerDomainName): string | null {
  return name.state === 'flyProblem' && name.problem !== 'caa' && name.flyText ? name.flyText : null;
}

/** A name's new state as one announcement: "{name}: {state}" (and Fly.io's words after an unknown problem). */
export function nameAnnouncement(name: ServerDomainName): string {
  const flyText = flyTextOf(name);
  const state = stateSentence(name);
  return DMT.statusAnnounce(name.name, flyText ? joinAnnouncements(state, flyText) : state);
}

/** The latest of some ISO moments, or null. */
function latest(moments: (string | null)[]): string | null {
  let best: string | null = null;
  let bestAt = Number.NEGATIVE_INFINITY;
  for (const iso of moments) {
    const at = iso ? Date.parse(iso) : Number.NaN;
    if (Number.isFinite(at) && at > bestAt) {
      best = iso;
      bestAt = at;
    }
  }
  return best;
}

/** The newest moment Fly.io was asked about a name ("Last checked at"). */
export function lastCheckedAt(view: ServerDomain): string | null {
  return latest(view.names.map((name) => name.checkedAt));
}

/** The newest moment a visit came through one of the names ("reached"). */
export function lastReachedAt(view: ServerDomain): string | null {
  return latest(view.names.map((name) => name.reachedAt));
}

/**
 * When "Check now" may ask Fly.io again: null when at least one name that is not ready may be asked now (its
 * `nextCheckAt` is null or past); otherwise the earliest `nextCheckAt` of those names.
 */
export function checkWaitUntil(view: ServerDomain, now: Date = new Date()): string | null {
  const waiting = view.names.filter((name) => name.state !== 'ready');
  if (!waiting.length) return null;
  let earliest: string | null = null;
  let earliestAt = Number.POSITIVE_INFINITY;
  for (const name of waiting) {
    const at = name.nextCheckAt ? Date.parse(name.nextCheckAt) : Number.NaN;
    if (!Number.isFinite(at) || at <= now.getTime()) return null;
    if (at < earliestAt) {
      earliest = name.nextCheckAt;
      earliestAt = at;
    }
  }
  return earliest;
}

/** A host name or value that can stand in a line of a zone file as it is (nothing that could split the line). */
const ZONE_SAFE = /^[A-Za-z0-9@._:-]+$/;

/**
 * The records as the lines of a BIND zone file, for Cloudflare's import (DNS > Records > Import and Export): absolute
 * names (the domain for '@'), the TTL of ZONE_FILE_TTL, and a CNAME target with its final dot. A record whose name or
 * value holds anything else than letters, digits and `@ . _ : -` is left out, so a line can never be split in two.
 */
export function zoneFileOf(domain: string, records: readonly ServerDomainRecord[]): string {
  if (!ZONE_SAFE.test(domain)) return '';
  const absolute = (host: string) => (host.endsWith('.') ? host : `${host}.`);
  const lines: string[] = [];
  for (const record of records) {
    if (!ZONE_SAFE.test(record.name) || !ZONE_SAFE.test(record.value)) continue;
    const owner = absolute(record.name === '@' ? domain : `${record.name}.${domain}`);
    const value = record.type === 'CNAME' ? absolute(record.value) : record.value;
    lines.push(`${owner}\t${ZONE_FILE_TTL}\tIN\t${record.type}\t${value}`);
  }
  return lines.length ? `${lines.join('\n')}\n` : '';
}

/** Where the focus goes when the state changed under it (the element it was on is gone): the start of the new state. */
export function startTarget(view: ServerDomain): string {
  if (!view.onFly) return DOMAIN_NOT_ON_FLY_ID;
  if (view.key !== 'ready') return DOMAIN_KEY_ID;
  if (!view.domain) return DOMAIN_CONNECT_TITLE_ID;
  return allReady(view) ? DOMAIN_WORKS_ID : DOMAIN_STEP1_ID;
}

/**
 * True when the server says, in the answer of "Remove", that the certificates at Fly.io may still be there: it does
 * not run on Fly.io or could not use its key (missing, invalid or refused) - so no call to Fly.io was made - or a
 * call to Fly.io failed or was not understood. The certificates were deleted exactly when the view says `onFly: true`,
 * `key: 'ready'` and `fly: 'ok'` (the server's DomainController.remove). Then the card says `removed`, else
 * `removedFlyKept`.
 */
export function flyKept(view: ServerDomain): boolean {
  return !view.onFly || view.key !== 'ready' || view.fly !== 'ok';
}

/** The host of the server's public address (the intro's `{host}`). */
function hostOf(publicUrl: string | null | undefined): string {
  if (!publicUrl) return '';
  try {
    return new URL(publicUrl).host;
  } catch {
    return '';
  }
}

/** The sentences of one announcement, read together. */
function oneText(sentences: readonly string[]): string {
  return sentences.reduce((all, next) => (all ? joinAnnouncements(all, next) : next), '');
}

/** `text(value)` with the value in a left-to-right span that is not translated, wherever the translation puts it. */
function withLtrValue(text: (value: string) => string, value: string): ReactNode {
  const mark = String.fromCharCode(0);
  const [before, after = ''] = text(mark).split(mark);
  return (
    <>
      {before}
      <span dir="ltr" translate="no" className={DOMAIN_VALUE_CLASS}>
        {value}
      </span>
      {after}
    </>
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Memory across a remount (C.10)

/** A name's state as the memory keeps it: the problem kind is part of a flyProblem. */
function stateKeyOf(name: ServerDomainName): string {
  return name.state === 'flyProblem' ? `flyProblem:${name.problem ?? 'other'}` : name.state;
}

interface DomainMemory {
  userId: string;
  /** The key state last seen; null when this user's card has seen no view yet. */
  key: ServerDomain['key'] | null;
  /** Each name's state last seen. */
  names: ReadonlyMap<string, string>;
  /** Every name was ready in the last view. */
  allReady: boolean;
}

let memory: DomainMemory | null = null;

/** Forgets what the card saw (tests). */
export function __resetDomainMemoryForTests(): void {
  memory = null;
}

/** What changed since the last view this user's card saw. */
interface DomainChanges {
  keyReady: boolean;
  keyRefused: boolean;
  /** Names whose state changed, or that are new. */
  names: ServerDomainName[];
  /** The last name became ready. */
  worksNow: boolean;
}

/**
 * Keeps `view` as the last one this user saw, and returns what changed since the one before - or null when nothing is
 * to be said: `quiet` (the card's own Connect and Remove, and the second read after a refusal, say their own sentence),
 * or the first view this user's card sees.
 */
function noteView(userId: string, view: ServerDomain, quiet: boolean): DomainChanges | null {
  const before: DomainMemory = memory && memory.userId === userId ? memory : { userId, key: null, names: new Map(), allReady: false };
  memory = { userId, key: view.key, names: new Map(view.names.map((name) => [name.name, stateKeyOf(name)])), allReady: allReady(view) };
  if (quiet || before.key === null) return null;
  return {
    keyReady: before.key !== 'ready' && view.key === 'ready',
    keyRefused: before.key !== 'refused' && view.key === 'refused',
    names: view.names.filter((name) => before.names.get(name.name) !== stateKeyOf(name)),
    worksNow: !before.allReady && allReady(view),
  };
}

// ---------------------------------------------------------------------------------------------------------------------
// The card

type DomainAction = 'connect' | 'check' | 'remove';
type FormField = 'name' | 'password';
type FormErrors = Partial<Record<FormField, string>>;
const FIELD_ORDER: readonly FormField[] = ['name', 'password'];
const FIELD_IDS: Record<FormField, string> = { name: DOMAIN_NAME_ID, password: DOMAIN_PASSWORD_ID };

/** A move of the focus after the next render, and what is said once the focus is there. */
interface FocusRequest {
  ids: string[] | null;
  say: string;
  politeness: Politeness;
}

/** One record: a group named "Record n of count" with every field of Cloudflare's form, in its order. */
function RecordGroup({ record, n, count, onCopy }: { record: ServerDomainRecord; n: number; count: number; onCopy: (text: string) => void }) {
  const headingId = `${DOMAIN_RECORD_ID}-${n}`;
  const valueLabel = record.type === 'A' ? DMT.recordIpv4 : record.type === 'AAAA' ? DMT.recordIpv6 : DMT.recordTarget;
  return (
    <li className="domain-card__record">
      <div role="group" aria-labelledby={headingId}>
        <h4 id={headingId}>{DMT.recordLabel(n, count)}</h4>
        <dl className="domain-card__fields">
          <dt>{DMT.recordType}</dt>
          <dd>
            <span dir="ltr" translate="no" className={DOMAIN_VALUE_CLASS}>
              {record.type}
            </span>
          </dd>
          <dt>{DMT.recordName}</dt>
          <dd>
            <span dir="ltr" translate="no" className={DOMAIN_VALUE_CLASS}>
              {record.name}
            </span>
            <Button variant="secondary" size="sm" onClick={() => onCopy(record.name)}>
              {DMT.copyName(n)}
            </Button>
          </dd>
          <dt>{valueLabel}</dt>
          <dd>
            <span dir="ltr" translate="no" className={DOMAIN_VALUE_CLASS}>
              {record.value}
            </span>
            <Button variant="secondary" size="sm" onClick={() => onCopy(record.value)}>
              {DMT.copyValue(n)}
            </Button>
          </dd>
          {/* Chosen in Cloudflare's form, not typed: Cloudflare's English words, and no Copy button. */}
          <dt>{DMT.recordProxy}</dt>
          <dd>
            <span dir="ltr" lang="en" translate="no">
              {PROXY_DNS_ONLY}
            </span>
          </dd>
          <dt>{DMT.recordTtl}</dt>
          <dd>
            <span dir="ltr" lang="en" translate="no">
              {TTL_AUTO}
            </span>
          </dd>
        </dl>
      </div>
    </li>
  );
}

/** Each name with its state in words (the mark before it is decoration only). */
function NameStates({ names }: { names: ServerDomainName[] }) {
  return (
    <ul className="domain-card__names">
      {names.map((name) => {
        const flyText = flyTextOf(name);
        return (
          <li key={name.name} className={`domain-card__name domain-card__name--${name.state}`}>
            <span className="domain-card__mark" aria-hidden="true">
              {STATE_MARKS[name.state]}
            </span>
            <bdi dir="ltr" translate="no" className={DOMAIN_VALUE_CLASS}>
              {name.name}
            </bdi>
            <p className="domain-card__state">{stateSentence(name)}</p>
            {flyText && (
              <p lang="en" dir="ltr" className="domain-card__fly-text">
                {flyText}
              </p>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** The card itself (rendered for the hosted server's owner only; see DomainSection). */
function DomainCard({ publicUrl }: { publicUrl: string | undefined }) {
  const { announce } = useAnnouncer();
  const toast = useToast();
  const { user } = useAuth();
  const userId = user?.id ?? '';
  const { locked: appLocked } = useLock();

  const [view, setView] = useState<ServerDomain | null>(null);
  /** 'refused': a 403 - the card goes away; 'older': a 404 - a server from before this card. */
  const [gate, setGate] = useState<'open' | 'refused' | 'older'>('open');
  /** The first read failed, not through the network (the error and "Try again"). */
  const [readError, setReadError] = useState<string | null>(null);
  const [retrying, setRetrying] = useState(false);
  /** The last read failed through the network or a proxy: the card keeps its view and keeps reading. */
  const [notAnswering, setNotAnswering] = useState(false);
  const [name, setName] = useState('');
  const [www, setWww] = useState(true);
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [busy, setBusy] = useState<DomainAction | null>(null);
  const busyRef = useRef(false);
  /** A refusal of an action that belongs to no field. */
  const [opError, setOpError] = useState<string | null>(null);
  /** The result line after "Remove the domain". */
  const [outcome, setOutcome] = useState<string[] | null>(null);
  /** Connect answered with the www name unknown to Fly.io. */
  const [wwwFailed, setWwwFailed] = useState(false);
  const [removeOpen, setRemoveOpen] = useState(false);
  const [removeError, setRemoveError] = useState<string | null>(null);

  const alive = useRef(true);
  const viewRef = useRef<ServerDomain | null>(null);
  const failedRef = useRef(false);
  const readErrorRef = useRef(false);
  const retryRef = useRef(false);
  const removeOpenRef = useRef(false);
  removeOpenRef.current = removeOpen;
  /** Bumped by every answer of an action and of a second read: a read asked before is out of date. */
  const actions = useRef(0);
  /** The reading chain (see the effect below): a read now, or the next one after DOMAIN_POLL_MS. */
  const engine = useRef<{ readNow: () => void; resume: () => void } | null>(null);
  const pendingFocus = useRef<FocusRequest | null>(null);
  const [focusTick, setFocusTick] = useState(0);

  /**
   * Moves the focus to the first of `ids` that is on the page after the next render (null: it stays), and then says
   * `say`. Two requests before that render are merged: the last place, both sentences.
   */
  const focusTo = (ids: string[] | null, say: string, politeness: Politeness = 'polite') => {
    const before = pendingFocus.current;
    pendingFocus.current = {
      ids: ids ?? before?.ids ?? null,
      say: before?.say && say ? joinAnnouncements(before.say, say) : say || (before?.say ?? ''),
      politeness: before?.politeness === 'assertive' ? 'assertive' : politeness,
    };
    setFocusTick((n) => n + 1);
  };

  // Runs after the dialog (a child) has tried to give the focus back to its opener.
  useEffect(() => {
    const request = pendingFocus.current;
    if (!request) return;
    pendingFocus.current = null;
    for (const id of request.ids ?? []) {
      const element = document.getElementById(id);
      if (element) {
        element.focus();
        break;
      }
    }
    if (request.say) announce(request.say, request.politeness);
  }, [focusTick, announce]);

  /** The focus may be moved by the card: it is in the card (no dialog open) or nowhere (on the body). */
  const focusMayMove = (): boolean => {
    if (removeOpenRef.current) return false;
    const active = document.activeElement;
    if (!active || active === document.body) return true;
    return document.getElementById(DOMAIN_SECTION_ID)?.contains(active) ?? false;
  };

  /**
   * Says what changed (see the module comment); true when something was said or another state is on screen. `before`:
   * the view this card showed until now (null for its first one) - when the start of the view (`startTarget`) is another
   * one, the element the focus was on may have gone with the old state.
   */
  const sayChanges = (changes: DomainChanges, next: ServerDomain, before: ServerDomain | null, mayMove: boolean): boolean => {
    if (changes.keyRefused) {
      // The steps gave way to the key's line, and the element the focus was on went with them: the key's sentence takes
      // the focus (when the card may move it) and is said, assertively, after the move. No name is on screen now.
      focusTo(mayMove ? [startTarget(next)] : null, DMT.keyState('refused'), 'assertive');
      return true;
    }
    const withFocus: string[] = [];
    let target: string | null = null;
    if (changes.keyReady) {
      target = startTarget(next);
      withFocus.push(DMT.keyReadyNow);
    }
    // The names are on screen only while the key is ready.
    const lines: string[] = [];
    let politeness: Politeness = 'polite';
    if (next.key === 'ready' && next.domain) {
      if (changes.worksNow) {
        target = target ?? DOMAIN_WORKS_ID;
        withFocus.push(DMT.works(addressOf(next.domain)));
      } else {
        // The records came now (Fly.io did not answer the read after Connect): what to do with them comes with them.
        if (recordsCame(before, next)) lines.push(DMT.connectedNow);
        lines.push(...changes.names.map(nameAnnouncement));
        // One politeness for every line of this view, so the announcer reads them as one message: a polite line said
        // together with an assertive one would be cut off by it. Assertive when a name needs the owner.
        if (changes.names.some(isProblem)) politeness = 'assertive';
      }
    }
    // Another state took the place of the steps without one of the moves above (the domain connected or removed on
    // another device, the key gone after a restart): the focus goes to the start of the new state, where JAWS reads it.
    const startMoved = before !== null && startTarget(before) !== startTarget(next);
    if (!target && startMoved) target = startTarget(next);
    const moving = mayMove && target !== null;
    if (withFocus.length || moving) focusTo(moving && target ? [target] : null, oneText(withFocus));
    if (lines.length) {
      // Said after the move when the focus moves, at once otherwise.
      if (moving) focusTo(null, oneText(lines), politeness);
      else for (const line of lines) announce(line, politeness);
    }
    return withFocus.length > 0 || lines.length > 0 || startMoved;
  };

  /** Puts `next` on screen and says what changed since the last view of this user (unless `quiet`). */
  const showView = (next: ServerDomain, quiet: boolean): boolean => {
    const mayMove = focusMayMove();
    const before = viewRef.current;
    const changes = noteView(userId, next, quiet);
    viewRef.current = next;
    setView(next);
    return changes ? sayChanges(changes, next, before, mayMove) : false;
  };

  /** A view arrived (a read or an action): the server answers again. */
  const answered = () => {
    failedRef.current = false;
    setNotAnswering(false);
    readErrorRef.current = false;
    setReadError(null);
  };

  // What the reading chain does with an answer (kept current on every render: the chain itself is set up once).
  const handlers = useRef<{ answer: (next: ServerDomain) => void; failure: (e: unknown) => void; stop: (status: number) => void } | null>(null);
  handlers.current = {
    answer: (next) => {
      // "Try again" goes away with the error it belongs to: the focus goes to the start of the view.
      const mayMove = (retryRef.current || readErrorRef.current) && focusMayMove();
      retryRef.current = false;
      setRetrying(false);
      answered();
      showView(next, false);
      if (mayMove) focusTo([startTarget(next)], '');
    },
    failure: (e) => {
      const wasRetry = retryRef.current;
      retryRef.current = false;
      setRetrying(false);
      if (viewRef.current === null && !isConnectionError(e)) {
        // The first read failed on the server: the error and "Try again", and no reading until it is pressed.
        const message = errorMessage(e);
        readErrorRef.current = true;
        failedRef.current = false;
        setReadError(message);
        setNotAnswering(false);
        if (wasRetry) announce(message, 'assertive');
        return;
      }
      if (viewRef.current === null && readErrorRef.current) {
        // "Try again" failed through the network: the error and its button stay, so the focus keeps its place; the
        // trouble line says that the server does not answer, and the card asks again by itself. When the line is
        // already there, its live region does not speak again: the announcer says it, so a press is never met by silence.
        if (wasRetry && failedRef.current) announce(DMT.notAnswering, 'polite');
        failedRef.current = true;
        setNotAnswering(true);
        return;
      }
      readErrorRef.current = false;
      setReadError(null);
      failedRef.current = true;
      setNotAnswering(true);
    },
    stop: (status) => {
      retryRef.current = false;
      setRetrying(false);
      if (status === 403) setGate('refused');
      else if (status === 404) setGate('older');
      // 401: the session is gone - the app shows the sign-in.
    },
  };

  // The reading chain: the first read now, then the next one DOMAIN_POLL_MS after each answer while the card waits
  // for something; never two at once; paused while the document is hidden, one read at once when it is visible again.
  useEffect(() => {
    alive.current = true;
    let cancelled = false;
    let stopped = false;
    let inFlight = false;
    let timer: number | null = null;
    const clear = () => {
      if (timer !== null) {
        window.clearTimeout(timer);
        timer = null;
      }
    };
    const hidden = () => document.visibilityState === 'hidden';
    const wanted = () => {
      if (stopped) return false;
      // A first read that failed on the server waits for "Try again"; one that failed through the network is asked again.
      if (readErrorRef.current && !failedRef.current) return false;
      const current = viewRef.current;
      return failedRef.current || current === null || needsPolling(current);
    };
    const later = () => {
      clear();
      if (cancelled || inFlight || hidden() || !wanted()) return;
      timer = window.setTimeout(read, DOMAIN_POLL_MS);
    };
    function read() {
      if (cancelled || stopped || inFlight) return;
      clear();
      inFlight = true;
      const asked = actions.current;
      serverApi.domain.get().then(
        (next) => {
          inFlight = false;
          if (cancelled) return;
          // An answer asked before an action answered would bring the older state back.
          if (asked === actions.current) handlers.current?.answer(next);
          later();
        },
        (e: unknown) => {
          inFlight = false;
          if (cancelled) return;
          const status = isApiClientError(e) ? e.status : 0;
          if (status === 401 || status === 403 || status === 404) {
            stopped = true;
            clear();
            handlers.current?.stop(status);
            return;
          }
          if (asked === actions.current) handlers.current?.failure(e);
          later();
        },
      );
    }
    const onVisibility = () => {
      if (hidden()) {
        clear();
        return;
      }
      if (!inFlight && wanted()) read();
    };
    engine.current = { readNow: read, resume: later };
    document.addEventListener('visibilitychange', onVisibility);
    read();
    return () => {
      cancelled = true;
      alive.current = false;
      clear();
      document.removeEventListener('visibilitychange', onVisibility);
      engine.current = null;
    };
  }, []);

  // Locking the app (Ctrl+L) forgets the password, and closes the dialog of "Remove" (it holds one).
  useEffect(() => {
    if (!appLocked) return;
    setPassword('');
    if (!busyRef.current) {
      setRemoveOpen(false);
      setRemoveError(null);
    }
  }, [appLocked]);

  if (gate === 'refused') return null;

  const begin = (action: DomainAction) => {
    busyRef.current = true;
    setBusy(action);
    setOpError(null);
    setOutcome(null);
  };

  const end = () => {
    busyRef.current = false;
    if (alive.current) setBusy(null);
  };

  /** An action answered with a view: it is newer than any read on its way, and the chain goes on from it. */
  const actionView = (next: ServerDomain, quiet: boolean): boolean => {
    actions.current += 1;
    answered();
    const said = showView(next, quiet);
    engine.current?.resume();
    return said;
  };

  /** The view again after a refused action, without a spinner and without announcements (the refusal was said). */
  const reread = async (): Promise<ServerDomain | null> => {
    try {
      const fresh = await serverApi.domain.get();
      if (!alive.current) return null;
      actionView(fresh, true);
      return fresh;
    } catch (e) {
      if (alive.current && isApiClientError(e) && e.status === 403) setGate('refused');
      return null;
    }
  };

  const copy = async (text: string) => {
    let ok: boolean;
    try {
      ok = await copyText(text);
    } catch {
      ok = false;
    }
    if (ok) {
      announce(DMT.copied, 'polite');
      toast.success(DMT.copied, { announced: true });
    } else {
      announce(DMT.copyFailed, 'assertive');
      toast.error(DMT.copyFailed, { announced: true });
    }
  };

  /** Shows `found` at the fields, announces the count and focuses the first one; false when there is nothing. */
  const showErrors = (found: FormErrors): boolean => {
    setErrors(found);
    const invalid = FIELD_ORDER.filter((field) => found[field]);
    if (!invalid.length) return false;
    announce(T.fixErrors(invalid.length), 'assertive');
    document.getElementById(FIELD_IDS[invalid[0]])?.focus();
    return true;
  };

  /**
   * A refusal of the server at one field: the sentence at the field, said as a sentence, and the focus there (when
   * Enter was pressed in that field the focus does not move, so a count alone would not tell what is wrong).
   */
  const showServerError = (field: FormField, message: string) => {
    setErrors({ [field]: message });
    announce(message, 'assertive');
    document.getElementById(FIELD_IDS[field])?.focus();
  };

  /** A refusal that belongs to no field: said in the card, then the view again; when the state changed, the focus follows. */
  const refusedAction = async (e: unknown, stillHere: (fresh: ServerDomain) => boolean) => {
    const message = errorMessage(e);
    setOpError(message);
    announce(message, 'assertive');
    const fresh = await reread();
    if (!alive.current || !fresh || stillHere(fresh)) return;
    focusTo([startTarget(fresh)], message, 'assertive');
  };

  const onRetry = () => {
    if (retryRef.current) return;
    retryRef.current = true;
    setRetrying(true);
    engine.current?.readNow();
  };

  const onConnect = async (event: FormEvent) => {
    event.preventDefault();
    if (busyRef.current) return;
    const check = checkDomainName(name);
    const found: FormErrors = {};
    if (!check.ok) found.name = DMT.nameError(check.reason);
    if (!password) found.password = SVT.passwordMissing;
    if (showErrors(found) || !check.ok) return;
    if (check.cleaned) {
      // Only the domain name of what was typed is used: it stands in the field, and is said before sending.
      setName(check.name);
      announce(DMT.cleaned(check.name), 'polite');
    }
    begin('connect');
    try {
      const result = await serverApi.domain.connect({ domain: check.name, www, password });
      if (!alive.current) return;
      setName('');
      setWww(true);
      setPassword('');
      setErrors({});
      actionView(result.domain, true);
      const wwwMissing = result.domain.names.some((n) => n.name.startsWith('www.') && n.state === 'notAtFly');
      setWwwFailed(wwwMissing);
      // What happened to the notice e-mail shows in the card, as the Downloads notices show it (C.11), and is said
      // with the rest.
      const email = result.email ? emailOutcome(result.email) : null;
      if (email) setOutcome([email]);
      // The form is gone: the focus goes to the heading of step 1 (or to the "works" line when every name is ready
      // already), and only then the sentences are said, so they are never cut off. Without a single record yet (Fly.io
      // did not answer the read after Connect), step 1 says that they will come, and so does the card here: "add the
      // records below" would send the owner to an empty list; `connectedNow` is said when the records come.
      const said =
        allReady(result.domain) && result.domain.domain
          ? DMT.works(addressOf(result.domain.domain))
          : recordsOf(result.domain).length === 0
            ? DMT.recordsPending
            : DMT.connectedNow;
      focusTo([startTarget(result.domain)], oneText([said, ...(wwwMissing ? [DMT.wwwFailed] : []), ...(email ? [email] : [])]));
    } catch (e) {
      if (!alive.current) return;
      if (errorField(e) === 'domain') showServerError('name', errorMessage(e));
      else if (errorCode(e) === 'WRONG_PASSWORD' || errorField(e) === 'password') {
        setPassword('');
        showServerError('password', errorMessage(e));
      } else {
        await refusedAction(e, (fresh) => fresh.onFly && fresh.key === 'ready' && fresh.domain === null);
      }
    } finally {
      end();
    }
  };

  const onCheck = async () => {
    const current = viewRef.current;
    if (busyRef.current || !current) return;
    // Fly.io may not be asked again yet about any name that waits: nothing is sent, the card says when it can.
    const wait = checkWaitUntil(current);
    if (wait) {
      announce(DMT.checkWait(domainTime(wait)), 'polite');
      return;
    }
    begin('check');
    try {
      const result = await serverApi.domain.check();
      if (!alive.current) return;
      if (!actionView(result.domain, false)) announce(DMT.noChange, 'polite');
    } catch (e) {
      if (!alive.current) return;
      await refusedAction(e, (fresh) => fresh.onFly && fresh.key === 'ready' && fresh.domain !== null && !allReady(fresh));
    } finally {
      end();
    }
  };

  const openRemove = () => {
    setRemoveError(null);
    setRemoveOpen(true);
  };

  const closeRemove = () => {
    if (busyRef.current) return;
    setRemoveOpen(false);
    setRemoveError(null);
  };

  const onRemove = async (removePassword = '') => {
    if (busyRef.current || !viewRef.current?.domain) return;
    if (!removePassword) {
      setRemoveError(SVT.passwordMissing);
      return;
    }
    begin('remove');
    setRemoveError(null);
    try {
      const result = await serverApi.domain.remove({ password: removePassword });
      if (!alive.current) return;
      actionView(result.domain, true);
      setRemoveOpen(false);
      setWwwFailed(false);
      const lines = [flyKept(result.domain) ? DMT.removedFlyKept : DMT.removed, ...(result.email ? [emailOutcome(result.email)] : [])];
      setOutcome(lines);
      // The button that opened the dialog is gone: the result line takes the focus, and is said after the move.
      focusTo([DOMAIN_RESULT_ID], oneText(lines));
    } catch (e) {
      if (!alive.current) return;
      // A wrong password, the lockout, a failure: said in the dialog, at the password field.
      const message = errorMessage(e);
      setRemoveError(message);
      const fresh = await reread();
      if (!alive.current || !fresh || fresh.domain) return;
      // Nothing left to remove (removed on another device): the dialog closes and the sentence stays in the card.
      setRemoveOpen(false);
      setRemoveError(null);
      setOpError(message);
      focusTo([startTarget(fresh)], message, 'assertive');
    } finally {
      end();
    }
  };

  const removeButton = (
    <div>
      <Button id={DOMAIN_REMOVE_ID} variant="secondary" aria-haspopup="dialog" onClick={openRemove}>
        {DMT.remove}
      </Button>
    </div>
  );

  let body: ReactNode;
  if (!view) {
    body = readError ? (
      <>
        <Alert kind="error">{readError}</Alert>
        <div>
          {/* Named with the card's title, like the Refresh buttons of the other owner cards: the owner page can show
              another "Try again" at the same time, and JAWS would list two identical names. */}
          <Button id={DOMAIN_RETRY_ID} aria-labelledby={`${DOMAIN_RETRY_ID} ${DOMAIN_TITLE_ID}`} variant="secondary" loading={retrying} onClick={onRetry}>
            {T.retry}
          </Button>
        </div>
      </>
    ) : notAnswering ? null : (
      <Spinner />
    );
  } else if (!view.onFly) {
    body = (
      <p id={DOMAIN_NOT_ON_FLY_ID} tabIndex={-1}>
        {DMT.notOnFly}
      </p>
    );
  } else if (view.key !== 'ready') {
    body = (
      <>
        <p id={DOMAIN_KEY_ID} tabIndex={-1}>
          {DMT.keyState(view.key)}
        </p>
        <CommandBlock
          label={DMT.setupCommand}
          command={domainSetupCommand(flyAppOf(publicUrl))}
          copyLabel={DMT.copySetup}
          buttonId={DOMAIN_COPY_SETUP_ID}
          hint={DMT.keyHint}
        />
        {/* Not the line's description: the one instruction is read on every visit, the risk only by reading on. */}
        <p>{DMT.keyRisk}</p>
      </>
    );
  } else if (!view.domain) {
    body = (
      <div className="stack-sm">
        <h3 id={DOMAIN_CONNECT_TITLE_ID} tabIndex={-1}>
          {DMT.connectTitle}
        </h3>
        <p>{DMT.before}</p>
        <form className="form stack-sm server-card__form" onSubmit={(e) => void onConnect(e)} noValidate aria-labelledby={DOMAIN_CONNECT_TITLE_ID}>
          <Field id={DOMAIN_NAME_ID} label={DMT.name} hint={DMT.nameHint} error={errors.name ?? null} required>
            {(a11y) => (
              <TextInput
                {...a11y}
                dir="ltr"
                inputMode="url"
                autoComplete="off"
                spellCheck={false}
                autoCapitalize="none"
                autoCorrect="off"
                value={name}
                onChange={(e) => {
                  setName(e.currentTarget.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
              />
            )}
          </Field>
          <Checkbox id={DOMAIN_WWW_ID} label={DMT.www} checked={www} onChange={setWww} />
          <Field id={DOMAIN_PASSWORD_ID} label={SVT.password} error={errors.password ?? null} required>
            {(a11y) => (
              <PasswordInput
                {...a11y}
                value={password}
                autoComplete="current-password"
                onChange={(e) => {
                  setPassword(e.currentTarget.value);
                  if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
                }}
              />
            )}
          </Field>
          <div className="cluster">
            <Button type="submit" id={DOMAIN_CONNECT_ID} loading={busy === 'connect'}>
              {DMT.connect}
            </Button>
          </div>
        </form>
      </div>
    );
  } else if (!allReady(view)) {
    const records = recordsOf(view);
    const checkedAt = lastCheckedAt(view);
    const showWwwFailed = wwwFailed && view.names.some((n) => n.name.startsWith('www.') && n.state === 'notAtFly');
    const zone = zoneFileOf(view.domain, records);
    body = (
      <>
        <section aria-labelledby={DOMAIN_STEP1_ID} className="stack-sm">
          <h3 id={DOMAIN_STEP1_ID} tabIndex={-1}>
            {DMT.step1Title}
          </h3>
          {showWwwFailed && (
            <Alert kind="warning" role="none">
              {DMT.wwwFailed}
            </Alert>
          )}
          <p>{DMT.step1Intro}</p>
          {records.length > 0 ? (
            <ol className="domain-card__records">
              {records.map((record, i) => (
                <RecordGroup key={`${i}-${record.type}-${record.name}`} record={record} n={i + 1} count={records.length} onCopy={(text) => void copy(text)} />
              ))}
            </ol>
          ) : (
            // Fly.io did not answer the read after Connect yet: the card keeps reading and shows the records here, and
            // `connectedNow` is said when they come (sayChanges).
            <p id={DOMAIN_RECORDS_PENDING_ID}>{DMT.recordsPending}</p>
          )}
          {records.some((record) => record.name === '@') && <p>{DMT.recordApex}</p>}
          <p>{DMT.dnsOnly}</p>
          {zone && (
            <div>
              <Button id={DOMAIN_COPY_ZONE_ID} variant="secondary" onClick={() => void copy(zone)}>
                {DMT.copyZone}
              </Button>
            </div>
          )}
        </section>
        <section aria-labelledby={DOMAIN_STEP2_ID} className="stack-sm">
          <h3 id={DOMAIN_STEP2_ID}>{DMT.step2Title}</h3>
          <p>{DMT.step2Intro}</p>
          <NameStates names={view.names} />
          {checkedAt && <p>{DMT.checkedAt(domainTime(checkedAt))}</p>}
          {/* Never disabled (JAWS skips a disabled button): too early, it says when Fly.io can be asked again. */}
          <div>
            <Button id={DOMAIN_CHECK_ID} variant="secondary" loading={busy === 'check'} onClick={() => void onCheck()}>
              {DMT.checkNow}
            </Button>
          </div>
        </section>
        {removeButton}
      </>
    );
  } else {
    const address = addressOf(view.domain);
    const reachedAt = lastReachedAt(view);
    body = (
      <>
        <p id={DOMAIN_WORKS_ID} tabIndex={-1} className="domain-card__works">
          {withLtrValue(DMT.works, address)}
        </p>
        <div>
          <Button id={DOMAIN_COPY_ADDRESS_ID} variant="secondary" onClick={() => void copy(address)}>
            {DMT.copyAddress}
          </Button>
        </div>
        {reachedAt && <p>{DMT.reached(domainTime(reachedAt))}</p>}
        <p>{DMT.rootNote}</p>
        {removeButton}
      </>
    );
  }

  const domain = view?.domain ?? null;
  return (
    <Card id={DOMAIN_SECTION_ID} title={<span id={DOMAIN_TITLE_ID}>{DMT.title}</span>} aria-labelledby={DOMAIN_TITLE_ID} className="server-card domain-card">
      <div className="stack">
        <p>{withIsolated(DMT.intro, hostOf(publicUrl), DOMAIN_VALUE_CLASS)}</p>
        {gate === 'older' ? (
          <p className="text-muted">{DMT.olderServer}</p>
        ) : (
          <>
            {/* The card's one polite live region: always there, so a line that comes is said; it takes no room while empty. */}
            <div id={DOMAIN_TROUBLE_ID} role="status" className="domain-card__trouble">
              {notAnswering && <p>{DMT.notAnswering}</p>}
              {view && flyUnavailableShown(view) && <p>{DMT.flyUnavailable}</p>}
            </div>
            {view?.onFly && view.fly === 'changed' && (
              <Alert kind="warning" role="none">
                {DMT.flyChanged}
              </Alert>
            )}
            {outcome && (
              // What happened to the notice e-mail after Connect, and the result of Remove (focused then, as its button
              // went away). Said through the announcer; the box itself stays silent.
              <Alert kind="success" role="none" id={DOMAIN_RESULT_ID} tabIndex={-1}>
                {outcome.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </Alert>
            )}
            {opError && (
              <Alert kind="error" role="none" id={DOMAIN_ERROR_ID} tabIndex={-1}>
                {opError}
              </Alert>
            )}
            {body}
          </>
        )}
      </div>
      <ConfirmDialog
        open={removeOpen && domain !== null}
        title={DMT.removeTitle}
        message={
          domain !== null ? (
            <>
              <p>{withIsolated(DMT.removeMessage, domain, DOMAIN_VALUE_CLASS)}</p>
              <p>{DMT.removeNote}</p>
            </>
          ) : null
        }
        confirmLabel={DMT.removeConfirm}
        danger
        requirePassword
        loading={busy === 'remove'}
        error={removeError}
        onConfirm={(removePassword) => void onRemove(removePassword)}
        onCancel={closeRemove}
      />
    </Card>
  );
}

/**
 * The "Domain" card, or nothing: rendered only when this UI talks to the hosted server and the server says the
 * signed-in account is its owner (`isServerOwner === true`; see the module comment).
 */
export function DomainSection() {
  const hosted = useHostedServer();
  const access = useOwnerAccess('isMailOwner', hosted);
  const allowed = hosted && access?.info?.mode === 'hosted' && access.settings?.isServerOwner === true;
  if (!allowed) return null;
  return <DomainCard publicUrl={access?.info?.publicUrl} />;
}
