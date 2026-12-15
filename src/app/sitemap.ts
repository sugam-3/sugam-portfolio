import type { MetadataRoute } from "next";
import { env } from "@/lib/env";
import { getProjects } from "@/server/projects";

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
  const projects = await getProjects();

  return [
    ...staticPaths.map((path) => ({
      url: `${env.SITE_URL}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...projects.map((project) => ({
      url: `${env.SITE_URL}/projects/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}