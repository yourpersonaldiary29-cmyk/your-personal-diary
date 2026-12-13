# legal/ - the privacy policy, the Terms of Use, the account-deletion page and the support page

ONE privacy policy for the Android app (Google Play), the Windows app (Microsoft Store and setup file), the Mac
app (download or Mac App Store), the iPhone app (App Store) and the website, in the app's
20 languages, English by default - plus the Terms of Use (confirmed together with the policy by one checkbox at registration), the
account-deletion page and the support page (the App Store "Support URL": contact details and frequent questions)
in the same languages.

| What | Where |
| --- | --- |
| Sources (Markdown, one file per language) | `legal/privacy/privacy-<locale>.md`, `legal/delete-account/delete-account-<locale>.md`, `legal/support/support-<locale>.md`, `legal/terms/terms-<locale>.md` |
| The one place for the owner's values | `legal/settings.json` - `publisherName`, `contactEmail` (both filled by the owner on 2026-10-27), `effectiveDate` (the policy), `termsEffectiveDate` (the Terms of Use), `minimumAge`. The hosted server stores both dates with every new account as `privacyVersion` / `termsVersion` (through `shared/legal.ts`). `contactEmail` is the website's ORIGINAL address: since release 1.3.0 the hosted server can show another address in the pages it serves, without a change of this file (the rule "The contact address at run time" below) |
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
- **The contact address at run time** (release 1.3.0; `docs/server-tasks/OWNER-PAGE.md` part B, `docs/API.md` "כרטיס "אתר""). `contactEmail` is the website's ORIGINAL address: the build writes it into every page (`{{CONTACT_EMAIL}}`), and a build is still the only thing that changes the files in `public/` and in the server image. On the hosted server the owner can show another address without a build or a deploy, in the "Website" card of the "Owner settings" page: a Gmail address, which takes effect once he types the code that was e-mailed to it. The server then writes that address in place of the original one as it serves the pages of the four legal folders (`/privacy/`, `/terms/`, `/support/`, `/delete-account/`), the pages of the site and its 20 Downloads pages (`server/src/hosted/site-pages.ts`); "Back to the original address" in the same card undoes it. No file changes: `settings.json` keeps the original address, and `effectiveDate` and `termsEffectiveDate` stay as they are (the main session's decision of 2026-12-11: only the contact lines of the pages change). The server does this only while its built pages hold the original address - at start it looks for it in the English privacy page and in the English home page of the site - so the pages of a server image and the `contactEmail` bundled into its server must come from the same build. What keeps the original address: the copies of the legal pages inside the apps (never shown: the apps open the server's pages), the store listings, and the documents of the repository. The original address also stays in use next to a shown one: a copy of every e-mail about a change of the website's addresses goes to it, and on the hosted server it is the one account that the "E-mail for password reset" card may send from. A release that changes `contactEmail` therefore changes that account too: the mail settings stored on the server are then kept and used, with one log line at start, until the owner's next change of them, which must name the new address.

בעברית, לבעלים: שם המפרסם וכתובת הדואר לפניות כתובים ב-`legal/settings.json` (מ-2026-10-27). הכתובת שכתובה שם היא הכתובת המקורית של האתר.

כדי להציג באתר כתובת אחרת לא צריך לגעת בקובץ הזה. מגרסה 1.3.0 עושים את זה באפליקציה. פותחים את הדף "הגדרות בעלים". בכרטיס "אתר" בוחרים "שינוי הכתובת שכתובה באתר". השרת שולח קוד לכתובת החדשה. אחרי שמקלידים את הקוד, הכתובת החדשה כתובה באתר, במדיניות הפרטיות, בתנאי השימוש, בדף התמיכה ובדף מחיקת החשבון. "חזרה לכתובת המקורית", באותו כרטיס, מחזירה את הכתובת שכתובה בקובץ הזה. הקובץ עצמו לא משתנה. גם התאריכים של מדיניות הפרטיות ושל תנאי השימוש לא משתנים. דפי האפליקציה בחנויות לא משתנים לבד. המדריך: `docs/SITE-BY-HAND.he.md`.

שם המפרסם והכתובת המקורית עצמה באים רק מהקובץ הזה. כדי לשנות אותם מבקשים מ-Claude. הוא מחליף את הערך בקובץ, בונה מחדש את הדפים ומפרסם.
