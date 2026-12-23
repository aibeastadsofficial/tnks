import type { NextRequest } from "next/server";

import { db } from "@/lib/db";
import { contactSchema, firstIssueMessage } from "@/lib/api-validation";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Please send a valid JSON body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ ok: false, error: firstIssueMessage(parsed.error) }, { status: 400 });
  }
  const { name, email, message, kind } = parsed.data;

  try {
    await db.enquiry.create({ data: { name, email, message, kind } });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("[api/contact] failed to save enquiry:", error);
    return Response.json(
      { ok: false, error: "Unable to send your message right now. Please try again." },
      { status: 500 },
    );
  }
}
