import { expect, test } from "@playwright/test";

test.describe("search engines and social sharing", () => {
  test("pages have their own description", async ({ page }) => {
    for (const path of ["/about", "/skills", "/projects", "/resume"]) {
      await page.goto(path);

      const description = await page
        .locator('meta[name="description"]')
        .getAttribute("content");
      expect(description?.length ?? 0, `description of ${path}`).toBeGreaterThan(20);
    }
  });

  test("social sharing tags use full web addresses", async ({ page, baseURL }) => {
    await page.goto("/");

    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", /Sugam/);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      "content",
      "summary_large_image",
    );

    const image = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(image).toContain("opengraph-image");
    expect(image?.startsWith(`${baseURL}/`)).toBe(true);
  });

  test("the homepage describes its owner with structured data", async ({ page }) => {
    await page.goto("/");

    const json = await page.locator('script[type="application/ld+json"]').textContent();
    const data = JSON.parse(json ?? "{}") as Record<string, unknown>;

    expect(data["@type"]).toBe("Person");
    expect(data.name).toBe("Sugam");
  });

  test("robots.txt and sitemap.xml are served", async ({ request, baseURL }) => {
    const robots = await request.get("/robots.txt");
    expect(robots.ok()).toBe(true);
    const robotsText = await robots.text();
    expect(robotsText).toContain("Disallow: /api/");
    expect(robotsText).toContain(`Sitemap: ${baseURL}/sitemap.xml`);

    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.ok()).toBe(true);
    const sitemapText = await sitemap.text();
    expect(sitemapText).toContain(`<loc>${baseURL}/projects</loc>`);
    expect(sitemapText).toContain(`<loc>${baseURL}/resume</loc>`);
  });

  test("the generated share image is a real picture", async ({ request }) => {
    const response = await request.get("/opengraph-image");

    expect(response.ok()).toBe(true);
    expect(response.headers()["content-type"]).toContain("image/png");
  });
});