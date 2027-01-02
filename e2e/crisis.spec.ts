import { expect, test, type Page } from "@playwright/test";

const item = (page: Page, name: RegExp) => page.getByRole("navigation", { name: "On the table" }).getByRole("button", { name }).click();
const talk = (page: Page, who: string) => page.locator("button.seat", { hasText: who }).click();
const letters = async (page: Page) => {
  await item(page, /^Letters/);
  for (let i = 0; i < 5; i++) {
    const open = page.locator(".card-big .answers button");
    if (!(await open.count())) break;
    const was = await page.locator(".call .brief-text").textContent();
    await open.first().click();
    await expect(page.locator(".call .brief-text", { hasText: was! })).toHaveCount(0);
  }
};

test("take a seat, talk, find something out, and bring home an agreement", async ({ page }) => {
  test.setTimeout(90_000);
  const problems: string[] = [];
  page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
  page.on("pageerror", (e) => problems.push(e.message));
  await page.goto("/crisis-room");
  await page.getByRole("link", { name: /The Sarrow River/ }).click();
  await page.locator(".lineup").getByText("Korsa", { exact: true }).click();
  await page.getByRole("button", { name: "Open Korsa's folder" }).click();
  await expect(page.getByText("We take nearly half as much again as the Accord allows.")).toBeVisible();
  await expect(page.locator("body")).not.toContainText("Clause 14");
  await letters(page);
  await talk(page, "Ardevan");
  await page.getByLabel(/What do you want to say to Ilse/).fill("Would you take five years to fill the dam?");
  await page.getByRole("button", { name: "Say it" }).click();
  await expect(page.getByText("Five years is the plan, and the plan is public", { exact: false })).toBeVisible();
  await page.getByRole("button", { name: "Give your word" }).click();
  await expect(page.getByText("You've given your word on the filling")).toBeVisible();
  await item(page, /^Papers/);
  await page.getByRole("button", { name: /^See|How full is the reservoir/ }).first().click();
  await expect(page.getByText("You're waiting for an answer.", { exact: false })).toBeVisible();
  await page.getByRole("button", { name: "End the day" }).click();
  await expect(page.locator("h1")).toHaveText("Tuesday 4 March");
  await page.reload();
  await letters(page);
  await item(page, /^Papers/);
  await page.getByRole("button", { name: /^Kessin from orbit/ }).click();
  await page.getByLabel("Put it beside").selectOption({ label: "Statement on the filling of Kessin" });
  await page.getByRole("button", { name: "They can't both be right" }).click();
  await expect(page.getByText("The satellite says about 30", { exact: false })).toBeVisible();
  await talk(page, "Ardevan");
  await page.getByLabel(/What do you want to say to Ilse/).fill("I think that you should see this.");
  await page.getByLabel("Show them a paper").selectOption({ label: "Kessin from orbit" });
  await page.getByRole("button", { name: "Say it" }).click();
  await expect(page.getByText("Read the loan. Clause 14.", { exact: false })).toBeVisible();
  for (const day of ["Wednesday", "Thursday", "Friday"]) {
    await page.getByRole("button", { name: /^End the day/ }).click();
    await expect(page.locator("h1")).toContainText(day);
    await letters(page);
    for (const who of ["Ardevan", "Merenia", "Valtessa"]) {
      await talk(page, who);
      const said = await page.locator(".from-me").count();
      await page.locator("#say-it").fill("What would you give in return?");
      await page.getByRole("button", { name: "Say it" }).click();
      await expect(page.locator(".from-me")).toHaveCount(said + 1);
    }
  }
  for (let i = 0; i < 2 && !(await page.getByRole("button", { name: "Go to the table" }).count()); i++) { const was = await page.locator("h1").textContent(); await page.getByRole("button", { name: /^End the day/ }).click(); await expect(page.locator("h1")).not.toHaveText(was!); await letters(page); }
  await page.getByRole("button", { name: "Go to the table" }).click();
  for (const o of ["Over five years", "450 cubic metres a second", "Daily figures, open to all four", "Back to 180 over three years", "Cheap power from Kessin"]) await page.locator(".clauses").getByText(o, { exact: false }).first().click();
  await page.getByRole("button", { name: "Put it to the room" }).click();
  await expect(page.locator(".verdicts")).toBeVisible();
  await page.getByRole("button", { name: "Call the vote" }).click();
  await page.getByRole("button", { name: "Call the vote" }).click();
  await expect(page.locator(".score-head .fig")).toBeVisible();
  await expect(page.getByRole("heading", { name: "What people were hiding" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  expect(problems).toEqual([]);
});
