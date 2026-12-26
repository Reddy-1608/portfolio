import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE, SESSION_DAYS, adminConfigured, createSession, passwordMatches } from "@/lib/plan/auth";
import { allowLoginAttempt, clearLoginAttempts } from "@/lib/plan/store";

const noStore = { "Cache-Control": "no-store" };

export async function POST(request: NextRequest) {
  if (!adminConfigured()) return Response.json({ error: "Admin password is not set up yet." }, { status: 503, headers: noStore });
  const visitor = (request.headers.get("x-forwarded-for") ?? "local").split(",")[0].trim();
  if (!(await allowLoginAttempt(visitor))) return Response.json({ error: "Too many tries. Wait 15 minutes." }, { status: 429, headers: noStore });
  const body = (await request.json().catch(() => ({}))) as { password?: unknown };
  if (!passwordMatches(body.password)) return Response.json({ error: "Wrong password." }, { status: 401, headers: noStore });
  await clearLoginAttempts(visitor);
  const jar = await cookies();
  jar.set(SESSION_COOKIE, createSession(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_DAYS * 24 * 3600,
  });
  return Response.json({ ok: true }, { headers: noStore });
}
