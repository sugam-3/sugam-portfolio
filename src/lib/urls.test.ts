import { describe, expect, it } from "vitest";
import { displayUrl, safeHttpUrl } from "./urls";

describe("safeHttpUrl", () => {
  it("accepts http and https addresses", () => {
    expect(safeHttpUrl("https://example.com/page")).toBe("https://example.com/page");
    expect(safeHttpUrl("http://example.com")).toBe("http://example.com");
    expect(safeHttpUrl("HTTPS://EXAMPLE.COM")).toBe("HTTPS://EXAMPLE.COM");
  });

  it("rejects addresses that could run code or are not web links", () => {
    expect(safeHttpUrl("javascript:alert(1)")).toBeUndefined();
    expect(safeHttpUrl("data:text/html,<script>alert(1)</script>")).toBeUndefined();
    expect(safeHttpUrl("mailto:someone@example.com")).toBeUndefined();
    expect(safeHttpUrl("ftp://example.com")).toBeUndefined();
    expect(safeHttpUrl("//example.com")).toBeUndefined();
  });

  it("returns undefined for empty values", () => {
    expect(safeHttpUrl("")).toBeUndefined();
    expect(safeHttpUrl(undefined)).toBeUndefined();
    expect(safeHttpUrl(null)).toBeUndefined();
  });
});

describe("displayUrl", () => {
  it("removes the protocol and a trailing slash", () => {
    expect(displayUrl("https://github.com/name/")).toBe("github.com/name");
    expect(displayUrl("http://example.com")).toBe("example.com");
  });

  it("keeps the rest of the address unchanged", () => {
    expect(displayUrl("https://example.com/a/b?x=1")).toBe("example.com/a/b?x=1");
  });
});