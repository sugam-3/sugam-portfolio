import { z } from "zod";

// Every environment variable the app needs, described in ONE place.
// If something is missing or wrong, the app fails immediately with a clear
// message, instead of crashing mysteriously later.
//
// Add new variables here as the project grows (email settings in Phase 9,
// the auth secret in Phase 10, and so on).

const envSchema = z.object({
  DATABASE_URL: z.string().min(1, { error: "DATABASE_URL is required" }),

  // Optional. How many contact messages one visitor may send per hour.
  // Environment variables are always text, so "coerce" turns "5" into 5.
  CONTACT_RATE_LIMIT_MAX: z.coerce.number().int().min(1).default(5),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  throw new Error(
    `Invalid environment variables:\n${z.prettifyError(parsed.error)}`,
  );
}

// Typed access: env.DATABASE_URL is a string, env.CONTACT_RATE_LIMIT_MAX a number.
export const env = parsed.data;