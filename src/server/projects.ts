import { projects } from "@/data/projects";
import type { Project } from "@/types/project";

// The DATA LAYER for projects. The pages ask these functions for data.
// It now reads your file (src/data/projects.ts) instead of a database.
//
// The functions stay "async" so that no page had to change.

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function getProjects(): Promise<Project[]> {
  return projects;
}

export async function getFeaturedProjects(): Promise<Project[]> {
  return projects.filter((project) => project.featured);
}

export async function getProjectBySlug(
  slug: string,
): Promise<Project | undefined> {
  return projects.find((project) => project.slug === slug);
}

// "academic" matches the category "Academic"; "ai-ml" matches "AI/ML".
export async function getProjectsByCategory(
  categorySlug: string,
): Promise<Project[]> {
  return projects.filter((project) => slugify(project.category) === categorySlug);
}