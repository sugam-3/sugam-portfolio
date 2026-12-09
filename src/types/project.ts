// The shape of a project. In Phase 7 the database schema will mirror this.

export type ProjectStatus = "Planned" | "In progress" | "Completed";

export type ProjectImage = {
  src: string; // path under /public, e.g. "/projects/my-app/cover.png"
  alt: string; // text for screen readers and broken images
  caption?: string;
};

export type ProjectChallenge = {
  title: string;
  description: string;
};

export type Project = {
  slug: string; // the URL part: /projects/<slug>
  title: string;
  summary: string; // one or two sentences, shown on cards
  category: string;
  status: ProjectStatus;
  featured: boolean; // shown on the homepage
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  cover?: ProjectImage;

  // Case-study content (detail page)
  overview: string;
  problem: string;
  objectives: string[];
  solution: string;
  features: string[];
  architecture: string;
  architectureDiagram?: ProjectImage;
  screenshots: ProjectImage[];
  challenges: ProjectChallenge[];
  implementation: string[];
  results: string[];
  futureImprovements: string[];
};

// Only the fields that cards and filters need. Sending less data to the
// browser keeps pages faster.
export type ProjectSummary = Pick<
  Project,
  "slug" | "title" | "summary" | "category" | "status" | "technologies" | "cover"
>;