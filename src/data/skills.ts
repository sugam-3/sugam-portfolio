import type { SkillCategory, SkillLevel } from "@/types/content";

// Skills use honest level labels instead of percentage bars.
// Edit these lists so every entry and level is true for you.
// Add tools you really use (for example other languages or ML libraries).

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
      { name: "TypeScript", level: "Learning" },
    ],
  },
  {
    id: "frontend-development",
    title: "Frontend development",
    description: "Building interfaces people see and use.",
    skills: [
      { name: "HTML", level: "Comfortable" },
      { name: "CSS", level: "Comfortable" },
      { name: "React", level: "Learning" },
      { name: "Next.js", level: "Learning" },
      { name: "Tailwind CSS", level: "Learning" },
    ],
  },
  {
    id: "backend-development",
    title: "Backend development",
    description: "Server-side logic, APIs, and security.",
    skills: [
      { name: "Node.js", level: "Learning" },
      { name: "Next.js Route Handlers", level: "Learning" },
      { name: "Server Actions", level: "Learning" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Storing and querying application data.",
    skills: [
      { name: "PostgreSQL", level: "Learning" },
      { name: "Prisma ORM", level: "Learning" },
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
      { name: "Git and GitHub", level: "Learning" },
      { name: "npm", level: "Learning" },
    ],
  },
];