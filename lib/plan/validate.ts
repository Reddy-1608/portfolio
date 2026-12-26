import { STATUSES, type Plan, type PlanTask, type PlanWeek } from "./types";

type Result = { ok: true; plan: Plan } | { ok: false; error: string };

const MAX_WEEKS = 60;
const MAX_TASKS = 12;
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

function text(v: unknown, max: number, field: string, required = true): string {
  if (v === undefined || v === null) v = "";
  if (typeof v !== "string") throw new Error(`${field} must be text`);
  const t = v.trim();
  if (required && !t) throw new Error(`${field} is empty`);
  if (t.length > max) throw new Error(`${field} is longer than ${max} characters`);
  return t;
}

function proofLink(v: unknown): string | undefined {
  const t = text(v, 500, "Proof link", false);
  if (!t) return undefined;
  let url: URL;
  try { url = new URL(t); } catch { throw new Error("Proof link is not a valid web address"); }
  if (url.protocol !== "https:") throw new Error("Proof link must start with https://");
  return url.toString();
}

/** Checks and cleans a plan sent from the admin page. Never trusts the input. */
export function validatePlan(input: unknown): Result {
  try {
    if (!isObj(input) || !Array.isArray(input.weeks)) throw new Error("Plan is not in the right shape");
    if (input.weeks.length < 1 || input.weeks.length > MAX_WEEKS) throw new Error(`Plan must have 1 to ${MAX_WEEKS} weeks`);
    const weeks: PlanWeek[] = input.weeks.map((w: unknown, i: number) => {
      if (!isObj(w) || !Array.isArray(w.tasks)) throw new Error(`Week ${i + 1} is not in the right shape`);
      if (w.tasks.length > MAX_TASKS) throw new Error(`Week ${i + 1} has more than ${MAX_TASKS} tasks`);
      const start = text(w.start, 10, `Week ${i + 1} start`);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(start)) throw new Error(`Week ${i + 1} start must be YYYY-MM-DD`);
      const tasks: PlanTask[] = w.tasks.map((t: unknown, j: number) => {
        if (!isObj(t)) throw new Error(`Week ${i + 1} task ${j + 1} is not in the right shape`);
        const status = t.status;
        if (typeof status !== "string" || !STATUSES.includes(status as PlanTask["status"])) throw new Error(`Week ${i + 1} task ${j + 1} has an unknown status`);
        const task: PlanTask = {
          id: text(t.id, 40, "Task id"),
          text: text(t.text, 200, `Week ${i + 1} task ${j + 1}`),
          status: status as PlanTask["status"],
        };
        const proof = proofLink(t.proof);
        if (proof) task.proof = proof;
        return task;
      });
      const week: PlanWeek = {
        week: i + 1,
        start,
        phase: text(w.phase, 80, `Week ${i + 1} phase`),
        theme: text(w.theme, 80, `Week ${i + 1} theme`),
        tasks,
      };
      const notes = text(w.notes, 600, `Week ${i + 1} notes`, false);
      if (notes) week.notes = notes;
      return week;
    });
    return {
      ok: true,
      plan: {
        title: text(input.title, 80, "Title"),
        intro: text(input.intro, 300, "Intro", false),
        updatedAt: new Date().toISOString(),
        weeks,
      },
    };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Plan is not valid" };
  }
}
