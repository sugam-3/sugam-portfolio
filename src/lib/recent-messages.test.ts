import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  createFingerprint,
  rememberMessage,
  wasRecentlySeen,
} from "./recent-messages";

describe("createFingerprint", () => {
  it("gives the same code for the same parts", () => {
    expect(createFingerprint(["a@example.com", "Hello", "Message"])).toBe(
      createFingerprint(["a@example.com", "Hello", "Message"]),
    );
  });

  it("gives different codes for different parts", () => {
    expect(createFingerprint(["a@example.com", "Hello"])).not.toBe(
      createFingerprint(["b@example.com", "Hello"]),
    );
  });

  it("does not confuse different splits of the same letters", () => {
    expect(createFingerprint(["ab", "c"])).not.toBe(createFingerprint(["a", "bc"]));
  });

  it("does not contain the original text", () => {
    const fingerprint = createFingerprint(["a very private message"]);

    expect(fingerprint).toHaveLength(64);
    expect(fingerprint).not.toContain("private");
  });
});

describe("remembering messages", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-01T00:00:00Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("does not know a message it has never seen", () => {
    expect(wasRecentlySeen(createFingerprint(["never", "seen"]))).toBe(false);
  });

  it("remembers a message until its time window ends", () => {
    const fingerprint = createFingerprint(["remembered", "message"]);
    rememberMessage(fingerprint, 60_000);

    expect(wasRecentlySeen(fingerprint)).toBe(true);

    vi.advanceTimersByTime(59_000);
    expect(wasRecentlySeen(fingerprint)).toBe(true);

    vi.advanceTimersByTime(2_000);
    expect(wasRecentlySeen(fingerprint)).toBe(false);
  });

  it("tracks different messages separately", () => {
    const first = createFingerprint(["first"]);
    const second = createFingerprint(["second"]);
    rememberMessage(first, 60_000);

    expect(wasRecentlySeen(first)).toBe(true);
    expect(wasRecentlySeen(second)).toBe(false);
  });
});