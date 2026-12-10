import type { Metadata } from "next";
import { ContactCta } from "@/components/public/ContactCta";
import {
  StatusDot,
  Timeline,
  statusLabels,
} from "@/components/public/Timeline";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { journeyHeader } from "@/data/journey";
import { getMilestones } from "@/server/milestones";
import type { TimelineStatus } from "@/types/content";

export const metadata: Metadata = {
  title: "Journey",
  description:
    "A chronological view of my engineering journey: completed milestones, current work, and future goals.",
};

const statuses: TimelineStatus[] = ["completed", "current", "planned"];

export default async function JourneyPage() {
  const milestones = await getMilestones();

  return (
    <>
      <PageHeader
        eyebrow={journeyHeader.eyebrow}
        title={journeyHeader.title}
        description={journeyHeader.description}
      >
        {/* Legend */}
        <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
          {statuses.map((status) => (
            <li key={status} className="flex items-center gap-2">
              <StatusDot status={status} />
              {statusLabels[status]}
            </li>
          ))}
        </ul>
      </PageHeader>

      <Section aria-labelledby="timeline-title">
        {/* Visually hidden heading keeps the heading order correct for
            screen readers (h1, then h2, then the h3s inside the timeline) */}
        <h2 id="timeline-title" className="sr-only">
          Career timeline
        </h2>
        <div className="max-w-3xl">
          <Timeline items={milestones} />
        </div>
      </Section>

      <ContactCta />
    </>
  );
}