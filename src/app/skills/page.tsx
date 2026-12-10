import type { Metadata } from "next";
import { ContactCta } from "@/components/public/ContactCta";
import { Badge } from "@/components/ui/Badge";
import { PageHeader } from "@/components/ui/PageHeader";
import { SplitSection } from "@/components/ui/SplitSection";
import {
  skillLevelDescriptions,
  skillLevels,
  skillsHeader,
} from "@/data/skills";
import { getSkillCategories } from "@/server/skills";
import type { SkillLevel } from "@/types/content";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Programming languages, frontend, backend, databases, AI/ML, and developer tools, with an honest level for each.",
};

// Each level gets a distinct border style, not only a different word.
const levelStyles: Record<SkillLevel, string> = {
  Comfortable: "border-foreground text-foreground",
  Learning: "",
  Exploring: "border-dashed",
};

// A small component used only on this page.
function LevelBadge({ level }: { level: SkillLevel }) {
  return <Badge className={levelStyles[level]}>{level}</Badge>;
}

export default async function SkillsPage() {
  const skillCategories = await getSkillCategories();

  return (
    <>
      <PageHeader
        eyebrow={skillsHeader.eyebrow}
        title={skillsHeader.title}
        description={skillsHeader.description}
      >
        {/* Legend: explains what each level label means */}
        <ul className="grid gap-4 sm:grid-cols-3">
          {skillLevels.map((level) => (
            <li key={level} className="flex flex-col items-start gap-2">
              <LevelBadge level={level} />
              <p className="text-sm text-muted">
                {skillLevelDescriptions[level]}
              </p>
            </li>
          ))}
        </ul>
      </PageHeader>

      {skillCategories.map((category) => (
        <SplitSection
          key={category.id}
          id={category.id}
          title={category.title}
          description={category.description}
          compact
        >
          <ul className="divide-y divide-border border-y border-border">
            {category.skills.map((skill) => (
              <li
                key={skill.name}
                className="flex items-center justify-between gap-4 py-3"
              >
                <span className="font-medium">{skill.name}</span>
                <LevelBadge level={skill.level} />
              </li>
            ))}
          </ul>
        </SplitSection>
      ))}

      <ContactCta />
    </>
  );
}