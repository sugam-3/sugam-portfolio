import { prisma } from "@/lib/db";
import type { TimelineItem, TimelineStatus } from "@/types/content";

async function findMilestones(track?: "ACADEMIC" | "CAREER") {
  return prisma.careerMilestone.findMany({
    where: track ? { track } : undefined,
    orderBy: { sortOrder: "asc" },
  });
}

type MilestoneRow = Awaited<ReturnType<typeof findMilestones>>[number];

const statusMap: Record<MilestoneRow["status"], TimelineStatus> = {
  COMPLETED: "completed",
  CURRENT: "current",
  PLANNED: "planned",
};

function toTimelineItem(row: MilestoneRow): TimelineItem {
  return {
    period: row.periodLabel,
    title: row.title,
    subtitle: row.subtitle ?? undefined,
    description: row.description ?? undefined,
    status: statusMap[row.status],
  };
}

// The Journey page shows every milestone.
export async function getMilestones(): Promise<TimelineItem[]> {
  const rows = await findMilestones();
  return rows.map(toTimelineItem);
}

// The Education page shows only the academic ones.
export async function getAcademicMilestones(): Promise<TimelineItem[]> {
  const rows = await findMilestones("ACADEMIC");
  return rows.map(toTimelineItem);
}