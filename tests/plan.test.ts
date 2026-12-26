import { describe, expect, it, beforeEach } from "vitest";
import { planSeed } from "@/content/plan-seed";
import { validatePlan } from "@/lib/plan/validate";
import { planProgress, currentWeekNumber } from "@/lib/plan/progress";
import { createSession, verifySession, passwordMatches } from "@/lib/plan/auth";

describe("plan seed", () => {
  it("has 52 weeks numbered 1 to 52, starting 2 Jan 2027, each with tasks", () => {
    expect(planSeed.weeks).toHaveLength(52);
    planSeed.weeks.forEach((w, i) => {
      expect(w.week).toBe(i + 1);
      expect(w.tasks.length).toBeGreaterThanOrEqual(2);
      expect(w.theme.length).toBeGreaterThan(3);
    });
    expect(planSeed.weeks[0].start).toBe("2027-01-02");
    expect(planSeed.weeks[1].start).toBe("2027-01-09");
  });
  it("passes its own validation and has no semicolons", () => {
    expect(validatePlan(planSeed).ok).toBe(true);
    expect(JSON.stringify(planSeed)).not.toContain(";");
  });
});

describe("validatePlan", () => {
  const clone = () => JSON.parse(JSON.stringify(planSeed));
  it("rejects a non https proof link", () => {
    const p = clone(); p.weeks[0].tasks[0].proof = "javascript:alert(1)";
    expect(validatePlan(p).ok).toBe(false);
  });
  it("rejects an unknown status and over long text", () => {
    const a = clone(); a.weeks[0].tasks[0].status = "finished";
    expect(validatePlan(a).ok).toBe(false);
    const b = clone(); b.weeks[0].tasks[0].text = "x".repeat(400);
    expect(validatePlan(b).ok).toBe(false);
  });
  it("rejects garbage and too many weeks", () => {
    expect(validatePlan(null).ok).toBe(false);
    expect(validatePlan({ weeks: "no" }).ok).toBe(false);
    const p = clone(); p.weeks = [...p.weeks, ...p.weeks];
    expect(validatePlan(p).ok).toBe(false);
  });
  it("trims text and keeps an empty proof out", () => {
    const p = clone(); p.weeks[0].tasks[0].text = "  Learn tensors  "; p.weeks[0].tasks[0].proof = "";
    const r = validatePlan(p);
    expect(r.ok).toBe(true);
    if (r.ok) { expect(r.plan.weeks[0].tasks[0].text).toBe("Learn tensors"); expect(r.plan.weeks[0].tasks[0].proof).toBeUndefined(); }
  });
});

describe("progress", () => {
  it("counts done tasks and finds the current week", () => {
    const p = JSON.parse(JSON.stringify(planSeed));
    p.weeks[0].tasks[0].status = "done"; p.weeks[1].tasks[1].status = "done";
    const total = p.weeks.reduce((n: number, w: { tasks: unknown[] }) => n + w.tasks.length, 0);
    expect(planProgress(p)).toEqual({ done: 2, total, percent: Math.round((2 / total) * 100) });
    expect(currentWeekNumber(p, new Date("2026-12-20"))).toBe(0);
    expect(currentWeekNumber(p, new Date("2027-01-02T10:00:00Z"))).toBe(1);
    expect(currentWeekNumber(p, new Date("2027-01-10T10:00:00Z"))).toBe(2);
    expect(currentWeekNumber(p, new Date("2028-06-01"))).toBe(53);
  });
});

describe("admin auth", () => {
  beforeEach(() => { process.env.ADMIN_PASSWORD = "correct horse battery"; });
  it("checks the password", () => {
    expect(passwordMatches("correct horse battery")).toBe(true);
    expect(passwordMatches("wrong")).toBe(false);
    expect(passwordMatches("")).toBe(false);
  });
  it("refuses every password when none is set", () => {
    delete process.env.ADMIN_PASSWORD;
    expect(passwordMatches("")).toBe(false);
    expect(passwordMatches("anything")).toBe(false);
  });
  it("issues a session that verifies, expires and cannot be forged", () => {
    const now = Date.now();
    const s = createSession(now);
    expect(verifySession(s, now + 1000)).toBe(true);
    expect(verifySession(s, now + 8 * 24 * 3600 * 1000)).toBe(false);
    const [exp, sig] = s.split(".");
    expect(verifySession(`${Number(exp) + 999999}.${sig}`, now)).toBe(false);
    expect(verifySession("garbage", now)).toBe(false);
    expect(verifySession(undefined, now)).toBe(false);
  });
  it("invalidates old sessions when the password changes", () => {
    const now = Date.now();
    const s = createSession(now);
    process.env.ADMIN_PASSWORD = "a new password here";
    expect(verifySession(s, now)).toBe(false);
  });
});
