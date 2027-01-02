import { expect, test, type Page } from "@playwright/test";

const thing = (page: Page, name: RegExp) => page.getByRole("navigation", { name: "On the table" }).getByRole("button", { name }).click();
const end = async (page: Page) => {
  const was = await page.locator("h1").textContent();
  await page.getByRole("button", { name: "End the month" }).click();
  await expect(page.locator("h1")).not.toHaveText(was!);
};

test("govern for a year and read the report", async ({ page }) => {
  test.setTimeout(90_000);
  const problems: string[] = [];
  page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
  page.on("pageerror", (e) => problems.push(e.message));
  await page.goto("/prime-minister");
  await page.getByRole("link", { name: /Two weeks of imports/ }).click();
  await page.getByRole("button", { name: "Hair, next" }).click();
  await page.getByRole("button", { name: "Clothes, next" }).click();
  await expect(page.getByText("Kurta and dhoti")).toBeVisible();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  for (const aim of ["Never miss a payment abroad", "End the licence raj", "Keep your party together"]) await page.getByText(aim).click();
  await page.getByText(/^(Twelve months|One year|A year)/).first().click();
  await page.getByText("Quiet", { exact: true }).click();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.locator(".lineup").getByText("Dattatray Bhosle").click();
  await page.getByRole("button", { name: "Take office" }).click();
  await expect(page.locator("h1")).toHaveText("June 1991");
  await page.getByRole("button", { name: "Open the papers" }).click();
  await page.getByRole("button", { name: /^Devalue the rupee/ }).click();
  await expect(page.locator(".seat.speaks")).toHaveCount(2);
  await page.getByText("Ask the Cabinet Secretary").click();
  await page.getByRole("button", { name: "Sign it" }).click();
  await expect(page.getByLabel("2 big decisions left this month")).toBeVisible();
  await end(page);
  await expect(page.locator(".frontpage")).toBeVisible();
  await page.reload();
  await expect(page.locator("h1")).toHaveText("July 1991");
  await thing(page, /^Papers/);
  await page.getByRole("button", { name: /^Bring in the Budget/ }).click();
  await page.getByRole("button", { name: /^Take it to/ }).click();
  await expect(page.getByText("by the whips' count")).toBeVisible();
  await page.getByRole("button", { name: /Bhosle/ }).first().click();
  await expect(page.getByRole("heading", { name: "Dattatray Bhosle" })).toBeVisible();
  await page.getByRole("button", { name: "Put it down" }).click();
  await page.getByRole("button", { name: /^Inflation/ }).first().click();
  await expect(page.getByRole("heading", { name: /^Why it's/ })).toBeVisible();
  await page.getByRole("button", { name: "Close", exact: true }).click();
  await thing(page, /^Phone/);
  for (let i = 0; i < 12 && !(await page.locator(".term-report").count()); i++) { await page.getByRole("button", { name: "End the month" }).click(); await page.waitForTimeout(250); }
  await expect(page.getByRole("heading", { name: "Then and now" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  expect(problems).toEqual([]);
});
