import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProfile } from "@/server/profile";

type FocusListProps = {
  title: string;
  items: string[];
};

// A small helper component used only in this file.
function FocusList({ title, items }: FocusListProps) {
  return (
    <div>
      <h3 className="font-semibold">{title}</h3>
      <ul className="mt-4 divide-y divide-border border-y border-border">
        {items.map((item) => (
          <li key={item} className="py-3">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export async function FocusAreas() {
  const profile = await getProfile();

  return (
    <Section aria-labelledby="focus-title">
      <SectionHeading
        id="focus-title"
        eyebrow="Now and next"
        title="Learning focus and career interests"
      />
      <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-16">
        <FocusList title="Currently learning" items={profile.learningFocus} />
        <FocusList title="Career interests" items={profile.careerInterests} />
      </div>
    </Section>
  );
}