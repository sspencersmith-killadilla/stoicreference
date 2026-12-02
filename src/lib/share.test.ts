import { describe, expect, it } from "vitest";
import { fitForPost, shareLink } from "./share-links";
import { resolveCard } from "./share-cards";

describe("share links", () => {
  it("puts the page link inside the text for Threads, Bluesky and WhatsApp", () => {
    for (const c of ["threads", "bluesky", "whatsapp"] as const) {
      expect(decodeURIComponent(shareLink(c, "Hi", "https://askthestoics.org/q/1"))).toContain("Hi\n\nhttps://askthestoics.org/q/1");
    }
  });
  it("keeps posts within the Bluesky 300-character limit including the link", () => {
    const url = "https://askthestoics.org/answers/x";
    const out = fitForPost("a".repeat(500), url);
    expect(out.length + url.length + 2).toBeLessThanOrEqual(300);
  });
});

describe("link preview cards", () => {
  it("resolves known pages and rejects unknown ones", () => {
    expect(resolveCard("answer", "what-is-the-dichotomy-of-control")?.title).toMatch(/dichotomy/i);
    expect(resolveCard("today", "2026-01-01")?.quote).toBe(true);
    expect(resolveCard("today", "not-a-date")).toBeNull();
    expect(resolveCard("theme", "nope")).toBeNull();
    expect(resolveCard("bogus", "x")).toBeNull();
  });
});
