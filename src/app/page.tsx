import { ContactCta } from "@/components/public/ContactCta";
import { AboutPreview } from "@/components/public/home/AboutPreview";
import { EducationOverview } from "@/components/public/home/EducationOverview";
import { FeaturedProjects } from "@/components/public/home/FeaturedProjects";
import { FocusAreas } from "@/components/public/home/FocusAreas";
import { Hero } from "@/components/public/home/Hero";
import { TechnicalExpertise } from "@/components/public/home/TechnicalExpertise";
import { env } from "@/lib/env";
import { safeHttpUrl } from "@/lib/urls";
import { getProfile } from "@/server/profile";
import { getResumeContact } from "@/server/resume";

// The page itself only decides ORDER. Each section is its own component.
export default async function HomePage() {
  const [profile, contact] = await Promise.all([
    getProfile(),
    getResumeContact(),
  ]);

  // Your profiles elsewhere on the web (only the ones you filled in).
  const sameAs = [
    safeHttpUrl(contact.githubUrl),
    safeHttpUrl(contact.linkedinUrl),
  ].filter((url): url is string => Boolean(url));

  // STRUCTURED DATA ("JSON-LD"): a machine-readable description of who
  // this site is about. Search engines use it to understand the page.
  const personData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    jobTitle: profile.headline,
    url: env.SITE_URL,
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return (
    <>
      {/* The replace() turns "<" into a harmless code, so the data can never
          close the script tag early. Always do this when embedding JSON. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personData).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <AboutPreview />
      <FeaturedProjects />
      <TechnicalExpertise />
      <EducationOverview />
      <FocusAreas />
      <ContactCta />
    </>
  );
}