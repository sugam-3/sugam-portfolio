import type { Project } from "@/types/project";

// ---------------------------------------------------------------------
// PROJECT CONTENT (placeholders)
//
// Everything in [square brackets] must be replaced with real, verified
// information. Do not publish invented projects or results.
//
// To add images later: put the file in public/projects/<slug>/ and set
//   cover: { src: "/projects/<slug>/cover.png", alt: "Describe the image" }
// An empty src ("") shows a placeholder box instead of an image.
//
// In Phase 7 this file is replaced by the PostgreSQL database.
// ---------------------------------------------------------------------

// Case-study text shared by all three placeholder projects, so we do not
// repeat it three times. Real projects will each have their own text.
const placeholderDetails: Omit<
  Project,
  | "slug"
  | "title"
  | "summary"
  | "category"
  | "status"
  | "featured"
  | "technologies"
> = {
  overview: "[Write a short overview: what the project is and who it is for.]",
  problem: "[Describe the problem this project addresses.]",
  objectives: ["[Objective one]", "[Objective two]", "[Objective three]"],
  solution: "[Explain your approach and why you chose it.]",
  features: ["[Feature one]", "[Feature two]", "[Feature three]"],
  architecture:
    "[Describe the system architecture: the main parts and how they communicate.]",
  screenshots: [
    {
      src: "",
      alt: "Placeholder for screenshot one",
      caption: "[Caption for screenshot one]",
    },
    {
      src: "",
      alt: "Placeholder for screenshot two",
      caption: "[Caption for screenshot two]",
    },
  ],
  challenges: [
    {
      title: "[Challenge one]",
      description: "[What was hard, and how you solved it.]",
    },
    {
      title: "[Challenge two]",
      description: "[What was hard, and how you solved it.]",
    },
  ],
  implementation: [
    "[Implementation detail one: a technical decision and why you made it.]",
    "[Implementation detail two: another important part of the build.]",
  ],
  results: ["[Result one: what the project achieved]", "[Result two]"],
  futureImprovements: ["[Improvement one]", "[Improvement two]"],
};

export const projects: Project[] = [
  {
    slug: "project-one",
    title: "Placeholder project one",
    summary:
      "Placeholder project. Replace this text with a short description of what the project does and the problem it solves.",
    category: "Full-stack",
    status: "In progress",
    featured: true,
    technologies: ["Tech A", "Tech B", "Tech C"],
    // PLACEHOLDER links: replace with your real repository and demo.
    githubUrl: "https://github.com/your-username/project-one",
    liveUrl: "https://example.com",
    ...placeholderDetails,
  },
  {
    slug: "project-two",
    title: "Placeholder project two",
    summary:
      "Placeholder project. Replace this text with a short description of what the project does and the problem it solves.",
    category: "AI/ML",
    status: "Completed",
    featured: true,
    technologies: ["Tech A", "Tech D"],
    githubUrl: "https://github.com/your-username/project-two",
    ...placeholderDetails,
  },
  {
    slug: "project-three",
    title: "Placeholder project three",
    summary:
      "Placeholder project. Replace this text with a short description of what the project does and the problem it solves.",
    category: "Academic",
    status: "Planned",
    featured: true,
    technologies: ["Tech B", "Tech C", "Tech E", "Tech F", "Tech G"],
    ...placeholderDetails,
  },
];