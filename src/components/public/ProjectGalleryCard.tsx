import Link from "next/link";
import { ProjectMedia } from "@/components/public/ProjectMedia";
import { Badge } from "@/components/ui/Badge";
import type { ProjectSummary } from "@/types/project";

type ProjectGalleryCardProps = {
  project: ProjectSummary;
};

export function ProjectGalleryCard({ project }: ProjectGalleryCardProps) {
  // Show at most four technology tags, then a "+N" count for the rest.
  const visibleTechnologies = project.technologies.slice(0, 4);
  const hiddenCount = project.technologies.length - visibleTechnologies.length;

  return (
    // Same "stretched link" technique as in Phase 3: the whole card is clickable.
    <article className="group relative">
      <ProjectMedia
        image={project.cover}
        placeholderLabel="Screenshot placeholder"
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="transition-colors group-hover:border-foreground"
      />

      <div className="mt-4 flex items-center gap-3">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          {project.category}
        </p>
        <Badge>{project.status}</Badge>
      </div>

      <h3 className="mt-2 text-xl font-semibold tracking-tight">
        <Link
          href={`/projects/${project.slug}`}
          className="transition-colors after:absolute after:inset-0 group-hover:text-accent"
        >
          {project.title}
        </Link>
      </h3>

      {/* line-clamp-3 cuts the text after three lines with an ellipsis */}
      <p className="mt-2 line-clamp-3 leading-relaxed text-muted">
        {project.summary}
      </p>

      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
        {visibleTechnologies.map((technology) => (
          <li key={technology}>
            <Badge>{technology}</Badge>
          </li>
        ))}
        {hiddenCount > 0 && (
          <li>
            <Badge>+{hiddenCount}</Badge>
          </li>
        )}
      </ul>
    </article>
  );
}