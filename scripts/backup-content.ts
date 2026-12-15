import "dotenv/config";
import { writeFileSync } from "node:fs";
import { prisma } from "../src/lib/db";

// A one-time safety net. It saves everything in the database to the file
// content-backup.json, and prints the personal details you need to copy
// into the new content files.

async function main() {
  const profiles = await prisma.profile.findMany();

  const backup = {
    createdAt: new Date().toISOString(),
    profiles,
    aboutSections: await prisma.aboutSection.findMany({
      orderBy: { sortOrder: "asc" },
    }),
    projects: await prisma.project.findMany({
      orderBy: { sortOrder: "asc" },
      include: {
        category: true,
        technologies: {
          include: { technology: true },
          orderBy: { sortOrder: "asc" },
        },
        images: { orderBy: { sortOrder: "asc" } },
      },
    }),
    skillCategories: await prisma.skillCategory.findMany({
      orderBy: { sortOrder: "asc" },
      include: { skills: { orderBy: { sortOrder: "asc" } } },
    }),
    education: await prisma.education.findMany(),
    experiences: await prisma.experience.findMany(),
    certifications: await prisma.certification.findMany(),
    achievements: await prisma.achievement.findMany(),
    milestones: await prisma.careerMilestone.findMany({
      orderBy: { sortOrder: "asc" },
    }),
    contactMessages: await prisma.contactMessage.findMany({
      orderBy: { createdAt: "asc" },
    }),
  };

  writeFileSync("content-backup.json", JSON.stringify(backup, null, 2), "utf8");

  console.log("Saved everything to content-backup.json\n");
  console.log("Rows saved:");
  console.log(`  profiles:         ${backup.profiles.length}`);
  console.log(`  about sections:   ${backup.aboutSections.length}`);
  console.log(`  projects:         ${backup.projects.length}`);
  console.log(`  skill categories: ${backup.skillCategories.length}`);
  console.log(`  experiences:      ${backup.experiences.length}`);
  console.log(`  certifications:   ${backup.certifications.length}`);
  console.log(`  contact messages: ${backup.contactMessages.length}`);

  const profile = profiles[0];
  if (profile) {
    console.log("\nCopy these into src/data/profile.ts:");
    console.log(`  location:    ${profile.location ?? "(empty)"}`);
    console.log(`  email:       ${profile.contactEmail ?? "(empty)"}`);
    console.log(`  githubUrl:   ${profile.githubUrl ?? "(empty)"}`);
    console.log(`  linkedinUrl: ${profile.linkedinUrl ?? "(empty)"}`);
    console.log("\nYour headline and text in the database:");
    console.log(`  headline: ${profile.headline}`);
    console.log(`  greeting: ${profile.greeting}`);
    console.log(`  intro:    ${profile.intro}`);
  }

  console.log("\nProject titles in the database:");
  for (const project of backup.projects) {
    console.log(`  - ${project.title}`);
  }

  console.log(
    "\nIf you edited other text in Prisma Studio, open content-backup.json to find it.",
  );
}

main()
  .catch((error) => {
    console.error("Backup failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });