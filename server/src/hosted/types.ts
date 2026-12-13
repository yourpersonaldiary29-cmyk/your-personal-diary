/**
 * What the Express app needs from the hosted composition (docs/HOSTED-PLAN.md Part B, section 2).
 * Pure types only: app.ts imports this file type-only, so the desktop and Android bundles carry
 * nothing of hosted mode. The objects behind the interfaces are built in server/src/hosted.ts
 * (and, in tests, in server/test/helpers.ts) from `HostedEnv`.
 */
import type { Request, RequestHandler } from 'express';
import type { Locale } from '@shared/i18n';
import type { ServerArchiveInfo, ServerArchiveResult, ServerDiskChange, ServerDiskInfo } from '@shared/types';
import type { ServerDownloadPlatform, ServerDownloadResult, ServerDownloads, ServerDownloadUploadTicket } from '@shared/types';
import type { AppPlatform, AppUpdateInfo, ServerAppUpdate } from '@shared/types';
import type { ServerSiteContact, ServerSiteContactResult } from '@shared/types';
import type { ServerDomain, ServerDomainResult } from '@shared/types';
import type { RegistrationMode } from '../config';

/** The health answers of hosted mode (3.6). `strict` is what the external uptime monitor polls. */
export interface HostedHealth {
  ok: boolean;
  version: string;
  mode: 'hosted';
  uptimeSec: number;
  storage: 'ok' | 'degraded';
  /** Free space of the data volume in whole percent; null when it could not be measured. */
  freePct: number | null;
}

/** Registration policy of 2.6 (open / invite / closed, the per-bucket limiter, the account cap). */
export interface RegistrationGate {
  readonly mode: RegistrationMode;
  /** Hard ceiling of accounts (`DIARY_MAX_ACCOUNTS`). */
  readonly maxAccounts: number;
  /**
   * Runs before `AuthService.register`: counts the attempt against the caller's address bucket and
   * throws the 429 / 403 / 400 / 503 of the policy. `body` is the parsed register body (the invite
   * code travels in it as `inviteCode`).
   */
  check(req: Request, body: Record<string, unknown>): void;
  /** Records a successful registration (the 24 h counter shown in the Server card, 2.6). */
  registered(): void;
  /** Registrations in the last 24 hours. */
  recentCount(): number;
}

/**
 * The tour on a hosted server (docs/android-tasks/HOSTED-IMPL.md item 9: `POST /api/auth/guest` is
 * public, under strict limits). The gate counts tours per address bucket; the cap of concurrent
 * guests and their lifetime are enforced inside the auth service (`AuthServiceOptions.guests`) and
 * are carried here only for the owner's Server card.
 */
export interface GuestGate {
  /** Tours one address bucket may start per hour. */
  readonly perHour: number;
  /** Concurrent guests the server keeps (503 'server.auth.guestsFull' beyond it). */
  readonly max: number;
  /** Minutes a tour lives before the server ends it by itself. */
  readonly lifetimeMinutes: number;
  /** Runs before `AuthService.startGuest`: counts the attempt and throws 429 'server.auth.tooManyGuests' over the limit. */
  check(req: Request): void;
}

/**
 * The encrypted server archive of WP-H8 (docs/android-tasks/SERVER-CARD.md, plan 3.3), built by
 * server/src/hosted/archive.ts in the hosted composition only - so neither the desktop sidecar nor
 * the Android core bundle carries the archive writer. The route (routes/server-status.ts) checks
 * HTTPS, the owner, the account password and the passphrase before it calls `create`.
 */
export interface ArchiveController {
  /** The archives on the volume, newest first (at most `keep`). Never throws. */
  list(): ServerArchiveInfo[];
  /** Bytes an archive would hold right now; null when the data directory cannot be read. */
  dataBytes(): Promise<number | null>;
  /** Milliseconds until the next archive may start (the 1-per-10-minutes limit); 0 = now. */
  cooldownRemainingMs(): number;
  /** True while an archive is being written. */
  busy(): boolean;
  /**
   * Writes a new archive under `passphrase` (already validated by the route) and keeps the 2 newest.
   * Throws 429 'server.archive.tooSoon' (with Retry-After) inside the cooldown or while another one
   * runs, 507 'server.archive.noSpace' when free space < 1.2 x the data, 500 'server.archive.failed'
   * when writing fails (the partial file is removed).
   */
  create(passphrase: string): Promise<ServerArchiveResult>;
}

/** A change the route may start: the volume and the sizes (checked by `DiskController.plan`). */
export interface DiskPlan {
  volumeId: string;
  fromGb: number;
  toGb: number;
}

/**
 * The disk button of the Server card (docs/server-tasks/SERVER-CARD-V2.md Part B2), built by
 * server/src/hosted/disk.ts in the hosted composition only - so neither the desktop sidecar nor the
 * Android core carries it or the Fly API client. The routes (routes/server-disk.ts) check HTTPS, the
 * owner and the account password; everything else is checked here. Errors are `ApiError`s with the
 * keys of hosted/disk-errors.ts.
 */
export interface DiskController {
  /** `GET /api/server/disk`. Never throws: what Fly answers becomes `available` / `reason`. */
  info(): Promise<ServerDiskInfo>;
  /**
   * Before the password (no call to Fly, no password attempt): 409 the reason when the button is not set
   * up, 409 'server.disk.busy' / 'server.disk.restartFirst' while a change is open, 429 the daily limit.
   */
  assertCanStart(): void;
  /**
   * Checks the size (400: a whole number, at most the maximum, larger than the size Fly reports now - read
   * afresh; 502 / 503 when Fly cannot say) and returns the change to start.
   */
  plan(sizeGb: unknown): Promise<DiskPlan>;
  /**
   * Starts the change - checked and claimed in one synchronous step, so of two requests only one starts
   * (the other gets the 409 / 429 of `assertCanStart`) - and returns it (the 202 body). The e-mails about
   * it are written in `locale`.
   */
  start(plan: DiskPlan, locale: Locale): ServerDiskChange;
  /** Before the password: 409 'server.disk.noRestartNeeded' unless the change waits for a restart. */
  assertCanRestart(): void;
  /** The state 'restarting', and Fly is asked to restart this machine right after the answer (the 202 body). */
  restart(): ServerDiskChange;
}

/** A checked upload intent (`DownloadsController.checkIntent`): what the token will allow. */
export interface DownloadIntent {
  platform: ServerDownloadPlatform;
  version: string;
  removeOlder: boolean;
}

/** A checked removal (`DownloadsController.checkRemove`). */
export interface DownloadTarget {
  platform: ServerDownloadPlatform;
  version: string;
}

/** Where and how the e-mail about a publication or a removal goes: the owner's own account address, in his language. */
export interface DownloadNotice {
  /** '' when the account has no address (nothing is sent; the answer says 'noAddress'). */
  to: string;
  firstName: string;
  locale: Locale;
}

/**
 * The files of the Downloads page, managed in the "Files on the Downloads page" part of the Website card (the Server
 * card of apps before 1.3.0; docs/server-tasks/SERVER-CARD-V2.md Part A), built by
 * server/src/hosted/downloads.ts in the hosted composition only. The routes (routes/server-downloads.ts) check HTTPS,
 * the owner and the account password; everything else is checked here. Errors are `ApiError`s with the keys of
 * hosted/downloads-errors.ts.
 */
export interface DownloadsController {
  /**
   * The public side, mounted by app.ts before the static files: GET / HEAD /about/files/<name> (a listed name only:
   * the uploaded file or the image's; 404 for anything else) and the 20 Downloads pages with the merged list. Every
   * other request passes on.
   */
  site: RequestHandler;
  /** `GET /api/server/downloads`; `ownerEmail` = the owner's account address ('' = none). */
  list(ownerEmail: string): ServerDownloads;
  /** Before the password: the body (platform, version, removeOlder, bytes), not listed yet, not busy, the daily limit, room. */
  checkIntent(body: Record<string, unknown>): DownloadIntent;
  /** After the password: a one-time upload token for `sessionId` (it replaces any earlier one). */
  issueToken(intent: DownloadIntent, sessionId: string): ServerDownloadUploadTicket;
  /** Receives the file of `PUT /api/server/downloads/upload/<token>`, checks it, publishes it (the 201 body). */
  upload(req: Request, token: string, sessionId: string, notice: DownloadNotice): Promise<ServerDownloadResult>;
  /** Before the password: the body, and that the platform and version is listed (404 otherwise). */
  checkRemove(body: Record<string, unknown>): DownloadTarget;
  /** After the password: takes the file off the page (the 200 body). */
  remove(target: DownloadTarget, notice: DownloadNotice): Promise<ServerDownloadResult>;
}

/** A checked change of a required-update rule (`AppUpdateController.checkChange`): before the password. */
export interface AppUpdateChange {
  platform: AppPlatform;
  /** The oldest version that may still be used, or null: the rule goes off. */
  minVersion: string | null;
}

/**
 * The required update (app version 1.1.0), built by server/src/hosted/app-update.ts in the hosted composition only:
 * one rule per platform on the data volume (<dataDir>/site/app-update.json), in the owner's hands. The routes
 * (routes/server-app-update.ts) check HTTPS, the owner and the account password; everything else is checked here.
 */
export interface AppUpdateController {
  /** `ServerInfo.appUpdate`: the platforms whose rule is on (with the store link where the site has one); undefined while none is. Never throws, never reads the disk. */
  info(): AppUpdateInfo | undefined;
  /**
   * Mounted by app.ts on /api/auth before the auth router: answers 503 UPDATE_REQUIRED to a session route
   * (GET /me, POST /login, /register, /guest) of an app version before 1.1.0 - an app origin without
   * CLIENT_MARK_HEADER - while the rule of that origin's platform is 1.1.0 or later (above LAST_UNMARKED_VERSION of
   * hosted/app-update.ts: a rule of 1.0.0 or 1.0.1 that is in the file refuses nobody). Every other request passes on
   * untouched. Never throws, never reads the disk.
   */
  refuseOld: RequestHandler;
  /** `GET /api/server/app-update`; `ownerEmail` = the owner's account address ('' = none). */
  view(ownerEmail: string): ServerAppUpdate;
  /** Before the password: the body's platform and version (a.b.c, not below FIRST_UPDATE_AWARE_VERSION, not above the server's own; null = off). */
  checkChange(body: Record<string, unknown>): AppUpdateChange;
  /** After the password: saves the change (atomically), sends the owner's e-mail, returns the new view (the 200 body). */
  change(change: AppUpdateChange, notice: DownloadNotice): Promise<ServerAppUpdate>;
}

/** A checked change of the address of the "Contact us" form (`SiteContactController.checkChange`): before the password. */
export interface SiteContactChange {
  /** The new address as the owner typed it, trimmed (`checkContactAddress` of shared/contact-address.ts passed). */
  address: string;
  /**
   * True when it is the address written on the website now (`ServerSiteContact.published`): then "change" goes back to
   * it at once, as "reset" (no code).
   */
  toPublished: boolean;
}

/**
 * A checked change of the address written on the website (`SiteContactController.checkShownChange`): before the
 * password (Owner settings, design B.4 and B.5).
 */
export interface SiteShownChange {
  /** The new address as the owner typed it, trimmed (`checkShownAddress` of shared/contact-address.ts passed). */
  address: string;
  /** True when it is the website's original address: then "change" goes back to it at once, as "shown/reset" (no code). */
  toOriginal: boolean;
}

/**
 * The two addresses of the Website card (docs/server-tasks/SITE-CARD.md, docs/server-tasks/OWNER-PAGE.md part B), built
 * by server/src/hosted/site-contact.ts in the hosted composition only: the address WRITTEN on the website (the owner's
 * on the data volume, <dataDir>/site/shown-contact.json, else the original address of the release) and where the
 * messages of the "Contact us" form ARRIVE (the owner's, <dataDir>/site/contact.json, else the address written on the
 * website). Each new address is confirmed with a code e-mailed to it; one change waits for its code at a time, of
 * either kind. The routes (routes/server-site.ts) check HTTPS, the owner, the address's shape, a code's shape and the
 * account password; everything else is checked here. Errors are `ApiError`s with the keys of hosted/site-errors.ts,
 * the 502 of `mailApiError` (mail/errors.ts) for a code e-mail that failed, and the 403 of the owner gate
 * (hosted/owner.ts).
 */
export interface SiteContactController {
  /**
   * The address the form's messages go to now: the owner's arrival address while it belongs to the configured owner,
   * else the address written on the website (`shownAddress() ?? original`; null = none). Never throws, never reads the
   * disk; hosted/contact.ts reads it once per message.
   */
  recipient(): string | null;
  /**
   * The owner's address written on the website while it is in force - its file was read, belongs to the configured
   * owner and holds another address than the original one, and the pages can show it (`shownAvailable`) - else null.
   * Memory only: the page filter (hosted/site-pages.ts) asks it once per page.
   */
  shownAddress(): string | null;
  /** `GET /api/server/site/contact`; `ownerEmail` = the signed-in owner's account address ('' = none). */
  view(ownerEmail: string): ServerSiteContact;
  /**
   * Before the password: not the address in use; the address written on the website -> `toPublished` (not busy);
   * otherwise sending set up, not busy, the limits.
   */
  checkChange(address: string): SiteContactChange;
  /** After the password: e-mails a code to the new address (a new waiting change), or - `toPublished` - goes back as `reset`. */
  change(change: SiteContactChange, actorId: string, notice: DownloadNotice): Promise<ServerSiteContactResult>;
  /**
   * Before the password, the address written on the website (design B.5, steps 2 to 6): the pages can be rewritten
   * (`shownAvailable`); the original address -> `toOriginal` (something to undo, not busy); not the address shown now;
   * sending set up; not busy; the limits.
   */
  checkShownChange(address: string): SiteShownChange;
  /** After the password: e-mails a code to the new address (a new waiting change of kind 'shown'), or - `toOriginal` - goes back as `resetShown`. */
  changeShown(change: SiteShownChange, actorId: string, notice: DownloadNotice): Promise<ServerSiteContactResult>;
  /** "Send the code again": the same code to the same address, its minutes restarted (either kind). No password. */
  resend(notice: DownloadNotice): Promise<ServerSiteContactResult>;
  /** The code of the waiting change of either kind (its shape already checked by the route: RESET_CODE_PATTERN): the new address in use. */
  confirm(code: string, actorId: string, notice: DownloadNotice): Promise<ServerSiteContactResult>;
  /** Forgets the waiting change of either kind - also while its code is being sent, and also when none waits (then nothing changes). */
  cancel(ownerEmail: string): ServerSiteContactResult;
  /** Before the password of "Set the form back to the website's address": something to undo, not busy. */
  checkReset(): void;
  /** After the password: the address written on the website in use for the form (contact.json removed), a waiting change of either kind ended in the same step. */
  reset(actorId: string, notice: DownloadNotice): Promise<ServerSiteContactResult>;
  /** Before the password of "Back to the original address": something to undo (an owner's file in force or a damaged one), not busy. */
  checkShownReset(): void;
  /** After the password: the original address written on the website again (shown-contact.json removed), a waiting change of either kind ended in the same step. */
  resetShown(actorId: string, notice: DownloadNotice): Promise<ServerSiteContactResult>;
  /**
   * After account `userId` was deleted: forgets its waiting change and both of its addresses (memory first, then the
   * files). True when it released something.
   */
  releaseOwner(userId: string): boolean;
}

// The Domain card (docs/server-tasks/OWNER-PAGE.md part C) ------------------------------------------------------------

/**
 * One validation error of a certificate, as Fly.io's Machines API names it (`validation_errors[]` of CertificateDetail).
 * `code` decides the card's state (a CAA record that does not allow Let's Encrypt); `message` is Fly.io's English
 * sentence, shown to the owner and never logged.
 */
export interface FlyCertValidationError {
  code: string;
  message: string;
}

/** What a name needs in DNS according to Fly.io (`dns_requirements` of CertificateDetail): the card shows these values. */
export interface FlyDnsRequirements {
  /** The IPv4 addresses an A record may point to. */
  a: string[];
  /** The IPv6 addresses an AAAA record may point to. */
  aaaa: string[];
  /** The target of a CNAME record; '' or null when Fly.io names none. */
  cname: string | null;
}

/**
 * The part of Fly.io's CertificateDetail (Machines API, `GET /v1/apps/{app}/certificates/{hostname}`) that the card
 * uses, with Fly.io's own field names (design C.8). Fly.io's top-level English `status` is not here on purpose: no state
 * may depend on its wording.
 */
export interface FlyCertificateDetail {
  /** The certificates of the name (at most one per source); `status` 'active' = issued and in use. */
  certificates: Array<{ status: string }>;
  /** ISO time until which Let's Encrypt asked to wait; null when it did not. */
  rate_limited_until: string | null;
  validation_errors: FlyCertValidationError[];
  dns_requirements: FlyDnsRequirements;
}

/** `FlyCertsClient.read`: the certificate of the name, or that Fly.io does not know the name. */
export type FlyCertRead = { found: true; certificate: FlyCertificateDetail } | { found: false };

/**
 * The part of Fly.io's answer to a certificate check (GraphQL `checkCertificate`) that the card uses, with Fly.io's own
 * field names (design C.8): whether the name is a whole domain, what Fly.io found in DNS for it, and who serves its zone.
 */
export interface FlyCertificateCheck {
  /** False when the name is part of a larger domain (a subdomain such as diary.example.com). */
  isApex: boolean;
  /** The values Fly.io found in DNS for the name, by record type ([] = none). */
  aRecords: string[];
  aaaaRecords: string[];
  cnameRecords: string[];
  /** The zone's DNS provider as Fly.io names it; null when it names none. */
  dnsProvider: string | null;
}

/**
 * The Fly.io certificate calls of the Domain card (design C.4 and C.5), for the app the server runs as and with the
 * domain key (DIARY_FLY_DOMAIN_TOKEN). hosted/site-domain.ts works only through this interface: the real client is
 * hosted/fly-certs.ts (built with `{ token, app }`), and the tests pass fakes. Every call has its own time-out and
 * answer cap in the client. A call that fails rejects with an error whose `kind` is a `FlyErrorKind` of
 * hosted/fly-volume.ts: 'unauthorized' (401 or 403: Fly.io refused the key), 'not-found' (Fly.io does not know the
 * name), 'refused' (another 4xx, or an error answer that is neither), 'unavailable' (5xx), 'timeout', 'network' or
 * 'bad-answer' (an answer that could not be read). Neither the token nor Fly.io's answers are ever logged by the client.
 */
export interface FlyCertsClient {
  /** The Machines API read of the name's certificate; `{ found: false }` when Fly.io does not know the name. */
  read(hostname: string): Promise<FlyCertRead>;
  /** Asks Fly.io for a certificate of the name (GraphQL `addCertificate`); a name Fly.io already has counts as added. */
  add(hostname: string): Promise<void>;
  /** Asks Fly.io to check the name again (GraphQL `checkCertificate`): what it found in DNS. */
  check(hostname: string): Promise<FlyCertificateCheck>;
  /** Deletes the name's certificate at Fly.io (GraphQL `deleteCertificate`); 'not-found' when Fly.io has none. */
  remove(hostname: string): Promise<void>;
}

/** A checked "connect" (`DomainController.checkConnect`), before the password. */
export interface DomainConnectPlan {
  /** The name to connect: lower case and cleaned (`checkDomainName` of shared/domain-name.ts passed), never as typed. */
  domain: string;
  /** Connect 'www.' + domain as well. */
  www: boolean;
}

/**
 * The Domain card, built by server/src/hosted/site-domain.ts in the hosted composition only: the owner's own domain
 * for the website (<dataDir>/site/domain.json, read once at start and kept in memory), its certificates at Fly.io and
 * the live names. The routes (routes/server-domain.ts) check HTTPS, the owner, the body's shape, the name (the pure
 * `checkDomainName`) and the account password; everything else is checked here - the name again, so that nothing
 * unchecked is ever stored. Errors are `ApiError`s with the keys of hosted/domain-errors.ts.
 */
export interface DomainController {
  /**
   * The live names: the domain, and 'www.' + domain when the owner asked for www; [] while none is connected. Memory
   * only, never throws: the Host check reads it on every request and the contact form on every post, so a connect or
   * a remove takes effect at once, without a restart.
   */
  liveNames(): readonly string[];
  /**
   * The Host check let a request with live name `host` through: its `reachedAt` (memory only, at most once a minute).
   * A hint shown to the owner, never used for a state or a decision. Never throws.
   */
  reached(host: string): void;
  /**
   * `GET /api/server/domain`: refreshes each name that is not ready (a read older than DOMAIN_READ_CACHE_SECONDS; a
   * check after DOMAIN_AUTO_CHECK_MINUTES while the hour's budget allows it; one Fly.io call in flight per name), then
   * answers the view. A failed call never fails it: the view says so (`fly`, `key`). `fly` is Fly.io at the last call,
   * except that a GraphQL answer (add, check, remove) the server does not understand keeps it 'changed' until a GraphQL
   * call answers again - the reads may still work then (design C.13). `ownerEmail` = the signed-in owner's account
   * address ('' = none).
   */
  view(ownerEmail: string): Promise<ServerDomain>;
  /**
   * Before the password, in this order: the name (`checkDomainName` with the server's own names, 400 on the field
   * 'domain'), the key (409 noKey / keyRefused), on Fly.io (409 notOnFly), no domain connected yet (409 already), not
   * busy (429 busy).
   */
  checkConnect(domain: string, www: boolean): DomainConnectPlan;
  /**
   * After the password, under the busy flag: the certificate of the domain at Fly.io, domain.json, the www certificate
   * (a failure there keeps the domain, with www 'notAtFly'), the live names, one read per name, the notice e-mail.
   */
  connect(plan: DomainConnectPlan, notice: DownloadNotice): Promise<ServerDomainResult>;
  /**
   * `POST /api/server/domain/check` (no password): 409 none without a domain; otherwise each name that is not ready
   * is added again ('notAtFly') or checked while its budget allows it, then read (not after a call Fly.io did not
   * answer); a name whose budget is spent is only read, when its read is old. Always the view, `email` null.
   */
  check(ownerEmail: string): Promise<ServerDomainResult>;
  /** Before the password of "remove": a domain is connected (409 none), not busy (429 busy). */
  checkRemove(): void;
  /**
   * After the password: the certificates are deleted at Fly.io ("not found" counts as deleted), then domain.json and
   * the live names go - that local part always happens, also when Fly.io failed. The certificates were deleted exactly
   * when the answer's view says `onFly: true`, `key: 'ready'` and `fly: 'ok'`; otherwise the card shows
   * `removedFlyKept` (ServerDomainResult has no field of its own for it, and shared/types.ts is not changed).
   */
  remove(notice: DownloadNotice): Promise<ServerDomainResult>;
}

export interface HostedAppOptions {
  /** Lower-cased host (with a non-default port) of DIARY_PUBLIC_URL: the accepted Host header (with `extraHosts`). */
  publicHost: string;
  /**
   * Further accepted Host names (`DIARY_EXTRA_HOSTS`, docs/android-tasks/DUCKDNS-HOST.md: the owner's
   * own domain; lower-cased, no port). Absent or empty = the primary host only. These names and the live
   * names of the Domain card (`liveHosts`) are used by the Host check and by the contact form of the site
   * (hosted/contact.ts), and the Domain card refuses these names as a domain ('ours'); nothing else uses
   * them: HSTS, CSP, CORS, reset links and `ServerInfo.publicUrl` keep `publicHost` / `publicUrl`.
   */
  extraHosts?: readonly string[];
  /** The public origin (scheme + host) - the base of reset links and `ServerInfo.publicUrl`. */
  publicUrl: string;
  /** Express `trust proxy` hop count. */
  trustProxy: number;
  /** Where the client address comes from (2.2); undefined = the socket address. */
  clientIpHeader?: string;
  /** Per-bucket limit of /api/auth requests per minute (local mode keeps 30). */
  loginPerMinute: number;
  /** Global cap of /api/auth requests per minute, all callers together. */
  authGlobalPerMinute: number;
  /** Registration policy (WP-H2). */
  registration: RegistrationGate;
  /**
   * The one owner account of the hosted server (`DIARY_OWNER_ID`), read on every call so a test can
   * change it; '' = nobody owns anything (owner routes answer 403 'server.owner.unset').
   */
  ownerId: () => string;
  /** Per-account quota on the diary image in bytes (0 = off). */
  maxDiaryBytes: number;
  /** Health answers (3.6); without it the plain `{ ok, version }` of local mode is served. */
  health?: () => HostedHealth;
  /** `/api/health/strict` answers 503 below this much free space (percent; `DIARY_MIN_FREE_PCT`). */
  minFreePct?: number;
  /**
   * The tour (`POST /api/auth/guest`) and its per-bucket limit; absent = the route is not mounted
   * (404, as on the desktop). The composition sets it together with `AppDeps.guestAllowed`.
   */
  guests?: GuestGate;
  /** Process counters for the Server card (open diaries, live sessions, tour guests). */
  metrics?: () => { openVaults: number; liveSessions: number; guests: number };
  /**
   * The server archive (WP-H8). Absent = `POST /api/server/archive` answers 403
   * 'server.archive.unavailable' and the Server card lists no archives (test apps built by hand).
   */
  archive?: ArchiveController;
  /**
   * The disk button of the Server card (docs/server-tasks/SERVER-CARD-V2.md Part B). Absent =
   * `/api/server/disk*` answer 403 'server.disk.unavailable' (test apps built by hand).
   */
  disk?: DiskController;
  /**
   * The files of the Downloads page (docs/server-tasks/SERVER-CARD-V2.md Part A). Absent = `/api/server/downloads*`
   * answer 403 'server.downloads.unavailable' and the site's pages and installers are the static files as built.
   */
  downloads?: DownloadsController;
  /**
   * The required update (app version 1.1.0). Absent = `/api/server/app-update` answers 403 'server.appUpdate.unavailable',
   * `ServerInfo.appUpdate` is never set and no request is refused (test apps built by hand).
   */
  appUpdate?: AppUpdateController;
  /**
   * The two addresses of the Website card: the one written on the website and where the messages of its "Contact us"
   * form arrive (docs/server-tasks/SITE-CARD.md, OWNER-PAGE.md part B). Absent = `/api/server/site/contact*` and
   * `/api/server/site/shown/*` answer 403 'server.site.unavailable' (test apps built by hand).
   */
  siteContact?: SiteContactController;
  /**
   * The page filter of the address written on the website (hosted/site-pages.ts, OWNER-PAGE.md B.3), mounted by app.ts
   * right after `downloads.site` and before the static files: GET and HEAD of the HTML pages under /about/ and the four
   * legal folders, with the owner's address in place of the original one while an address of his is shown. Absent =
   * the static files as built (test apps built by hand, and every server while nothing is shown, as it passes on).
   */
  shownPages?: { handler: RequestHandler };
  /**
   * The Domain card (OWNER-PAGE.md part C, hosted/site-domain.ts). Absent = `/api/server/domain*` answer 403
   * 'server.domain.unavailable' (test apps built by hand).
   */
  domain?: DomainController;
  /**
   * The live names of the Domain card (`DomainController.liveNames`), read on every request: the Host check accepts
   * them next to `publicHost` and `extraHosts`, `domainSiteOnly` (middleware/hosted-host.ts) serves only the website
   * under them, and the contact form accepts their origins. Absent = none.
   */
  liveHosts?: () => readonly string[];
  /** Called by the Host check with the live name of a request it let through (`DomainController.reached`). */
  onLiveHost?: (host: string) => void;
  /** When the server started (ISO); defaults to the listen info's `startedAt`. */
  startedAt?: string;
  /** Mounts /api/debug/proxy and /api/debug/crash (staging only). */
  debugRoutes?: boolean;
  /**
   * The operator's loopback admin API (routes/admin.ts, docs/HOSTED-PLAN.md 3.10), built by the hosted
   * composition and mounted at /api/admin before everything else - the Host check included. It answers
   * only a loopback socket with this boot's admin token and no proxy headers; every other request passes
   * through untouched and gets the 404 (or 421) of an unknown route. Absent = no admin API.
   */
  admin?: RequestHandler;
  /**
   * The contact form of the public site (docs/site-tasks/SITE.md section 5), built by the hosted
   * composition (hosted/contact.ts) and mounted at /api/contact behind the Host check and the security
   * headers. It brings its own form parser (64 KB, this route only), needs no session and sets no
   * cookie; it answers `POST /api/contact` with a 303 into the site and passes every other request on
   * to the 404 of an unknown route. Absent = no such route (the local server; test apps built by hand).
   */
  contact?: RequestHandler;
  /**
   * Offline sync (docs/android-tasks/OFFLINE-DESIGN.md §3.2): `ServerInfo.offlineSync: 1` is reported
   * unless this is `false` (the kill switch `DIARY_OFFLINE_SYNC=0`). `/api/sync` stays mounted either
   * way, so outboxes that already exist can drain.
   */
  offlineSync?: boolean;
}
