import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

// A small label, used for technology tags, project status, categories.
export function Badge({
  className,
  ...props
}: ComponentPropsWithoutRef<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded border border-border px-2 py-0.5 font-mono text-xs text-muted",
        className,
      )}
      {...props}
    />
  );
}