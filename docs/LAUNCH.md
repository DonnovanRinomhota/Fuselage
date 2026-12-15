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

## Signed agreement and team decisions (15 Dec 2026)
**Services agreement**, signed by Ernest Jolomos (SAS, 8 Dec) and Webster Tapiwanashe Chinyoka (Fuselage, 11 Dec). Copy shared by Jolo on Slack; not stored in this repo.
- Confirms the report: USD 30/month for up to 50 opportunities (3.2–3.3), no per-tender fee (3.4), 1.75% success fee (4.1).
- An opportunity counts once it's uploaded to Sofala and Fuselage is notified; updates and re-shares don't count again (3.6). The Sofala build must enforce this.
- Billing dates: subscription invoiced after each month, due on the 15th of the next month (8.2); success fee invoiced on award, due within 90 days of the award date (4.4);
  **website setup USD 250 due 30 days after launch** (5.2; site live 15 Dec 2026, so due 14 Jan 2027); **hosting and domain USD 65/year due on launch** (5.3).
- [ ] Gaps in the signed copy for Jolo: the commencement date (2.2) and both parties' full registered legal names and company numbers (clause 1) are still blank.

**Decisions on Slack**
- Jolo: PRAZ renewal parked for now. Two addresses: `enquiries@` and `tenders@fuselageresources.com` (free Porkbun forwarding to Webster's Outlook). Location pin -17.914083, 30.654026 (added to the site's Google data and as a map link).
- Mako: GA4 stays off until he sends the Measurement ID (no property access). No social or Google Business links until verified ones exist; no placeholders.
- Mako: GitHub write access for `mansmako` (granted 15 Dec). Hosting and tender-data decisions recorded in `docs/HOSTING.md` and `docs/SOFALA.md`.
- [ ] Agree with Mako who builds the Sofala/Firebase work, so it isn't written twice.

## Domain and email (15 Dec 2026)
- [x] Domain **fuselageresources.com** bought (Porkbun, Donnovan's account; registrant Fuselage Resources). `fuselage.com` was taken.
      **To do:** push it to a Spiritus/Fuselage Porkbun account later (Domain → Details → Push Domain; needs ID verification).
- [ ] `.co.zw`: Fuselage must apply via a local ZISPA registrar with a signed letter on letterhead (Jolo, asked on Slack 15 Dec). Point it at the same site when it arrives.
- [x] Resend account (drinomhota@spiritustec.com, separate from personal projects), domain verified (Ireland), DMARC `p=none` with reports to the Outlook inbox.
- [x] Vercel: `RESEND_API_KEY`, `EMAIL_FROM=Fuselage Resources <enquiries@fuselageresources.com>`, `SITE_URL=https://www.fuselageresources.com`.
- [x] Website on `www.fuselageresources.com`; the bare domain redirects to www (308). DNS at Porkbun: A `@` 216.198.79.1 and 64.29.17.1, CNAME `www` → Vercel.
- [x] Email chain tested end to end on the live site (15 Dec): auto-reply and team copy delivered, replies go to the right side.
- [x] Routing: all website and Sofala emails reach `fuselageresources@outlook.com`, which Webster checks (confirmed by Jolo, 15 Dec).
- [x] Switched to `enquiries@` (quotations, accounts, orders) and `tenders@` (tenders, tender uploads, compliance reminders), both forwarding to Outlook
      via Porkbun (15 Dec). Vercel routing settings point at them; the direct Outlook address stays as the code fallback.
      Porkbun's unused hosted-mail free trial expires 30 Dec; leave it unconfigured.
- [ ] Invite Mako to the Resend team (Settings → Team).

## SEO and AEO implementation pack (14 Dec 2026), status 15 Dec
Decisions (Donnovan, 15 Dec): roles only, no staff names, even in structured data; use the pack's homepage headline; full page structure; analytics built but off.
- [x] 11 indexable pages: `/`, `/procurement`, `/borehole-drilling`, `/construction-materials`, `/institutional-food-supply` (butchery, produce and groceries combined), 4 `/sectors/*`, `/about`, `/contact`.
- [x] Old addresses redirect permanently: `/how-we-work` → `/procurement`, `/services/*` → new pages.
- [x] Titles, H1s and meta descriptions from the pack (all titles ≤ 60, descriptions ≤ 155 characters); self-referencing canonical on every page.
- [x] One canonical host (www), no trailing slashes (`/about/` redirects to `/about`).
- [x] Site-wide LocalBusiness + WebSite JSON-LD (legal name, founding date, entity and PRAZ numbers, Mashonaland West). No `founder`/`employee` (no names decision).
- [x] Service JSON-LD on the three supply pages; FAQPage JSON-LD built from the same text as the visible questions.
- [x] "Also from Fuselage" links on supply pages; sector pages link to each supply page.
- [x] `robots.txt` allows OAI-SearchBot and PerplexityBot; `/portal` and `/api` blocked. Sitemap lists the 11 pages, updated each deploy.
- [x] WhatsApp links (prefilled) on supply pages, procurement, sectors and footer.
- [x] GA4 events coded: `generate_lead` (form sent), `whatsapp_click`, `phone_click`, `email_click`, with `division`. Never loads on `/portal`.
- [x] PRAZ number and 5 category codes on `/procurement`, kept in `praz` in `lib/site.ts` (`validUntil` to update yearly). Compliance tracker now has all 5 codes.
- [ ] **PRAZ certificates expire 31 Dec 2026.** Parked by Jolo for now. When renewed, update `praz.validUntil` in `lib/site.ts` and the dates in `lib/compliance.ts`.
- [ ] `NEXT_PUBLIC_GA4_ID`: off by Mako's decision until he sends the ID. Then set on Vercel and redeploy; mark `generate_lead` and `whatsapp_click` as key events.
- [x] Map pin for 5686 Knowe, Norton in `company.geo` (from Jolo).
- [ ] Google Business Profile, LinkedIn and Facebook URLs → `company.sameAs`, only once verified (Mako). No placeholders.
- [x] Search Console Domain property verified by DNS TXT at Porkbun, sitemap submitted, indexing requested for the 11 pages, imported into Bing Webmaster Tools (Donnovan, 15 Dec).
      To give Mako access: Search Console → Settings → Users and permissions → Add user.
- [ ] Rich Results Test and Schema.org validator on the live pages; PageSpeed Insights (mobile) on home and the three supply pages.
- [x] Site email: `enquiries@fuselageresources.com` (forwards to Webster's Outlook); tenders contact `tenders@fuselageresources.com`.
- Not built: a separate `/thank-you` page. The form confirms on the same page and sends `generate_lead` there instead.

## Mako's code review (11 Dec 2026), status 14 Dec
1. **Security**
   - [x] README no longer contains any login. Code has no default or shared login: with `PORTAL_USERS` unset nobody can sign in.
   - [x] Screening PDFs removed from the repo; served only to signed-in users from the private Blob store (`files/samples/`).
   - [x] History scanned: no API keys, Blob tokens or `.env` files were ever committed. Exposed: the 3 screening PDFs and the
         default preview password `sofala-preview` (no longer accepted by the code).
   - [x] `private-docs/` purged from Git history and force-pushed (14 Dec; verified 0 commits on GitHub). Anyone with an older clone must re-clone.
   - [x] GitHub repo made **private** (14 Dec).
   - [x] Vercel: `PORTAL_USERS` set (Donnovan, Mako, Ernest, Jerome, Zirah), demo login settings deleted. Session secret kept: old sessions are already invalid because accounts are checked on every request.
2. **Sofala**
   - [x] Named accounts replace the shared login (`PORTAL_USERS`, scrypt hashes, `scripts/portal-user.mjs`). Removing an account ends its sessions.
   - [ ] Database records, de-duplication, 50/month cap, sweeps, ranking, digest: plan and open questions in `docs/SOFALA.md`.
3. **Report**
   - [x] Already on USD 30/month for up to 50 and 1.75% success fee, no per-tender fee (pushed 11 Dec, commit 4cef90c).
   - [ ] Only the 7 Dec **draft** agreement is on Slack. Check the three numbers against the **signed** copy (Ernest/Mako).
4. **Website**
   - [x] Five-service selector: shows only the chosen service and carries it into the one enquiry form (`?service=`).
   - [x] Hosting cost/adapter check: `docs/HOSTING.md`.

## Call on 13 Dec 2026 (Mako, Ernest, Zirah, Jerome, Donnovan)
Website changes applied:
- [x] Positioning: "Unified procurement solutions" (Ernest); old "water, building materials and food" headline removed (Mako)
- [x] "What are you looking for?" dropdown: visitors only see the service they pick (Mako)
- [x] Payment added to step 3: "Order confirmation & payment", covering pay-after-delivery against a purchase order (Ernest, Mako)
- [x] Photos removed (looked AI-generated). Text-first until Fuselage supplies real job photos (Mako)
- [x] Team: no names or photos; role-based contacts (Director, Sales & Marketing, Operations) (Mako, Ernest)
- [x] Vision, mission and values removed; "Partner with us" section with clear buttons (Mako, Ernest)
- [x] Duplicate contact details removed; "Powered by Spiritus Agentic Solutions" in the footer (Mako)
- [x] Simple, plain design kept: no futuristic styling (Mako)
- [x] SEO/AEO: procurement keywords in metadata, structured data (LocalBusiness + FAQ), plain-language FAQ (Zirah, Ernest)
- [x] Past-clients strip scrolling right to left, hidden until filled (Ernest)

Waiting on:
- [ ] Ernest: past client list (`pastClients` in `lib/site.ts`) and SEO/AEO keywords (`keywords` in `lib/site.ts`). Confirm Fuselage may name each client.
- [ ] Zirah: new logo and brand identity, business cards, email signatures. Swap `public/img/logo.png` and colours in `app/globals.css` when ready.
- [ ] Fuselage: real photos of their work (optional).
- [ ] Donnovan: buy the domain; plan hosting with Jerome (see `docs/HOSTING.md`); share GCP access with Zirah.
- [ ] Jerome: security documentation (access management, data hosting) within 48h.

## Decisions needed before production (owner in brackets)
1. **Domain** (Mako / Fuselage) — pick the canonical domain. Huddle options: a `.co.zw`, a `.co.za`, or `fuselage.com`/`fuselageresources.com`. Register it **in Fuselage's name**; `.co.zw` needs a signed letter on Fuselage letterhead to a ZISPA registrar.
2. **Hosting within the USD 60–65/year budget** (Mako) — Vercel Hobby is non-commercial only; Vercel Pro is USD 20/month. Options:
   - Firebase Hosting: the static pages are free, but the API routes (enquiry emails, uploads, cron) need Cloud Functions on the pay-as-you-go Blaze plan (generous free tier, billing account required).
   - Cloudflare Workers free plan (commercial use allowed) via the OpenNext adapter; Blob storage → Cloudflare R2.
   - One Spiritus Vercel Pro seat (USD 20/month) shared across clients.
3. **Email sending** (Spiritus) — Resend account + verified sending domain (depends on 1), then set `RESEND_API_KEY` and `EMAIL_FROM`.
4. ~~**Company tenders inbox**~~ Done: `tenders@fuselageresources.com` → Webster's Outlook (15 Dec).
5. **Website content approver** (Fuselage) — approve contact details, service area, hours, claims, photos and consent for staff photos.
6. **Privacy reviewer** (Fuselage) — approve `/privacy`: data roles, the 2-year retention period, processors.
7. **Sofala access** (Fuselage) — name the authorised approver and three individual users; agree tender sources, required fields, alert recipients and the portal start date. Individual logins are issued only when the real workflow is live.

## Sofala build (next)
See `docs/SOFALA.md`.


## Decisions and current status (15 Dec 2026)

- Production is on `www.fuselageresources.com`; Vercel remains live during migration. Target hosting is Firebase App Hosting (Blaze), with Firestore, private Cloud Storage, Cloud Scheduler, and Secret Manager. Set a billing alert before moving traffic.
- PRAZ has no public API. Keep tender uploads manual until Fuselage obtains an authorized feed; do not automate public-page scraping. Use an approved licensed provider only if the API and cost are accepted. Full workflow and gates: `docs/SOFALA.md`.
- This branch now records the verified Norton map pin, deduplicates amended tender uploads, blocks new records above 50 in the Harare calendar month, fails closed on Blob read errors, and documents the current 1,000-record/non-transactional quota limitation.
- Remaining Mako inputs: GA4 Measurement ID or GA4 property access; Google Business Profile, LinkedIn and Facebook URLs (or confirmation no profiles exist). Search Console is verified (Donnovan, 15 Dec); add Mako as a user if he needs access.
- Remaining production work: GA4 ID activation; Firestore transactional quota migration before concurrent/automated sweeps; authorized tender source; Firebase project, billing and production secrets; fee terms confirmed against the signed agreement (8/11 Dec); production verification.

- Portal pages (dashboard, tenders, tender detail, report) now load with a warning if uploaded records can't be read, instead of failing;
  uploads stay fail-closed for the monthly cap (`lib/tenders.ts` `loadTenders`). Report warns not to invoice from incomplete counts.
- Merge rule: only merge a pull request once its Vercel preview is Ready. PR #1 was merged with a failing build on 15 Dec; fixed by f409123.
