import { NextResponse, type NextRequest } from "next/server";

import {
  consentUrl,
  isOAuthProvider,
  makeState,
  providerConfig,
  redirectUri,
  resolveOrigin,
  STATE_COOKIE_NAME,
  type OAuthProvider,
} from "@/lib/oauth";
import { sessionCookieOptions } from "@/lib/session";

export const dynamic = "force-dynamic";

/**
 * GET /api/auth/oauth/{google|facebook}
 * Starts the REAL OAuth flow: sets a signed CSRF state cookie and redirects
 * to the provider's actual sign-in page (accounts.google.com /
 * facebook.com). If the provider keys are not configured yet, a short
 * setup page is returned explaining exactly what to add — no silent
 * bounces, no demo accounts.
 */
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ provider: string }> }
) {
  const { provider } = await context.params;

  if (!isOAuthProvider(provider)) {
    return NextResponse.redirect(new URL("/", request.url), { status: 302 });
  }

  const config = providerConfig(provider);
  if (!config) {
    return new NextResponse(setupPage(provider, resolveOrigin(request)), {
      status: 200,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }

  const origin = resolveOrigin(request);
  const { state, cookieValue } = makeState(provider);

  const response = NextResponse.redirect(
    consentUrl(provider, config, redirectUri(origin, provider), state),
    { status: 302 }
  );
  response.cookies.set(STATE_COOKIE_NAME, cookieValue, {
    ...sessionCookieOptions(600),
    httpOnly: true,
  });
  return response;
}

/* ── Setup page (only shown while the provider keys are missing) ── */

function setupPage(provider: OAuthProvider, origin: string): string {
  const isGoogle = provider === "google";
  const providerName = isGoogle ? "Google" : "Facebook";
  const idVar = isGoogle ? "GOOGLE_CLIENT_ID" : "FACEBOOK_CLIENT_ID";
  const secretVar = isGoogle ? "GOOGLE_CLIENT_SECRET" : "FACEBOOK_CLIENT_SECRET";
  const redirect = redirectUri(origin, provider);

  const steps: { title: string; body: string }[] = [
    {
      title: `1 · Create OAuth credentials`,
      body: isGoogle
        ? "Open Google Cloud Console → APIs &amp; Services → Credentials → Create credentials → OAuth client ID (type: Web application)."
        : "Open developers.facebook.com → My Apps → Create App → Add product: Facebook Login.",
    },
    {
      title: `2 · Register the redirect URI`,
      body: `Paste this exact URI into the “Authorized redirect URIs” / “Valid OAuth Redirect URIs” field:`,
    },
    {
      title: `3 · Add the keys to .env and restart`,
      body: `Set ${idVar} and ${secretVar} in the project .env file, then restart the dev server. This button will then take you straight to the real ${providerName} sign-in.`,
    },
  ];

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Continue with ${providerName} — HomeCarey</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    background: #E6EEF8;
    color: #5A6B82;
    font-family: "Outfit", "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  }
  .card {
    width: 100%;
    max-width: 540px;
    background: #E6EEF8;
    border: 1px solid rgba(255, 255, 255, 0.72);
    border-radius: 28px;
    padding: 40px 36px;
    box-shadow: 12px 12px 26px #C8D4E6, -12px -12px 26px #FFFFFF;
  }
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: .16em;
    text-transform: uppercase;
    color: #8FA0B5;
  }
  .badge .dot { width: 8px; height: 8px; border-radius: 99px; background: #00A8E8; }
  h1 { margin-top: 14px; font-size: 24px; line-height: 1.25; letter-spacing: -.01em; color: #5A6B82; }
  p.lead { margin-top: 10px; font-size: 14px; line-height: 1.6; color: #8FA0B5; }
  ol { margin-top: 22px; list-style: none; display: flex; flex-direction: column; gap: 16px; }
  .step-title { font-size: 12px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: #5A6B82; }
  .step-body { margin-top: 5px; font-size: 13px; line-height: 1.6; color: #8FA0B5; }
  code.uri {
    display: block;
    margin-top: 8px;
    padding: 10px 14px;
    border-radius: 12px;
    background: #E6EEF8;
    box-shadow: inset 3px 3px 7px #C8D4E6, inset -3px -3px 7px #FFFFFF;
    font-family: ui-monospace, "SF Mono", Menlo, monospace;
    font-size: 12px;
    color: #5A6B82;
    word-break: break-all;
    user-select: all;
  }
  code.env {
    padding: 2px 7px;
    border-radius: 7px;
    background: #E6EEF8;
    box-shadow: inset 2px 2px 4px #C8D4E6, inset -2px -2px 4px #FFFFFF;
    font-family: ui-monospace, "SF Mono", Menlo, monospace;
    font-size: 12px;
    color: #5A6B82;
  }
  a.back {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-top: 26px;
    padding: 13px 26px;
    border-radius: 999px;
    background: linear-gradient(135deg, #8E44AD, #4A6CF7);
    color: #fff;
    box-shadow: 6px 6px 14px #C8D4E6, -6px -6px 14px #FFFFFF;
    font-size: 13px;
    font-weight: 600;
    text-decoration: none;
  }
  a.back:hover { opacity: .94; }
  .hint { margin-top: 14px; font-size: 11.5px; line-height: 1.6; color: #8FA0B5; }
</style>
</head>
<body>
  <main class="card">
    <span class="badge"><span class="dot"></span>HomeCarey · Sign-in setup</span>
    <h1>Continue with ${providerName} — one step away</h1>
    <p class="lead">
      This button uses the real ${providerName} sign-in (no demo accounts).
      To open <strong>accounts.${isGoogle ? "google" : "facebook"}.com</strong>,
      the site owner first registers this app with ${providerName}:
    </p>
    <ol>
      ${steps
        .map(
          (step) => `<li>
        <p class="step-title">${step.title}</p>
        <p class="step-body">${step.body}${
            step.title.startsWith("2")
              ? `<code class="uri">${redirect}</code>`
              : ""
          }</p>
      </li>`
        )
        .join("")}
    </ol>
    <a href="/" class="back">← Back to HomeCarey</a>
    <p class="hint">
      Full walkthrough in <span class="env">README-INSTALL.md</span> →
      “Sign in with Google / Facebook”. Email sign-in works right now —
      the demo accounts are listed on the sign-in card.
    </p>
  </main>
</body>
</html>`;
}
