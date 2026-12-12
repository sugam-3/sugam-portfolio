import { describe, expect, it } from "vitest";
import { getClientIp } from "./client-ip";

describe("getClientIp", () => {
  it("uses the first address in X-Forwarded-For (the original client)", () => {
    const headers = new Headers({ "x-forwarded-for": "203.0.113.7, 10.0.0.1, 10.0.0.2" });
    expect(getClientIp(headers)).toBe("203.0.113.7");
  });

  it("trims spaces around the address", () => {
    const headers = new Headers({ "x-forwarded-for": "   203.0.113.7  " });
    expect(getClientIp(headers)).toBe("203.0.113.7");
  });

  it("falls back to X-Real-IP", () => {
    const headers = new Headers({ "x-real-ip": "198.51.100.4" });
    expect(getClientIp(headers)).toBe("198.51.100.4");
  });

  it("returns 'unknown' when there is no address information", () => {
    expect(getClientIp(new Headers())).toBe("unknown");
  });
});