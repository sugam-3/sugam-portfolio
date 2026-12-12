import { access } from "node:fs/promises";
import path from "node:path";
import { prisma } from "@/lib/db";
import type { ExperienceRecord, ResumeContact } from "@/types/resume";

// ---------------------------------------------------------------------
// Experience
// ---------------------------------------------------------------------

async function findExperiences() {
  return prisma.experience.findMany({
    orderBy: [{ sortOrder: "asc" }, { startDate: "desc" }],
  });
}

type ExperienceRow = Awaited<ReturnType<typeof findExperiences>>[number];

const typeLabels: Record<ExperienceRow["type"], string> = {
  JOB: "Job",
  INTERNSHIP: "Internship",
  FREELANCE: "Freelance",
  VOLUNTEER: "Volunteer",
};

// timeZone: "UTC" keeps a date stored as 1 June from showing as May
// on a server in a different time zone.
const monthYear = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function formatPeriod(start: Date, end: Date | null): string {
  return `${monthYear.format(start)} – ${end ? monthYear.format(end) : "Present"}`;
}

export async function getExperiences(): Promise<ExperienceRecord[]> {
  const rows = await findExperiences();

  return rows.map((row) => ({
    type: typeLabels[row.type],
    role: row.role,
    organization: row.organization,
    location: row.location ?? undefined,
    period: formatPeriod(row.startDate, row.endDate),
    description: row.description,
    highlights: row.highlights,
  }));
}

// ---------------------------------------------------------------------
// Contact details (stored on the single Profile row)
// ---------------------------------------------------------------------

export async function getResumeContact(): Promise<ResumeContact> {
  const row = await prisma.profile.findFirst({
    select: {
      location: true,
      contactEmail: true,
      githubUrl: true,
      linkedinUrl: true,
    },
  });

  return {
    location: row?.location ?? undefined,
    email: row?.contactEmail ?? undefined,
    githubUrl: row?.githubUrl ?? undefined,
    linkedinUrl: row?.linkedinUrl ?? undefined,
  };
}

// ---------------------------------------------------------------------
// The downloadable PDF
// ---------------------------------------------------------------------

const RESUME_PDF_FILE = "Sugam-Resume.pdf";

// Shown as a hint in development when the file is missing.
export const RESUME_PDF_LOCATION = `public/documents/${RESUME_PDF_FILE}`;

// Returns the public URL of the PDF if the file exists, otherwise undefined,
// so the page shows a Download button only when there is something to download.
export async function getResumePdfUrl(): Promise<string | undefined> {
  const filePath = path.join(process.cwd(), "public", "documents", RESUME_PDF_FILE);

  try {
    await access(filePath);
    return `/documents/${RESUME_PDF_FILE}`;
  } catch {
    return undefined;
  }
}