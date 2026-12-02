import type { Answer } from "@/data/answers";
import { QUOTES, type Quote } from "@/data/quotes";

/** Supporting quotes: share a theme, match the author filter, at most two per work. */
export function supportingQuotes(answer: Answer, limit = 5): Quote[] {
  const perWork = new Map<string, number>();
  const out: Quote[] = [];
  for (const q of QUOTES) {
    if (!q.themes.some((t) => answer.themes.includes(t))) continue;
    if (answer.authors && !answer.authors.includes(q.author)) continue;
    const n = perWork.get(q.work) ?? 0;
    if (n >= 2) continue;
    perWork.set(q.work, n + 1);
    out.push(q);
    if (out.length >= limit) break;
  }
  return out;
}
