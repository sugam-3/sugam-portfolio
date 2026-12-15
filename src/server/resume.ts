import { access } from "node:fs/promises";
import path from "node:path";
import { experiences } from "@/data/experience";
import { contact } from "@/data/profile";
import type { ExperienceRecord, ResumeContact } from "@/types/resume";

export async function getExperiences(): Promise<ExperienceRecord[]> {
  return experiences;
}

export async function getResumeContact(): Promise<ResumeContact> {
  return contact;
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