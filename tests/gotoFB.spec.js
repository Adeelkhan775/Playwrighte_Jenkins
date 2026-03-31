import { test, expect, defineConfig, devices } from "@playwright/test"

test("Go to google", async ({ page }) => {
    await page.goto("https://www.facebook.com/");

})