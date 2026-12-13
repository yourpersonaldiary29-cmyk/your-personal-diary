/**
 * The first part of the owner's Website card (SiteSection.tsx; docs/server-tasks/OWNER-PAGE.md B.8 and B.11): "The
 * address written on the website" - the e-mail address that the pages of the website, the page that says a message
 * was not sent, the privacy policy, the terms of use, the support page and the account-deletion page show, in all 20
 * languages - and changing it (the routes under /api/server/site/shown; "Confirm", "Send the code again" and "Cancel
 * the change" use the routes of the "Contact us" part, which act on the one waiting change of either kind).
 *
 * What the part says, in this order (the view of GET /api/server/site/contact, shared with SiteContact.tsx):
 *  1. "The website shows this address: <address>" (`published`, the address written on the website now);
 *  2. where it comes from: the original address of the website (the one the release wrote into the pages), or an
 *     address the owner chose here (with the date);
 *  3. where it is written;
 *  4. while an address of his own is shown, what stays on the original address (B.11): the app pages in Google Play
 *     and the Microsoft Store, until he changes them there himself; and to keep reading the original mailbox, which
 *     people who wrote before may write to again and which gets the e-mail about every change;
 *  5. that the address he chose could not be read (the website shows the original one);
 *  6. that this server cannot change the address (its pages do not hold the original address): no "Change" then;
 *  7. that sending e-mail is not set up: no "Change" then (a new address needs a code by e-mail), "Back" still works;
 *  8. that a change of the address of the "Contact us" form waits for its code: neither "Change" nor "Back" then (B.6
 *     rule 5: one change waits at a time, and a "Back" here would end that one unseen);
 *  9. "Change the address written on the website" and "Back to the original address" (the latter while an address of
 *     his own is saved: shown, or kept and not used because it could not be read or because this server's pages cannot
 *     show it). While the form of the "Contact us" part is open, "Change" here is replaced by one sentence (the card
 *     opens one form at a time; SiteSection.tsx), and it comes back when that form closes.
 *
 * The step comes from the view, so every device of the owner shows the same one, and locking the app keeps it:
 *  - "Change the address written on the website" opens a small form, ordered as the form of the other part: what
 *    happens to the form's messages, by name, BEFORE the code is sent (B.6 rule 3: they follow the new address, or
 *    stay at the address he chose for the form); that the store pages keep the original address; the new address
 *    (Gmail, and Gmail's username rule said before he types); the duty of that mailbox; the address again; the
 *    account password; who is told; "Send a code to the new address". Every sentence above the field is linked to it,
 *    because in forms mode JAWS reads only the focused field's label and description. The form is checked as the
 *    server checks it (`checkShownAddress` with the domains the server reported, not the address shown now, the two
 *    entries compared trimmed and without regard to case, the password present). The original address, typed as the
 *    new one, needs no code: the website shows it again at once.
 *  - A change of this part waiting for its code (`pending.kind` 'shown'): the code step shared with the other part
 *    (siteStep.tsx), with this part's own sentence about what stays shown until the code is typed.
 *  - "Back to the original address": a dialog with the account password that names the original address and what
 *    happens to the form's messages; it works without sending e-mail and without a code.
 *
 * After every refused action the view is read again, quietly, and the step it gives is shown, with the server's
 * sentence in the part (a field's sentence at its field).
 *
 * Focus and announcements follow SiteContact.tsx exactly (the owner uses a screen reader): "Change" -> the new-address
 * field, whose description holds the hint, what happens to the form's messages, the store pages and the duty; errors
 * of the form -> the first wrong field, the count announced; the server's refusal at a field -> that field, its
 * sentence announced; code sent -> the code field, `codeSent` announced; a wrong code -> the code field with its
 * content selected; the change done, the original address typed, back done -> the result line, announced with what
 * happened to the e-mail about it; Cancel and "Cancel the change" -> "Change the address written on the website", or,
 * while it is not offered, the result line, the error line or "Back" (SHOWN_START_FOCUS); a refusal that ended the
 * change -> the same, the sentence said again once the focus moved. Refresh takes away the result line and the error
 * line of the last action.
 *
 * The password and the code live in this component's state only until the action ends; locking the app (Ctrl+L),
 * Cancel, success or leaving the page forgets them - but not the step.
 */
import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { checkShownAddress, sameContactAddress } from '@shared/contact-address';
import type { ServerSiteContact, ServerSiteContactPending } from '@shared/types';
import { server as serverApi } from '@/api';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { Field } from '@/components/ui/Field';
import { PasswordInput } from '@/components/ui/PasswordInput';
import { TextInput } from '@/components/ui/TextInput';
import { T } from '@/constants/texts';
import { joinAnnouncements, useAnnouncer } from '@/context/AnnouncerContext';
import { useLock } from '@/context/LockContext';
import { errorCode, errorField, errorMessage } from '@/utils/errors';
import { withIsolated } from './isolated';
import { SVT } from './serverTexts';
import {
  SITE_ADDRESS_CLASS,
  SITE_CODE_ID,
  SiteCodeStep,
  asOneText,
  clockOf,
  contactCode,
  dateOf,
  describedBy,
  noticeOutcome,
  refusalText,
  type Outcome,
  type SiteAction,
} from './siteStep';
import { SITE } from './siteTexts';

export const SHOWN_CHANGE_ID = 'settings-site-shown-change';
export const SHOWN_ADDRESS_ID = 'settings-site-shown-address';
export const SHOWN_REPEAT_ID = 'settings-site-shown-repeat';
export const SHOWN_PASSWORD_ID = 'settings-site-shown-password';
export const SHOWN_BACK_ID = 'settings-site-shown-back';
export const SHOWN_RESULT_ID = 'settings-site-shown-result';
export const SHOWN_ERROR_ID = 'settings-site-shown-error';
/** The form's sentences that the new-address field and "Send a code to the new address" are described by. */
export const SHOWN_EFFECT_ID = 'settings-site-shown-effect';
export const SHOWN_STORES_ID = 'settings-site-shown-stores';
export const SHOWN_DUTY_ID = 'settings-site-shown-duty';
export const SHOWN_NOTICE_ID = 'settings-site-shown-notice';
export const SHOWN_NO_ADDRESS_ID = 'settings-site-shown-no-address';

/**
 * Where the focus goes when a step of this part ends ("Cancel", "Cancel the change", a refusal that ended the change):
 * "Change the address written on the website"; while that button is not offered, the line that says what happened, or
 * "Back to the original address".
 */
const SHOWN_START_FOCUS = [SHOWN_CHANGE_ID, SHOWN_RESULT_ID, SHOWN_ERROR_ID, SHOWN_BACK_ID];

type ShownField = 'address' | 'repeat' | 'password';
export type ShownFormErrors = Partial<Record<ShownField, string>>;
const FIELD_ORDER: ShownField[] = ['address', 'repeat', 'password'];
const FIELD_IDS: Record<ShownField, string> = {
  address: SHOWN_ADDRESS_ID,
  repeat: SHOWN_REPEAT_ID,
  password: SHOWN_PASSWORD_ID,
};

/**
 * Checks the change form as the server will (the server checks everything again): the new address passes the shared
 * check of this part (`checkShownAddress`: Gmail, with the domains the server reported, and Gmail's username rule
 * before the "@"; an empty field is 'bad' too), is not the address the website shows now, the second entry is the same
 * address (trimmed, without regard to case), and the password is there. The original address, while the website shows
 * another one, passes: the server then shows it again without a code. Returns the errors to show (empty when fine).
 */
export function shownFormErrors(
  view: Pick<ServerSiteContact, 'published' | 'domains'>,
  address: string,
  repeat: string,
  password: string,
): ShownFormErrors {
  const found: ShownFormErrors = {};
  const check = checkShownAddress(address, view.domains);
  if (!check.ok) found.address = SITE.shownAddressProblem(check.reason);
  else if (sameContactAddress(check.address, view.published)) found.address = SITE.shownSameAsNow;
  else if (!sameContactAddress(address, repeat)) found.repeat = SITE.mismatch;
  if (!password) found.password = SVT.passwordMissing;
  return found;
}

/** The change of this part that waits for its code (kind 'shown'), or null - also while the other part's change waits. */
export function shownPendingOf(view: Pick<ServerSiteContact, 'pending'>): ServerSiteContactPending | null {
  return view.pending?.kind === 'shown' ? view.pending : null;
}

/**
 * Whether "Change the address written on the website" is offered: the server can change it (its pages hold the
 * original address), sending e-mail is set up (a new address needs a code by e-mail), and no change of either kind
 * waits for its code.
 */
export function canChangeShown(view: ServerSiteContact): boolean {
  return view.shownAvailable && view.email !== 'notConfigured' && view.pending === null;
}

/**
 * Whether "Back to the original address" is offered: an address of the owner's is shown, or one he chose is saved and
 * not used - it could not be read, or this server's pages cannot show it (the server keeps its time in
 * `shownChangedAt` while `shownSource` says 'original') - so there is a file to remove; the release has an original
 * address; and no change of either kind waits. Neither a server that cannot change the address nor sending e-mail that
 * is not set up takes it away.
 */
export function canGoBackShown(view: ServerSiteContact): boolean {
  const saved = view.shownSource === 'owner' || view.shownUnreadable || (!view.shownAvailable && view.shownChangedAt !== null);
  return saved && view.original !== null && view.pending === null;
}

/** The address the owner chose for the form's messages, while it is in use: it stays when the website's address changes (B.6 rule 3). */
function ownArrivalOf(view: ServerSiteContact): string | null {
  return view.source === 'owner' ? view.inUse : null;
}

export interface SiteShownProps {
  /** The view on screen (GET /api/server/site/contact, or the answer of the last action of either part). */
  view: ServerSiteContact;
  /** Puts the view of an answer on screen. */
  onView: (view: ServerSiteContact) => void;
  /** Reads the view again, quietly, after a refused action: the new view (already on screen), or null when it could not be read. */
  reread: () => Promise<ServerSiteContact | null>;
  /** Counts the presses of the card's Refresh: each one takes away the result line and the error line of the last action. */
  refreshed?: number;
  /**
   * The change form of the "Contact us" part is open: the card opens one form at a time (the two forms have fields and
   * buttons of the same names), so this part offers no "Change" meanwhile and says why in its place.
   */
  otherFormOpen?: boolean;
  /** Told while this part's change form is open (true) and once it closes or this part goes away (false). */
  onFormOpen?: (open: boolean) => void;
}

export function SiteShown({ view, onView, reread, refreshed = 0, otherFormOpen = false, onFormOpen }: SiteShownProps) {
  const { announce } = useAnnouncer();
  const { locked: appLocked } = useLock();
  const formTitleId = useId();

  const [formOpen, setFormOpen] = useState(false);
  const [address, setAddress] = useState('');
  const [repeat, setRepeat] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<ShownFormErrors>({});
  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState<string | null>(null);
  const [busy, setBusy] = useState<SiteAction | null>(null);
  const busyRef = useRef(false);
  /** A refusal that belongs to no field: said in the part, above the step. */
  const [opError, setOpError] = useState<string | null>(null);
  /** The result of the last action (the result line). */
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [backOpen, setBackOpen] = useState(false);
  const [backError, setBackError] = useState<string | null>(null);
  /** Where the focus goes after the render that shows the new step, and a sentence to say once it is there (SiteContact.tsx). */
  const [focusRequest, setFocusRequest] = useState<{ ids: string[]; say?: string } | null>(null);
  const alive = useRef(true);

  /** The change of this part that waits for its code; a change of the form's address is `otherWaiting`. */
  const pending = shownPendingOf(view);
  const waiting = pending !== null;
  const anyWaiting = view.pending !== null;
  const otherWaiting = anyWaiting && !waiting;
  /** The change form is on screen (a waiting change of either kind replaces it). */
  const showForm = formOpen && !anyWaiting;
  /** Moves the focus after the next render; with `say`, that sentence is announced (assertively) once the focus has moved. */
  const focusTo = (ids: string[], say?: string) => setFocusRequest({ ids, say });

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  // Runs after the dialog (a child) has tried to give the focus back to its opener.
  useEffect(() => {
    if (!focusRequest) return;
    for (const id of focusRequest.ids) {
      const element = document.getElementById(id);
      if (element) {
        element.focus();
        break;
      }
    }
    // Asked here, after the move, so the announcer's region is filled after it whatever the timing of the render.
    if (focusRequest.say) announce(focusRequest.say, 'assertive');
  }, [focusRequest, announce]);

  // Locking the app (Ctrl+L) forgets the password and the code, and closes the dialog of "Back" (it holds a
  // password) - but not the step: the form stays open, and a waiting change is still shown after unlocking.
  useEffect(() => {
    if (!appLocked) return;
    setPassword('');
    setCode('');
    if (!busyRef.current) {
      setBackOpen(false);
      setBackError(null);
    }
  }, [appLocked]);

  // A waiting change of either kind replaces the form (this part's with its code step, the other part's with the
  // sentence that it waits), and nothing typed for the form is kept.
  useEffect(() => {
    if (!anyWaiting) return;
    setFormOpen(false);
    setAddress('');
    setRepeat('');
    setPassword('');
    setErrors({});
  }, [anyWaiting]);

  // When no change of this part waits any more, nothing typed for its code is kept.
  useEffect(() => {
    if (waiting) return;
    setCode('');
    setCodeError(null);
  }, [waiting]);

  // The card opens one form at a time (SiteSection.tsx): it is told while this part's form is on screen, and that it is
  // not once the form closes (sent, cancelled, replaced by a waiting change) or this part goes away.
  useEffect(() => {
    if (!showForm || !onFormOpen) return;
    onFormOpen(true);
    return () => onFormOpen(false);
  }, [showForm, onFormOpen]);

  // Refresh shows the view as it is now: the result and the error of this device's last action no longer fit it.
  useEffect(() => {
    if (!refreshed) return;
    setOutcome(null);
    setOpError(null);
  }, [refreshed]);

  const begin = (action: SiteAction) => {
    busyRef.current = true;
    setBusy(action);
    setOpError(null);
    setOutcome(null);
  };

  const end = () => {
    busyRef.current = false;
    if (alive.current) setBusy(null);
  };

  const clearForm = () => {
    setAddress('');
    setRepeat('');
    setPassword('');
    setErrors({});
  };

  /** Shows a result in the result line and says it; `focus` moves the focus (null: it stays where it is). */
  const showOutcome = (next: Outcome, focus: string[] | null) => {
    setOutcome(next);
    if (focus) focusTo(focus);
    announce(next.text, 'polite');
  };

  /** Shows `found` at the fields, announces the count and focuses the first one; false when there is nothing. */
  const showErrors = (found: ShownFormErrors): boolean => {
    setErrors(found);
    const invalid = FIELD_ORDER.filter((k) => found[k]);
    if (!invalid.length) return false;
    announce(T.fixErrors(invalid.length), 'assertive');
    document.getElementById(FIELD_IDS[invalid[0]])?.focus();
    return true;
  };

  /** A refusal of the server at one field: the sentence at the field, said as a sentence, and the focus there. */
  const showServerError = (field: ShownField, message: string) => {
    setErrors({ [field]: message });
    announce(message, 'assertive');
    document.getElementById(FIELD_IDS[field])?.focus();
  };

  /** A wrong code: the focus stays in the code field with its content selected, ready to be typed over. */
  const selectCode = () => {
    const field = document.getElementById(SITE_CODE_ID) as HTMLInputElement | null;
    field?.focus();
    field?.select();
  };

  const openForm = () => {
    clearForm();
    setOpError(null);
    setOutcome(null);
    setFormOpen(true);
    focusTo([SHOWN_ADDRESS_ID]);
  };

  const closeForm = () => {
    if (busyRef.current) return;
    clearForm();
    setFormOpen(false);
    setOpError(null);
    showOutcome({ kind: 'info', lines: [SITE.cancelled], text: SITE.cancelled }, SHOWN_START_FOCUS);
  };

  const onSend = async (event: FormEvent) => {
    event.preventDefault();
    if (busyRef.current) return;
    if (showErrors(shownFormErrors(view, address, repeat, password))) return;
    begin('change');
    try {
      const answer = await serverApi.site.shownChange({ address: address.trim(), password });
      if (!alive.current) return;
      onView(answer.contact);
      clearForm();
      setFormOpen(false);
      const sent = shownPendingOf(answer.contact);
      if (answer.email !== null) {
        // The original address of the website, typed as the new one: shown again at once, without a code.
        const sentences = [SITE.shownOriginalTyped, ...noticeOutcome(answer.email, answer.contact.original)];
        showOutcome({ kind: 'success', lines: sentences, text: asOneText(sentences) }, [SHOWN_RESULT_ID]);
      } else if (sent) {
        focusTo([SITE_CODE_ID]);
        announce(SITE.codeSent(sent.address), 'polite');
      } else {
        focusTo(SHOWN_START_FOCUS);
      }
    } catch (e) {
      if (!alive.current) return;
      const message = refusalText(e, true);
      const field = errorField(e);
      if (errorCode(e) === 'WRONG_PASSWORD' || field === 'password') {
        setPassword('');
        showServerError('password', message);
      } else if (field === 'address') {
        showServerError('address', message);
      } else {
        setOpError(message);
        announce(message, 'assertive');
      }
      const fresh = await reread();
      if (!alive.current || !fresh) return;
      if (fresh.pending) {
        // A change started on another device meanwhile: its code step - or, for a change of the form's address, the
        // sentence that it waits - is shown in place of the form, so the sentence stays in the part.
        setOpError(message);
        focusTo(shownPendingOf(fresh) ? [SITE_CODE_ID] : SHOWN_START_FOCUS, message);
      }
    } finally {
      end();
    }
  };

  const onConfirm = async (event: FormEvent) => {
    event.preventDefault();
    if (busyRef.current || !pending) return;
    const typed = contactCode(code);
    if (typed === null) {
      setCodeError(T.resetCodeInvalid);
      // The count and the reason: after Enter the focus is already in the field, so its new description is not read.
      announce(joinAnnouncements(T.fixErrors(1), T.resetCodeInvalid), 'assertive');
      document.getElementById(SITE_CODE_ID)?.focus();
      return;
    }
    const waitingFor = pending.address;
    begin('confirm');
    setCodeError(null);
    try {
      const answer = await serverApi.site.contactConfirm({ code: typed });
      if (!alive.current) return;
      onView(answer.contact);
      setCode('');
      const now = answer.contact.published ?? waitingFor;
      // His own address for the form stays (B.6 rule 3) - unless it was the new address, which then is the default.
      const stays = ownArrivalOf(answer.contact);
      const after = noticeOutcome(answer.email, answer.contact.original);
      showOutcome(
        {
          kind: 'success',
          lines: [
            withIsolated(SITE.shownChanged, now, SITE_ADDRESS_CLASS),
            stays !== null ? withIsolated(SITE.shownChangedFormStays, stays, SITE_ADDRESS_CLASS) : SITE.shownChangedForm,
            ...after,
            SITE.shownCheckIt,
          ],
          text: asOneText([
            SITE.shownChanged(now),
            stays !== null ? SITE.shownChangedFormStays(stays) : SITE.shownChangedForm,
            ...after,
            SITE.shownCheckIt,
          ]),
        },
        [SHOWN_RESULT_ID],
      );
    } catch (e) {
      if (!alive.current) return;
      const message = errorMessage(e);
      const atCode = errorField(e) === 'code';
      if (atCode) {
        setCodeError(message);
        selectCode();
      } else {
        setOpError(message);
      }
      announce(message, 'assertive');
      const fresh = await reread();
      if (!alive.current || !fresh) return;
      if (!shownPendingOf(fresh)) {
        // The server ended the change (the fifth wrong code, expired, cancelled elsewhere, a restart, a change of the
        // form's address started elsewhere): the code step is gone, so its sentence stays in the part.
        setOpError(message);
        focusTo(SHOWN_START_FOCUS, message);
      }
    } finally {
      end();
    }
  };

  const onResend = async () => {
    if (busyRef.current || !pending) return;
    begin('resend');
    try {
      const answer = await serverApi.site.contactResend();
      if (!alive.current) return;
      onView(answer.contact);
      const next = shownPendingOf(answer.contact);
      if (next) {
        const text = SITE.resent(clockOf(next.expiresAt));
        // With the last one sent the button goes away: the focus goes to the code field.
        showOutcome({ kind: 'info', lines: [text], text }, next.resendsLeft > 0 ? null : [SITE_CODE_ID]);
      } else {
        focusTo(SHOWN_START_FOCUS);
      }
    } catch (e) {
      if (!alive.current) return;
      const message = refusalText(e, true);
      setOpError(message);
      announce(message, 'assertive');
      const fresh = await reread();
      if (!alive.current || !fresh) return;
      const still = shownPendingOf(fresh);
      if (!still) focusTo(SHOWN_START_FOCUS, message);
      else if (still.resendsLeft <= 0) focusTo([SITE_CODE_ID], message);
    } finally {
      end();
    }
  };

  const onCancelChange = async () => {
    if (busyRef.current) return;
    begin('cancel');
    try {
      const answer = await serverApi.site.contactCancel();
      if (!alive.current) return;
      onView(answer.contact);
      setCode('');
      setCodeError(null);
      showOutcome({ kind: 'info', lines: [SITE.shownChangeCancelled], text: SITE.shownChangeCancelled }, SHOWN_START_FOCUS);
    } catch (e) {
      if (!alive.current) return;
      const message = errorMessage(e);
      setOpError(message);
      announce(message, 'assertive');
      const fresh = await reread();
      if (!alive.current || !fresh) return;
      if (!shownPendingOf(fresh)) focusTo(SHOWN_START_FOCUS, message);
    } finally {
      end();
    }
  };

  const openBack = () => {
    setBackError(null);
    setBackOpen(true);
  };

  const closeBack = () => {
    if (busyRef.current) return;
    setBackOpen(false);
    setBackError(null);
    // The dialog gives the focus back to "Back to the original address".
    showOutcome({ kind: 'info', lines: [SITE.cancelled], text: SITE.cancelled }, null);
  };

  const onBack = async (backPassword = '') => {
    if (busyRef.current || view.original === null) return;
    if (!backPassword) {
      setBackError(SVT.passwordMissing);
      return;
    }
    const original = view.original;
    begin('back');
    setBackError(null);
    try {
      const answer = await serverApi.site.shownReset({ password: backPassword });
      if (!alive.current) return;
      onView(answer.contact);
      setBackOpen(false);
      const now = answer.contact.original ?? original;
      const after = noticeOutcome(answer.email, answer.contact.original);
      // The button that opened the dialog is gone: the result takes the focus.
      showOutcome(
        {
          kind: 'success',
          lines: [withIsolated(SITE.shownBackDone, now, SITE_ADDRESS_CLASS), ...after],
          text: asOneText([SITE.shownBackDone(now), ...after]),
        },
        [SHOWN_RESULT_ID],
      );
    } catch (e) {
      if (!alive.current) return;
      // A wrong password, the lockout, a failure: said in the dialog, at the password field.
      const message = errorMessage(e);
      setBackError(message);
      const fresh = await reread();
      if (!alive.current || !fresh) return;
      if (!canGoBackShown(fresh)) {
        // Nothing left to go back from (done on another device, or a change started there): the dialog closes and the
        // sentence stays in the part.
        setBackOpen(false);
        setBackError(null);
        setOpError(message);
        focusTo(SHOWN_START_FOCUS, message);
      }
    } finally {
      end();
    }
  };

  const sendingOff = view.email === 'notConfigured';
  /** While the form of the "Contact us" part is open, "Change" is held back and a sentence stands in its place. */
  const changeOffered = canChangeShown(view) && !otherFormOpen;
  const changeHeld = canChangeShown(view) && otherFormOpen;
  const backOffered = !showForm && canGoBackShown(view);
  const ownShown = view.shownSource === 'owner';
  const ownArrival = ownArrivalOf(view);
  const noAccountAddress = view.email === 'noAddress';

  return (
    <>
      {/* Standing facts of the view, not events: part of the text (role none), read in the order of design B.8. */}
      {view.published !== null && (
        <>
          <p>{withIsolated(SITE.shownNow, view.published, SITE_ADDRESS_CLASS)}</p>
          {view.shownSource === 'original' && <p>{SITE.shownIsOriginal}</p>}
          {ownShown && view.shownChangedAt && <p>{SITE.isOwn(dateOf(view.shownChangedAt))}</p>}
          <p>{SITE.shownWhere}</p>
        </>
      )}
      {ownShown && view.original !== null && (
        <>
          <p>{withIsolated(SITE.shownStoresKeep, view.original, SITE_ADDRESS_CLASS)}</p>
          <p>{SITE.shownKeepReading}</p>
        </>
      )}
      {view.shownUnreadable && (
        <Alert kind="warning" role="none">
          {SITE.shownUnreadable}
        </Alert>
      )}
      {!view.shownAvailable && (
        <Alert kind="warning" role="none">
          {SITE.shownUnavailable}
        </Alert>
      )}
      {sendingOff && (
        <Alert kind="warning" role="none">
          {SITE.shownSendingOff}
        </Alert>
      )}
      {otherWaiting && (
        // Why neither "Change" nor "Back" is offered (B.6 rule 5): the other part's change waits for its code.
        <Alert kind="info" role="none">
          {SITE.shownOtherWaiting}
        </Alert>
      )}

      {outcome && (
        // Focused after an action whose button went away (said through the live region; the box itself stays silent).
        <Alert kind={outcome.kind} role="none" id={SHOWN_RESULT_ID} tabIndex={-1}>
          {outcome.lines.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </Alert>
      )}
      {opError && (
        <Alert kind="error" role="none" id={SHOWN_ERROR_ID} tabIndex={-1}>
          {opError}
        </Alert>
      )}

      {pending ? (
        <SiteCodeStep
          pending={pending}
          until={SITE.shownCodeUntil(clockOf(pending.expiresAt))}
          code={code}
          codeError={codeError}
          busy={busy}
          onCodeChange={(next) => {
            setCode(next);
            if (codeError) setCodeError(null);
          }}
          onConfirm={(e) => void onConfirm(e)}
          onResend={() => void onResend()}
          onCancelChange={() => void onCancelChange()}
        />
      ) : showForm ? (
        <form className="form stack-sm server-card__form" onSubmit={(e) => void onSend(e)} noValidate aria-labelledby={formTitleId}>
          <h4 id={formTitleId}>{SITE.shownFormTitle}</h4>
          <p id={SHOWN_EFFECT_ID}>
            {ownArrival !== null ? withIsolated(SITE.shownFormStays, ownArrival, SITE_ADDRESS_CLASS) : SITE.shownFormFollows}
          </p>
          {view.original !== null && <p id={SHOWN_STORES_ID}>{withIsolated(SITE.shownStoresKeep, view.original, SITE_ADDRESS_CLASS)}</p>}
          <Field id={SHOWN_ADDRESS_ID} label={SITE.newAddress} hint={SITE.shownHint} error={errors.address ?? null} required>
            {(a11y) => (
              <TextInput
                {...a11y}
                // What happens to the form's messages, the store pages and the duty of that mailbox are read with the
                // field: the focus lands here when the form opens, past the two sentences above it (B.6 rule 3: said
                // BEFORE the code is sent).
                aria-describedby={describedBy(a11y, SHOWN_EFFECT_ID, view.original !== null ? SHOWN_STORES_ID : '', SHOWN_DUTY_ID)}
                type="email"
                inputMode="email"
                dir="ltr"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                value={address}
                onChange={(e) => {
                  setAddress(e.currentTarget.value);
                  if (errors.address) setErrors((prev) => ({ ...prev, address: undefined }));
                }}
              />
            )}
          </Field>
          <p id={SHOWN_DUTY_ID} className="server-card__warning">
            {SITE.duty}
          </p>
          <Field id={SHOWN_REPEAT_ID} label={SITE.repeat} error={errors.repeat ?? null} required>
            {(a11y) => (
              <TextInput
                {...a11y}
                type="email"
                inputMode="email"
                dir="ltr"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                value={repeat}
                onChange={(e) => {
                  setRepeat(e.currentTarget.value);
                  if (errors.repeat) setErrors((prev) => ({ ...prev, repeat: undefined }));
                }}
              />
            )}
          </Field>
          <Field id={SHOWN_PASSWORD_ID} label={SVT.password} error={errors.password ?? null} required>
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
          <p id={SHOWN_NOTICE_ID} className="text-muted">
            {SITE.noticeHint}
          </p>
          {noAccountAddress && (
            <p id={SHOWN_NO_ADDRESS_ID} className="text-muted">
              {SITE.noAddress}
            </p>
          )}
          <div className="cluster">
            <Button
              type="submit"
              loading={busy === 'change'}
              aria-describedby={noAccountAddress ? `${SHOWN_NOTICE_ID} ${SHOWN_NO_ADDRESS_ID}` : SHOWN_NOTICE_ID}
            >
              {SITE.sendCode}
            </Button>
            <Button variant="secondary" onClick={closeForm} disabled={busy === 'change'}>
              {T.cancel}
            </Button>
          </div>
        </form>
      ) : (
        <>
          {changeHeld && (
            // In place of "Change": the card opens one form at a time, and the form of the "Contact us" part is open.
            <Alert kind="info" role="none">
              {SITE.otherFormOpen}
            </Alert>
          )}
          {(changeOffered || backOffered) && (
            <div className="cluster">
              {changeOffered && (
                <Button id={SHOWN_CHANGE_ID} onClick={openForm}>
                  {SITE.shownChange}
                </Button>
              )}
              {backOffered && (
                <Button variant="secondary" id={SHOWN_BACK_ID} aria-haspopup="dialog" onClick={openBack}>
                  {SITE.shownBack}
                </Button>
              )}
            </div>
          )}
        </>
      )}

      <ConfirmDialog
        open={backOpen}
        title={SITE.shownBackTitle}
        message={
          view.original !== null ? (
            <>
              <p>{withIsolated(SITE.shownBackMessage, view.original, SITE_ADDRESS_CLASS)}</p>
              <p>{ownArrival !== null ? withIsolated(SITE.shownFormStays, ownArrival, SITE_ADDRESS_CLASS) : SITE.shownBackFormFollows}</p>
            </>
          ) : null
        }
        confirmLabel={SITE.backConfirm}
        requirePassword
        loading={busy === 'back'}
        error={backError}
        onConfirm={(backPassword) => void onBack(backPassword)}
        onCancel={closeBack}
      />
    </>
  );
}
