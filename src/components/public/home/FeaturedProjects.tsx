import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/public/ProjectCard";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFeaturedProjects } from "@/server/projects";

// "async" Server Component: it can wait for data before rendering.
// This is where the "frontend" asks the "backend" layer for data.
export async function FeaturedProjects() {
  const projects = await getFeaturedProjects();

  return (
    <Section aria-labelledby="featured-projects-title">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          id="featured-projects-title"
          eyebrow="Selected work"
          title="Featured projects"
          description="A selection of projects, with the problem each one solves and how it was built."
        />
        <ButtonLink href="/projects" variant="ghost" size="sm">
          All projects
          <ArrowRight className="size-4" aria-hidden="true" />
        </ButtonLink>
      </div>

      <div className="mt-12 border-b border-border">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </Section>
  );
}