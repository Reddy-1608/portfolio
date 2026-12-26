import { describe, expect, it } from "vitest";
import { cleanRef, refPageUrl } from "@/lib/track";

describe("ref tracking", () => {
  it("cleans ref values", () => {
    expect(cleanRef("Barclays")).toBe("barclays");
    expect(cleanRef("<script>")).toBe("script");
    expect(cleanRef("")).toBeNull();
    expect(cleanRef(null)).toBeNull();
    expect(cleanRef("a".repeat(100))).toHaveLength(40);
  });
  it("rewrites a page view with ?ref= to /ref/<company>, and leaves others alone", () => {
    expect(refPageUrl("https://site.dev/projects/?ref=Barclays&x=1")).toBe("https://site.dev/ref/barclays/projects/");
    expect(refPageUrl("https://site.dev/lab/")).toBe("https://site.dev/lab/");
    expect(refPageUrl("https://site.dev/?ref=%3C%3E")).toBe("https://site.dev/");
  });
});
