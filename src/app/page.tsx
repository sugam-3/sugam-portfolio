import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-start justify-center gap-3 py-24">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
        {siteConfig.name}
      </h1>
      <p className="text-lg text-muted">{siteConfig.title}</p>
      <p className="text-sm text-muted">The homepage will be built in Phase 3.</p>
    </Container>
  );
}