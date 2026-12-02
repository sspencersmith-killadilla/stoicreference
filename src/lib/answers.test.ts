import { describe, expect, it } from "vitest";
import { ANSWERS } from "@/data/answers";
import { LEXICON } from "@/data/lexicon";
import { getTheme } from "@/data/themes";
import { supportingQuotes } from "./answers";

describe("question answers", () => {
  it("have unique slugs and only link to existing concepts and themes", () => {
    expect(new Set(ANSWERS.map((a) => a.slug)).size).toBe(ANSWERS.length);
    for (const a of ANSWERS) {
      for (const c of a.concepts) expect(LEXICON.some((t) => t.slug === c), `${a.slug}:${c}`).toBe(true);
      for (const t of a.themes) expect(getTheme(t), `${a.slug}:${t}`).toBeDefined();
    }
  });
  it("each answer is backed by at least two cited quotes, no more than two per work", () => {
    for (const a of ANSWERS) {
      const qs = supportingQuotes(a);
      expect(qs.length, a.slug).toBeGreaterThanOrEqual(2);
      for (const q of qs) if (a.authors) expect(a.authors).toContain(q.author);
      const counts = new Map<string, number>();
      for (const q of qs) counts.set(q.work, (counts.get(q.work) ?? 0) + 1);
      expect(Math.max(...counts.values())).toBeLessThanOrEqual(2);
    }
  });
});
