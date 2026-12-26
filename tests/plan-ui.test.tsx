import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PlanView } from "@/components/plan/PlanView";
import { planSeed } from "@/content/plan-seed";

describe("PlanView", () => {
  it("shows progress, the current week and proof links", () => {
    const p = JSON.parse(JSON.stringify(planSeed));
    p.weeks[1].tasks[0].status = "done";
    p.weeks[1].tasks[0].proof = "https://github.com/Reddy-1608";
    render(<PlanView plan={p} now={new Date("2027-01-10T12:00:00Z")} />);
    expect(screen.getByText("Week 2 of 52")).toBeTruthy();
    expect(screen.getByText("THIS WEEK")).toBeTruthy();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("1");
    expect(screen.getByRole("link", { name: /proof/ }).getAttribute("href")).toBe("https://github.com/Reddy-1608");
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(4);
  });
  it("says when the plan has not started", () => {
    render(<PlanView plan={planSeed} now={new Date("2026-12-26")} />);
    expect(screen.getByText(/Starts 2 Jan 2027/)).toBeTruthy();
  });
});
