import { expect, test, type Page } from "@playwright/test";

const phone = (page: Page) => (page.viewportSize()?.width ?? 1280) < 1000;
/** On a phone the file and the desk take turns. */
const look = async (page: Page, at: "The file" | "Your desk") => { if (phone(page)) await page.getByRole("button", { name: at, exact: true }).click(); };
const open = async (page: Page, id: string, seat: RegExp) => {
  await page.goto(`/constitution/${id}`);
  await page.getByText(seat).first().click();
  await page.getByRole("button", { name: "Open the file" }).click();
  await expect(page.getByRole("tab", { name: "The story" })).toBeVisible();
};

test("judge a case from the folder to the signature", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
  page.on("pageerror", (e) => problems.push(e.message));
  await page.goto("/constitution");
  await page.getByRole("link", { name: /The Kharsal shutdown/ }).click();
  await page.getByLabel("Name on the judgment").fill("Justice Rao");
  await page.getByRole("button", { name: "Open the file" }).click();

  // Two papers that can't both be true.
  await page.getByRole("tab", { name: "Papers" }).click();
  await page.getByRole("button", { name: /situation report, 3 August/ }).click();
  await page.getByRole("button", { name: /^Paragraph 4/ }).click();
  await page.getByRole("button", { name: "Pin it" }).click();
  await page.getByRole("button", { name: /^Paragraph 4/ }).click();
  await page.getByRole("button", { name: /doesn't fit/ }).click();
  await page.getByRole("button", { name: "All papers" }).click();
  await page.getByRole("button", { name: /Affidavit in reply/ }).click();
  await page.getByRole("button", { name: /^Paragraph 1/ }).click();
  await expect(page.getByText("The police recommended two tehsils for 72 hours.")).toBeVisible();

  // A question nobody can answer is free. One in plain words finds its answer.
  await look(page, "Your desk");
  const ask = async (t: string) => { await page.getByLabel(/^Your question to/).fill(t); await page.getByRole("button", { name: "Ask", exact: true }).click(); };
  await ask("what is your favourite colour?");
  await expect(page.getByText(/hasn't cost you a question/)).toBeVisible();
  await expect(page.getByText("6 questions left.")).toBeVisible();
  await ask("could you have switched off only two tehsils?");
  await expect(page.getByText("It was done in Tarapur in 2021.")).toBeVisible();
  await expect(page.getByText("5 questions left.")).toBeVisible();
  await page.getByRole("tab", { name: "Hearing" }).click();
  await page.getByText("Mr. Hemant Solanki, Advocate General").first().click();
  await ask("why wasn't it published?");
  await expect(page.getByText(/I won't defend that with any enthusiasm, My Lord/)).toBeVisible();

  await page.getByRole("tab", { name: "Judgment" }).click();
  await page.getByText("Petition partly allowed").click();
  await page.getByLabel("Fact 1").fill("The police asked for two tehsils and 72 hours.");
  await page.getByRole("button", { name: "Point to the file" }).first().click();
  await page.getByRole("dialog").filter({ visible: true }).getByText("It is recommended that mobile data").click();
  await page.getByRole("dialog").filter({ visible: true }).getByRole("button", { name: "Done" }).click();
  await expect(page.locator(".cite").first()).toContainText("para 4");
  await page.getByLabel("What does the court have to decide?").fill("Was it disproportionate to cut off the whole district?");
  await expect(page.locator(".read-back")).toContainText("Was it a proportionate restriction");
  await page.getByLabel("Your answer, and why").fill("Seven tehsils were peaceful. The first order was justified in two of them and nowhere else, and the second order had nothing behind it at all.");
  await page.getByText("A bit of each").click();
  await page.locator(".law-chips").getByText("Article 19(2)").click();
  await page.getByLabel("Judgments you rely on").selectOption({ label: "Modern Dental College v. State of Madhya Pradesh" });
  await page.getByLabel(/Modern Dental College.*What did it decide/).fill("A restriction must be necessary, with no less restrictive way open.");

  await page.reload();
  if (phone(page)) await look(page, "Your desk");
  await page.getByRole("tab", { name: "Judgment" }).click();
  await expect(page.getByLabel("Fact 1")).toHaveValue("The police asked for two tehsils and 72 hours.");
  await expect(page.getByText(/things? to look at before you sign/)).toBeVisible();
  await page.getByText("Declare the second order unconstitutional").click();
  await page.getByRole("button", { name: "Hand down the judgment" }).click();
  await page.getByRole("button", { name: "Sign it" }).click();

  const score = Number(await page.locator(".score-head .fig").textContent());
  expect(score).toBeGreaterThan(15);
  expect(score).toBeLessThan(70);
  await expect(page.locator(".printed")).toContainText("Before: Justice Rao");
  await page.getByText("Where this law came from").click();
  await expect(page.getByText(/Telegraph Act of 1885/)).toBeVisible();
  await page.goto("/profile");
  await expect(page.locator(".badges .won")).toContainText("First Sitting");
  expect(problems).toEqual([]);
});

test("argue for the minister and answer the judge", async ({ page }) => {
  await open(page, "saltmere", /^Counsel for the government/);
  await look(page, "Your desk");
  await page.getByRole("tab", { name: "On your feet" }).click();
  await expect(page.getByText("Read me the verb in section 3(1), Sir Julian.")).toBeVisible();
  const say = async (t: string) => { await page.getByLabel("Your answer", { exact: true }).fill(t); await page.getByRole("button", { name: "Say it" }).click(); };
  await say("Well, the cost has gone up a great deal.");
  await expect(page.getByText("It's one word. It's in front of you.")).toBeVisible();
  await say("The word is shall, My Lady.");
  await expect(page.getByText("Shall. Thank you. We can go on from there.")).toBeVisible();
  await expect(page.getByText("How is this different from Fire Brigades Union?")).toBeVisible();
});

test("write a memo for the judge", async ({ page }) => {
  await open(page, "marchetti", /^The judge's researcher/);
  await look(page, "Your desk");
  await page.locator(".memo").getByText("Mahanoy Area School District v. B. L.").click();
  await page.getByLabel(/Why Mahanoy/).fill("Schools have less power over speech off campus.");
  await page.getByRole("button", { name: "Send it to the judge" }).click();
  await page.getByRole("button", { name: "Send it up" }).click();
  await expect(page.getByText("Your line on Mahanoy", { exact: false })).toBeAttached();
  await expect(page.locator(".score-head .fig")).toBeVisible();
});

test("nothing spills sideways", async ({ page }) => {
  for (const id of ["kharsal", "saltmere", "marchetti", "delacroix", "marlow", "wahi"]) {
    await open(page, id, /^The judge$/);
    for (const tab of ["Papers", "Arguments", "Law", "Notes"]) {
      await page.getByRole("tab", { name: tab }).click();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${id} ${tab}`).toBeLessThanOrEqual(0);
    }
  }
});

test("find a case on the shelf", async ({ page }) => {
  await page.goto("/constitution");
  await expect(page.getByText("23 cases.")).toBeVisible();
  await page.getByText("UK", { exact: true }).click();
  await expect(page.getByText(/^7 of 23 cases/)).toBeVisible();
  await expect(page.getByRole("link", { name: /Five libraries/ })).toBeVisible();
  await page.getByLabel("About").selectOption("power");
  await expect(page.getByText(/^2 of 23 cases/)).toBeVisible();
  await page.getByRole("button", { name: "Pick one for me" }).click();
  await expect(page.getByRole("button", { name: "Open the file" })).toBeVisible();
  await page.goBack();
  await expect(page.getByText(/^2 of 23 cases/)).toBeVisible();
});
