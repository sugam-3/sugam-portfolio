import type { ContentSection } from "@/types/content";

// Text in [square brackets] is a placeholder for you to fill in.
// Only write facts that are true.

export const aboutHeader = {
  eyebrow: "About",
  title: "Engineering, learning, and building.",
  description:
    "A closer look at my background, how I got into programming, and where I want to go.",
};

export const aboutSections: ContentSection[] = [
  {
    id: "background",
    eyebrow: "Background",
    title: "Engineering background",
    paragraphs: [
      "I'm an eighth-semester Computer Engineering student in Nepal, studying at [Your college name].",
      "[Add one or two sentences about what you enjoy most about your degree, and any subjects that shaped your interests.]",
    ],
  },
  {
    id: "programming-journey",
    eyebrow: "Journey",
    title: "Programming journey",
    paragraphs: [
      "My programming journey began with HTML, CSS, and JavaScript. Since then I have built up intermediate-level programming experience.",
      "Today I'm learning modern full-stack development with React and Next.js. This portfolio is part of that learning: I'm building it phase by phase, from design to database to deployment.",
      "[Add a sentence about what first got you interested in programming.]",
    ],
  },
  {
    id: "technical-interests",
    eyebrow: "Interests",
    title: "Full-stack development and AI/ML",
    paragraphs: [
      "My main technical interests are full-stack web development and AI/ML.",
      "[Explain in your own words what draws you to each, and any specific topics you want to explore.]",
    ],
  },
  {
    id: "professional-goals",
    eyebrow: "Goals",
    title: "Professional goals",
    paragraphs: [
      "I want to build professional-quality projects and work toward international career opportunities in software engineering.",
      "[Add specific goals: the kinds of roles, further study, or the problems you want to work on.]",
    ],
  },
];