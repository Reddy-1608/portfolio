import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import QuickPage from "@/app/quick/page";
import SkillsPage from "@/app/skills/page";
import ContactPage from "@/app/contact/page";
import { profile } from "@/content/profile";

describe("pages", () => {
  it("/quick has availability, email and featured projects", () => {
    render(<QuickPage />);
    for (const a of profile.availability) expect(screen.getAllByText(a.value).length).toBeGreaterThan(0);
    expect(screen.getAllByText(profile.email).length).toBeGreaterThan(0);
    for (const t of ["Credit card fraud detection", "Agentic RAG with live data"]) expect(screen.getAllByText(t, { exact: false }).length).toBeGreaterThan(0);
  });
  it("skills link to their evidence", () => {
    const { container } = render(<SkillsPage />);
    expect(container.querySelectorAll('a[href^="/projects/"]').length).toBeGreaterThan(10);
  });
  it("contact has a mailto link", () => {
    const { container } = render(<ContactPage />);
    expect(container.querySelector(`a[href="mailto:${profile.email}"]`)).toBeTruthy();
  });
});
