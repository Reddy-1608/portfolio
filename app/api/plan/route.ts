import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/lib/plan/auth";
import { getPlan, savePlan, storageConfigured } from "@/lib/plan/store";
import { validatePlan } from "@/lib/plan/validate";

const noStore = { "Cache-Control": "no-store" };

export async function GET() {
  return Response.json(await getPlan(), { headers: noStore });
}

export async function PUT(request: NextRequest) {
  const jar = await cookies();
  if (!verifySession(jar.get(SESSION_COOKIE)?.value)) return Response.json({ error: "Please log in again." }, { status: 401, headers: noStore });
  if (request.headers.get("x-plan-admin") !== "1") return Response.json({ error: "Bad request." }, { status: 400, headers: noStore });
  if (!storageConfigured()) return Response.json({ error: "Storage is not set up yet." }, { status: 503, headers: noStore });
  const body = await request.json().catch(() => null);
  const checked = validatePlan(body);
  if (!checked.ok) return Response.json({ error: checked.error }, { status: 400, headers: noStore });
  await savePlan(checked.plan);
  return Response.json(checked.plan, { headers: noStore });
}
