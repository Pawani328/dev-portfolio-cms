import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const sessionCookie = "portfolio_admin";
export const sessionMaxAge = 60 * 60 * 8;

function equal(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function verifyAdmin(password: unknown) {
  const secret = process.env.ADMIN_PASSWORD;
  return Boolean(secret && typeof password === "string" && equal(password, secret));
}

function signExpiry(expires: string) {
  const secret = process.env.ADMIN_PASSWORD;
  if (!secret) return undefined;
  return createHmac("sha256", secret).update(`portfolio-admin:${expires}`).digest("base64url");
}

export function createAdminSession() {
  const expires = String(Math.floor(Date.now() / 1000) + sessionMaxAge);
  return `${expires}.${signExpiry(expires)}`;
}

export async function hasAdminSession() {
  const value = (await cookies()).get(sessionCookie)?.value;
  if (!value) return false;

  const [expires, signature] = value.split(".");
  const expected = signExpiry(expires);
  return Boolean(
    expected && signature && /^\d+$/.test(expires) &&
    Number(expires) > Date.now() / 1000 && equal(expected, signature),
  );
}
