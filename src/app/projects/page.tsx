import type { Metadata } from "next";
import { ContactCta } from "@/components/public/ContactCta";
import { ProjectExplorer } from "@/components/public/ProjectExplorer";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getCategories } from "@/lib/project-filters";
import { getProjects } from "@/server/projects";
import type { ProjectSummary } from "@/types/project";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Personal and academic projects by Sugam, with search and filters by category and status.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  // Send the browser only the fields the cards need, not every long
  // case-study text. Less data means a faster page.
  const summaries: ProjectSummary[] = projects.map(
    ({ slug, title, summary, category, status, technologies, cover }) => ({
      slug,
      title,
      summary,
      category,
      status,
      technologies,
      cover,
    }),
  );

  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Selected projects."
        description="Personal and academic projects, with the problem each one solves and how it was built."
      />

      <Section aria-labelledby="project-list-title" className="py-12 sm:py-16">
        {/* Hidden heading keeps the heading order correct (h1, h2, h3) */}
        <h2 id="project-list-title" className="sr-only">
          Project list
        </h2>
        <ProjectExplorer
          projects={summaries}
          categories={getCategories(summaries)}
        />
      </Section>

      <ContactCta />
    </>
  );
}