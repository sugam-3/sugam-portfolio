import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { prisma } from "@/lib/db";
import {
  getFeaturedProjects,
  getProjectBySlug,
  getProjects,
  getProjectsByCategory,
} from "@/server/projects";

// Unique names for this run, so the tests work whatever else is in the
// database and clean up only their own rows.
const runId = Date.now();
const prefix = `test-${runId}`;
const categoryName = `Test category ${runId}`;
const categorySlug = `test-category-${runId}`;

const slugs = {
  published: `${prefix}-published`,
  draft: `${prefix}-draft`,
  featured: `${prefix}-featured`,
  featuredDraft: `${prefix}-featured-draft`,
};

const techNames = {
  first: `TestTechFirst-${runId}`,
  second: `TestTechSecond-${runId}`,
};

// The text fields every project needs.
const basicText = {
  summary: "Summary",
  overview: "Overview",
  problem: "Problem",
  solution: "Solution",
  architecture: "Architecture",
};

beforeAll(async () => {
  const category = await prisma.projectCategory.create({
    data: { name: categoryName, slug: categorySlug },
  });
  const first = await prisma.technology.create({ data: { name: techNames.first } });
  const second = await prisma.technology.create({ data: { name: techNames.second } });

  // A fully detailed, published project.
  await prisma.project.create({
    data: {
      ...basicText,
      slug: slugs.published,
      title: "Published project",
      status: "IN_PROGRESS",
      published: true,
      featured: false,
      categoryId: category.id,
      objectives: ["Objective one", "Objective two"],
      // One valid challenge, and some malformed entries that must be ignored.
      challenges: [
        { title: "Valid challenge", description: "A valid description" },
        { title: 5 },
        "just text",
      ],
      // Listed in the order second, first: the data layer must keep that order.
      technologies: {
        create: [
          { technologyId: second.id, sortOrder: 0 },
          { technologyId: first.id, sortOrder: 1 },
        ],
      },
      images: {
        create: [
          { kind: "COVER", src: "/projects/test/cover.png", alt: "Cover image", sortOrder: 0 },
          { kind: "SCREENSHOT", src: "", alt: "Screenshot one", caption: "Caption one", sortOrder: 0 },
          { kind: "SCREENSHOT", src: "", alt: "Screenshot two", sortOrder: 1 },
          { kind: "DIAGRAM", src: "", alt: "Architecture diagram", sortOrder: 0 },
        ],
      },
    },
  });

  // A draft (unpublished) project.
  await prisma.project.create({
    data: {
      ...basicText,
      slug: slugs.draft,
      title: "Draft project",
      published: false,
      categoryId: category.id,
    },
  });

  // A published AND featured project.
  await prisma.project.create({
    data: {
      ...basicText,
      slug: slugs.featured,
      title: "Featured project",
      published: true,
      featured: true,
      categoryId: category.id,
    },
  });

  // Featured, but NOT published: must never be shown.
  await prisma.project.create({
    data: {
      ...basicText,
      slug: slugs.featuredDraft,
      title: "Featured draft",
      published: false,
      featured: true,
      categoryId: category.id,
    },
  });
});

afterAll(async () => {
  // Deleting a project also deletes its images and technology links.
  await prisma.project.deleteMany({ where: { slug: { startsWith: prefix } } });
  await prisma.technology.deleteMany({
    where: { name: { in: [techNames.first, techNames.second] } },
  });
  await prisma.projectCategory.deleteMany({ where: { slug: categorySlug } });
  await prisma.$disconnect();
});

describe("projects data layer: what the public may see", () => {
  it("getProjects returns published projects only", async () => {
    const found = (await getProjects()).map((project) => project.slug);

    expect(found).toContain(slugs.published);
    expect(found).toContain(slugs.featured);
    expect(found).not.toContain(slugs.draft);
    expect(found).not.toContain(slugs.featuredDraft);
  });

  it("getProjectBySlug finds a published project but not a draft or a missing one", async () => {
    expect(await getProjectBySlug(slugs.published)).toBeDefined();
    expect(await getProjectBySlug(slugs.draft)).toBeUndefined();
    expect(await getProjectBySlug(`${prefix}-does-not-exist`)).toBeUndefined();
  });

  it("getFeaturedProjects returns featured published projects only", async () => {
    const found = (await getFeaturedProjects()).map((project) => project.slug);

    expect(found).toContain(slugs.featured);
    expect(found).not.toContain(slugs.published); // published but not featured
    expect(found).not.toContain(slugs.featuredDraft); // featured but not published
  });

  it("getProjectsByCategory returns the published projects of that category", async () => {
    const found = (await getProjectsByCategory(categorySlug)).map((project) => project.slug);

    expect([...found].sort()).toEqual([slugs.featured, slugs.published].sort());
  });
});

describe("projects data layer: mapping database rows to what the pages expect", () => {
  it("converts the status, category, and technology names", async () => {
    const project = await getProjectBySlug(slugs.published);
    if (!project) {
      throw new Error("Expected the published project to exist");
    }

    expect(project.status).toBe("In progress");
    expect(project.category).toBe(categoryName);
    expect(project.technologies).toEqual([techNames.second, techNames.first]);
    expect(project.objectives).toEqual(["Objective one", "Objective two"]);
  });

  it("turns empty database values into undefined", async () => {
    const project = await getProjectBySlug(slugs.published);
    if (!project) {
      throw new Error("Expected the published project to exist");
    }

    expect(project.githubUrl).toBeUndefined();
    expect(project.liveUrl).toBeUndefined();
  });

  it("sorts the images into cover, screenshots, and diagram", async () => {
    const project = await getProjectBySlug(slugs.published);
    if (!project) {
      throw new Error("Expected the published project to exist");
    }

    expect(project.cover?.src).toBe("/projects/test/cover.png");
    expect(project.screenshots.map((shot) => shot.alt)).toEqual([
      "Screenshot one",
      "Screenshot two",
    ]);
    expect(project.screenshots[0].caption).toBe("Caption one");
    expect(project.screenshots[1].caption).toBeUndefined();
    expect(project.architectureDiagram?.alt).toBe("Architecture diagram");
  });

  it("keeps valid challenges and ignores malformed ones", async () => {
    const project = await getProjectBySlug(slugs.published);
    if (!project) {
      throw new Error("Expected the published project to exist");
    }

    expect(project.challenges).toEqual([
      { title: "Valid challenge", description: "A valid description" },
    ]);
  });
});