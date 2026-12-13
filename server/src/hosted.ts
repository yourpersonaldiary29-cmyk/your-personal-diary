/**
 * Hosted composition (docs/HOSTED-PLAN.md Part B; docs/android-tasks/HOSTED-IMPL.md): the same
 * routes as the desktop server, assembled for ONE public server behind the platform's TLS proxy.
 *
 * What differs from server.ts (the desktop composition):
 *   - one plain-HTTP listener on `env.bind:env.port` (0.0.0.0:$PORT on the platform); no port
 *     probing, no LAN listener, no HTTPS of our own - TLS ends at the edge;
 *   - `createApp({ hosted })`: trust proxy, the public-host check, no LAN guard, no "local"
 *     requests, bucketed limits, the registration policy, the quota, the health extras;
 *   - NO remote access: this module never imports server/src/remote/** (hosted-import-graph.test.ts
 *     enforces it). `deps.remote` is a stub whose `info()` returns the public URL - that is what
 *     the reset links and `ServerInfo.remoteUrl` need - and whose commands answer 403;
 *   - the device key comes from the sealed `DIARY_DEVICE_KEY` when set (3.2);
 *   - the owner is `DIARY_OWNER_ID` only (2.3); mail settings stored by any other account are
 *     cleared at start;
 *   - the scrypt gate (5.4) and idle-vault eviction (3.7) are on;
 *   - the operator's loopback admin API (3.10, routes/admin.ts): /api/admin answers only a loopback
 *     socket that presents this boot's token from `<dataDir>/.admin-token` (hosted/admin-token.ts,
 *     rotated at every start, removed at a clean stop) - the one client is /app/admin.cjs;
 *   - the tour (POST /api/auth/guest) is public under strict limits (HOSTED-IMPL item 9, which
 *     supersedes plan 4c: tours per address bucket and hour, a cap of concurrent guests, a lifetime
 *     after which a guest ends by itself, nothing persisted; DIARY_MAX_GUESTS=0 unmounts it);
 *   - the contact form of the public site (docs/site-tasks/SITE.md section 5, hosted/contact.ts):
 *     POST /api/contact turns a form post into one e-mail to the contact address, under its own
 *     limits; nothing of a message is stored or logged; DIARY_CONTACT_FORM=off switches it off;
 *   - the address written on the website and where those messages arrive (docs/server-tasks/SITE-CARD.md,
 *     docs/server-tasks/OWNER-PAGE.md part B, hosted/site-contact.ts): by default the original address of
 *     legal/settings.json, or addresses the owner chose in his Website card and confirmed with a code e-mailed
 *     to them (<dataDir>/site/shown-contact.json, <dataDir>/site/contact.json); the form reads its address once
 *     per message, and the page filter (hosted/site-pages.ts) writes the shown one into the site and the legal
 *     pages as it serves them - only when the pages hold the original address (checked once at start);
 *   - the Mail card sends only through Gmail, from the original address, and every change of it is logged and
 *     e-mailed to the owner and to the original address (mail/service.ts `useHostedRule`, OWNER-PAGE.md B.13);
 *   - the disk button of the Server card (docs/server-tasks/SERVER-CARD-V2.md Part B, hosted/disk.ts):
 *     the owner enlarges the volume through the Fly Machines API with the secret DIARY_FLY_API_TOKEN
 *     (snapshot first, at most DIARY_DISK_MAX_GB, 3 changes a day, an e-mail to the owner each time);
 *     without the secret the card says what is missing;
 *   - the files of the public site's Downloads page (docs/server-tasks/SERVER-CARD-V2.md Part A,
 *     hosted/downloads.ts): the owner publishes and removes installer files in the Website card (the
 *     Server card of apps before 1.3.0); the Downloads pages and /about/files/ show and serve the
 *     image's list merged with the uploaded files.
 *     The listener's request timeout is UPLOAD_REQUEST_TIMEOUT_MS (30 minutes, not Node's 5), so that an
 *     upload of up to 300 MB over a slow line is not cut; every other request - an upload too, until its
 *     one-time token and its checks have passed - must still arrive within 5 minutes (limitRequestTime);
 *   - the required update (app version 1.1.0, hosted/app-update.ts): the owner sets per platform the oldest app
 *     version that may still be used (<dataDir>/site/app-update.json); `ServerInfo.appUpdate` tells the apps from
 *     1.1.0 on, and the session routes refuse an older version (an app origin without the mark X-Diary-Client)
 *     with a 503 that says where to update;
 *   - the Domain card (docs/server-tasks/OWNER-PAGE.md part C, hosted/site-domain.ts): the owner connects a domain
 *     of his own to the website (<dataDir>/site/domain.json) and the server asks Fly.io for its certificates with the
 *     secret DIARY_FLY_DOMAIN_TOKEN; its live names are accepted by the Host check and the contact form at once, and
 *     serve the website only (middleware/hosted-host.ts `domainSiteOnly`); a notice e-mail to the owner each time;
 *   - no disk paths (2.3).
 *
 * The outbound connections of a hosted server: the SMTP host of the Mail card (5.8); the Fly Machines API - only while
 * the owner set up the disk button (hosted/fly-volume.ts, the one file that names its host) or the Domain card, for
 * the read of a certificate; and Fly.io's GraphQL endpoint, POST only, for the Domain card's three certificate changes
 * (hosted/fly-certs.ts, the one file that names that host). The Domain card's client is built only with a usable
 * DIARY_FLY_DOMAIN_TOKEN on Fly.io (FLY_APP_NAME); without one the card makes no Fly.io call at all.
 * Prints one JSON line per lifecycle event to stdout, like server.ts.
 */
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import type { ServerSettings } from '@shared/types';
import { createApp, type AppDeps } from './app';
import type { HostedEnv, ServerConfig } from './config';
import { ApiError } from './errors';
import { AdminToken, adminTokenPath } from './hosted/admin-token';
import { createAppUpdateController, type AppUpdateOptions } from './hosted/app-update';
import { createArchiveController, type ArchiveOptions } from './hosted/archive';
import { contactRecipient, createContactForm, type ContactForm, type ContactFormOptions } from './hosted/contact';
import { createDiskController, type DiskOptions, type RunningDiskController } from './hosted/disk';
import { createDownloadsController, limitRequestTime, REQUEST_TIMEOUT_MS, UPLOAD_REQUEST_TIMEOUT_MS, type DownloadsOptions } from './hosted/downloads';
import { createFlyCertsClient, type FlyCertsClientOptions } from './hosted/fly-certs';
import { createGuestGate, createRegistrationGate } from './hosted/policy';
import { createSiteContactController, type SiteContactOptions } from './hosted/site-contact';
import { createDomainController, type DomainOptions } from './hosted/site-domain';
import { createShownPages, releaseInPages } from './hosted/site-pages';
import type { DomainController, HostedAppOptions, SiteContactController } from './hosted/types';
import { nodeSmtpTransport } from './mail/node-transport';
import { MailService, type MailServiceOptions } from './mail/service';
import type { SmtpTransport } from './mail/transport';
import { adminRouter } from './routes/admin';
import type { PasswordResetController } from './routes/auth';
import type { MailController, RemoteController } from './routes/server';
import { hostedHealth } from './routes/server-status';
import { createAuthService, type AuthServiceOptions, type DiaryAuthService } from './security/auth-service';
import { loadOrCreateDeviceKey } from './security/device-key';
import { configureKdfGate } from './security/kdf';
import { PasswordResetService, type PasswordResetOptions } from './security/password-reset';

/** Derivations allowed to wait for a slot of the scrypt gate (5.4). */
export const KDF_QUEUE = 32;

export function emitHosted(event: string, data: Record<string, unknown> = {}): void {
  process.stdout.write(JSON.stringify({ event, ...data }) + '\n');
}

export interface HostedStartOptions {
  /** Override the port of `env` (tests pass 0). */
  port?: number;
  /** Override the bind address of `env` (tests pass 127.0.0.1). */
  bind?: string;
  /** Do not print lifecycle events (tests). */
  quiet?: boolean;
  /** Log line sink (default: stderr). */
  log?: (line: string) => void;
  /** The owner id, read on every check (tests change it at runtime); default: `env.ownerId`. */
  ownerId?: () => string;
  /** SMTP conversation (tests: a capturing fake); default: the node:net / node:tls client. */
  mailTransport?: SmtpTransport;
  mail?: MailServiceOptions;
  /** Account service options (tests: cheaper scrypt, a clock, a fake sleep). */
  auth?: AuthServiceOptions;
  passwordReset?: PasswordResetOptions;
  /** Clock of the limiters (tests). */
  now?: () => number;
  /** Server archive options (tests: a cheaper KDF, no cooldown, a fake free-space probe). */
  archive?: Partial<Omit<ArchiveOptions, 'dataDir'>>;
  /** Where the per-boot admin token goes (tests); default: `env.adminTokenFile`, else `<dataDir>/.admin-token`. */
  adminTokenFile?: string;
  /** Contact form options (tests: another recipient, other limits). The mail service, the public address and the switch come from the composition. */
  contact?: Partial<Omit<ContactFormOptions, 'mail' | 'publicUrl' | 'extraHosts' | 'liveHosts' | 'enabled'>>;
  /** Disk button options (tests: a fake Fly API, a fake file system, a clock). The mail service and the owner come from the composition. */
  disk?: Partial<Omit<DiskOptions, 'dataDir' | 'mail' | 'ownerContact'>>;
  /** Downloads page options (tests: smaller limits, a fake free-space probe, a clock). The folders and the mail service come from the composition. */
  downloads?: Partial<Omit<DownloadsOptions, 'dataDir' | 'staticDir' | 'mail'>>;
  /** Required-update options (tests: another server version, a clock). The folders, the public address, the mail service and the Downloads hint come from the composition. */
  appUpdate?: Partial<Omit<AppUpdateOptions, 'dataDir' | 'staticDir' | 'publicUrl' | 'mail'>>;
  /**
   * The website's original address (tests: a fictional one; null = the release has none). Default:
   * `contactRecipient()` (legal/settings.json `contactEmail`). It is the literal the page filter replaces, the Website
   * card's default address and the copy of its notices, and the one sending account the Mail card accepts (B.13).
   */
  release?: string | null;
  /**
   * Options of the Website card's two addresses (tests: a clock, a code generator, smaller limits). The folder, the
   * original address (`release`), the page check, the public address, the form's switch, the owner rule and the mail
   * service come from the composition.
   */
  siteContact?: Partial<Omit<SiteContactOptions, 'dataDir' | 'original' | 'shownAvailable' | 'publicUrl' | 'formEnabled' | 'ownerId' | 'accountExists' | 'mail'>>;
  /**
   * Options of the Domain card (tests: a fake Fly.io client, a clock, the two values of the recorded answers). The
   * folder, the key (DIARY_FLY_DOMAIN_TOKEN), the app (FLY_APP_NAME), the server's own names and the mail service come
   * from the composition, and so does the Fly.io client (hosted/fly-certs.ts) when the key is usable and the server
   * runs on Fly.io; a `client` given here wins over it.
   */
  domain?: Partial<Omit<DomainOptions, 'dataDir' | 'token' | 'tokenInvalid' | 'app' | 'publicHost' | 'extraHosts' | 'mail'>>;
  /** The transports of the Domain card's real Fly.io client (tests: fakes); default: node:https (hosted/fly-certs.ts). */
  flyCerts?: Pick<FlyCertsClientOptions, 'http' | 'graphql'>;
  /** How long any request but an opened installer upload may take to arrive whole (tests: shorter); default REQUEST_TIMEOUT_MS. */
  requestTimeoutMs?: number;
}

export interface RunningHosted {
  port: number;
  /** `http://<bind>:<port>` of the listener (tests); the public address is `env.publicUrl`. */
  localUrl: string;
  config: ServerConfig;
  env: HostedEnv;
  auth: DiaryAuthService;
  mail: MailService;
  passwordReset: PasswordResetService;
  /** The registration policy (recent-count, limiter - tests). */
  registration: HostedAppOptions['registration'];
  /** This boot's admin token (its file and whether it is in force - tests). */
  adminToken: AdminToken;
  /** The contact form of the public site (its limiter - tests). */
  contact: ContactForm;
  /** Where the form's messages arrive: the Website card's controller (its view and recipient - tests). */
  siteContact: SiteContactController;
  /** The disk button of the Server card (tests: wait for a change with `idle()`). */
  disk: RunningDiskController;
  /** The Domain card's controller (its live names - tests). */
  domain: DomainController;
  stop(): Promise<void>;
}

function listen(server: http.Server, port: number, host: string): Promise<void> {
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, host, () => resolve());
  });
}

function closeServer(server: http.Server): Promise<void> {
  return new Promise((resolve) => {
    server.closeAllConnections?.();
    server.close(() => resolve());
  });
}

/** The remote-access controller of a server that has none: the public URL, and 403 for every command. */
export function remoteStub(publicUrl: string): RemoteController {
  const unavailable = () => {
    throw ApiError.forbidden('server.remote.unavailable');
  };
  return {
    status: unavailable,
    update: async () => unavailable(),
    renew: async () => unavailable(),
    test: async () => unavailable(),
    settings: () => ({ enabled: false, hostname: '', tokenSet: false, publicPort: 443, upnp: false, staging: false }),
    // `enabled: true` + the public URL: resetLinkBase() builds https://<host>/#/reset-password links.
    info: () => ({ enabled: true, url: publicUrl }),
    ownerId: () => '',
    releaseOwner: async () => false,
    pinOwner: async () => false,
  };
}

export async function startHosted(config: ServerConfig, env: HostedEnv, opts: HostedStartOptions = {}): Promise<RunningHosted> {
  if (config.mode !== 'hosted') throw new Error('startHosted needs a configuration loaded with DIARY_MODE=hosted');
  const say = opts.quiet ? () => {} : emitHosted;
  const log = opts.log ?? (opts.quiet ? () => {} : (line: string) => console.error(`[diary-server] ${line}`));
  const now = opts.now ?? Date.now;
  const ownerId = opts.ownerId ?? (() => env.ownerId);

  // CPU gate before the first derivation (5.4).
  configureKdfGate({ concurrency: env.kdfConcurrency, queue: KDF_QUEUE });

  // The sealed secret when set; the file otherwise (never both).
  const deviceKey = loadOrCreateDeviceKey(config.deviceKeyFile, env.deviceKey);
  // The tour: many visitors at once, each ending by itself; off with DIARY_MAX_GUESTS=0.
  const tour = env.maxGuests > 0;
  const auth = await createAuthService(config, {
    deviceKey,
    vaultIdleMs: env.vaultIdleMinutes * 60_000,
    ...(tour ? { guests: { max: env.maxGuests, lifetimeMs: env.guestMinutes * 60_000 } } : {}),
    ...opts.auth,
  });
  const accountExists = (id: string) => auth.listAccounts().some((a) => a.id === id);

  const mail = new MailService({
    config,
    deviceKey,
    // The "first account" rule of the desktop becomes the configured owner here (2.3).
    firstAccountId: ownerId,
    transport: opts.mailTransport ?? nodeSmtpTransport,
    options: { log, ...opts.mail },
  });
  // Mail settings belong to the owner only: a stored owner that is somebody else (migrated data,
  // a changed owner id) or an account that no longer exists is released - its settings cleared.
  const storedMailOwner = mail.ownerId();
  const owner = ownerId();
  if (storedMailOwner && ((owner && storedMailOwner !== owner) || !accountExists(storedMailOwner))) {
    mail.releaseOwner(storedMailOwner);
    log('E-mail sending: the stored settings did not belong to the configured owner - sending e-mail is off and its settings were removed.');
  }
  mail.checkOwner();
  // The website's original address (legal/settings.json contactEmail): the literal of the pages, the Website card's
  // default, and the one account the Mail card may send from - only through Gmail; every change logged and e-mailed.
  const release = opts.release !== undefined ? opts.release : contactRecipient();
  mail.useHostedRule({ account: release });
  if (!owner) log('DIARY_OWNER_ID is not set: the owner cards (e-mail, server) are off for everyone until it names the owner account.');
  else if (!accountExists(owner)) log('DIARY_OWNER_ID names an account that does not exist on this server yet: the owner cards stay off.');

  const passwordReset = new PasswordResetService(auth, mail, { log, ...opts.passwordReset });
  const registration = createRegistrationGate({
    mode: env.registration,
    inviteCode: env.inviteCode,
    maxAccounts: env.maxAccounts,
    countAccounts: () => auth.listAccounts().length,
    now,
    log,
  });

  const startedAtMs = Date.now();
  const startedAt = new Date(startedAtMs).toISOString();
  let port = opts.port ?? env.port;
  const bind = opts.bind ?? env.bind;
  const settings: ServerSettings = { port, lanEnabled: false };
  const mailController: MailController = mail;
  const resetController: PasswordResetController = passwordReset;
  // The operator's loopback admin API (3.10): its per-boot token is written once the port is known.
  const adminToken = new AdminToken(opts.adminTokenFile ?? adminTokenPath(config.dataDir, env.adminTokenFile));
  // `deps` is built below; the router reads it only while it handles a deletion.
  const admin = adminRouter({ auth, token: adminToken, deps: () => deps, ownerId, registration: () => env.registration, log });
  // The address written on the website can be changed only when the pages hold the original one (checked once here:
  // the English privacy page and the English home page of the site).
  const shownAvailable = releaseInPages(config.staticDir, release);
  if (!shownAvailable) log('website address: the pages do not hold the release address; changing it is off');
  // The Website card's two addresses: read once here from <dataDir>/site/shown-contact.json and contact.json - after
  // the owner checks above, by the same rule as the mail settings - and kept in memory; before the form and the page
  // filter, which read them.
  const siteContact = createSiteContactController({
    dataDir: config.dataDir,
    original: release,
    shownAvailable,
    publicUrl: env.publicUrl,
    formEnabled: env.contactForm,
    ownerId,
    accountExists,
    mail,
    now,
    log,
    ...opts.siteContact,
  });
  // The page filter: the owner's shown address in place of the original one in the site and the legal pages, at send
  // time (the 20 Downloads pages get the same through the Downloads controller below).
  const shownPages = createShownPages({
    ...(config.staticDir ? { staticDir: config.staticDir } : {}),
    release,
    available: shownAvailable,
    shown: () => siteContact.shownAddress(),
  });
  // The Domain card: <dataDir>/site/domain.json read once here and kept in memory - before the contact form and the
  // Host check, which read its live names. Not bound to the owner account (I.17). Its Fly.io client (hosted/fly-certs.ts)
  // only with a usable DIARY_FLY_DOMAIN_TOKEN on Fly.io; without one the card makes no Fly.io call ("no key", "not on
  // Fly.io"). A client of the tests (`opts.domain.client`) wins over it.
  const flyCerts = env.flyDomainToken && !env.flyDomainTokenInvalid && env.flyAppName ? createFlyCertsClient({ token: env.flyDomainToken, app: env.flyAppName, ...opts.flyCerts }) : null;
  const domain = createDomainController({
    dataDir: config.dataDir,
    ...(env.flyDomainToken ? { token: env.flyDomainToken } : {}),
    ...(env.flyDomainTokenInvalid ? { tokenInvalid: true } : {}),
    ...(env.flyAppName ? { app: env.flyAppName } : {}),
    publicHost: env.publicHost,
    extraHosts: env.extraHosts,
    mail,
    now,
    log,
    ...(flyCerts ? { client: flyCerts } : {}),
    ...opts.domain,
  });
  // The contact form of the public site: one e-mail per message through the owner's mail settings, to the address
  // the Website card gives for that message (tests that name a recipient of their own spread it over this one).
  // Its counters live in memory only; DIARY_CONTACT_FORM=off leaves the route mounted and answering "not sent".
  const contact = createContactForm({
    mail,
    publicUrl: env.publicUrl,
    extraHosts: env.extraHosts,
    // The Domain card's live names, read per post: a connected domain's own origin may post the form.
    liveHosts: () => domain.liveNames(),
    enabled: env.contactForm,
    now,
    log,
    recipient: () => siteContact.recipient(),
    ...opts.contact,
  });
  // The disk button of the Server card: the Fly Machines API with DIARY_FLY_API_TOKEN, for the owner only.
  // Its e-mails go through the Mail card's service to the owner account's own address, read when one is due.
  const disk = createDiskController({
    dataDir: config.dataDir,
    ...(env.flyApiToken ? { token: env.flyApiToken } : {}),
    ...(env.flyApiTokenInvalid ? { tokenInvalid: true } : {}),
    ...(env.flyAppName ? { app: env.flyAppName } : {}),
    ...(env.flyMachineId ? { machineId: env.flyMachineId } : {}),
    ...(env.flyVolumeId ? { volumeId: env.flyVolumeId } : {}),
    maxGb: env.diskMaxGb,
    mail,
    ownerContact: () => {
      const id = ownerId();
      const account = id ? auth.listAccounts().find((a) => a.id === id) : undefined;
      return account?.email ? { to: account.email, firstName: account.firstName, ...(account.language ? { language: account.language } : {}) } : null;
    },
    now,
    log,
    ...opts.disk,
  });
  // The files of the Downloads page: the image's list (ui/about/files/downloads.json) merged with what the owner
  // uploads in the Website card (<dataDir>/site/); an e-mail to the owner after every change.
  const downloads = createDownloadsController({
    dataDir: config.dataDir,
    ...(config.staticDir ? { staticDir: config.staticDir } : {}),
    mail,
    now,
    log,
    rewritePage: (html) => shownPages.rewrite(html),
    ...opts.downloads,
  });
  // The required update (app version 1.1.0): the owner's rule per platform on the volume (<dataDir>/site/app-update.json),
  // the store links of the deployed site (ui/about/files/store-links.json), an e-mail to the owner after every change.
  const appUpdate = createAppUpdateController({
    dataDir: config.dataDir,
    ...(config.staticDir ? { staticDir: config.staticDir } : {}),
    publicUrl: env.publicUrl,
    mail,
    // The owner's hint beside each field: the newest file of the Downloads page (there is no iPhone file).
    newestDownload: () => {
      const { platforms } = downloads.list('');
      const newest: Partial<Record<'android' | 'windows' | 'mac', string>> = {};
      for (const platform of ['android', 'windows', 'mac'] as const) if (platforms[platform][0]) newest[platform] = platforms[platform][0].version;
      return newest;
    },
    now,
    log,
    ...opts.appUpdate,
  });

  const hosted: HostedAppOptions = {
    publicHost: env.publicHost,
    // The owner's own domain (DIARY_EXTRA_HOSTS): accepted by the Host check and the contact form, refused as a domain
    // by the Domain card ('ours'), used by nothing else.
    extraHosts: env.extraHosts,
    publicUrl: env.publicUrl,
    trustProxy: env.trustProxy,
    ...(env.clientIpHeader ? { clientIpHeader: env.clientIpHeader } : {}),
    loginPerMinute: env.loginPerMinute,
    authGlobalPerMinute: env.authGlobalPerMinute,
    registration,
    ownerId,
    maxDiaryBytes: env.maxDiaryBytes,
    health: () => hostedHealth(config.dataDir, startedAtMs),
    minFreePct: env.minFreePct,
    metrics: () => ({ openVaults: auth.vaults.size, liveSessions: auth.sessions.size, guests: auth.guestCount }),
    // The encrypted server archive (WP-H8): written to <dataDir>/archive/, never served by the API.
    archive: createArchiveController({ dataDir: config.dataDir, log, ...opts.archive }),
    disk,
    downloads,
    appUpdate,
    siteContact,
    shownPages,
    // The Domain card: its routes, and its live names for the Host check and domainSiteOnly (read per request).
    domain,
    liveHosts: () => domain.liveNames(),
    onLiveHost: (host) => domain.reached(host),
    startedAt,
    debugRoutes: env.debugRoutes,
    // Offline sync: the ServerInfo flag; DIARY_OFFLINE_SYNC=0 hides it (the /api/sync routes stay).
    offlineSync: env.offlineSync,
    ...(tour ? { guests: createGuestGate({ perHour: env.guestsPerHour, max: env.maxGuests, lifetimeMinutes: env.guestMinutes, now, log }) } : {}),
    admin,
    contact: contact.handler,
  };

  const deps: AppDeps & { remote: RemoteController; mail: MailController; passwordReset: PasswordResetController } = {
    config,
    auth,
    getServerSettings: () => ({ ...settings, port }),
    // The LAN switch has no meaning here; the route answers 403 before this is ever reached.
    setServerSettings: async () => {
      throw ApiError.forbidden('server.server.settingsLocalOnly');
    },
    getListenInfo: () => ({ port, lanUrls: [], startedAt }),
    remote: remoteStub(env.publicUrl),
    mail: mailController,
    passwordReset: resetController,
    // POST /api/auth/guest exists only while the tour is on (routes/auth.ts mounts it on this flag).
    guestAllowed: tour,
    hosted,
  };
  const app = createApp(deps);
  // An installer upload of the Website card may take longer than Node's default of 5 minutes (hosted/downloads.ts);
  // every other request keeps those 5 minutes (limitRequestTime), so a body sent byte by byte holds no connection longer.
  const requestTimeoutMs = opts.requestTimeoutMs ?? REQUEST_TIMEOUT_MS;
  const server = http.createServer((req, res) => {
    limitRequestTime(req, requestTimeoutMs);
    app(req, res);
  });
  server.requestTimeout = UPLOAD_REQUEST_TIMEOUT_MS;
  await listen(server, port, bind);
  port = (server.address() as AddressInfo).port;
  // A new admin token for this boot, with the real port (the admin tool connects to 127.0.0.1:<port>).
  // A volume that refuses the write costs the admin tool only - the server itself serves on.
  try {
    adminToken.issue(port);
  } catch (e) {
    log(`admin: the admin token file could not be written (${(e as NodeJS.ErrnoException).code ?? 'error'}) - the admin tool is unavailable until the next start`);
  }
  say('listening', { port, mode: 'hosted', publicUrl: env.publicUrl, extraHosts: env.extraHosts.length, dataDir: config.dataDir, registration: env.registration, ownerConfigured: !!owner && accountExists(owner), tour, adminApi: adminToken.active });

  let stopped = false;
  return {
    port,
    localUrl: `http://${bind === '0.0.0.0' ? '127.0.0.1' : bind}:${port}`,
    config,
    env,
    auth,
    mail,
    passwordReset,
    registration,
    adminToken,
    contact,
    siteContact,
    disk,
    domain,
    stop: async () => {
      if (stopped) return;
      stopped = true;
      // The token of this boot opens nothing any more, and its file goes.
      adminToken.revoke();
      await closeServer(server);
      // A change of the disk stops waiting; what it reached is in <dataDir>/disk-changes.json for the next start.
      disk.stop();
      // Give e-mails being handed over a moment (each SMTP step has its own timeout anyway).
      await Promise.race([Promise.all([passwordReset.idle(), contact.idle(), disk.idle(), mail.idle()]), new Promise((r) => setTimeout(r, 3000).unref?.())]);
      // The contact form's counters and their timer go with the process.
      contact.stop();
      await auth.shutdown();
      configureKdfGate(null);
      say('stopped');
    },
  };
}
