import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { ProjectSummary } from "@/types/project";

type ProjectCardProps = {
  project: ProjectSummary;
  index: number; // position in the list, used for the 01, 02, 03 numbering
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    // "relative" + the link's "after:absolute after:inset-0" below makes
    // the WHOLE card clickable while keeping a single accessible link.
    <article className="group relative grid gap-4 border-t border-border py-8 sm:grid-cols-[4rem_1fr] sm:gap-8">
      <p className="font-mono text-sm text-muted">
        {String(index + 1).padStart(2, "0")}
      </p>

      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
            <Link
              href={`/projects/${project.slug}`}
              className="transition-colors after:absolute after:inset-0 group-hover:text-accent"
            >
              {project.title}
              <ArrowUpRight
                className="ml-1 inline size-5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </h3>
          <Badge>{project.status}</Badge>
        </div>

        <p className="mt-3 max-w-2xl leading-relaxed text-muted">
          {project.summary}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
          {project.technologies.map((technology) => (
            <li key={technology}>
              <Badge>{technology}</Badge>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}