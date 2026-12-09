import { AboutPreview } from "@/components/public/home/AboutPreview";
import { ContactCta } from "@/components/public/home/ContactCta";
import { EducationOverview } from "@/components/public/home/EducationOverview";
import { FeaturedProjects } from "@/components/public/home/FeaturedProjects";
import { FocusAreas } from "@/components/public/home/FocusAreas";
import { Hero } from "@/components/public/home/Hero";
import { TechnicalExpertise } from "@/components/public/home/TechnicalExpertise";

// The page itself only decides ORDER. Each section is its own component,
// so we can reorder, remove, or reuse sections easily.
export default function HomePage() {
  return (
    <>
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