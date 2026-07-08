import { expect, test } from "@playwright/test";

const paidPages = [
  "/services/assisted-itr-filing",
  "/services/gst-return-filing",
  "/services/bookkeeping-accounting",
  "/contact"
];

test.describe("paid landing pages", () => {
  for (const path of paidPages) {
    test(`${path} has production lead path and no horizontal overflow`, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator("h1")).toBeVisible();
      await expect(
        page.getByText(/I agree that Taxblock may contact me about this enquiry\./i)
      ).toBeVisible();
      await expect(page.locator("a[href^='tel:']").first()).toBeVisible();
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1);
    });
  }

  test("contact form fires form_start without PII", async ({ page }) => {
    const events: unknown[] = [];
    await page.addInitScript(() => {
      window.addEventListener("taxblock:conversion", (event) => {
        // @ts-expect-error test bridge
        window.__taxblockEvents = [...(window.__taxblockEvents ?? []), event.detail];
      });
    });
    await page.goto("/contact?utm_source=qa&utm_medium=test&gclid=test-gclid");
    await page.getByLabel(/Name/i).fill("Taxblock QA");
    const captured = await page.evaluate(() => {
      // @ts-expect-error test bridge
      return window.__taxblockEvents ?? [];
    });
    events.push(...captured);
    expect(JSON.stringify(events)).toContain("form_start");
    expect(JSON.stringify(events)).not.toContain("Taxblock QA");
  });
});
