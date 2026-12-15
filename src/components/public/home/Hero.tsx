import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import { getProfile } from "@/server/profile";

export async function Hero() {
  const profile = await getProfile();

  return (
    <section className="py-20 sm:py-28 lg:py-36">
      <Container>
        {/* Two columns (text and photo) on large screens, if there is a photo */}
        <div
          className={cn(
            "grid items-center gap-12",
            profile.photo && "lg:grid-cols-[1.4fr_1fr] lg:gap-16",
          )}
        >
          <div>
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
          </div>

          {profile.photo && (
            // "relative" is required: the image fills this box.
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-md border border-border bg-surface lg:ml-auto lg:mr-0">
              <Image
                src={profile.photo.src}
                alt={profile.photo.alt}
                fill
                priority
                sizes="(min-width: 1024px) 380px, 80vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}