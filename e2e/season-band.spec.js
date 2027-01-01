import { test, expect } from "@playwright/test";

// ?date= låtsas att det är ett annat datum
const home = (page, today) => page.goto(`/?date=${today}`);

test("januari tar över efter julen och visar bara januari", async ({ page }) => {
  await home(page, "2027-01-02");
  await expect(page.locator("#januariBand")).toBeVisible();
  await expect(page.locator("#julBand")).toBeHidden();
  const months = await page.locator("#januariEvents .ev .m").allTextContents();
  expect(months.length).toBeGreaterThan(0);
  expect(new Set(months)).toEqual(new Set(["JAN"]));
});

test("jul visas i december, inget säsongsband i februari", async ({ page }) => {
  await home(page, "2026-12-20");
  await expect(page.locator("#julBand")).toBeVisible();
  await expect(page.locator("#januariBand")).toBeHidden();
  await expect(page.locator("#helgenBand")).toBeVisible();
  await home(page, "2027-02-01");
  await expect(page.locator("#todayBriefFeature")).toBeAttached();
  await expect(page.locator("#januariBand")).toBeHidden();
  await expect(page.locator("#helgenBand")).toBeVisible();
});

test("helgen visas i januari först när något händer inom en vecka", async ({ page }) => {
  await home(page, "2027-01-20");
  await expect(page.locator("#januariBand")).toBeVisible();
  await expect(page.locator("#helgenBand")).toBeVisible();
});

test("rutt och tipsa är dolda på startsidan", async ({ page }) => {
  await home(page, "2027-01-02");
  await expect(page.locator('[data-sec="rutt"]')).toBeHidden();
  await expect(page.locator('[data-sec="tipsa"]')).toBeHidden();
  await expect(page.locator('[data-sec="nyhetsbrev"]')).toBeVisible();
});

test("få kort kläms inte ihop i mobilen", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await home(page, "2027-01-20");
  const card = page.locator("#januariEvents .ev").first();
  await card.scrollIntoViewIfNeeded();
  await expect.poll(async () => (await card.boundingBox()).width).toBeGreaterThan(200);
});
