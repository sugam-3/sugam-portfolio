import type { TimelineItem } from "@/types/content";

// Reorder and edit these items so they match your real timeline.
// Text in [square brackets] is a placeholder for you to fill in.

export const journeyHeader = {
  eyebrow: "Journey",
  title: "A path still in progress.",
  description:
    "Where I started, what I am working on now, and where I want to go. Completed milestones, current work, and future goals are labelled so they are easy to tell apart.",
};

export const journeyTimeline: TimelineItem[] = [
  {
    period: "[Year]",
    title: "Learned HTML, CSS, and JavaScript",
    description: "Built the web fundamentals that everything else rests on.",
    status: "completed",
  },
  {
    period: "[Year]",
    title: "Started Bachelor of Computer Engineering",
    subtitle: "[Your college name]",
    status: "completed",
  },
  {
    period: "Now",
    title: "Learning React and full-stack development",
    description:
      "Working through Next.js, TypeScript, databases, and deployment.",
    status: "current",
  },
  {
    period: "Now",
    title: "Building this portfolio",
    description:
      "Designing and developing it phase by phase, from the interface to deployment.",
    status: "current",
  },
  {
    period: "[Expected year]",
    title: "Graduate in Computer Engineering",
    status: "planned",
  },
  {
    period: "Future",
    title: "Pursue international career opportunities",
    description:
      "Software engineering roles, with AI/ML as a growing interest.",
    status: "planned",
  },
];