import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  getFeaturedProjects,
  getProjectBySlug,
  getProjects,
  getProjectsByCategory,
} from "@/server/projects";
import { aboutSections } from "./about";
import { certifications, education } from "./education";
import { experiences } from "./experience";
import { milestones } from "./journey";
import { contact, profile } from "./profile";
import { projects } from "./projects";
import { featuredSkills, skillCategories } from "./skills";

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const webAddress = /^https?:\/\//i;

function isBlank(text: string): boolean {
  return text.trim() === "";
}

// Image paths start with "/" and point into the public folder.
function publicFileExists(source: string): boolean {
  return existsSync(path.join(process.cwd(), "public", source));
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

describe("project content", () => {
  it("every project has a unique, web-safe slug", () => {
    const slugs = projects.map((project) => project.slug);

    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) {
      expect(slug, `slug "${slug}"`).toMatch(slugPattern);
    }
  });

  it("every project has its required text and at least one technology", () => {
    for (const project of projects) {
      for (const field of [
        "title",
        "summary",
        "category",
        "overview",
        "problem",
        "solution",
      ] as const) {
        expect(isBlank(project[field]), `${field} of ${project.slug}`).toBe(false);
      }
      expect(project.technologies.length, `technologies of ${project.slug}`).toBeGreaterThan(0);
    }
  });

  it("does not repeat a technology inside one project", () => {
    for (const project of projects) {
      expect(new Set(project.technologies).size, project.slug).toBe(
        project.technologies.length,
      );
    }
  });

  it("project links are web addresses", () => {
    for (const project of projects) {
      for (const link of [project.githubUrl, project.liveUrl]) {
        if (link) {
          expect(link, `a link of ${project.slug}`).toMatch(webAddress);
        }
      }
    }
  });

  it("every local project image exists in the public folder", () => {
    for (const project of projects) {
      const images = [
        project.cover,
        ...project.screenshots,
      ];
      for (const image of images) {
        if (image && image.src !== "") {
          expect(image.src.startsWith("/"), `${image.src} must start with /`).toBe(true);
          expect(publicFileExists(image.src), `file ${image.src}`).toBe(true);
        }
      }
    }
  });
});

describe("the projects data layer", () => {
  it("returns every project, and finds each one by its slug", async () => {
    expect(await getProjects()).toHaveLength(projects.length);

    for (const project of projects) {
      expect((await getProjectBySlug(project.slug))?.title).toBe(project.title);
    }
  });

  it("returns undefined for an unknown slug", async () => {
    expect(await getProjectBySlug("no-such-project")).toBeUndefined();
  });

  it("returns only featured projects as featured", async () => {
    const featured = await getFeaturedProjects();

    expect(featured.every((project) => project.featured)).toBe(true);
    expect(featured).toHaveLength(projects.filter((project) => project.featured).length);
  });

  it("finds projects by the slug of their category", async () => {
    const category = projects[0].category;
    const found = await getProjectsByCategory(slugify(category));

    expect(found.length).toBeGreaterThan(0);
    expect(found.every((project) => slugify(project.category) === slugify(category))).toBe(true);
  });
});

describe("skills content", () => {
  it("has no repeated skill name inside a category", () => {
    for (const category of skillCategories) {
      const names = category.skills.map((skill) => skill.name);
      expect(new Set(names).size, category.id).toBe(names.length);
    }
  });

  it("only features skills that exist", () => {
    const allNames = new Set(
      skillCategories.flatMap((category) => category.skills.map((skill) => skill.name)),
    );

    for (const name of featuredSkills) {
      expect(allNames.has(name), `featured skill "${name}"`).toBe(true);
    }
  });
});

describe("profile and contact content", () => {
  it("has its required text", () => {
    for (const text of [profile.fullName, profile.headline, profile.greeting, profile.intro]) {
      expect(isBlank(text)).toBe(false);
    }
    expect(profile.bio.length).toBeGreaterThan(0);
  });

  it("uses a photo file that exists, if a photo is set", () => {
    if (profile.photo) {
      expect(profile.photo.src.startsWith("/")).toBe(true);
      expect(publicFileExists(profile.photo.src), `file ${profile.photo.src}`).toBe(true);
      expect(isBlank(profile.photo.alt)).toBe(false);
    }
  });

  it("contact links are valid", () => {
    for (const link of [contact.githubUrl, contact.linkedinUrl]) {
      if (link) {
        expect(link).toMatch(webAddress);
      }
    }
    if (contact.email) {
      expect(contact.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
    }
  });
});

describe("education, journey, about, and experience content", () => {
  it("has a degree and an institution", () => {
    expect(isBlank(education.degree)).toBe(false);
    expect(isBlank(education.institution)).toBe(false);
  });

  it("every certification has a name, an issuer, and a year", () => {
    for (const certification of certifications) {
      expect(isBlank(certification.name)).toBe(false);
      expect(isBlank(certification.issuer)).toBe(false);
      expect(certification.year).toMatch(/^\d{4}$/);
    }
  });

  it("has unique milestone titles", () => {
    const titles = milestones.map((milestone) => milestone.title);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("has at least one academic milestone for the Education page", () => {
    expect(milestones.some((milestone) => milestone.track === "academic")).toBe(true);
  });

  it("has unique about-section ids", () => {
    const ids = aboutSections.map((section) => section.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("every experience has its required fields", () => {
    for (const experience of experiences) {
      for (const field of ["type", "role", "organization", "period", "description"] as const) {
        expect(isBlank(experience[field]), `${field} of ${experience.role}`).toBe(false);
      }
    }
  });
});