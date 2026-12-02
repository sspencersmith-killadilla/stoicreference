import { ANSWERS } from "@/data/answers";
import { THEMES } from "@/data/themes";
import { PHILOSOPHERS } from "@/data/philosophers";
import { LEXICON } from "@/data/lexicon";
import { GUIDES } from "@/data/guides";
import { RECEPTION } from "@/data/reception";
import { dailyPassage, validDate } from "@/lib/daily";

export const SITE = "https://askthestoics.org";

export type CardKind = "today" | "answer" | "theme" | "philosopher" | "lexicon" | "guide" | "reception";

export type CardContent = {
  kicker: string;
  title: string;
  body: string;
  footer: string;
  /** Body is a quotation and renders in italic serif with quote marks. */
  quote?: boolean;
};

export function clip(text: string, max: number): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), max - 20)).trimEnd()}…`;
}

/** Resolves the text shown on a page's 1200×630 link preview; null for unknown pages. */
export function resolveCard(kind: string, slug: string): CardContent | null {
  switch (kind) {
    case "today": {
      if (!validDate(slug)) return null;
      const p = dailyPassage(slug);
      return {
        kicker: `The Daily Reading · ${slug}`,
        title: p.author,
        body: clip(p.text, 360),
        footer: `${p.work} · ${p.section}${p.translator ? ` · trans. ${p.translator}` : ""}`,
        quote: true,
      };
    }
    case "answer": {
      const a = ANSWERS.find((x) => x.slug === slug);
      return a
        ? { kicker: "A Stoic answer", title: a.question, body: clip(a.answer, 260), footer: "Sourced from the ancient Stoic texts" }
        : null;
    }
    case "theme": {
      const t = THEMES.find((x) => x.slug === slug);
      return t
        ? { kicker: "Theme", title: `Stoicism on ${t.title}`, body: clip(t.description, 240), footer: "Quotes & teachings from the Stoics" }
        : null;
    }
    case "philosopher": {
      const p = PHILOSOPHERS.find((x) => x.slug === slug);
      return p
        ? { kicker: `Stoic philosopher · ${p.era}`, title: p.name, body: clip(p.bio, 240), footer: "Life, works & quotations" }
        : null;
    }
    case "lexicon": {
      const c = LEXICON.find((x) => x.slug === slug);
      return c
        ? { kicker: `Stoic lexicon · ${c.original}`, title: c.title, body: clip(c.definition, 260), footer: "Definitions with primary sources" }
        : null;
    }
    case "guide": {
      const g = GUIDES.find((x) => x.slug === slug);
      return g
        ? { kicker: "Reading path", title: g.title, body: clip(g.description, 240), footer: `${g.steps.length} guided readings` }
        : null;
    }
    case "reception": {
      const r = RECEPTION.find((x) => x.slug === slug);
      return r
        ? { kicker: `Classical Reception · ${r.medium}, ${r.year}`, title: r.title, body: clip(r.summary, 260), footer: "Read against the primary Stoic texts" }
        : null;
    }
    default:
      return null;
  }
}

export const cardImageUrl = (kind: CardKind, slug: string) => `${SITE}/api/public/og/${kind}/${encodeURIComponent(slug)}`;
