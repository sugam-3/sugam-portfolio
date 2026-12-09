import type { ReactNode } from "react";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

type SplitSectionProps = {
  id: string; // heading id, referenced by aria-labelledby on the section
  eyebrow?: string;
  title: string;
  description?: string;
  compact?: boolean; // smaller heading and tighter spacing, for long lists
  children: ReactNode;
};

// A two-column section: heading on the left, content on the right.
// On phones the two columns stack. On large screens the heading stays
// in view ("sticky") while the content on the right scrolls.
export function SplitSection({
  id,
  eyebrow,
  title,
  description,
  compact = false,
  children,
}: SplitSectionProps) {
  return (
    <Section
      aria-labelledby={id}
      className={cn(compact && "py-10 sm:py-14")}
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          {eyebrow && (
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-accent">
              {eyebrow}
            </p>
          )}
          <h2
            id={id}
            className={cn(
              "font-semibold tracking-tight",
              compact ? "text-xl sm:text-2xl" : "text-3xl sm:text-4xl",
            )}
          >
            {title}
          </h2>
          {description && (
            <p className="mt-3 leading-relaxed text-muted">{description}</p>
          )}
        </div>
        <div>{children}</div>
      </div>
    </Section>
  );
}