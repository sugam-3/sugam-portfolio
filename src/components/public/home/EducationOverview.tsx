import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { educationOverview } from "@/data/home";

const rows = [
  { label: "Degree", value: educationOverview.degree },
  { label: "College", value: educationOverview.institution },
  { label: "University", value: educationOverview.university },
  { label: "Period", value: educationOverview.period },
  { label: "Status", value: educationOverview.status },
];

export function EducationOverview() {
  return (
    <Section aria-labelledby="education-title">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <SectionHeading
            id="education-title"
            eyebrow="Education"
            title="Engineering education"
          />
          <ButtonLink
            href="/education"
            variant="ghost"
            size="sm"
            className="-ml-3 mt-6"
          >
            Full education details
            <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        {/* <dl> = description list: the correct HTML for label/value pairs */}
        <dl className="border-b border-border">
          {rows.map((row) => (
            <div
              key={row.label}
              className="grid gap-1 border-t border-border py-4 sm:grid-cols-[10rem_1fr] sm:gap-6"
            >
              <dt className="text-sm text-muted">{row.label}</dt>
              <dd className="font-medium">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}