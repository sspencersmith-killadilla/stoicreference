import { LEXICON } from "@/data/lexicon";

export type GreekAnnotation = {
  slug: string;
  english: string;
  greek: string;
  transliteration: string;
  definition: string;
  aliases: string[];
  sources: { work: string; chapter: string; label: string }[];
  lexicon: boolean;
};

function concept(slug: string, greek: string, transliteration: string, aliases: string[]): GreekAnnotation {
  const entry = LEXICON.find((term) => term.slug === slug);
  if (!entry) throw new Error(`Missing Greek concept: ${slug}`);
  return { slug, english: entry.title, greek, transliteration, definition: entry.definition, aliases, sources: entry.sources, lexicon: true };
}

// These are conceptual reading aids, not a word-aligned reconstruction of the Greek.
// Restrict English matches to chapters already cited for the concept in the lexicon.
export const GREEK_ANNOTATIONS: GreekAnnotation[] = [
  concept("virtue", "ἀρετή", "aretē", ["virtue"]),
  concept("wisdom", "φρόνησις", "phronēsis", ["wisdom"]),
  concept("justice", "δικαιοσύνη", "dikaiosynē", ["justice"]),
  concept("courage", "ἀνδρεία", "andreia", ["courage"]),
  concept("temperance", "σωφροσύνη", "sōphrosynē", ["temperance"]),
  concept("prohairesis", "προαίρεσις", "prohairesis", ["moral purpose", "moral choice", "faculty of choice", "will"]),
  concept("control", "ἐφ’ ἡμῖν", "eph’ hēmin", ["in our power", "depends on us", "depend on us"]),
  concept("impressions", "φαντασία", "phantasia", ["appearances", "impressions", "appearance", "impression"]),
  concept("assent", "συγκατάθεσις", "synkatathesis", ["assent"]),
  concept("indifferents", "ἀδιάφορα", "adiaphora", ["indifferents", "indifferent things"]),
  concept("preferred-indifferents", "προηγμένα", "proēgmena", ["preferred indifferents"]),
  concept("appropriate-action", "καθῆκον", "kathēkon", ["duties", "duty", "appropriate action"]),
  concept("oikeiosis", "οἰκείωσις", "oikeiōsis", ["self-preservation", "self preservation", "appropriation"]),
  concept("sympatheia", "συμπάθεια", "sympatheia", ["mutual relation", "interconnectedness"]),
  concept("fate", "εἱμαρμένη", "heimarmenē", ["fate"]),
  concept("passions", "πάθος", "pathos", ["passions"]),
  concept("askesis", "ἄσκησις", "askēsis", ["training", "exercise"]),
  {
    slug: "hegemonikon", english: "Ruling faculty", greek: "ἡγεμονικόν", transliteration: "hēgemonikon",
    definition: "The governing center of the mind in Stoic psychology, responsible for impressions, judgment, and impulse. Marcus often calls it the ruling part or ruling principle.",
    aliases: ["ruling part", "ruling principle", "ruling faculty"],
    sources: [{ work: "meditations", chapter: "2", label: "Marcus Aurelius, Meditations 2.2" }, { work: "meditations", chapter: "3", label: "Marcus Aurelius, Meditations 3.9" }],
    lexicon: false,
  },
];

export const MAX_CHAPTER_ANNOTATIONS = 5;
export type AnnotatedPart = { text: string; term?: GreekAnnotation };

export function annotateChapter(paragraphs: string[], work: string, chapter: string): AnnotatedPart[][] {
  const eligible = GREEK_ANNOTATIONS.filter((term) => term.sources.some((s) => s.work === work && s.chapter === chapter));
  const aliases = new Map(eligible.flatMap((term) => term.aliases.map((alias) => [alias.toLowerCase(), term] as const)));
  const patterns = [...aliases.keys()].sort((a, b) => b.length - a.length).map((alias) => alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!patterns.length) return paragraphs.map((text) => [{ text }]);
  const pattern = new RegExp(`(?<![\\p{L}\\p{N}_])(?:${patterns.join("|")})(?![\\p{L}\\p{N}_])`, "giu");
  const used = new Set<string>();
  return paragraphs.map((text) => {
    const parts: AnnotatedPart[] = [];
    let cursor = 0;
    for (const match of text.matchAll(pattern)) {
      const word = match[0];
      const term = aliases.get(word.toLowerCase());
      if (!term || used.has(term.slug) || used.size >= MAX_CHAPTER_ANNOTATIONS) continue;
      if (match.index > cursor) parts.push({ text: text.slice(cursor, match.index) });
      parts.push({ text: word, term });
      used.add(term.slug);
      cursor = match.index + word.length;
    }
    if (cursor < text.length || !parts.length) parts.push({ text: text.slice(cursor) });
    return parts;
  });
}