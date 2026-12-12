import { describe, expect, it } from "vitest";
import { splitParagraphs } from "./text";

describe("splitParagraphs", () => {
  it("splits text at blank lines", () => {
    expect(splitParagraphs("One\n\nTwo")).toEqual(["One", "Two"]);
  });

  it("handles Windows line endings", () => {
    expect(splitParagraphs("One\r\n\r\nTwo")).toEqual(["One", "Two"]);
  });

  it("trims each paragraph and tolerates spaces on the blank line", () => {
    expect(splitParagraphs("  One  \n \n  Two  ")).toEqual(["One", "Two"]);
  });

  it("keeps a single line break inside a paragraph", () => {
    expect(splitParagraphs("One\nstill one")).toEqual(["One\nstill one"]);
  });

  it("returns an empty list for empty or blank text", () => {
    expect(splitParagraphs("")).toEqual([]);
    expect(splitParagraphs("\n\n\n")).toEqual([]);
  });
});