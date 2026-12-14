/**
 * Named Sofala accounts, configured in the PORTAL_USERS environment variable (JSON array).
 * Each entry: { "email", "name", "role", "company", "hash" }. Passwords are never stored, only scrypt hashes.
 * Create and remove entries with `node scripts/portal-user.mjs` (see README).
 *
 * This file has no Node-only imports so the middleware can use it to check that a signed-in
 * account still exists: removing someone from PORTAL_USERS signs them out on their next request.
 */
export type Role = "owner" | "reviewer" | "member" | "spiritus";
export type Account = { email: string; name: string; role: Role; company: string; hash: string };

const ROLES: Role[] = ["owner", "reviewer", "member", "spiritus"];

export function accounts(): Account[] {
  const raw = process.env.PORTAL_USERS;
  if (!raw) return [];
  try {
    const list = JSON.parse(raw);
    if (!Array.isArray(list)) return [];
    return list
      .filter((a) => a && typeof a.email === "string" && typeof a.hash === "string" && a.hash.startsWith("scrypt:") && ROLES.includes(a.role))
      .map((a) => ({ email: a.email.trim().toLowerCase(), name: String(a.name || a.email), role: a.role, company: String(a.company || "Fuselage Resources"), hash: a.hash }));
  } catch {
    console.error("[accounts] PORTAL_USERS is not valid JSON");
    return [];
  }
}

export function findAccount(email: string) {
  const e = email.trim().toLowerCase();
  return accounts().find((a) => a.email === e) ?? null;
}
