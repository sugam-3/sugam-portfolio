import { z } from "zod";

// Every environment variable the app needs, described in ONE place.
// If something is missing or wrong, the app fails immediately with a clear
// message, instead of crashing mysteriously later.

// In a .env file, "SMTP_HOST=" gives an empty text. We treat that as "not set".
const blankToUndefined = (value: string | undefined) =>
  value === "" ? undefined : value;

const envSchema = z
  .object({
    // The public address of the website, used in links, the sitemap, and
    // social previews. Set it to your real domain when you deploy.
    // Example: https://sugam.example.com
    SITE_URL: z
      .string()
      .optional()
      .transform(blankToUndefined)
      .pipe(
        z
          .url({
            protocol: /^https?$/,
            error:
              "SITE_URL must be a full web address, for example https://example.com",
          })
          .optional(),
      )
      .transform((value) => (value ?? "http://localhost:3000").replace(/\/+$/, "")),

    // How contact messages are delivered:
    //   "smtp" (default): send a real email
    //   "log": only print the message in the server window (for testing)
    CONTACT_DELIVERY_MODE: z
      .string()
      .optional()
      .transform(blankToUndefined)
      .pipe(
        z
          .enum(["smtp", "log"], {
            error: "CONTACT_DELIVERY_MODE must be smtp or log",
          })
          .optional(),
      )
      .transform((value) => value ?? "smtp"),

    // Optional. How many contact messages one visitor may send per hour.
    // Environment variables are always text, so "coerce" turns "5" into 5.
    CONTACT_RATE_LIMIT_MAX: z.coerce.number().int().min(1).default(5),

    // Email settings. Set ALL of them, or none (then email cannot be sent).
    SMTP_HOST: z.string().optional().transform(blankToUndefined),

    // The port arrives as text. Step by step: check it is only digits,
    // convert it to a number, then check the allowed range.
    SMTP_PORT: z
      .string()
      .optional()
      .transform(blankToUndefined)
      .pipe(
        z
          .string()
          .regex(/^\d+$/, { error: "SMTP_PORT must be a number, for example 465" })
          .transform(Number)
          .pipe(z.number().int().min(1).max(65535))
          .optional(),
      ),

    SMTP_USER: z.string().optional().transform(blankToUndefined),
    SMTP_PASSWORD: z.string().optional().transform(blankToUndefined),
    EMAIL_FROM: z.string().optional().transform(blankToUndefined),
    CONTACT_NOTIFY_TO: z
      .string()
      .optional()
      .transform(blankToUndefined)
      .pipe(
        z
          .email({ error: "CONTACT_NOTIFY_TO must be a valid email address" })
          .optional(),
      ),
  })
  .refine(
    (values) => {
      const emailSettings = [
        values.SMTP_HOST,
        values.SMTP_USER,
        values.SMTP_PASSWORD,
        values.EMAIL_FROM,
        values.CONTACT_NOTIFY_TO,
      ];
      const provided = emailSettings.filter((value) => value !== undefined);
      return provided.length === 0 || provided.length === emailSettings.length;
    },
    {
      error:
        "Email settings are incomplete. Set all of SMTP_HOST, SMTP_USER, SMTP_PASSWORD, EMAIL_FROM and CONTACT_NOTIFY_TO, or none of them.",
      path: ["SMTP_HOST"],
    },
  );

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  throw new Error(
    `Invalid environment variables:\n${z.prettifyError(parsed.error)}`,
  );
}

// Typed access: env.SITE_URL is a string, env.SMTP_PORT a number or undefined.
export const env = parsed.data;