import { expect, test, type Page } from "@playwright/test";

const phone = (page: Page) => (page.viewportSize()?.width ?? 1280) < 1000;
const look = async (page: Page, at: "The papers" | "Your desk") => { if (phone(page)) await page.getByRole("button", { name: at, exact: true }).click(); };
const pin = async (page: Page, paper: RegExp, para: number) => {
  await page.getByRole("tab", { name: "Papers" }).click();
  const back = page.getByRole("button", { name: "All papers" });
  if (await back.isVisible()) await back.click();
  await page.getByRole("button", { name: paper }).click();
  await page.getByRole("button", { name: new RegExp(`^Paragraph ${para}\\.`) }).click();
  await page.getByRole("button", { name: "Pin it up" }).click();
};

test("work a file from the folder to the report", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
  page.on("pageerror", (e) => problems.push(e.message));
  await page.goto("/detective");
  await page.getByRole("link", { name: /The Bridge Tender/ }).click();
  await page.getByRole("button", { name: "Open the file" }).click();
  await pin(page, /Statement to the press/, 1);
  await page.getByText("Repeating somebody else").click();
  await pin(page, /Email: bridge dates/, 1);
  await page.getByRole("tab", { name: "Ask around" }).click();
  await page.getByText("National Companies Office").first().click();
  await page.getByLabel(/What do you want to know/).fill("is there a cat in the office?");
  await page.getByRole("button", { name: "Ask", exact: true }).click();
  await expect(page.getByText("It hasn't cost you any time", { exact: false })).toBeVisible();
  await page.getByLabel(/What do you want to know/).fill("Who owns Corran Marine?");
  await page.getByRole("button", { name: "Ask", exact: true }).click();
  await expect(page.getByText("7 days left").first()).toBeVisible();

  await look(page, "Your desk");
  await page.locator("[data-card]").nth(0).click();
  await page.getByRole("button", { name: "Clashes with" }).click();
  await page.locator("[data-card]").nth(1).click();
  await page.getByText("Established", { exact: true }).click();
  await page.getByRole("tab", { name: "Timeline" }).click();
  await page.locator(".day input").nth(1).fill("2026-03-04");
  await page.getByRole("button", { name: "Put it there" }).nth(1).click();
  await page.reload();
  await look(page, "Your desk");
  await page.getByRole("tab", { name: "Report" }).click();
  for (const [i, end] of ["Not enough evidence", "Contradicted", "Supported"].entries()) await page.locator(".ends").nth(i).getByText(end, { exact: true }).click();
  await page.getByRole("button", { name: "File the report" }).click();
  await page.getByRole("button", { name: "File it" }).click();
  await expect(page.locator(".score-head .fig")).toBeVisible();
  await expect(page.getByText("You had this").first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  expect(problems).toEqual([]);
});
