import { expect, test } from "@playwright/test";
import { openPage } from "./helpers";

test.describe("resume page", () => {
  test("shows the resume sections and a print button", async ({ page }) => {
    await openPage(page, "/resume");

    const resume = page.getByRole("article", { name: "Resume" });
    await expect(resume).toBeVisible();
    await expect(page.getByRole("button", { name: "Print" })).toBeVisible();

    for (const section of ["Summary", "Education", "Skills", "Projects"]) {
      await expect(resume.getByRole("heading", { level: 3, name: section })).toBeVisible();
    }
  });

  test("hides sections that have no content yet", async ({ page }) => {
    await openPage(page, "/resume");

    // The freshly seeded test database has no experience or certifications.
    await expect(page.getByRole("heading", { level: 3, name: "Experience" })).toHaveCount(0);
    // await expect(page.getByRole("heading", { level: 3, name: "Certifications" })).toHaveCount(0);
  });

  test("the print layout hides the website navigation, footer, and page heading", async ({ page }) => {
    await openPage(page, "/resume");

    await page.emulateMedia({ media: "print" });

    await expect(page.locator("body > header")).toBeHidden();
    await expect(page.locator("body > footer")).toBeHidden();
    await expect(page.getByRole("heading", { level: 1 })).toBeHidden();
    await expect(page.getByRole("article", { name: "Resume" })).toBeVisible();
  });
});