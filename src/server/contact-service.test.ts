import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";
import { prisma } from "@/lib/db";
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

// Every row these tests create uses this email domain, so cleanup can
// delete exactly those rows and nothing else.
const testDomain = "@contact-test.example";

// The rate limiter counts per visitor, so each test is a new visitor.
let visitorCounter = 0;
function newVisitor(): string {
  visitorCounter += 1;
  return `visitor-${Date.now()}-${visitorCounter}`;
}

function validInput(overrides: Record<string, unknown> = {}) {
  return {
    name: "Test Person",
    email: `person${testDomain}`,
    subject: "A test subject",
    message: "This is a test message that is long enough.",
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

async function storedMessages() {
  return prisma.contactMessage.findMany({
    where: { email: { endsWith: testDomain } },
  });
}

async function cleanUp() {
  await prisma.contactMessage.deleteMany({
    where: { email: { endsWith: testDomain } },
  });
}

beforeEach(async () => {
  vi.clearAllMocks();
  mockedSend.mockResolvedValue("sent");
  await cleanUp();
});

afterAll(async () => {
  await cleanUp();
  await prisma.$disconnect();
});

describe("submitContactMessage", () => {
  it("stores a valid message and sends the notification", async () => {
    const result = await submitContactMessage(validInput(), { clientId: newVisitor() });

    expect(result).toEqual({ ok: true, data: { stored: true } });

    const rows = await storedMessages();
    expect(rows).toHaveLength(1);
    expect(rows[0].status).toBe("NEW");

    expect(mockedSend).toHaveBeenCalledTimes(1);
    expect(mockedSend).toHaveBeenCalledWith({
      name: "Test Person",
      email: `person${testDomain}`,
      subject: "A test subject",
      message: "This is a test message that is long enough.",
    });
  });

  it("cleans the input before storing it", async () => {
    await submitContactMessage(
      validInput({
        email: `  PERSON${testDomain.toUpperCase()}  `,
        subject: "Hello\nthere   world",
      }),
      { clientId: newVisitor() },
    );

    const rows = await storedMessages();
    expect(rows).toHaveLength(1);
    expect(rows[0].email).toBe(`person${testDomain}`);
    expect(rows[0].subject).toBe("Hello there world");
  });

  it("does not store the same message twice within ten minutes", async () => {
    const first = await submitContactMessage(validInput(), { clientId: newVisitor() });
    const second = await submitContactMessage(validInput(), { clientId: newVisitor() });

    expect(first).toEqual({ ok: true, data: { stored: true } });
    expect(second).toEqual({ ok: true, data: { stored: false } });
    expect(await storedMessages()).toHaveLength(1);
    expect(mockedSend).toHaveBeenCalledTimes(1);
  });

  it("silently ignores a submission with the honeypot field filled in", async () => {
    const result = await submitContactMessage(
      validInput({ hpField: "http://spam.example" }),
      { clientId: newVisitor() },
    );

    expect(result).toEqual({ ok: true, data: { stored: false } });
    expect(await storedMessages()).toHaveLength(0);
    expect(mockedSend).not.toHaveBeenCalled();
  });

  it("rejects invalid input with a field-by-field explanation and stores nothing", async () => {
    const failure = expectFailure(
      await submitContactMessage(validInput({ email: "not-an-email" }), {
        clientId: newVisitor(),
      }),
    );

    expect(failure.code).toBe("VALIDATION");
    expect(failure.fieldErrors?.email).toBeDefined();
    expect(await storedMessages()).toHaveLength(0);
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
    expect(await storedMessages()).toHaveLength(0);
  });

  it("still succeeds when the notification email fails (the message is already saved)", async () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => undefined);
    mockedSend.mockRejectedValueOnce(new Error("SMTP server is down"));

    const result = await submitContactMessage(validInput(), { clientId: newVisitor() });

    expect(result).toEqual({ ok: true, data: { stored: true } });
    expect(await storedMessages()).toHaveLength(1);
    expect(consoleError).toHaveBeenCalled();

    consoleError.mockRestore();
  });
});