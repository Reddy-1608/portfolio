import { expect, test } from "@playwright/test";

const routes = ["/", "/lab/", "/fit/", "/projects/", "/projects/promptshield/", "/notebook/", "/plan/", "/admin/", "/skills/", "/education/", "/certifications/", "/achievements/", "/contact/", "/quick/", "/cv/"];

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

test("admin can log in, tick a task and see it live", async ({ page }) => {
  test.skip(!process.env.E2E_ADMIN_PASSWORD, "needs a local admin password");
  await page.goto("/admin/");
  await page.getByLabel("Password").fill(process.env.E2E_ADMIN_PASSWORD!);
  await page.getByRole("button", { name: "Log in" }).click();
  await page.getByLabel("Week", { exact: true }).selectOption("3");
  await page.getByRole("group", { name: "Status of task 1" }).getByRole("button", { name: "Done" }).click();
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByText("Saved. It is live on /plan now.")).toBeVisible();
  await page.goto("/plan/");
  await expect(page.locator("#week-3")).toContainText("1/3");
});
