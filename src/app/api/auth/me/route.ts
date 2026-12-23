import { getSessionUser } from "@/lib/session";

export const dynamic = "force-dynamic";

/**
 * GET /api/auth/me
 * Returns the signed-in user (or null) for the current session cookie.
 */
export async function GET() {
  const user = await getSessionUser();
  return Response.json({ ok: true, user }, { status: 200 });
}
