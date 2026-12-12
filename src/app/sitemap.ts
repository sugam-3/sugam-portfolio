import type { MetadataRoute } from "next";
import { env } from "@/lib/env";
import { prisma } from "@/lib/db";

// The pages that always exist.
const staticPaths = [
  "",
  "/about",
  "/projects",
  "/skills",
  "/education",
  "/journey",
  "/resume",
  "/contact",
];

// Next.js serves the result at /sitemap.xml. Search engines read it to
// discover every page. It is rebuilt whenever you build the site.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await prisma.project.findMany({
    where: { published: true },
    select: { slug: true, updatedAt: true },
  });

  return [
    ...staticPaths.map((path) => ({
      url: `${env.SITE_URL}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...projects.map((project) => ({
      url: `${env.SITE_URL}/projects/${project.slug}`,
      lastModified: project.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}