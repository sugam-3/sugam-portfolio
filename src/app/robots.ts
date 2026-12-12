import type { MetadataRoute } from "next";
import { env } from "@/lib/env";

// Next.js serves the result at /robots.txt.
// This tells search engines what they may visit.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"], // endpoints are not pages
      },
    ],
    sitemap: `${env.SITE_URL}/sitemap.xml`,
  };
}