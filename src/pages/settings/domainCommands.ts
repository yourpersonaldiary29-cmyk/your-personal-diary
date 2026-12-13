/**
 * The one PowerShell line of the owner's "Domain" card (DomainSection.tsx; docs/server-tasks/OWNER-PAGE.md C.3): it runs
 * scripts/hosted/set-domain-key.ps1, which makes the Fly.io key the card needs, limits it, tests it and stores it on the
 * server (`-Now`: at once, with a restart of about a minute).
 *
 * The line is built HERE, in the app, from constants - never taken from the server's answer (decision I.26). The owner
 * pastes it into his own PowerShell, where flyctl is signed in to his whole Fly.io account: a line that the server sent
 * would let whoever controls the server's answers (an intruder, a bad deploy) make him run any command on his computer.
 * The only part that comes from outside is the Fly app's name, taken from the server's public address by `flyAppOf`
 * (adminCommands.ts), and it is added only when it is a plain app name: a hostile address adds nothing at all.
 */
import { DEFAULT_FLY_APP } from './adminCommands';

/** The script in the owner's copy of the project (the same folder as set-disk-key.ps1). */
export const DOMAIN_SETUP_SCRIPT = 'C:\\Users\\AVI\\Projects\\my-personal-diary\\scripts\\hosted\\set-domain-key.ps1';

/** A Fly app name as the line may carry it: lower-case letters, digits and hyphens, at most 63 characters. */
const FLY_APP_NAME = /^[a-z0-9][a-z0-9-]{0,62}$/;

/**
 * The set-up line for the app `app` (the card passes `flyAppOf(ServerInfo.publicUrl)`): always with `-Now`; with
 * ` -App <app>` only for another app than the production one (the staging server, `yourpersonaldiary-staging`) and only
 * when `app` is a plain app name.
 */
export function domainSetupCommand(app: string): string {
  const line = `powershell -NoProfile -ExecutionPolicy Bypass -File "${DOMAIN_SETUP_SCRIPT}" -Now`;
  return app !== DEFAULT_FLY_APP && FLY_APP_NAME.test(app) ? `${line} -App ${app}` : line;
}
