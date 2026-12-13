/**
 * The check of the domain name the owner types in the Domain card (shared/domain-name.ts;
 * docs/server-tasks/OWNER-PAGE.md part C): every reason, Hebrew letters, the cleaning of a pasted address (scheme,
 * path, query, fragment, trailing dot, "www.", capitals), numeric addresses, the server's own and the reserved names,
 * and the limits of a part (63 characters) and of a name (253 characters). The card and the server use the same check.
 */
import { describe, expect, it } from 'vitest';
import { DOMAIN_LABEL_MAX, DOMAIN_NAME_MAX, checkDomainName, isOurName, type DomainNameProblem } from './domain-name';

/** A character given by its number, so that no invisible or right-to-left character stands in this file. */
const ch = (code: number): string => String.fromCharCode(code);

/** "דומיין" (domain), as typed with the Hebrew keyboard. */
const HEBREW_WORD = [0x5d3, 0x5d5, 0x5de, 0x5d9, 0x5d9, 0x5df].map(ch).join('');

function refusal(value: unknown, ours?: readonly string[]): DomainNameProblem | 'accepted' {
  const result = ours ? checkDomainName(value, ours) : checkDomainName(value);
  return result.ok ? 'accepted' : result.reason;
}

/** A name of exactly `length` characters: three parts of 63 letters, then one part of letters for the rest. */
const nameOfLength = (length: number): string => {
  const first = `${'a'.repeat(63)}.${'b'.repeat(63)}.${'c'.repeat(63)}.`;
  return `${first}${'d'.repeat(length - first.length)}`;
};

describe('the limits', () => {
  it('a part has at most 63 characters, a name at most 253', () => {
    expect(DOMAIN_LABEL_MAX).toBe(63);
    expect(DOMAIN_NAME_MAX).toBe(253);
  });
});

describe('checkDomainName: accepted names', () => {
  it('a plain name, in lower case; white space at both ends and capitals do not count as cleaning', () => {
    expect(checkDomainName('yourpersonaldiary.app')).toEqual({ ok: true, name: 'yourpersonaldiary.app', cleaned: false });
    expect(checkDomainName('  YourPersonalDiary.APP  ')).toEqual({ ok: true, name: 'yourpersonaldiary.app', cleaned: false });
    expect(checkDomainName(`${ch(9)}my-diary.example.org${ch(10)}`)).toEqual({ ok: true, name: 'my-diary.example.org', cleaned: false });
    expect(checkDomainName('xn--4dbrk0ce.example.com')).toEqual({ ok: true, name: 'xn--4dbrk0ce.example.com', cleaned: false });
    expect(checkDomainName('a1.b2')).toEqual({ ok: true, name: 'a1.b2', cleaned: false });
  });

  it('a pasted address is cleaned: the scheme, the path, the query, the fragment, a trailing dot and a leading "www."', () => {
    const cleaned = (name: string) => ({ ok: true, name, cleaned: true });
    expect(checkDomainName('https://yourpersonaldiary.app')).toEqual(cleaned('yourpersonaldiary.app'));
    expect(checkDomainName('http://yourpersonaldiary.app/')).toEqual(cleaned('yourpersonaldiary.app'));
    expect(checkDomainName('HTTPS://WWW.YourPersonalDiary.App/about/he/?x=1#top')).toEqual(cleaned('yourpersonaldiary.app'));
    expect(checkDomainName('yourpersonaldiary.app/privacy/en/')).toEqual(cleaned('yourpersonaldiary.app'));
    expect(checkDomainName('yourpersonaldiary.app?ref=1')).toEqual(cleaned('yourpersonaldiary.app'));
    expect(checkDomainName('yourpersonaldiary.app#contact')).toEqual(cleaned('yourpersonaldiary.app'));
    expect(checkDomainName('yourpersonaldiary.app.')).toEqual(cleaned('yourpersonaldiary.app'));
    expect(checkDomainName('www.yourpersonaldiary.app')).toEqual(cleaned('yourpersonaldiary.app'));
    expect(checkDomainName('  https://www.yourpersonaldiary.app./  ')).toEqual(cleaned('yourpersonaldiary.app'));
  });

  it('only one leading "www." is removed, and only when a dot still follows it', () => {
    expect(checkDomainName('www.www.example.app')).toEqual({ ok: true, name: 'www.example.app', cleaned: true });
    expect(checkDomainName('www.com')).toEqual({ ok: true, name: 'www.com', cleaned: false });
    expect(checkDomainName('wwwexample.app')).toEqual({ ok: true, name: 'wwwexample.app', cleaned: false });
    expect(checkDomainName('www2.example.app')).toEqual({ ok: true, name: 'www2.example.app', cleaned: false });
    expect(checkDomainName('shop.www.example.app')).toEqual({ ok: true, name: 'shop.www.example.app', cleaned: false });
  });

  it('a part of 63 characters and a name of 253 characters are accepted; 64 and 254 are "bad"', () => {
    expect(checkDomainName(`${'a'.repeat(63)}.app`)).toEqual({ ok: true, name: `${'a'.repeat(63)}.app`, cleaned: false });
    expect(refusal(`${'a'.repeat(64)}.app`)).toBe('bad');
    expect(nameOfLength(253)).toHaveLength(253);
    expect(checkDomainName(nameOfLength(253))).toEqual({ ok: true, name: nameOfLength(253), cleaned: false });
    expect(refusal(nameOfLength(254))).toBe('bad');
    // The trailing dot does not count.
    expect(checkDomainName(`${nameOfLength(253)}.`)).toEqual({ ok: true, name: nameOfLength(253), cleaned: true });
  });
});

describe('checkDomainName: every reason', () => {
  it('"empty": nothing typed, not a string, or nothing left after cleaning', () => {
    for (const value of ['', '   ', `${ch(9)}${ch(10)}`, 'https://', 'http:///about/', '/', '?x', '#top', '.', undefined, null, 42, {}]) {
      expect(refusal(value), String(JSON.stringify(value))).toBe('empty');
    }
  });

  it('"latinOnly": a Hebrew name, an accented letter, another script, a control character or an invisible space', () => {
    for (const value of [
      `${HEBREW_WORD}.com`,
      `https://${HEBREW_WORD}.co.il/`,
      `example.${HEBREW_WORD}`,
      `ex${ch(0xe4)}mple.com`,
      `ex${ch(0x430)}mple.com`,
      `example${ch(0x3002)}com`,
      `exa${ch(9)}mple.com`,
      `exa${ch(0x200b)}mple.com`,
    ]) {
      expect(refusal(value), JSON.stringify(value)).toBe('latinOnly');
    }
  });

  it('"wildcard": a name with "*"', () => {
    for (const value of ['*', '*.example.com', 'https://*.example.com/', 'ex*ample.com']) expect(refusal(value), value).toBe('wildcard');
  });

  it('"ip": IPv4 and IPv6 addresses, a port, and a last part of digits only', () => {
    for (const value of ['1.2.3.4', '192.168.0.1', 'https://203.0.113.7/about/', '::1', '[2001:db8::1]', 'https://[2001:db8::1]/', '2001:db8::1', 'example.com:8080', 'example.123', '1234']) {
      expect(refusal(value), value).toBe('ip');
    }
  });

  it('"oneWord": a single part', () => {
    for (const value of ['example', 'com', 'https://example/', 'www', 'www.', 'yourpersonaldiary']) expect(refusal(value), value).toBe('oneWord');
  });

  it('"bad": not a DNS name', () => {
    for (const value of [
      'exa_mple.com',
      'exa mple.com',
      '-example.com',
      'example-.com',
      'example.-com',
      'example..com',
      '.example.com',
      'example.com..',
      'owner@example.com',
      'example.com,example.org',
      'exa%mple.com',
      'example.c_m',
    ]) {
      expect(refusal(value), value).toBe('bad');
    }
  });

  it('"ours": fly.dev, localhost, the reserved endings and home.arpa, with every name under them', () => {
    for (const value of [
      'fly.dev',
      'yourpersonaldiary.fly.dev',
      'https://yourpersonaldiary-staging.fly.dev/',
      'www.fly.dev',
      'localhost',
      'diary.localhost',
      'printer.local',
      'db.internal',
      'name.invalid',
      'site.test',
      'my.example',
      'home.arpa',
      'router.home.arpa',
    ]) {
      expect(refusal(value), value).toBe('ours');
    }
    // Close, but not the same names.
    for (const value of ['notfly.dev', 'fly.dev.example.app', 'localhost.app', 'test.app', 'examples.app', 'my-local.app', 'arpa.app']) {
      expect(refusal(value), value).toBe('accepted');
    }
  });

  it('"ours": the names the server passes (its public host, the DIARY_EXTRA_HOSTS names), compared as host names', () => {
    expect(refusal('diary.example.net', ['diary.example.net'])).toBe('ours');
    expect(refusal('https://www.Diary.Example.net/', ['diary.example.net'])).toBe('ours');
    expect(refusal('diary.example.net', ['  Diary.Example.Net. '])).toBe('ours');
    expect(refusal('diary.example.net', ['diary.example.net:443'])).toBe('ours');
    expect(refusal('diary.example.net', ['yourpersonaldiary.fly.dev', 'other.example.org'])).toBe('accepted');
    // Only the names themselves: the www name of a listed name is another name.
    expect(refusal('diary.example.net', ['www.diary.example.net'])).toBe('accepted');
    expect(refusal('shop.diary.example.net', ['diary.example.net'])).toBe('accepted');
  });

  it('isOurName: one of the server\'s names, both compared as host names (white space, case, a port and a trailing dot do not count); never an empty name', () => {
    expect(isOurName('diary.example.net', ['diary.example.net'])).toBe(true);
    expect(isOurName('www.diary.example.net', ['other.example.org', ' WWW.Diary.Example.Net.:443 '])).toBe(true);
    expect(isOurName(' Diary.Example.Net. ', ['diary.example.net:443'])).toBe(true);
    expect(isOurName('www.diary.example.net', ['diary.example.net'])).toBe(false);
    expect(isOurName('diary.example.net', ['www.diary.example.net'])).toBe(false);
    expect(isOurName('diary.example.net', [])).toBe(false);
    expect(isOurName('', ['', ' '])).toBe(false);
    expect(isOurName(' . ', ['.'])).toBe(false);
  });
});

describe('checkDomainName: the order of the checks', () => {
  it('latinOnly before wildcard, wildcard before ip, ip before oneWord, oneWord before bad, bad before ours', () => {
    expect(refusal(`*.${HEBREW_WORD}.com`)).toBe('latinOnly');
    expect(refusal('*.1.2.3.4')).toBe('wildcard');
    expect(refusal('*:8080')).toBe('wildcard');
    expect(refusal('1234')).toBe('ip');
    expect(refusal('exa_mple')).toBe('oneWord');
    expect(refusal('-x.fly.dev')).toBe('bad');
    expect(refusal('ex_ample.localhost')).toBe('bad');
  });

  it('only what is left after cleaning is checked: a path with Hebrew letters or a "*" is removed first', () => {
    expect(checkDomainName(`example.app/${HEBREW_WORD}`)).toEqual({ ok: true, name: 'example.app', cleaned: true });
    expect(checkDomainName('example.app/*')).toEqual({ ok: true, name: 'example.app', cleaned: true });
    expect(checkDomainName('example.app?q=1.2.3.4')).toEqual({ ok: true, name: 'example.app', cleaned: true });
  });
});
