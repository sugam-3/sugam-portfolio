import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/db";
import type {
  Project,
  ProjectChallenge,
  ProjectImage,
  ProjectStatus,
} from "@/types/project";

// DATA LAYER for projects. The pages call these functions and receive
// the same `Project` shape as before, so no page needed to change.

// Which related rows to load together with each project.
const projectInclude = {
  category: true,
  technologies: {
    include: { technology: true },
    orderBy: { sortOrder: "asc" },
  },
  images: { orderBy: { sortOrder: "asc" } },
} satisfies Prisma.ProjectInclude;

// The TypeScript type of a project row with those relations loaded.
type ProjectRow = Prisma.ProjectGetPayload<{ include: typeof projectInclude }>;

// Database value -> text shown on the website.
const statusLabels: Record<ProjectRow["status"], ProjectStatus> = {
  PLANNED: "Planned",
  IN_PROGRESS: "In progress",
  COMPLETED: "Completed",
};

function toImage(row: ProjectRow["images"][number]): ProjectImage {
  return {
    src: row.src,
    alt: row.alt,
    caption: row.caption ?? undefined, // database null -> TypeScript undefined
  };
}

// "challenges" is a JSON column, so the database cannot guarantee its
// shape. We check it before trusting it.
function parseChallenges(value: unknown): ProjectChallenge[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.flatMap((item): ProjectChallenge[] => {
    if (
      item !== null &&
      typeof item === "object" &&
      "title" in item &&
      "description" in item &&
      typeof item.title === "string" &&
      typeof item.description === "string"
    ) {
      return [{ title: item.title, description: item.description }];
    }
    return [];
  });
}

// The MAPPER: database row -> the shape the UI expects.
function toProject(row: ProjectRow): Project {
  const cover = row.images.find((image) => image.kind === "COVER");
  const diagram = row.images.find((image) => image.kind === "DIAGRAM");

  return {
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    category: row.category.name,
    status: statusLabels[row.status],
    featured: row.featured,
    technologies: row.technologies.map((link) => link.technology.name),
    githubUrl: row.githubUrl ?? undefined,
    liveUrl: row.liveUrl ?? undefined,
    cover: cover ? toImage(cover) : undefined,
    overview: row.overview,
    problem: row.problem,
    objectives: row.objectives,
    solution: row.solution,
    features: row.features,
    architecture: row.architecture,
    architectureDiagram: diagram ? toImage(diagram) : undefined,
    screenshots: row.images
      .filter((image) => image.kind === "SCREENSHOT")
      .map(toImage),
    challenges: parseChallenges(row.challenges),
    implementation: row.implementation,
    results: row.results,
    futureImprovements: row.futureImprovements,
  };
}

// SECURITY: every public query filters "published: true", so a draft
// can never reach a visitor, even by guessing its URL.

export async function getProjects(): Promise<Project[]> {
  const rows = await prisma.project.findMany({
    where: { published: true },
    include: projectInclude,
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  return rows.map(toProject);
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const rows = await prisma.project.findMany({
    where: { published: true, featured: true },
    include: projectInclude,
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  return rows.map(toProject);
}

export async function getProjectBySlug(
  slug: string,
): Promise<Project | undefined> {
  const row = await prisma.project.findFirst({
    where: { slug, published: true },
    include: projectInclude,
  });
  return row ? toProject(row) : undefined;
}

export async function getProjectsByCategory(
  categorySlug: string,
): Promise<Project[]> {
  const rows = await prisma.project.findMany({
    where: { published: true, category: { slug: categorySlug } },
    include: projectInclude,
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  return rows.map(toProject);
}