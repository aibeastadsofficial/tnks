/**
 * HomeCarey — server-only OAuth 2.0 helpers (Google + Facebook).
 *
 * REAL FLOW (when credentials are configured in .env):
 *   1. GET /api/auth/oauth/{provider}          → 302 to the provider consent screen
 *   2. provider redirects back to /api/auth/oauth/{provider}/callback?code&state
 *   3. code is exchanged for an access token, the profile is fetched, the user
 *      is upserted by email (role preserved for existing accounts, CUSTOMER
 *      for new ones) and the hc_session cookie is issued → 302 to "/"
 *
 * When credentials are NOT configured, /api/auth/providers reports the
 * providers as "demo" and the sign-in card offers a sandbox account chooser
 * instead (see src/components/auth/oauth-buttons.tsx).
 *
 * Env:
 *   GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET
 *   FACEBOOK_CLIENT_ID / FACEBOOK_CLIENT_SECRET
 *   APP_ORIGIN (optional override for building redirect URIs behind proxies)
 */
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import type { NextRequest } from "next/server";

import type { User } from "@prisma/client";

export type OAuthProvider = "google" | "facebook";

export const OAUTH_PROVIDERS: readonly OAuthProvider[] = ["google", "facebook"];

export function isOAuthProvider(value: string): value is OAuthProvider {
  return (OAUTH_PROVIDERS as readonly string[]).includes(value);
}

export interface ProviderConfig {
  clientId: string;
  clientSecret: string;
}

/** Reads the provider credentials from env (empty strings → not configured). */
export function providerConfig(provider: OAuthProvider): ProviderConfig | null {
  const clientId =
    provider === "google"
      ? process.env.GOOGLE_CLIENT_ID ?? ""
      : process.env.FACEBOOK_CLIENT_ID ?? "";
  const clientSecret =
    provider === "google"
      ? process.env.GOOGLE_CLIENT_SECRET ?? ""
      : process.env.FACEBOOK_CLIENT_SECRET ?? "";
  if (!clientId || !clientSecret) return null;
  return { clientId, clientSecret };
}

/** Which providers are usable right now (surfaced to the sign-in card). */
export function providerStatus(): Record<OAuthProvider, boolean> {
  return {
    google: providerConfig("google") !== null,
    facebook: providerConfig("facebook") !== null,
  };
}

/* ── Origin / redirect URI ─────────────────────────────────────── */

/** Public origin of this deployment (APP_ORIGIN wins, else proxy headers). */
export function resolveOrigin(request: NextRequest): string {
  const configured = process.env.APP_ORIGIN;
  if (configured) return configured.replace(/\/+$/, "");
  const proto =
    request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() ?? "http";
  const host =
    request.headers.get("x-forwarded-host")?.split(",")[0]?.trim() ??
    request.headers.get("host") ??
    "localhost:3000";
  return `${proto}://${host}`;
}

export function redirectUri(origin: string, provider: OAuthProvider): string {
  return `${origin}/api/auth/oauth/${provider}/callback`;
}

/* ── CSRF state (signed, provider-bound) ──────────────────────── */

const STATE_COOKIE = "hc_oauth_state";

function stateSecret(): string {
  return process.env.AUTH_SECRET ?? "homecarey-dev-secret-change-me";
}

function signState(state: string, provider: OAuthProvider): string {
  return createHmac("sha256", stateSecret())
    .update(`${provider}:${state}`)
    .digest("base64url");
}

/** Random state + the Set-Cookie value that pins it to this provider. */
export function makeState(provider: OAuthProvider): { state: string; cookieValue: string } {
  const state = randomBytes(16).toString("hex");
  return { state, cookieValue: `${provider}.${state}.${signState(state, provider)}` };
}

/** Verifies the ?state param against the hc_oauth_state cookie. */
export function verifyState(
  cookieValue: string | undefined,
  provider: OAuthProvider,
  state: string | null
): boolean {
  if (!cookieValue || !state) return false;
  const [boundProvider, boundState, signature] = cookieValue.split(".");
  if (boundProvider !== provider || !boundState || !signature) return false;
  if (boundState.length !== 32 || !/^[0-9a-f]+$/.test(boundState)) return false;
  const expected = Buffer.from(signState(boundState, provider), "utf8");
  const received = Buffer.from(signature, "utf8");
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) {
    return false;
  }
  return boundState === state;
}

export const STATE_COOKIE_NAME = STATE_COOKIE;

/* ── Provider endpoints ────────────────────────────────────────── */

export function consentUrl(
  provider: OAuthProvider,
  config: ProviderConfig,
  redirect: string,
  state: string
): string {
  const params = new URLSearchParams({
    client_id: config.clientId,
    redirect_uri: redirect,
    state,
  });
  if (provider === "google") {
    params.set("response_type", "code");
    params.set("scope", "openid email profile");
    params.set("prompt", "select_account");
    return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
  }
  params.set("scope", "email,public_profile");
  return `https://www.facebook.com/v19.0/dialog/oauth?${params.toString()}`;
}

export interface OAuthProfile {
  email: string;
  name: string;
}

/** Exchanges the auth code for a token, then fetches the user profile. */
export async function exchangeCodeForProfile(
  provider: OAuthProvider,
  config: ProviderConfig,
  code: string,
  redirect: string
): Promise<OAuthProfile | null> {
  try {
    let accessToken: string;

    if (provider === "google") {
      const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          code,
          client_id: config.clientId,
          client_secret: config.clientSecret,
          redirect_uri: redirect,
          grant_type: "authorization_code",
        }),
      });
      if (!tokenResponse.ok) return null;
      const token = (await tokenResponse.json()) as { access_token?: string };
      if (!token.access_token) return null;
      accessToken = token.access_token;
    } else {
      const tokenResponse = await fetch(
        `https://graph.facebook.com/v19.0/oauth/access_token?${new URLSearchParams({
          code,
          client_id: config.clientId,
          client_secret: config.clientSecret,
          redirect_uri: redirect,
        }).toString()}`
      );
      if (!tokenResponse.ok) return null;
      const token = (await tokenResponse.json()) as { access_token?: string };
      if (!token.access_token) return null;
      accessToken = token.access_token;
    }

    const profileResponse =
      provider === "google"
        ? await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
            headers: { Authorization: `Bearer ${accessToken}` },
          })
        : await fetch(
            `https://graph.facebook.com/me?${new URLSearchParams({
              fields: "id,name,email",
              access_token: accessToken,
            }).toString()}`
          );
    if (!profileResponse.ok) return null;
    const profile = (await profileResponse.json()) as {
      email?: string;
      name?: string;
    };
    if (!profile.email) return null;

    return {
      email: profile.email.toLowerCase(),
      name: profile.name?.trim() || profile.email.split("@")[0],
    };
  } catch {
    return null;
  }
}

/* ── User upsert ───────────────────────────────────────────────── */

export interface UpsertResult {
  user: User;
  created: boolean;
}

/**
 * Finds the user by email (preserving their role) or creates a CUSTOMER.
 * OAuth-created accounts get an unguessable password hash, so they can only
 * be signed into through this OAuth flow.
 */
export function upsertFieldsFor(profile: OAuthProfile): {
  name: string;
  email: string;
  phone: null;
  role: "CUSTOMER";
} {
  return { name: profile.name, email: profile.email, phone: null, role: "CUSTOMER" };
}
