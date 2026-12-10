import { NextResponse } from "next/server";
import { getClientIp } from "@/lib/client-ip";
import { submitContactMessage } from "@/server/contact-service";

const MAX_BODY_CHARS = 20_000;

// The entry point: translates HTTP into a service call and back.
// It contains no business rules. Those live in the service.
export async function POST(request: Request) {
  // Only accept JSON. Browsers cannot send application/json across websites
  // without a permission check (CORS preflight) that we do not grant, so
  // this blocks forged cross-site form posts.
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      { success: false, error: "Content-Type must be application/json." },
      { status: 415 },
    );
  }

  // Reject oversized bodies early.
  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_BODY_CHARS) {
    return NextResponse.json(
      { success: false, error: "Request body is too large." },
      { status: 413 },
    );
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_CHARS) {
    return NextResponse.json(
      { success: false, error: "Request body is too large." },
      { status: 413 },
    );
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json(
      { success: false, error: "Request body must be valid JSON." },
      { status: 400 },
    );
  }

  const result = await submitContactMessage(body, {
    clientId: getClientIp(request.headers),
  });

  if (result.ok) {
    return NextResponse.json(
      {
        success: true,
        message: "Thank you! Your message has been received.",
      },
      { status: 201 },
    );
  }

  // Translate the service's error code into an HTTP status.
  switch (result.code) {
    case "VALIDATION":
      return NextResponse.json(
        {
          success: false,
          error: result.message,
          fieldErrors: result.fieldErrors,
        },
        { status: 400 },
      );

    case "RATE_LIMITED":
      return NextResponse.json(
        { success: false, error: result.message },
        {
          status: 429,
          headers: { "Retry-After": String(result.retryAfterSeconds ?? 60) },
        },
      );

    default:
      return NextResponse.json(
        { success: false, error: result.message },
        { status: 500 },
      );
  }
}