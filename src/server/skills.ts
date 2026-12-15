import { featuredSkills, skillCategories } from "@/data/skills";
import type { SkillCategory, SkillGroup, SkillLevel } from "@/types/content";

// For the Skills page: every category with all its skills.
export async function getSkillCategories(): Promise<SkillCategory[]> {
  return skillCategories;
}

// For the homepage: only the featured skills, grouped by level.
const groupDefinitions: {
  level: SkillLevel;
  label: string;
  description: string;
}[] = [
  {
    level: "Comfortable",
    label: "Foundations",
    description: "The core of everything I build.",
  },
  {
    level: "Learning",
    label: "Learning now",
    description: "Currently building real projects with these.",
  },
  {
    level: "Exploring",
    label: "Exploring",
    description: "Where I want to go deeper.",
  },
];

export async function getFeaturedSkillGroups(): Promise<SkillGroup[]> {
  const featured = new Set(featuredSkills);
  const skills = skillCategories
    .flatMap((category) => category.skills)
    .filter((skill) => featured.has(skill.name));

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