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

import { isSoftwareRenderer, shouldStartStatic } from "@/components/globe/GlobeHero";

describe("when to use the 3D Earth", () => {
  it("treats software renderers as no GPU", () => {
    for (const r of ["Google SwiftShader", "ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero)))", "llvmpipe (LLVM 15.0.7)", "Microsoft Basic Render Driver"])
      expect(isSoftwareRenderer(r)).toBe(true);
    expect(isSoftwareRenderer("ANGLE (NVIDIA GeForce RTX 3060)")).toBe(false);
    expect(isSoftwareRenderer("Apple GPU")).toBe(false);
  });
  it("starts static on small touch screens and when data saver is on", () => {
    expect(shouldStartStatic({ width: 390, coarse: true, saveData: false })).toBe(true);
    expect(shouldStartStatic({ width: 1440, coarse: false, saveData: true })).toBe(true);
    expect(shouldStartStatic({ width: 1440, coarse: false, saveData: false })).toBe(false);
    expect(shouldStartStatic({ width: 1024, coarse: true, saveData: false })).toBe(false);
  });
});
