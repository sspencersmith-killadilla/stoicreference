import { describe, expect, it } from "vitest";
import { dailyPassage, dailyRss, shiftDate, validDate, xmlEscape } from "./daily";
import { DAILY_PASSAGES } from "@/data/daily-passages";
import { LIBRARY } from "@/data/library-catalog";
import { LEXICON } from "@/data/lexicon";
import { GUIDES } from "@/data/guides";
import { EXERCISES } from "@/data/practice";
import { parseNotebook, emptyNotebook, toggleSaved } from "./notebook";
import { citedContext, loadWork } from "./library";
import type { Quote } from "@/data/quotes";

describe("daily habit", () => {
  it("provides 365 distinct, sourced calendar passages", () => {
    expect(DAILY_PASSAGES).toHaveLength(365);
    expect(new Set(DAILY_PASSAGES.map((p) => p.id)).size).toBe(365);
    for (const p of DAILY_PASSAGES)
      expect(
        LIBRARY.find((w) => w.slug === p.sourceWork)?.chapters.some((c) => c.id === p.chapter),
      ).toBe(true);
  });
  it("returns the same passage for the same UTC calendar date", () => {
    expect(dailyPassage("2026-01-01").id).toBe(DAILY_PASSAGES[0]?.id);
    expect(dailyPassage("2027-01-01").id).toBe(dailyPassage("2026-01-01").id);
  });
  it("handles leap-day and final-day slots without missing passages", () => {
    expect(dailyPassage("2028-02-29").id).toBe(DAILY_PASSAGES[59]?.id);
    expect(dailyPassage("2028-12-31").id).toBe(DAILY_PASSAGES[364]?.id);
  });
  it("rejects invalid dates rather than silently rolling them forward", () => {
    expect(validDate("2026-02-29")).toBe(false);
    expect(validDate("2028-02-29")).toBe(true);
    expect(validDate("2026-13-01")).toBe(false);
    expect(shiftDate("2026-01-01", -1)).toBe("2025-12-31");
  });
  it("RSS uses the same dated passage as the daily reader", () => {
    const rss = dailyRss("2026-11-30");
    expect(rss.match(/<item>/g)).toHaveLength(14);
    expect(rss).toContain("https://askthestoics.org/today?date=2026-11-30");
    expect(rss).toContain(xmlEscape(dailyPassage("2026-11-30").text));
  });
});

describe("reading and practice scope", () => {
  it("contains the full 14-day primer", () => {
    expect(GUIDES.find((g) => g.slug === "beginner")?.steps).toHaveLength(14);
  });
  it("includes the five requested exercise types", () => {
    expect(EXERCISES.map((e) => e.slug)).toEqual([
      "morning",
      "evening",
      "control",
      "premeditation",
      "view-from-above",
    ]);
  });
  it("links every glossary, reading, and exercise assignment to an existing chapter", () => {
    const refs = [
      ...LEXICON.flatMap((t) => t.sources),
      ...GUIDES.flatMap((g) => g.steps),
      ...EXERCISES.map((e) => e.source),
    ];
    for (const s of refs)
      expect(
        LIBRARY.find((w) => w.slug === s.work)?.chapters.some((c) => c.id === s.chapter),
        `${s.work}/${s.chapter}`,
      ).toBe(true);
  });
  it("loads all 22 works with 869 nonempty, uniquely numbered chapters", async () => {
    expect(LIBRARY).toHaveLength(22);
    expect(LIBRARY.reduce((sum, w) => sum + w.chapters.length, 0)).toBe(869);
    for (const catalog of LIBRARY) {
      const work = await loadWork(catalog.slug);
      expect(work?.chapters).toHaveLength(catalog.chapters.length);
      expect(new Set(work?.chapters.map((c) => c.id)).size).toBe(catalog.chapters.length);
      for (const c of work?.chapters ?? [])
        expect(c.paragraphs.every((p) => p.trim().length > 0)).toBe(true);
    }
    expect(await loadWork("not-a-work")).toBeUndefined();
  });
  it("links cited chapters without falsely identifying reading paragraphs as ancient sections", () => {
    const quote: Quote = {
      id: "sample",
      text: "Sample",
      author: "Marcus Aurelius",
      work: "Meditations",
      section: "4.3",
      themes: [],
    };
    expect(citedContext(quote)).toEqual({ work: "meditations", chapter: "4" });
    expect(citedContext({ ...quote, work: "Unknown" })).toBeUndefined();
  });
});

describe("private notebook data", () => {
  it("adds and removes bookmarks without duplication", () => {
    expect(toggleSaved([], "ma-2-1")).toEqual(["ma-2-1"]);
    expect(toggleSaved(["ma-2-1"], "ma-2-1")).toEqual([]);
  });
  it("preserves personal notes, saved passages, drafts, and progress on export/import", () => {
    const data = {
      ...emptyNotebook(),
      saved: ["ma-2-1"],
      notes: [
        { id: "one", title: "Evening", body: "A private reflection", date: "2026-11-30T00:00:00Z" },
      ],
      completed: ["beginner:0"],
      drafts: { "morning:2026-11-30": { intention: "Listen carefully" } },
      reader: { meditations: "2" },
    };
    expect(parseNotebook(JSON.parse(JSON.stringify(data)))).toEqual(data);
  });
  it("discards malformed imported entries without losing valid data", () => {
    expect(
      parseNotebook({
        saved: ["ma-2-1", 8],
        notes: [{ id: "bad", body: 7 }],
        completed: [null, "beginner:0"],
        drafts: { bad: null },
      }),
    ).toEqual({ ...emptyNotebook(), saved: ["ma-2-1"], completed: ["beginner:0"] });
  });
});

describe("themes", () => {
  it("has 28 themes, each backed by at least 20 passages", async () => {
    const { THEMES, quotesForTheme } = await import("@/data/themes");
    expect(THEMES).toHaveLength(28);
    for (const t of THEMES) expect(quotesForTheme(t).length).toBeGreaterThanOrEqual(20);
  });
  it("links library-drawn passages to their exact chapter", async () => {
    const { QUOTES } = await import("@/data/quotes");
    const sourced = QUOTES.filter((q) => q.source);
    expect(sourced.length).toBeGreaterThan(0);
    for (const q of sourced) expect(citedContext(q)).toEqual(q.source);
  });
});
