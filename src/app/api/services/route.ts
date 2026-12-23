import { getServices } from "@/lib/services";

export const dynamic = "force-dynamic";

export async function GET() {
  const services = await getServices();
  return Response.json({ ok: true, services });
}
