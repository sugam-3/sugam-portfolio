import type { SkillCategory, SkillLevel } from "@/types/content";

// ---------------------------------------------------------------------
// SKILLS
//
// Honest level labels instead of percentage bars. Edit these lists so
// every entry and level is true for you, and add tools you really use.
// ---------------------------------------------------------------------

export const skillsHeader = {
  eyebrow: "Skills",
  title: "What I work with.",
  description:
    "Organized by area, and labelled honestly by how far along I am with each one.",
};

export const skillLevels: SkillLevel[] = ["Comfortable", "Learning", "Exploring"];

export const skillLevelDescriptions: Record<SkillLevel, string> = {
  Comfortable: "I use it confidently in real work.",
  Learning: "I am actively building projects with it.",
  Exploring: "I am studying it and want to go deeper.",
};

export const skillCategories: SkillCategory[] = [
  {
    id: "programming-languages",
    title: "Programming languages",
    description: "The languages I write code in.",
    skills: [
      { name: "JavaScript", level: "Comfortable" },
      { name: "Python", level: "Comfortable" },
      { name: "TypeScript", level: "Comfortable" },
      { name: "C", level: "Comfortable" },
      { name: "C++", level: "Comfortable" },
    ],
  },
  {
    id: "frontend-development",
    title: "Frontend development",
    description: "Building interfaces people see and use.",
    skills: [
      { name: "HTML", level: "Comfortable" },
      { name: "CSS", level: "Comfortable" },
      { name: "React", level: "Comfortable" },
      { name: "Next.js", level: "Comfortable" },
      { name: "Tailwind CSS", level: "Comfortable" },
    ],
  },
  {
    id: "backend-development",
    title: "Backend development",
    description: "Server-side logic, APIs, and security.",
    skills: [
      { name: "Node.js", level: "Comfortable" },
      { name: "Django", level: "Comfortable" },
      { name: "Server Actions", level: "Learning" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Storing and querying application data.",
    skills: [
      { name: "PostgreSQL", level: "Comfortable" },
      { name: "MySQL", level: "Comfortable" },
      { name: "MongoDB", level: "Comfortable" },
    ],
  },
  {
    id: "ai-ml",
    title: "AI/ML",
    description: "Artificial intelligence and machine learning.",
    skills: [
      { name: "Machine learning", level: "Exploring" },
      { name: "Artificial intelligence", level: "Exploring" },
    ],
  },
  {
    id: "developer-tools",
    title: "Developer tools",
    description: "The tools around the code.",
    skills: [
      { name: "VS Code", level: "Comfortable" },
      { name: "Git and GitHub", level: "Comfortable" },
    ],
  },
];

// The skills shown in the "Technical expertise" box on the homepage.
// Each name must match a skill above exactly.
export const featuredSkills: string[] = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Next.js",
  "Node.js",
  "Django",
  "Python",
  "TypeScript",
  "Tailwind CSS",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Machine learning",
  "Artificial intelligence",
];