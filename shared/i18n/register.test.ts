/**
 * The form of address of single catalogues (hygiene package 3, H20 and G2).
 *
 * The app speaks to its user informally in all 20 languages. The keys below addressed the person formally in
 * German, Greek, Hungarian, Romanian and Czech (or, in Polish, wrote "your" with a capital letter inside a
 * sentence) and were rewritten in the informal form of their catalogue. The check is PER KEY, not per file: a
 * capitalised German "Sie" / "Ihr" is also the third person ("Sie wird in Kürze erneut gesendet"), and Czech
 * "vám" or Romanian "vă" can be a real plural - a check over whole files would give false failures.
 * Hungarian has no single marker: two of its lines are pinned exactly, the rest was checked by reading.
 *
 * Also: Romanian puts "de" between a number and its noun when the last two digits of the number are 00 or 20
 * to 99 ("200 de caractere", "1024 de caractere"; but "12 caractere", "105 caractere"). Every limit behind the
 * "{max} de caractere" lines is such a number.
 */
import { describe, expect, it } from 'vitest';
import { t, type Locale } from './index';
import { getCatalog } from './messages';
import { SERVER_ARCHIVE_PASSPHRASE_MAX } from '../types';

const MOBILE_KEYS = [
  'mobile.files.openedBackup',
  'mobile.reminders.channelDescription',
  'mobile.reminders.eventChannelDescription',
  'mobile.reminders.genericBody',
  'mobile.reminders.permissionText',
  'mobile.reminders.denied',
  'mobile.reminders.deniedIos',
  'mobile.security.lockOnLeaveHint',
  'mobile.lock.biometricFailed',
];

/** The hosted server's registration, limit and quota lines (server.ts), formal in el, ro and cs. */
const HOSTED_SERVER_KEYS = [
  'server.auth.inviteRequired',
  'server.auth.registrationFull',
  'server.auth.tooManyRegistrations',
  'server.auth.privacyRequired',
  'server.auth.termsRequired',
  'server.error.busy',
  'server.vault.quota',
  'server.auth.tooManyGuests',
  'server.auth.guestsFull',
];

const REWRITTEN: Record<'de' | 'el' | 'ro' | 'cs' | 'pl', string[]> = {
  de: MOBILE_KEYS,
  el: [...MOBILE_KEYS, ...HOSTED_SERVER_KEYS],
  ro: [...MOBILE_KEYS, 'mobile.lock.biometricTitle', ...HOSTED_SERVER_KEYS],
  // cs mobile.security.lockOnLeaveHint was impersonal already ("heslo jej znovu otevře").
  cs: [
    ...MOBILE_KEYS.filter((key) => key !== 'mobile.security.lockOnLeaveHint'),
    'server.noUi.body',
    'server.auth.sessionLocked',
    'server.email.emailChanged.notYou',
    ...HOSTED_SERVER_KEYS,
    'settings.lan.confirmMessage',
  ],
  pl: [
    'mobile.reminders.channelDescription',
    'mobile.reminders.eventChannelDescription',
    'mobile.reminders.genericBody',
    'mobile.reminders.permissionText',
    'server.email.emailChanged.notYou',
    'server.auth.tooManyRegistrations',
    'server.auth.tooManyGuests',
  ],
};

const GREEK = '\\u0370-\\u03ff\\u1f00-\\u1fff';

/**
 * The formal markers of each language, as the rewritten lines had them. They must not fire on a correct
 * informal sentence: the Greek conjunction "ώστε" (so that) ends like a verb of the second person plural, and
 * Romanian and Czech words of other kinds end like one too ("conectați", "octeți" are plural participles and
 * nouns; Czech "hoste" is the vocative of "guest", and a placeholder such as "{date}" ends in "te"). So the
 * Greek verb ending leaves out "ώστε", and Romanian and Czech list the verb forms that were removed.
 */
const FORMAL: Record<keyof typeof REWRITTEN, RegExp[]> = {
  // The possessive and object forms anywhere; "Sie" / "Ihr" only inside a sentence (at a sentence's start it
  // could be the third person).
  de: [/(?<!\p{L})(Ihre|Ihrem|Ihren|Ihrer|Ihres|Ihnen)(?!\p{L})/u, /(?<!^|[.!?:;] )(?<!\p{L})(Sie|Ihr)(?!\p{L})/u],
  // "σας", and the second person plural of the verbs (ορίσατε, ενεργοποιήσετε, Πληκτρολογήστε, δοκιμάστε ...),
  // but not the conjunction "ώστε".
  el: [
    /(?<![Ͱ-Ͽἀ-῿])σας(?![Ͱ-Ͽἀ-῿])/u,
    new RegExp(`(?<![${GREEK}])(?![ώΏ]στε(?![${GREEK}]))[${GREEK}]+(στε|ξτε|ψτε|ετε|ατε)(?![${GREEK}])`, 'u'),
    /Παρακαλούμε/u,
  ],
  // "dvs.", "dumneavoastră", "vă", "ați" / "sunteți", and the plural imperatives that were removed.
  ro: [
    /(?<!\p{L})(dvs|dumneavoastră|vă|ați|sunteți)(?!\p{L})/u,
    /(?<!\p{L})(verificați|introduceți|confirmați|activați|treceți|deblocați|încercați|vedeți|actualizați|ștergeți)(?!\p{L})/iu,
  ],
  // vy / váš / vám / jste ..., and the verb forms of the second person plural that were removed.
  cs: [
    /(?<!\p{L})(vy|vás|vám|váš|vaš\p{L}*|Váš|Vaš\p{L}*|jste|abyste)(?!\p{L})/u,
    /(?<!\p{L})(zkontrolujte|zadejte|potvrďte|nezapnete|spusťte|pokračujte|přihlaste|změňte|zkuste|nevidíte|aktualizujte|smažte)(?!\p{L})/iu,
  ],
  // A capitalised pronoun inside a sentence (Twoich, Twoim, Ci, Ty, Twojej ...).
  pl: [/(?<!^|[.!?] )(?<!\p{L})(Ty|Ci|Cię|Ciebie|Tobie|Tobą|Twój|Twoja|Twoje|Twojego|Twojej|Twoim|Twoich|Twoją|Twoimi)(?!\p{L})/u],
};

/** The formal markers found in a value. */
function formalHits(code: keyof typeof REWRITTEN, value: string): string[] {
  return FORMAL[code].map((marker) => value.match(marker)?.[0]).filter((hit): hit is string => hit !== undefined);
}

describe('the informal form of address, per rewritten key', () => {
  for (const [code, keys] of Object.entries(REWRITTEN) as [keyof typeof REWRITTEN, string[]][]) {
    it(`${code}: none of the ${keys.length} rewritten keys addresses the person formally`, () => {
      const catalog = getCatalog(code as Locale);
      const problems: string[] = [];
      for (const key of keys) {
        const value = catalog[key];
        if (typeof value !== 'string') {
          problems.push(`${key}: missing`);
          continue;
        }
        for (const hit of formalHits(code, value)) problems.push(`${key}: "${hit}" in "${value}"`);
      }
      expect(problems).toEqual([]);
    });
  }

  it('the markers catch the formal lines that were removed, and not correct informal sentences', () => {
    const formal: [keyof typeof REWRITTEN, string][] = [
      ['de', 'Erinnerungen vor den Terminen in Ihrem Kalender.'],
      ['de', 'Bis Sie sie in den Telefoneinstellungen einschalten.'],
      ['el', 'Ώρα για μία από τις συνήθειές σας.'],
      ['el', 'Ελέγξτε το, πληκτρολογήστε τον κωδικό του.'],
      ['el', 'Παρακαλούμε δοκιμάστε ξανά αργότερα.'],
      ['ro', 'Mementouri la orele pe care le-ați stabilit.'],
      ['ro', 'Pentru a vă aminti și când aplicația este închisă.'],
      ['ro', 'Introduceți codul de invitație.'],
      ['ro', 'Încercați din nou mai târziu.'],
      ['ro', 'Deblocați Your Personal Diary'],
      ['cs', 'Je čas na jeden z vašich návyků.'],
      ['cs', 'Dokud je nezapnete v nastavení telefonu.'],
      ['cs', 'Soubory rozhraní nebyly nalezeny. Spusťte {command} ve složce projektu.'],
      ['pl', 'Czas na jeden z Twoich nawyków.'],
      ['pl', 'Jeśli to nie Ty, zmień hasło.'],
    ];
    for (const [code, value] of formal) expect(formalHits(code, value), `${code}: ${value}`).not.toEqual([]);
    const informal: [keyof typeof REWRITTEN, string][] = [
      ['de', 'Die Änderung ist gespeichert. Sie wird in Kürze erneut gesendet.'],
      ['el', 'Το ημερολόγιό σου έφτασε το όριο. Διάγραψε μερικές καταχωρίσεις, ώστε να ελευθερωθεί χώρος.'],
      ['el', 'Ώστε έτσι.'],
      ['ro', 'Modul tur este ocupat: prea mulți vizitatori sunt conectați în același timp. Încearcă din nou.'],
      ['ro', 'Fișierul are {size} octeți; unii utilizatori sunt blocați.'],
      ['cs', 'Vítej, hoste. Připomínka na {date}: zkus to znovu.'],
      ['pl', 'Twój nastrój jest stabilny. Jeśli to nie ty, zmień hasło.'],
    ];
    for (const [code, value] of informal) expect(formalHits(code, value), `${code}: ${value}`).toEqual([]);
  });

  it('hu: two of the rewritten lines, exactly (the rest was checked by reading)', () => {
    const catalog = getCatalog('hu');
    expect(catalog['mobile.reminders.genericBody']).toBe('Itt az ideje az egyik szokásodnak.');
    expect(catalog['mobile.security.lockOnLeaveHint']).toBe(
      'A napló zárolódik, ha másik alkalmazásra váltasz vagy kialszik a képernyő; a jelszavad nyitja meg újra.',
    );
  });

  it('de: the change\'s text is "Der Text", not "Ihr Text" (which reads as the formal "your text" at a sentence\'s start)', () => {
    expect(getCatalog('de')['shell.sync.action.discardConfirm']).toBe('Diese Änderung verwerfen? Der Text wird von diesem Gerät gelöscht.');
  });

  it('the paths into the phone settings keep their system labels', () => {
    expect(getCatalog('de')['mobile.reminders.deniedIos']).toContain('(Einstellungen → Mitteilungen → Your Personal Diary)');
    expect(getCatalog('el')['mobile.reminders.denied']).toContain('(Εφαρμογές → Your Personal Diary → Ειδοποιήσεις)');
    expect(getCatalog('ro')['mobile.reminders.deniedIos']).toContain('(Configurări → Notificări → Your Personal Diary)');
  });
});

describe('Romanian: "{max} de caractere" (every limit behind these lines ends in 00 or 20 to 99)', () => {
  it('the limits of an entry field, of the search question and of a habit unit (the smallest: 30)', () => {
    const catalog = getCatalog('ro');
    expect(catalog['entries.validation.tooLong']).toBe('Câmpul „{label}” este prea lung (cel mult {max} de caractere)');
    expect(catalog['searchAnswers.validation.queryTooLong']).toBe('Întrebarea este prea lungă (cel mult {max} de caractere)');
    expect(t('ro', 'server.habits.unitTooLong', { max: 30 })).toBe('Unitatea este prea lungă (cel mult 30 de caractere)');
  });

  it('the archive passphrase (limit 1024), in the server and in the settings, alike', () => {
    expect(SERVER_ARCHIVE_PASSPHRASE_MAX).toBe(1024);
    const catalog = getCatalog('ro');
    const sentence = 'Fraza de acces a arhivei poate avea cel mult {max} de caractere.';
    expect(catalog['server.archive.passphraseLong']).toBe(sentence);
    expect(catalog['settings.server.archive.passphraseLong']).toBe(sentence);
  });
});
