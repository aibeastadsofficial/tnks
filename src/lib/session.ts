/**
 * HomeCarey — server-only session + password library.
 *
 * • Passwords: node:crypto scrypt (`salt:hex` storage, timing-safe verification).
 * • Sessions: stateless signed cookie "hc_session" = base64url(payload) + "." + HMAC-SHA256(payload, secret).
 *
 * This module must only be imported from server code (API routes / server
 * components). It never runs in the browser.
 */
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

import { cookies } from "next/headers";
import type { User } from "@prisma/client";

import { db } from "@/lib/db";
import type { Role, SessionUser } from "@/lib/auth-types";

export const ROLE_VALUES = ["CUSTOMER", "STAFF", "ADMIN"] as const;

/** Name of the browser cookie carrying the session token. */
export const COOKIE_NAME = "hc_session";

/** Sessions live for 30 days. */
export const SESSION_MAX_AGE_SECONDS = 30 * 24 * 60 * 60;

function sessionSecret(): string {
  return process.env.AUTH_SECRET ?? "homecarey-dev-secret-change-me";
}

// ---------------------------------------------------------------------------
// Password hashing (scrypt)
// ---------------------------------------------------------------------------

const SCRYPT_KEY_LENGTH = 64;
const SCRYPT_SALT_LENGTH = 16;

/** Hashes a password as `salt:hex` (16-byte random salt, 64-byte derived key). */
export function hashPassword(password: string): string {
  const salt = randomBytes(SCRYPT_SALT_LENGTH);
  const key = scryptSync(password, salt, SCRYPT_KEY_LENGTH);
  return `${salt.toString("hex")}:${key.toString("hex")}`;
}

/** Constant-time password verification against a stored `salt:hex` hash. */
export function verifyPassword(password: string, stored: string): boolean {
  const separatorIndex = stored.indexOf(":");
  if (separatorIndex <= 0) return false;
  const saltHex = stored.slice(0, separatorIndex);
  const keyHex = stored.slice(separatorIndex + 1);
  if (!/^[0-9a-f]+$/i.test(saltHex) || !/^[0-9a-f]+$/i.test(keyHex)) return false;
  try {
    const salt = Buffer.from(saltHex, "hex");
    const expected = Buffer.from(keyHex, "hex");
    if (expected.length === 0) return false;
    const actual = scryptSync(password, salt, expected.length);
    return expected.length === actual.length && timingSafeEqual(expected, actual);
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------------------
// Signed cookie session tokens
// ---------------------------------------------------------------------------

interface SessionPayload {
  uid: string;
  iat: number;
}

function signPayload(payloadJson: string): string {
  return createHmac("sha256", sessionSecret()).update(payloadJson, "utf8").digest("base64url");
}

/** Builds a fresh session token for a user id. */
export function createSessionToken(userId: string): string {
  const payloadJson = JSON.stringify({ uid: userId, iat: Math.floor(Date.now() / 1000) });
  const encoded = Buffer.from(payloadJson, "utf8").toString("base64url");
  return `${encoded}.${signPayload(payloadJson)}`;
}

/** Verifies signature + expiry and returns the payload, or null on any failure. */
export function parseSessionToken(token: string | null | undefined): SessionPayload | null {
  if (typeof token !== "string" || token.length === 0) return null;
  const dotIndex = token.indexOf(".");
  if (dotIndex <= 0 || dotIndex === token.length - 1) return null;
  const encoded = token.slice(0, dotIndex);
  const signature = token.slice(dotIndex + 1);

  let payloadJson: string;
  try {
    payloadJson = Buffer.from(encoded, "base64url").toString("utf8");
  } catch {
    return null;
  }

  const expectedSignature = signPayload(payloadJson);
  const received = Buffer.from(signature, "utf8");
  const expected = Buffer.from(expectedSignature, "utf8");
  if (received.length !== expected.length || !timingSafeEqual(received, expected)) {
    return null;
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(payloadJson);
  } catch {
    return null;
  }
  if (typeof parsed !== "object" || parsed === null) return null;
  const { uid, iat } = parsed as { uid?: unknown; iat?: unknown };
  if (typeof uid !== "string" || uid.length === 0 || typeof iat !== "number") return null;

  const now = Math.floor(Date.now() / 1000);
  if (now - iat > SESSION_MAX_AGE_SECONDS) return null; // expired
  if (iat > now + 300) return null; // issued unreasonably far in the future

  return { uid, iat };
}

// ---------------------------------------------------------------------------
// Session user loading
// ---------------------------------------------------------------------------

function isRole(value: string): value is Role {
  return (ROLE_VALUES as readonly string[]).includes(value);
}

/** Maps a DB user row onto the shared SessionUser contract (ISO createdAt). */
export function toSessionUser(user: User): SessionUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: isRole(user.role) ? user.role : "CUSTOMER",
    createdAt: user.createdAt.toISOString(),
  };
}

/**
 * Reads + verifies the session cookie and loads the matching user.
 * Returns null on ANY failure (no cookie, bad signature, expired, user gone, …).
 */
export async function getSessionUser(): Promise<SessionUser | null> {
  try {
    const cookieStore = await cookies();
    const payload = parseSessionToken(cookieStore.get(COOKIE_NAME)?.value);
    if (!payload) return null;

    try {
      const user = await db.user.findUnique({ where: { id: payload.uid } });
      if (user) return toSessionUser(user);
    } catch {
      // DB offline or serverless cold start - check demo fallback
    }

    const { findDemoAccountById, toDemoSessionUser } = await import("@/lib/demo-auth");
    const demo = findDemoAccountById(payload.uid);
    if (demo) return toDemoSessionUser(demo);

    return null;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Cookie helpers (Route Handlers may mutate cookies)
// ---------------------------------------------------------------------------

export interface SessionCookieOptions {
  httpOnly: true;
  sameSite: "lax";
  path: "/";
  maxAge: number;
  secure: boolean;
}

/** Options for the Set-Cookie header carrying the session token. */
export function sessionCookieOptions(maxAgeSeconds: number = SESSION_MAX_AGE_SECONDS): SessionCookieOptions {
  return {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: maxAgeSeconds,
    secure: process.env.NODE_ENV === "production",
  };
}

/** Issues a session cookie for the given user (call inside a Route Handler). */
export async function setSessionCookie(userId: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, createSessionToken(userId), sessionCookieOptions());
}

/** Clears the session cookie (call inside a Route Handler). */
export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, "", sessionCookieOptions(0));
}
