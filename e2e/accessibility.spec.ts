import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { openPage } from "./helpers";

// axe injects its own code into the page. The real Content Security Policy
// is checked separately in security.spec.ts.
test.use({ bypassCSP: true });

const paths = [
  "/",
  "/about",
  "/skills",
  "/education",
  "/journey",
  "/projects",
  "/resume",
  "/contact",
];

const wcagTags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];

// Returns a readable list of problems (an empty list means none found).
// Each entry names the rule and the exact elements that break it.
async function findViolations(page: Page): Promise<string[]> {
  const results = await new AxeBuilder({ page }).withTags(wcagTags).analyze();

  return results.violations.map((violation) => {
    const targets = violation.nodes
      .map((node) => JSON.stringify(node.target))
      .join(", ");
    return `${violation.id}: ${violation.help} -> ${targets}`;
  });
}

for (const theme of ["light", "dark"] as const) {
  test.describe(`accessibility in the ${theme} theme`, () => {
    test.beforeEach(async ({ page }) => {
      // Pretend the visitor already chose this theme.
      await page.addInitScript((value) => {
        localStorage.setItem("theme", value);
      }, theme);
    });

    for (const path of paths) {
      test(`${path} has no detectable accessibility violations`, async ({ page }) => {
        await openPage(page, path);
        expect(await findViolations(page)).toEqual([]);
      });
    }

    test("a project detail page has no detectable accessibility violations", async ({ page }) => {
      await openPage(page, "/projects");
      await page.locator("main article").first().getByRole("link").click();
      await expect(page).toHaveURL(/\/projects\/[^/]+$/);
      await page.waitForLoadState("networkidle");

      expect(await findViolations(page)).toEqual([]);
    });
  });
}