import { describe, expect, it } from "vitest";
import { projects } from "@/content/projects";
import { skillGroups } from "@/content/skills";
import { profile } from "@/content/profile";
import { globePins } from "@/content/globe";
import * as all from "@/content";

const allStrings = (v: unknown): string[] =>
  typeof v === "string" ? [v] : Array.isArray(v) ? v.flatMap(allStrings) : v && typeof v === "object" ? Object.values(v).flatMap(allStrings) : [];

describe("content", () => {
  it("projects have unique slugs and results", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const p of projects) expect(p.results.length).toBeGreaterThan(0);
  });
  it("exactly the 3 agreed projects are featured", () => {
    expect(projects.filter((p) => p.featured).map((p) => p.slug).sort()).toEqual(
      ["agentic-rag-live-data", "credit-card-fraud-detection", "promptshield"]);
  });
  it("every skill's evidence points at a real project", () => {
    const slugs = new Set(projects.map((p) => p.slug));
    for (const g of skillGroups) for (const s of g.skills) for (const e of s.evidence) expect(slugs.has(e), `${s.name} → ${e}`).toBe(true);
  });
  it("availability wording is exact", () => {
    expect(profile.availability.map((a) => a.value)).toEqual([
      "12-month placement from June 2027", "Graduating September 2027", "Leicester · anywhere in the UK"]);
  });
  it("no banned phrases anywhere in content", () => {
    for (const s of allStrings(all)) {
      expect(s.toLowerCase()).not.toContain("sponsorship");
      expect(s.toLowerCase()).not.toContain("right to work");
      expect(s.toLowerCase()).not.toContain("passionate");
      expect(s).not.toContain(";");
    }
  });
  it("has 9 globe pins with valid coordinates", () => {
    expect(globePins).toHaveLength(9);
    for (const p of globePins) {
      expect(p.lat).toBeGreaterThanOrEqual(-90); expect(p.lat).toBeLessThanOrEqual(90);
      expect(p.lon).toBeGreaterThanOrEqual(-180); expect(p.lon).toBeLessThanOrEqual(180);
    }
  });
});
