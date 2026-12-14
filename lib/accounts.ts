import { scrypt, timingSafeEqual } from "crypto";
import { findAccount, type Account } from "./accounts-list";

// Must match scripts/portal-user.mjs
const N = 16384, R = 8, P = 1, KEYLEN = 32;
// Used when the email is unknown, so a wrong email takes as long as a wrong password.
const DUMMY = "scrypt:AAAAAAAAAAAAAAAAAAAAAA==:AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=";

function derive(password: string, salt: Buffer) {
  return new Promise<Buffer>((resolve, reject) =>
    scrypt(password, salt, KEYLEN, { N, r: R, p: P, maxmem: 64 * 1024 * 1024 }, (err, key) => (err ? reject(err) : resolve(key))),
  );
}

/** Returns the account if the email and password match, otherwise null. */
export async function verifyLogin(email: string, password: string): Promise<Account | null> {
  const account = findAccount(email);
  const [, saltB64, keyB64] = (account?.hash ?? DUMMY).split(":");
  const expected = Buffer.from(keyB64 || "", "base64");
  const actual = await derive(password, Buffer.from(saltB64 || "", "base64"));
  const ok = expected.length === actual.length && timingSafeEqual(expected, actual);
  return ok && account ? account : null;
}
