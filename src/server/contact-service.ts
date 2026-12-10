import { z } from "zod";
import { prisma } from "@/lib/db";
import { env } from "@/lib/env";
import { checkRateLimit } from "@/lib/rate-limit";
import type { ServiceResult } from "@/lib/service-result";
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
export async function submitContactMessage(
  input: unknown,
  context: SubmitContext,
): Promise<ServiceResult<{ stored: boolean }>> {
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
  //    store nothing, and give the bot no clue.
  if (data.website !== "") {
    return { ok: true, data: { stored: false } };
  }

  try {
    // 4. Duplicate rule: the same message in the last 10 minutes is
    //    ignored (double-clicks, retries, copy-paste spam).
    const duplicate = await prisma.contactMessage.findFirst({
      where: {
        email: data.email,
        subject: data.subject,
        message: data.message,
        createdAt: { gte: new Date(Date.now() - DUPLICATE_WINDOW_MS) },
      },
      select: { id: true },
    });

    if (duplicate) {
      return { ok: true, data: { stored: false } };
    }

    // 5. Save it.
    await prisma.contactMessage.create({
      data: {
        name: data.name,
        email: data.email,
        subject: data.subject,
        message: data.message,
      },
    });

    // Phase 9 will send the notification email here.

    return { ok: true, data: { stored: true } };
  } catch (error) {
    // Log the real error on the server for you to read,
    // but give the visitor only a generic message.
    console.error("Failed to store contact message:", error);
    return {
      ok: false,
      code: "SERVER_ERROR",
      message: "Something went wrong. Please try again later.",
    };
  }
}