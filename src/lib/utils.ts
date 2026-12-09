import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// cn = "class names". Combines class strings, skips falsy values,
// and resolves Tailwind conflicts (the last conflicting class wins).
//
// Example:
//   cn("px-4 py-2", isActive && "text-foreground", "px-6")
//   -> "py-2 text-foreground px-6"   (px-4 was replaced by px-6)
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
