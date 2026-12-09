import type { Metadata } from "next";
import { ContactCta } from "@/components/public/ContactCta";
import { Timeline } from "@/components/public/Timeline";
import { Badge } from "@/components/ui/Badge";
import { PageHeader } from "@/components/ui/PageHeader";
import { SplitSection } from "@/components/ui/SplitSection";
import {
  academicProjects,
  academicTimeline,
  certifications,
  coursework,
  educationHeader,
} from "@/data/education";
import { educationOverview } from "@/data/home";

export const metadata: Metadata = {
  title: "Education",
  description:
    "Computer Engineering degree, academic timeline, relevant coursework, academic projects, and certifications.",
};

const degreeRows = [
  { label: "Degree", value: educationOverview.degree },
  { label: "College", value: educationOverview.institution },
  { label: "University", value: educationOverview.university },
  { label: "Period", value: educationOverview.period },
  { label: "Status", value: educationOverview.status },
];

export default function EducationPage() {
  return (
    <>
      <PageHeader
        eyebrow={educationHeader.eyebrow}
        title={educationHeader.title}
        description={educationHeader.description}
      />

      <SplitSection id="degree" title="Degree and institution">
        <dl className="border-b border-border">
          {degreeRows.map((row) => (
            <div
              key={row.label}
              className="grid gap-1 border-t border-border py-4 sm:grid-cols-[10rem_1fr] sm:gap-6"
            >
              <dt className="text-sm text-muted">{row.label}</dt>
              <dd className="font-medium">{row.value}</dd>
            </div>
          ))}
        </dl>
      </SplitSection>

      <SplitSection id="timeline" title="Academic timeline">
        <Timeline items={academicTimeline} />
      </SplitSection>

      <SplitSection id="coursework" title="Relevant coursework">
        <ul className="grid border-b border-border sm:grid-cols-2">
          {coursework.map((course) => (
            <li key={course} className="border-t border-border py-3 sm:pr-6">
              {course}
            </li>
          ))}
        </ul>
      </SplitSection>

      <SplitSection id="academic-projects" title="Academic projects">
        <div className="border-b border-border">
          {academicProjects.map((project) => (
            <article
              key={project.title}
              className="border-t border-border py-6"
            >
              <h3 className="text-xl font-semibold tracking-tight">
                {project.title}
              </h3>
              <p className="mt-2 max-w-xl leading-relaxed text-muted">
                {project.description}
              </p>
              <ul
                className="mt-4 flex flex-wrap gap-2"
                aria-label="Technologies"
              >
                {project.technologies.map((technology) => (
                  <li key={technology}>
                    <Badge>{technology}</Badge>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </SplitSection>

      <SplitSection id="certifications" title="Certifications">
        {/* Empty state: shown when there are no certifications yet */}
        {certifications.length === 0 ? (
          <p className="text-muted">No certifications added yet.</p>
        ) : (
          <ul className="divide-y divide-border border-y border-border">
            {certifications.map((certification) => (
              <li key={certification.name} className="py-4">
                <p className="font-medium">{certification.name}</p>
                <p className="mt-1 text-sm text-muted">
                  {certification.issuer} · {certification.year}
                </p>
              </li>
            ))}
          </ul>
        )}
      </SplitSection>

      <ContactCta />
    </>
  );
}