import { z } from "zod";
import { env } from "@/lib/env";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  createFingerprint,
  rememberMessage,
  wasRecentlySeen,
} from "@/lib/recent-messages";
import type { ServiceResult } from "@/lib/service-result";
import { sendContactNotification } from "@/server/email";
import { contactMessageSchema } from "@/validation/contact";

const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const DUPLICATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes

type SubmitContext = {
  // Who is sending (the visitor's IP address). Used only for rate limiting.
  clientId: string;
};

// The BUSINESS LOGIC for receiving a contact message.
// "input" is typed unknown on purpose: it comes from outside, so we trust
// nothing about it until validation succeeds.
//
// There is no database: the email IS the delivery. So the visitor only sees
// success when the message really was delivered.
export async function submitContactMessage(
  input: unknown,
  context: SubmitContext,
): Promise<ServiceResult<{ delivered: boolean }>> {
  // 1. Rate limit FIRST, before spending effort on anything else.
  const limit = checkRateLimit(
    `contact:${context.clientId}`,
    env.CONTACT_RATE_LIMIT_MAX,
    RATE_LIMIT_WINDOW_MS,
  );

  if (!limit.allowed) {
    return {
      ok: false,
      code: "RATE_LIMITED",
      message: "Too many messages. Please try again later.",
      retryAfterSeconds: limit.retryAfterSeconds,
    };
  }

  // 2. Validate and clean the input.
  const parsed = contactMessageSchema.safeParse(input);

  if (!parsed.success) {
    return {
      ok: false,
      code: "VALIDATION",
      message: "Please check the highlighted fields.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  const data = parsed.data;

  // 3. Honeypot: a filled hidden field means a bot. Pretend it worked,
  //    deliver nothing, and give the bot no clue.
  if (data.hpField.trim() !== "") {
    console.warn(
      "Contact submission ignored: the hidden honeypot field was filled in.",
    );
    return { ok: true, data: { delivered: false } };
  }

  // 4. Duplicate rule: the same message in the last 10 minutes is ignored
  //    (double-clicks, retries, copy-paste spam).
  const fingerprint = createFingerprint([data.email, data.subject, data.message]);

  if (wasRecentlySeen(fingerprint)) {
    console.info(
      "Contact submission ignored: identical message delivered in the last 10 minutes.",
    );
    return { ok: true, data: { delivered: false } };
  }

  // 5. Deliver it by email.
  const failure = {
    ok: false,
    code: "SERVER_ERROR",
    message:
      "Your message could not be sent right now. Please try again later.",
  } as const;

  try {
    const result = await sendContactNotification({
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
    });

    if (result === "skipped") {
      console.error(
        "Contact message NOT delivered: email is not configured. Set the SMTP_* settings (or CONTACT_DELIVERY_MODE=log for testing).",
      );
      return failure;
    }
  } catch (error) {
    console.error("Contact message NOT delivered: the email failed:", error);
    return failure;
  }

  // Only remember it after success, so a visitor can retry a failed message.
  rememberMessage(fingerprint, DUPLICATE_WINDOW_MS);

  return { ok: true, data: { delivered: true } };
}