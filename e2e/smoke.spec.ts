import { expect, test } from "@playwright/test";

const routes = ["/", "/lab/", "/fit/", "/projects/", "/projects/promptshield/", "/notebook/", "/skills/", "/education/", "/certifications/", "/achievements/", "/contact/", "/quick/", "/cv/"];

for (const r of routes) {
  test(`${r} loads`, async ({ page }) => {
    const res = await page.goto(r);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toBeVisible();
  });
}

test("home hero is visible", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Manjunath");
  await expect(page.getByText("12-month placement from June 2027").first()).toBeVisible();
  await expect(page.getByText(/sponsorship|right to work/i)).toHaveCount(0);
});

test("lab preset is blocked", async ({ page }) => {
  await page.goto("/lab/");
  await page.getByRole("button", { name: /Direct injection/ }).click();
  await expect(page.getByText("BLOCKED", { exact: true })).toBeVisible();
});

test("job fit finds a MATCH", async ({ page }) => {
  await page.goto("/fit/");
  await page.getByLabel("Job description").fill("We need Python, RAG and LangGraph experience for LLM agents.");
  await page.getByRole("button", { name: "Check the fit" }).click();
  await expect(page.getByText("MATCH", { exact: true }).first()).toBeVisible();
});

test("ref link does not error", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/?ref=test-company");
  await expect(page.locator("h1")).toBeVisible();
  expect(errors).toEqual([]);
});

test("explore buttons open the panel", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation", { name: "Explore sections" }).getByRole("button", { name: "Projects" }).click();
  await expect(page.getByRole("dialog", { name: "Projects" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});
