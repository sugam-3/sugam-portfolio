import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md";

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors disabled:pointer-events-none disabled:opacity-50";

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-accent text-accent-foreground hover:opacity-90",
  secondary: "border border-border text-foreground hover:bg-surface",
  ghost: "text-foreground hover:bg-surface",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-5 text-sm",
};

type StyleOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

// One function builds the class string, so a <button> and a link
// can look exactly the same.
function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: StyleOptions) {
  return cn(baseStyles, variantStyles[variant], sizeStyles[size], className);
}

// ---- A real <button>, for actions (submit a form, open a menu...) ----
type ButtonProps = ComponentPropsWithoutRef<"button"> & StyleOptions;

export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonStyles({ variant, size, className })}
      {...props}
    />
  );
}

// ---- A link that looks like a button, for navigation ----
type ButtonLinkProps = StyleOptions & {
  href: string;
  children: ReactNode;
};

export function ButtonLink({
  href,
  variant,
  size,
  className,
  children,
}: ButtonLinkProps) {
  const styles = buttonStyles({ variant, size, className });

  // Links to other websites open in a new tab. "noopener noreferrer"
  // is a security measure so the new page cannot control ours.
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={styles}>
        {children}
      </a>
    );
  }

  // Internal pages use Next.js <Link>, which navigates without a full reload.
  return (
    <Link href={href} className={styles}>
      {children}
    </Link>
  );
}