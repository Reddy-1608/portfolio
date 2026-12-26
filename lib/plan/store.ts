import { planSeed } from "@/content/plan-seed";
import type { Plan } from "./types";
import { validatePlan } from "./validate";

/* Storage for the plan: Upstash Redis over its REST API (free tier, added from the Vercel dashboard).
   Vercel adds KV_REST_API_URL and KV_REST_API_TOKEN (or UPSTASH_REDIS_REST_URL / _TOKEN) automatically.
   With no storage set up yet, the site shows the draft in content/plan-seed.ts. */

const KEY = "plan:v1";

function creds() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url, token } : null;
}

export function storageConfigured(): boolean {
  return creds() !== null;
}

async function redis<T = unknown>(command: (string | number)[]): Promise<T> {
  const c = creds();
  if (!c) throw new Error("Storage is not set up");
  const res = await fetch(c.url, {
    method: "POST",
    headers: { Authorization: `Bearer ${c.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Storage error ${res.status}`);
  const data = (await res.json()) as { result?: T; error?: string };
  if (data.error) throw new Error(data.error);
  return data.result as T;
}

export async function getPlan(): Promise<Plan> {
  if (!creds()) return planSeed;
  try {
    const raw = await redis<string | null>(["GET", KEY]);
    if (!raw) return planSeed;
    const checked = validatePlan(JSON.parse(raw));
    if (!checked.ok) return planSeed;
    return { ...checked.plan, updatedAt: JSON.parse(raw).updatedAt ?? checked.plan.updatedAt };
  } catch {
    return planSeed;
  }
}

export async function savePlan(plan: Plan): Promise<void> {
  await redis(["SET", KEY, JSON.stringify(plan)]);
}

/** Counts login attempts per visitor. Returns false once the limit is reached. */
export async function allowLoginAttempt(visitor: string, limit = 5, windowSeconds = 900): Promise<boolean> {
  if (!creds()) return true;
  const key = `login:${visitor}`;
  const count = await redis<number>(["INCR", key]);
  if (count === 1) await redis(["EXPIRE", key, windowSeconds]);
  return count <= limit;
}

export async function clearLoginAttempts(visitor: string): Promise<void> {
  if (!creds()) return;
  await redis(["DEL", `login:${visitor}`]);
}
