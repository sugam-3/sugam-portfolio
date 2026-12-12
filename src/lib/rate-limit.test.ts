import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { checkRateLimit } from "./rate-limit";

// The limiter remembers counts for the whole test run, so every test uses
// its own key and tests cannot affect each other.
let counter = 0;
function uniqueKey(): string {
  counter += 1;
  return `test-key-${counter}`;
}

describe("checkRateLimit", () => {
  beforeEach(() => {
    // Fake clock: we control time instead of really waiting.
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-01T00:00:00Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("allows requests up to the limit and reports what remains", () => {
    const key = uniqueKey();

    expect(checkRateLimit(key, 3, 60_000)).toEqual({
      allowed: true,
      remaining: 2,
      retryAfterSeconds: 0,
    });
    expect(checkRateLimit(key, 3, 60_000).remaining).toBe(1);
    expect(checkRateLimit(key, 3, 60_000).remaining).toBe(0);
  });

  it("blocks the request after the limit and says how long to wait", () => {
    const key = uniqueKey();
    checkRateLimit(key, 2, 60_000);
    checkRateLimit(key, 2, 60_000);

    vi.advanceTimersByTime(10_000); // 10 seconds pass

    expect(checkRateLimit(key, 2, 60_000)).toEqual({
      allowed: false,
      remaining: 0,
      retryAfterSeconds: 50,
    });
  });

  it("keeps separate counters for separate keys", () => {
    const first = uniqueKey();
    const second = uniqueKey();

    checkRateLimit(first, 1, 60_000);

    expect(checkRateLimit(first, 1, 60_000).allowed).toBe(false);
    expect(checkRateLimit(second, 1, 60_000).allowed).toBe(true);
  });

  it("starts a fresh window after the old one has ended", () => {
    const key = uniqueKey();
    checkRateLimit(key, 1, 60_000);
    expect(checkRateLimit(key, 1, 60_000).allowed).toBe(false);

    vi.advanceTimersByTime(60_001);

    expect(checkRateLimit(key, 1, 60_000)).toEqual({
      allowed: true,
      remaining: 0,
      retryAfterSeconds: 0,
    });
  });
});