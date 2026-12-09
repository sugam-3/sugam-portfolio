import { projects } from "@/data/projects";
import type { Project } from "@/types/project";

// The DATA LAYER. Pages ask these functions for data and never read
// data/projects.ts directly.
//
// They are "async" even though static data is instant. In Phase 7 they
// will query PostgreSQL, which takes time. Making them async now means
// no page needs to change then.

export async function getProjects(): Promise<Project[]> {
  return projects;
}

export async function getProjectBySlug(
  slug: string,
): Promise<Project | undefined> {
  return projects.find((project) => project.slug === slug);
}

export async function getFeaturedProjects(): Promise<Project[]> {
  return projects.filter((project) => project.featured);
}