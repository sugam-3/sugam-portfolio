// ---------------------------------------------------------------------
// HOMEPAGE CONTENT
//
// Everything the homepage displays comes from this file.
// Text in [square brackets] or marked "placeholder" must be replaced
// with your real, verified details. Do not publish invented information.
//
// In Phase 7 this file will be replaced by database queries.
// ---------------------------------------------------------------------

export type FeaturedProject = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  status: string;
};

export type SkillGroup = {
  label: string;
  description: string;
  items: string[];
};

export const heroContent = {
  greeting: "Hi, I'm Sugam.",
  intro:
    "A Computer Engineering student building full-stack web applications and exploring AI and machine learning.",
};

export const aboutPreview = {
  paragraphs: [
    "I'm an eighth-semester Computer Engineering student in Nepal. I started with HTML, CSS, and JavaScript, and I'm now learning to build complete full-stack applications with React and Next.js.",
    "This portfolio is one of those projects. I'm building it step by step, from the interface to the database to deployment, so that I understand every layer of it.",
    "Alongside web development, I'm drawn to AI and machine learning, and I'm working toward a software engineering career that can grow internationally.",
  ],
};

// PLACEHOLDER projects: replace with your real projects.
export const featuredProjects: FeaturedProject[] = [
  {
    slug: "project-one",
    title: "Featured project one",
    summary:
      "Placeholder project. Replace this text with a short description of what the project does and the problem it solves.",
    tags: ["Tech A", "Tech B", "Tech C"],
    status: "Placeholder",
  },
  {
    slug: "project-two",
    title: "Featured project two",
    summary:
      "Placeholder project. Replace this text with a short description of what the project does and the problem it solves.",
    tags: ["Tech A", "Tech B"],
    status: "Placeholder",
  },
  {
    slug: "project-three",
    title: "Featured project three",
    summary:
      "Placeholder project. Replace this text with a short description of what the project does and the problem it solves.",
    tags: ["Tech A", "Tech B", "Tech C"],
    status: "Placeholder",
  },
];

// Grouped by honesty about experience level instead of fake percentages.
// Edit these lists so they match what is true for you.
export const skillGroups: SkillGroup[] = [
  {
    label: "Foundations",
    description: "The core of everything I build.",
    items: ["HTML", "CSS", "JavaScript"],
  },
  {
    label: "Learning now",
    description: "Currently building real projects with these.",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma",
    ],
  },
  {
    label: "Exploring",
    description: "Where I want to go deeper.",
    items: ["Artificial intelligence", "Machine learning"],
  },
];

export const educationOverview = {
  degree: "Bachelor of Computer Engineering",
  institution: "[Your college name]",
  university: "[Your university affiliation]",
  period: "[Start year] to [Expected graduation year]",
  status: "Eighth semester (final year)",
};

export const learningFocus: string[] = [
  "React and Next.js",
  "TypeScript",
  "Databases with PostgreSQL and Prisma",
  "Deploying full-stack applications to production servers",
];

export const careerInterests: string[] = [
  "Full-stack software engineering",
  "Applied AI and machine learning",
  "International career opportunities",
];

export const contactInvite = {
  title: "Let's talk.",
  description:
    "Whether it is a role, a collaboration, or a question about my work, I would like to hear from you.",
};