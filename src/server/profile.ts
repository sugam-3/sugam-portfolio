import { cache } from "react";
import { prisma } from "@/lib/db";
import { splitParagraphs } from "@/lib/text";
import type { ContentSection, ProfileData } from "@/types/content";

// cache() remembers the result during ONE page render. The homepage has
// three sections that all need the profile, but the database is asked
// only once.
export const getProfile = cache(async (): Promise<ProfileData> => {
  const row = await prisma.profile.findFirst();

  if (!row) {
    throw new Error("No profile found in the database. Run: npm run db:seed");
  }

  return {
    fullName: row.fullName,
    headline: row.headline,
    greeting: row.greeting,
    intro: row.intro,
    bio: splitParagraphs(row.bio),
    location: row.location ?? undefined,
    learningFocus: row.learningFocus,
    careerInterests: row.careerInterests,
  };
});

export async function getAboutSections(): Promise<ContentSection[]> {
  const rows = await prisma.aboutSection.findMany({
    orderBy: { sortOrder: "asc" },
  });

  return rows.map((row) => ({
    id: row.slug,
    eyebrow: row.eyebrow,
    title: row.title,
    paragraphs: splitParagraphs(row.body),
  }));
}