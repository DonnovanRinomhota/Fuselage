# Hosting check: Vercel vs Firebase App Hosting (14 Dec 2026)

Requested by Mako (review, 11 Dec). Prices checked 14 Dec 2026; confirm in the consoles before committing.

## What the app needs from a host
This is a **Next.js server app**, not a static site. These parts need a server:

| Part | Today (Vercel) | Firebase App Hosting replacement |
|---|---|---|
| Pages, server rendering, middleware (portal sign-in) | Vercel Functions | Cloud Run (App Hosting builds Next.js natively, no adapter) |
| `/api/enquiry`, `/api/portal/*`, `/api/sofala/notify` | Vercel Functions | Same routes on Cloud Run, no code change |
| Uploaded tender files + screening PDFs (`lib/store.ts`) | Vercel Blob, private store | **Cloud Storage** bucket (private). Rewrite `lib/store.ts` (about 80 lines) and copy existing files across |
| Daily compliance reminder (`vercel.json` cron) | Vercel Cron | **Cloud Scheduler** job calling `/api/cron/compliance` with the `CRON_SECRET` bearer token |
| 3–4 Sofala sweeps a day | Not possible on Hobby (1 cron/day) | 4 more Cloud Scheduler jobs, or one job running every 6 hours |
| Secrets (`PORTAL_USERS`, `PORTAL_SESSION_SECRET`, …) | Vercel env vars | `apphosting.yaml` + Cloud Secret Manager |
| Sofala records (planned database) | Neon Postgres (Marketplace) | Firestore, or Neon (works from anywhere) |

**Do not move to static Firebase Hosting.** `next export` drops every API route, the middleware and the cron, so enquiry
emails, uploads, sign-in and alerts would all stop working.

## Cost
- **Vercel Hobby** is free but non-commercial only. A paying client's production site needs **Vercel Pro (USD 20/month per seat)**, over the USD 65/year hosting budget unless one Spiritus seat is shared across clients.
- **Firebase App Hosting** requires the pay-as-you-go **Blaze** plan (billing account + card). No-cost allowances:
  Cloud Run 180k vCPU-seconds, 360k GiB-seconds and 2M requests a month; App Hosting outgoing bandwidth 10 GiB a month
  (then USD 0.15 cached / 0.20 uncached per GiB); Cloud Build 2,500 build-minutes.
  **Cloud Scheduler:** 3 free jobs per billing account, then USD 0.10 per job a month. Compliance + 4 sweeps = 5 jobs ≈ USD 0.20/month
  (or 2 jobs: compliance daily + sweep every 6 hours = free).
  Cloud Storage's always-free tier applies to **us-central1** only.
- **Expected for Fuselage's traffic:** within the free allowances, so roughly USD 0–2 a month. Set a **budget alert** (e.g. USD 5)
  on the billing account on day one, and cap `maxInstances` in `apphosting.yaml` (e.g. 2) so a traffic spike can't run up a bill.

## Recommendation
Firebase App Hosting fits the budget and the team's GCP direction (13 Dec call). Migration work, about 1 day:
1. Blaze project in Fuselage's (or Spiritus's) billing account, budget alert, region `us-central1`.
2. `apphosting.yaml` with env vars and Secret Manager references; `maxInstances: 2`.
3. Replace Vercel Blob in `lib/store.ts` with Cloud Storage; copy files.
4. Cloud Scheduler jobs for the compliance reminder and Sofala sweeps; remove `vercel.json` crons.
5. Point the domain at App Hosting; keep Vercel running until the new site passes the same checks.

## Decision (Mako, 15 Dec 2026)
- Target **Firebase App Hosting** for Sofala. Keep the current production site live and migrate **through staging first**.
- **Firestore** for tender records, **private Cloud Storage** for documents, **Cloud Scheduler** for sweeps.
- Budget alerts and instance limits from day one.
- **Don't enable paid billing or switch production** until the billing owner approves and the migration passes checks.
- Until then, production stays on Vercel (`www.fuselageresources.com`). Note: Vercel Hobby is non-commercial and blocks deploys of other people's commits to the private repo.
