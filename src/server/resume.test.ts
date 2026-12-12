import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { prisma } from "@/lib/db";
import { getExperiences } from "@/server/resume";

const runId = Date.now();
const currentRole = `Test current role ${runId}`;
const finishedRole = `Test finished role ${runId}`;

beforeAll(async () => {
  // An ongoing internship: no end date.
  await prisma.experience.create({
    data: {
      type: "INTERNSHIP",
      role: currentRole,
      organization: "Test Organization",
      startDate: new Date(Date.UTC(2025, 5, 1)), // 1 June 2025
      endDate: null,
      description: "Ongoing work",
      highlights: ["First highlight", "Second highlight"],
    },
  });

  // A finished freelance job, starting exactly at midnight UTC on 1 January.
  await prisma.experience.create({
    data: {
      type: "FREELANCE",
      role: finishedRole,
      organization: "Another Organization",
      location: "Remote",
      startDate: new Date(Date.UTC(2024, 0, 1)), // 1 January 2024
      endDate: new Date(Date.UTC(2024, 11, 31)), // 31 December 2024
      description: "Finished work",
    },
  });
});

afterAll(async () => {
  await prisma.experience.deleteMany({
    where: { role: { endsWith: String(runId) } },
  });
  await prisma.$disconnect();
});

async function findExperience(role: string) {
  const experience = (await getExperiences()).find((item) => item.role === role);
  if (!experience) {
    throw new Error(`Expected to find the experience "${role}"`);
  }
  return experience;
}

describe("getExperiences", () => {
  it("shows 'Present' for an experience with no end date", async () => {
    const experience = await findExperience(currentRole);

    expect(experience.period).toBe("Jun 2025 – Present");
    expect(experience.type).toBe("Internship");
    expect(experience.highlights).toEqual(["First highlight", "Second highlight"]);
    expect(experience.location).toBeUndefined();
  });

  it("formats dates in UTC, so 1 January never shows as December", async () => {
    const experience = await findExperience(finishedRole);

    expect(experience.period).toBe("Jan 2024 – Dec 2024");
    expect(experience.type).toBe("Freelance");
    expect(experience.location).toBe("Remote");
  });

  it("lists the most recently started experience first", async () => {
    const roles = (await getExperiences()).map((item) => item.role);

    expect(roles.indexOf(currentRole)).toBeLessThan(roles.indexOf(finishedRole));
  });
});