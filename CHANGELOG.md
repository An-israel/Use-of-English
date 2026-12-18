# Changelog

All notable changes to the JHTS website. Versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

- **The Call for Papers has no deadline.** The 15 January 2027 deadline and the countdown are gone from the home page, the strip at the top of the site, the home-page banner and the Call for Papers page, and the deadline field is gone from Admin → Call for Papers. Migration `20261218000100_remove_cfp_deadline` makes the stored column optional and clears it (with a rollback). **Apply this migration before, or together with, deploying**, because saving a call no longer sends a deadline.
- **"the Use of English Unit" everywhere.** The home page line read "Est. 2026 · Use of English Unit, …" because the stored publisher settings lacked the article. The site now adds "the" (or "The" at the start of a line) wherever the Unit's name appears without it in the publisher, short publisher, postal address and description settings, however the stored text was typed.

- **Forward a submission by email.** Every submission page in the admin has a new **Forward by email** panel (editors and Super Admins). Type one or more email addresses (commas, spaces or new lines; up to 10), add an optional message, choose whether to attach the author's files (manuscript, title page, cover letter and the latest revision, up to 20 MB together), and press Forward. Each address gets its own email with the submission's details, authors, abstract and files; replies go to the editor who forwarded it. Staff-only files (plagiarism reports, reviewers' comments and reports) are never attached. Each forward is noted in the submission's history as an internal note. The email is shown under Admin → Email previews → "Submission forwarded".

- New **Call for papers announcement** email (with a Concept section before the areas of interest, and a JPG copy), laid out like a publisher's "Submit your paper to …" mailing: view-as-webpage bar, JHTCS masthead, short pitch with a Submit button, areas of interest, manuscript guidelines, fees and bank details, "Prepare your paper" links, enquiries, and an About / Contact / Privacy / Unsubscribe footer. Content is from the flyer. Shown under Admin → Email previews; a ready-to-send copy is at `public/templates/JHTCS-call-for-papers-email.html`.

## [1.3.3] - The Unit's corrections

- The publisher's name is now written as the Unit asked: "The Use of English Unit, School of General Studies, University of Nigeria, Nsukka (UNN)". "The" is no longer placed before School of General Studies, and UNN is written in full on the home page, the About and Unit pages, in the footer, emails and PDFs.
- Author guidelines: word limits of 6,000 words for research articles and theoretical papers and 4,000 for critical reviews (both including references), and 2,000 for book reviews.
- Fees and Payment, and Fees and Refunds: fees are non-refundable.
- Migrations `20261120000100_unit_name_limits_refunds` and `20261120000200_unn_in_full` update the stored pages and settings (with a rollback).

## [1.3.2] - Forms survive a new deployment

- A page opened before a new version of the site was deployed could not submit its forms ("Server Action … was not found on the server"), and showed the error page. The error pages now recognise this, and stale code chunks, and reload the page once (at most once a minute) so the form works again.

## [1.3.1] - Sign-up emails through the website

- Sign-up confirmations, password resets, invitations and email-change messages can now be sent by the website through Resend, in the journal's design, using Supabase's **Send Email hook** (`/api/auth/send-email`, Standard Webhooks signature checked on the raw body, links always on the site's own address). Supabase then needs no SMTP settings; the hook is available on Supabase's free plan.
- New setting `SEND_EMAIL_HOOK_SECRET`; the sign-up email is shown under Admin → Email previews.

## [1.3.0] - Fees paid by bank transfer

- **Fees are now paid by bank transfer** into the journal's account: **Journal of Humanities and Transcultural Studies, Zenith Bank PLC, 1313504238**. Paystack card payment has been removed.
- **Authors** see the account details, the amount and their submission ID (to write in the transfer description), with copy buttons. They then upload the transfer receipt or bank teller (PDF or photo, up to 5 MB) with the payer's name and the date. They are emailed an acknowledgement and see "We have your receipt" until it is confirmed. A new upload replaces one still being checked.
- **The Finance Officer** (or a Super Admin) is notified of each transfer. Transfers to confirm are listed at the top of Payments and counted on the admin overview. On each one they open the receipt, check it against the bank statement and either **confirm** it (the payment is recorded, the official receipt is emailed and the submission moves on) or **say why it can't be matched** (the author is emailed the reason and can upload again). Editors can view but not confirm.
- The account details are editable in Admin → Settings and shown on the Fees page. The Fees and privacy pages, the handbook, emails, receipts and refund wording now describe bank transfer.
- Removed: the Paystack checkout, webhook, simulator, the nightly reconciliation with Paystack (page, cron and email), the test-mode banner and the Paystack settings and keys. Past payments and flags are kept.
- Migration `20261118000100_bank_transfer`, with a rollback.
- Next.js is updated to 16.4.6 for two moderate security advisories (cache leaks across root params, GHSA-mfr8-8qww-v76h and GHSA-vc7v-qv4w-wrv8); the build refused to run on 16.4.3.
- The admin sidebar header wraps below the longer JHTCS name instead of overlapping the page.
- CI's dependency audit (`scripts/audit.mjs`) still fails on any high or critical advisory, except those in `.audit-allowlist.json` until their expiry. One entry: picomatch GHSA-fc5q-39xc-vjpf (build-time only, no fixed release yet), allowed until 18 December 2026.

## [1.2.0] - JHTCS and www.jhtcs.org

- The journal's abbreviation is now **JHTCS** everywhere: the logo and icons, page titles, emails, PDFs (receipts, acceptance letters, fund statements), file names, the manuscript template (`/templates/JHTCS-manuscript-template.docx`) and the admin.
- The site's address is **https://www.jhtcs.org**, and emails are sent from `editorial@jhtcs.org`.
- New submission IDs, payment references and receipt numbers start with `JHTCS-` (for example JHTCS-2027-0042). Ones already issued keep their `JHTS-` prefix so they stay traceable.
- Migration `20261112000100_jhtcs_name` updates the stored pages, area descriptions and settings, and the ID functions; it has a tested rollback.
- `docs/DNS.md` replaces the UNN ICT DNS note with the records for `jhtcs.org` (apex A record, `www` CNAME, and the Resend email records).
- Backups now go to the `JHTCS-backups` folder on Google Drive.
- The publisher reads "**the** Use of English Unit, **the** School of General Studies, University of Nigeria, Nsukka", as the Unit asked: in the site header line, page footers, emails, PDFs and the stored pages and settings (migration `20261116000100_the_unit_and_school`, with a rollback).
- Dark mode: the count badges on the admin dashboard and error notices now use dark text on the orange accent (7.6:1 contrast); cream text on it was too faint.

## [1.1.2] - Light mode first

- The site always opens in light mode, even when the device is set to dark. Dark mode is used only after a reader chooses it with the theme toggle, and that choice is remembered.
- The browser theme colour and the contact form's spam check are always light.

## [1.1.1] - Distinct home-page sections

- Each home-page section has its own tone from the flyer palette, in light and dark mode, so the page no longer reads as one long cream band:
  - current issue on sage green;
  - Articles in Press on a gold wash, with gold-topped cards;
  - subject tiles tinted in each area's own colour;
  - most read and new books on a bronze wash;
  - "Why publish" stays deep forest;
  - the Call for Papers is a solid gold card;
  - the editorial board on cream under a forest rule.
- The new colours are tokens (`--sec-sage`, `--sec-gold`, `--sec-bronze`) and pass WCAG AA contrast.

## [1.1.0] - Flyer brand, fixes and improvements from the audit

Everything the committee selected in the audit report.

- **New brand from the flyer:**
  - Forest green, gold and cream throughout (light and dark, contrast-checked); the woven background stays.
  - A new emblem, redrawn from the flyer as crisp SVG: a carved mask between the leaves of an open book, under a rising quill, in a green-and-gold ring. It appears in the header, footer, admin, sign-in pages, home page, social images, receipts and letters (PDF) and emails.
  - Playfair Display and Source Sans 3, as on the flyer.
  - Favicon, phone home-screen icon and web app manifest (B6). `npm run brand:generate` redraws them from the emblem.
- **Content from the flyer:**
  - The nine areas of interest replace the eight subject areas, with sample articles moved to fit. Old subject addresses redirect to the new ones.
  - The motto, "Knowledge · Cultures · Global Voices", on the home page, footer and emails.
  - The four enquiry contacts with phone numbers on the Contact page. While the office email is not set, the footer shows the Editor-in-Chief's number instead of the placeholder (B5). Both are editable in Admin → Settings.
  - Broader Aims and Scope, and a Call for Papers for the inaugural and forthcoming issues.
- **Fixes:**
  - Missing articles, subjects, policies and issues now answer with a real 404 status, so search engines don't index them (B1).
  - Receipts no longer wait behind other emails in the background queue: payment work goes first, and the queue keeps running after a payment until it is empty (B4). CI then showed the receipt was always ready within a second: the late receipt was the test counting the link before React revealed the streamed part of the page, so the test now waits for it.
  - Housekeeping data is cleared by the daily maintenance run: finished jobs after 30 days, rate-limit counters after a day, events and sent emails after a year, staff notifications after six months. Payments, submissions, reviews and the audit log are never pruned (B7).
  - The Editor's Handbook fits on phones (B8), and the analytics chart no longer starts too wide (B9).
  - A dropped connection while a page loads now retries once by itself and says what happened, instead of showing the "loom has jammed" error (B3).
  - B2 (a subject page failing to refresh) could not be reproduced on this version, including after clearing every cache and creating new subjects; it remains on watch.
- **Improvements:**
  - Articles print cleanly: title, authors, details, abstract, citation and full text, with the article's address at the end (I3).
  - My account → Your data: download a copy of your data, or delete your account. Drafts are deleted; submitted work, reviews and payments are kept with the name and contact details removed (I4, Nigeria Data Protection Act 2023).
  - New pages: Guidelines for Reviewers, Generative AI in Writing and Reviewing, Complaints and Appeals, and Questions and Timeline, with [TO CONFIRM] where the committee must decide; and a Word manuscript template (`npm run template:generate`) (I5).
  - Admin → Email previews shows every email the site sends, with example details (I6).
  - The revised-manuscript upload is a drop zone like the submission wizard (I7).
  - `/feed` and `/rss` redirect to the RSS feed, and `/.well-known/security.txt` says where to report security problems (I9).
  - X and Facebook share links on articles, as plain links with no tracking scripts (I10).
  - Performance rechecked (I8): Lighthouse mobile now scores 94–97 (was 92–95) with accessibility, SEO and best practices at 100 (96 on article pages); the final check belongs on the live domain with PageSpeed Insights.

## [1.0.1] - Dependency updates and CI

- Updated React and React DOM to 19.3.1, Playwright to 1.64.1, and the GitHub Actions to checkout v7, setup-node v7, cache v6 and Supabase setup-cli v3 (all run on Node 24 now).
- Held back TypeScript 7, ESLint 10 and @types/node 26. TypeScript 7 breaks linting (typescript-eslint doesn't support it yet). The ESLint plugins in Next's config support ESLint 9 at most. Node's types follow the Node 22 runtime. Also held back @opentelemetry/api 1.10, which the OpenTelemetry packages used by @vercel/otel don't allow yet. Dependabot now skips these versions.
- `/issues/current` is now a plain HTTP redirect (307) instead of a redirect inside a streamed page, and it is no longer listed in the sitemap.
- The XML character filter (RSS, Crossref, OAI-PMH) is written with explicit escapes; its behaviour is unchanged.
- Local test runs can use an installed Chromium (`PLAYWRIGHT_CHROMIUM_PATH`).

## [1.0.0] - Milestone 10: Polish and launch

- Editor's Handbook: publishing an issue, handling a submission, waivers, refunds, payments and what to do when something goes wrong. It is in the admin (Handbook, for all staff) and in `docs/EDITORS_HANDBOOK.md`, generated from one source.
- Launch tooling:
  - `npm run launch:check` checks the production settings: live Paystack keys, https address, secrets, no SAMPLE content, a Super Admin, and any [TO CONFIRM] text left.
  - `npm run samples:delete` now also removes the samples' files, asks for confirmation and refreshes the live pages.
  - `docs/LAUNCH.md` gives the go-live order, including a ₦100 live payment test.
  - `docs/DNS_FOR_UNN_ICT.md` gives UNN ICT the DNS records and how to check them.
- Launch-day pages: with no issue published yet, the home page points to the Call for Papers, the archive says the first issue is in preparation, and subject pages say no articles yet, instead of showing empty filters.
- Accessibility: automated WCAG 2.2 AA scans of every public, author and admin page in light and dark mode, all passing.
  - Visible labels are now part of buttons' accessible names.
  - [TO CONFIRM] marks have stronger contrast.
  - The fees table can be scrolled with the keyboard.
  - The contact details are a valid definition list.
  - Heading order is fixed on Articles in Press.
- Performance (Lighthouse, mobile): public pages are 40–50% smaller and score 92–95 (simulated 4G) or 93–98 (applied throttling), with no layout shift.
  - Scroll reveals are CSS instead of JavaScript.
  - Weaves and cover lattices are cached SVG files.
  - The search index loads only when the palette opens.
  - Only Latin font files are preloaded.
  - Covers are rendered on the server.
- Security:
  - Every server action and API route validates its input with zod, and a test enforces that each action checks its input and its caller.
  - The admin page preview is sanitised.
  - Citation links are escaped.
  - `upgrade-insecure-requests` applies only when the site is on https.
- Fixes:
  - **Production build:** it failed whenever there were no issues or articles (it would have broken the first deploy after deleting the samples).
  - **Search:** robots.txt hid the author guidelines from search engines.
  - **First Super Admin:** `npm run admin:create` couldn't run.
  - **Stale content:** Supabase reads were held in an untagged 15-minute fetch cache that outlived publishing and builds.
  - **LCP:** a scroll-snap rail stopped Chrome measuring LCP on the home page.
  - **Favicon:** the site now has one.
- The brief's Framer Motion: its only use (scroll reveals) is now CSS, so the package was removed (see DECISIONS.md).
- Tests: accessibility scans, server-action and robots unit tests, handbook checks. 88 end-to-end, 285 unit and 38 database tests pass.

## [0.9.0] - Milestone 9: Reliability and operations

- System screen (Super Admin): database and storage health, queue size, failed jobs with retry and discard, scheduled jobs and their last result, off-site backups, email failures and suppressions, schema version. Audit log screen with filters.
- Notifications: a bell in the admin for new submissions, payments, failed payments, reviews, contact messages and reconciliation flags, shown to the roles that need them. Live through Supabase Realtime, with polling every minute as a fallback.
- Daily maintenance (`/api/cron/daily`): reminders to reviewers two days before a review is due and when overdue (once each), removal of uploads abandoned for over a day, expiry of untouched drafts, and alerts to the Super Admin about failed jobs, missing backups and the certificate's expiry date.
- Email: a signed Resend webhook records bounces and complaints and stops sending to those addresses.
- Backups: a weekly GitHub Actions workflow dumps the database and the file list, encrypts them and copies them to Google Drive and Supabase Storage, then reports to the System screen. Restore and rollback drills (`npm run db:restore-drill`, `npm run db:rollback-test`); every migration's rollback is tested in CI.
- Public read-only API at `/api/v1` (issues, categories, articles with filters and pages, one article by slug), CORS-open and versioned.
- Tracing with OpenTelemetry (Sentry when `SENTRY_DSN` is set), Vercel Analytics and Speed Insights on Vercel, retries for database deadlocks, and an admin screen that says plainly when the database can't be reached.
- Bulk PDF upload on the issue editor: drop several PDFs, each is matched to an article by name, three upload at a time.
- Finance: "Check with Paystack" re-verifies a pending payment on demand.
- Docs: `docs/ENGINEERING.md` (all 111 items, SLOs, measurements, costs), `docs/RUNBOOK.md` and `docs/POSTMORTEM_TEMPLATE.md`.
- Migration 1800: staff notifications, email suppressions, backup runs and the failed-payment event.
- Fixes: when the database was unreachable, the admin sent staff to the login page as if they were signed out.
- Tests: operations end-to-end tests, chaos tests for provider outages, webhook signature and concurrency unit tests, a query-count check, and 38 database checks.

## [0.8.0] - Milestone 8: Downloads, analytics and indexing

- Downloads: `/api/download/article/[id]` and `/api/download/issue/[id]` (PDF or Word) count the download, then redirect to the CDN under a clean name such as `JHTS_Vol1_No1_2027_Okafor.pdf`. Missing formats return 404 and their buttons stay hidden.
- Counting: one view or download per reader per article per day, keyed by a salted daily hash (no addresses or personal data stored); crawlers, link previews, scripts and headless browsers are not counted. Daily totals are rolled up by the scheduled job, which also keeps next months' partitions ready.
- In-page PDF reader (pdf.js): pages render as they come into view, with zoom, page jump, full screen and selectable text; pdf.js loads only when the reader is near.
- Analytics: views and downloads over 30 days, 90 days or 12 months (one count axis, views as a line and downloads as columns, crosshair tooltip, keyboard access, table view), most-read articles, submissions by status, acceptance rate, days to decision, and payments for finance staff.
- Indexing: sitemap.xml, robots.txt, RSS, generated Open Graph images for the journal, issues and articles (Fraunces and Instrument Sans), Crossref 5.3.1 deposit XML per issue with DOIs suggested from the Settings prefix (export only), and an OAI-PMH 2.0 endpoint with Dublin Core behind the `oai_pmh` flag.
- Fixes: saving Settings failed whenever a field (ISSN, DOI prefix) was empty; the reader would have rendered only its first two pages.
- Tests: indexing end-to-end tests (upload, reader, counted downloads, views, analytics, sitemap, RSS, OG images, Crossref, OAI-PMH), unit tests for file names, bot filtering, analytics series, Crossref XML and every OAI-PMH verb and error.

## [0.7.0] - Milestone 7: Finance

- Payments: every payment, waiver and refund with filters for date range (Lagos time), fee type, status and issue; totals overall, by month and by fee type; a card list on phones.
- Exports: the filtered ledger as CSV (UTF-8, Excel-safe, protected against spreadsheet formula injection) and as a landscape PDF report; the fund statement as PDF and CSV. Finance Officer and Super Admin only, rate-limited and written to the audit log.
- Refunds: recorded against a payment (amount, date, reason, Paystack refund reference), never more than was paid; a full refund marks the payment refunded.
- Reconciliation: a daily job compares the day's Paystack transactions with the journal's records and flags money missing on either side, different amounts and missed webhooks. Flags are emailed to finance staff and resolved with a note; any day can be re-checked, idempotently.
- Fund summary: collected, refunds and net, by year and by fee.
- Migration 1700: the payments ledger view, refund events, and a fix that let refunds update the payment's status under RLS.
- Tests: finance end-to-end tests (exports, refunds, reconciliation, role limits), seven more database checks (34), unit tests for totals, CSV and reconciliation rules.

## [0.6.0] - Milestone 6: Admin dashboard

- Admin shell: collapsible sidebar, breadcrumbs, Ctrl/⌘ + K quick actions, confirmation dialogs, toasts, unsaved-change warnings, edit-conflict messages, loading skeletons, dark mode and a TEST MODE banner.
- Overview: stat tiles (open submissions, acceptance rate, days to decision, fees), "needs attention" and recent activity.
- Submissions: search, type and subject filters, saved filters, a kanban board by status; detail page with reviewer invitations, overdue flags, cancel and extend, reviews with confidential comments, anonymous sharing of comments with the author, similarity percentage and plagiarism report, received and accepted dates, handling editor, and "Create article from submission".
- Reviewers: `/review/<id>` to accept or decline, download the anonymised manuscript, recommend, comment and upload a report. Invitation and review-received emails.
- Issues: by year and volume, create the next quarterly issue in one click, editorial (rich text), uploaded or generated cover, full-issue files, contents order, publish, schedule, unpublish, preview, bin and restore.
- Articles and Articles in Press: create, details, authors in order, PDF and DOCX with version history, full text with Word clean-up, move into an issue, publish, schedule, unpublish, preview, bin and restore. Book reviews with book details and cover.
- Categories (order, thread colour, archive), Call for Papers, pages and policies with live preview and version history, editorial board (groups, order, photos, terms), contact inbox, settings and feature flags.
- Migrations 1500 (editorial workflow functions) and 1600 (saved filters, reordering, In Press assignment, version rules, page history fix). Scheduled publishing runs with the job cron.
- Fixes: a 404 inside the site showed the header and footer twice; page saves failed on the history trigger; saving authors caused a false edit conflict.
- Tests: admin and reviewer end-to-end tests, more database checks (27), and unit tests for the Word clean-up, HTML-mode detection and list helpers.

## [0.5.0] - Milestone 5: Submissions and payments

- Five-step submission form: details (live word count, keyword chips), authors (add, reorder by drag or arrows, corresponding author), files (direct, signed uploads to Storage; type and 20 MB checks), declarations, review and submit. Drafts autosave server-side; creation is idempotent.
- Paystack review and publication fees: server-side initialisation, signed and re-verified webhooks applied idempotently in one transaction, a status page that polls, retries after failure, and stale pending payments expired.
- Receipt PDFs (stored privately) and branded emails (submission received, receipt, status changes, contact form), all through the job queue with retries and an email log.
- Author submission page: timeline, history and messages, fee payment, receipts, files, revised-manuscript upload, withdrawal, and the acceptance letter PDF once the publication fee is paid or waived.
- Editors: a first submissions list and detail page with workflow-checked status changes (optimistic locking), messages and internal notes, and fee waivers with a recorded reason.
- Migrations 1100 to 1400. A mock Paystack checkout for development and tests (refused in production).
- End-to-end tests: submit and pay, idempotent and signed webhooks, acceptance and publication fee with the letter, failed payment then waiver.

## [0.4.0] - Milestone 4: Accounts and roles

- Registration with email confirmation, sign-in, password reset and email change; optional Google sign-in behind a feature flag.
- Branded Supabase Auth email templates; links verified server-side at `/auth/confirm`.
- Rate limits on sign-in, sign-up and password reset; no account enumeration; safe post-login redirects.
- Author dashboard (`/account`): submissions with a status timeline, reviewer assignments, profile (name, affiliation, ORCID) and security.
- Invitations: Super Admins invite any role; editors invite reviewers. Role changes and deactivation with an audit trail; the last Super Admin is protected.
- Admin shell (`/admin`) with role-gated navigation; Users and roles page.
- Migrations 0900 (reviewers may submit) and 1000 (keep profile roles in step with auth app_metadata).
- End-to-end tests for every account flow against a real Supabase stack, using captured emails.
- Fix: the woven pattern on solid-coloured panels could fail to paint in Chrome when animated.

## [0.3.0] - Milestone 3: Public site

- All Issues archive grouped by year and volume, with a year and subject filter and a sticky year index.
- Articles in Press, Book Reviews, Browse by Subject and subject pages (filter by type and year).
- Search page and Postgres search function: weighted full-text search, highlighted matches, typo tolerance, filters by year, issue, subject, type and author, pagination.
- About, Aims and Scope, The Use of English Unit, Call for Papers (with countdown), Author Guidelines, Fees and Payment, Policies index and pages.
- Contact form saved to the database, with validation, honeypot, Cloudflare Turnstile and rate limiting.
- End-to-end tests for every public page, search and the contact form.

## [0.2.0] - Milestone 2: Design checkpoint

- Full home page: current issue feature, Articles in Press rail, subject tiles, most read, book reviews, why publish, Call for Papers countdown, editorial board strip.
- Issue pages with editorial, table of contents grouped by type, abstract disclosures and previous/next issue; `/issues/current`.
- Article pages: author block with affiliations, ORCID and corresponding author; metadata; abstract and keywords; Cite panel (APA 7th, MLA 9th, Chicago, BibTeX, .ris/.bib); share; counts; full text with table of contents, side notes and reading-comfort controls; related articles; Google Scholar, Dublin Core and JSON-LD metadata.
- Editorial Board page with the Editor-in-Chief featured and consultants in their own band.
- Citation and sanitiser unit tests; WCAG contrast check script; design self-review in docs/DESIGN_REVIEW.md.

## [0.1.0] - Milestone 1: Foundation

- Next.js 16 app with the JHTS design tokens, self-hosted Fraunces, Literata and Instrument Sans, and light and dark themes.
- `<Weave />` lattice and generated `<IssueCover />` components.
- Header with mega-menus, Cmd/Ctrl + K search palette, mobile full-screen menu; footer with weave band.
- Supabase migrations: content, submissions, in-site peer review (Reviewer role), payments, operations, RLS and storage policies; RLS smoke tests.
- Seed generator for categories, editorial board, pages and policies, settings and SAMPLE issues.
- Health, liveness and readiness endpoints; structured logging; optional Sentry; security headers.
- CI, Dockerfile and docker-compose, Dependabot.
