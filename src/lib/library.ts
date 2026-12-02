import { LIBRARY } from "@/data/library-catalog";
import type { Quote } from "@/data/quotes";
export type Chapter = { id: string; title: string; paragraphs: string[] };
export type LibraryWork = {
  slug: string;
  title: string;
  author: string;
  translator: string;
  source: string;
  description: string;
  chapters: Chapter[];
};
const editions = import.meta.glob<LibraryWork>("../data/library/*.json", { import: "default" });
export async function loadWork(slug: string): Promise<LibraryWork | undefined> {
  const load = editions[`../data/library/${slug}.json`];
  return load ? load() : undefined;
}
export function citedContext(
  quote: Quote,
): { work: string; chapter: string; paragraph?: number } | undefined {
  if (quote.source) {
    const { work, chapter } = quote.source;
    if (LIBRARY.find((w) => w.slug === work)?.chapters.some((c) => c.id === chapter)) {
      return { work, chapter };
    }
  }
  const names: Record<string, string> = {
    Meditations: "meditations",
    Discourses: "discourses",
    Enchiridion: "enchiridion",
    "Letters to Lucilius": "letters",
    "Moral Letters to Lucilius": "letters",
    "On the Shortness of Life": "on-the-shortness-of-life",
    "On Anger": "on-anger",
    "On Tranquillity of Mind": "on-peace-of-mind",
    "On Tranquility of Mind": "on-peace-of-mind",
    "On Providence": "on-providence",
    "On the Happy Life": "on-a-happy-life",
    "On Leisure": "on-leisure",
    "On Benefits": "on-benefits",
    "On Clemency": "on-clemency",
    "Consolation to Marcia": "to-marcia-on-consolation",
    "Consolation to Helvia": "to-helvia-on-consolation",
    "Consolation to Polybius": "to-polybius-on-consolation",
    "On the Firmness of the Wise Man": "on-the-firmness-of-the-wise-person",
  };
  const work = names[quote.work];
  if (!work) return;
  const nums = quote.section.match(/\d+/g) ?? [];
  const first = nums[0];
  if (!first) return;
  const chapter =
    work === "discourses" || ["on-anger", "on-benefits", "on-clemency"].includes(work)
      ? nums.slice(0, 2).join("-")
      : work === "enchiridion" && Number(first) > 50
        ? String(Number(first) - 1)
        : first;
  if (!LIBRARY.find((w) => w.slug === work)?.chapters.some((c) => c.id === chapter)) return;
  // Reading paragraphs are not guaranteed to match ancient section divisions.
  return { work, chapter };
}
