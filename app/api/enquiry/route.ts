import { NextResponse } from "next/server";
import { sendEmail, splitList, isEmail } from "@/lib/email";
import { enquiryAutoReply, enquiryInternal, type Enquiry } from "@/lib/email-templates";
import { divisions, enquiryTypes, team } from "@/lib/site";

export const runtime = "nodejs";

const ROUTES: Record<string, string | undefined> = {
  director: process.env.TENDERS_INBOX_EMAIL || process.env.ROUTE_TENDERS_EMAIL,
  sales: process.env.ROUTE_QUOTES_EMAIL,
  operations: process.env.ROUTE_ORDERS_EMAIL,
};
const FALLBACK = "fuselageresources@outlook.com";

// Light per-instance throttle: at most 5 SENT requests per connection per 10 minutes.
// Only requests that pass validation count, so someone fixing a field isn't locked out.
// Swap for Vercel firewall rate limiting in production.
const hits = new Map<string, number[]>();
const recentHits = (ip: string) => (hits.get(ip) || []).filter((t) => Date.now() - t < 10 * 60_000);
const throttled = (ip: string) => recentHits(ip).length >= 5;
const recordHit = (ip: string) => hits.set(ip, [...recentHits(ip), Date.now()]);

const clean = (v: unknown, max = 200) => String(v ?? "").trim().slice(0, max);

/**
 * Accepts JSON (the form's JavaScript) or a normal form POST (fallback when JavaScript doesn't run, QAT W7).
 * Form posts get a 303 redirect back to /contact carrying only the reference or an error code, never personal details.
 */
export async function POST(req: Request) {
  const isForm = !(req.headers.get("content-type") || "").includes("application/json");
  const body: Record<string, unknown> | null = isForm
    ? await req.formData().then((f) => Object.fromEntries(f.entries())).catch(() => null)
    : ((await req.json().catch(() => null)) as Record<string, unknown> | null);

  const back = (params: Record<string, string>) =>
    NextResponse.redirect(new URL(`/contact?${new URLSearchParams(params)}#enquiry`, req.url), 303);
  const fail = (status: number, errors: Record<string, string>, code: string) =>
    isForm
      ? back({ error: code, ...(body?.type ? { type: String(body.type).slice(0, 20) } : {}), ...(body?.service ? { service: String(body.service).slice(0, 40) } : {}) })
      : NextResponse.json({ errors }, { status });
  const ok = (reference: string, routedTo?: string) =>
    isForm ? back({ sent: reference }) : NextResponse.json({ reference, ...(routedTo ? { routedTo } : {}) });

  if (!body) return fail(400, { form: "The request was empty. Fill in the form and send it again." }, "empty");

  // Honeypot: bots fill hidden fields. Pretend success so they don't retry.
  if (clean(body.website)) return ok("FR-000000-0000");

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (throttled(ip)) {
    return fail(429, { form: "Too many requests from this connection. Wait ten minutes, or call us." }, "busy");
  }

  const typeDef = enquiryTypes.find((t) => t.value === body.type) ?? enquiryTypes[0];
  const division = divisions.find((d) => d.slug === body.service);
  const owner = team[typeDef.owner];

  const e: Enquiry = {
    reference: makeReference(),
    type: typeDef.value,
    typeLabel: typeDef.label.replace(/^(A|An) /, "").replace(/^./, (c) => c.toUpperCase()),
    service: division?.short ?? "Something else",
    name: clean(body.name, 120),
    organisation: clean(body.organisation, 160) || undefined,
    email: clean(body.email, 200).toLowerCase(),
    phone: clean(body.phone, 40),
    location: clean(body.location, 200) || undefined,
    neededBy: clean(body.needed_by, 20) || undefined,
    message: clean(body.message, 5000),
    ownerWho: owner.who,
    ownerRole: owner.role,
  };

  const errors: Record<string, string> = {};
  if (!e.name) errors.name = "Enter your name.";
  if (!isEmail(e.email)) errors.email = "Enter an email address like name@example.com.";
  if (e.phone.replace(/\D/g, "").length < 9) errors.phone = "Enter a phone or WhatsApp number, including the area code.";
  if (e.message.length < 10) errors.message = "Add a little more detail (at least 10 characters): items, quantities, or the tender number.";
  if (Object.keys(errors).length) return fail(422, errors, "invalid");
  recordHit(ip);

  const routeTo = ROUTES[typeDef.owner] || FALLBACK;
  const internal = enquiryInternal(e);
  const reply = enquiryAutoReply(e);

  const [toTeam, toCustomer] = await Promise.all([
    sendEmail({
      to: [routeTo],
      cc: splitList(process.env.ENQUIRY_CC),
      replyTo: e.email,
      ...internal,
      idempotencyKey: `enquiry-team-${e.reference}`,
      tags: [{ name: "kind", value: "enquiry" }, { name: "type", value: e.type }],
    }),
    sendEmail({
      to: [e.email],
      replyTo: routeTo,
      ...reply,
      idempotencyKey: `enquiry-ack-${e.reference}`,
      tags: [{ name: "kind", value: "enquiry-ack" }],
    }),
  ]);

  if (!toTeam.ok) {
    console.error("[enquiry] team email failed", e.reference, toTeam.error);
    return fail(502, { form: "Your request couldn't be delivered to our team. Call +263 773 239 084 or email fuselageresources@outlook.com." }, "delivery");
  }
  if (!toCustomer.ok) console.warn("[enquiry] auto-reply failed", e.reference, toCustomer.error);

  return ok(e.reference, owner.role);
}

function makeReference() {
  const d = new Date();
  const ymd = `${String(d.getUTCFullYear()).slice(2)}${String(d.getUTCMonth() + 1).padStart(2, "0")}${String(d.getUTCDate()).padStart(2, "0")}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `FR-${ymd}-${rand}`;
}
