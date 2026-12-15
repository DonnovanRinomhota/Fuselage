#!/usr/bin/env node
/**
 * Manage named Sofala accounts. Keeps a local, git-ignored file (portal-users.local.json)
 * and prints the value to paste into the PORTAL_USERS environment variable on Vercel.
 *
 *   node scripts/portal-user.mjs add --name "Jane Moyo" --email jane@example.com --role owner
 *   node scripts/portal-user.mjs remove --email jane@example.com
 *   node scripts/portal-user.mjs list
 *
 * Choose a password instead of a random one (it never appears on screen or in your shell history):
 *   read -s -p "New password: " NEWPW; echo; export NEWPW
 *   node scripts/portal-user.mjs set-password --email jane@example.com
 *   unset NEWPW
 * Passwords must be at least 12 characters. Passwords don't expire; they work until replaced.
 *
 * Roles: owner (Fuselage director), reviewer, member, spiritus (Spiritus staff).
 * `add` generates a password and shows it ONCE. Give it to the person directly, not by email or Slack.
 */
import { scryptSync, randomBytes } from "crypto";
import { existsSync, readFileSync, writeFileSync } from "fs";

const FILE = "portal-users.local.json";
const ROLES = ["owner", "reviewer", "member", "spiritus"];
const [cmd, ...rest] = process.argv.slice(2);
const arg = (k) => { const i = rest.indexOf(`--${k}`); return i >= 0 ? rest[i + 1] : undefined; };
const load = () => (existsSync(FILE) ? JSON.parse(readFileSync(FILE, "utf8")) : []);
const save = (list) => {
  writeFileSync(FILE, JSON.stringify(list, null, 2) + "\n", { mode: 0o600 });
  console.log("\nPaste this as the value of PORTAL_USERS in Vercel (Settings → Environment Variables, type Sensitive), then redeploy:\n");
  console.log(JSON.stringify(list));
};
const hash = (pw) => {
  const salt = randomBytes(16);
  const key = scryptSync(pw, salt, 32, { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 });
  return `scrypt:${salt.toString("base64")}:${key.toString("base64")}`;
};

if (cmd === "add") {
  const name = arg("name"), email = arg("email")?.trim().toLowerCase(), role = arg("role") || "member", company = arg("company") || "Fuselage Resources";
  if (!name || !email || !email.includes("@")) { console.error('Usage: add --name "Full Name" --email someone@example.com --role owner|reviewer|member|spiritus'); process.exit(1); }
  if (!ROLES.includes(role)) { console.error(`Role must be one of: ${ROLES.join(", ")}`); process.exit(1); }
  const password = randomBytes(12).toString("base64url");
  const list = load().filter((a) => a.email !== email);
  list.push({ email, name, role, company, hash: hash(password) });
  console.log(`\nAccount for ${name} <${email}> (${role}).\nPassword (shown once): ${password}`);
  save(list);
} else if (cmd === "set-password") {
  const email = arg("email")?.trim().toLowerCase();
  const password = process.env.NEWPW || "";
  const list = load();
  const account = list.find((a) => a.email === email);
  if (!account) { console.error(`No account for ${email}. Create it first with: add --name ... --email ${email}`); process.exit(1); }
  if (password.length < 12) { console.error("Set NEWPW first (at least 12 characters). See the top of this file."); process.exit(1); }
  account.hash = hash(password);
  console.log(`Password changed for ${account.name} <${email}>. The old password stops working once the new value is deployed.`);
  save(list);
} else if (cmd === "remove") {
  const email = arg("email")?.trim().toLowerCase();
  const list = load(); const next = list.filter((a) => a.email !== email);
  if (next.length === list.length) { console.error(`No account for ${email}`); process.exit(1); }
  console.log(`Removed ${email}. They are signed out once the new value is deployed.`);
  save(next);
} else if (cmd === "list") {
  for (const a of load()) console.log(`${a.email}\t${a.role}\t${a.name}`);
} else {
  console.error("Commands: add, set-password, remove, list. See the top of this file.");
  process.exit(1);
}
