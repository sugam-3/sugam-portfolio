import type { TimelineItem } from "@/types/content";

// ---------------------------------------------------------------------
// YOUR JOURNEY
//
// Each entry has a status: "completed", "current", or "planned".
// "track" decides where it also appears: "academic" entries are shown on
// the Education page as well; every entry appears on the Journey page.
// Text in [square brackets] is a placeholder. Reorder entries as you like.
// ---------------------------------------------------------------------

export type Milestone = TimelineItem & {
  track: "academic" | "career";
};

export const journeyHeader = {
  eyebrow: "Journey",
  title: "A path still in progress.",
  description:
    "Where I started, what I am working on now, and where I want to go. Completed milestones, current work, and future goals are labelled so they are easy to tell apart.",
};

export const milestones: Milestone[] = [
  {
    period: "2025",
    title: "Learned HTML, CSS, and JavaScript",
    description: "Built the web fundamentals that everything else rests on.",
    status: "completed",
    track: "career",
  },
  {
    period: "2022",
    title: "Started Bachelor of Computer Engineering",
    subtitle: "Kathford College of Engineering & Management",
    status: "completed",
    track: "academic",
  },
  {
    period: "2025",
    title: "Full-stack development",
    description:
      "Working through Next.js, TypeScript, databases, and deployment.",
    status: "completed",
    track: "career",
  },
  {
    period: "Now",
    title: "Eighth semester (final year)",
    status: "current",
    track: "academic",
  },
  
  {
    period: "2027",
    title: "Graduate in Computer Engineering",
    status: "planned",
    track: "academic",
  },
];