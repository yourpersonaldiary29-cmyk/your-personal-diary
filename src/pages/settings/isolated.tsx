/**
 * A value that is always written left to right - a file name, an e-mail address - inside a sentence of the UI
 * language, isolated for bidirectional text, so that in Hebrew or Arabic it neither takes the punctuation around it
 * along nor jumps to the wrong side (moved here from ServerDownloads.tsx; used there and by the Website card's
 * "Contact us" part, SiteContact.tsx).
 */
import type { ReactNode } from 'react';

/**
 * `text(value)` with the value in a `<bdi dir="ltr">` (with `className`, when given): the sentence is built with a
 * mark in place of the value and split at it, so the translation decides where the value stands.
 */
export function withIsolated(text: (value: string) => string, value: string, className?: string): ReactNode {
  // A character no translation contains (U+0000), given by number: written as an escape it could end up in the file
  // as the character itself.
  const mark = String.fromCharCode(0);
  const [before, after = ''] = text(mark).split(mark);
  return (
    <>
      {before}
      <bdi dir="ltr" className={className}>
        {value}
      </bdi>
      {after}
    </>
  );
}
