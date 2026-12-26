import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { matchJob } from "@/lib/fit/match";

const jd = (n: string) => readFileSync(`tests/fixtures/${n}.txt`, "utf8");
const row = (r: ReturnType<typeof matchJob>, label: string) => r.rows.find((x) => x.requirement === label);

describe("matchJob", () => {
  it("AI engineer advert matches RAG and Python with evidence", () => {
    const r = matchJob(jd("jd-ai-engineer"));
    for (const k of ["RAG", "Python"]) {
      expect(row(r, k)?.status).toBe("MATCH");
      expect(row(r, k)!.evidence.some((e) => e.href.startsWith("/projects/"))).toBe(true);
    }
    expect(row(r, "Kubernetes")?.status).not.toBe("MATCH");
    expect(r.empty).toBe(false);
  });
  it("AI security advert matches prompt injection and guardrails", () => {
    const r = matchJob(jd("jd-ai-security"));
    expect(row(r, "Prompt injection")?.status).toBe("MATCH");
    expect(row(r, "Guardrails")?.status).toBe("MATCH");
    expect(row(r, "LLMs")?.status).toBe("MATCH"); // "large language model" synonym
  });
  it("data scientist advert finds SQL and scikit-learn", () => {
    const r = matchJob(jd("jd-data-scientist"));
    expect(row(r, "SQL")).toBeTruthy();
    expect(row(r, "scikit-learn")?.status).toBe("MATCH");
  });
  it("an advert with no skills says so", () => {
    const r = matchJob(jd("jd-empty-of-skills"));
    expect(r.empty).toBe(true);
    expect(r.summary).toContain("core profile");
  });
  it("empty input is empty", () => expect(matchJob("  ").empty).toBe(true));
  it("50,000 characters is truncated and fast", () => {
    const t0 = performance.now();
    const r = matchJob(jd("jd-ai-engineer").repeat(160));
    expect(performance.now() - t0).toBeLessThan(200);
    expect(r.truncated).toBe(true);
  });
  it("no duplicate rows and MATCH rows come first", () => {
    const r = matchJob(jd("jd-ai-engineer") + " python python RAG");
    const reqs = r.rows.map((x) => x.requirement);
    expect(new Set(reqs).size).toBe(reqs.length);
    const order = { MATCH: 0, LEARNING: 1, NOT_YET: 2 } as const;
    const seq = r.rows.map((x) => order[x.status]);
    expect([...seq].sort()).toEqual(seq);
  });
});
