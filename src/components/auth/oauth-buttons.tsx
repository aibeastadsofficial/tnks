"use client";

/**
 * HomeCarey — "Continue with Google / Facebook" buttons.
 *
 * REAL FLOW ONLY: clicking navigates straight to
 * /api/auth/oauth/{provider}, which redirects to the provider's REAL
 * sign-in page (accounts.google.com / facebook.com) and back with a
 * signed session. If the provider keys are not configured yet, the
 * route shows a setup page explaining exactly which env vars to add —
 * no demo accounts, no pickers.
 */
export type OAuthProviderId = "google" | "facebook";

/* ── Brand icons ───────────────────────────────────────────────── */

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3.02h3.86c2.26-2.09 3.56-5.17 3.56-8.89Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3.02c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.13A11.99 11.99 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.27A7.16 7.16 0 0 1 4.89 12c0-.79.14-1.55.38-2.27V6.6H1.29a11.99 11.99 0 0 0 0 10.8l3.98-3.13Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.69 1.29 6.6l3.98 3.13C6.22 6.86 8.87 4.75 12 4.75Z"
      />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#1877F2"
        d="M24 12a12 12 0 1 0-13.88 11.85v-8.38H7.08V12h3.04V9.36c0-3 1.79-4.67 4.53-4.67 1.31 0 2.68.24 2.68.24v2.95h-1.51c-1.49 0-1.95.92-1.95 1.87V12h3.32l-.53 3.47h-2.79v8.38A12 12 0 0 0 24 12Z"
      />
      <path
        fill="#FFFFFF"
        d="m16.67 15.47.53-3.47h-3.32v-2.25c0-.95.46-1.87 1.95-1.87h1.51V4.93s-1.37-.24-2.68-.24c-2.74 0-4.53 1.67-4.53 4.67V12H7.08v3.47h3.04v8.38a12.1 12.1 0 0 0 3.71 0v-8.38h2.84Z"
      />
    </svg>
  );
}

/* ── Component ─────────────────────────────────────────────────── */

export function OAuthButtons({
  className,
  label = "or continue with",
}: {
  className?: string;
  label?: string | null;
}) {
  const start = (provider: OAuthProviderId) => {
    /* Straight to the provider's real sign-in page. */
    window.location.href = `/api/auth/oauth/${provider}`;
  };

  return (
    <div className={className}>
      {label !== null ? (
        <div className="flex items-center gap-3" aria-hidden="true">
          <span className="h-px flex-1 bg-line" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-off-blue/60">
            {label}
          </span>
          <span className="h-px flex-1 bg-line" />
        </div>
      ) : null}

      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => start("google")}
          aria-label="Continue with Google"
          className="glass-chip hover-lift flex h-11 w-full items-center justify-center gap-2 rounded-full text-[13px] font-semibold text-ink"
        >
          <GoogleIcon className="size-4" />
          Google
        </button>
        <button
          type="button"
          onClick={() => start("facebook")}
          aria-label="Continue with Facebook"
          className="glass-chip hover-lift flex h-11 w-full items-center justify-center gap-2 rounded-full text-[13px] font-semibold text-ink"
        >
          <FacebookIcon className="size-4" />
          Facebook
        </button>
      </div>
    </div>
  );
}
