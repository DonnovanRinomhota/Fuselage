# Work log

Shared record of **who is working on what** and **what each push changed**, so Donnovan, Mako and anyone else on
Fuselage don't build the same thing twice. Detailed decisions live in `docs/LAUNCH.md`, `docs/SOFALA.md` and `docs/HOSTING.md`;
this file is the short index.

## How we work
1. **Before starting**, check "In progress" below. If it's free, add a row with your name, the branch and the date, and push that first
   (or say it in #fuselage). If someone else has it, talk to them before touching it.
2. **Work on a branch** (`<name>/<topic>`), not on `main`. Open a pull request into `main`.
3. **Merge only when the Vercel preview for the PR is Ready** (green check on GitHub). A failing preview means `main` will fail too.
4. **Every push to `main` adds a line to the log below** (date, who, what changed, what's left), and moves the "In progress" row
   to done or updates it. The pull request template has this as a checkbox.
5. Settings that live outside the repo (Vercel environment variables, Porkbun DNS and forwards, Resend, Search Console, Bing)
   are recorded here too when they change, because nobody can see them from the code.

## In progress

| What | Who | Branch / where | Since | Status |
|---|---|---|---|---|
| PRAZ e-GP data-feed request letter (draft written 17 Dec, Claude doc) | Jolo (owner) | Claude doc, to send from Fuselage | 17 Dec | On hold until Jolo picks it up |
| Firebase staging prep (`apphosting.yaml`, instance limits, Cloud Storage and Scheduler swaps). No billing or project changes. | Donnovan | not started | 15 Dec | Waiting for Mako to confirm he isn't on it |
| Firestore records with transactional 50/month count (replaces Blob JSON) | Mako | `codex/fuselage-implementation` (Blob dedup + cap merged in PR #1) | 15 Dec | Paused (Mako on a break) |
| GA4 Measurement ID; verified Google Business / LinkedIn / Facebook links | Mako | Vercel env / `lib/site.ts` | 15 Dec | Waiting on Mako |
| Past-client list and keywords | Ernest | `lib/site.ts` (`pastClients`, `keywords`) | 13 Dec | Waiting on Ernest |
| QAT re-run after the 17 Dec fixes; production upload test (S6) | Mako (QAT), Donnovan (upload) | live site | 17 Dec | Ready for re-test |
| `.co.zw` domain: buy or not | Ernest / Donnovan | Slack | 15 Dec | Waiting on Ernest's answer |

## Log (newest first)

### 22 Dec 2026
- **Donnovan:** homepage logo strip for the organisations Webster has supplied (Ernest, #fuselage 22 Dec). Logos only, Spiritus first, now moving right to left in a seamless loop (changed 22 Dec at Donnovan's request), pauses on hover, and a still row for visitors who turn motion off. Files go in `public/img/clients/` under the names in `pastClients` (`lib/site.ts`). A logo appears only once its file exists. Strip moved below the FAQs and shown straight away with the Spiritus logo (22 Dec). Logos added from Donnovan's files: Ministry of Local Government, ZIMDEF (newer blue logo), ZESA, Mpilo Central Hospital, Chiredzi Town Council. Concession District Hospital: no logo yet.

### 17 Dec 2026
- **Donnovan:** removed the PRAZ registration block from `/procurement`, as Mako asked (17 Dec: "not for the public to see"). The supplier number, category codes and certificate expiry are no longer on any public page, in the schema, or in the tender FAQ. The site now says only "PRAZ-registered". The details stay in `lib/site.ts` for internal use.
- **Donnovan:** PRAZ data-feed letter drafted; on hold, Jolo to own and send it.
- **Donnovan:** applied Zirah's brand guide (16 Dec) to the website and Sofala.
  - **Logo:** new primary horizontal logo in the header (`public/img/logo.png`), and a white version in the footer and on the Sofala sign-in (`logo-white.png`).
  - **Icons:** the F&R mark is now the browser icon (`app/icon.png`), the phone icon (`app/apple-icon.png`) and the schema logo (`logo-mark.png`).
  - **Colours:** Midnight Navy #0B2347, Steel Blue #34658E, Frost #F2F5F8 and Gunmetal #282F37. The guide prints Frost as "#F2F25F8" (one character too many). We used #F2F5F8, which matches its swatch; Zirah to confirm.
  - **Type:** Archivo Black for titles and Aptos for headings and body. Aptos isn't licensed as a web font, so it's used where installed, falling back to Segoe UI or Roboto.
  - Gold, red and green remain only for focus rings and warning, error and success states, not as brand colours.
- **Donnovan:** fixes from Mako's 15 Dec QAT (6/14, "not ready"):
  - S1: the inbox and alerts are worked out from the real tender list and today's date. Closed tenders no longer raise alerts, and a past tender that wasn't approved shows as Closed.
  - S2: "Needs you" also lists in-profile tenders closing within 3 days that still need a bid/no-bid decision.
  - S3: the "hourly checks" and "watches PRAZ" wording is gone. The site now says tenders are added manually until an authorised PRAZ feed is in place.
  - S4: open tenders without the bid document show an "Incomplete" banner naming what's missing.
  - S5: the report cites the signed agreement (8 and 11 Dec).
  - W6: the 404 page links back to Home, Services, Procurement and Quotation.
  - W7: the enquiry form posts properly without JavaScript (`method="post"`), and `/api/enquiry` accepts form posts and redirects to `/contact` with the reference or an error. No personal details go in the URL.
- **QAT notes:**
  - W8 was verified live on 15 Dec (real enquiry → team email + auto-reply). Spam controls are the honeypot and the 5-per-10-minutes rate limit.
  - S6: signed-out file access returns 401 (checked 14 Dec). An upload on production is still to be tested.

### 15 Dec 2026
- **Donnovan:** shared work log and PR checklist added (this file, `.github/pull_request_template.md`).
- **Donnovan:** Search Console verified (DNS TXT at Porkbun), sitemap submitted, 11 pages sent for indexing, Bing imported from Search Console. **Mako added as a Search Console user.**
- **Donnovan:** portal pages show a warning instead of failing when uploaded tender records can't be read; uploads stay fail-closed for the cap (`lib/tenders.ts`). Docs synced on top of PR #1. (31dd7d9)
- **Donnovan:** fixed the build on `main` after PR #1 was merged with a failing preview (`record` possibly null in `lib/store.ts`). (f409123, 83faef2)
- **Mako:** PR #1: verified Norton map pin in the schema, tender list fails closed on storage errors, uploads de-duplicated by source + reference with documents and review state kept, 50 distinct opportunities per Harare calendar month enforced, LAUNCH/SOFALA docs. (c5be337 … c3474fc)
- **Donnovan:** `enquiries@` and `tenders@fuselageresources.com` shown on the site; map pin and map links; signed agreement recorded (USD 30/month up to 50, no per-tender fee, 1.75% success fee). **Vercel:** `ROUTE_QUOTES_EMAIL` and `ROUTE_ORDERS_EMAIL` → enquiries@, `ROUTE_TENDERS_EMAIL` and `TENDERS_INBOX_EMAIL` → tenders@. **Porkbun:** both forward to fuselageresources@outlook.com (Webster). (608266b)
- **Donnovan:** `set-password` command for Sofala accounts (ba8b4e7); enquiry form rate limit counts only sent requests (6eff099).
- **Donnovan:** SEO and AEO pack: 11 pages, structured data, WhatsApp links, GA4 built but off (a2ad0aa). Domain `fuselageresources.com` live on Vercel; Resend verified; website emails tested end to end.
- **Mako (Slack decisions):** Firebase App Hosting via staging (Firestore, private Cloud Storage, Cloud Scheduler), no paid billing until approved; request an authorised PRAZ feed, manual imports until then, no automated bulletin-board collection; GA4 off; no placeholder social links.

### 14 Dec 2026
- **Donnovan:** security fixes from Mako's 11 Dec review: named Sofala accounts (`PORTAL_USERS`), no default login, screening PDFs out of the repo and Git history, private file storage; hosting cost check (11d349a).
- **Donnovan:** website feedback from the 13 Dec call: positioning, service selector, payment step, no photos or staff names, Partner with us, FAQ (fd92344).

### Earlier
- 11 Dec: launch fixes, service selector, PRAZ data-source research (7999b4a).
- 26 Nov: real tenders, uploads to the tenders inbox, private storage; bid/no-bid advice, compliance tracker, monthly report (3834827, def836d).
- 25 Nov: first website and Sofala portal preview (212e27e).
