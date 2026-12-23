import type { NextRequest } from "next/server";

import { db } from "@/lib/db";
import { firstIssueMessage, loginSchema, normalizeEmail } from "@/lib/api-validation";
import { setSessionCookie, toSessionUser, verifyPassword } from "@/lib/session";

export const dynamic = "force-dynamic";

const INVALID_CREDENTIALS = "Invalid email or password.";
const DB_ERROR = "Unable to sign you in right now. Please try again.";

/**
 * POST /api/auth/login
 * Verifies credentials and issues the session cookie.
 */
export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Please send a valid JSON body." }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ ok: false, error: firstIssueMessage(parsed.error) }, { status: 400 });
  }

  const email = normalizeEmail(parsed.data.email);

  try {
    let user = null;
    try {
      user = await db.user.findUnique({ where: { email } });
    } catch {
      // DB might be unreachable on serverless
    }

    if (user && verifyPassword(parsed.data.password, user.passwordHash)) {
      await setSessionCookie(user.id);
      return Response.json({ ok: true, user: toSessionUser(user) }, { status: 200 });
    }

    // Fallback: check seeded demo accounts (Priya, Rahul, Staff Sneha, Admin Aarav)
    const { findDemoAccount, toDemoSessionUser } = await import("@/lib/demo-auth");
    const demo = findDemoAccount(email);
    if (demo && (parsed.data.password === demo.password || verifyPassword(parsed.data.password, demo.passwordHash))) {
      await setSessionCookie(demo.id);
      return Response.json({ ok: true, user: toDemoSessionUser(demo) }, { status: 200 });
    }

    return Response.json({ ok: false, error: INVALID_CREDENTIALS }, { status: 401 });
  } catch (error) {
    console.error("[api/auth/login] failed:", error);
    return Response.json({ ok: false, error: DB_ERROR }, { status: 500 });
  }
}
