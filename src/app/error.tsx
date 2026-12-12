"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

// Shown when something unexpected fails while a page is rendering
// (for example, the database is down). It must be a Client Component.
// In production, Next.js hides the technical message from visitors and
// gives a short "digest" code you can search for in the server log.
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="flex min-h-[60vh] flex-col items-start justify-center gap-4 py-24">
      <p className="font-mono text-sm text-accent">Error</p>
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
        Something went wrong
      </h1>
      <p className="max-w-md text-lg text-muted">
        This page could not be loaded. Please try again in a moment.
      </p>
      <Button onClick={reset}>Try again</Button>
      {error.digest && (
        <p className="font-mono text-xs text-muted">Reference: {error.digest}</p>
      )}
    </Container>
  );
}