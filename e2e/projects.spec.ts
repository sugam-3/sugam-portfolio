import { expect, test } from "@playwright/test";
import { openPage } from "./helpers";

test.describe("projects gallery", () => {
  test("search, the empty state, and clearing the filters work", async ({ page }) => {
    await openPage(page, "/projects");

    const cards = page.locator("main article");
    await expect(cards.first()).toBeVisible();
    const total = await cards.count();
    const firstTitle = (
      await cards.first().getByRole("heading", { level: 3 }).innerText()
    ).trim();

    const search = page.getByLabel("Search projects");

    // Searching for a real title keeps that project in the list.
    await search.fill(firstTitle);
    await expect(cards.first()).toContainText(firstTitle);

    // Searching for nonsense empties the list and shows a helpful message.
    await search.fill("zzzz-no-such-project");
    await expect(page.getByText("No projects match your filters.")).toBeVisible();
    await expect(cards).toHaveCount(0);
    await expect(page.getByText(`Showing 0 of ${total} projects`)).toBeVisible();

    // "Clear filters" brings everything back.
    await page.getByRole("button", { name: "Clear filters" }).click();
    await expect(cards).toHaveCount(total);
    await expect(search).toHaveValue("");
  });

  test("a category button narrows the list and shows its pressed state", async ({ page }) => {
    await openPage(page, "/projects");

    const cards = page.locator("main article");
    const total = await cards.count();

    const group = page.getByRole("group", { name: "Filter by category" });
    const buttons = group.getByRole("button");
    test.skip((await buttons.count()) < 2, "Needs at least one category besides All");

    const categoryButton = buttons.nth(1);
    const categoryName = (await categoryButton.innerText()).trim();
    await categoryButton.click();

    await expect(categoryButton).toHaveAttribute("aria-pressed", "true");
    await expect(group.getByRole("button", { name: "All", exact: true })).toHaveAttribute(
      "aria-pressed",
      "false",
    );

    expect(await cards.count()).toBeLessThanOrEqual(total);
    for (const card of await cards.all()) {
      await expect(card).toContainText(categoryName);
    }

    // "All" shows everything again.
    await group.getByRole("button", { name: "All", exact: true }).click();
    await expect(cards).toHaveCount(total);
  });

  test("the status dropdown only shows projects with that status", async ({ page }) => {
    await openPage(page, "/projects");

    await page.getByLabel("Status").selectOption("Completed");

    for (const card of await page.locator("main article").all()) {
      await expect(card).toContainText("Completed");
    }
  });

  test("a project card opens its detail page with every section", async ({ page }) => {
    await openPage(page, "/projects");

    const firstLink = page.locator("main article").first().getByRole("link");
    const title = (await firstLink.innerText()).trim();
    await firstLink.click();

    await expect(page).toHaveURL(/\/projects\/[^/]+$/);
    await expect(page).toHaveTitle(`${title} | Sugam`);
    await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();

    const sections = [
      "Overview",
      "Problem statement",
      "Objectives",
      "Proposed solution",
      "Features",
      "Technologies",
      "System architecture",
      "Challenges",
      "Implementation details",
      "Results",
      "Future improvements",
    ];
    for (const section of sections) {
      await expect(page.getByRole("heading", { level: 2, name: section })).toBeVisible();
    }
  });

  test("a project that does not exist shows the 404 page", async ({ page }) => {
    const response = await page.goto("/projects/no-such-project");

    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  });
});