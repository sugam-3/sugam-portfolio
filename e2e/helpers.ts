import type { Page } from "@playwright/test";

// Opens a page and waits until the browser has gone quiet, which means the
// scripts have loaded and React has "hydrated" the page (attached its
// event handlers). Interacting earlier can lose typed text.
export async function openPage(page: Page, path: string) {
  await page.goto(path);
  await page.waitForLoadState("networkidle");
}