# Launch checklist: Fuselage website + Sofala

Status as of 11 Dec 2026. Source: Mako's position (#fuselage, 10 Dec), huddle notes (10 Dec), services agreement draft (8 Dec).
Tick items in a commit when done so the whole team can see progress.

## Done in code
- [x] Five-service website with service selector (`/?service=borehole-drilling` etc.)
- [x] Enquiry routing: tenders → Webster, quotes and new accounts → Darleen, orders → Janet
- [x] `/robots.txt` and `/sitemap.xml` (portal and API excluded from search engines)
- [x] Privacy notice (`/privacy`) and notice on the request form — **draft, needs reviewer sign-off**
- [x] Demo sign-in removed from the public site; team reaches the portal at `/portal`
- [x] Portal report uses agreement terms: USD 30/month, up to 50 opportunities, 1.75% success fee
- [x] Compliance reminders (daily cron) and tender uploads to the tenders inbox

## Decisions needed before production (owner in brackets)
1. **Domain** (Mako / Fuselage) — pick the canonical domain. Huddle options: a `.co.zw`, a `.co.za`, or `fuselage.com`/`fuselageresources.com`. Register it **in Fuselage's name**; `.co.zw` needs a signed letter on Fuselage letterhead to a ZISPA registrar.
2. **Hosting within the USD 60–65/year budget** (Mako) — Vercel Hobby is non-commercial only; Vercel Pro is USD 20/month. Options:
   - Firebase Hosting: the static pages are free, but the API routes (enquiry emails, uploads, cron) need Cloud Functions on the pay-as-you-go Blaze plan (generous free tier, billing account required).
   - Cloudflare Workers free plan (commercial use allowed) via the OpenNext adapter; Blob storage → Cloudflare R2.
   - One Spiritus Vercel Pro seat (USD 20/month) shared across clients.
3. **Email sending** (Spiritus) — Resend account + verified sending domain (depends on 1), then set `RESEND_API_KEY` and `EMAIL_FROM`.
4. **Company tenders inbox** (Fuselage) — confirm the address; set `TENDERS_INBOX_EMAIL`.
5. **Website content approver** (Fuselage) — approve contact details, service area, hours, claims, photos and consent for staff photos.
6. **Privacy reviewer** (Fuselage) — approve `/privacy`: data roles, the 2-year retention period, processors.
7. **Sofala access** (Fuselage) — name the authorised approver and three individual users; agree tender sources, required fields, alert recipients and the portal start date. Individual logins are issued only when the real workflow is live.

## Sofala build (next)
See `docs/SOFALA.md`.
