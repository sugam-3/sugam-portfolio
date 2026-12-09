import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

// Shown for any URL that does not exist, and when notFound() is called.
export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-start justify-center gap-4 py-24">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
        Page not found
      </h1>
      <p className="max-w-md text-lg text-muted">
        The page you are looking for does not exist yet, or it has moved.
      </p>
      <ButtonLink href="/">Back to homepage</ButtonLink>
    </Container>
  );
}