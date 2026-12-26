import { createHash, createHmac, timingSafeEqual } from "node:crypto";

/* Admin login for the plan editor.
   The only secret is ADMIN_PASSWORD, set by Manjunath in Vercel's environment variables.
   Sessions are signed with a key derived from it, so changing the password logs everyone out. */

export const SESSION_COOKIE = "plan_admin";
export const SESSION_DAYS = 7;

const sha = (s: string) => createHash("sha256").update(s).digest();

function signingKey(): Buffer | null {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return null;
  return sha(`plan-admin-session|${pw}`);
}

export function adminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD);
}

export function passwordMatches(input: unknown): boolean {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw || typeof input !== "string" || !input) return false;
  return timingSafeEqual(sha(input), sha(pw));
}

function sign(payload: string, key: Buffer): string {
  return createHmac("sha256", key).update(payload).digest("base64url");
}

export function createSession(now: number = Date.now()): string {
  const key = signingKey();
  if (!key) throw new Error("ADMIN_PASSWORD is not set");
  const exp = String(now + SESSION_DAYS * 24 * 3600 * 1000);
  return `${exp}.${sign(exp, key)}`;
}

export function verifySession(value: string | undefined, now: number = Date.now()): boolean {
  const key = signingKey();
  if (!key || !value) return false;
  const [exp, sig] = value.split(".");
  if (!exp || !sig || !/^\d+$/.test(exp)) return false;
  const expected = Buffer.from(sign(exp, key));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return false;
  return Number(exp) > now;
}
