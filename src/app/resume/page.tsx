import { Download } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ContactCta } from "@/components/public/ContactCta";
import { PrintButton } from "@/components/public/PrintButton";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { getCertifications, getEducation } from "@/server/education";
import { getProfile } from "@/server/profile";
import { getProjects } from "@/server/projects";
import {
  RESUME_PDF_LOCATION,
  getExperiences,
  getResumeContact,
  getResumePdfUrl,
} from "@/server/resume";
import { getSkillCategories } from "@/server/skills";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Sugam: education, skills, projects, and contact details.",
};

// PRINT STYLES. They apply only while printing, and only on this page:
// they hide the site navigation and footer, and force dark text on white
// paper even if the visitor uses the dark theme.
const printStyles = `
@page { margin: 16mm; }

@media print {
  :root,
  .dark {
    color-scheme: light;
    --background: #ffffff;
    --foreground: #111111;
    --muted: #444444;
    --border: #cccccc;
    --surface: #f5f5f5;
    --accent: #315c9b;
    --accent-foreground: #ffffff;
  }

  body > header,
  body > footer {
    display: none !important;
  }
}
`;

// A plain link styled like our primary button. (A plain <a> is better than
// Next.js <Link> for a file download.)
const downloadLinkStyles =
  "inline-flex h-11 items-center justify-center gap-2 rounded-md bg-accent px-5 text-sm font-medium text-accent-foreground transition-colors hover:opacity-90";

// Only allow web links. Even though this data comes from you, never put
// an unchecked value into an href (a "javascript:" link would run code).
function safeHttpUrl(value?: string): string | undefined {
  return value && /^https?:\/\//i.test(value) ? value : undefined;
}

function displayUrl(url: string): string {
  return url.replace(/^https?:\/\//i, "").replace(/\/$/, "");
}

type ResumeSectionProps = {
  title: string;
  children: ReactNode;
};

function ResumeSection({ title, children }: ResumeSectionProps) {
  return (
    <section className="mt-8">
      <h3 className="border-b border-border pb-2 font-mono text-xs uppercase tracking-widest text-muted">
        {title}
      </h3>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default async function ResumePage() {
  // Eight independent lookups, all started at the same time.
  const [
    profile,
    contact,
    education,
    skillCategories,
    projects,
    experiences,
    certifications,
    pdfUrl,
  ] = await Promise.all([
    getProfile(),
    getResumeContact(),
    getEducation(),
    getSkillCategories(),
    getProjects(),
    getExperiences(),
    getCertifications(),
    getResumePdfUrl(),
  ]);

  // Contact line: only the details that actually exist.
  const contactItems: { label: string; href?: string }[] = [];

  if (contact.location) {
    contactItems.push({ label: contact.location });
  }
  if (contact.email) {
    contactItems.push({ label: contact.email, href: `mailto:${contact.email}` });
  }
  const github = safeHttpUrl(contact.githubUrl);
  if (github) {
    contactItems.push({ label: displayUrl(github), href: github });
  }
  const linkedin = safeHttpUrl(contact.linkedinUrl);
  if (linkedin) {
    contactItems.push({ label: displayUrl(linkedin), href: linkedin });
  }

  return (
    <>
      <style>{printStyles}</style>

      {/* Everything with "print:hidden" disappears when printing */}
      <div className="print:hidden">
        <PageHeader
          eyebrow="Resume"
          title="My resume."
          description="A summary of my education, skills, and projects. Download it as a PDF, or print this page."
        >
          <div className="flex flex-wrap items-center gap-3">
            {pdfUrl && (
              <a href={pdfUrl} download className={downloadLinkStyles}>
                <Download className="size-4" aria-hidden="true" />
                Download PDF
              </a>
            )}
            <PrintButton />
          </div>

          {/* A hint that only appears while you develop locally */}
          {!pdfUrl && process.env.NODE_ENV === "development" && (
            <p className="mt-4 text-sm text-muted">
              Development hint: save your PDF as {RESUME_PDF_LOCATION} to show
              a Download button here.
            </p>
          )}
        </PageHeader>
      </div>

      <Container className="pb-16 sm:pb-24 print:p-0">
        <article
          aria-label="Resume"
          className="mx-auto max-w-3xl border border-border p-6 sm:p-10 print:max-w-none print:border-0 print:p-0 print:text-[10.5pt]"
        >
          {/* ---- Header ---- */}
          <header>
            <h2 className="text-3xl font-semibold tracking-tight">
              {profile.fullName}
            </h2>
            <p className="mt-1 text-muted">{profile.headline}</p>

            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
              {contactItems.map((item) => (
                <li key={item.label}>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="underline-offset-4 hover:underline"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <span>{item.label}</span>
                  )}
                </li>
              ))}
              <li className="print:hidden">
                <Link
                  href="/contact"
                  className="underline-offset-4 hover:underline"
                >
                  Contact form
                </Link>
              </li>
            </ul>
          </header>

          {/* ---- Summary ---- */}
          <ResumeSection title="Summary">
            <p className="leading-relaxed">{profile.intro}</p>
          </ResumeSection>

          {/* ---- Education ---- */}
          {education && (
            <ResumeSection title="Education">
              <div className="break-inside-avoid">
                <p className="font-semibold">{education.degree}</p>
                <p>{education.institution}</p>
                <p className="text-muted">
                  {education.university} · {education.period}
                </p>
                <p className="text-muted">{education.status}</p>
                {education.coursework.length > 0 && (
                  <p className="mt-2 text-sm">
                    <span className="font-medium">Relevant coursework: </span>
                    {education.coursework.join(", ")}
                  </p>
                )}
              </div>
            </ResumeSection>
          )}

          {/* ---- Skills ---- */}
          {skillCategories.length > 0 && (
            <ResumeSection title="Skills">
              <dl className="space-y-2 text-sm">
                {skillCategories.map((category) => (
                  <div key={category.id} className="sm:flex sm:gap-4">
                    <dt className="shrink-0 font-medium sm:w-48">
                      {category.title}
                    </dt>
                    <dd className="text-muted">
                      {category.skills.map((skill) => skill.name).join(", ")}
                    </dd>
                  </div>
                ))}
              </dl>
            </ResumeSection>
          )}

          {/* ---- Projects ---- */}
          {projects.length > 0 && (
            <ResumeSection title="Projects">
              <ul className="space-y-5">
                {projects.map((project) => {
                  const projectGithub = safeHttpUrl(project.githubUrl);
                  const projectLive = safeHttpUrl(project.liveUrl);

                  return (
                    <li key={project.slug} className="break-inside-avoid">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                        <p className="font-semibold">{project.title}</p>
                        <p className="font-mono text-xs text-muted">
                          {project.technologies.join(" · ")}
                        </p>
                      </div>
                      <p className="mt-1 text-sm">{project.summary}</p>
                      {(projectGithub || projectLive) && (
                        <p className="mt-1 flex flex-wrap gap-x-4 text-xs text-muted">
                          {projectGithub && (
                            <a
                              href={projectGithub}
                              className="underline-offset-4 hover:underline"
                            >
                              {displayUrl(projectGithub)}
                            </a>
                          )}
                          {projectLive && (
                            <a
                              href={projectLive}
                              className="underline-offset-4 hover:underline"
                            >
                              {displayUrl(projectLive)}
                            </a>
                          )}
                        </p>
                      )}
                    </li>
                  );
                })}
              </ul>
            </ResumeSection>
          )}

          {/* ---- Experience: shown only when you have some ---- */}
          {experiences.length > 0 && (
            <ResumeSection title="Experience">
              <ul className="space-y-5">
                {experiences.map((experience) => (
                  <li
                    key={`${experience.organization}-${experience.role}-${experience.period}`}
                    className="break-inside-avoid"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <p className="font-semibold">{experience.role}</p>
                      <p className="font-mono text-xs text-muted">
                        {experience.period}
                      </p>
                    </div>
                    <p className="text-sm text-muted">
                      {experience.organization}
                      {experience.location ? `, ${experience.location}` : ""} ·{" "}
                      {experience.type}
                    </p>
                    <p className="mt-1 text-sm">{experience.description}</p>
                    {experience.highlights.length > 0 && (
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                        {experience.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </ResumeSection>
          )}

          {/* ---- Certifications: shown only when you have some ---- */}
          {certifications.length > 0 && (
            <ResumeSection title="Certifications">
              <ul className="space-y-2 text-sm">
                {certifications.map((certification) => (
                  <li key={certification.name} className="break-inside-avoid">
                    <span className="font-medium">{certification.name}</span>
                    <span className="text-muted">
                      {" "}
                      · {certification.issuer} · {certification.year}
                    </span>
                  </li>
                ))}
              </ul>
            </ResumeSection>
          )}
        </article>
      </Container>

      <div className="print:hidden">
        <ContactCta />
      </div>
    </>
  );
}