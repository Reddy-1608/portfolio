import { expect, test } from "@playwright/test";

test.use({ launchOptions: { args: ["--disable-webgl", "--disable-webgl2", "--disable-gpu"], executablePath: process.env.CHROME_PATH } });

test("without WebGL the static globe shows", async ({ page }) => {
  await page.addInitScript(() => {
    const orig = HTMLCanvasElement.prototype.getContext;
    // @ts-expect-error test override
    HTMLCanvasElement.prototype.getContext = function (t: string, ...rest: unknown[]) { return /webgl/.test(t) ? null : orig.call(this, t, ...rest); };
  });
  await page.goto("/");
  await expect(page.getByTestId("static-globe")).toBeVisible();
});
