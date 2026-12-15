import { milestones } from "@/data/journey";
import type { Milestone } from "@/data/journey";
import type { TimelineItem } from "@/types/content";

// Keep only what the timeline needs (not the "track" label).
function toTimelineItem(milestone: Milestone): TimelineItem {
  return {
    period: milestone.period,
    title: milestone.title,
    subtitle: milestone.subtitle,
    description: milestone.description,
    status: milestone.status,
  };
}

// The Journey page shows every milestone.
export async function getMilestones(): Promise<TimelineItem[]> {
  return milestones.map(toTimelineItem);
}

// The Education page shows only the academic ones.
export async function getAcademicMilestones(): Promise<TimelineItem[]> {
  return milestones
    .filter((milestone) => milestone.track === "academic")
    .map(toTimelineItem);
}