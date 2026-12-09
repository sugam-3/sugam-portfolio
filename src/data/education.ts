import type {
  AcademicProject,
  Certification,
  TimelineItem,
} from "@/types/content";

// Text in [square brackets] is a placeholder for you to fill in.
// Degree, college, and university details come from src/data/home.ts,
// so they only need to be edited in one place for now.

export const educationHeader = {
  eyebrow: "Education",
  title: "Engineering education.",
  description:
    "My degree, my academic timeline, and the coursework and projects that shaped my skills.",
};

export const academicTimeline: TimelineItem[] = [
  {
    period: "[Start year]",
    title: "Started Bachelor of Computer Engineering",
    status: "completed",
  },
  {
    period: "Now",
    title: "Eighth semester (final year)",
    status: "current",
  },
  {
    period: "[Expected year]",
    title: "Expected graduation",
    status: "planned",
  },
];

export const coursework: string[] = [
  "[Course name one]",
  "[Course name two]",
  "[Course name three]",
  "[Course name four]",
];

export const academicProjects: AcademicProject[] = [
  {
    title: "[Academic project title]",
    description:
      "[Describe what the project was, your role, and what you learned.]",
    technologies: ["Tech A", "Tech B"],
  },
];

// Left empty on purpose: the page shows an "empty state" message.
// Add real certifications here when you earn them.
export const certifications: Certification[] = [];