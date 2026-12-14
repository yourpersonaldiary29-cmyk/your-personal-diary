# Owner settings page, the address written on the website, and the Domain card

Decisions of the main session, 2026-12-11 and 2026-12-12 (the design's second draft of 2026-12-11, and decisions 1 to
22 on it). The owner asked (Hebrew, his words):

* 2026-12-11: "תוסיפי לקרטיס ותכיני לי מדריך. לגבי הדומיין שאני יקנה ... תיצרי לי גם קרטיס דומיין. ויודעת מה? רק בישביל
  המשתמש שלי תפתחי לי בתפרית של העמודים עמוד בשם הגדרות בעלים. תעבירי לשם את כל הקרטיסים. רק אני יכול לראות את העמוד
  הזה. תעשי את זה בשלושת הפלאתפורמות."
* 2026-12-12: "מאשר לבנות מפתחות זמניים. הדומיין הוא רק לאתר של האפליקצייה אם הקישורים להורדה וזה. לא לדומיין של
  האפליקצייה. זה ישער דומיין של flay." (The domain is only for the app's website with the download links; the apps
  keep the Fly address.)

The first message came right after the Website card (`docs/server-tasks/SITE-CARD.md`), whose "Contact us" part
changes where the form's messages arrive. The main session read it as four things, all for release 1.3.0:

* **A.** A page named "Owner settings" ("הגדרות בעלים") in the pages menu, seen only by him, on the computer
  (Windows, Mac and the web version), on Android and on the iPhone, holding all the owner cards.
* **B.** In the Website card, a way to change the e-mail address WRITTEN on the website. With it came the Mail
  card's rule on the hosted server (B.13), a condition of this part.
* **C.** A Domain card, so that he connects a domain he buys by himself.
* **D.** A guide to changing the website by hand: `docs/SITE-BY-HAND.he.md`.

The section numbers below (A.1 ... C.15, E, F) are those of the design, because the code cites them
(`OWNER-PAGE.md C.4`, "design B.5"). Every section says what the code does now.

## Decisions

### The main session's decisions (1 to 22)

1. "All the cards" = the four owner cards: Mail, Website, Domain, Server. Account (with its Account ID row) and
   Delete account stay in Settings.
2. `/owner-settings`, right after Settings in every menu, with no keyboard shortcut.
3. Anyone but the owner gets "Page not found" there.
4. A permanent pointer card in Settings, for the owner only.
5. An arrival address that the owner chose for the form STAYS when the address written on the website changes; the
   card says so before the code is sent.
6. The contact lines of the legal pages change at run time, with no new effective date.
7. One code, to the new address only.
8. The guide includes the steps for the contact address in the store consoles.
9. The Website card keeps its "Contact us" part next to the new part (he asked for it on 2026-12-09).
10. The domain serves the website only (`domainSiteOnly`; `/` answers 302 to `/about/`). The owner confirmed it in his
    own words on 2026-12-12.
11. www is on by default and shows the same pages, with no redirect.
12. The card asks Fly.io itself, with one more limited key on the server - subject to the probes of decision 20.
13. The key may delete certificates, so that "Remove the domain" cleans up at Fly.io.
14. The domain's name is not known yet; it is needed only for the final test.
15. `siteBaseUrl` (canonical addresses on the domain): later, once the domain works. Not in 1.3.0.
16. Plan B for Cloudflare's record form: the card can copy the three records as one zone file
    (`settings.domain.copyZone`).
17. After a change of the site by hand he tells Claude, who checks, commits and publishes it. The guide gives no
    deploy commands.
18. The probes of the key and the key of the staging test need temporary Fly.io keys on the STAGING app only; the
    owner was asked on 2026-12-11. Until his answer only the parts that need no probe were built.
19. The Mail card's hosted rule (B.13) is a release condition of part B. It replaces the Website card's "next
    release" for it.
20. (2026-12-12) The owner allowed the temporary keys; the probes ran and passed, so part C ships in 1.3.0. Four
    things changed against the design: the script's self-test is a round trip (C.3); the list of earlier keys reads
    flyctl's table, which has no JSON form (C.3); the certificate client reads Fly.io's GraphQL error codes (C.5);
    and the check stays one of the three allowed changes, with no Apps caveat in the key and four checks a name and
    hour (C.2).
21. A leftover of the build: at start the store writes its own line when a saved address is kept and not used
    ("website address: an address chosen by the owner is kept, not used (the pages cannot show it)", B.10). A sentence
    in the card that names the kept address is NOT in 1.3.0: the state exists only on a server whose pages lack the
    release address.
22. (2026-12-12) Five choices of the certificate client's builder were accepted after three reviews: the three
    GraphQL documents ask only for the fields the server uses, and the audit pins their exact text; the audit
    allows `$hostname:` on the three document lines only; Fly.io's "no AAAA record" error is not a problem state;
    no code for a CAA failure is known, so none is used; the Android core's derived list of Node-only modules stays
    as it was. To watch at the first real connect, on staging first: the self-test's read of the certificate LIST
    (not probed before 2026-12-14; that day it passed on staging, when the key script ran end to end with a
    temporary key that was then unset and revoked), an add refused together with its certificate, a validation
    code other than the missing AAAA record (shown as `flyProblem` 'other'), and `certificates: null` in a read
    (counts as 'changed').

### Decisions of the design that the code cites

| Design | Decision | Where |
| --- | --- | --- |
| I.1 | The server marks the owner on his own profile (`UserProfile.owner`): no extra request, nothing flashes, it works offline, and the server's routes stay the only real gate | A.2 |
| I.4 | A permanent pointer card in Settings (decision 4) | A.7 |
| I.5 | The cards leave Settings only when the flag says that the page exists | A.7 |
| I.15, I.27 | On the domain `/` answers 302 to `/about/`, and the domain serves the website only (decision 10) | C.7 |
| I.17 | The domain is not bound to the owner account: it is configuration of the website | C.7 |
| I.19 | Reads through the Machines API (the host the server already uses), changes through GraphQL (the one new host) | C.4 |
| I.20 | The throttles of the card and of the server | C.5, C.10 |
| I.21 | The domain's notices go to the account address only | C.11 |
| I.25 | The Mail card's hosted rule ships with part B (decision 19) | B.13 |
| I.26 | The PowerShell line of the domain key is built in the app, never sent by the server | C.3 |

### The probes of the key (2026-12-12, 05:15 to 05:22 UTC)

The main session ran them on the staging app only, with PowerShell and flyctl, with two temporary deploy tokens that
were revoked right after their round: one limited exactly as the key of C.2, and one with an empty list of allowed
changes. With the key, the three certificate changes worked on a test name, and so did the Machines API read of one
certificate. Everything else was refused: another GraphQL change, sent alone, under an operation named like an
allowed one, under an alias of an allowed name, and before and after an allowed change in one document (the allowed
change of such a document ran, the other one did not); a secret written with flyctl; the Machines API's own
certificate create, delete and check; a volume extension; a machine start; and a read of the production app. Three
things the probes taught: Fly.io looks a name up BEFORE it checks the key, so a request about a name that does not
exist answers "not found" whatever the key and proves nothing; GraphQL refuses with HTTP 200 and an error code, not
with 401 or 403; and `flyctl tokens list` prints a table only. Six checks of a name that resolves to nothing, in
about two minutes, caused no rate limit. Not probed: an Apps caveat in front of the key (so the key has none), a CAA
failure (it needs a domain of our own), a name that points elsewhere, and the read of the app's whole LIST of
certificates, which the key script's self-test makes (only the read of one certificate was probed).

---

## Part A - the "Owner settings" page

### A.1 Address, title and names

* `PATHS.ownerSettings = '/owner-settings'` (`src/constants/routes.ts`); in the web version `#/owner-settings`. Not
  `/settings/owner`: everything under `/settings/` belongs to Settings in both menus, which would mark Settings as
  the current page.
* The route entry is `route('/owner-settings', 'shell.route.ownerSettings', true, true)`: it needs a session, and it
  is `ownerOnly`. `visibleRoute(pathname, owner)` is `findRoute`, except that an owner-only route counts as unknown
  for anyone but the owner.
* Names: `shell.nav.ownerSettings` (the menu item) and `shell.route.ownerSettings` (the h1, the window title, the
  phone's app bar, the announcement) - both "Owner settings" / "הגדרות בעלים", the owner's own words.
* `OWNER_NAV_ITEM` is deliberately not a `NavItem`: it is not in `NAV_ITEMS` or in the phone's `MENU_PATHS`, which
  also feed the Alt+digit shortcuts (every digit is taken), the shortcuts dialog and the tests that pin those lists.

### A.2 Who is the owner: the server tells the client

`UserProfile.owner?: boolean` (`shared/types.ts`). On a hosted server the answers of register, login,
`GET /api/auth/me` and `PUT /api/auth/profile` carry `owner: true` in the profile of the configured owner
(`DIARY_OWNER_ID`, while it names an existing account), and only there (`withOwner` in `server/src/routes/auth.ts`,
with `hostedOwnerGate` of `server/src/hosted/owner.ts`, asked on every answer and never cached). Every other account,
a guest of the tour, and every account of a local server or of the phone's core get NO `owner` field. The flag is
added to the answer only: it never goes into `ctx.user`, the account record, a file, a log line or an export. It tells
an account something about itself only; `GET /api/server/info` still never names the owner.

### A.3 The client: one helper, no request

`isOwnerUser(user)` (`src/context/AuthContext.tsx`): `user.owner === true` and not a guest. The menus, the route
guard, the route title and the Settings page decide by it alone. The flag comes with the profile - sign-in,
registration, `/me`, and the encrypted session snapshot of an offline start - so nothing waits for a request of its
own and nothing flashes.

| Situation | What happens |
| --- | --- |
| A server older than the app (no flag) | No item and no page; the owner cards stay in Settings as before |
| An app older than the server | It ignores the field and shows the owner cards in Settings, as before |
| `DIARY_OWNER_ID` changes | The flag is stale until the next `/me`. Meanwhile every owner route answers 403, the former owner's page says "not the owner now" (A.6), and the new owner still finds the cards in Settings (A.7) |
| The local developer modes | No flag, so nothing changes |

### A.4 The menus

* **Computer** (`src/components/layout/NavBar.tsx`: Windows, Mac and the web version): one more item after the
  `NAV_ITEMS` links, in the same list, only for a signed-in owner - a list of 11 items for him, 10 for everyone else.
* **Phones** (`MainMenu.tsx`: Android and iPhone): one more row right after Settings, in the same list and before
  "Keyboard shortcuts" and "Log out" - 10 rows instead of 9. A guest never gets it.
* `mobile-nav.tsx`: the icon `owner` (a key, decorative); `isTopLevelPath(pathname, authenticated, owner)` is true
  for the page when `owner` is true, so the owner gets no back arrow there (`TopAppBar.tsx`); `navSectionOf` maps the
  page to itself.
* No keyboard shortcut.

### A.5 The route, and what a non-owner sees

`src/router.tsx`: the route is guarded like every signed-in page, and inside the guard `OwnerOnly` shows the page for
`isOwnerUser(user)` and `NotFoundPage` otherwise. `RouteAnnouncer.tsx` and `TopAppBar.tsx` use `visibleRoute`, so a
non-owner hears and sees only "Page not found" - in the window title, the announcement and the app bar. When the flag
changes while the address stays, the title follows it and is said again.

| Who opens `/owner-settings` | Result |
| --- | --- |
| Nobody signed in | The login page, as for every guarded page |
| A signed-in account that is not the owner, or a guest | "Page not found" |
| The owner | The page |

The page's existence is no secret - the route ships in the public web version and in the installers. The server's
owner routes are the real gate.

### A.6 The page

`src/pages/OwnerSettingsPage.tsx`. The frame - the h1, which gets the focus after a navigation, and one paragraph
(`settings.owner.intro`) - is rendered in every state. Under it:

* offline before the cards were shown once: the inline "This needs a connection" notice with its "Try again", and no
  card (so no read fails);
* otherwise the cards, and while offline the notice above them. Once shown, the cards stay mounted through a lost
  connection: the owner himself makes the server restart for about a minute ("Restart the server now" in the disk
  part, the domain key's script), and a card that was remounted would have forgotten what it has to announce.

`OwnerCards` holds every user of the shared owner read (`useOwnerAccessState('isMailOwner')` in
`src/pages/settings/useOwnerCard.ts`): one `GET /api/server/info` and one `GET /api/server/settings` per visit, for
the page and its four cards; each card then reads its own state. Its states: loading (the spinner); failed (an alert,
`settings.owner.loadFailed`, and "Try again", which moves the focus to the h1 and remounts `OwnerCards`, so that the
read is asked again); not the owner now (`settings.owner.notOwnerNow`, no card - the server's own answer says no);
otherwise the cards, in this order: "E-mail for password reset" (`MailSection`), "Website" (`SiteSection`), "Domain"
(`DomainSection`), "Server" (`ServerSection`). Each card keeps its own gate as a second safeguard: the Mail card
`isMailOwner`; the Website, Domain and Server cards `ServerInfo.mode === 'hosted'` and
`ServerSettings.isServerOwner === true` - one flag for the three, the Website and Domain cards have none of their
own.

On the phones it is the same page and the same cards.

### A.7 Settings after the move

`src/pages/SettingsPage.tsx`: `const ownerPage = isOwnerUser(user)`. The Mail, Website and Server cards leave
Settings ONLY while the profile says that the page exists; a pointer card (`OwnerPointerCard.tsx`: the h2 "Owner
settings", one sentence, "Open Owner settings") then stands where the Mail card stood, after Remote access and
before Security. It is a signpost: it reads nothing from the server. Without the flag - an older server, a stale
profile, the local modes - Settings keeps the cards with their gates of before, so the app never hides a card that
its server cannot show elsewhere. The Domain card is on the Owner settings page only.

What every account has stays in Settings, among it Account (with the owner's Account ID row, which a would-be owner
reads before `DIARY_OWNER_ID` is set) and Delete account (with its owner note).

### A.8 Where texts send the owner

* Server answers and e-mails about the Mail card, the Server card or the Downloads part name only the card or the
  part: apps of 1.2.x show those in Settings, apps of 1.3.0 on the owner page, and "the "Server" card" is right in
  both.
* Texts about the Website and Domain cards may name "Owner settings": those cards exist only in apps of 1.3.0.
* Texts inside an owner card that mean the Account card say "Settings > Account".

### A.9 Documents

The lines of the documents that placed an owner card in Settings now say "Owner settings", and "Settings" for apps
of 1.2.x: `ARCHITECTURE.md`, `docs/API.md`, and the Hebrew documents of the owner and the operator
(`docs/HANDOVER.he.md`, `docs/HOSTED-DEPLOY.he.md`, `docs/HOSTED-RUNBOOK.he.md`, `docs/MAC-RELEASE.he.md`,
`docs/PLAY-RELEASE.he.md`, `docs/STORE-RELEASE.he.md`, `appstore/CHECKLIST.he.md`).

### A.10 Order

The server is deployed before the apps. An app of 1.3.0 with an older server simply shows no owner page.

---

## Part B - the address written on the website

### B.1 What the owner gets

The Website card's first part, "The address written on the website", shows the address the website shows now and
where it comes from. "Change the address written on the website" asks for a Gmail address twice and for the account
password, and sends a code to the new address. Once the code is typed, the pages of the website, the privacy policy,
the terms of use, the support page and the account-deletion page show the new address from the next page load, in
all 20 languages - with no deploy and no new app version. "Back to the original address" returns to the release's
address at once, with the password, without a code and without e-mail sending. Every change is e-mailed to his
account address and to the original address.

### B.2 The address rule

`checkShownAddress` (`shared/contact-address.ts`): `checkContactAddress` first - Gmail only, decision D4 of the
Website card - and then the part before the "@" must keep Gmail's own username rule: letters, digits and periods, no
two periods in a row, none at the start or the end (else the reason `gmailName`). An address that passes is safe as
it is in HTML text, in a quoted attribute and in a `mailto:` link, where RFC 6068 would otherwise ask for
percent-encoding; `checkContactAddress` alone lets through an address that a `mailto:` link would read as two
recipients. Nothing real is lost: no gmail.com mailbox has other characters. (A "+tag" address is refused too.) The
form's address keeps `checkContactAddress` alone.

### B.3 The page filter

`server/src/hosted/site-pages.ts` (`createShownPages`, `releaseInPages`), hosted only; `app.ts` mounts its handler
after the Downloads site and before the static files.

* While the owner shows no address of his own, the handler passes every request on: every page is byte for byte the
  image's.
* While he shows one, GET and HEAD of an HTML page under `/about/` and the four legal folders (`/privacy/`,
  `/terms/`, `/support/`, `/delete-account/`) are answered with the built page in which every occurrence of the
  release literal - the original address - is replaced by the shown address: one split and join, an exact literal,
  no recursion. In the built pages that literal stands only as the contact address (the `mailto:` link, its text, two
  meta tags of the "not sent" page). The shown address needs no escaping (B.2); it is escaped anyway.
* The 20 Downloads pages are served by `hosted/downloads.ts`; they get the same `rewrite` at send time
  (`DownloadsOptions.rewritePage`).
* The decision is made on the path as the static files would read it (`resolvedSitePath`), never on its spelling.
  Under the five folders a Windows spelling of a name (an NTFS stream, a trailing dot or space, an 8.3 short name)
  and a path that is not all lower-case answer 404: on a file system that ignores them the static files would hand
  out the page with the original address. A path with a backslash, as it is or as `%5C`, answers 404 while an
  address is shown (`holdsBackslash`): the static files read it as a `/` on Windows and as a character of a name on
  Linux. A folder without its slash, a missing page and every other file (the style sheet, the script, the images,
  the installers) go on to the static files.
* Each page is read once and kept in memory. The answer is 200 with `Cache-Control: no-cache`; Express adds its ETag
  and answers HEAD and 304 itself.
* At start, `releaseInPages` checks that the original address is in the English privacy page and in the English home
  page of the site. When it is not (pages built with another address, a server without pages, a release without an
  address), the address written on the website cannot be changed: one log line, the store refuses a change, the view
  says `shownAvailable: false`, and nothing is rewritten.

### B.4 Storage

The Website card's store (`server/src/hosted/site-contact.ts`) holds a second file of the same shape and rules as
`contact.json` (SITE-CARD.md D7): `<dataDir>/site/shown-contact.json` = `{ "address", "ownerUserId", "changedAt" }`.
One store for both kinds gives one waiting change, one code, one `busy` flag and one count of code e-mails. On a
server whose pages cannot show another address, a saved shown address is kept and not used, and "Back to the original
address" still removes it. Both files go into the server archive.

### B.5 Routes

`server/src/routes/server-site.ts`: two more routes, in the order of the form's own.

```
POST /api/server/site/shown/change   { address, password } -> ServerSiteContactResult
POST /api/server/site/shown/reset    { password }          -> ServerSiteContactResult
```

`shown/change`, after the rate limit, the session, HTTPS / not a guest / the owner, the controller and the body:

1. the address (`checkShownAddress`): 400 VALIDATION on `address` - `server.site.addressInvalid`,
   `.addressLatinOnly`, `.notGmail` or `.shownName`;
2. the pages cannot take another address: 409 `server.site.shownUnavailable`;
3. the original address was typed: the change acts as `shown/reset`, with the password and no code (409
   `server.site.shownSameAsNow` when there is nothing to undo);
4. the address the website shows now: 409 VALIDATION on `address`, `server.site.shownSameAsNow`;
5. sending e-mail is not set up: 409 `server.site.sendingOff`;
6. a code e-mail is on its way: 429 `server.site.busy`; then the limits: 429 `server.site.tooManyCodes` /
   `.tooManyCodesDay`;
7. the account password (400 `server.site.passwordRequired`, 400 WRONG_PASSWORD `server.site.wrongPassword`), then
   the checks again, then the code e-mail.

`shown/reset`: nothing to undo - 409 `server.site.alreadyOriginal` (409 `server.site.shownUnavailable` on a server
whose pages cannot take another address) - else the password, the file is removed, a waiting change of either kind
ends, and the notice goes out. "Confirm", "Send the code again" and "Cancel" are the form's routes: they act on the
one waiting change of either kind (`pending.kind`). The client: `server.site.shownChange` / `shownReset`
(`src/api/index.ts`).

### B.6 How the two addresses work together

| Name | What it is | What changes it |
| --- | --- | --- |
| `original` | The address the release wrote into the pages (`contactEmail` of `legal/settings.json`) | A release only |
| `published` | The address written on the website NOW: the owner's shown address while in force, else the original | The new part, with a code |
| `inUse` | Where the form's messages arrive: the owner's arrival address while in force, else `published` | The "Contact us" part, with a code |

1. The form's recipient is `own arrival ?? shown ?? original`, one function call per message, memory only. A visitor
   sees the written address next to the form, so a message lands where he thinks he is writing.
2. The copy of every notice goes to the ORIGINAL address: the one mailbox nobody can change at run time. One message
   when the account address is the same.
3. An arrival address of his own stays when the shown address changes - no setting silently changes another one.
   The change form names it BEFORE the code is sent, and the result names it again. If it equals the new shown
   address it has become the default and is dropped in the same step (the shown file is written first, then
   `contact.json` removed).
4. With no arrival address of his own, the form's messages move with the shown address.
5. While a change of one kind waits for its code, the other part offers neither "Change" nor "Back", and says why.
   The card also opens one change form at a time.
6. Deleting the owner account releases both files; the site shows the original address again.

### B.7 The view

`ServerSiteContact` (`shared/types.ts`) gained `original`, `shownSource` ('owner' | 'original' | 'none'),
`shownChangedAt`, `shownUnreadable` and `shownAvailable`; `published` changed its meaning (B.6); `pending` gained
`kind` ('arrival' | 'shown'). `ServerSiteShownChange` is the body of `shown/change`. No released app knows the
earlier view.

### B.8 The card

The Website card's order: the title, the intro and Refresh; "The address written on the website" (`SiteShown.tsx`);
"The "Contact us" form" (`SiteContact.tsx`); "Files on the Downloads page". One `GET /api/server/site/contact` feeds
both address parts, and every answer of an action is that view for both. The code step is shared (`siteStep.tsx`).

The new part says, in this order: the address the website shows; where it comes from; where it is written; while an
address of his own is shown, what stays on the original address (B.11); that a saved address could not be read; that
this server cannot change the address; that sending e-mail is not set up; that a change of the form's address waits;
then "Change the address written on the website" and "Back to the original address". The change form says what
happens to the form's messages before the code is sent, and every sentence above the field is linked to it, because
in forms mode JAWS reads only the focused field's label and description. After every step the focus moves and the
result is announced, as in the "Contact us" part.

The form's two buttons got names that cannot be mistaken for the new part's: "Change the address of the form" and
"Set the form back to the website's address".

### B.9 The e-mails

`server/src/mail/templates.ts`, keys `server.email.siteContact.*`: the code e-mail to the NEW address
(`code.shownSubject`, `code.shownIntro`, `code.shownIgnore`), and after a change the e-mail to the account address
with a copy to the original address (`changed.shownSubject`, `changed.shownBody` or `changed.shownBackBody`, the
address on a line of its own).

### B.10 Log lines

The store's fixed lines, with `website address:` in place of `contact address:` - "code sent", "code sent again",
"code not sent (<tag>)", "code refused", "change ended (too many wrong codes)", "change ended (expired)", "changed",
"change cancelled", "file ignored (damaged)", "file kept (no owner configured)", "file removed (other owner)", "file
removed (the owner account no longer exists)", "released (the owner account was deleted)", "an address chosen by the
owner is in use", "could not be saved (<error code>)", "the e-mail about it was not sent (<tag>)", "the copy of the
e-mail about it was not sent (<tag>)" - and three of its own:

* `website address: back to the original address`;
* `website address: an address chosen by the owner is kept, not used (the pages cannot show it)` (at start, decision
  21);
* `website address: the pages do not hold the release address; changing it is off` (at start, written by the
  composition).

No line ever holds an address, a code or an account id.

### B.11 What stays old

| What | Stays on | Said where |
| --- | --- | --- |
| The app pages in Google Play and the Microsoft Store | The original address, until he types the new one there himself | The card; the guide |
| The copies of the legal pages inside the apps | The original address; they are never shown (the apps open the server's pages) | - |
| `legal/settings.json`, the built pages, the repository documents | The original address, which stays true as "the original" | `legal/README.md` |
| People who wrote to the original address before | They may write to it again: he keeps reading that mailbox | The card |
| The effective dates of the policy and the terms | Unchanged (decision 6) | - |

### B.12 Changes to the Website card's decisions

| Decision | Before | Now |
| --- | --- | --- |
| D3 | The card changes only where the form's messages ARRIVE | A second part changes the address WRITTEN on the pages at run time. `published` means "written now"; the release's address is `original` |
| D4 | Gmail only (`checkContactAddress`) | The same for the form; the shown address must also keep Gmail's username rule |
| D5 | The rules of the code | The same for both kinds: one count of code e-mails, one waiting change, and a new change of either kind ends a waiting one |
| D6 | "Back to the website's address" | Renamed "Set the form back to the website's address"; it goes back to the address written NOW. "Back to the original address" is the new part's own button. Either one ends a waiting change of either kind |
| D7 | One file, `contact.json` | Also `shown-contact.json`, same shape, same rules, same store |
| D8 | The owner's address, else the published one | `own arrival ?? shown ?? original` |
| D9 | In Settings, between Mail and Server | On the Owner settings page: Mail, Website, Domain, Server. In Settings only without the owner flag |
| D12 | The copy to the published address | The copy to the ORIGINAL address, for both kinds |
| D13 | `sendingOff`, `formOff` | `sendingOff` also blocks a shown change, not its "Back"; `formOff` does not touch the shown part |
| D16 | `busy` | One flag for both kinds |

### B.13 The Mail card on a hosted server

**The gap that existed until 1.3.0.** `PUT /api/server/mail` needed only the owner's password, accepted any mail
server, wrote no log line and sent no notice. Every e-mail of the server goes through those settings - every
account's reset code, the "password changed" notice, the contact form, the notices of the owner cards. So someone
who had only the owner's password could have pointed the card at a mail server of his own. No notice would have
reached the owner any more, and that person could have asked for a password reset of any account whose e-mail
address he knew, read the code on his own mail server and set a new password.

**The rule**, on a hosted server only (`MailService.useHostedRule`, called by `hosted.ts` next to `checkOwner` with
the original address; `hostedRuleError` and `applyMailUpdate` in `server/src/mail/settings.ts`). A local server, the
desktop's own server and the phone's core accept any host, as before.

1. A change must leave a host that is Gmail's SMTP server (`isGmailHost`: `smtp.gmail.com`, `smtp.googlemail.com`, or
   a name ending in `.gmail.com` or `.google.com`): else 400 VALIDATION on `host`, `server.mail.gmailOnly`.
2. When the release has an original address, a user name that is not empty, and a sender address that is not
   empty, must be that address (compared as `sameContactAddress` does): else 400 VALIDATION on `username` or
   `fromAddress`, `server.mail.accountFixed` with `{address}`. Gmail keeps every message sent through its server in
   the sending account's Sent folder, so the owner's own account always leaves a trace he can read. The price:
   sending from another account needs a release that changes the original address.
3. A new App Password for the same host and account, the port, the security and the switch stay allowed.
4. Every accepted change writes one fixed log line, with no host, account or address (the first line below).
5. Every accepted change sends one notice (`server.email.mailChanged.*`) to the account address of the owner who
   made it and a copy to the original address (one message when they are the same), after the answer, through the
   settings in force BEFORE the change when those were ready - so a change cannot silence its own notice - and
   otherwise through the new ones. A notice that fails writes the second line below, and the change stands.
6. At start, stored settings that break rule 1 or 2 are kept and used, with the third line below; the next change
   must put them right.

The three log lines, exactly (`<tag>` is the catalogue key and the SMTP code of the failure, or `unexpected error`):

```
E-mail sending: the settings were changed.
E-mail sending: the notice about the change was not sent (<tag>).
E-mail sending: the stored settings do not send through the operator's own Gmail account; the next change must.
```

The view carries `hostedRule: { gmailOnly: true, account }` on a hosted server only, and the card says the rule right
after its owner note (`settings.mail.hostedRule`, or `settings.mail.hostedRuleGmail` when the release has no original
address).

---

## Part C - the Domain card

### C.1 The owner's path

0. Once: in the Windows app, Owner settings > Domain says that the server has no domain key yet and shows one
   PowerShell line with "Copy the domain key line". He pastes it into his own PowerShell window. The script makes the
   key, limits it, tests it and stores it at once; the server restarts for about a minute. The card stays on the
   page, notices the key by itself, moves the focus and says "The domain key is ready."
1. He buys the domain at Cloudflare. Claude never buys anything.
2. In the card he types the name, keeps "Also with www in front", types his account password and selects "Connect
   the domain". The server adds the certificates at Fly.io, saves the domain and starts answering at both names.
3. At Cloudflare he adds the three records the card shows - each record a group with every field of Cloudflare's
   form, each value with its own Copy button, Proxy status "DNS only" - or uploads them as one zone file.
4. He selects "Check now". The card lists each name with its state in words and follows the certificates by itself.
5. When both names are ready the card says "Your domain works: https://<domain>". Opening it shows the website.

Nothing repeats after that: Fly.io renews the certificates itself.

### C.2 The key

The secret `DIARY_FLY_DOMAIN_TOKEN`: a Fly.io deploy token of the one app, valid 5 years, named "Website domain card"
with the time it was made, limited with one caveat:

```json
[{"type":"IfPresent","body":{"ifs":[{"type":"Mutations","body":{"mutations":["addCertificate","checkCertificate","deleteCertificate"]}},{"type":"Commands","body":[]}],"else":"r"}}]
```

A change through Fly.io's GraphQL API is allowed only if it is one of the three certificate mutations; no command
may run in the machine; everything else may only be read. There is no Apps caveat in front (not probed); the deploy
token itself is limited to the one app. `server/src/config.ts` parses the secret like the disk key
(`parseFlyApiToken`): a value that cannot be a key does not stop the start, the card then says that the key is
invalid. Only the owner creates and stores the key; the main session never sees it.

Rejected: the Machines API for the changes (its create and delete rights cover more than certificates), widening
the disk key, a Cloudflare token (it could redirect the domain and its mail), and flyctl run by Claude (the owner
would not connect the domain alone).

### C.3 The one-time script

`scripts/hosted/set-domain-key.ps1`, run by the owner in his own PowerShell window. The card shows the line; the app
builds it from constants (`domainSetupCommand` in `src/pages/settings/domainCommands.ts`) and never takes it from the
server's answer, because he runs it where flyctl is signed in to his whole Fly.io account:

```
powershell -NoProfile -ExecutionPolicy Bypass -File "C:\Users\AVI\Projects\my-personal-diary\scripts\hosted\set-domain-key.ps1" -Now
```

` -App <app>` is added only for another app than `yourpersonaldiary` (the staging server), and only when the name
taken from the server's public address is a plain app name. The line is trustworthy in the Windows and Mac apps,
whose code is in the installer; the web version takes its code from the server, so he copies the line from the
Windows app.

Parameters: `-Now` (store the key and apply it at once: the server restarts, about a minute; the card's line always
carries it), `-Stage` (store it for the next update of the server), `-DryRun` (print what would run; call nothing,
create nothing, store nothing), `-App` (default `yourpersonaldiary`; the staging server is
`yourpersonaldiary-staging`), `-FlyctlPath` (default `%USERPROFILE%\.fly\bin\flyctl.exe`) and `-FunctionsOnly` (for
the tests: dot-sourced, the script defines its functions and stops). `-Now` and `-Stage` together are refused.
Without either the script asks, and only the answer `NOW` applies the key at once.

What it does:

1. `flyctl auth whoami`: flyctl must be signed in with his own account.
2. `flyctl tokens create deploy --app <app> --name "Website domain card <UTC time>" --expiry 43800h`.
3. `flyctl tokens attenuate` with the caveat of C.2; the token reaches flyctl only in that program's own
   environment.
4. The self-test with the limited key, a round trip that leaves nothing behind: `GET` of the app's list of
   certificates (Machines API); then `addCertificate`, `checkCertificate` and `deleteCertificate` of a test name,
   `diary-key-check-<8 random hex>.example.com` - each must answer with that name and no error; then one change the
   key must NOT make, removing the secret `DIARY_DOMAIN_KEY_CHECK_NEVER_SET`, which was never set - Fly.io must
   refuse it. The script sends only GET and POST, never an HTTP DELETE, follows no redirect and reads at most 1 MiB
   of an answer. If any step fails, nothing is stored; if the test name may still be at Fly.io, the script removes
   it with his own sign-in (`flyctl certs remove <test name> --app <app> --yes`) and says so.
5. `flyctl secrets import --app <app>` (with `--stage` unless the key is applied at once), the line
   `DIARY_FLY_DOMAIN_TOKEN=<key>` on standard input.
6. After a store that applies the key at once: `flyctl tokens list --app <app>` - a table, read as UTF-8; revoked
   rows are skipped and the column with his e-mail address is never shown - then the earlier keys of the Domain card
   by name and expiry date, and the question. Only `YES` revokes them (`flyctl tokens revoke <ID>`), and only those.
   When the list does not hold the new key by its exact name it could not be read: nothing is offered.

The key is never shown, never written to a file, never put on a command line and never logged; flyctl's messages
are shown with every token and every e-mail address hidden. Every line starts with `[domain-key] `, and the fixed
lines of a run fit a window of 120 columns (for the app `yourpersonaldiary`).

A stop of steps 1 to 4 prints the reason, then what became of the key and - once a deploy token may exist - of that
token, and what to do now as its LAST line (JAWS reads the last line first when he goes back up from the prompt).
The stop of step 1, for example:

```
[domain-key] STOPPED: flyctl could not confirm your sign-in to Fly.io.
[domain-key] Nothing was stored on the server: the Domain card stays as it was.
[domain-key] Run flyctl auth login, then this script again.
```

The other last lines of a stop:

```
[domain-key] Tell Claude before you run this script again.
[domain-key] Check the internet connection, then run this script again.
[domain-key] Run this script again in a few minutes.
[domain-key] Check that the app '<app>' exists, then run this script again.
```

"Tell Claude" ends every stop whose cause he cannot fix himself: the token could not be made or limited, Fly.io
refused the limited key or answered unexpectedly in the self-test, the change that must be refused was allowed, or
an unexpected error. When `flyctl secrets import` itself fails (step 5) it is not certain whether the key was
stored: the script says so and tells him to run it again to the end, where it offers to revoke the earlier keys,
this run's key included. A run that ends some other way (Ctrl+C, for example) while a test name or a deploy token
may be left at Fly.io says the first line below and then names what is left and how to remove or revoke it. While
flyctl was storing the key it says the second line instead, and tells him to run the script again to the end:

```
[domain-key] STOPPED before the end.
[domain-key] STOPPED while the key was being stored: it may or may not be stored now.
```

After a store that applies the key at once, the first line below comes before the question about the earlier keys.
The second starts the final lines, which say what the key can do, how to revoke it and how to turn it off:

```
[domain-key] Stored. The server restarted with the new key.
[domain-key] Done. The domain key is stored on the server as the secret DIARY_FLY_DOMAIN_TOKEN.
```

The commands those final lines name, for the production app:

```
flyctl secrets unset DIARY_FLY_DOMAIN_TOKEN --app yourpersonaldiary
flyctl tokens list -a yourpersonaldiary
flyctl tokens revoke <ID>
```

(the first turns the card's key off - the server restarts, about a minute; the other two revoke the key named
"Website domain card ..." by hand). The operator's chapter is in `docs/HOSTED-RUNBOOK.he.md`.

### C.4 The network permission and its audit

The Domain card adds one outside host to the hosted server: `api.fly.io`, and there only `POST /graphql`, for the
three certificate mutations. Reads go through the Machines API, the host the disk button already uses.

`scripts/check-no-network.mjs` allows it for exactly one file, `server/src/hosted/fly-certs.ts`, and is strict about
every part of it:

* `node:https` may be imported only as `import https from 'node:https'`, no other network module, and the binding
  may appear only as `https.request(` - never under another name, handed on, or reached past the count;
* one `https.request` in the whole file, on one line, exactly
  `https.request(new URL(FLY_GRAPHQL_URL), { method: 'POST', headers, agent: false }` - no other option, and no host,
  hostname, port or path of its own, not with a quoted or computed key either;
* the constant is defined once, exactly as `export const FLY_GRAPHQL_URL = 'https://api.fly.io/graphql';`, and named
  nowhere else but in that request; no other URL in any case or with escaped slashes, none built from pieces, and
  never the Machines API host;
* the file holds only its three constant documents, each on one line and word for word the text the audit itself
  holds (`FLY_CERTS_DOCUMENTS`) - a document that changes in `fly-certs.ts` changes in the audit too - and no other
  GraphQL text, not even a shorthand query; `hostname:` may stand only inside them, as a GraphQL variable;
* no other scanned file may name `api.fly.io` in code, not even on a line that the audit's allow-list skips; in the
  two Fly.io files only a comment line is skipped.

The audit is a scan of the source text, a tripwire for later edits. What confines the code at run time is the one
constant URL and method of `nodeFlyGraphql`, and the key itself.

### C.5 Server files and wiring

* `server/src/hosted/fly-certs.ts` (`createFlyCertsClient`): `read` (GET
  `/apps/{app}/certificates/{name}` through fly-volume's own transport, which refuses everything but GET, POST and
  PUT under its `/v1/apps/`), `add`, `check`, `remove` (the three documents, POST). A read may take 15 seconds and a
  change 30; at most 1 MiB of an answer is read; a change is never sent twice. Errors carry the call's name, a kind
  (`FlyErrorKind` of `fly-volume.ts`) and the HTTP status only - never the key or Fly.io's text. HTTP 401 or 403
  and the GraphQL code `UNAUTHORIZED` are 'unauthorized'; a 404 of a read and the code `NOT_FOUND` are 'not found';
  5xx is 'unavailable'; an unknown field, type or argument, or an answer of another shape, is 'bad-answer'. An add
  that failed in any other way than "refused the key" or "no answer" reads the name: when Fly.io has its
  certificate, the add counts as done.
* `server/src/hosted/site-domain.ts` (`createDomainController`): the store, the states, the throttles, the notices.
  It reaches Fly.io only through the injected `FlyCertsClient` (`hosted/types.ts`); without a client no Fly.io call
  is made at all.
* `server/src/hosted.ts` builds the client only with a usable `DIARY_FLY_DOMAIN_TOKEN` on Fly.io (`FLY_APP_NAME`),
  and the controller before the contact form and the Host check, which read its live names.
* Fly.io is asked as little as possible: a read of a name that is not ready is reused for 30 seconds; checks come at
  least 60 seconds apart and at most 4 per name and hour, the automatic ones of GET included (below Let's Encrypt's
  five authorization failures per name, account and hour); GET checks a name by itself only 15 minutes after its
  last check; one Fly.io call is in flight per name; after a 401 or 403 no Fly.io call is made until the server
  starts again with a new key.
* `server/src/hosted/domain-errors.ts` (pure keys), `server/src/routes/server-domain.ts`, `shared/domain-name.ts`.
* `mobile/core/alias-plugin.ts` lists `hosted/fly-certs` as Node-only: the Android core never carries it.

### C.6 Routes

`server/src/routes/server-domain.ts`, hosted only, the owner over HTTPS only, every success 200:

```
GET  /api/server/domain                                    -> ServerDomain
POST /api/server/domain/connect  { domain, www, password } -> ServerDomainResult (email set)
POST /api/server/domain/check    {}                        -> ServerDomainResult (email null)
POST /api/server/domain/remove   { password }              -> ServerDomainResult (email set)
```

"Connect", before the password: the body (400 `server.domain.badBody`), the name (`checkDomainName`: 400 VALIDATION
on `domain`, `server.domain.name.*`), the key (409 `server.domain.noKey` / `.keyRefused`), on Fly.io (409
`.notOnFly`), no domain connected yet (409 `.already`), not busy (429 `.busy`). After the password
(`server.site.passwordRequired` / `.wrongPassword`, the shared lockout): the certificate of the domain at Fly.io -
refused: nothing is saved (409 `.keyRefused`, 503 `.flyUnavailable`, 502 `.flyChanged`, 409 `.flyRefused`); then
`domain.json` - a write that fails takes the certificate back (500 `.failed`); then the www certificate - a failure
there keeps the domain, with www "not at Fly.io"; the live names; one read per name; the notice e-mail.

"Check" needs no password: each name that is not ready is added again when Fly.io does not know it, or checked while
its budget allows it, then read. It never refuses because of a spent budget: the view says when Fly.io can be asked
again (`nextCheckAt`).

"Remove": the certificates are deleted at Fly.io ("not found" counts as deleted), then `domain.json` and the live
names go - that local part always happens, also when Fly.io failed; the card then tells him that the certificates
may still be at Fly.io.

### C.7 Storage, the live names, and what the domain serves

`<dataDir>/site/domain.json` = `{ "version": 1, "domain", "www", "addedAt" }`, written atomically with mode 0600,
read once at start and kept in memory; it goes into the server archive. A damaged file is ignored with one log line,
and so is a file whose domain or www name is one of the server's own names. It is NOT bound to the owner account:
deleting the owner account leaves the domain, and the next owner sees it in the card.

**The live names** (`liveNames()`): the domain, and `www.` + domain when www is on. The Host check
(`hostedHostCheck` in `server/src/middleware/hosted-host.ts`) reads them on every request and the contact form on
every post, so a connect or a remove takes effect at once, without a restart. `DIARY_EXTRA_HOSTS` stays the manual
way and is merged with them.

**The website only** (`domainSiteOnly`, mounted by `app.ts` right after the security headers, before CORS and every
router). It acts only when the request's host is a live name:

| Request | Answer |
| --- | --- |
| GET or HEAD of exactly `/` | 302 to `/about/`, `Cache-Control: no-cache` |
| GET or HEAD under `/about`, `/privacy`, `/terms`, `/support`, `/delete-account` | Passed on, unchanged - decided on the RESOLVED path, so `/about/../index.html` and any path with a backslash are refused |
| `POST /api/contact` | Passed on (the form of the site; it accepts the live names' origins) |
| Everything else | 404, a short plain-text body: the web version, its files, `/index.html` and every other `/api` route, the sign-in among them |

A page under those folders that does not exist gets the same 404 (`siteOnlyMiss`), never the web client's empty
shell. So no sign-in token is ever kept for the domain's origin: a domain that lapses and is registered by a
stranger, or a domain that a password holder connects and later points elsewhere, finds nothing to read. The public
host and the `DIARY_EXTRA_HOSTS` names keep the web version and the API - so the owner's domain goes through the
card whenever the card works.

**"Reached"**: the time a request with a live name last passed the Host check (memory only, at most once a minute).
A hint for the owner, never a state or a decision: anyone can send such a Host header.

### C.8 States

Each name's state comes from Fly.io's fields, never from its English status text; the first rule that matches wins:

1. a certificate is active - `ready`;
2. Let's Encrypt asked to wait - `rateLimited`, with the time;
3. Fly.io does not know the name - `notAtFly` ("Check now" adds it again);
4. the bare name is part of a larger domain - `notApex`;
5. Fly.io reports a validation error - `flyProblem`, with Fly.io's own sentence (shown, never logged). Its "no AAAA
   record" error is left out: rules 6 to 8 say that in the card's own words. No code for a CAA failure is known
   (`DOMAIN_CAA_ERROR_CODE` is null), so every such error is 'other';
6. no check yet, or no record found - `waitingDns`;
7. a record points elsewhere - `proxied` when the zone's provider is Cloudflare, else `wrongAddress`;
8. the bare name has its A record and no AAAA record - `missingAaaa` (Fly.io needs the AAAA record to see that the
   domain is the owner's; no TXT record is used);
9. otherwise `issuing`, or `stalled` 24 hours after the domain was added.

The records the card shows come from Fly.io's `dns_requirements`, never from code.

### C.9 The card

`src/pages/settings/DomainSection.tsx`, on the Owner settings page only, between the Website and Server cards; the
Website card's rule decides who sees it. Its own read is `GET /api/server/domain`: a 403 hides the card, a 404 (a
server from before the card) shows one muted line. Made for JAWS first: every state is said in words, never by
colour. The states, the first that holds:

1. the server does not run on Fly.io: one sentence;
2. the key is missing, invalid or refused: the sentence, the PowerShell line with its Copy button, and what the key
   can do;
3. no domain: "Connect a domain" - the name (checked as the server checks it), "Also with www in front", the
   account password, "Connect the domain";
4. connected, not every name ready: "Step 1: add these records at Cloudflare" (one named group per record, each
   value with its own Copy button, and "Copy the records as a zone file"), "Step 2: wait for the security
   certificate" (each name's state in words, "Last checked at", "Check now"), "Remove the domain";
5. every name ready: "Your domain works: https://<domain>", Copy, when a visit last came through the domain,
   "Remove the domain".

The address is text with Copy, not a link: the desktop shell opens only pages of the server's own address.

### C.10 Checking, polling and announcing

The card reads again 30 seconds after the previous ANSWER, so two reads never overlap, while the key or a name is
not ready; it pauses while the document is hidden. A name's new state is announced once, politely; a new problem
that needs the owner (a proxied or wrong record, the missing AAAA record, the key refused) assertively; when the
last name becomes ready, the "works" line instead. When a view replaces the steps by itself (the key ready, the
last name ready, the domain connected or removed on another device), the focus moves to the start of the new state,
and what is said follows the move. The last key state and each name's last state are remembered per user, so a
card that mounts again - also during the restart that the key's script causes - still says what it did not see,
once.

### C.11 The notice e-mails

Connect and remove each send one e-mail to the owner's account address, with no copy (a domain has no "original
address"): `domainChangedEmail`, keys `server.email.domain.*`. The outcome is in the answer (`email`); a failure is
logged and never undoes the step.

### C.12 What stays on the server's own address

All the apps (their one built-in address is `src/config/server-default.json`), `DIARY_PUBLIC_URL`, the reset links in
e-mails, `ServerInfo.publicUrl`, the "update needed" link to the Downloads page, the absolute links of the legal
pages, and the web version, the sign-in and every API route but the contact form. The site's canonical addresses
follow `siteBaseUrl`, which stays `null` (decision 15).

### C.13 Failure cases

| Case | What happens |
| --- | --- |
| A typo that is still a valid name | The state stays "waiting for the records". Remove it and connect again |
| A Hebrew keyboard; a scheme, a path or `www.` typed | Refused with a reason, or cleaned, and the card says which name it uses |
| The server's own names, a reserved name, an IP address, one word, `*` | Refused, with a reason |
| A record whose Proxy status is Proxied | `proxied`, said at once. It matters for privacy too: a proxied record would put Cloudflare between the visitor and the site, and the privacy policy names Fly.io and Google as the companies that handle the service's data, not Cloudflare |
| A subdomain typed | `notApex`: the card connects whole domains only |
| The key missing, revoked or expired | The set-up line again |
| Fly.io ends the GraphQL changes | `fly: 'changed'`. Reads still work and the domain keeps working. The domain stays in `domain.json`, so it stays a live name; only the certificates are then added or deleted by hand with flyctl (the runbook) |
| Fly.io is down | `fly: 'unavailable'`; Connect answers 503, and the card keeps asking |
| A stranger's domain pointing at our addresses | Nothing: Fly.io has no certificate for it, and the Host check answers 421 |
| A second domain | One domain at a time, plus www |
| The domain expires at Cloudflare | Its name stops working; the server's own address and the apps do not notice |
| A restore from an archive | `domain.json` and the live names come back; the certificates at Fly.io are separate |
| The owner account is deleted | Nothing changes for the domain |
| The domain was removed, and its records stay at Cloudflare | They keep pointing at Fly.io. If the app or its address were ever given up, whoever got them could serve pages under his domain. So after "Remove the domain" he deletes the three records at Cloudflare; the card, the guide and the runbook say so |

### C.14 Security: the risks, their limits and the log lines

* Every route has the owner gate, HTTPS only and no guests; Connect and Remove need the account password with the
  shared lockout; every POST is limited to 30 a minute; one busy flag; the checks are throttled per name; every
  Fly.io call has a time-out and an answer cap.
* **The risk of the key**: it is stored on the server, so whoever breaks into the server could use it - without the
  password and without the card - to add certificates for other names to the app (Fly.io's pricing page, read on
  2026-12-11: an organization's first ten single-name certificates are free, each further one costs $0.10 a month, a
  wildcard one $1 a month) or to delete the domain's certificates (the domain then stops working until it is
  connected again in the card; the server's own address and the apps keep working), and to read the app's details.
  The probes showed that it cannot change secrets, machines or disks; changing the app's addresses and running a
  command in the server were not probed separately, and the caveat forbids them too; it cannot touch the domain at
  Cloudflare.
* Someone who has the owner's password can connect a domain of his own. Visitors there see only the real website:
  no sign-in and no API. The notice e-mail and "Remove the domain" are the answer - the notice as long as the Mail
  card sends through the owner's own Gmail account, which B.13 makes a rule.
* The server never looks up DNS by itself. Fly.io's English error text is shown to the owner and never logged.
* **Log lines** (`domain:`, fixed texts, never a name, the key or a text of Fly.io): "key missing", "key invalid",
  "Fly refused the key", "Fly answered in an unknown way", "file ignored (damaged)", "file ignored (a name of this
  server)", "could not be saved (<code>)", "connected (www: yes|no)", "certificate added", "certificate not added
  (<kind>)", "checked", "check failed (<kind>)", "ready", "removed", "removal at Fly failed (<kind>)", "the e-mail
  about it was not sent (<tag>)".

### C.15 Documents

`docs/API.md` (the four routes, the website-only answers, the form's origins), `ARCHITECTURE.md` (the second Fly.io
host, the audit), the header of `scripts/check-no-network.mjs`, and the Hebrew documents: `docs/HANDOVER.he.md` (the
risk sentence, the owner's path), `docs/HOSTED-DEPLOY.he.md` (the card first, flyctl and `DIARY_EXTRA_HOSTS` as the
fallback) and `docs/HOSTED-RUNBOOK.he.md` (the chapter on the domain: the key, the failure cases, the fallback, the
log lines, the break-in steps).

---

## D. The guide

`docs/SITE-BY-HAND.he.md`, Hebrew, for the owner: what the cards do so that nothing has to be done by hand, what is
safe to change in the site's files, what to ask Claude for, editing with JAWS, checking a change, the app pages in
the stores, and the domain in short. It gives no deploy commands (decision 17).

## E. Texts

156 new catalogue keys and 27 reworded keys, in each of the 20 languages (`shared/i18n/messages/<locale>/`); English
and Hebrew first, the other 18 languages by translators, checked by the catalogue's parity test. Structural defects
found in one language were swept in all.

E.1, the rules of every text: a quoted name of a page, a card, a part or a button is an exact copy of its own key
("Owner settings" = `shell.route.ownerSettings`, "Website" = `settings.site.title`, "Domain" =
`settings.domain.title`); product names and technical words stay in English in every language (Gmail, Fly.io,
Cloudflare, Let's Encrypt, PowerShell, DNS, HTTPS, A, AAAA, CNAME, www, YES), and so do Cloudflare's own screen
words (Type, Name, IPv4 address, IPv6 address, Target, Proxy status, DNS only, TTL, Auto ...), which a translation
may put in parentheses after its own word. That is why the two values the card shows in every record, "DNS only"
and "Auto", are constants of `domainTexts.ts` (`PROXY_DNS_ONLY`, `TTL_AUTO`) and not catalogue texts. No text names
a setting by a colour.

| Design | Keys | New |
| --- | --- | --- |
| E.2 | `shell.nav.ownerSettings`, `shell.route.ownerSettings` | 2 |
| E.3 | `settings.owner.*`, `settings.ownerPointer.*` (`src/pages/settings/ownerTexts.ts`) | 5 |
| E.4 | `settings.site.shown.*` and the card's shared sentences (`siteTexts.ts`) | 31 |
| E.6 | `server.site.*` of the shown part, `server.email.siteContact.*` of the shown kind | 10 |
| E.7 | `settings.domain.*` (`src/pages/settings/domainTexts.ts`) | 77 |
| E.8 | `server.domain.*`, `server.email.domain.*` | 24 |
| E.9 | `settings.mail.hostedRule*`, `server.mail.gmailOnly`, `server.mail.accountFixed`, `server.email.mailChanged.*` | 7 |

E.5, the 27 reworded keys: 17 texts of the Website card (the two parts must be told apart, and three server answers
no longer name a button), and 10 texts that sent the owner to a place - to Settings for a card that moved, or to "the
Account card" from a card that no longer stands next to it (A.8).

## F. Tests

### F.1 Server (`server/test`)

* Part A: `hosted-owner-flag.test.ts` - the flag in the four answers; nobody else (another account, a guest, a local
  server, the phone's core); it follows the owner id on every answer - unset or stale: nobody; set: the next answer
  has it (on production, after the restart that sets `DIARY_OWNER_ID`); after the owner deleted his account: nobody;
  never stored or logged.
* Part B: `hosted-site-shown.test.ts` - through a real hosted server with the real site and legal pages: the page
  filter (nothing shown = every page byte for byte; an address shown = all 160 site pages and all 84 legal pages
  hold it exactly where the built page held the original one), the start check (on a server whose pages lack the
  original address both routes answer 409 `server.site.shownUnavailable` before the password, and a saved address
  is kept, not used, and still removed by "back"), the two routes with every error key, a change through confirm,
  the recipient chain of the form, deleting the owner account.
  `hosted-site-contact.test.ts` - the store with both files and every log line. `hosted-mail-rule.test.ts` - B.13,
  rule by rule. `shared/contact-address.test.ts` - `checkShownAddress`.
* Part C: `hosted-domain.test.ts` - the store, the states, the throttles with a fake clock, the order of connect and
  remove, the notices, "reached", the routes, the live names through the hosted server, deleting the owner account,
  and every log line against the fixed set. `hosted-fly-certs.test.ts` - the client: its documents, headers,
  time-outs and error kinds. `hosted-extra-hosts.test.ts`, `hosted-site-page.test.ts` and `hosted-contact.test.ts` -
  the live names next to the extra hosts, the website only, the form's origins. `hosted-config.test.ts` - the secret.
  `shared/domain-name.test.ts` - the name check.

### F.2 Client

* Part A: `src/pages/OwnerSettingsPage.test.tsx`, `src/router.test.tsx`, `src/constants/routes.test.ts`,
  `src/components/layout/NavBar.test.tsx`, `MobileShell.test.tsx`, `src/pages/SettingsPage.test.tsx`,
  `src/context/AuthContext.test.tsx`, `src/offline/session.test.ts`, `src/pages/settings/hosted.test.tsx`.
* Part B: `src/pages/settings/SiteShown.test.tsx`, `SiteSection.test.tsx`, `MailSection.test.tsx`.
* Part C: `src/pages/settings/DomainSection.test.tsx`, `domainCommands.test.ts`.

### F.3 Audits, the import graph and the Android core

* `server/test/hosted-fly-network-audit.test.ts`: a second block for `fly-certs.ts` - the real file passes; another
  URL or host, a second request, another method, an option of its own, a fourth or a changed document, `node:https`
  under another name each fail; `api.fly.io` named in any other file fails. `remote-network-audit.test.ts` expects
  the new exception too.
* `scripts/hosted/set-domain-key.test.mjs`: the caveat exactly; the guards of flyctl calls and of the self-test's
  requests; whole runs against a fake Fly.io and a fake flyctl (a first run, runs that stop, the earlier keys);
  `-DryRun`; every fixed line within 120 columns; the source (the key never on a command line, on the screen or in
  a file).
* `server/test/hosted-import-graph.test.ts`: the portable routes never reach `site-domain.ts`, `fly-certs.ts` or
  `site-pages.ts`; the hosted modules name no remote host (`fly-certs.ts` is the audited exception).
* The Android core: `mobile/test/compat/alias-plugin.test.ts`, `shims.test.ts` and
  `mobile/test/vfs/server-usage.test.ts`.

### F.4 What did not change

The lists of `NAV_ITEMS` and their shortcuts, the tests of the local modes, and the routes of the Downloads part.

## G. Release

Built on top of the Website card (`5cf0694`) and committed as `f8f9a6e`, for release 1.3.0. The server is
deployed before the apps. Before the owner runs the card's line, the script must be in his copy of the project: the
line names its path there. The first real run of the script and the first real connect are on the staging server
(decision 22 lists what to watch).

## H. Not in 1.3.0

A second domain or a subdomain; `siteBaseUrl` on the domain; the apps on the domain; a provider other than Gmail; a
warning in the card when Fly.io holds certificates for other names (the runbook's break-in steps list them instead);
building the disk button's and the archive's PowerShell lines in the app as well.
