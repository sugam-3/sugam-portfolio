// Shapes used only by the resume page.

export type ExperienceRecord = {
  type: string; // "Job", "Internship", ...
  role: string;
  organization: string;
  location?: string;
  period: string; // e.g. "Jun 2025 – Present"
  description: string;
  highlights: string[];
};

export type ResumeContact = {
  location?: string;
  email?: string;
  githubUrl?: string;
  linkedinUrl?: string;
};