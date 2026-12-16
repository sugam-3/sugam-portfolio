"use server";

import { headers } from "next/headers";
import { contact } from "@/data/profile";
import { getClientIp } from "@/lib/client-ip";
import { submitContactMessage } from "@/server/contact-service";

// What the browser receives back. It must be plain, serializable data.
export type ContactActionResult =
  | { success: true; message: string }
  | {
      success: false;
      message: string;
      fieldErrors?: Record<string, string[] | undefined>;
    };

// A SERVER ACTION: the form calls this like a normal async function, but it
// runs on the server. Remember: it is also a public endpoint, so it
// contains no trust in the browser. All checks happen in the service.
//
// "values" is typed unknown on purpose: the service validates it.
export async function submitContactAction(
  values: unknown,
): Promise<ContactActionResult> {
  // In Next.js 15 and newer, headers() is asynchronous.
  const requestHeaders = await headers();

  const result = await submitContactMessage(values, {
    clientId: getClientIp(requestHeaders),
  });

  if (result.ok) {
    return {
      success: true,
      message: "Thank you! Your message has been received.",
    };
  }

  if (result.code === "RATE_LIMITED") {
    const minutes = Math.max(1, Math.ceil((result.retryAfterSeconds ?? 60) / 60));
    return {
      success: false,
      message: `You have sent several messages recently. Please try again in about ${minutes} minute${minutes === 1 ? "" : "s"}.`,
    };
  }

  // The message was not delivered: offer another way to reach you.
  if (result.code === "SERVER_ERROR" && contact.email) {
    return {
      success: false,
      message: `${result.message} You can also email me at ${contact.email}.`,
    };
  }

  return {
    success: false,
    message: result.message,
    fieldErrors: result.fieldErrors,
  };
}