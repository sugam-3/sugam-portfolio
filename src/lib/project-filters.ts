import type { ProjectStatus, ProjectSummary } from "@/types/project";

// Pure functions: same input always gives the same output, with no
// side effects. That makes them easy to test (we will do that in Phase 14).

export const ALL_FILTER = "All";

export const PROJECT_STATUSES: ProjectStatus[] = [
  "Completed",
  "In progress",
  "Planned",
];

export type ProjectFilters = {
  query: string;
  category: string;
  status: ProjectStatus | typeof ALL_FILTER;
};

// The distinct categories that exist in the data, sorted A to Z.
export function getCategories(projects: ProjectSummary[]): string[] {
  return Array.from(new Set(projects.map((project) => project.category))).sort();
}

export function filterProjects(
  projects: ProjectSummary[],
  filters: ProjectFilters,
): ProjectSummary[] {
  const query = filters.query.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory =
      filters.category === ALL_FILTER || project.category === filters.category;

    const matchesStatus =
      filters.status === ALL_FILTER || project.status === filters.status;

    // Search across title, summary, category, and technology names.
    const searchableText = [
      project.title,
      project.summary,
      project.category,
      ...project.technologies,
    ]
      .join(" ")
      .toLowerCase();
    const matchesQuery = query === "" || searchableText.includes(query);

    return matchesCategory && matchesStatus && matchesQuery;
  });
}