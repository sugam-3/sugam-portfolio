import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Shared styling for text inputs and textareas.
// "aria-invalid:" styles apply when an input is marked invalid.
export const inputStyles =
  "block w-full rounded-md border border-border bg-background px-3 py-2.5 text-base placeholder:text-muted aria-invalid:border-red-700 dark:aria-invalid:border-red-400";

type FormFieldProps = {
  id: string; // must match the id of the input inside
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode; // the input itself
  className?: string;
};

// A label, an input, and an error message, wired together.
export function FormField({
  id,
  label,
  hint,
  error,
  children,
  className,
}: FormFieldProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      {children}
      {hint && !error && <p className="text-sm text-muted">{hint}</p>}
      {error && (
        // The input points at this id with aria-describedby, so screen
        // readers read the error together with the field.
        <p id={`${id}-error`} className="text-sm text-red-700 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}