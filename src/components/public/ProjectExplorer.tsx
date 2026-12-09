"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { ProjectGalleryCard } from "@/components/public/ProjectGalleryCard";
import { Button } from "@/components/ui/Button";
import {
  ALL_FILTER,
  PROJECT_STATUSES,
  filterProjects,
  type ProjectFilters,
} from "@/lib/project-filters";
import { cn } from "@/lib/utils";
import type { ProjectSummary } from "@/types/project";

type ProjectExplorerProps = {
  projects: ProjectSummary[];
  categories: string[];
};

// A Client Component: it needs to react instantly as the visitor types
// or clicks, so it runs in the browser. The server loaded the projects
// and passed them in as props.
export function ProjectExplorer({ projects, categories }: ProjectExplorerProps) {
  // State = values React remembers and re-renders when they change.
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(ALL_FILTER);
  const [status, setStatus] = useState<ProjectFilters["status"]>(ALL_FILTER);

  // useMemo re-runs the filter only when one of its inputs changes.
  const filteredProjects = useMemo(
    () => filterProjects(projects, { query, category, status }),
    [projects, query, category, status],
  );

  const hasActiveFilters =
    query !== "" || category !== ALL_FILTER || status !== ALL_FILTER;

  function resetFilters() {
    setQuery("");
    setCategory(ALL_FILTER);
    setStatus(ALL_FILTER);
  }

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Search box */}
        <div className="relative w-full max-w-md">
          <label htmlFor="project-search" className="sr-only">
            Search projects
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by title, technology, or keyword"
            className="h-11 w-full rounded-md border border-border bg-background pl-10 pr-3 text-sm placeholder:text-muted"
          />
        </div>

        {/* Status dropdown */}
        <div className="flex items-center gap-3">
          <label htmlFor="project-status" className="text-sm text-muted">
            Status
          </label>
          <select
            id="project-status"
            value={status}
            onChange={(event) =>
              setStatus(event.target.value as ProjectFilters["status"])
            }
            className="h-11 rounded-md border border-border bg-background px-3 text-sm"
          >
            <option value={ALL_FILTER}>All</option>
            {PROJECT_STATUSES.map((projectStatus) => (
              <option key={projectStatus} value={projectStatus}>
                {projectStatus}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Category buttons. aria-pressed tells screen readers which is selected. */}
      <div
        role="group"
        aria-label="Filter by category"
        className="mt-4 flex flex-wrap gap-2"
      >
        {[ALL_FILTER, ...categories].map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
            className={cn(
              "rounded-md border px-3 py-1.5 text-sm transition-colors",
              category === item
                ? "border-foreground bg-foreground text-background"
                : "border-border text-muted hover:text-foreground",
            )}
          >
            {item}
          </button>
        ))}
      </div>

      {/* aria-live: screen readers announce the new count after each change */}
      <p aria-live="polite" className="mt-8 text-sm text-muted">
        Showing {filteredProjects.length} of {projects.length} projects
      </p>

      {filteredProjects.length > 0 ? (
        <ul className="mt-6 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <li key={project.slug}>
              <ProjectGalleryCard project={project} />
            </li>
          ))}
        </ul>
      ) : (
        // Empty state
        <div className="mt-6 border border-dashed border-border p-10 text-center">
          <p className="font-medium">No projects match your filters.</p>
          <p className="mt-1 text-sm text-muted">
            Try a different search term or clear the filters.
          </p>
          {hasActiveFilters && (
            <Button
              variant="secondary"
              size="sm"
              className="mt-4"
              onClick={resetFilters}
            >
              Clear filters
            </Button>
          )}
        </div>
      )}
    </div>
  );
}