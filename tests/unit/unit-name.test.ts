import { describe, expect, it } from "vitest";
import { withArticle } from "@/lib/unit-name";

describe("withArticle", () => {
  it("adds a capital The at the start of the text", () => {
    expect(withArticle("Use of English Unit, School of General Studies")).toBe(
      "The Use of English Unit, School of General Studies",
    );
  });
  it("adds a lower-case the inside a sentence", () => {
    expect(withArticle("Published by Use of English Unit, School of General Studies.")).toBe(
      "Published by the Use of English Unit, School of General Studies.",
    );
  });
  it("leaves the name alone when it already has its article", () => {
    for (const t of ["The Use of English Unit, UNN", "published by the Use of English Unit, UNN"])
      expect(withArticle(t)).toBe(t);
  });
  it("leaves other text alone", () => {
    expect(withArticle("Use of English courses reach every first-year student")).toBe(
      "Use of English courses reach every first-year student",
    );
  });
});
