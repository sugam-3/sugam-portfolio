import { expect, test } from "@playwright/test";
import { openPage } from "./helpers";

const navigationLinks = [
  "About",
  "Projects",
  "Skills",
  "Education",
  "Journey",
  "Resume",
  "Contact",
];

test.describe("navigation on a desktop screen", () => {
  test("the homepage has a title, one main heading, and a footer", async ({ page }) => {
    await openPage(page, "/");

    await expect(page).toHaveTitle(/Sugam/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("contentinfo")).toBeVisible();
  });

  for (const name of navigationLinks) {
    test(`the "${name}" link opens the ${name} page`, async ({ page }) => {
      await openPage(page, "/");

      const navigation = page.getByRole("navigation", { name: "Main navigation" });
      const link = navigation.getByRole("link", { name, exact: true });
      await link.click();

      await expect(page).toHaveURL(new RegExp(`/${name.toLowerCase()}$`));
      await expect(page).toHaveTitle(`${name} | Sugam`);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(link).toHaveAttribute("aria-current", "page");
    });
  }

  test("the skip link is the first thing a keyboard user reaches", async ({ page }) => {
    await openPage(page, "/");

    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  });

  test("an unknown address shows the 404 page", async ({ page }) => {
    const response = await page.goto("/this-page-does-not-exist");

    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  });
});

test.describe("navigation on a phone", () => {
  test.use({ viewport: { width: 375, height: 800 } });

  test("the menu opens, navigates, and closes again", async ({ page }) => {
    await openPage(page, "/");

    const mobileNavigation = page.getByRole("navigation", { name: "Mobile navigation" });
    await expect(mobileNavigation).toBeHidden();

    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(mobileNavigation).toBeVisible();
    await expect(page.getByRole("button", { name: "Close menu" })).toBeVisible();

    await mobileNavigation.getByRole("link", { name: "About" }).click();

    await expect(page).toHaveURL(/\/about$/);
    await expect(mobileNavigation).toBeHidden();
  });
});