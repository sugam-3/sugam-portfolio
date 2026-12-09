import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

// TEMPORARY page. Delete this folder (src/app/design) before deployment.
export const metadata: Metadata = {
  title: "Design System",
  robots: { index: false },
};

const swatches = [
  { name: "background", className: "bg-background" },
  { name: "foreground", className: "bg-foreground" },
  { name: "muted", className: "bg-muted" },
  { name: "border", className: "bg-border" },
  { name: "surface", className: "bg-surface" },
  { name: "accent", className: "bg-accent" },
];

export default function DesignPage() {
  return (
    <Container className="space-y-16 py-16">
      <SectionHeading
        as="h1"
        eyebrow="Phase 2"
        title="Design system"
        description="A preview of the colors, typography, and components used across the site."
      />

      <section aria-labelledby="colors-title" className="space-y-6">
        <h2 id="colors-title" className="text-xl font-semibold">
          Colors
        </h2>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {swatches.map((swatch) => (
            <li key={swatch.name}>
              <div className={`h-16 rounded-md border border-border ${swatch.className}`} />
              <p className="mt-2 font-mono text-xs text-muted">{swatch.name}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="type-title" className="space-y-4">
        <h2 id="type-title" className="text-xl font-semibold">
          Typography
        </h2>
        <p className="text-5xl font-semibold tracking-tight">Heading one</p>
        <p className="text-3xl font-semibold tracking-tight">Heading two</p>
        <p className="text-xl font-semibold">Heading three</p>
        <p className="max-w-prose leading-relaxed">
          Body text uses Inter at a comfortable size and line height, with a
          limited line length so paragraphs stay easy to read.
        </p>
        <p className="max-w-prose text-muted">
          Secondary text uses the muted color for supporting information.
        </p>
        <p className="font-mono text-sm">Code and labels use JetBrains Mono.</p>
      </section>

      <section aria-labelledby="buttons-title" className="space-y-4">
        <h2 id="buttons-title" className="text-xl font-semibold">
          Buttons
        </h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button size="sm">Small</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href="/projects">Internal link</ButtonLink>
          <ButtonLink href="https://github.com" variant="secondary">
            External link
          </ButtonLink>
        </div>
      </section>

      <section aria-labelledby="badges-title" className="space-y-4">
        <h2 id="badges-title" className="text-xl font-semibold">
          Badges
        </h2>
        <div className="flex flex-wrap gap-2">
          <Badge>Next.js</Badge>
          <Badge>TypeScript</Badge>
          <Badge>PostgreSQL</Badge>
          <Badge>In progress</Badge>
        </div>
      </section>
    </Container>
  );
}