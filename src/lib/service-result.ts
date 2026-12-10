// The standard "answer" shape that service functions return.
// It is independent of HTTP: the entry point (Route Handler or Server
// Action) decides how to present it (status codes, form messages, etc.).

export type FieldErrors = Record<string, string[] | undefined>;

export type ServiceSuccess<T> = {
  ok: true;
  data: T;
};

export type ServiceFailure = {
  ok: false;
  code: "VALIDATION" | "RATE_LIMITED" | "SERVER_ERROR";
  message: string; // safe to show to visitors
  fieldErrors?: FieldErrors; // which input fields were wrong
  retryAfterSeconds?: number; // for RATE_LIMITED
};

export type ServiceResult<T> = ServiceSuccess<T> | ServiceFailure;