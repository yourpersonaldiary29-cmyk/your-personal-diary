/**
 * The set-up line of the Domain card (domainCommands.ts; docs/server-tasks/OWNER-PAGE.md C.3): built in the app from
 * constants, with `-Now`, and with ` -App <app>` only for another plain app name than the production one. The app name
 * comes from the server's public address through `flyAppOf`, so a hostile address adds nothing at all to the line the
 * owner pastes into his own PowerShell.
 */
import { describe, expect, it } from 'vitest';
import { DEFAULT_FLY_APP, flyAppOf } from './adminCommands';
import { DOMAIN_SETUP_SCRIPT, domainSetupCommand } from './domainCommands';

const LINE = 'powershell -NoProfile -ExecutionPolicy Bypass -File "C:\\Users\\AVI\\Projects\\my-personal-diary\\scripts\\hosted\\set-domain-key.ps1" -Now';

describe('domainSetupCommand', () => {
  it('the production app: exactly the line of the design, with -Now and without -App', () => {
    expect(DOMAIN_SETUP_SCRIPT).toBe('C:\\Users\\AVI\\Projects\\my-personal-diary\\scripts\\hosted\\set-domain-key.ps1');
    expect(DEFAULT_FLY_APP).toBe('yourpersonaldiary');
    expect(domainSetupCommand('yourpersonaldiary')).toBe(LINE);
    expect(domainSetupCommand(flyAppOf('https://yourpersonaldiary.fly.dev'))).toBe(LINE);
  });

  it('the staging app adds " -App yourpersonaldiary-staging"', () => {
    expect(domainSetupCommand('yourpersonaldiary-staging')).toBe(`${LINE} -App yourpersonaldiary-staging`);
    expect(domainSetupCommand(flyAppOf('https://yourpersonaldiary-staging.fly.dev/'))).toBe(`${LINE} -App yourpersonaldiary-staging`);
  });

  it('https://<other>.fly.dev adds only " -App <other>": nothing of the rest of the address reaches the line', () => {
    expect(domainSetupCommand(flyAppOf('https://other-diary.fly.dev'))).toBe(`${LINE} -App other-diary`);
    expect(domainSetupCommand(flyAppOf('https://diary2.fly.dev/about/'))).toBe(`${LINE} -App diary2`);
    expect(domainSetupCommand(flyAppOf('https://Other.FLY.dev'))).toBe(`${LINE} -App other`);
    expect(domainSetupCommand(flyAppOf('https://other.fly.dev/"; Remove-Item C:\\ -Recurse; "?a=$(calc)#`calc`'))).toBe(`${LINE} -App other`);
  });

  it('a hostile public address adds nothing at all: flyAppOf falls back to the production app', () => {
    const hostile = [
      'https://evil.fly.dev; Remove-Item C:\\ -Recurse',
      'https://x.fly.dev" -App evil "',
      "https://x.fly.dev' ; calc '",
      'https://x .fly.dev',
      'https://$(Invoke-Expression evil).fly.dev',
      'https://`calc`.fly.dev',
      'https://x.fly.dev https://evil.example',
      'https://evil.example/https://x.fly.dev',
      'not an address',
      '',
    ];
    for (const publicUrl of hostile) {
      const line = domainSetupCommand(flyAppOf(publicUrl));
      expect(line, publicUrl).toBe(LINE);
    }
    expect(domainSetupCommand(flyAppOf(null))).toBe(LINE);
    expect(domainSetupCommand(flyAppOf(undefined))).toBe(LINE);
  });

  it('only a plain app name is added: anything else is left out, whatever it is', () => {
    for (const app of ['evil; calc', 'evil"', "evil'", 'evil app', '$(calc)', '`calc`', '-evil', 'Evil', 'a'.repeat(64), '', 'évil']) {
      expect(domainSetupCommand(app), app).toBe(LINE);
    }
    expect(domainSetupCommand('a'.repeat(63))).toBe(`${LINE} -App ${'a'.repeat(63)}`);
    expect(domainSetupCommand('0diary-1')).toBe(`${LINE} -App 0diary-1`);
  });
});
