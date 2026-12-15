// Shared shapes of content used across pages and components.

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

export type EducationRecord = {
  degree: string;
  institution: string;
  university: string;
  period: string;
  status: string;
  coursework: string[];
};

// Your photo for the landing page. The file lives in the public folder.
export type ProfilePhoto = {
  src: string; // for example "/images/sugam.jpg"
  alt: string; // describes the picture for screen readers
};

export type ProfileData = {
  fullName: string;
  headline: string;
  greeting: string;
  intro: string;
  bio: string[]; // one entry per paragraph
  location?: string;
  photo?: ProfilePhoto;
  learningFocus: string[];
  careerInterests: string[];
};

// A group of featured skills shown on the homepage.
export type SkillGroup = {
  label: string;
  description: string;
  items: string[];
};