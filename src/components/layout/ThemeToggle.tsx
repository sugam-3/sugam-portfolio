"use client";

import { Moon, Sun } from "lucide-react";

// "use client" at the top makes this a Client Component:
// it is sent to the browser as JavaScript, so it can react to clicks.
// (Components without it are Server Components and only send HTML.)

export function ThemeToggle() {
  function toggleTheme() {
    // classList.toggle returns true if the class was added.
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      // Remember the choice for the visitor's next visit.
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // Storage can be blocked (private mode). The toggle still works
      // for this visit, so we simply ignore the error.
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle light and dark theme"
      className="inline-flex size-9 items-center justify-center rounded-md text-foreground transition-colors hover:bg-surface"
    >
      {/* CSS decides which icon shows, so no extra JavaScript state is needed */}
      <Sun className="hidden size-4 dark:block" aria-hidden="true" />
      <Moon className="size-4 dark:hidden" aria-hidden="true" />
    </button>
  );
}