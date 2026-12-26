import type { Plan } from "./types";

export function planProgress(plan: Plan) {
  const all = plan.weeks.flatMap((w) => w.tasks);
  const done = all.filter((t) => t.status === "done").length;
  const total = all.length;
  return { done, total, percent: total ? Math.round((done / total) * 100) : 0 };
}

/** 0 = plan not started yet, weeks.length + 1 = plan finished. */
export function currentWeekNumber(plan: Plan, now: Date): number {
  const first = plan.weeks[0];
  if (!first) return 0;
  const start = Date.parse(`${first.start}T00:00:00Z`);
  const t = now.getTime();
  if (t < start) return 0;
  const n = Math.floor((t - start) / (7 * 24 * 3600 * 1000)) + 1;
  return Math.min(n, plan.weeks.length + 1);
}
