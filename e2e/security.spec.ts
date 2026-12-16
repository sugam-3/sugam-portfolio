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

  test("the health endpoint says the site is running", async ({ request }) => {
    const response = await request.get("/api/health");

    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual({ status: "ok" });
  });
});

test.describe("the contact API", () => {
  const validMessage = {
    name: "API Test",
    email: "api-test@example.com",
    subject: "API test subject",
    message: "This message was sent by an automated API test.",
  };

  test("refuses requests that are not JSON", async ({ request }) => {
    const response = await request.post("/api/contact", {
      headers: { "content-type": "text/plain" },
      data: "hello",
    });

    expect(response.status()).toBe(415);
  });

  test("rejects broken or invalid input", async ({ request }) => {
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

  test("accepts a valid message", async ({ request }) => {
    const response = await request.post("/api/contact", {
      headers: { "x-forwarded-for": `e2e-valid-${Date.now()}` },
      data: { ...validMessage, subject: `API test ${Date.now()}` },
    });

    expect(response.status()).toBe(201);
  });

  test("pretends to accept a message that fills the hidden honeypot field", async ({ request }) => {
    const response = await request.post("/api/contact", {
      headers: { "x-forwarded-for": `e2e-honeypot-${Date.now()}` },
      data: { ...validMessage, hpField: "http://spam.example" },
    });

    expect(response.status()).toBe(201);
  });

  test("limits how often one visitor can send", async ({ request }) => {
    const visitor = `e2e-limit-${Date.now()}`;
    const statuses: number[] = [];
    let retryAfter: string | undefined;

    // Empty messages are rejected as invalid, but still count toward the limit.
    for (let attempt = 0; attempt < 6; attempt += 1) {
      const response = await request.post("/api/contact", {
        headers: { "x-forwarded-for": visitor },
        data: {},
      });
      statuses.push(response.status());
      retryAfter = response.headers()["retry-after"];
    }

    expect(statuses).toEqual([400, 400, 400, 400, 400, 429]);
    expect(retryAfter).toBeDefined();
  });
});