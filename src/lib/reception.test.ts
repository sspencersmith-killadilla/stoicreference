import { describe, expect, it } from "vitest";
import { RECEPTION, citationText, receptionFor } from "@/data/reception";
import { LEXICON } from "@/data/lexicon";
import { loadWork } from "./library";

describe("classical reception", () => {
  it("quotes every parallel verbatim from the cited library paragraph", async () => {
    for (const s of RECEPTION)
      for (const p of s.parallels) {
        const work = await loadWork(p.work);
        const para = work?.chapters.find((c) => c.id === p.chapter)?.paragraphs[p.paragraph - 1];
        expect(para, `${s.slug} ${p.citation}`).toContain(p.text);
      }
  });
  it("classifies Gladiator as thematic, not an explicitly cited Stoic work", () => {
    const study = RECEPTION.find((s) => s.slug === "gladiator");
    expect(study?.type).toBe("Thematic Parallel");
    expect(study?.categories).toEqual(["film"]);
  });
  it("anchors the fettered-leg passage in Discourses 1.1 rather than the handbook", async () => {
    const study = RECEPTION.find((s) => s.slug === "a-man-in-full");
    const passage = study?.parallels.find((p) => p.text.startsWith("You may fetter my leg"));
    if (!passage) throw new Error("Missing fettered-leg parallel");
    expect(passage?.work).toBe("discourses");
    expect(passage?.chapter).toBe("1-1");
    expect(passage?.paragraph).toBe(6);
    const work = await loadWork("discourses");
    expect(work?.chapters.find((c) => c.id === "1-1")?.paragraphs[5]).toContain(passage?.text);
  });
  it("uses George Long’s 1877 edition for Stockdale’s handbook parallels", async () => {
    const study = RECEPTION.find((s) => s.slug === "james-stockdale");
    expect(study?.parallels.map((p) => p.chapter)).toEqual(["9", "5", "8"]);
    for (const p of study?.parallels ?? []) {
      expect(p.work).toBe("enchiridion");
      const work = await loadWork(p.work);
      expect(work?.translator).toBe("George Long (1877)");
    }
  });
  it("types The Remains of the Day as a critical contrast and the others as thematic parallels", () => {
    const type = (slug: string) => RECEPTION.find((s) => s.slug === slug)?.type;
    expect(type("the-remains-of-the-day")).toBe("Critical Contrast");
    for (const slug of ["the-martian", "the-shawshank-redemption", "star-trek-the-next-generation"])
      expect(type(slug)).toBe("Thematic Parallel");
  });
  it("keeps every study’s categories within the filter set and every slug unique", () => {
    const valid = ["explicit", "historical", "film", "literature"];
    for (const s of RECEPTION) for (const c of s.categories) expect(valid).toContain(c);
    expect(new Set(RECEPTION.map((s) => s.slug)).size).toBe(RECEPTION.length);
  });
  it("links concept pills only to existing lexicon entries", () => {
    for (const s of RECEPTION) for (const c of s.concepts) expect(LEXICON.some((t) => t.slug === c)).toBe(true);
  });
  it("surfaces studies on referenced chapters and concepts only", () => {
    expect(receptionFor.chapter("meditations", "11").map((s) => s.slug)).toEqual(["gladiator"]);
    expect(receptionFor.chapter("meditations", "4").map((s) => s.slug)).toEqual(["the-shawshank-redemption"]);
    expect(receptionFor.chapter("meditations", "7")).toEqual([]);
    expect(receptionFor.concept("prohairesis").length).toBeGreaterThan(0);
  });
  it("copies plain text and a Markdown permalink to the paragraph", () => {
    const p = RECEPTION[0]?.parallels[0];
    if (!p) throw new Error("Missing opening reception parallel");
    const c = citationText(p);
    expect(c.plain).toContain("https://askthestoics.org/library/enchiridion/1#p-1");
    expect(c.markdown).toContain("[Epictetus, Enchiridion 1 (opening paragraph)](https://askthestoics.org/library/enchiridion/1#p-1)");
    expect(c.plain).toContain("Translation: George Long (1877)");
  });
});
