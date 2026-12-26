import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { HiringStrip } from "@/components/HiringStrip";

describe("HiringStrip", () => {
  it("shows the exact availability wording", () => {
    render(<HiringStrip variant="full" />);
    expect(screen.getByText("12-month placement from June 2027")).toBeTruthy();
    expect(screen.getByText("No sponsorship needed for placement")).toBeTruthy();
    expect(screen.getByText("Graduating September 2027")).toBeTruthy();
    expect(screen.getByText("Leicester · anywhere in the UK")).toBeTruthy();
  });
});
