import type { Metadata } from "next";
import { ContactCta } from "@/components/public/ContactCta";
import { PageHeader } from "@/components/ui/PageHeader";
import { SplitSection } from "@/components/ui/SplitSection";
import { aboutHeader, aboutSections } from "@/data/about";

// Next.js reads this export and puts it in the page <head>.
// The title becomes "About | Sugam" thanks to the template in layout.tsx.
export const metadata: Metadata = {
  title: "About",
  description:
    "Background, programming journey, technical interests, and professional goals of Sugam.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow={aboutHeader.eyebrow}
        title={aboutHeader.title}
        description={aboutHeader.description}
      />

      {aboutSections.map((section) => (
        <SplitSection
          key={section.id}
          id={section.id}
          eyebrow={section.eyebrow}
          title={section.title}
        >
          <div className="space-y-5 text-lg leading-relaxed">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </SplitSection>
      ))}

      <ContactCta />
    </>
  );
}