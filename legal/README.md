# legal/ - the privacy policy, the Terms of Use, the account-deletion page and the support page

ONE privacy policy for the Android app (Google Play), the Windows app (Microsoft Store and setup file), the Mac
app (download or Mac App Store), the iPhone app (App Store) and the website, in the app's
20 languages, English by default - plus the Terms of Use (confirmed together with the policy by one checkbox at registration), the
account-deletion page and the support page (the App Store "Support URL": contact details and frequent questions)
in the same languages.

| What | Where |
| --- | --- |
| Sources (Markdown, one file per language) | `legal/privacy/privacy-<locale>.md`, `legal/delete-account/delete-account-<locale>.md`, `legal/support/support-<locale>.md`, `legal/terms/terms-<locale>.md` |
| The one place for the owner's values | `legal/settings.json` - `publisherName`, `contactEmail` (both filled by the owner on 2026-10-27), `effectiveDate` (the policy), `termsEffectiveDate` (the Terms of Use), `minimumAge`. The hosted server stores both dates with every new account as `privacyVersion` / `termsVersion` (through `shared/legal.ts`) |
| Build the web pages | `node scripts/legal/build-pages.mjs` -> `public/privacy/**`, `public/delete-account/**`, `public/support/**`, `public/terms/**` (`--check` compares, `--strict` also refuses unset values and sources still marked `TODO-TRANSLATE`) |
| Public addresses (served by the hosted server; a change goes live with the next server deploy) | `https://yourpersonaldiary.fly.dev/privacy/`, `https://yourpersonaldiary.fly.dev/delete-account/`, `https://yourpersonaldiary.fly.dev/support/` and `https://yourpersonaldiary.fly.dev/terms/` (+ `<locale>/`) |
| Tests | `src/components/legal/legal-pages.test.ts` (pages, placeholders, translations), `scripts/legal/build-pages.test.mjs` (the generator), `server/test/hosted-legal-pages.test.ts` (served by the hosted server) |
| Store answers | `play/policy/*.md` (Google Play), `store/policy/partner-center-privacy.md` (Microsoft Store) |

Rules:
- Change the English text first, then the same sentences in the other 19 files (the test compares their structure:
  sections, list items, links and placeholders), then run the build script. The brand "Your Personal Diary" stays
  English everywhere.
- Placeholders: `{{PUBLISHER_NAME}}`, `{{CONTACT_EMAIL}}`, `{{EFFECTIVE_DATE}}`, `{{TERMS_EFFECTIVE_DATE}}`, `{{MINIMUM_AGE}}` come from
  `settings.json`; `{{SITE_URL}}`, `{{PRIVACY_URL}}`, `{{DELETE_URL}}`, `{{SUPPORT_URL}}`, `{{TERMS_URL}}` come from `src/config/server-default.json`.
  While a value is `null` the page shows the placeholder itself, and `scripts/play/preflight.mjs` stops the release.
- A change in what the apps do with data changes this policy, `play/policy/data-safety.md` and
  `store/policy/partner-center-privacy.md` together; update `effectiveDate`. A change of the Terms of Use updates `termsEffectiveDate`.
- **The "Mac app" item of section 5 of the policy says nothing about the app's signature** (the owner's decision of
  2026-11-23). Its last sentence until then - "Once the app is distributed with Apple's signature, the item will move
  to the keychain that stays on this Mac only." - was deleted, not reworded, in all 20 languages, with a new
  `effectiveDate`. The item ends with the sentence about a Migration Assistant or Time Machine copy.
  The tests keep the deleted sentence out without a table of translations: in every language the item names no
  "Apple" (`scripts/legal/build-pages.test.mjs`, `src/components/legal/legal-pages.test.ts`, and
  `scripts/site/build-site.test.mjs` for the pages of the site). The planned move of the key itself
  (`src-tauri/src/platform/macos.rs`) is unchanged: a build that keeps the key in the other keychain changes what
  the app does with data, so by the rule above this item changes with it.
- **The calendar events** (the owner's decision of 2026-12-03, his words: "תשני מה שצריך. הכל תשני את כל הקבוצות" -
  "Change what is needed. Everything - change all the groups."). The list of 2026-12-01 of every sentence that the
  events in the calendar and their reminders made untrue or incomplete was made as proposed, in all 20 languages (two corrections the code required: the
  account-deletion page says that reminders already planned on other phones stay until the app is opened there again
  "with a connection", and the OneDrive reason in `store/policy/partner-center-privacy.md` also names the last user
  name and the language),
  with `effectiveDate` and `termsEffectiveDate` 2026-12-03: the policy (what the diary holds; what a device keeps,
  now with the list of event reminders already shown; the offline copy; changes made on two devices; how reminders
  are made and what they show; removing and erasing text; the rights; what account deletion removes), the support
  page (reminders; backup and export; the offline copy; account deletion), the account-deletion page (what is
  deleted; reminders already planned on other phones) and the Terms of Use (the export). The store forms changed
  with them: `play/policy/data-safety.md` (Google Play's "Calendar events" is now declared collected, optional,
  App functionality), `store/policy/partner-center-privacy.md`, `appstore/policy/app-privacy.md`, the age-rating
  explanations, the review and certification notes, and the store descriptions. The two dates are set again to the
  day the pages really go online with the next server deploy.
- **"Nothing else is kept on the server."** (the owner's decision of 2026-12-09, his words: "כן לשנות" - "yes, change"). The first sentence of the last item of "What is kept" on the account-deletion page was "Nothing else is kept.", which said too much: the section "What is deleted" just before it names copies that stay on the person's other devices. In all 20 languages only the words for "on the server" were added (Hebrew: "שום דבר אחר לא נשמר בשרת."); `scripts/legal/build-pages.test.mjs` keeps them there without a table of translations. The account-deletion page prints no date; `effectiveDate` and `termsEffectiveDate` stay as they are and are set at the release.
- **The list of habit reminders already shown** (the owner's decision of 2026-12-12, his words: "להוסיף משפטים במדיניות" - "add sentences in the policy"). Since the reminders package (db9b756) the computer apps, the website and a phone whose notifications are off keep `mpd.habitReminders.<userId>` (`<habit id>:<date>`, never a name; removed at sign-out). The device bullet of section 5 of the policy names it after the list of event reminders, in all 20 languages, and its "both" became "all three" (Hebrew: "ורשימת התזכורות של הרגלים שכבר הוצגו (המספר הפנימי של ההרגל והתאריך, אף פעם לא השם) - שלושתן נמחקות כשאתם מתנתקים."); `store/policy/partner-center-privacy.md` names it in its two sentences about the PC's local data. `scripts/legal/build-pages.test.mjs` keeps it without a table of translations (the bullet holds three bracketed groups, the last two ending alike, and the old word for "both" no longer follows the last bracket; only English and Hebrew are pinned word for word - what the other 18 clauses say rests on the native readers' review). Nothing else changed; `effectiveDate` is set at the release.

בעברית, לבעלים: שם המפרסם וכתובת הדואר לפניות כבר ממולאים ב-`legal/settings.json` (מ-2026-10-27). כדי לשנות אותם -
פותחים את הקובץ, מחליפים את הערך (בין מירכאות), ומבקשים מ-Claude להריץ את סקריפט הבנייה ולפרוס. זה המקום היחיד שבו הם נכתבים.
