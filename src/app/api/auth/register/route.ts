import type { NextRequest } from "next/server";

import { db } from "@/lib/db";
import { firstIssueMessage, normalizeEmail, registerSchema } from "@/lib/api-validation";
import { hashPassword, setSessionCookie, toSessionUser } from "@/lib/session";

export const dynamic = "force-dynamic";

const DB_ERROR = "Unable to create your account right now. Please try again.";

/**
 * POST /api/auth/register
 * Creates a CUSTOMER account (role is never taken from the client) and signs
 * the user in by issuing the session cookie.
 */
export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Please send a valid JSON body." }, { status: 400 });
  }

  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ ok: false, error: firstIssueMessage(parsed.error) }, { status: 400 });
  }

  const email = normalizeEmail(parsed.data.email);
  const phone = parsed.data.phone ?? null;

  try {
    const existing = await db.user.findUnique({ where: { email }, select: { id: true } });
    if (existing) {
      return Response.json(
        { ok: false, error: "An account with this email already exists." },
        { status: 409 },
      );
    }

    const user = await db.user.create({
      data: {
        name: parsed.data.name,
        email,
        phone,
        passwordHash: hashPassword(parsed.data.password),
        role: "CUSTOMER", // never trust the client for roles
      },
    });

    await setSessionCookie(user.id);
    return Response.json({ ok: true, user: toSessionUser(user) }, { status: 201 });
  } catch (error) {
    console.error("[api/auth/register] failed:", error);
    return Response.json({ ok: false, error: DB_ERROR }, { status: 500 });
  }
}
