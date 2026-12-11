/**
 * The "Contact us" part of the owner's Website card (SiteSection.tsx, docs/server-tasks/SITE-CARD.md): where the
 * messages of the website's "Contact us" form arrive, and changing that address (the routes under
 * /api/server/site/contact).
 *
 * What the part says, in this order (the view of GET /api/server/site/contact):
 *  - first the warnings that would make the address line untrue: the form is switched off on the server
 *    (`formOff`); sending e-mail is not set up, so the form delivers nothing and the address cannot be changed
 *    (`sendingOff`, in place of "Change the address");
 *  - "The messages of this form arrive at: <address>" and where the address comes from: the address written on the
 *    website, one the owner chose here (with the date), or no address at all; that the chosen address could not be
 *    read; while an address of his own is in use, that only the form's messages go there and that he keeps reading
 *    the mailbox written on the website; that his account has no e-mail address, so the e-mail about a change goes
 *    only to the address written on the website.
 *
 * The step comes from the view, so every device of the owner shows the same one, and locking the app keeps it:
 *  - "Change the address" opens a small form: the new address (the Gmail rule said before he types), the duty of
 *    that mailbox, the address again, the account password, and "Send a code to the new address". The form is
 *    checked as the server checks it - the shared check with the domains the server reported, the two entries
 *    compared trimmed and without regard to case, not the address in use, the password present - and the server
 *    checks everything again. The address written on the website, typed as the new one, needs no code.
 *  - A change waiting for its code: where the code was sent, until when it works (the clock time of this device),
 *    the spam folder, what to do when he did not ask for it; the code field (the reset page's field and its
 *    normalisation), "Confirm", "Send the code again" (while the server still allows it) and "Cancel the change".
 *    The address in use stays shown above until the code is confirmed.
 *  - "Back to the website's address" (a dialog with the account password) while an address of his own, or one that
 *    could not be read, is in force, an address is written on the website and no change waits.
 *
 * After every refused action the view is read again, quietly, and the step it gives is shown, with the server's
 * sentence in the part (a field's sentence at its field): the part never stays on the code step after the server
 * ended the change (the fifth wrong code, expired, cancelled on another device, a restart of the server).
 *
 * Focus and announcements (the owner uses a screen reader): "Change the address" -> the new-address field, whose
 * description also says what keeps showing the published address and the duty of that mailbox; errors the part finds
 * in the form -> the first wrong field, the count announced (a code that is not 6 digits: the count and the reason);
 * the server's refusal at a field -> that field, its sentence announced (the focus may already be there); code sent ->
 * the code field, `codeSent` announced; a wrong code -> the code field with its content selected, the sentence
 * announced at once; the change done, the address of the website typed, back done -> the result line, announced with
 * what happened to the e-mail about it; Cancel and "Cancel the change" -> "Change the address", announced; a refusal
 * that ended the change -> "Change the address", the sentence in the part, announced at once and again after the focus
 * moved (the move waits for the second read, and a screen reader stops reading when the focus moves). Every result and
 * every change of the step is said through the live region. Refresh takes away the result line and the error line of
 * the last action: the step it shows may come from another device.
 *
 * The password and the code live in this component's state only until the action ends; locking the app (Ctrl+L),
 * Cancel, success or leaving the page forgets them - but not the step.
 */
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { checkContactAddress, sameContactAddress } from '@shared/contact-address';
import { SITE_CONTACT_CODE_LENGTH, type ServerDownloadEmail, type ServerSiteContact } from '@shared/types';
import { isApiClientError, server as serverApi } from '@/api';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { Field, type FieldA11yProps } from '@/components/ui/Field';
import { PasswordInput } from '@/components/ui/PasswordInput';
import { TextInput } from '@/components/ui/TextInput';
import { T } from '@/constants/texts';
import { joinAnnouncements, useAnnouncer } from '@/context/AnnouncerContext';
import { useLock } from '@/context/LockContext';
import { normaliseResetCode } from '@/pages/ResetPasswordPage';
import { formatClock, formatLongDate, nowHHMM, toIsoDate } from '@/utils/dates';
import { errorCode, errorField, errorMessage } from '@/utils/errors';
import { withIsolated } from './isolated';
import { SVT, emailOutcome } from './serverTexts';
import { SITE } from './siteTexts';

export const SITE_CHANGE_ID = 'settings-site-change';
export const SITE_ADDRESS_ID = 'settings-site-address';
export const SITE_REPEAT_ID = 'settings-site-repeat';
export const SITE_PASSWORD_ID = 'settings-site-password';
export const SITE_CODE_ID = 'settings-site-code';
export const SITE_RESEND_ID = 'settings-site-resend';
export const SITE_CANCEL_CHANGE_ID = 'settings-site-cancel-change';
export const SITE_BACK_ID = 'settings-site-back';
export const SITE_RESULT_ID = 'settings-site-result';
export const SITE_ERROR_ID = 'settings-site-error';
const SITE_ONLY_NEW_ID = 'settings-site-only-new';
const SITE_DUTY_ID = 'settings-site-duty';
const SITE_UNTIL_ID = 'settings-site-until';
const SITE_NOTICE_ID = 'settings-site-notice';

/** The class of an e-mail address inside a sentence: isolated left to right, wrapping anywhere (server-card.css). */
export const SITE_ADDRESS_CLASS = 'site-card__address';

/**
 * Where the focus goes when a step ends ("Cancel", "Cancel the change", a refusal that ended the change): "Change the
 * address"; while that button is not offered (sending e-mail not set up), the line that says what happened.
 */
const START_FOCUS = [SITE_CHANGE_ID, SITE_RESULT_ID, SITE_ERROR_ID, SITE_BACK_ID];

type ContactField = 'address' | 'repeat' | 'password';
export type ContactFormErrors = Partial<Record<ContactField, string>>;
const FIELD_ORDER: ContactField[] = ['address', 'repeat', 'password'];
const FIELD_IDS: Record<ContactField, string> = {
  address: SITE_ADDRESS_ID,
  repeat: SITE_REPEAT_ID,
  password: SITE_PASSWORD_ID,
};

/**
 * Checks the change form as the server will (the server checks everything again): the new address passes the shared
 * check with the domains the server reported (an empty field is 'bad' too), is not the address in use, the second
 * entry is the same address (trimmed, without regard to case: a phone capitalises the first letter of the first field
 * only), and the password is there. Returns the errors to show (empty when fine).
 */
export function contactFormErrors(
  view: Pick<ServerSiteContact, 'inUse' | 'domains'>,
  address: string,
  repeat: string,
  password: string,
): ContactFormErrors {
  const found: ContactFormErrors = {};
  const check = checkContactAddress(address, view.domains);
  if (!check.ok) found.address = SITE.addressProblem(check.reason);
  else if (sameContactAddress(check.address, view.inUse)) found.address = SITE.sameAsNow;
  else if (!sameContactAddress(address, repeat)) found.repeat = SITE.mismatch;
  if (!password) found.password = SVT.passwordMissing;
  return found;
}

/**
 * The code as the server expects it - the reset page's rule: spaces and hyphens dropped, Arabic-Indic and Persian
 * digits read as 0-9 - or null when it is not 6 digits then.
 */
export function contactCode(raw: string): string | null {
  const code = normaliseResetCode(raw);
  return code.length === SITE_CONTACT_CODE_LENGTH && /^[0-9]+$/.test(code) ? code : null;
}

/** Whether "Back to the website's address" is offered: an own or unreadable address in force, a published one, nothing waiting. */
export function canGoBack(view: ServerSiteContact): boolean {
  return (view.source === 'owner' || view.savedUnreadable) && view.published !== null && view.pending === null;
}

/** The clock time of an ISO moment in this device's time zone, as the card's `{time}`. */
function clockOf(iso: string): string {
  const at = new Date(iso);
  return Number.isNaN(at.getTime()) ? iso : formatClock(nowHHMM(at));
}

/** The long date of an ISO moment in this device's time zone, as the card's `{date}`. */
function dateOf(iso: string): string {
  const at = new Date(iso);
  return Number.isNaN(at.getTime()) ? iso : formatLongDate(toIsoDate(at));
}

/** The sentences as one text for the live region, a full stop between them where a sentence does not end with one. */
function asOneText(sentences: string[]): string {
  return sentences.reduce((all, next) => (all ? joinAnnouncements(all, next) : next), '');
}

/** The field's own description (its hint, its error) followed by more sentences of the part. */
function describedBy(a11y: FieldA11yProps, ...more: string[]): string {
  return [a11y['aria-describedby'], ...more].filter(Boolean).join(' ');
}

/** The sentence of a refused action. A code e-mail the mail server refused (502 from the diary server) says that nothing changed. */
function refusalText(e: unknown, sendsCode: boolean): string {
  const message = errorMessage(e);
  return sendsCode && isApiClientError(e) && e.status === 502 && e.fromServer ? SITE.codeFailed(message) : message;
}

/**
 * What the result line says about the e-mail of a change that took effect (`email` of the answer: the e-mail to the
 * account address). An account without an e-mail address still has the copy sent to the address written on the
 * website (D12): then the part's own sentence says where the e-mail went, never "No e-mail was sent about it". With no
 * address written on the website either, nothing was sent, and that sentence is true.
 */
function noticeOutcome(email: ServerDownloadEmail | null, published: string | null): string[] {
  if (email === null) return [];
  return [email === 'noAddress' && published !== null ? SITE.noAddress : emailOutcome(email)];
}

/** What the result line shows: one paragraph per sentence (an address isolated inside its sentence), and the same as one text. */
interface Outcome {
  kind: 'success' | 'info';
  lines: ReactNode[];
  text: string;
}

type Action = 'change' | 'confirm' | 'resend' | 'cancel' | 'back';

export interface SiteContactProps {
  /** The view on screen (GET /api/server/site/contact, or the answer of the last action). */
  view: ServerSiteContact;
  /** Puts the view of an answer on screen. */
  onView: (view: ServerSiteContact) => void;
  /** Reads the view again, quietly, after a refused action: the new view (already on screen), or null when it could not be read. */
  reread: () => Promise<ServerSiteContact | null>;
  /** Counts the presses of the card's Refresh: each one takes away the result line and the error line of the last action. */
  refreshed?: number;
}

export function SiteContact({ view, onView, reread, refreshed = 0 }: SiteContactProps) {
  const { announce } = useAnnouncer();
  const { locked: appLocked } = useLock();
  const formTitleId = useId();
  const codeTitleId = useId();

  const [formOpen, setFormOpen] = useState(false);
  const [address, setAddress] = useState('');
  const [repeat, setRepeat] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState<string | null>(null);
  const [busy, setBusy] = useState<Action | null>(null);
  const busyRef = useRef(false);
  /** A refusal that belongs to no field: said in the part, above the step. */
  const [opError, setOpError] = useState<string | null>(null);
  /** The result of the last action (the result line). */
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [backOpen, setBackOpen] = useState(false);
  const [backError, setBackError] = useState<string | null>(null);
  /**
   * Where the focus goes after the render that shows the new step: the first of these ids that is on the page (the
   * element it was on may be gone), and a sentence to say once the focus is there. State, not a ref: a request made
   * after the quiet re-read renders by itself.
   */
  const [focusRequest, setFocusRequest] = useState<{ ids: string[]; say?: string } | null>(null);
  const alive = useRef(true);

  const pending = view.pending;
  const waiting = pending !== null;
  /**
   * Moves the focus after the next render; with `say`, that sentence is announced (assertively) only once the focus has
   * moved. Used when a refusal is followed by a move that waits for the second read: the sentence was said at once, and
   * a screen reader stops reading when the focus moves, so it is said again after the move.
   */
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

  // The step follows the view, also when it changed on another device (seen after Refresh or a refused action): a
  // waiting change replaces the form; when no change waits any more, nothing typed for it is kept.
  useEffect(() => {
    if (waiting) {
      setFormOpen(false);
      setAddress('');
      setRepeat('');
      setPassword('');
      setErrors({});
    } else {
      setCode('');
      setCodeError(null);
    }
  }, [waiting]);

  // Refresh shows the view as it is now, maybe with a step made on another device: the result and the error of this
  // device's last action no longer fit it, so they are not read in its place.
  useEffect(() => {
    if (!refreshed) return;
    setOutcome(null);
    setOpError(null);
  }, [refreshed]);

  const begin = (action: Action) => {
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
  const showErrors = (found: ContactFormErrors): boolean => {
    setErrors(found);
    const invalid = FIELD_ORDER.filter((k) => found[k]);
    if (!invalid.length) return false;
    announce(T.fixErrors(invalid.length), 'assertive');
    document.getElementById(FIELD_IDS[invalid[0]])?.focus();
    return true;
  };

  /**
   * A refusal of the server at one field: the sentence at the field, said as a sentence (as the Mail card says its wrong
   * password), and the focus there. When Enter was pressed in that field the focus does not move, so the screen reader
   * would not read the field again: a count alone would not tell what is wrong.
   */
  const showServerError = (field: ContactField, message: string) => {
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
    focusTo([SITE_ADDRESS_ID]);
  };

  const closeForm = () => {
    if (busyRef.current) return;
    clearForm();
    setFormOpen(false);
    setOpError(null);
    showOutcome({ kind: 'info', lines: [SITE.cancelled], text: SITE.cancelled }, START_FOCUS);
  };

  const onSend = async (event: FormEvent) => {
    event.preventDefault();
    if (busyRef.current) return;
    if (showErrors(contactFormErrors(view, address, repeat, password))) return;
    begin('change');
    try {
      const answer = await serverApi.site.contactChange({ address: address.trim(), password });
      if (!alive.current) return;
      onView(answer.contact);
      clearForm();
      setFormOpen(false);
      if (answer.email !== null) {
        // The address written on the website, typed as the new one: in use again at once, without a code.
        const sentences = [SITE.publishedTyped, ...noticeOutcome(answer.email, answer.contact.published)];
        showOutcome({ kind: 'success', lines: sentences, text: asOneText(sentences) }, [SITE_RESULT_ID]);
      } else if (answer.contact.pending) {
        focusTo([SITE_CODE_ID]);
        announce(SITE.codeSent(answer.contact.pending.address), 'polite');
      } else {
        focusTo(START_FOCUS);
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
        // A change started on another device meanwhile (its code e-mail made this one wait): its code step is shown
        // in place of the form, so the sentence stays in the part.
        setOpError(message);
        focusTo([SITE_CODE_ID], message);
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
      const now = answer.contact.inUse ?? waitingFor;
      const after = noticeOutcome(answer.email, answer.contact.published);
      showOutcome(
        {
          kind: 'success',
          lines: [withIsolated(SITE.changed, now, SITE_ADDRESS_CLASS), ...after, SITE.checkIt],
          text: asOneText([SITE.changed(now), ...after, SITE.checkIt]),
        },
        [SITE_RESULT_ID],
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
      if (!fresh.pending) {
        // The server ended the change (the fifth wrong code, expired, cancelled elsewhere, a restart): the code step is
        // gone, so its sentence stays in the part.
        setOpError(message);
        focusTo(START_FOCUS, message);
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
      const next = answer.contact.pending;
      if (next) {
        const text = SITE.resent(clockOf(next.expiresAt));
        // With the last one sent the button goes away: the focus goes to the code field.
        showOutcome({ kind: 'info', lines: [text], text }, next.resendsLeft > 0 ? null : [SITE_CODE_ID]);
      } else {
        focusTo(START_FOCUS);
      }
    } catch (e) {
      if (!alive.current) return;
      const message = refusalText(e, true);
      setOpError(message);
      announce(message, 'assertive');
      const fresh = await reread();
      if (!alive.current || !fresh) return;
      if (!fresh.pending) focusTo(START_FOCUS, message);
      else if (fresh.pending.resendsLeft <= 0) focusTo([SITE_CODE_ID], message);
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
      showOutcome({ kind: 'info', lines: [SITE.changeCancelled], text: SITE.changeCancelled }, START_FOCUS);
    } catch (e) {
      if (!alive.current) return;
      const message = errorMessage(e);
      setOpError(message);
      announce(message, 'assertive');
      const fresh = await reread();
      if (!alive.current || !fresh) return;
      if (!fresh.pending) focusTo(START_FOCUS, message);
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
    // The dialog gives the focus back to "Back to the website's address".
    showOutcome({ kind: 'info', lines: [SITE.cancelled], text: SITE.cancelled }, null);
  };

  const onBack = async (backPassword = '') => {
    if (busyRef.current || view.published === null) return;
    if (!backPassword) {
      setBackError(SVT.passwordMissing);
      return;
    }
    const published = view.published;
    begin('back');
    setBackError(null);
    try {
      const answer = await serverApi.site.contactReset({ password: backPassword });
      if (!alive.current) return;
      onView(answer.contact);
      setBackOpen(false);
      const now = answer.contact.published ?? published;
      const after = noticeOutcome(answer.email, answer.contact.published);
      // The button that opened the dialog is gone: the result takes the focus.
      showOutcome(
        {
          kind: 'success',
          lines: [withIsolated(SITE.backDone, now, SITE_ADDRESS_CLASS), ...after],
          text: asOneText([SITE.backDone(now), ...after]),
        },
        [SITE_RESULT_ID],
      );
    } catch (e) {
      if (!alive.current) return;
      // A wrong password, the lockout, a failure: said in the dialog, at the password field.
      const message = errorMessage(e);
      setBackError(message);
      const fresh = await reread();
      if (!alive.current || !fresh) return;
      if (!canGoBack(fresh)) {
        // Nothing left to go back from (done on another device, or a change confirmed there): the dialog closes and
        // the sentence stays in the part.
        setBackOpen(false);
        setBackError(null);
        setOpError(message);
        focusTo(START_FOCUS, message);
      }
    } finally {
      end();
    }
  };

  const sendingOff = view.email === 'notConfigured';
  const showForm = formOpen && !waiting;
  const backOffered = !showForm && canGoBack(view);
  const inUse = view.source === 'none' ? null : view.inUse;
  const ownInUse = view.source === 'owner' && inUse !== null;

  return (
    <>
      {/* Standing facts of the view, not events: part of the text (role none), read in order - the warnings first. */}
      {!view.formEnabled && (
        <Alert kind="warning" role="none">
          {SITE.formOff}
        </Alert>
      )}
      {sendingOff && (
        <Alert kind="warning" role="none">
          {SITE.sendingOff}
        </Alert>
      )}
      {inUse !== null ? (
        <>
          <p>{withIsolated(SITE.arrivesAt, inUse, SITE_ADDRESS_CLASS)}</p>
          {view.source === 'published' && <p>{SITE.isPublished}</p>}
          {view.source === 'owner' && view.changedAt && <p>{SITE.isOwn(dateOf(view.changedAt))}</p>}
        </>
      ) : (
        <Alert kind="warning" role="none">
          {SITE.none}
        </Alert>
      )}
      {view.savedUnreadable && (
        <Alert kind="warning" role="none">
          {SITE.savedUnreadable}
        </Alert>
      )}
      {ownInUse && view.published !== null && (
        <>
          <p>{withIsolated(SITE.onlyFormNow, view.published, SITE_ADDRESS_CLASS)}</p>
          <p>{SITE.keepReading}</p>
        </>
      )}
      {view.email === 'noAddress' && (
        <Alert kind="info" role="none">
          {SITE.noAddress}
        </Alert>
      )}

      {outcome && (
        // Focused after an action whose button went away (said through the live region; the box itself stays silent).
        <Alert kind={outcome.kind} role="none" id={SITE_RESULT_ID} tabIndex={-1}>
          {outcome.lines.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </Alert>
      )}
      {opError && (
        <Alert kind="error" role="none" id={SITE_ERROR_ID} tabIndex={-1}>
          {opError}
        </Alert>
      )}

      {pending ? (
        // A real form: Enter (Go on a phone keyboard) confirms.
        <form className="form stack-sm server-card__form" onSubmit={(e) => void onConfirm(e)} noValidate aria-labelledby={codeTitleId}>
          <h4 id={codeTitleId}>{SITE.pendingTitle}</h4>
          <p>{withIsolated(SITE.codeSent, pending.address, SITE_ADDRESS_CLASS)}</p>
          <p id={SITE_UNTIL_ID}>{SITE.codeUntil(clockOf(pending.expiresAt))}</p>
          <p className="text-muted">{SITE.noMail}</p>
          <p className="text-muted">{SITE.pendingNotYou}</p>
          <Field id={SITE_CODE_ID} label={T.resetCode} hint={T.resetCodeHint} error={codeError} required>
            {(a11y) => (
              <TextInput
                {...a11y}
                aria-describedby={describedBy(a11y, SITE_UNTIL_ID)}
                // The reset page's code field: the code from Mail offered above the keyboard, the number pad, never
                // type="number" (it would drop the leading zeros of the code).
                autoComplete="one-time-code"
                inputMode="numeric"
                dir="ltr"
                maxLength={12}
                autoCapitalize="off"
                spellCheck={false}
                value={code}
                onChange={(e) => {
                  setCode(e.currentTarget.value);
                  if (codeError) setCodeError(null);
                }}
              />
            )}
          </Field>
          <div className="cluster">
            <Button type="submit" loading={busy === 'confirm'}>
              {T.confirm}
            </Button>
            {pending.resendsLeft > 0 && (
              <Button variant="secondary" id={SITE_RESEND_ID} loading={busy === 'resend'} onClick={() => void onResend()}>
                {SITE.resend}
              </Button>
            )}
            <Button variant="secondary" id={SITE_CANCEL_CHANGE_ID} loading={busy === 'cancel'} onClick={() => void onCancelChange()}>
              {SITE.cancelChange}
            </Button>
          </div>
        </form>
      ) : showForm ? (
        <form className="form stack-sm server-card__form" onSubmit={(e) => void onSend(e)} noValidate aria-labelledby={formTitleId}>
          <h4 id={formTitleId}>{SITE.formTitle}</h4>
          {view.published !== null && <p id={SITE_ONLY_NEW_ID}>{withIsolated(SITE.onlyFormNew, view.published, SITE_ADDRESS_CLASS)}</p>}
          <Field id={SITE_ADDRESS_ID} label={SITE.newAddress} hint={SITE.newAddressHint} error={errors.address ?? null} required>
            {(a11y) => (
              <TextInput
                {...a11y}
                // What keeps showing the published address (D3) and the duty of that mailbox are read with the field:
                // the focus lands here when the form opens, past the sentence above it.
                aria-describedby={describedBy(a11y, view.published !== null ? SITE_ONLY_NEW_ID : '', SITE_DUTY_ID)}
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
          <p id={SITE_DUTY_ID} className="server-card__warning">
            {SITE.duty}
          </p>
          <Field id={SITE_REPEAT_ID} label={SITE.repeat} error={errors.repeat ?? null} required>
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
          <Field id={SITE_PASSWORD_ID} label={SVT.password} error={errors.password ?? null} required>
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
          <p id={SITE_NOTICE_ID} className="text-muted">
            {SITE.noticeHint}
          </p>
          <div className="cluster">
            <Button type="submit" loading={busy === 'change'} aria-describedby={SITE_NOTICE_ID}>
              {SITE.sendCode}
            </Button>
            <Button variant="secondary" onClick={closeForm} disabled={busy === 'change'}>
              {T.cancel}
            </Button>
          </div>
        </form>
      ) : (
        (!sendingOff || backOffered) && (
          <div className="cluster">
            {!sendingOff && (
              <Button id={SITE_CHANGE_ID} onClick={openForm}>
                {SITE.change}
              </Button>
            )}
            {backOffered && (
              <Button variant="secondary" id={SITE_BACK_ID} aria-haspopup="dialog" onClick={openBack}>
                {SITE.back}
              </Button>
            )}
          </div>
        )
      )}

      <ConfirmDialog
        open={backOpen}
        title={SITE.backTitle}
        message={view.published !== null ? <p>{withIsolated(SITE.backMessage, view.published, SITE_ADDRESS_CLASS)}</p> : null}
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
