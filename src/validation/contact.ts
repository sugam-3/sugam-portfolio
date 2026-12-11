import { z } from "zod";

// Removes invisible control characters (they have no legitimate use in
// a contact message). Newlines, tabs, and carriage returns are kept.
function stripControlCharacters(value: string): string {
  let result = "";
  for (const character of value) {
    const code = character.charCodeAt(0);
    const isControl =
      (code < 32 && code !== 9 && code !== 10 && code !== 13) || code === 127;
    if (!isControl) {
      result += character;
    }
  }
  return result;
}

// For one-line fields (name, subject): turn any line breaks or runs of
// spaces into a single space. This also blocks email "header injection".
function toSingleLine(value: string): string {
  return stripControlCharacters(value).replace(/\s+/g, " ");
}

type TextOptions = {
  multiline?: boolean;
};

// A text field: cleaned, trimmed, and length-checked.
function cleanText(min: number, max: number, options: TextOptions = {}) {
  return z
    .string({ error: "This field is required." })
    .transform(options.multiline ? stripControlCharacters : toSingleLine)
    .pipe(
      z
        .string()
        .trim()
        .min(min, { error: `Must be at least ${min} characters.` })
        .max(max, { error: `Must be at most ${max} characters.` }),
    );
}

export const contactMessageSchema = z.object({
  name: cleanText(2, 100),

  email: z
    .string({ error: "This field is required." })
    .trim()
    .toLowerCase()
    .max(254, { error: "Email address is too long." })
    .pipe(z.email({ error: "Enter a valid email address." })),

  subject: cleanText(3, 150),
  message: cleanText(10, 5000, { multiline: true }),

  // HONEYPOT: hidden from real visitors in the form. Bots that fill in
  // every field will fill this one too.
  // The name is deliberately meaningless: names like "website", "company",
  // or "address" get filled in by browser autofill, which wrongly marked
  // real visitors as bots.
  hpField: z.string().max(500).default(""),
});

// The shape of valid, cleaned data (after parsing).
export type ContactMessageData = z.output<typeof contactMessageSchema>;