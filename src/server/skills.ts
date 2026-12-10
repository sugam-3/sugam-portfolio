import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/db";
import type { SkillCategory, SkillGroup, SkillLevel } from "@/types/content";

const categoryInclude = {
  skills: { orderBy: { sortOrder: "asc" } },
} satisfies Prisma.SkillCategoryInclude;

type CategoryRow = Prisma.SkillCategoryGetPayload<{
  include: typeof categoryInclude;
}>;
type DbSkillLevel = CategoryRow["skills"][number]["level"];

const levelLabels: Record<DbSkillLevel, SkillLevel> = {
  COMFORTABLE: "Comfortable",
  LEARNING: "Learning",
  EXPLORING: "Exploring",
};

// For the Skills page: every category with all its skills.
export async function getSkillCategories(): Promise<SkillCategory[]> {
  const rows = await prisma.skillCategory.findMany({
    include: categoryInclude,
    orderBy: { sortOrder: "asc" },
  });

  return rows.map((row) => ({
    id: row.slug,
    title: row.title,
    description: row.description,
    skills: row.skills.map((skill) => ({
      name: skill.name,
      level: levelLabels[skill.level],
    })),
  }));
}

// For the homepage: only skills marked "featured", grouped by level.
const groupDefinitions: {
  level: DbSkillLevel;
  label: string;
  description: string;
}[] = [
  {
    level: "COMFORTABLE",
    label: "Foundations",
    description: "The core of everything I build.",
  },
  {
    level: "LEARNING",
    label: "Learning now",
    description: "Currently building real projects with these.",
  },
  {
    level: "EXPLORING",
    label: "Exploring",
    description: "Where I want to go deeper.",
  },
];

export async function getFeaturedSkillGroups(): Promise<SkillGroup[]> {
  const skills = await prisma.skill.findMany({
    where: { featured: true },
    orderBy: [{ category: { sortOrder: "asc" } }, { sortOrder: "asc" }],
  });

  return groupDefinitions
    .map((definition) => ({
      label: definition.label,
      description: definition.description,
      items: skills
        .filter((skill) => skill.level === definition.level)
        .map((skill) => skill.name),
    }))
    .filter((group) => group.items.length > 0);
}