import { certifications, education } from "@/data/education";
import type { Certification, EducationRecord } from "@/types/content";

export async function getEducation(): Promise<EducationRecord | undefined> {
  return education;
}

export async function getCertifications(): Promise<Certification[]> {
  return certifications;
}