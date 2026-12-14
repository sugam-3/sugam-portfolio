import { expect, test, type Page } from "@playwright/test";
import { openPage } from "./helpers";

// Fills in the form with valid data (the email can be changed).
async function fillForm(page: Page, email = "visitor@example.com") {
  await page.getByLabel("Name", { exact: true }).fill("E2E Visitor");
  await page.getByLabel("Email", { exact: true }).fill(email);
  await page.getByLabel("Subject", { exact: true }).fill(`E2E message ${Date.now()}`);
  await page
    .getByLabel("Message", { exact: true })
    .fill("This message was sent by an automated browser test.");
}

test.describe("contact form", () => {
  test("shows an error under every empty field and focuses the first one", async ({ page }) => {
    await openPage(page, "/contact");

    await page.getByRole("button", { name: "Send message" }).click();

    await expect(page.locator("[id$='-error']")).toHaveCount(4);
    await expect(page.getByLabel("Name", { exact: true })).toBeFocused();
    await expect(page.getByLabel("Email", { exact: true })).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  test("rejects an invalid email address before sending anything", async ({ page }) => {
    await openPage(page, "/contact");

    await fillForm(page, "not-an-email");
    await page.getByRole("button", { name: "Send message" }).click();

    await expect(page.getByText("Enter a valid email address.")).toBeVisible();
    await expect(page.getByText("Thank you! Your message has been received.")).toHaveCount(0);
  });

  test("sends a valid message, confirms it, and clears the form", async ({ page }) => {
    await openPage(page, "/contact");

    await fillForm(page);
    await page.getByRole("button", { name: "Send message" }).click();

    await expect(
      page.getByText("Thank you! Your message has been received."),
    ).toBeVisible();

    for (const label of ["Name", "Email", "Subject", "Message"]) {
      await expect(page.getByLabel(label, { exact: true })).toHaveValue("");
    }
  });
});