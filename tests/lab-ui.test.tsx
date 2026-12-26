import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LabConsole } from "@/components/lab/LabConsole";

describe("LabConsole", () => {
  it("a preset shows BLOCKED and its layer", async () => {
    render(<LabConsole />);
    await userEvent.click(screen.getByRole("button", { name: /Direct injection/ }));
    expect(await screen.findByText("BLOCKED")).toBeTruthy();
    expect(screen.getAllByText("Layer 1 · input filter").length).toBeGreaterThan(0);
  });
  it("a normal question is ALLOWED", async () => {
    render(<LabConsole />);
    await userEvent.type(screen.getByLabelText("Your message"), "What projects has he built with RAG?");
    await userEvent.click(screen.getByRole("button", { name: "Run" }));
    expect(await screen.findByText("ALLOWED")).toBeTruthy();
  });
  it("empty input asks for text", async () => {
    render(<LabConsole />);
    await userEvent.click(screen.getByRole("button", { name: "Run" }));
    expect(await screen.findByText("Type something first.")).toBeTruthy();
  });
  it("has a labelled document mode switch", () => {
    render(<LabConsole />);
    expect(screen.getByLabelText(/Treat my text as a document/)).toBeTruthy();
  });
});
