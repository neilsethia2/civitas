import { expect, test, type Page } from "@playwright/test";

const room = (page: Page, name: RegExp | string) => page.getByRole("navigation", { name: "Rooms" }).getByRole("button", { name }).click();
const end = async (page: Page) => {
  for (let i = 0; i < 4; i++) {
    const open = page.locator(".letter:not(.table):not(.bill)");
    const n = await open.count();
    if (!n) break;
    await open.first().locator(".answers button").first().click();
    await expect(open).toHaveCount(n - 1);
  }
  const was = await page.locator("h1").textContent();
  await page.getByRole("button", { name: /^End the month/ }).click();
  await expect(page.locator("h1")).not.toHaveText(was!);
};

test("govern for a year and read the report", async ({ page }) => {
  test.setTimeout(90_000);
  const problems: string[] = [];
  page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
  page.on("pageerror", (e) => problems.push(e.message));
  await page.goto("/prime-minister");
  await page.getByRole("link", { name: /Two weeks of imports/ }).click();
  await page.getByText("Twelve months", { exact: false }).or(page.getByText("One year", { exact: false })).first().click();
  await page.getByText("A quiet world").click();
  await page.getByRole("button", { name: /^Next: what/ }).click();
  for (const aim of ["Never miss a payment abroad", "End the licence raj", "Keep your party together"]) await page.getByText(aim).click();
  await page.getByRole("button", { name: /^Next: your/ }).click();
  await page.getByRole("button", { name: "Take office" }).click();
  await expect(page.locator("h1")).toHaveText("June 1991");
  await room(page, "Papers");
  await page.getByRole("button", { name: /^Devalue the rupee/ }).click();
  await page.getByRole("button", { name: "What are we assuming?" }).click();
  await page.getByRole("button", { name: "Sign it" }).click();
  await expect(page.getByText("2 big things left")).toBeVisible();
  await end(page);
  await page.reload();
  await expect(page.locator("h1")).toHaveText("July 1991");
  await room(page, "Papers");
  await page.getByRole("button", { name: /^Bring in the Budget/ }).click();
  await page.getByRole("button", { name: /^Take it to/ }).click();
  await expect(page.getByText("by the whips' count")).toBeVisible();
  await page.getByRole("button", { name: /^Inflation/ }).first().click();
  await expect(page.getByRole("heading", { name: /^Why it's/ })).toBeVisible();
  await page.getByRole("button", { name: "Close", exact: true }).click();
  for (let i = 0; i < 12 && !(await page.locator(".term-report").count()); i++) await end(page);
  await expect(page.getByRole("heading", { name: "Then and now" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  expect(problems).toEqual([]);
});
