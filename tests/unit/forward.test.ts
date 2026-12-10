import { describe, expect, it } from "vitest";
import { parseRecipients } from "@/lib/forward";

describe("parseRecipients", () => {
  it("splits on commas, semicolons, spaces and new lines, lower-cases and drops repeats", () => {
    const r = parseRecipients("A@x.org, b@y.com; c@z.ng\nB@Y.com  a@x.org");
    expect(r.valid).toEqual(["a@x.org", "b@y.com", "c@z.ng"]);
    expect(r.invalid).toEqual([]);
  });
  it("reports what is not an address", () => {
    const r = parseRecipients("ok@x.org, nobody, @x.org");
    expect(r.valid).toEqual(["ok@x.org"]);
    expect(r.invalid).toEqual(["nobody", "@x.org"]);
  });
  it("accepts an address pasted as <name@x.org>", () => {
    expect(parseRecipients("<name@x.org>").valid).toEqual(["name@x.org"]);
  });
  it("returns nothing for blank input", () => {
    expect(parseRecipients("  \n ")).toEqual({ valid: [], invalid: [] });
  });
});
