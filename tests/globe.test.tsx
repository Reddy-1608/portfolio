import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { latLonToXYZ } from "@/components/globe/earthTexture";
import { GlobeHero } from "@/components/globe/GlobeHero";

const close = (a: number[], b: number[]) => a.forEach((v, i) => expect(v).toBeCloseTo(b[i], 5));

describe("globe", () => {
  it("latLonToXYZ follows the three.js sphere convention", () => {
    close(latLonToXYZ(0, 0, 1), [1, 0, 0]); // u = 0.5 on a three.js sphere is +x
    close(latLonToXYZ(90, 0, 1), [0, 1, 0]);
  });
  it("without WebGL shows the static globe and 9 plain pin buttons", async () => {
    render(<GlobeHero />);
    const nav = await screen.findByRole("navigation", { name: "Explore sections" });
    expect(nav.querySelectorAll("button")).toHaveLength(9);
    expect(await screen.findByTestId("static-globe")).toBeTruthy();
  });
});
