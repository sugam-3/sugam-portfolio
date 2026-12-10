import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFeaturedSkillGroups } from "@/server/skills";

export async function TechnicalExpertise() {
  const skillGroups = await getFeaturedSkillGroups();

  return (
    <Section aria-labelledby="expertise-title">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          id="expertise-title"
          eyebrow="Skills"
          title="Technical expertise"
          description="What I know well, what I am learning right now, and where I am heading."
        />
        <ButtonLink href="/skills" variant="ghost" size="sm">
          All skills
          <ArrowRight className="size-4" aria-hidden="true" />
        </ButtonLink>
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.label} className="border-t border-foreground pt-4">
            <h3 className="font-semibold">{group.label}</h3>
            <p className="mt-1 text-sm text-muted">{group.description}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item}>
                  <Badge className="px-3 py-1 text-sm text-foreground">
                    {item}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}