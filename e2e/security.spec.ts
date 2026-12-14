import { expect, test } from "@playwright/test";
import { openPage } from "./helpers";

test.describe("security", () => {
  test("pages carry the security headers and hide the framework name", async ({ request }) => {
    const response = await request.get("/about");
    const headers = response.headers();

    const policy = headers["content-security-policy"];
    expect(policy).toContain("default-src 'self'");
    expect(policy).toContain("object-src 'none'");
    expect(policy).toContain("frame-ancestors 'none'");

    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["permissions-policy"]).toContain("camera=()");
    expect(headers["x-powered-by"]).toBeUndefined();
  });

  test("no page triggers a Content Security Policy violation", async ({ page }) => {
    const violations: string[] = [];
    page.on("console", (message) => {
      if (/content security policy/i.test(message.text())) {
        violations.push(message.text());
      }
    });

    for (const path of ["/", "/about", "/skills", "/education", "/journey", "/projects", "/resume", "/contact"]) {
      await openPage(page, path);
    }

    // Use the interactive parts too: theme toggle and project search.
    await page.getByRole("button", { name: "Toggle light and dark theme" }).click();
    await openPage(page, "/projects");
    await page.getByLabel("Search projects").fill("test");

    expect(violations).toEqual([]);
  });

  test("the health endpoint reports a working database", async ({ request }) => {
    const response = await request.get("/api/health");

    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual({ status: "ok", database: "connected" });
  });

  test("the contact API refuses requests that are not JSON", async ({ request }) => {
    const response = await request.post("/api/contact", {
      headers: { "content-type": "text/plain" },
      data: "hello",
    });

    expect(response.status()).toBe(415);
  });

  test("the contact API rejects broken or invalid input", async ({ request }) => {
    const broken = await request.post("/api/contact", {
      headers: { "content-type": "application/json" },
      data: "{not valid json",
    });
    expect(broken.status()).toBe(400);

    const invalid = await request.post("/api/contact", {
      data: { name: "A", email: "nope", subject: "Hi", message: "short" },
    });
    expect(invalid.status()).toBe(400);
    const body = (await invalid.json()) as { fieldErrors?: Record<string, unknown> };
    expect(body.fieldErrors).toHaveProperty("email");
  });
});