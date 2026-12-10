import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getProfile } from "@/server/profile";

// Now an async Server Component: it loads the profile from the database.
export async function Hero() {
  const profile = await getProfile();

  return (
    <section className="py-20 sm:py-28 lg:py-36">
      <Container>
        <p className="font-mono text-xs uppercase tracking-widest text-accent sm:text-sm">
          {profile.headline}
        </p>

        {/* The page's one and only h1 */}
        <h1 className="mt-6 max-w-4xl text-balance text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
          {profile.greeting}
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
          {profile.intro}
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/projects">View projects</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Get in touch
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}