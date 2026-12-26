import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FitChecker } from "@/components/fit/FitChecker";

describe("FitChecker", () => {
  it("shows MATCH rows with links for an AI engineer advert", async () => {
    render(<FitChecker />);
    fireEvent.change(screen.getByLabelText("Job description"), { target: { value: readFileSync("tests/fixtures/jd-ai-engineer.txt", "utf8") } });
    await userEvent.click(screen.getByRole("button", { name: "Check the fit" }));
    expect((await screen.findAllByText("MATCH")).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link").some((a) => a.getAttribute("href")?.startsWith("/projects/"))).toBe(true);
  });
  it("empty input shows the empty message", async () => {
    render(<FitChecker />);
    await userEvent.click(screen.getByRole("button", { name: "Check the fit" }));
    expect(await screen.findByText("Paste a job description first.")).toBeTruthy();
  });
});
