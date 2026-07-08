import { describe, expect, test } from "vitest";

// @ts-expect-error Local capture helper is a Node ESM script module without generated TS declarations.
import { extractLinks, normalizeUrl } from "../../local/capture-mobile-lib.mjs";

describe("capture mobile url normalization", () => {
  test("decodes HTML entities before normalizing contact query links", () => {
    const html = '<a href="/contact?service=self-itr-filing&amp;plan=ITR-1#service-lead-form">Plan</a>';

    expect([...extractLinks(html, "http://127.0.0.1:3100/services/self-itr-filing")]).toEqual([
      "http://127.0.0.1:3100/contact?service=self-itr-filing&plan=ITR-1"
    ]);
  });

  test("drops query strings for non-contact routes after normalization", () => {
    expect(normalizeUrl("/blogs?topic=us-taxation&page=2", "http://127.0.0.1:3100")).toBe("http://127.0.0.1:3100/blogs");
  });
});
