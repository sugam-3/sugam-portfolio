import type { ComponentPropsWithoutRef } from "react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type SectionProps = ComponentPropsWithoutRef<"section">;

// A full-width page section with consistent vertical spacing, a thin
// divider on top, and content kept inside the Container.
export function Section({ className, children, ...props }: SectionProps) {
  return (
    <section
      className={cn("border-t border-border py-16 sm:py-24", className)}
      {...props}
    >
      <Container>{children}</Container>
    </section>
  );
}