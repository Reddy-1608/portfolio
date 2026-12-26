import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProjectFilters } from "@/components/projects/ProjectFilters";
import { CaseFile } from "@/components/case/CaseFile";
import { projects } from "@/content/projects";

describe("projects", () => {
  it("the AI Security filter shows PromptShield and hides fraud detection", async () => {
    render(<ProjectFilters projects={projects} />);
    await userEvent.click(screen.getByRole("button", { name: "AI Security" }));
    expect(screen.queryAllByText("PromptShield: attack and defence lab for LLM agents").length).toBe(1);
    expect(screen.queryByText("Credit card fraud detection")).toBeNull();
  });
  it("case file has every section, demo placeholder and hides a missing repo", () => {
    const p = projects.find((x) => x.slug === "promptshield")!;
    render(<CaseFile project={p} />);
    for (const h of ["Problem", "My role", "Data", "Approach", "Metric and why", "Results", "Decision", "Limitations and ethics"])
      expect(screen.getByRole("heading", { name: h })).toBeTruthy();
    expect(screen.getByText("Demo coming soon")).toBeTruthy();
    expect(screen.queryByRole("link", { name: /View the code/ })).toBeNull();
  });
  it("case file with a repo shows the code link", () => {
    render(<CaseFile project={projects.find((x) => x.slug === "credit-card-fraud-detection")!} />);
    expect(screen.getByRole("link", { name: /View the code/ })).toBeTruthy();
  });
});
