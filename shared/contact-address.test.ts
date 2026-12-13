/**
 * The checks of the two addresses the owner chooses in the Website card (shared/contact-address.ts;
 * docs/server-tasks/SITE-CARD.md, docs/server-tasks/OWNER-PAGE.md part B): `checkContactAddress` for the "Contact us"
 * form, `checkShownAddress` for the address written on the website. The samples of the first are the table of the
 * gaps check (`isMailAddress` alone lets control characters and non-ASCII letters through) plus Gmail samples: upper
 * case, googlemail.com, a +tag, other domains, a non-ASCII letter, a control character, 255 characters. The second adds
 * Gmail's username rule: every character that RFC 6068 would need encoded in a `mailto:` link, two dots in a row and
 * a dot at either end. The server's own test asserts that every value accepted here also passes `isMailAddress`
 * (server/src/mail/mime.ts).
 */
import { describe, expect, it } from 'vitest';
import {
  CONTACT_ADDRESS_DOMAINS,
  CONTACT_ADDRESS_MAX,
  checkContactAddress,
  checkShownAddress,
  sameContactAddress,
  type ContactAddressProblem,
  type ShownAddressProblem,
} from './contact-address';

/** A character given by its number, so that no invisible character stands in this file. */
const ch = (code: number): string => String.fromCharCode(code);

/** An address of exactly `length` characters on gmail.com. */
const ofLength = (length: number): string => `${'a'.repeat(length - '@gmail.com'.length)}@gmail.com`;

function refusal(value: unknown, domains?: readonly string[]): ContactAddressProblem | 'accepted' {
  const result = domains ? checkContactAddress(value, domains) : checkContactAddress(value);
  return result.ok ? 'accepted' : result.reason;
}

describe('the rule', () => {
  it('Gmail only, at most 254 characters', () => {
    expect(CONTACT_ADDRESS_DOMAINS).toEqual(['gmail.com', 'googlemail.com']);
    expect(Object.isFrozen(CONTACT_ADDRESS_DOMAINS)).toBe(true);
    expect(CONTACT_ADDRESS_MAX).toBe(254);
  });
});

describe('checkContactAddress: accepted addresses', () => {
  it('a plain Gmail address, kept exactly as typed', () => {
    expect(checkContactAddress('owner@gmail.com')).toEqual({ ok: true, address: 'owner@gmail.com' });
  });

  it('upper case, googlemail.com and a +tag: the owner\'s spelling is kept', () => {
    expect(checkContactAddress('Owner.Name@GMAIL.COM')).toEqual({ ok: true, address: 'Owner.Name@GMAIL.COM' });
    expect(checkContactAddress('first.last@Gmail.Com')).toEqual({ ok: true, address: 'first.last@Gmail.Com' });
    expect(checkContactAddress('owner@googlemail.com')).toEqual({ ok: true, address: 'owner@googlemail.com' });
    expect(checkContactAddress('owner@GoogleMail.COM')).toEqual({ ok: true, address: 'owner@GoogleMail.COM' });
    expect(checkContactAddress('owner+site@gmail.com')).toEqual({ ok: true, address: 'owner+site@gmail.com' });
    expect(checkContactAddress('owner.name+contact-form_1@gmail.com')).toEqual({ ok: true, address: 'owner.name+contact-form_1@gmail.com' });
  });

  it('white space at both ends is removed (a pasted line), and only there', () => {
    expect(checkContactAddress('  owner@gmail.com  ')).toEqual({ ok: true, address: 'owner@gmail.com' });
    expect(checkContactAddress(`${ch(9)}owner@gmail.com${ch(10)}`)).toEqual({ ok: true, address: 'owner@gmail.com' });
    expect(checkContactAddress(`owner@gmail.com${ch(13)}${ch(10)}`)).toEqual({ ok: true, address: 'owner@gmail.com' });
    expect(checkContactAddress(`${ch(0xa0)}owner@gmail.com${ch(0xfeff)}`)).toEqual({ ok: true, address: 'owner@gmail.com' });
  });

  it('254 characters are accepted, 255 are not', () => {
    expect(ofLength(254)).toHaveLength(254);
    expect(checkContactAddress(ofLength(254))).toEqual({ ok: true, address: ofLength(254) });
    expect(ofLength(255)).toHaveLength(255);
    expect(refusal(ofLength(255))).toBe('bad');
    // The limit counts the trimmed address.
    expect(refusal(`  ${ofLength(254)}  `)).toBe('accepted');
  });
});

describe('checkContactAddress: the table of the gaps check (isMailAddress accepts the first four)', () => {
  it.each<[string, string, ContactAddressProblem]>([
    ['U+0001 before the "@"', `own${ch(1)}er@gmail.com`, 'bad'],
    ['DEL (U+007F) before the "@"', `own${ch(0x7f)}er@gmail.com`, 'bad'],
    ['the C1 control U+0085 before the "@"', `own${ch(0x85)}er@gmail.com`, 'bad'],
    ['a non-ASCII letter before the "@"', `dan${ch(0xe9)}@gmail.com`, 'notLatin'],
    ['a domain ending in a dot', 'owner@gmail.com.', 'bad'],
    ['"<" before the "@"', 'own<er@gmail.com', 'bad'],
    ['"," before the "@"', 'own,er@gmail.com', 'bad'],
  ])('%s: %#', (_label, value, reason) => {
    expect(refusal(value)).toBe(reason);
  });
});

describe('checkContactAddress: refused addresses', () => {
  it('not a string, or nothing in it: "bad"', () => {
    for (const value of [undefined, null, 42, true, {}, ['owner@gmail.com'], { address: 'owner@gmail.com' }, '', '   ', `${ch(9)}${ch(10)}`]) {
      expect(refusal(value), String(JSON.stringify(value))).toBe('bad');
    }
  });

  it('every control character, wherever it stands inside the address: "bad"', () => {
    const controls = [0, 1, 8, 9, 10, 11, 12, 13, 27, 31, 0x7f, 0x80, 0x85, 0x9f, 0x2028, 0x2029];
    for (const code of controls) {
      for (const value of [`own${ch(code)}er@gmail.com`, `owner@gm${ch(code)}ail.com`, `owner${ch(code)}@gmail.com`, `owner@gmail.com${ch(code)}x`]) {
        expect(refusal(value), `U+${code.toString(16).padStart(4, '0')} in ${JSON.stringify(value)}`).toBe('bad');
      }
    }
    // At the very end, a control character that is not white space is not trimmed away.
    expect(refusal(`owner@gmail.com${ch(0)}`)).toBe('bad');
    expect(refusal(`owner@gmail.com${ch(0x85)}`)).toBe('bad');
  });

  it('a letter of another keyboard or script: "notLatin"', () => {
    for (const value of [
      // Hebrew letters, as typed with the Hebrew keyboard
      `${ch(0x5d3)}${ch(0x5e0)}${ch(0x5d9)}@gmail.com`,
      // a Cyrillic "a" that looks like the Latin one, in the domain
      `owner@gm${ch(0x430)}il.com`,
      // the full-width at sign
      `owner${ch(0xff20)}gmail.com`,
      // a no-break space and a zero-width space inside
      `owner${ch(0xa0)}name@gmail.com`,
      `owner${ch(0x200b)}@gmail.com`,
      // an accented letter in the domain
      `owner@gm${ch(0xe1)}il.com`,
    ]) {
      expect(refusal(value), JSON.stringify(value)).toBe('notLatin');
    }
  });

  it('not of the shape name@domain: "bad"', () => {
    for (const value of [
      'owner name@gmail.com',
      'owner@gmail com',
      'owner',
      'owner@',
      '@gmail.com',
      'owner@gmail',
      'owner@@gmail.com',
      'own@er@gmail.com',
      'owner@-gmail.com',
      'owner@gmail-.com',
      'owner@gmail..com',
      'owner@.gmail.com',
      'owner@gmail.com.',
      'owner@gmail_mail.com',
      '<owner@gmail.com>',
      'Owner <owner@gmail.com>',
      '"owner"@gmail.com',
      'own>er@gmail.com',
      'own(er)@gmail.com',
      'own[er]@gmail.com',
      'own\\er@gmail.com',
      'own;er@gmail.com',
      'own:er@gmail.com',
      'owner@gmail.com,other@gmail.com',
      'owner@[127.0.0.1]',
    ]) {
      expect(refusal(value), value).toBe('bad');
    }
  });

  it('a valid address of another provider: "notGmail"', () => {
    for (const value of [
      'owner@outlook.com',
      'owner@example.org',
      'OWNER@YAHOO.COM',
      'owner@gmail.co',
      'owner@gmail.co.il',
      'owner@mail.gmail.com',
      'owner@gmail.com.example.org',
      'owner@notgmail.com',
      'owner@googlemail.org',
      'gmail.com@example.org',
    ]) {
      expect(refusal(value), value).toBe('notGmail');
    }
  });
});

describe('checkContactAddress: the order of the checks', () => {
  it('a control character is "bad" also in an address with a Hebrew letter or of another provider', () => {
    expect(refusal(`${ch(0x5d3)}${ch(1)}@gmail.com`)).toBe('bad');
    expect(refusal(`own${ch(1)}er@outlook.com`)).toBe('bad');
  });

  it('a non-ASCII letter is "notLatin" before the length and the shape are checked', () => {
    expect(refusal(`${ch(0x5d3)}${'a'.repeat(300)}@gmail.com`)).toBe('notLatin');
    expect(refusal(`${ch(0x5d3)} name@gmail`)).toBe('notLatin');
  });

  it('the length and the shape come before the domain: an address of another provider that is too long or malformed is "bad"', () => {
    expect(refusal(`${'a'.repeat(250)}@outlook.com`)).toBe('bad');
    expect(refusal('owner name@outlook.com')).toBe('bad');
    expect(refusal('owner@outlook.com.')).toBe('bad');
  });
});

describe('checkContactAddress: the list of domains', () => {
  it('uses the list it is given (the card passes the one the server reported)', () => {
    expect(checkContactAddress('owner@example.org', ['example.org'])).toEqual({ ok: true, address: 'owner@example.org' });
    expect(refusal('owner@gmail.com', ['example.org'])).toBe('notGmail');
    expect(refusal('owner@gmail.com', [])).toBe('notGmail');
  });

  it('compares the domains without regard to case, on both sides', () => {
    expect(checkContactAddress('Owner@Example.ORG', ['EXAMPLE.org'])).toEqual({ ok: true, address: 'Owner@Example.ORG' });
    expect(checkContactAddress('owner@GMAIL.com', ['Gmail.Com'])).toEqual({ ok: true, address: 'owner@GMAIL.com' });
  });

  it('the shape is checked whatever the list holds', () => {
    expect(refusal('owner@example', ['example'])).toBe('bad');
    expect(refusal(`own${ch(1)}er@example.org`, ['example.org'])).toBe('bad');
  });
});

function shownRefusal(value: unknown, domains?: readonly string[]): ShownAddressProblem | 'accepted' {
  const result = domains ? checkShownAddress(value, domains) : checkShownAddress(value);
  return result.ok ? 'accepted' : result.reason;
}

describe('checkShownAddress: the address written on the website', () => {
  it('accepts a Gmail address of letters, digits and single inner dots, kept exactly as typed (trimmed)', () => {
    expect(checkShownAddress('owner@gmail.com')).toEqual({ ok: true, address: 'owner@gmail.com' });
    expect(checkShownAddress('Owner.Name@GMAIL.COM')).toEqual({ ok: true, address: 'Owner.Name@GMAIL.COM' });
    expect(checkShownAddress('first.last@googlemail.com')).toEqual({ ok: true, address: 'first.last@googlemail.com' });
    expect(checkShownAddress('a1.b2.c3@gmail.com')).toEqual({ ok: true, address: 'a1.b2.c3@gmail.com' });
    expect(checkShownAddress('12345@gmail.com')).toEqual({ ok: true, address: '12345@gmail.com' });
    expect(checkShownAddress('a@gmail.com')).toEqual({ ok: true, address: 'a@gmail.com' });
    expect(checkShownAddress(`${ch(9)}site.contact@gmail.com${ch(10)}`)).toEqual({ ok: true, address: 'site.contact@gmail.com' });
    expect(checkShownAddress(' owner@gmail.com ')).toEqual({ ok: true, address: 'owner@gmail.com' });
    expect(checkShownAddress(ofLength(254))).toEqual({ ok: true, address: ofLength(254) });
  });

  it('refuses every character that RFC 6068 needs encoded in a mailto: link: "gmailName", or "bad" where the address check already refuses it', () => {
    // The example of the design: a mailto: link would read it as "to a, Cc x@gmail.com".
    expect(shownRefusal('a?cc=x@gmail.com')).toBe('gmailName');
    for (const sign of ['%', '/', '?', '#', '&', '=']) {
      expect(checkContactAddress(`own${sign}er@gmail.com`).ok, `${sign} passes the address check`).toBe(true);
      expect(shownRefusal(`own${sign}er@gmail.com`), sign).toBe('gmailName');
    }
    for (const sign of ['[', ']', ';']) expect(shownRefusal(`own${sign}er@gmail.com`), sign).toBe('bad');
  });

  it('refuses every other sign before the "@", a +tag and the underscore included: "gmailName"', () => {
    for (const sign of ['+', '_', '-', "'", '!', '$', '*', '^', '`', '{', '|', '}', '~']) {
      expect(shownRefusal(`own${sign}er@gmail.com`), sign).toBe('gmailName');
    }
    expect(shownRefusal('owner+site@gmail.com')).toBe('gmailName');
    expect(shownRefusal('owner.name+contact-form_1@gmail.com')).toBe('gmailName');
  });

  it('refuses two dots in a row and a dot at either end of the name: "gmailName"', () => {
    for (const value of ['own..er@gmail.com', '.owner@gmail.com', 'owner.@gmail.com', '..@gmail.com', '.@gmail.com', 'a...b@gmail.com']) {
      expect(shownRefusal(value), value).toBe('gmailName');
    }
  });

  it('the reasons of the address check come first: "bad", "notLatin" and "notGmail" as for the form', () => {
    for (const value of [undefined, null, 42, '', '   ', 'owner', 'owner@gmail', `own${ch(1)}er@gmail.com`, ofLength(255)]) {
      expect(shownRefusal(value), String(JSON.stringify(value))).toBe('bad');
    }
    expect(shownRefusal(`${ch(0x5d3)}${ch(0x5e0)}${ch(0x5d9)}@gmail.com`)).toBe('notLatin');
    expect(shownRefusal('own_er@outlook.com')).toBe('notGmail');
    expect(shownRefusal('a?cc=x@example.org')).toBe('notGmail');
  });

  it('uses the list of domains it is given, and the username rule whatever the list holds', () => {
    expect(checkShownAddress('owner@example.org', ['example.org'])).toEqual({ ok: true, address: 'owner@example.org' });
    expect(shownRefusal('owner@gmail.com', ['example.org'])).toBe('notGmail');
    expect(shownRefusal('own_er@example.org', ['example.org'])).toBe('gmailName');
  });

  it('never accepts what the address of the form would refuse', () => {
    const samples = ['owner@gmail.com', 'owner+site@gmail.com', 'a?cc=x@gmail.com', 'own;er@gmail.com', 'owner@outlook.com', `dan${ch(0xe9)}@gmail.com`, 'own..er@gmail.com', ofLength(254), ofLength(255)];
    for (const value of samples) {
      if (checkShownAddress(value).ok) expect(checkContactAddress(value).ok, value).toBe(true);
    }
  });
});

describe('sameContactAddress', () => {
  it('ignores case and white space at both ends', () => {
    expect(sameContactAddress('Owner@Gmail.com', 'owner@gmail.com')).toBe(true);
    expect(sameContactAddress('  owner@gmail.com ', 'OWNER@GMAIL.COM')).toBe(true);
    expect(sameContactAddress('owner@gmail.com', 'owner@gmail.com')).toBe(true);
  });

  it('different addresses, or a missing one, are not the same', () => {
    expect(sameContactAddress('owner@gmail.com', 'owner@googlemail.com')).toBe(false);
    expect(sameContactAddress('owner+site@gmail.com', 'owner@gmail.com')).toBe(false);
    expect(sameContactAddress('owner@gmail.com', null)).toBe(false);
    expect(sameContactAddress(undefined, 'owner@gmail.com')).toBe(false);
    expect(sameContactAddress(null, null)).toBe(false);
    expect(sameContactAddress('', '')).toBe(false);
    expect(sameContactAddress('  ', ' ')).toBe(false);
  });
});
