import { clearSessionCookie } from "@/lib/session";

export const dynamic = "force-dynamic";

/**
 * POST /api/auth/logout
 * Clears the session cookie.
 */
export async function POST() {
  try {
    await clearSessionCookie();
  } catch (error) {
    console.error("[api/auth/logout] failed to clear cookie:", error);
  }
  return Response.json({ ok: true }, { status: 200 });
}
