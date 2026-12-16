import { beforeEach, describe, expect, it, vi } from "vitest";
import { env } from "@/lib/env";
import type { ServiceFailure, ServiceResult } from "@/lib/service-result";
import { submitContactMessage } from "@/server/contact-service";
import { sendContactNotification } from "@/server/email";

// MOCK: the email module is replaced by a fake for this whole file.
// Tests check that it is CALLED, but nothing is ever really sent.
vi.mock("@/server/email", () => ({
  sendContactNotification: vi.fn(),
}));

const mockedSend = vi.mocked(sendContactNotification);

// The rate limiter counts per visitor, so each test is a new visitor.
let visitorCounter = 0;
function newVisitor(): string {
  visitorCounter += 1;
  return `visitor-${Date.now()}-${visitorCounter}`;
}

// Every message gets different text, so the duplicate rule cannot make
// one test affect another.
let messageCounter = 0;
function validInput(overrides: Record<string, unknown> = {}) {
  messageCounter += 1;
  return {
    name: "Test Person",
    email: "person@example.com",
    subject: "A test subject",
    message: `This is test message number ${messageCounter}, and it is long enough.`,
    hpField: "",
    ...overrides,
  };
}

function expectFailure<T>(result: ServiceResult<T>): ServiceFailure {
  if (result.ok) {
    throw new Error("Expected a failure result");
  }
  return result;
}

beforeEach(() => {
  vi.clearAllMocks();
  mockedSend.mockResolvedValue("sent");
});

describe("submitContactMessage", () => {
  it("delivers a valid message by email", async () => {
    const input = validInput();
    const result = await submitContactMessage(input, { clientId: newVisitor() });

    expect(result).toEqual({ ok: true, data: { delivered: true } });
    expect(mockedSend).toHaveBeenCalledTimes(1);
    expect(mockedSend).toHaveBeenCalledWith({
      name: "Test Person",
      email: "person@example.com",
      subject: "A test subject",
      message: input.message,
    });
  });

  it("cleans the input before sending it", async () => {
    await submitContactMessage(
      validInput({
        email: "  PERSON@Example.COM  ",
        subject: "Hello\nthere   world",
      }),
      { clientId: newVisitor() },
    );

    const sent = mockedSend.mock.calls[0][0];
    expect(sent.email).toBe("person@example.com");
    expect(sent.subject).toBe("Hello there world");
  });

  it("does not deliver the same message twice within ten minutes", async () => {
    const input = validInput();

    const first = await submitContactMessage(input, { clientId: newVisitor() });
    const second = await submitContactMessage(input, { clientId: newVisitor() });

    expect(first).toEqual({ ok: true, data: { delivered: true } });
    expect(second).toEqual({ ok: true, data: { delivered: false } });
    expect(mockedSend).toHaveBeenCalledTimes(1);
  });

  it("silently ignores a submission with the honeypot field filled in", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);

    const result = await submitContactMessage(
      validInput({ hpField: "http://spam.example" }),
      { clientId: newVisitor() },
    );

    expect(result).toEqual({ ok: true, data: { delivered: false } });
    expect(mockedSend).not.toHaveBeenCalled();

    warn.mockRestore();
  });

  it("rejects invalid input with a field-by-field explanation", async () => {
    const failure = expectFailure(
      await submitContactMessage(validInput({ email: "not-an-email" }), {
        clientId: newVisitor(),
      }),
    );

    expect(failure.code).toBe("VALIDATION");
    expect(failure.fieldErrors?.email).toBeDefined();
    expect(mockedSend).not.toHaveBeenCalled();
  });

  it("blocks a visitor who sends too many messages", async () => {
    const visitor = newVisitor();

    for (let attempt = 0; attempt < env.CONTACT_RATE_LIMIT_MAX; attempt += 1) {
      const failure = expectFailure(
        await submitContactMessage({}, { clientId: visitor }),
      );
      expect(failure.code).toBe("VALIDATION");
    }

    const blocked = expectFailure(
      await submitContactMessage(validInput(), { clientId: visitor }),
    );
    expect(blocked.code).toBe("RATE_LIMITED");
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
    expect(mockedSend).not.toHaveBeenCalled();
  });

  it("reports an error when the email fails, and lets the visitor try again", async () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const input = validInput();

    mockedSend.mockRejectedValueOnce(new Error("SMTP server is down"));
    const failed = expectFailure(
      await submitContactMessage(input, { clientId: newVisitor() }),
    );
    expect(failed.code).toBe("SERVER_ERROR");

    // The same message is NOT treated as a duplicate: it never arrived.
    const retried = await submitContactMessage(input, { clientId: newVisitor() });
    expect(retried).toEqual({ ok: true, data: { delivered: true } });
    expect(mockedSend).toHaveBeenCalledTimes(2);

    consoleError.mockRestore();
  });

  it("reports an error when email is not configured, instead of pretending success", async () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => undefined);
    mockedSend.mockResolvedValueOnce("skipped");

    const failure = expectFailure(
      await submitContactMessage(validInput(), { clientId: newVisitor() }),
    );

    expect(failure.code).toBe("SERVER_ERROR");
    consoleError.mockRestore();
  });

  it("counts the test 'log' mode as delivered", async () => {
    mockedSend.mockResolvedValueOnce("logged");

    const result = await submitContactMessage(validInput(), { clientId: newVisitor() });

    expect(result).toEqual({ ok: true, data: { delivered: true } });
  });
});