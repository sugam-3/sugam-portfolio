import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutPreview } from "@/data/home";

export function AboutPreview() {
  return (
    <Section aria-labelledby="about-title">
      {/* One column on phones; two columns from the "lg" breakpoint up */}
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <SectionHeading
          id="about-title"
          eyebrow="About"
          title="Computer engineering, with a full-stack focus."
        />

        <div className="space-y-5 text-lg leading-relaxed">
          {aboutPreview.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="pt-2">
            <ButtonLink href="/about" variant="ghost" size="sm" className="-ml-3">
              Read more about me
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </Section>
  );
}