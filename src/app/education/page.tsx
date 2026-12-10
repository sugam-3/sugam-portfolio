import type { Metadata } from "next";
import Link from "next/link";
import { ContactCta } from "@/components/public/ContactCta";
import { Timeline } from "@/components/public/Timeline";
import { Badge } from "@/components/ui/Badge";
import { PageHeader } from "@/components/ui/PageHeader";
import { SplitSection } from "@/components/ui/SplitSection";
import { educationHeader } from "@/data/education";
import { getCertifications, getEducation } from "@/server/education";
import { getAcademicMilestones } from "@/server/milestones";
import { getProjectsByCategory } from "@/server/projects";

export const metadata: Metadata = {
  title: "Education",
  description:
    "Computer Engineering degree, academic timeline, relevant coursework, academic projects, and certifications.",
};

export default async function EducationPage() {
  // Four independent queries: run them at the same time, not one by one.
  const [education, timeline, academicProjects, certifications] =
    await Promise.all([
      getEducation(),
      getAcademicMilestones(),
      getProjectsByCategory("academic"),
      getCertifications(),
    ]);

  const degreeRows = education
    ? [
        { label: "Degree", value: education.degree },
        { label: "College", value: education.institution },
        { label: "University", value: education.university },
        { label: "Period", value: education.period },
        { label: "Status", value: education.status },
      ]
    : [];

  return (
    <>
      <PageHeader
        eyebrow={educationHeader.eyebrow}
        title={educationHeader.title}
        description={educationHeader.description}
      />

      {education && (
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
      )}

      {timeline.length > 0 && (
        <SplitSection id="timeline" title="Academic timeline">
          <Timeline items={timeline} />
        </SplitSection>
      )}

      {education && education.coursework.length > 0 && (
        <SplitSection id="coursework" title="Relevant coursework">
          <ul className="grid border-b border-border sm:grid-cols-2">
            {education.coursework.map((course) => (
              <li key={course} className="border-t border-border py-3 sm:pr-6">
                {course}
              </li>
            ))}
          </ul>
        </SplitSection>
      )}

      <SplitSection id="academic-projects" title="Academic projects">
        {academicProjects.length === 0 ? (
          <p className="text-muted">No academic projects added yet.</p>
        ) : (
          <div className="border-b border-border">
            {academicProjects.map((project) => (
              <article
                key={project.slug}
                className="border-t border-border py-6"
              >
                <h3 className="text-xl font-semibold tracking-tight">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="transition-colors hover:text-accent"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-2 max-w-xl leading-relaxed text-muted">
                  {project.summary}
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
        )}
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