import { SignJWT, jwtVerify } from "jose";
import { NextRequest } from "next/server";

export const SESSION_COOKIE = "session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 أيام

function getSecret() {
  if (!process.env.AUTH_SECRET) throw new Error("AUTH_SECRET is not set");
  return new TextEncoder().encode(process.env.AUTH_SECRET);
}

export async function signSession(ownerId: string) {
  return new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(ownerId)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE}s`)
    .sign(getSecret());
}

export async function verifySession(token?: string) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getSecret());
    return payload.sub ? { ownerId: payload.sub } : null;
  } catch {
    return null; // منتهي أو مزوّر
  }
}

// للاستعمال بالـ routes المحمية: بترجع الجلسة أو null
export async function requireAdmin(request: NextRequest) {
  return verifySession(request.cookies.get(SESSION_COOKIE)?.value);
}