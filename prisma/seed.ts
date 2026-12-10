import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { aboutSections } from "../src/data/about";
import { coursework } from "../src/data/education";
import {
  aboutPreview,
  careerInterests,
  educationOverview,
  heroContent,
  learningFocus,
} from "../src/data/home";
import { projects } from "../src/data/projects";
import { skillCategories } from "../src/data/skills";

// ---------------------------------------------------------------------
// SEED SCRIPT
// Loads the placeholder content from src/data/*.ts into the database.
// It refuses to run if the database already has content, so it can never
// overwrite work you did later through the admin dashboard.
// ---------------------------------------------------------------------

// The static files use readable labels; the database uses enum values.
const projectStatusMap = {
  Planned: "PLANNED",
  "In progress": "IN_PROGRESS",
  Completed: "COMPLETED",
} as const;

const skillLevelMap = {
  Comfortable: "COMFORTABLE",
  Learning: "LEARNING",
  Exploring: "EXPLORING",
} as const;

// Skills shown in the homepage "Technical expertise" section.
const featuredSkills = new Set([
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "PostgreSQL",
  "Prisma ORM",
  "Machine learning",
  "Artificial intelligence",
]);

type MilestoneSeed = {
  periodLabel: string;
  title: string;
  subtitle?: string;
  description?: string;
  status: "COMPLETED" | "CURRENT" | "PLANNED";
  track: "ACADEMIC" | "CAREER";
};

// Placeholder milestones. Text in [brackets] must be replaced with real
// information later, through the admin dashboard.
const milestones: MilestoneSeed[] = [
  {
    periodLabel: "[Year]",
    title: "Learned HTML, CSS, and JavaScript",
    description: "Built the web fundamentals that everything else rests on.",
    status: "COMPLETED",
    track: "CAREER",
  },
  {
    periodLabel: "[Year]",
    title: "Started Bachelor of Computer Engineering",
    subtitle: "[Your college name]",
    status: "COMPLETED",
    track: "ACADEMIC",
  },
  {
    periodLabel: "Now",
    title: "Eighth semester (final year)",
    status: "CURRENT",
    track: "ACADEMIC",
  },
  {
    periodLabel: "Now",
    title: "Learning React and full-stack development",
    description:
      "Working through Next.js, TypeScript, databases, and deployment.",
    status: "CURRENT",
    track: "CAREER",
  },
  {
    periodLabel: "Now",
    title: "Building this portfolio",
    description:
      "Designing and developing it phase by phase, from the interface to deployment.",
    status: "CURRENT",
    track: "CAREER",
  },
  {
    periodLabel: "[Expected year]",
    title: "Graduate in Computer Engineering",
    status: "PLANNED",
    track: "ACADEMIC",
  },
  {
    periodLabel: "Future",
    title: "Pursue international career opportunities",
    description:
      "Software engineering roles, with AI/ML as a growing interest.",
    status: "PLANNED",
    track: "CAREER",
  },
];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function requireId(ids: Map<string, string>, key: string): string {
  const id = ids.get(key);
  if (!id) {
    throw new Error(`Missing id for "${key}"`);
  }
  return id;
}

async function main() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    console.error("DATABASE_URL is not set. Check your .env file.");
    process.exit(1);
  }

  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString }),
  });

  try {
    // Safety check: never seed a database that already has content.
    const existing =
      (await prisma.project.count()) + (await prisma.profile.count());
    if (existing > 0) {
      console.log("Database already contains content. Seeding skipped.");
      console.log("To start over (development only): npm run db:reset");
      return;
    }

    console.log("Seeding database...");

    // Profile
    await prisma.profile.create({
      data: {
        fullName: "Sugam",
        headline: "Full-Stack Developer | AI/ML Enthusiast",
        greeting: heroContent.greeting,
        intro: heroContent.intro,
        bio: aboutPreview.paragraphs.join("\n\n"),
        location: "Nepal",
        learningFocus,
        careerInterests,
      },
    });

    // About page sections
    await prisma.aboutSection.createMany({
      data: aboutSections.map((section, index) => ({
        slug: section.id,
        eyebrow: section.eyebrow,
        title: section.title,
        body: section.paragraphs.join("\n\n"),
        sortOrder: index,
      })),
    });

    // Skill categories, each with its skills
    for (const [index, category] of skillCategories.entries()) {
      await prisma.skillCategory.create({
        data: {
          slug: category.id,
          title: category.title,
          description: category.description,
          sortOrder: index,
          skills: {
            create: category.skills.map((skill, skillIndex) => ({
              name: skill.name,
              level: skillLevelMap[skill.level],
              featured: featuredSkills.has(skill.name),
              sortOrder: skillIndex,
            })),
          },
        },
      });
    }

    // Education
    await prisma.education.create({
      data: {
        degree: educationOverview.degree,
        institution: educationOverview.institution,
        university: educationOverview.university,
        periodLabel: educationOverview.period,
        status: educationOverview.status,
        coursework,
        sortOrder: 0,
      },
    });

    // Journey and academic timeline entries
    await prisma.careerMilestone.createMany({
      data: milestones.map((milestone, index) => ({
        ...milestone,
        sortOrder: index,
      })),
    });

    // Project categories
    const categoryNames = Array.from(new Set(projects.map((p) => p.category)));
    const categoryIds = new Map<string, string>();
    for (const [index, name] of categoryNames.entries()) {
      const created = await prisma.projectCategory.create({
        data: { name, slug: slugify(name), sortOrder: index },
      });
      categoryIds.set(name, created.id);
    }

    // Technologies (each name once, shared by all projects)
    const technologyNames = Array.from(
      new Set(projects.flatMap((project) => project.technologies)),
    );
    const technologyIds = new Map<string, string>();
    for (const name of technologyNames) {
      const created = await prisma.technology.create({ data: { name } });
      technologyIds.set(name, created.id);
    }

    // Projects, with their images and technology links
    for (const [index, project] of projects.entries()) {
      await prisma.project.create({
        data: {
          slug: project.slug,
          title: project.title,
          summary: project.summary,
          status: projectStatusMap[project.status],
          featured: project.featured,
          published: true,
          githubUrl: project.githubUrl,
          liveUrl: project.liveUrl,
          overview: project.overview,
          problem: project.problem,
          solution: project.solution,
          architecture: project.architecture,
          objectives: project.objectives,
          features: project.features,
          implementation: project.implementation,
          results: project.results,
          futureImprovements: project.futureImprovements,
          challenges: project.challenges,
          sortOrder: index,
          category: {
            connect: { id: requireId(categoryIds, project.category) },
          },
          technologies: {
            create: project.technologies.map((name, techIndex) => ({
              sortOrder: techIndex,
              technology: { connect: { id: requireId(technologyIds, name) } },
            })),
          },
          images: {
            create: [
              ...(project.cover
                ? [
                    {
                      kind: "COVER" as const,
                      src: project.cover.src,
                      alt: project.cover.alt,
                      caption: project.cover.caption,
                      sortOrder: 0,
                    },
                  ]
                : []),
              ...project.screenshots.map((screenshot, shotIndex) => ({
                kind: "SCREENSHOT" as const,
                src: screenshot.src,
                alt: screenshot.alt,
                caption: screenshot.caption,
                sortOrder: shotIndex,
              })),
              ...(project.architectureDiagram
                ? [
                    {
                      kind: "DIAGRAM" as const,
                      src: project.architectureDiagram.src,
                      alt: project.architectureDiagram.alt,
                      caption: project.architectureDiagram.caption,
                      sortOrder: 0,
                    },
                  ]
                : []),
            ],
          },
        },
      });
    }

    // Summary
    console.log("Seed complete:");
    console.log("  profile:           ", await prisma.profile.count());
    console.log("  about sections:    ", await prisma.aboutSection.count());
    console.log("  skill categories:  ", await prisma.skillCategory.count());
    console.log("  skills:            ", await prisma.skill.count());
    console.log("  education records: ", await prisma.education.count());
    console.log("  milestones:        ", await prisma.careerMilestone.count());
    console.log("  project categories:", await prisma.projectCategory.count());
    console.log("  technologies:      ", await prisma.technology.count());
    console.log("  projects:          ", await prisma.project.count());
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error("Seeding failed:", error);
  console.error("If it failed midway, run: npm run db:reset");
  process.exit(1);
});