import { describe, expect, it } from "vitest";
import type { ProjectSummary } from "@/types/project";
import {
  ALL_FILTER,
  filterProjects,
  getCategories,
  type ProjectFilters,
} from "./project-filters";

// A small fixed list of projects to filter.
const projects: ProjectSummary[] = [
  {
    slug: "web-app",
    title: "Web App",
    summary: "A full-stack web application",
    category: "Full-stack",
    status: "In progress",
    technologies: ["Next.js", "PostgreSQL"],
  },
  {
    slug: "classifier",
    title: "Image Classifier",
    summary: "Machine learning model",
    category: "AI/ML",
    status: "Completed",
    technologies: ["Python", "TensorFlow"],
  },
  {
    slug: "thesis",
    title: "Thesis Tracker",
    summary: "Academic tool",
    category: "Academic",
    status: "Planned",
    technologies: ["Next.js"],
  },
];

const noFilters: ProjectFilters = {
  query: "",
  category: ALL_FILTER,
  status: ALL_FILTER,
};

function slugsOf(list: ProjectSummary[]): string[] {
  return list.map((project) => project.slug);
}

describe("filterProjects", () => {
  it("returns every project when no filter is set", () => {
    expect(slugsOf(filterProjects(projects, noFilters))).toEqual([
      "web-app",
      "classifier",
      "thesis",
    ]);
  });

  it("matches the search text against the title, ignoring case", () => {
    const result = filterProjects(projects, { ...noFilters, query: "image CLASSIFIER" });
    expect(slugsOf(result)).toEqual(["classifier"]);
  });

  it("matches the search text against technology names", () => {
    expect(
      slugsOf(filterProjects(projects, { ...noFilters, query: "tensorflow" })),
    ).toEqual(["classifier"]);
    expect(
      slugsOf(filterProjects(projects, { ...noFilters, query: "next.js" })),
    ).toEqual(["web-app", "thesis"]);
  });

  it("matches the search text against the summary", () => {
    const result = filterProjects(projects, { ...noFilters, query: "academic tool" });
    expect(slugsOf(result)).toEqual(["thesis"]);
  });

  it("ignores spaces around the search text", () => {
    const result = filterProjects(projects, { ...noFilters, query: "   tensorflow  " });
    expect(slugsOf(result)).toEqual(["classifier"]);
  });

  it("filters by category", () => {
    const result = filterProjects(projects, { ...noFilters, category: "AI/ML" });
    expect(slugsOf(result)).toEqual(["classifier"]);
  });

  it("filters by status", () => {
    const result = filterProjects(projects, { ...noFilters, status: "Planned" });
    expect(slugsOf(result)).toEqual(["thesis"]);
  });

  it("combines search, category, and status", () => {
    const matching = filterProjects(projects, {
      query: "next.js",
      category: "Full-stack",
      status: "In progress",
    });
    expect(slugsOf(matching)).toEqual(["web-app"]);

    const conflicting = filterProjects(projects, {
      query: "next.js",
      category: "AI/ML",
      status: ALL_FILTER,
    });
    expect(conflicting).toEqual([]);
  });

  it("returns an empty list when nothing matches", () => {
    const result = filterProjects(projects, { ...noFilters, query: "zzzz-no-match" });
    expect(result).toEqual([]);
  });
});

describe("getCategories", () => {
  it("returns each category once, sorted A to Z", () => {
    const withDuplicate: ProjectSummary[] = [
      ...projects,
      { ...projects[0], slug: "another-web-app" },
    ];

    expect(getCategories(withDuplicate)).toEqual([
      "AI/ML",
      "Academic",
      "Full-stack",
    ]);
  });
});