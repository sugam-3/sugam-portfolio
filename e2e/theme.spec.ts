import { expect, test } from "@playwright/test";
import { openPage } from "./helpers";

// Visitors who prefer a light screen, so the starting theme is known.
test.use({ colorScheme: "light" });

test.describe("theme toggle", () => {
  test("switches to the dark theme and remembers the choice", async ({ page }) => {
    await openPage(page, "/");

    const html = page.locator("html");
    const toggle = page.getByRole("button", { name: "Toggle light and dark theme" });

    await expect(html).not.toHaveClass(/dark/);

    await toggle.click();
    await expect(html).toHaveClass(/dark/);

    // The choice survives a reload, with no flash of the wrong theme.
    await page.reload();
    await expect(html).toHaveClass(/dark/);

    await toggle.click();
    await expect(html).not.toHaveClass(/dark/);

    await page.reload();
    await expect(html).not.toHaveClass(/dark/);
  });

  test("follows the visitor's system setting when nothing is saved", async ({ browser }) => {
    const context = await browser.newContext({ colorScheme: "dark" });
    const page = await context.newPage();

    await openPage(page, "/");
    await expect(page.locator("html")).toHaveClass(/dark/);

    await context.close();
  });
});