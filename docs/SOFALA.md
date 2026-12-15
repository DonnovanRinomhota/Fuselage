# Sofala: tender discovery and bid drafting

Agreed in the huddle (10 Dec 2026) and the services agreement draft (clause 3).

## Pipeline
1. **Fetch** structured tender data from PRAZ e-GP (upload date, closing date, documents, category, procuring entity). Prefer the site's data endpoints over scraping pages.
2. **Sweep 3–4 times a day.** Tenders are often advertised for only 5–7 days.
3. **Filter** by Fuselage's five business units (PRAZ categories GC007, GG003, GB003 + 2 to confirm), budget, and a location priority:
   1. Norton / Harare (highest)
   2. Surrounding provinces
   3. Elsewhere (still shown, lowest priority — the client operates across provinces)
4. **Screen** each match: 25-word summary, bid / no-bid / decide, unknowns.
5. **Upload** to the portal and **notify**. An opportunity counts toward the 50/month cap once uploaded and notified; updates don't count twice (clauses 3.2–3.6).
6. **Daily digest email** with the screening document and a PDF per tender.

## PRAZ e-GP data source (investigated 11 Dec 2026)

There is **no public JSON API**. The data is on server-rendered pages that are stable and easy to parse:

- **Live bulletin board:** `https://egp.praz.org.zw/index?url=index&page=N&direction=BulletinBoardLive.id`
  20 tenders per page, ~34 pages (~680 live tenders). Each row has `data-label` cells:
  Tender Id, Control Number (= tender reference), Tender title, Required Supplier Categories Code
  (e.g. `GC007`, comma-separated), Category Name, Procuring Entity, Scope (Open/…), Publish Date, Closing Date
  (format `30-Nov-2026 03:40 PM`).
- **Tender detail:** `https://egp.praz.org.zw/Indexes/viewLiveTenderDetails/<TenderId>` with `<label>Field: </label>value` pairs:
  Status, Bid Validity Period, Tender Reference Number, Lot Type, **Approved Budget of the Contract**, Procurement Method,
  Class of Procurement (Goods/Works/Services), Funding Source, **Delivery/Project Location**, Required Supplier Categories,
  **Delivery Period**, Procuring Entity (+ address), lots (Item No., UNSPSC, Lot Name, Description, Quantity, Unit),
  Schedule of activity (Published/Closing/Last updated), Documents (Preview), Bid Form Fee, Tender Addendums, Number of Downloads.
- **Filtering:** match on supplier category codes (Fuselage, PRAZ supplier PR2534168516: SB003 borehole drilling, GC007 construction materials, GB003 butchery, GV002 fresh produce, GG003 groceries), then fetch detail pages
  only for matches (budget, location, quantities). ~34 list requests + a few detail requests per sweep.
- **TLS gotcha:** the server sends an incomplete certificate chain (missing *Sectigo Public Server Authentication CA DV R36*).
  Browsers cope; Node and curl don't. **Do not disable certificate checks.** Use the bundled intermediate
  `lib/certs/sectigo-dv-r36.pem` (SHA-256 `8C:54:C3:34:…:EF:22:E0`, chains to Sectigo Public Server Authentication Root R46)
  as an extra CA alongside Node's built-in roots.
- **Be polite:** identify the bot in the User-Agent, pace requests (~1/s), cache detail pages, and only re-fetch tenders whose
  "Date Last updated" changed.

## Scheduling (3–4 sweeps a day)
Vercel Hobby crons run at most **once a day**. Options: Vercel Pro (cron any frequency, part of the hosting decision in
`LAUNCH.md`), or a free scheduled GitHub Action that calls a protected `/api/sofala/sweep` endpoint 4× a day.

## Status
- [x] Portal: tender list, detail, screening view, uploads, recommendations, compliance, monthly report
- [x] Alert email endpoint `/api/sofala/notify` with de-duplication
- [x] e-GP data access: bulletin board + detail pages identified, TLS chain fixed (see above)
- [ ] Fetcher + parser (`lib/egp.ts`)
- [ ] Scheduled sweeps (Vercel cron) and de-duplication store
- [ ] Filtering rules and location priority
- [ ] Daily digest with PDFs
- [x] Individual user accounts (named, env-based; move to the database with company invitations later)

## Build plan (from Mako's review, 11 Dec)
| Requirement | Plan |
|---|---|
| Structured persistent records | Database table `tenders` (one row per tender) + `tender_versions` (each change) + `notifications` (sent log). Replaces JSON files in Blob. Files stay in private storage. |
| De-duplication | Unique key = source + tender reference (e.g. `praz-egp:ACZ-0593B-2026`). A re-listed or amended tender updates the same row and records a version. |
| 50/month cap | Count of tenders **shared** with Fuselage in the calendar month (Africa/Harare time), enforced in the same database transaction that marks one shared. Over the cap: held and listed for next month, not dropped silently. |
| Source | **Open question:** PRAZ e-GP has **no public API** (see above). Options: (a) ask PRAZ for an API or data feed; (b) a paid tender aggregator with an API, if Mako has one in mind; (c) read the public bulletin board politely (paced, identified, cached) until (a) or (b) exists. Mako's review says "no front-end scraping", so (c) needs his sign-off. |
| 3–4 sweeps/day | Cloud Scheduler (GCP) or Vercel Pro cron; see `docs/HOSTING.md`. Each sweep is idempotent: safe to run twice. |
| Filtering and ranking | Keep tenders matching Fuselage's PRAZ categories and scope; drop those over/under the budget band. Rank by geography: Norton/Harare → nearby (Mashonaland West/East/Central, Chegutu, Chitungwiza, Marondera) → rest of Zimbabwe. Distant provinces are ranked lower, never excluded. |
| Daily digest | One email a day with the new matches, each with the screening PDF attached and a 25-word summary. "Verified": the summary is generated from the tender record, then checked by code that every number, date and entity name in it appears in the source; failures fall back to a plain template sentence. |
| Idempotent, deadline-aware alerts | Every notification has a dedupe key (already supported by `/api/sofala/notify` via Resend idempotency) and is logged in `notifications`. Deadline reminders at 7 days, 48 hours and 24 hours before closing; none after the closing time or once a tender is no longer being pursued. |

**Decisions (Mako, 15 Dec 2026)**
- **Source:** first request an **authorised PRAZ e-GP data feed**. A licensed provider only once one is selected and approved.
  Until then, **manual imports** (staff add tenders in the portal). **Don't automate bulletin-board collection** without PRAZ permission or confirmed terms.
- **Database:** Firestore on Firebase App Hosting, with private Cloud Storage and Cloud Scheduler (see `docs/HOSTING.md`), migrated through staging.
- **Counting:** per the signed agreement (3.6), an opportunity counts when uploaded and notified; updates and re-shares don't count again.
- Who builds it: to be agreed between Donnovan and Mako.
