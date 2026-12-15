# Sofala implementation

Status as of 15 December 2026. Scope: the Fuselage website and Sofala only.

## Product

Sofala is a tender-screening subscription for Fuselage: USD 30/month, up to 50 shared opportunities per calendar month, plus the agreed 1.75% success fee. An opportunity is counted once when first shared; amendments and additional documents update the same record.

## What is live

- The Fuselage website and private Sofala portal are live.
- Named portal accounts, manual tender uploads, private document downloads, upload email notifications, and the existing portal/report are present.
- The upload endpoint now normalizes source + tender reference, reuses the same record for amendments, preserves documents and review state, counts distinct shared records in Africa/Harare time, and blocks a new share after 50.
- The current quota check reads at most 1,000 Vercel Blob records and then writes separately. It fails closed on read errors but is not transactional, so it is suitable only for the current low-concurrency manual workflow. Migrate to Firestore transactions before automated sweeps, concurrent writers, or the record set approaches that limit.

## Tender source decision

PRAZ e-GP has no public API. Use an authorized PRAZ data feed when PRAZ provides one. Until then, keep manual portal uploads as the interim workflow. Do not automate requests to or parsing of PRAZ's public web pages. A licensed provider is an alternative only after its API and cost are approved.

When an authorized feed is available, collect source reference, title, procuring entity, category codes, publish/closing dates, documents, value/budget and delivery location. Filter by Fuselage's five supplier categories: SB003 boreholes, GC007 construction materials, GB003 butchery, GV002 produce, GG003 groceries. Rank Norton/Harare first, nearby provinces second and the rest of Zimbabwe third; do not exclude distant tenders solely by location.

## Target stack

- Next.js application: Firebase App Hosting on the Blaze plan.
- Tender records, versions, notification log and monthly share ledger: Firestore. Enforce the 50-opportunity limit and record creation in one transaction.
- Tender and screening documents: private Cloud Storage; signed-in portal downloads only.
- Compliance reminders and tender sweeps: Cloud Scheduler. Once a feed is approved, run four idempotent sweeps daily (every six hours) and one daily compliance job.
- Email: retain the verified Fuselage sending domain and current Resend templates; store credentials in Secret Manager.
- Billing: set a low budget alert before production traffic moves. Keep Vercel live as rollback until Firebase passes the production checks.

## Daily screening and alerts

For each eligible tender, retain the source record and explain the category, budget and location match. Produce a 25-word summary and a screening PDF. Check summary names, dates and numbers against source fields; if a check fails, use a plain factual template. Send one daily digest with new matches and PDFs. Send deadline reminders at 7 days, 48 hours and 24 hours before closing; suppress reminders after closing or after a bid decision ends follow-up. Log notification keys so retries do not send duplicates.

## One-week build sequence

1. Create the Fuselage Firebase project, billing alert, App Hosting target and secrets.
2. Migrate the Next.js service and private documents; preserve the current live deployment as rollback.
3. Add Firestore records and transactional monthly quota enforcement; migrate existing tender records and reconcile counts.
4. Keep manual uploads active. Add the authorized feed adapter only when the feed is granted; do not substitute public-page scraping.
5. Implement category/budget filtering, geographic priority, four idempotent sweeps, deadline handling, screening PDFs and the daily digest.
6. Verify sign-in, private file access, mail delivery, duplicate/amended records, 50th/51st opportunity behavior, deadline suppression, scheduler retries and rollback. Enable scheduled discovery only after the feed and transaction checks pass.

## Remaining launch gates

- Authorized PRAZ feed or an approved licensed data provider.
- Firebase project/billing setup and production secrets.
- Firestore migration and transactional quota enforcement.
- Confirm the signed agreement against the USD 30/month, 50-opportunity and 1.75% terms before billing begins.
- Complete end-to-end production verification before enabling sweeps or describing automated discovery as live.


## Agreement basis
The supplied 8 December agreement draft matches the USD 30/month subscription, 50 opportunities per calendar month (counted after upload and notification; amendments/re-shares do not count twice), and 1.75% success fee. The draft has blank commencement and signature details; verify these terms against the executed copy before billing.
