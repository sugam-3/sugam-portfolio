import { prisma } from "@/lib/db";
import type { Certification, EducationRecord } from "@/types/content";

export async function getEducation(): Promise<EducationRecord | undefined> {
  const row = await prisma.education.findFirst({
    orderBy: { sortOrder: "asc" },
  });

  if (!row) {
    return undefined;
  }

  return {
    degree: row.degree,
    institution: row.institution,
    university: row.university,
    period: row.periodLabel,
    status: row.status,
    coursework: row.coursework,
  };
}

export async function getCertifications(): Promise<Certification[]> {
  const rows = await prisma.certification.findMany({
    orderBy: [{ sortOrder: "asc" }, { issuedOn: "desc" }],
  });

  return rows.map((row) => ({
    name: row.name,
    issuer: row.issuer,
    year: String(row.issuedOn.getFullYear()),
  }));
}