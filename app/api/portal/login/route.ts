import { NextResponse } from "next/server";
import { createSession, cookieOptions, SESSION_COOKIE } from "@/lib/session";
import { verifyLogin } from "@/lib/accounts";

export const runtime = "nodejs";

/**
 * Sign-in for named Sofala accounts (PORTAL_USERS, see lib/accounts-list.ts).
 * There is no shared or default login: with PORTAL_USERS unset, nobody can sign in.
 */
export async function POST(req: Request) {
  const form = await req.formData();
  const email = String(form.get("email") || "").trim().toLowerCase();
  const password = String(form.get("password") || "");
  const next = String(form.get("next") || "/portal");
  const safeNext = next.startsWith("/portal") && !next.startsWith("//") ? next : "/portal";

  const base = new URL(req.url);
  const account = email && password ? await verifyLogin(email, password) : null;
  if (!account) {
    const url = new URL("/portal/login", base);
    url.searchParams.set("error", "1");
    if (safeNext !== "/portal") url.searchParams.set("next", safeNext);
    return NextResponse.redirect(url, 303);
  }

  const token = await createSession({ email: account.email, name: account.name, company: account.company, role: account.role });
  const res = NextResponse.redirect(new URL(safeNext, base), 303);
  res.cookies.set(SESSION_COOKIE, token, cookieOptions);
  return res;
}
