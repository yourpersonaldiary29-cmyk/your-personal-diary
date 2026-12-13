/**
 * Typed API functions - one per endpoint in docs/API.md. Pages import from here
 * and never build URLs themselves.
 */
import type {
  AppSettings,
  AuthResponse,
  BackupFileInfo,
  BackupInfo,
  BackupRequest,
  CalendarDay,
  CalendarEvent,
  CalendarEventInput,
  CalendarMonth,
  ChangePasswordRequest,
  DataDirInfo,
  DaySummary,
  DueReminder,
  Entry,
  EntryFilter,
  EntryInput,
  EntryPage,
  ExportRequest,
  ExportResult,
  ForgotPasswordRequest,
  ForgotPasswordResponse,
  Habit,
  HabitDayStatus,
  HabitInput,
  HabitLog,
  HabitLogInput,
  HabitTemplate,
  HabitWithProgress,
  HomeSummary,
  InsightsReport,
  LoginRequest,
  MailSettingsUpdate,
  MailSettingsView,
  MailTestResult,
  ParsedQuery,
  Period,
  RegisterRequest,
  RemoteSettingsUpdate,
  RemoteStatus,
  RemoteTestResult,
  ResetPasswordRequest,
  ResetPasswordResponse,
  RestoreInfo,
  SearchRequest,
  SearchResult,
  SeedDemoRequest,
  SeedDemoResult,
  ServerArchiveRequest,
  ServerArchiveResult,
  ServerDiskChange,
  ServerDiskExtendRequest,
  ServerDiskInfo,
  ServerDiskRestartRequest,
  ServerDomain,
  ServerDomainConnect,
  ServerDomainRemove,
  ServerDomainResult,
  ServerDownloadRemoveRequest,
  ServerDownloadResult,
  ServerDownloads,
  ServerAppUpdate,
  ServerAppUpdateChange,
  ServerDownloadUploadIntent,
  ServerDownloadUploadTicket,
  ServerInfo,
  ServerSettings,
  ServerSiteContact,
  ServerSiteContactChange,
  ServerSiteContactConfirm,
  ServerSiteContactReset,
  ServerSiteContactResult,
  ServerSiteShownChange,
  ServerStatus,
  SessionInfo,
  StatsOverview,
  TagCount,
  UserProfile,
} from '@shared/types';
import { tr } from '@/i18n/runtime';
import { offlineAware } from '@/offline/facade';
import { request, requestBlob, requestRawUpload, type RawUploadOptions } from './client';

export * from './client';
export * from './connection';

// Offline mode (docs/android-tasks/OFFLINE-DESIGN.md section 4.3): the groups `entries`, `habits`,
// `settings`, `calendar` and `insights` are wrapped by `offlineAware`. Signatures do not change, and
// while no offline engine is armed (local builds, page tests, old servers, guests) every call goes
// straight to the function written below - the requests are identical to today's.

/** One account registered on this computer, as GET /api/auth/accounts reports it (no id, no secrets). */
export interface AccountSummary {
  username: string;
  firstName: string;
  lastName: string;
  createdAt: string;
  /** Last sign-in on this computer (ISO) as the server remembers it; null when unknown, absent from older servers. */
  lastLoginAt?: string | null;
  /** E-mail registered with the account ('' for accounts created before the field existed; absent from older servers). */
  email?: string;
}

export interface AccountsResponse {
  /** The account that signed in most recently first (the server keeps that in its registry), then by creation time. */
  accounts: AccountSummary[];
}

// Server ---------------------------------------------------------------------
export const server = {
  info: () => request<ServerInfo>('/api/server/info', { anonymous: true }),
  /**
   * Server settings (GET /api/server/settings). Also says whether the signed-in account owns
   * remote access / sending e-mail (`isRemoteOwner` / `isMailOwner`; absent from older servers).
   */
  getSettings: () => request<ServerSettings>('/api/server/settings'),
  /** Phone access: owner only; turning it on (or another port) needs the account password. */
  updateSettings: (patch: Partial<ServerSettings> & { password?: string }) =>
    request<ServerSettings>('/api/server/settings', { method: 'PUT', body: patch }),
  health: () => request<{ ok: boolean; version: string }>('/api/health', { anonymous: true }),
  /**
   * Remote access over the internet (DuckDNS name + HTTPS). Every call needs a session and is
   * answered only over loopback (403 from a phone or from the internet), and only to the owner - the
   * account created first on this computer (403 FORBIDDEN 'server.remote.notOwner' to every other
   * account; `ServerSettings.isRemoteOwner` says it beforehand).
   */
  remote: {
    /** Current settings and progress (GET /api/server/remote). Poll while `busy`. */
    get: () => request<RemoteStatus>('/api/server/remote'),
    /**
     * Changes the given fields and starts / stops remote access (PUT /api/server/remote). Always
     * carries the account password (400 WRONG_PASSWORD with field 'password' when it is wrong).
     */
    put: (body: RemoteSettingsUpdate) => request<RemoteStatus>('/api/server/remote', { method: 'PUT', body }),
    /** Forces a certificate renewal (POST /api/server/remote/renew). */
    renew: () => request<RemoteStatus>('/api/server/remote/renew', { method: 'POST' }),
    /** DuckDNS update + UPnP discovery + DNS lookup of the saved name (POST /api/server/remote/test). */
    test: () => request<RemoteTestResult>('/api/server/remote/test', { method: 'POST' }),
  },
  /**
   * Sending e-mail (password reset) - the SMTP account the diary sends reset e-mails from. Like
   * remote access: every call needs a session, is answered only over loopback, and only to the
   * owner - the account created first on this computer (403 FORBIDDEN 'server.mail.notOwner' to
   * every other account; `ServerSettings.isMailOwner` says it beforehand). The SMTP
   * password (Gmail App Password) is write-only: the answer only says `smtpPasswordSet`.
   */
  mail: {
    /** Current settings (GET /api/server/mail). */
    get: () => request<MailSettingsView>('/api/server/mail'),
    /** Changes the given fields; always carries the account password (400 WRONG_PASSWORD, field 'password', when wrong). */
    put: (body: MailSettingsUpdate) => request<MailSettingsView>('/api/server/mail', { method: 'PUT', body }),
    /** Sends a test e-mail to the owner's own address (POST /api/server/mail/test). */
    test: () => request<MailTestResult>('/api/server/mail/test', { method: 'POST' }),
  },
  // The owner's "Server" card of the hosted server (docs/android-tasks/SERVER-CARD.md). Mounted on hosted
  // servers only; answered to the configured owner (`DIARY_OWNER_ID`) over HTTPS only - every other
  // account, a tour guest and a plain-HTTP request get 403 FORBIDDEN ('server.error.forbidden', or
  // 'server.owner.unset' while no owner is configured). `ServerSettings.isServerOwner` says it beforehand.
  /** Version, uptime, accounts, disk, storage, memory and the archives on the volume (GET /api/server/status). */
  status: (signal?: AbortSignal) => request<ServerStatus>('/api/server/status', { signal }),
  /**
   * Writes an encrypted server archive to the volume (POST /api/server/archive) and answers its name,
   * size, SHA-256 and the owner's download command - the archive itself is never served by the API.
   * Needs the account password (400 WRONG_PASSWORD, field 'password'; the confirmation lockout answers
   * 429 'server.remote.loginLocked') and a passphrase of 12..1024 characters (400 VALIDATION, field
   * 'passphrase'). One archive per 10 minutes (429 'server.archive.tooSoon'); 507
   * 'server.archive.noSpace' when the volume has too little free space.
   */
  archive: (body: ServerArchiveRequest) => request<ServerArchiveResult>('/api/server/archive', { method: 'POST', body }),
  /**
   * The installation files of the public site's Downloads page (docs/server-tasks/SERVER-CARD-V2.md
   * Part A), for the owner only like the status (a hosted server built without them: 403
   * 'server.downloads.unavailable'). Publishing takes two requests: `intent` checks the cheap rules -
   * platform, a version x.y.z not listed yet and, with `bytes`, the size and the free space - and only
   * then the account password (the confirmation lockout applies), and answers a one-time token for
   * this session, valid 15 minutes; `upload` sends the file with it as the raw body, with progress. Any
   * request that names the token uses it up: after a refused or cut-off upload the next one needs a new
   * intent, so the password again. `upload` and `remove` answer the list after the action, and what
   * happened to the e-mail to the owner.
   */
  downloads: {
    /** The list per platform (newest version first), the limits, `busy` and whether the e-mail would be sent (GET /api/server/downloads). */
    list: (signal?: AbortSignal) => request<ServerDownloads>('/api/server/downloads', { signal }),
    /** POST /api/server/downloads/upload-intent -> 201 the one-time upload token. */
    intent: (body: ServerDownloadUploadIntent) =>
      request<ServerDownloadUploadTicket>('/api/server/downloads/upload-intent', { method: 'POST', body }),
    /** PUT /api/server/downloads/upload/<token>: the file as the raw body -> 201 the published file and the list. */
    upload: (token: string, file: Blob, options?: RawUploadOptions) =>
      requestRawUpload<ServerDownloadResult>(`/api/server/downloads/upload/${encodeURIComponent(token)}`, file, options),
    /** POST /api/server/downloads/remove (with the account password) -> the removed file and the list. */
    remove: (body: ServerDownloadRemoveRequest) => request<ServerDownloadResult>('/api/server/downloads/remove', { method: 'POST', body }),
  },
  /**
   * The two addresses of the owner's "Website" card (src/pages/settings/SiteSection.tsx; docs/server-tasks/SITE-CARD.md
   * and OWNER-PAGE.md B.5): the address written on the website (`shown*`) and where the messages of its "Contact us"
   * form arrive (`contact*`), for the owner only and over HTTPS only, like the downloads (a hosted server built
   * without it: 403 'server.site.unavailable'; a server from before it: 404). One GET gives the view of both. A new
   * address takes effect only after the code e-mailed to it is typed here: `shownChange` and `contactChange` (the new
   * address and the account password) send the code and answer the view with `pending` set (of their kind) - or, for
   * the original address of the website and for the address written on the website respectively, go back to it at
   * once. One change waits at a time, of either kind: `contactConfirm` (the code), `contactResend` and
   * `contactCancel` act on it, from every sign-in of the owner. `shownReset` ("Back to the original address") and
   * `contactReset` ("Set the form back to the website's address") need the account password. Every POST answers the
   * view after the action and, when a change took effect, what happened to the e-mail about it (`email`, otherwise
   * null).
   */
  site: {
    /** The address in use, where it comes from, a change waiting for its code, sending and the form (GET /api/server/site/contact). */
    contact: (signal?: AbortSignal) => request<ServerSiteContact>('/api/server/site/contact', { signal }),
    /** POST /api/server/site/contact/change -> a code sent to the new address (or the address written on the website in use again). */
    contactChange: (body: ServerSiteContactChange) =>
      request<ServerSiteContactResult>('/api/server/site/contact/change', { method: 'POST', body }),
    /** POST /api/server/site/contact/resend -> the same code sent again, its time restarted. */
    contactResend: () => request<ServerSiteContactResult>('/api/server/site/contact/resend', { method: 'POST' }),
    /** POST /api/server/site/contact/confirm -> the new address in use. */
    contactConfirm: (body: ServerSiteContactConfirm) =>
      request<ServerSiteContactResult>('/api/server/site/contact/confirm', { method: 'POST', body }),
    /** POST /api/server/site/contact/cancel -> the waiting change dropped (also when none waits). */
    contactCancel: () => request<ServerSiteContactResult>('/api/server/site/contact/cancel', { method: 'POST' }),
    /** POST /api/server/site/contact/reset -> the address written on the website in use again. */
    contactReset: (body: ServerSiteContactReset) =>
      request<ServerSiteContactResult>('/api/server/site/contact/reset', { method: 'POST', body }),
    /** POST /api/server/site/shown/change -> a code sent to the new address for the website (or the original address shown again). */
    shownChange: (body: ServerSiteShownChange) =>
      request<ServerSiteContactResult>('/api/server/site/shown/change', { method: 'POST', body }),
    /** POST /api/server/site/shown/reset -> the website shows its original address again. */
    shownReset: (body: ServerSiteContactReset) =>
      request<ServerSiteContactResult>('/api/server/site/shown/reset', { method: 'POST', body }),
  },
  /**
   * The owner's "Domain" card (docs/server-tasks/OWNER-PAGE.md part C): an address of his own for the website. The
   * owner only, over HTTPS (a server without the card: 403 'server.domain.unavailable'; an older server: 404). `get`
   * says whether the domain key is there, the connected domain and the state of each of its names, never a command
   * (the card builds the key's set-up line itself, src/pages/settings/domainCommands.ts). `connect` and `remove` need
   * the account password and answer the view with the outcome of the notice e-mail; `check` asks Fly.io about every
   * name that is not ready (no password; `email` is null).
   */
  domain: {
    /** The domain key, Fly.io, the connected domain and its names (GET /api/server/domain). */
    get: (signal?: AbortSignal) => request<ServerDomain>('/api/server/domain', { signal }),
    /** POST /api/server/domain/connect -> the domain added at Fly.io, with its records. */
    connect: (body: ServerDomainConnect) => request<ServerDomainResult>('/api/server/domain/connect', { method: 'POST', body }),
    /** POST /api/server/domain/check -> every name that is not ready checked again (the server reads a missing body as {}). */
    check: () => request<ServerDomainResult>('/api/server/domain/check', { method: 'POST' }),
    /** POST /api/server/domain/remove -> the domain removed (on the server always; at Fly.io when it answered). */
    remove: (body: ServerDomainRemove) => request<ServerDomainResult>('/api/server/domain/remove', { method: 'POST', body }),
  },
  /**
   * The disk of the hosted server (Part B), for the owner only (a hosted server built without it: 403
   * 'server.disk.unavailable'). `get` never fails because of Fly.io: why the button cannot be used is
   * `available: false` with a `reason`. `extend` (a whole number of GB, larger than now, at most
   * `maxGb`) and `restart` (only while the change waits for one) need the account password and answer
   * 202 with the change; the card reads `get` again while the change is open.
   */
  disk: {
    /** Size, use, limits, the change of this server process and the last changes (GET /api/server/disk). */
    get: (signal?: AbortSignal) => request<ServerDiskInfo>('/api/server/disk', { signal }),
    /** POST /api/server/disk/extend -> 202 the change (state 'snapshot'). */
    extend: (body: ServerDiskExtendRequest) => request<ServerDiskChange>('/api/server/disk/extend', { method: 'POST', body }),
    /** POST /api/server/disk/restart -> 202 the change (state 'restarting'); the server then goes away for a moment. */
    restart: (body: ServerDiskRestartRequest) => request<ServerDiskChange>('/api/server/disk/restart', { method: 'POST', body }),
  },
  /**
   * The required-update rules (app version 1.1.0; the section "Required update" of the Server card,
   * src/pages/settings/ServerAppUpdate.tsx): per platform the oldest version that may still be used, for the
   * owner only and over HTTPS only, like the downloads. `set` changes ONE platform (`minVersion` null turns
   * its rule off) and needs the account password (the confirmation lockout applies); the server refuses a
   * version that is not `a.b.c` or is above its own version, and e-mails the owner about every change.
   */
  appUpdate: {
    /** The rules, the server's own version, the newest Downloads version per platform and the e-mail state (GET /api/server/app-update). */
    get: (signal?: AbortSignal) => request<ServerAppUpdate>('/api/server/app-update', { signal }),
    /** POST /api/server/app-update -> 200 the rules after the change. */
    set: (body: ServerAppUpdateChange) => request<ServerAppUpdate>('/api/server/app-update', { method: 'POST', body }),
  },
};

// Auth -----------------------------------------------------------------------

/**
 * How long a sign-out waits for the server's answer to POST /api/auth/logout: the budget of a request a
 * person waits for (as GET_TIMEOUT_MS and KEY_FETCH_TIMEOUT_MS of the offline engine). The log-out
 * controls are busy meanwhile, for the whole app (AuthContext `loggingOut`); a request that never answers
 * (a half-dead connection) then fails as a lost connection does and the sign-out goes on locally, as for
 * any failed logout request - so no log-out can stay busy for ever. The limit is the api client's abort of
 * the request: it holds because every transport rejects when `init.signal` aborts (the ApiTransport
 * contract in ./client.ts - fetch, and the phone's local core, mobile/host/core-client.ts).
 */
export const LOGOUT_TIMEOUT_MS = 10_000;
export const auth = {
  register: (body: RegisterRequest) =>
    request<AuthResponse>('/api/auth/register', { method: 'POST', body, anonymous: true }),
  login: (body: LoginRequest) => request<AuthResponse>('/api/auth/login', { method: 'POST', body, anonymous: true }),
  /**
   * Starts the tour mode of the phone app ("Skip - just look around"): a temporary guest account with
   * sample data that lives in memory only. The answer is an AuthResponse with `guest: true` (never
   * "Remember me"). The route exists only in the Android core: everywhere else it answers 404.
   */
  guest: (body: { deviceName?: string; language?: string } = {}) =>
    request<AuthResponse>('/api/auth/guest', { method: 'POST', body, anonymous: true }),
  /**
   * Asks for a password-reset e-mail (link + 6-digit code). Always the same 200 answer, whether or
   * not the address is registered; 503 'server.mail.notConfigured' while sending mail is not set up,
   * 429 when asked too often.
   */
  forgotPassword: (body: ForgotPasswordRequest) =>
    request<ForgotPasswordResponse>('/api/auth/forgot-password', { method: 'POST', body, anonymous: true }),
  /**
   * Sets a new password with the e-mail link's token, or the e-mail address + the 6-digit code.
   * The diary is kept; every session of the account is signed out. 400 'server.reset.invalid' when
   * the token / code is wrong, expired or used.
   */
  resetPassword: (body: ResetPasswordRequest) =>
    request<ResetPasswordResponse>('/api/auth/reset-password', { method: 'POST', body, anonymous: true }),
  /** Accounts registered on this computer (login screen). Answered only over loopback: 403 from a phone. */
  accounts: () => request<AccountsResponse>('/api/auth/accounts', { anonymous: true }),
  logout: () => request<void>('/api/auth/logout', { method: 'POST', timeoutMs: LOGOUT_TIMEOUT_MS }),
  me: () => request<{ user: UserProfile; session: SessionInfo }>('/api/auth/me'),
  /** Locks this session on the server (lock screen): data routes answer 423 until verifyPassword succeeds. */
  lock: () => request<void>('/api/auth/lock', { method: 'POST' }),
  verifyPassword: (password: string) =>
    request<{ ok: boolean }>('/api/auth/verify-password', { method: 'POST', body: { password } }),
  changePassword: (body: ChangePasswordRequest) =>
    request<{ ok: boolean }>('/api/auth/change-password', { method: 'POST', body }),
  /**
   * Updates the first name, last name and/or e-mail (PUT /api/auth/profile) and returns the saved
   * profile. A new e-mail address needs the account password in `currentPassword`.
   */
  updateProfile: (body: Partial<Pick<UserProfile, 'firstName' | 'lastName' | 'email'>> & { currentPassword?: string }) =>
    request<UserProfile>('/api/auth/profile', { method: 'PUT', body }),
  sessions: () => request<SessionInfo[]>('/api/auth/sessions'),
  revokeSession: (id: string) => request<void>(`/api/auth/sessions/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  deleteAccount: (password: string) =>
    request<void>('/api/auth/delete-account', { method: 'POST', body: { password } }),
};

// Entries --------------------------------------------------------------------
// `_shown` (here and in the habit, calendar event and settings saves): the record the page showed, the base of
// the queued save (src/offline/facade.ts `baseFromShown`). The plain request ignores it.
export const entries = offlineAware('entries', {
  list: (filter: EntryFilter = {}) => request<EntryPage>('/api/entries', { query: { ...filter } }),
  get: (id: number) => request<Entry>(`/api/entries/${id}`),
  create: (input: EntryInput) => request<Entry>('/api/entries', { method: 'POST', body: input }),
  update: (id: number, input: EntryInput, _shown?: Entry) => request<Entry>(`/api/entries/${id}`, { method: 'PUT', body: input }),
  remove: (id: number, _shown?: Entry) => request<void>(`/api/entries/${id}`, { method: 'DELETE' }),
  day: (date: string) => request<DaySummary>(`/api/entries/day/${date}`),
  tags: () => request<TagCount[]>('/api/entries/meta/tags'),
  people: () => request<TagCount[]>('/api/entries/meta/people'),
  locations: () => request<TagCount[]>('/api/entries/meta/locations'),
});

// Habits ---------------------------------------------------------------------
export const habits = offlineAware('habits', {
  list: (includeArchived = false) => request<Habit[]>('/api/habits', { query: { includeArchived } }),
  progress: (date: string) => request<HabitWithProgress[]>('/api/habits/progress', { query: { date } }),
  templates: () => request<HabitTemplate[]>('/api/habits/templates'),
  create: (input: HabitInput) => request<Habit>('/api/habits', { method: 'POST', body: input }),
  update: (id: number, input: HabitInput, _shown?: Habit) => request<Habit>(`/api/habits/${id}`, { method: 'PUT', body: input }),
  archive: (id: number, archived: boolean) =>
    request<Habit>(`/api/habits/${id}/archive`, { method: 'PATCH', body: { archived } }),
  reorder: (ids: number[]) => request<Habit[]>('/api/habits/reorder', { method: 'PUT', body: { ids } }),
  remove: (id: number) => request<void>(`/api/habits/${id}`, { method: 'DELETE' }),
  logs: (id: number, from?: string, to?: string) =>
    request<HabitLog[]>(`/api/habits/${id}/logs`, { query: { from, to } }),
  log: (input: HabitLogInput, _shown?: HabitLog | null) => request<HabitLog>('/api/habits/logs', { method: 'PUT', body: input }),
  removeLog: (id: number, date: string, _shown?: HabitLog | null) => request<void>(`/api/habits/${id}/logs/${date}`, { method: 'DELETE' }),
  status: (from: string, to: string) => request<HabitDayStatus[]>('/api/habits/status', { query: { from, to } }),
  dueReminders: (now: string) => request<DueReminder[]>('/api/habits/reminders/due', { query: { now } }),
});

// Calendar / timeline --------------------------------------------------------
export const calendar = offlineAware('calendar', {
  month: (year: number, month: number) => request<CalendarMonth>('/api/calendar/month', { query: { year, month } }),
  range: (from: string, to: string) => request<CalendarDay[]>('/api/calendar/range', { query: { from, to } }),
  // Calendar events (docs/API.md). Offline-aware like the entries: a create, an edit and a delete without
  // a connection are kept on the device and uploaded later (a create shows with a negative local id).
  /** The events of the civil days [from, to] (at most 400 days), ordered by date, start time, id. */
  events: (from: string, to: string) => request<CalendarEvent[]>('/api/calendar/events', { query: { from, to } }),
  createEvent: (input: CalendarEventInput) => request<CalendarEvent>('/api/calendar/events', { method: 'POST', body: input }),
  updateEvent: (id: number, input: CalendarEventInput, _shown?: CalendarEvent) => request<CalendarEvent>(`/api/calendar/events/${id}`, { method: 'PUT', body: input }),
  removeEvent: (id: number, _shown?: CalendarEvent) => request<void>(`/api/calendar/events/${id}`, { method: 'DELETE' }),
});

// Insights / home / stats ----------------------------------------------------
export const insights = offlineAware('insights', {
  report: (period: Period) => request<InsightsReport>('/api/insights', { query: { period } }),
  home: () => request<HomeSummary>('/api/home'),
});

export const stats = {
  overview: (period: Period) => request<StatsOverview>('/api/stats', { query: { period } }),
};

// Search ---------------------------------------------------------------------
export const search = {
  run: (body: SearchRequest) => request<SearchResult>('/api/search', { method: 'POST', body }),
  parse: (body: SearchRequest) => request<ParsedQuery>('/api/search/parse', { method: 'POST', body }),
};

// Settings -------------------------------------------------------------------
export const settings = offlineAware('settings', {
  get: () => request<AppSettings>('/api/settings'),
  update: (patch: Partial<AppSettings>, _shown?: AppSettings) => request<AppSettings>('/api/settings', { method: 'PUT', body: patch }),
  dataDir: () => request<DataDirInfo>('/api/settings/data-dir'),
  seedDemo: (body: SeedDemoRequest = {}) =>
    request<SeedDemoResult>('/api/settings/seed-demo', { method: 'POST', body }),
});

// Backup ---------------------------------------------------------------------
export const backup = {
  /** Desktop: writes to destPath and returns info. */
  createToPath: (body: BackupRequest & { destPath: string }) =>
    request<BackupInfo>('/api/backup/create', { method: 'POST', body }),
  /** Browser/phone: downloads the encrypted file. */
  download: (body: Omit<BackupRequest, 'destPath'> = {}) => requestBlob('/api/backup/create', { method: 'POST', body }),
  inspectPath: (srcPath: string) =>
    request<BackupFileInfo>('/api/backup/inspect', { method: 'POST', body: { srcPath } }),
  inspectFile: async (file: File) => {
    const fileBase64 = await fileToBase64(file);
    return request<BackupFileInfo>('/api/backup/inspect', {
      method: 'POST',
      body: { fileBase64, fileName: file.name },
    });
  },
  restoreFromPath: (srcPath: string, password: string) =>
    request<RestoreInfo>('/api/backup/restore', { method: 'POST', body: { srcPath, password } }),
  restoreFromFile: async (file: File, password: string) => {
    const fileBase64 = await fileToBase64(file);
    return request<RestoreInfo>('/api/backup/restore', {
      method: 'POST',
      body: { fileBase64, fileName: file.name, password },
    });
  },
};

/** Reads a File as Base64 (without the data: prefix). */
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error(tr('shell.fileReadFailed')));
    reader.onload = () => {
      const result = String(reader.result || '');
      const comma = result.indexOf(',');
      resolve(comma >= 0 ? result.slice(comma + 1) : result);
    };
    reader.readAsDataURL(file);
  });
}

// Export ---------------------------------------------------------------------
export const exportApi = {
  toPath: (body: ExportRequest & { destPath: string }) => request<ExportResult>('/api/export', { method: 'POST', body }),
  download: (body: Omit<ExportRequest, 'destPath'>) => requestBlob('/api/export', { method: 'POST', body }),
};
