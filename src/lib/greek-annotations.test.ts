import { describe, expect, it } from "vitest";
import { annotateChapter, GREEK_ANNOTATIONS } from "./greek-annotations";
import { LIBRARY } from "@/data/library-catalog";
import { loadWork } from "./library";

describe("unobtrusive bilingual reading annotations", () => {
  it("preserves every character of the edition text", async () => {
    for (const entry of LIBRARY) {
      const work = await loadWork(entry.slug);
      expect(work).toBeDefined();
      for (const chapter of work?.chapters ?? []) {
        const parts = annotateChapter(chapter.paragraphs, entry.slug, chapter.id);
        expect(parts.map((p) => p.map((part) => part.text).join(""))).toEqual(chapter.paragraphs);
      }
    }
  });
  it("marks each concept only once across a chapter", () => {
    const parts = annotateChapter(["The ruling part guides us.", "The ruling principle and ruling part."], "meditations", "2");
    expect(parts.flat().filter((part) => part.term).map((part) => part.text)).toEqual(["ruling part"]);
  });
  it("limits annotations to five concepts even when more eligible terms occur", () => {
    const terms = GREEK_ANNOTATIONS.slice(0, 6).map((term) => ({ term, original: term.sources }));
    try {
      for (const { term } of terms) term.sources = [{ work: "test", chapter: "1", label: "Test" }];
      const parts = annotateChapter(["virtue wisdom justice courage temperance moral choice"], "test", "1");
      expect(parts.flat().filter((part) => part.term)).toHaveLength(5);
    } finally {
      for (const { term, original } of terms) term.sources = original;
    }
  });
  it("does not match partial words or annotate uncited chapters", () => {
    expect(annotateChapter(["virtueless unwilling"], "discourses", "1-1").flat().some((part) => part.term)).toBe(false);
    expect(annotateChapter(["virtue ruling part"], "meditations", "1").flat().some((part) => part.term)).toBe(false);
  });
  it("connects all annotations to available source chapters", () => {
    for (const term of GREEK_ANNOTATIONS) {
      expect(term.greek).toMatch(/[\u0370-\u03ff\u1f00-\u1fff]/);
      for (const source of term.sources) {
        expect(LIBRARY.find((work) => work.slug === source.work)?.chapters.some((chapter) => chapter.id === source.chapter)).toBe(true);
      }
    }
  });
  it("includes the central Greek lemmas with bilingual meanings", () => {
    expect(GREEK_ANNOTATIONS.find((term) => term.slug === "prohairesis")?.greek).toBe("προαίρεσις");
    expect(GREEK_ANNOTATIONS.find((term) => term.slug === "oikeiosis")?.greek).toBe("οἰκείωσις");
    expect(GREEK_ANNOTATIONS.find((term) => term.slug === "hegemonikon")?.english).toBe("Ruling faculty");
    expect(GREEK_ANNOTATIONS.find((term) => term.slug === "impressions")?.greek).toBe("φαντασία");
  });
});