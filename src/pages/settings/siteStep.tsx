/**
 * What the two address parts of the owner's "Website" card share (docs/server-tasks/SITE-CARD.md,
 * docs/server-tasks/OWNER-PAGE.md B.8): SiteShown.tsx, "The address written on the website", and SiteContact.tsx,
 * where the messages of the "Contact us" form arrive. Both parts read the one view of GET /api/server/site/contact.
 *
 * The step of a change that waits for its code (`SiteCodeStep`): there is one waiting change per server, of either
 * kind (`ServerSiteContactPending.kind`), so this step is on the page at most once - in the part of its kind, which
 * gives it its own sentence about what stays as it is until the code is typed (`until`). Its ids are therefore the same
 * for both kinds. The part that renders it keeps the code in its own state, handles "Confirm", "Send the code again"
 * and "Cancel the change", and says what happened in its own result line; the other part says that a change of the
 * other address waits, and offers neither its "Change" nor its "Back" until that change ends.
 *
 * The helpers below word the sentences of both parts the same way: a clock time and a long date on this device, the
 * sentences of a result as one text for the live region, a field's description followed by more sentences of the part,
 * a refused code e-mail, and what is said about the e-mail of a change that took effect.
 */
import { useId, type FormEvent, type ReactNode } from 'react';
import { SITE_CONTACT_CODE_LENGTH, type ServerDownloadEmail, type ServerSiteContactPending } from '@shared/types';
import { isApiClientError } from '@/api';
import { Button } from '@/components/ui/Button';
import { Field, type FieldA11yProps } from '@/components/ui/Field';
import { TextInput } from '@/components/ui/TextInput';
import { T } from '@/constants/texts';
import { joinAnnouncements } from '@/context/AnnouncerContext';
import { normaliseResetCode } from '@/pages/ResetPasswordPage';
import { formatClock, formatLongDate, nowHHMM, toIsoDate } from '@/utils/dates';
import { errorMessage } from '@/utils/errors';
import { withIsolated } from './isolated';
import { emailOutcome } from './serverTexts';
import { SITE } from './siteTexts';

export const SITE_CODE_ID = 'settings-site-code';
export const SITE_RESEND_ID = 'settings-site-resend';
export const SITE_CANCEL_CHANGE_ID = 'settings-site-cancel-change';
const SITE_UNTIL_ID = 'settings-site-until';

/** The class of an e-mail address inside a sentence: isolated left to right, wrapping anywhere (server-card.css). */
export const SITE_ADDRESS_CLASS = 'site-card__address';

/** The actions of a part; the one running now shows a spinner on its button. */
export type SiteAction = 'change' | 'confirm' | 'resend' | 'cancel' | 'back';

/**
 * The code as the server expects it - the reset page's rule: spaces and hyphens dropped, Arabic-Indic and Persian
 * digits read as 0-9 - or null when it is not 6 digits then.
 */
export function contactCode(raw: string): string | null {
  const code = normaliseResetCode(raw);
  return code.length === SITE_CONTACT_CODE_LENGTH && /^[0-9]+$/.test(code) ? code : null;
}

/** The clock time of an ISO moment in this device's time zone, as the card's `{time}`. */
export function clockOf(iso: string): string {
  const at = new Date(iso);
  return Number.isNaN(at.getTime()) ? iso : formatClock(nowHHMM(at));
}

/** The long date of an ISO moment in this device's time zone, as the card's `{date}`. */
export function dateOf(iso: string): string {
  const at = new Date(iso);
  return Number.isNaN(at.getTime()) ? iso : formatLongDate(toIsoDate(at));
}

/** The sentences as one text for the live region, a full stop between them where a sentence does not end with one. */
export function asOneText(sentences: string[]): string {
  return sentences.reduce((all, next) => (all ? joinAnnouncements(all, next) : next), '');
}

/** The field's own description (its hint, its error) followed by more sentences of the part (empty ids are left out). */
export function describedBy(a11y: FieldA11yProps, ...more: string[]): string {
  return [a11y['aria-describedby'], ...more].filter(Boolean).join(' ');
}

/** The sentence of a refused action. A code e-mail the mail server refused (502 from the diary server) says that nothing changed. */
export function refusalText(e: unknown, sendsCode: boolean): string {
  const message = errorMessage(e);
  return sendsCode && isApiClientError(e) && e.status === 502 && e.fromServer ? SITE.codeFailed(message) : message;
}

/**
 * What the result line says about the e-mail of a change that took effect (`email` of the answer: the e-mail to the
 * account address). The copy of every such e-mail goes to the ORIGINAL address of the website, for both parts (D12 as
 * the owner page changed it, design B.6 rule 2): an account without an e-mail address still has that copy, so the
 * part's own sentence says where the e-mail went, never "No e-mail was sent about it". With no original address either,
 * nothing was sent, and that sentence is true.
 */
export function noticeOutcome(email: ServerDownloadEmail | null, original: string | null): string[] {
  if (email === null) return [];
  return [email === 'noAddress' && original !== null ? SITE.noAddress : emailOutcome(email)];
}

/** What the result line shows: one paragraph per sentence (an address isolated inside its sentence), and the same as one text. */
export interface Outcome {
  kind: 'success' | 'info';
  lines: ReactNode[];
  text: string;
}

export interface SiteCodeStepProps {
  /** The change that waits for its code - of the kind of the part that renders this step. */
  pending: ServerSiteContactPending;
  /** The part's own sentence: until when the code works, and what stays as it is until then. */
  until: string;
  /** The code typed so far, and the sentence of a code that was refused or is not 6 digits. */
  code: string;
  codeError: string | null;
  /** The action of the part that runs now. */
  busy: SiteAction | null;
  onCodeChange: (code: string) => void;
  onConfirm: (event: FormEvent) => void;
  onResend: () => void;
  onCancelChange: () => void;
}

/**
 * The step of a change that waits for its code: a real form (Enter, or Go on a phone keyboard, confirms) named by its
 * h4, where the code was sent, until when it works, the spam folder, what to do when the owner did not ask for it, the
 * code field (the reset page's field; its description holds the hint and the part's `until` sentence), "Confirm",
 * "Send the code again" (while the server still allows it) and "Cancel the change".
 */
export function SiteCodeStep({ pending, until, code, codeError, busy, onCodeChange, onConfirm, onResend, onCancelChange }: SiteCodeStepProps) {
  const titleId = useId();
  return (
    <form className="form stack-sm server-card__form" onSubmit={onConfirm} noValidate aria-labelledby={titleId}>
      <h4 id={titleId}>{SITE.pendingTitle}</h4>
      <p>{withIsolated(SITE.codeSent, pending.address, SITE_ADDRESS_CLASS)}</p>
      <p id={SITE_UNTIL_ID}>{until}</p>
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
            onChange={(e) => onCodeChange(e.currentTarget.value)}
          />
        )}
      </Field>
      <div className="cluster">
        <Button type="submit" loading={busy === 'confirm'}>
          {T.confirm}
        </Button>
        {pending.resendsLeft > 0 && (
          <Button variant="secondary" id={SITE_RESEND_ID} loading={busy === 'resend'} onClick={onResend}>
            {SITE.resend}
          </Button>
        )}
        <Button variant="secondary" id={SITE_CANCEL_CHANGE_ID} loading={busy === 'cancel'} onClick={onCancelChange}>
          {SITE.cancelChange}
        </Button>
      </div>
    </form>
  );
}
