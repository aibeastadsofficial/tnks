import { NextResponse, type NextRequest } from "next/server";
import { randomBytes } from "node:crypto";

import { db } from "@/lib/db";
import {
  exchangeCodeForProfile,
  isOAuthProvider,
  providerConfig,
  redirectUri,
  resolveOrigin,
  STATE_COOKIE_NAME,
  verifyState,
} from "@/lib/oauth";
import { hashPassword, sessionCookieOptions, createSessionToken } from "@/lib/session";

export const dynamic = "force-dynamic";

/**
 * GET /api/auth/oauth/{google|facebook}/callback?code=&state=
 * Verifies the CSRF state, exchanges the code for the profile, upserts the
 * user by email (existing roles preserved, new accounts are CUSTOMERs with
 * an unguessable password) and signs them in with the hc_session cookie.
 */
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ provider: string }> }
) {
  const { provider } = await context.params;
  const origin = resolveOrigin(request);
  const home = new URL("/", request.url);

  if (!isOAuthProvider(provider)) {
    return NextResponse.redirect(home, { status: 302 });
  }

  const config = providerConfig(provider);
  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  const cookieState = request.cookies.get(STATE_COOKIE_NAME)?.value;

  if (!config || !code || !verifyState(cookieState, provider, state)) {
    return NextResponse.redirect(home, { status: 302 });
  }

  const profile = await exchangeCodeForProfile(
    provider,
    config,
    code,
    redirectUri(origin, provider)
  );
  if (!profile) {
    return NextResponse.redirect(home, { status: 302 });
  }

  try {
    const user = await db.user.upsert({
      where: { email: profile.email },
      update: { name: profile.name }, // keep role + password of existing users
      create: {
        name: profile.name,
        email: profile.email,
        phone: null,
        role: "CUSTOMER",
        passwordHash: hashPassword(randomBytes(24).toString("hex")),
      },
    });

    const response = NextResponse.redirect(home, { status: 302 });
    response.cookies.set("hc_session", createSessionToken(user.id), sessionCookieOptions());
    response.cookies.set(STATE_COOKIE_NAME, "", { ...sessionCookieOptions(0), httpOnly: true });
    return response;
  } catch (error) {
    console.error(`[oauth/${provider}] sign-in failed:`, error);
    return NextResponse.redirect(home, { status: 302 });
  }
}
