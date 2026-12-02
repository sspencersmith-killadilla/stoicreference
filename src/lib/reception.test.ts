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
  it("links concept pills only to existing lexicon entries", () => {
    for (const s of RECEPTION) for (const c of s.concepts) expect(LEXICON.some((t) => t.slug === c)).toBe(true);
  });
  it("surfaces studies on referenced chapters and concepts only", () => {
    expect(receptionFor.chapter("meditations", "11").map((s) => s.slug)).toEqual(["gladiator"]);
    expect(receptionFor.chapter("meditations", "4")).toEqual([]);
    expect(receptionFor.concept("prohairesis").length).toBeGreaterThan(0);
  });
  it("copies plain text and a Markdown permalink to the paragraph", () => {
    const p = RECEPTION[0]!.parallels[0]!;
    const c = citationText(p);
    expect(c.plain).toContain("https://askthestoics.org/library/enchiridion/1#p-1");
    expect(c.markdown).toContain("[Epictetus, Enchiridion 1.1](https://askthestoics.org/library/enchiridion/1#p-1)");
  });
});
