/* ============================================================
   ADMIN AUTH — server only

   Single admin, no database:
   - ADMIN_PASSWORD_HASH  scrypt hash of the password (make one with `npm run admin:hash`)
   - ADMIN_SESSION_SECRET random string, 32+ characters, signs the session cookie
   If either is missing the admin panel stays locked (fails closed).
   ============================================================ */
import { createHmac, scrypt, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const SESSION_HOURS = 8;
const isProd = process.env.NODE_ENV === "production";
/* __Host- cookies must be Secure and path=/; browsers refuse them on plain http, so dev uses a plain name */
export const SESSION_COOKIE = isProd ? "__Host-admin_session" : "admin_session";

function secret(): string | null {
  const s = process.env.ADMIN_SESSION_SECRET;
  return s && s.length >= 32 ? s : null;
}

export function adminConfigured(): boolean {
  return Boolean(secret() && process.env.ADMIN_PASSWORD_HASH?.startsWith("scrypt$"));
}

function scryptAsync(password: string, salt: Buffer, keylen: number, N: number, r: number, p: number) {
  return new Promise<Buffer>((resolve, reject) =>
    scrypt(password, salt, keylen, { N, r, p, maxmem: 256 * N * r }, (err, key) => (err ? reject(err) : resolve(key))),
  );
}

/* Hash format: scrypt$N$r$p$<salt base64>$<hash base64> */
export async function verifyPassword(password: string): Promise<boolean> {
  const stored = process.env.ADMIN_PASSWORD_HASH;
  if (!stored || password.length === 0 || password.length > 256) return false;
  const [scheme, n, r, p, saltB64, hashB64] = stored.split("$");
  if (scheme !== "scrypt" || !saltB64 || !hashB64) return false;
  const expected = Buffer.from(hashB64, "base64");
  const actual = await scryptAsync(password, Buffer.from(saltB64, "base64"), expected.length, Number(n), Number(r), Number(p));
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

function sign(payload: string, key: string) {
  return createHmac("sha256", key).update(payload).digest("base64url");
}

export async function createSession() {
  const key = secret();
  if (!key) throw new Error("Admin is not configured");
  const expires = Date.now() + SESSION_HOURS * 3600_000;
  const payload = `admin.${expires}`;
  (await cookies()).set(SESSION_COOKIE, `${payload}.${sign(payload, key)}`, {
    httpOnly: true,
    secure: isProd,
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_HOURS * 3600,
  });
}

export async function destroySession() {
  (await cookies()).delete(SESSION_COOKIE);
}

/* Call at the top of every admin page AND every admin server action */
export async function isAdmin(): Promise<boolean> {
  const key = secret();
  if (!key) return false;
  const value = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!value) return false;
  const [role, expires, signature] = value.split(".");
  if (role !== "admin" || !expires || !signature) return false;
  const expected = Buffer.from(sign(`${role}.${expires}`, key));
  const given = Buffer.from(signature);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return false;
  return Number(expires) > Date.now();
}

/* ---------- Login rate limit: 5 failed tries per 15 minutes per IP ---------- */
const WINDOW_MS = 15 * 60_000;
const MAX_FAILURES = 5;
const failures = new Map<string, { count: number; resetAt: number }>();

export function loginBlocked(ip: string): boolean {
  const entry = failures.get(ip);
  if (!entry || entry.resetAt < Date.now()) return false;
  return entry.count >= MAX_FAILURES;
}

export function recordFailure(ip: string) {
  const now = Date.now();
  const entry = failures.get(ip);
  if (!entry || entry.resetAt < now) failures.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  else entry.count += 1;
  /* keep the map small */
  if (failures.size > 5000) for (const [k, v] of failures) if (v.resetAt < now) failures.delete(k);
}

export function clearFailures(ip: string) {
  failures.delete(ip);
}
