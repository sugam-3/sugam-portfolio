import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  id?: string; // lets a <section aria-labelledby="..."> point at this heading
  eyebrow?: string; // small label above the title, e.g. "Selected work"
  title: string;
  description?: string;
  as?: "h1" | "h2"; // use h1 once per page (page title), h2 for sections
  className?: string;
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow && (
        <p className="mb-3 font-mono text-xs uppercase tracking-widest text-accent">
          {eyebrow}
        </p>
      )}
      <Tag
        id={id}
        className="text-3xl font-semibold tracking-tight sm:text-4xl"
      >
        {title}
      </Tag>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}