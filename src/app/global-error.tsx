"use client";

import "./globals.css";

// The last safety net: it handles errors in the root layout itself, where
// error.tsx cannot help. Because the layout is broken, this file must
// provide its own <html> and <body>.
export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background p-6 text-center text-foreground">
        <h1 className="text-3xl font-semibold tracking-tight">
          Something went wrong
        </h1>
        <p className="max-w-md text-muted">
          The site could not be loaded. Please try again in a moment.
        </p>
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-11 items-center justify-center rounded-md bg-accent px-5 text-sm font-medium text-accent-foreground"
        >
          Try again
        </button>
      </body>
    </html>
  );
}