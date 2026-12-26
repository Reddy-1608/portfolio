import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "@/app/page";
import { profile } from "@/content/profile";

describe("home page", () => {
  it("has the hero, availability, featured projects and key links", () => {
    const { container } = render(<Home />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain("Hi, I’m Manjunath");
    for (const a of profile.availability) expect(screen.getAllByText(a.value).length).toBeGreaterThan(0);
    for (const t of ["Credit card fraud detection", "PromptShield: attack and defence lab for LLM agents", "Agentic RAG with live data"])
      expect(screen.getAllByText(t).length).toBeGreaterThan(0);
    const hrefs = [...container.querySelectorAll("a")].map((a) => (a.getAttribute("href") ?? "").replace(/\/$/, ""));
    for (const h of ["/lab", "/fit", "/quick", profile.cvPath]) expect(hrefs).toContain(h);
  });
});
