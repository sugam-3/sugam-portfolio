import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/public/ContactCta";
import { ProjectMedia } from "@/components/public/ProjectMedia";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SplitSection } from "@/components/ui/SplitSection";
import { getProjectBySlug, getProjects } from "@/server/projects";

// In Next.js 15 and newer, "params" arrives as a Promise, so we "await" it.
type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

// Tells Next.js which slugs exist, so it can build all of these pages
// ahead of time (fast, and good for SEO).
export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

// Gives each project its own browser-tab title and description.
export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return { title: project.title, description: project.summary };
}

// Small helpers used only on this page.
function Prose({ children }: { children: string }) {
  return <p className="text-lg leading-relaxed">{children}</p>;
}

function ItemList({ items }: { items: string[] }) {
  return (
    <ul className="divide-y divide-border border-y border-border">
      {items.map((item) => (
        <li key={item} className="py-3">
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  // If the slug does not exist, show the 404 page.
  if (!project) {
    notFound();
  }

  return (
    <>
      <header className="py-12 sm:py-20">
        <Container>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            All projects
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              {project.category}
            </p>
            <Badge>{project.status}</Badge>
          </div>

          <h1 className="mt-4 max-w-4xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            {project.summary}
          </p>

          {/* Links only appear if the project has them */}
          {(project.githubUrl || project.liveUrl) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.githubUrl && (
                <ButtonLink href={project.githubUrl} variant="secondary">
                  Source code
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </ButtonLink>
              )}
              {project.liveUrl && (
                <ButtonLink href={project.liveUrl}>
                  Live demo
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </ButtonLink>
              )}
            </div>
          )}
        </Container>
      </header>

      <Container className="pb-16 sm:pb-24">
        <ProjectMedia
          image={project.cover}
          placeholderLabel="Cover image placeholder"
          sizes="(min-width: 1152px) 1152px, 100vw"
          priority
        />
      </Container>

      <SplitSection id="overview" title="Overview" compact>
        <Prose>{project.overview}</Prose>
      </SplitSection>

      <SplitSection id="problem" title="Problem statement" compact>
        <Prose>{project.problem}</Prose>
      </SplitSection>

      <SplitSection id="objectives" title="Objectives" compact>
        <ItemList items={project.objectives} />
      </SplitSection>

      <SplitSection id="solution" title="Proposed solution" compact>
        <Prose>{project.solution}</Prose>
      </SplitSection>

      <SplitSection id="features" title="Features" compact>
        <ItemList items={project.features} />
      </SplitSection>

      <SplitSection id="technologies" title="Technologies" compact>
        <ul className="flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <li key={technology}>
              <Badge className="px-3 py-1 text-sm text-foreground">
                {technology}
              </Badge>
            </li>
          ))}
        </ul>
      </SplitSection>

      <SplitSection id="architecture" title="System architecture" compact>
        <div className="space-y-6">
          <Prose>{project.architecture}</Prose>
          <ProjectMedia
            image={project.architectureDiagram}
            placeholderLabel="Architecture diagram placeholder"
            sizes="(min-width: 1024px) 60vw, 100vw"
          />
        </div>
      </SplitSection>

      {project.screenshots.length > 0 && (
        <SplitSection id="screenshots" title="Screenshots" compact>
          <ul className="grid gap-6 sm:grid-cols-2">
            {project.screenshots.map((screenshot) => (
              <li key={screenshot.alt}>
                <figure>
                  <ProjectMedia
                    image={screenshot}
                    placeholderLabel="Screenshot placeholder"
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                  />
                  {screenshot.caption && (
                    <figcaption className="mt-2 text-sm text-muted">
                      {screenshot.caption}
                    </figcaption>
                  )}
                </figure>
              </li>
            ))}
          </ul>
        </SplitSection>
      )}

      <SplitSection id="challenges" title="Challenges" compact>
        <div className="border-b border-border">
          {project.challenges.map((challenge) => (
            <div
              key={challenge.title}
              className="border-t border-border py-5"
            >
              <h3 className="font-semibold">{challenge.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">
                {challenge.description}
              </p>
            </div>
          ))}
        </div>
      </SplitSection>

      <SplitSection id="implementation" title="Implementation details" compact>
        <div className="space-y-5">
          {project.implementation.map((detail) => (
            <p key={detail} className="leading-relaxed">
              {detail}
            </p>
          ))}
        </div>
      </SplitSection>

      <SplitSection id="results" title="Results" compact>
        <ItemList items={project.results} />
      </SplitSection>

      <SplitSection id="future" title="Future improvements" compact>
        <ItemList items={project.futureImprovements} />
      </SplitSection>

      <ContactCta />
    </>
  );
}