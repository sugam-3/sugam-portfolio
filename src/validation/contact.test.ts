import { describe, expect, it } from "vitest";
import { z } from "zod";
import { contactMessageSchema } from "./contact";

const valid = {
  name: "Test Person",
  email: "person@example.com",
  subject: "A test subject",
  message: "This is a message that is long enough.",
};

// Parses input that must be accepted, and returns the cleaned data.
function parseOk(input: unknown) {
  const result = contactMessageSchema.safeParse(input);
  if (!result.success) {
    throw new Error(`Expected valid input: ${JSON.stringify(result.error.issues)}`);
  }
  return result.data;
}

// Parses input that must be rejected, and returns the errors per field.
function fieldErrorsOf(input: unknown) {
  const result = contactMessageSchema.safeParse(input);
  if (result.success) {
    throw new Error("Expected the input to be rejected");
  }
  return z.flattenError(result.error).fieldErrors;
}

describe("contactMessageSchema: accepted input", () => {
  it("accepts a normal message and defaults the honeypot to empty", () => {
    const data = parseOk(valid);
    expect(data.name).toBe("Test Person");
    expect(data.hpField).toBe("");
  });

  it("trims and lowercases the email address", () => {
    expect(parseOk({ ...valid, email: "  Person@Example.COM " }).email).toBe(
      "person@example.com",
    );
  });

  it("accepts messages at the exact length limits", () => {
    expect(() => parseOk({ ...valid, message: "a".repeat(10) })).not.toThrow();
    expect(() => parseOk({ ...valid, message: "a".repeat(5000) })).not.toThrow();
  });
});

describe("contactMessageSchema: cleaning", () => {
  it("collapses line breaks in name and subject into spaces (blocks header injection)", () => {
    const data = parseOk({
      ...valid,
      name: "Test\r\nPerson",
      subject: "Hello\nBcc: evil@example.com",
    });

    expect(data.name).toBe("Test Person");
    expect(data.subject).toBe("Hello Bcc: evil@example.com");
    expect(data.subject).not.toMatch(/[\r\n]/);
  });

  it("keeps line breaks inside the message", () => {
    const data = parseOk({ ...valid, message: "First paragraph.\n\nSecond paragraph." });
    expect(data.message).toBe("First paragraph.\n\nSecond paragraph.");
  });

  it("removes invisible control characters", () => {
    const data = parseOk({
      ...valid,
      name: "Te\u0000st Person",
      message: "A message with a bell\u0007 character inside.",
    });

    expect(data.name).toBe("Test Person");
    expect(data.message).toBe("A message with a bell character inside.");
  });
});

describe("contactMessageSchema: rejected input", () => {
  it("rejects a name that is too short or too long", () => {
    expect(fieldErrorsOf({ ...valid, name: "A" }).name).toBeDefined();
    expect(fieldErrorsOf({ ...valid, name: "a".repeat(101) }).name).toBeDefined();
  });

  it("rejects invalid email addresses", () => {
    expect(fieldErrorsOf({ ...valid, email: "not-an-email" }).email).toBeDefined();
    expect(fieldErrorsOf({ ...valid, email: "person@" }).email).toBeDefined();
  });

  it("rejects a subject that is too short", () => {
    expect(fieldErrorsOf({ ...valid, subject: "Hi" }).subject).toBeDefined();
  });

  it("rejects a message that is too short or too long", () => {
    expect(fieldErrorsOf({ ...valid, message: "a".repeat(9) }).message).toBeDefined();
    expect(fieldErrorsOf({ ...valid, message: "a".repeat(5001) }).message).toBeDefined();
  });

  it("reports every missing field", () => {
    const errors = fieldErrorsOf({});
    expect(errors.name).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.subject).toBeDefined();
    expect(errors.message).toBeDefined();
  });

  it("rejects values that are not text", () => {
    expect(fieldErrorsOf({ ...valid, name: 42 }).name).toBeDefined();
  });
});