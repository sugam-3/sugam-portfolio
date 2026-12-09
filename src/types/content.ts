// Shared shapes of content used across pages and components.
// In Phase 7, these will be replaced or complemented by types generated
// from the Prisma database schema.

export type TimelineStatus = "completed" | "current" | "planned";

export type TimelineItem = {
  period: string;
  title: string;
  subtitle?: string; // "?" means this field is optional
  description?: string;
  status: TimelineStatus;
};

export type ContentSection = {
  id: string; // used for the HTML id and accessibility labelling
  eyebrow: string;
  title: string;
  paragraphs: string[];
};

export type SkillLevel = "Comfortable" | "Learning" | "Exploring";

export type Skill = {
  name: string;
  level: SkillLevel;
};

export type SkillCategory = {
  id: string;
  title: string;
  description: string;
  skills: Skill[];
};

export type AcademicProject = {
  title: string;
  description: string;
  technologies: string[];
};

export type Certification = {
  name: string;
  issuer: string;
  year: string;
};