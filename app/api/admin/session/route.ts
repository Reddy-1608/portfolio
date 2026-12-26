import { cookies } from "next/headers";
import { SESSION_COOKIE, adminConfigured, verifySession } from "@/lib/plan/auth";
import { storageConfigured } from "@/lib/plan/store";

export async function GET() {
  const jar = await cookies();
  return Response.json(
    { loggedIn: verifySession(jar.get(SESSION_COOKIE)?.value), passwordSet: adminConfigured(), storageReady: storageConfigured() },
    { headers: { "Cache-Control": "no-store" } },
  );
}
