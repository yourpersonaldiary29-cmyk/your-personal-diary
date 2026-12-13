# Website card: the files of the Downloads page and where the "Contact us" form's messages arrive

Decisions of the main session, 2026-12-10 (the second draft of the design, and the decisions on its open points).
The owner asked (Hebrew, his words, 2026-12-09):

* "תוסיפי לי גם בהגדרות קרטיס אתר שבו יהיה האפשרות של העלעת קבצים חדשים לאתר קאילו קובצי הטקנה, ושינוי כתובת הדואר של
  הפנייה באתר ... רק אני יכול לראות את הקרטיס הזה."

In English: a "Website" card that only he sees, with (1) the way to upload new files to the site, such as the
installation files, and (2) a way to change the e-mail address of the site's contact form ("if I want the mail to
arrive at another address, I can change it there").

The card is an owner-only card of the hosted server (`src/pages/settings/SiteSection.tsx`). It was built and
committed on 2026-12-11 as `5cf0694` ("Settings: the owner-only Website card (Downloads files and the contact form's
arrival address)") and ships with release 1.3.0: the browser gets it with the server deploy, the Windows, Mac,
Android and iPhone apps with their version 1.3.0. No released app has the card as it was on that day: on
2026-12-11 the owner asked for more - an "Owner settings" page, a way to change the address WRITTEN on the website,
and a Domain card - and that work (`docs/server-tasks/OWNER-PAGE.md`) changed several decisions of this record before
the release. Section 7 lists them. Everything else below is true of the code as it ships.

## 0. The decisions (D1 to D17)

| # | Question | Decision |
| --- | --- | --- |
| D1 | The Downloads part: move, show twice, or point | **Move** it from the Server card into the new card. The Server card keeps one sentence where the part was (`settings.server.siteMoved`: "The files of the Downloads page are now in the "Website" card."). The part is never rendered twice: two upload forms would share the server's one upload token. The four `/api/server/downloads*` routes are unchanged, so the apps from before 1.3.0 keep the part in their Server card |
| D2 | Which files | **Installers only** (Windows `.exe`, Android `.apk`, Mac `.dmg`): the existing feature of `docs/server-tasks/SERVER-CARD-V2.md` Part A. Any other kind of file on the app's own origin would be a risk for every signed-in user |
| D3 | What the address changes | **Where the messages ARRIVE.** (Changed by the owner page: a second part of the card changes the address written on the pages.) |
| D4 | Which addresses | **Gmail only**: the domain must be `gmail.com` or `googlemail.com`, in any case - one constant, `CONTACT_ADDRESS_DOMAINS` of `shared/contact-address.ts`. The privacy policy says in all 20 languages that the form's messages are sent with Gmail, that our mailbox is a Gmail mailbox and that they are shared with nobody else; another provider, or a mailbox forwarded to one, would make the published policy false. The list is widened only together with a change of the policy |
| D5 | How a new address is checked | **A code e-mailed to the NEW address**; the address takes effect only when the owner types the code in the card. 6 digits (`newResetCode()`), kept in memory only - never in an answer, a log line, a file or an error text - compared in constant time, valid 30 minutes; 5 wrong codes end the change; a malformed code is refused and not counted. "Send the code again" sends the SAME code and restarts its 30 minutes, at most 3 times, and gives no tries back. At most 5 code e-mails an hour and 10 in 24 hours for the whole server. The form asks for the new address twice (in the card only) |
| D6 | Going back | At once, with the account password and no code. Typing the default address as the new one does the same. It ends a waiting change in the same step |
| D7 | Storage | `<dataDir>/site/contact.json` = `{ "address", "ownerUserId", "changedAt" }`, in its own module `server/src/hosted/site-contact.ts`, never in `server-settings.json`. Read once at start (with a size limit) and kept in memory. Written as the admin token is: a temporary file with mode 0600, fsync, rename; a write that fails changes nothing. Bound to the owner: a file of another account, or of an account that no longer exists, is removed at start; while `DIARY_OWNER_ID` is unset it is kept and not used; a damaged file is kept, not used and shown to the owner. Deleting an account releases the address only when that account is its owner (registration is open, so any stranger can delete an account). The file goes into the server archive, its `.tmp` does not |
| D8 | How the form reads it | `ContactFormOptions.recipient` may be a function; the form calls it ONCE per message (`hosted/contact.ts` `decide()`), so a new address takes effect at the next message, without a restart and without a disk read. `contact.ts` imports nothing of the store |
| D9 | Where the card is, and who sees it | The Server card's own rule - `ServerInfo.mode === 'hosted'` and `ServerSettings.isServerOwner === true` - through the read the Mail card already makes (`useOwnerAccess('isMailOwner')`): no new flag and no new request. Title "Website" ("אתר"). (Changed by the owner page: the card is on the "Owner settings" page.) |
| D10 | 403, 404, other errors | The card's main read is `GET /api/server/site/contact`. A 403 hides the whole card. A 404 (a server from before the card) shows one muted line where the contact part would be, and the Downloads part. Any other error shows the error line with Refresh, and the Downloads part. Uploads never depend on the contact route |
| D11 | Refresh | The card's own: it reads the view again and makes the Downloads part read its list again |
| D12 | Notices | After a new address took effect, and after going back: one e-mail to the owner's ACCOUNT address, in his language, naming the address now in use on a line of its own, with a "not you?" paragraph; and a COPY to a second mailbox that a password holder cannot redirect. No e-mail goes to an address the owner chose before. The answer carries the outcome of the e-mail to the account address (`ServerDownloadEmail`); an e-mail that fails is logged and never undoes the change. (Changed by the owner page: the copy goes to the ORIGINAL address.) |
| D13 | Sending not set up; the form switched off | A change needs the Mail card's sending. Without it the card shows a sentence in place of the change button and the server refuses a change (409 `server.site.sendingOff`); going back still works. While the form is off (`DIARY_CONTACT_FORM=off`) the card says so first |
| D14 | The required update | Stays in the Server card |
| D15 | Release | With the next version, 1.3.0. No required update, no change of a store picture, no command of the operator tool. The operator's way back: remove `/data/site/contact.json` and restart the server |
| D16 | Two actions at the same moment | One code e-mail at a time for the whole server. While a code is being handed to the mail server, "change", "send again", "confirm" and "back" answer 429 `server.site.busy`; "cancel" and the view always answer. A waiting change is stored only after its code was handed over; "confirm" takes the waiting change out before anything is awaited, so two confirms at once make one change |
| D17 | Which sign-in may finish a change | The waiting change belongs to the owner ACCOUNT, not to a sign-in: every session of the owner may confirm it, send its code again or cancel it. "Cancel" needs no password. A restart forgets it |

The main session's decisions on the design's open points (2026-12-10, 23:55): new installers are not a task of this
build, they come with release 1.3.0; the card itself tells the owner to keep reading the default mailbox, so no
question went to him about it; at the release the main session checks on production that `DIARY_OWNER_ID` names the
owner's own account and not the demo account of the store reviewers; D5 and D17 were confirmed as written; and "a
notice and a log line for changes of the Mail card, and a warning when its server is not Gmail" was put off to the
next release. That last decision did not last: it was reopened on 2026-12-11 and replaced by the Mail card's hosted
rule, which ships in 1.3.0 as well (`docs/server-tasks/OWNER-PAGE.md` B.13).

## 1. Server

* **The store**: `server/src/hosted/site-contact.ts` (`createSiteContactController`), built only by the hosted
  composition (`server/src/hosted.ts`), before the contact form. The desktop sidecar and the Android core never load
  it; it uses only file-system calls that the Android facade has.
* **The address check**: `shared/contact-address.ts`, pure and without imports - `checkContactAddress` (a string;
  trimmed; no control character; printable ASCII only, else `notLatin`; no space; at most 254 characters; the shape
  of `isMailAddress`; a domain of the list, else `notGmail`) and `sameContactAddress` (trimmed, case ignored). Three
  places use it: the route, the store when it reads the file back, and the card before it sends, with the domains
  the server reported (`ServerSiteContact.domains`), so that an older app never refuses what a newer server accepts.
* **The routes**: `server/src/routes/server-site.ts`, mounted by `app.ts` next to the Downloads routes, hosted only
  (a local server answers 404; a hosted server built without the controller 403 `server.site.unavailable`). The owner
  over HTTPS only, every success 200:

  | Method | Path | Body | What it does |
  | --- | --- | --- | --- |
  | GET | `/api/server/site/contact` | - | `ServerSiteContact`: the address in use, where it comes from, the waiting change, whether e-mail can be sent, whether the form is on, the allowed domains |
  | POST | `/api/server/site/contact/change` | `{ address, password }` | A code e-mailed to the new address (`contact.pending` set, `email` null); the default address typed = "reset" |
  | POST | `/api/server/site/contact/resend` | - | The same code again, its minutes restarted |
  | POST | `/api/server/site/contact/confirm` | `{ code }` | The new address in use (`email` set) |
  | POST | `/api/server/site/contact/cancel` | - | The waiting change forgotten |
  | POST | `/api/server/site/contact/reset` | `{ password }` | The form's default address in use again (`email` set) |

  Every POST goes: at most 30 requests a minute, the session, HTTPS / not a guest / the owner, the controller, the
  body, the checks that cost nothing - so that a refusal there spends no password attempt - then the account
  password where one is named (`AuthService.verifyPassword`, the lockout shared by every password-confirmed action),
  then the work. A wrong code is counted by the store only, never by the password lockout. The error keys are in
  `server/src/hosted/site-errors.ts` (`server.site.*`); a code e-mail that the mail server refuses is answered as
  the 502 of `mailApiError` (`server.mail.error.*`), like the Mail card's test e-mail.
* **The composition**: `hosted.ts` gives the form `recipient: () => siteContact.recipient()`; `RunningHosted` and
  `HostedStartOptions` carry `siteContact`; `releaseDeletedOwner` (`routes/server.ts`) releases the address after an
  account deletion, by the account itself and by the operator tool alike.
* **The e-mails**: `siteContactCodeEmail` and `siteContactChangedEmail` in `server/src/mail/templates.ts` (keys
  `server.email.siteContact.*`). The code e-mail has no greeting, no first name and no other address, and the code
  is not in its subject.
* **The log**: a fixed set of lines that start with `contact address:` and never hold an address, a code or an
  account id (the privacy policy promises that the technical log holds no e-mail addresses). The list is in the
  header comment of `site-contact.ts`; the operator's runbook explains them.

## 2. The card

`src/pages/settings/SiteSection.tsx` with `SiteContact.tsx` (the "Contact us" part, an h3 section) and
`ServerDownloads.tsx` (the Downloads part, moved as it was). Under the title: the intro, "Open the Downloads page"
and Refresh.

* The contact part shows the address in use and where it comes from, then "change": the new address twice, the
  account password, "Send a code to the new address". The code step shows where the code was sent and until when it
  works, the code field, "Send the code again" and "Cancel the change". A waiting change started on another device
  is shown as well.
* Made for JAWS: every state is said in words; after each step the focus moves to the next control or to the result
  line, and the result is announced; addresses stand inside `<bdi dir="ltr">`; locking the app forgets the password
  and the code but not the step.
* The client API: `server.site.*` in `src/api/index.ts`; the types `ServerSiteContact`, `ServerSiteContactPending`,
  `ServerSiteContactResult`, `ServerSiteContactChange`, `ServerSiteContactConfirm`, `ServerSiteContactReset` and the
  `SITE_CONTACT_*` limits in `shared/types.ts`.

## 3. Texts

78 new catalogue keys in each of the 20 languages - 48 `settings.site.*`, `settings.server.siteMoved`, 20
`server.site.*` and 9 `server.email.siteContact.*` - and 3 reworded keys (`settings.deleteAccount.ownerHosted`,
`server.email.downloads.published.notYou`, `server.email.downloads.removed.notYou`: they no longer name the Server
card as the place of the Downloads part). English and Hebrew first; the other 18 languages by translators, with the
catalogue's parity test.

## 4. Tests

* `shared/contact-address.test.ts` - the address check, and "every accepted value also passes `isMailAddress`".
* `server/test/hosted-site-contact.test.ts` - the store without a server: the file at start, the atomic write, the
  code (right, wrong, malformed, expired, sent again, the limits), the races of D16, the release of a deleted owner,
  the e-mails and their copy, and every log line against the fixed set.
* `server/test/hosted-site-routes.test.ts` - the routes through a real hosted composition: owner / HTTPS / guest /
  no controller, the order of the checks before the password, the shared lockout, another session of the owner, and
  the contact form reading the address per message.
* `server/test/hosted-import-graph.test.ts` - the store is reached only through `hosted.ts`; the route file and the
  error keys carry nothing of it.
* `src/pages/settings/SiteSection.test.tsx`, `ServerDownloads.test.tsx` (the moved part), `ServerSection.test.tsx`,
  `hosted.test.tsx` - who sees the card, 403 / 404 / other errors, every state and step, the focus and the
  announcements, the 20 languages.

Gates of the commit (2026-12-11, in the working copy of the build): 2264 tests in 159 files of the client and the
shared code, 1803 in 112 files of the server, 270 script tests, and the audits; in the Android tests only the known
exception of that working copy (`mobile/test/compat/core-import-probe.test.ts` probe 1: its `node_modules` is a
junction).

## 5. Files of the commit

New: `server/src/hosted/site-contact.ts`, `server/src/hosted/site-errors.ts`, `server/src/routes/server-site.ts`,
`shared/contact-address.ts`, `src/pages/settings/SiteSection.tsx`, `SiteContact.tsx`, `siteTexts.ts`, `isolated.tsx`
and four test files (`shared/contact-address.test.ts`, `server/test/hosted-site-contact.test.ts`,
`server/test/hosted-site-routes.test.ts`, `src/pages/settings/SiteSection.test.tsx`). Changed: `server/src/app.ts`,
`hosted.ts`, `hosted/contact.ts`, `hosted/downloads.ts`, `hosted/types.ts`, `mail/templates.ts`, `routes/auth.ts`,
`routes/server.ts`, `routes/server-downloads.ts`, `shared/types.ts`, `shared/i18n/messages/index.ts`,
`src/api/client.ts`, `src/api/index.ts`, `src/pages/SettingsPage.tsx`, `src/pages/settings/ServerSection.tsx`,
`ServerDownloads.tsx`, `serverTexts.ts`, `texts.ts`, `server-card.css`, `src/test/api-mock.ts`, the `settings.ts` and
`server.ts` catalogues of the 20 languages, `server/test/hosted-import-graph.test.ts`,
`src/pages/settings/DeleteAccountSection.test.tsx` (the reworded owner note of the account deletion), and the tests
that render the Server card.

## 6. What is not in this card

Other kinds of files; an address of another provider than Gmail; the store links of `site/settings.json` at run
time; any version number, legal date, store picture, build or deploy (the release does those).

## 7. What the owner page changed before the release

`docs/server-tasks/OWNER-PAGE.md` B.12 is the full table. In short:

* **D3**: the card got a FIRST part, "The address written on the website" (`SiteShown.tsx`,
  `/api/server/site/shown/change` and `/shown/reset`): the address in the pages of the site and in the four legal
  pages is replaced as the server sends them. So there are three addresses now, each with one name: `original` (the
  one the release wrote, `contactEmail` of `legal/settings.json`), `published` (the address written on the website
  NOW) and `inUse` (where the form's messages arrive). The form's default is `published`, no longer a constant.
* **D4**: the same for the form's address; the address written on the website must also keep Gmail's username rule
  (`checkShownAddress`).
* **D5, D16**: one waiting change, one count of code e-mails and one `busy` flag for both kinds.
* **D6**: the form's button became "Set the form back to the website's address" and goes back to the address
  written on the website now; "Back to the original address" is the new part's own button. The form's other button
  became "Change the address of the form".
* **D7**: a second file of the same shape and rules, `<dataDir>/site/shown-contact.json`, in the same store. The
  store's option `published` became `original`.
* **D9**: the card is on the "Owner settings" page, after the Mail card and before the Domain card. On the Settings
  page it stays only for an owner whose profile carries no owner flag (an older server, a stale profile).
* **D12**: the copy of every notice goes to the ORIGINAL address, for both kinds.
* **The Mail card** (the decision that was put off): on a hosted server it accepts only Gmail's server and only the
  original address as the sending account, and every change of it is logged and e-mailed. Without that rule, someone
  who has the owner's password could first point the Mail card at a mail server of his own and so silence every
  notice of this card.
* **The texts**: 20 of the 27 keys that the owner page reworded (OWNER-PAGE.md, part E) are texts of this commit -
  17 of the card's own texts, which now tell the two parts apart, and the 3 reworded keys of section 3.
