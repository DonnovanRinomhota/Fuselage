# Fuselage Resources website + Sofala portal (draft v0.1)

> **Working on this repo?** Check and update [`docs/WORKLOG.md`](docs/WORKLOG.md) (who is on what, and a line per push) so nobody duplicates work.

Next.js 15 site for Fuselage Resources (Norton, Zimbabwe), built by Spiritus Agentic Solutions.
**Status: draft for client review.** Content comes from the Fuselage company profile; nothing has been agreed with Webster yet.

## What's in it

| Area | Routes | Notes |
| --- | --- | --- |
| Public website | `/`, `/services/[slug]`, `/about`, `/how-we-work`, `/contact`, `/privacy` | Five services with a service selector (`/?service=…`), leadership, procurement process, quote form, privacy notice, `robots.txt`, `sitemap.xml` |
| Enquiry emails | `POST /api/enquiry` | Routes by request type: tenders → Webster, quotes/new accounts → Darleen, orders/deliveries → Janet. Sends the team email (reply-to = customer) and an auto-reply with a reference number (e.g. `FR-261125-7KQ2`) |
| Sofala portal (preview) | `/portal`, `/portal/tenders`, `/portal/tenders/[id]`, `/portal/inbox`, `/portal/settings`, `/portal/emails` | Signed-cookie login, dashboard, tender search/filters, detail with match reasons + document checklist, inbox, notification settings. **Real tenders** (team screenings + Government Gazette 13 Nov 2026) in `lib/sofala-sample.ts`; bid states are demo |
| Tender uploads | `/portal/tenders/new`, `POST /api/portal/upload`, `POST /api/portal/tenders`, `GET /api/portal/files` | Staff upload tender + screening documents (PDF/Word/Excel/ZIP/images, 25 MB each). Files go to a **private** Vercel Blob store (direct browser upload, so large PDFs work), the tender appears in the list, and the documents are emailed as attachments to `TENDERS_INBOX_EMAIL` (company tenders inbox). Downloads require sign-in |
| Proposal features | `/portal/compliance`, `/portal/report`, `GET /api/cron/compliance` | Bid / no-bid recommendation on every screened tender; compliance tracker (PRAZ, ZIMRA, NSSA) with reminder emails 60/30/14/7/3/1 days before expiry via a daily Vercel cron; monthly report with tenders screened × USD 2.50, opportunities pursued, bids, contracts won and 5% commission (printable) |
| Sofala alert emails | `POST /api/sofala/notify` | For the Sofala agent (n8n or worker) to call. Events: `new_match`, `deadline`, `input_needed`, `draft_ready`, `tender_changed`, `failure`, `digest`. Bearer-secret auth, payload validation, `dedupeKey` → Resend idempotency (no duplicate alerts on retry) |

Requirement IDs from *Sofala Business Requirements v0.4* that this covers in shell form: FR15, FR18–FR19 (partial), FR27–FR30 (UI only), FR04 (match reasons / unknowns shown).

## Tech stack

- **Next.js 15** (App Router, TypeScript), React 19, plain CSS (`app/globals.css`), Archivo font via Fontsource
- **Hosting:** Vercel (project `fuselage`), daily cron in `vercel.json`
- **Storage:** Vercel Blob, private store `fuselage-tender-docs` (Cape Town)
- **Email:** Resend REST API (`lib/email.ts`); falls back to `.outbox/` files locally
- **Auth (preview):** signed cookie with `jose` (`lib/session.ts`); individual accounts come with Sofala go-live

Project status and open decisions: [`docs/LAUNCH.md`](docs/LAUNCH.md). Sofala plan: [`docs/SOFALA.md`](docs/SOFALA.md).

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev                  # http://localhost:3000
```

Without `RESEND_API_KEY`, emails are written to `.outbox/*.html` instead of being sent. Open them in a browser, or view every template at `/portal/emails`.

Portal sign-in uses **named accounts** only (no shared or default login). Accounts live in the `PORTAL_USERS` environment variable as scrypt password hashes:

```bash
node scripts/portal-user.mjs add --name "Full Name" --email person@example.com --role owner   # prints a one-time password
node scripts/portal-user.mjs remove --email person@example.com                                # signs them out after redeploy

# Choose a password instead (hidden while typing, kept out of shell history), at least 12 characters:
read -s -p "New password: " NEWPW; echo; export NEWPW
node scripts/portal-user.mjs set-password --email person@example.com
unset NEWPW
```

Passwords don't expire. Self-service "change my password" in the portal comes with the Sofala database.

Paste the printed value into `PORTAL_USERS` on Vercel and redeploy. Never commit `portal-users.local.json`, passwords or client documents. Screening PDFs live in the private Blob store under `files/samples/` (see `scripts/upload-sample-docs.mjs`), not in this repo.

### Example: send a Sofala alert

```bash
curl -X POST https://<site>/api/sofala/notify \
  -H "Authorization: Bearer $SOFALA_NOTIFY_SECRET" -H "Content-Type: application/json" \
  -d '{
    "event": "new_match",
    "to": ["webster@example.com"],
    "recipientName": "Webster",
    "dedupeKey": "match:ACZ-0593B-2026:v1",
    "tender": { "id": "acz-0593b-2026", "reference": "ACZ-0593B-2026",
                "title": "Borehole siting, drilling and capacity test services", "buyer": "ACZ",
                "closes": "2026-12-04T10:00:00+02:00",
                "reasons": ["Borehole drilling is a current capability"], "unknowns": ["Published value"] }
  }'
# → {"status":"sent","id":"…","via":"resend"}   (502 + {"status":"failed"} on provider error)
```

## Deploy (Vercel)

1. Push this folder to a GitHub repo under the Spiritus org and import it in Vercel.
2. Set the env vars from `.env.example` (generate secrets with `openssl rand -base64 32`).
3. Verify the sending domain in Resend (adds SPF/DKIM DNS records), then set `EMAIL_FROM` on that domain.
4. Point the `.co.zw` domain at Vercel.

## Before production

- **Client sign-off.** Mako (19 Nov): don't build without talking to the client. This draft is for that conversation.
- **Sofala accounts in a database.** Named accounts exist (PORTAL_USERS). Next: move them, with company invitations and roles (FR25), into the database together with tender records (see docs/SOFALA.md).
- **Notification settings** need saving (per user), plus quiet hours and a daily cap enforced in the agent before it calls `/api/sofala/notify`.
- **Photos.** The division photos and leadership portraits are extracted from the company profile PDF. Confirm Fuselage owns them or supply originals.
- **Rate limiting.** `/api/enquiry` has a light per-instance throttle plus a honeypot. Add a Vercel firewall rule for production.
- **Certificates.** All PRAZ categories, ZIMRA and NSSA expire 31 Dec 2026. The portal shows this as a sample notice.

## Domain & hosting cost estimate (for Jolo)

Prices checked 25 Nov 2026; confirm at checkout.

| Item | Option | Cost |
| --- | --- | --- |
| `.co.zw` domain | Prices vary widely by registrar: ~$6 to ~$140 first year, ~$23 to ~$177 renewal (domainoffer.net comparison). A local ZISPA-accredited registrar is often cheapest. | **≈ $10–60 / year** typical |
| Hosting | Vercel **Pro** ($20/month per member, includes $20 usage credit). The free Hobby plan is non-commercial only, so it can't host a client site. | **$20 / month** |
| Hosting (cheaper alternative) | Netlify or Cloudflare free tiers allow commercial use but need small adapter changes for Next.js API routes | $0–19 / month |
| Transactional email | Resend Free: 3,000 emails/month, 100/day, 1 domain. Pro: $20/month for 50,000. | **$0** at launch |
| Business mailboxes (optional) | e.g. `webster@fuselage.co.zw` via Google Workspace / Microsoft 365 / Zoho | ~$1–7 per user / month |

**Estimated running cost: about $20–25/month plus the domain.** Using a free host instead: about $1–5/month.
