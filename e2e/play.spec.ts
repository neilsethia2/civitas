import { expect, test, type Page } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.clock.install({ time: new Date() });
  await page.addInitScript(() => { Object.defineProperty(navigator, "clipboard", { value: { writeText: async (t: string) => { (window as any).copied = t; } } }); });
});
const answer = async (page: Page, text: string) => { await page.getByRole("textbox").fill(text); await page.getByRole("button", { name: "Answer" }).click(); };
const next = (page: Page) => page.getByRole("button", { name: /Next question|See how you did/ }).click();

// The first set, whichever day of the rotation the tests run on.
const first = "/daily/2027-01-01";

test("play a day from start to finish, with a refresh in the middle", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
  page.on("pageerror", (e) => problems.push(e.message));
  await page.goto(first);
  await expect(page.getByText("The light has gone out of our lives")).toBeVisible();
  await answer(page, "gandhi");
  await expect(page.getByText("What had happened?", { exact: false }).last()).toBeVisible();
  await expect(page.getByText("4 tries left")).toBeVisible();
  await answer(page, "Indira Gandhi was killed");
  await expect(page.getByText("Nehru had been dead a long time by then.")).toBeVisible();
  await page.getByRole("button", { name: /Give me a hint/ }).click();
  await expect(page.getByText("Broadcast on All India Radio on the evening")).toBeVisible();

  await page.reload();
  await expect(page.getByText("3 tries left")).toBeVisible();
  await expect(page.getByText("Broadcast on All India Radio on the evening")).toBeVisible();

  await answer(page, "Gandhi had been shot");
  await expect(page.getByText("Mahatma Gandhi had been assassinated")).toBeVisible();
  await expect(page.locator(".stamp b")).toHaveText("70");
  for (const a of ["fulton", "ambedkar", "tallentyre", "olympe de gouges"]) { await next(page); await answer(page, a); }
  await next(page);
  await expect(page.locator(".result h1 .fig")).toHaveText("470");
  await page.getByRole("button", { name: "Copy result" }).click();
  expect(await page.evaluate(() => (window as any).copied)).toContain("470/500");

  await page.goto("/notebook");
  await expect(page.locator(".notes li")).toHaveCount(5);
  await page.goto("/");
  await expect(page.locator(".pin")).toHaveCount(4);
  expect(problems).toEqual([]);
});

test("give up, and run out of tries", async ({ page }) => {
  await page.goto(first);
  await page.getByRole("button", { name: "I don't know" }).click();
  await page.getByRole("button", { name: "Yes, show me" }).click();
  await expect(page.locator(".stamp b")).toHaveText("0");
  await next(page);
  for (const a of ["zurich", "yalta", "paris", "rome"]) await answer(page, a);
  await expect(page.getByText("That was your last try.")).toBeVisible();
  await expect(page.getByRole("link", { name: "I think I was right" })).toHaveAttribute("href", /github\.com\/neilsethia2\/civitas\/issues\/new/);
});

test("set up a practice round", async ({ page }) => {
  await page.goto("/practice");
  await page.getByText("Viva").click();
  await page.getByText("Indian independence movement").click();
  await expect(page.getByText(/fits|fit/).last()).toBeVisible();
  await page.getByRole("button", { name: "Start" }).click();
  await expect(page.getByText("1 try left")).toBeVisible();
  await expect(page.getByRole("button", { name: /hint/ })).toHaveCount(0);
  await answer(page, "nobody in particular");
  await expect(page.locator(".stamp b")).toHaveText("0");
});

test("every building in the city is a way in", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Civitas" })).toBeVisible();
  for (const [name, path] of [["Who Said It?", "/who-said-it"], ["The Constitution Challenge", "/constitution"], ["Political Detective", "/detective"], ["The Prime Minister Simulator", "/prime-minister"], ["Crisis Room", "/crisis-room"]] as const) {
    await page.goto("/");
    await page.locator(".plots").getByRole("link", { name }).click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
    await expect(page.locator(".masthead h1")).toHaveText(name);
  }
});

test("the front page fills the window", async ({ page }) => {
  for (const path of ["/", "/who-said-it", "/notebook", "/profile", "/constitution", "/detective", "/prime-minister", "/crisis-room"]) {
    await page.goto(path);
    expect(await page.locator(".room").evaluate((e) => e.getBoundingClientRect().width), path).toBeGreaterThan((page.viewportSize()!.width) - 20);
  }
});

test("choices stick, and nothing overflows sideways", async ({ page }) => {
  await page.goto("/preferences");
  await page.getByText("After dark").click();
  await page.getByText("Typewriter").click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-look", "dark");
  await expect(page.locator("html")).toHaveAttribute("data-lettering", "typescript");
  for (const p of ["/", "/who-said-it", first, "/practice", "/profile", "/notebook", "/sources", "/preferences"]) {
    await page.goto(p);
    await page.waitForTimeout(150);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), p).toBeLessThanOrEqual(0);
  }
});
