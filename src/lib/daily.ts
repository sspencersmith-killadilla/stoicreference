import { DAILY_PASSAGES } from "@/data/daily-passages";
export const utcDate = (date = new Date()): string => date.toISOString().slice(0, 10);
export function validDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T12:00:00Z`);
  return Number.isFinite(date.getTime()) && utcDate(date) === value;
}
export function dailyPassage(date: string) {
  const parsed = new Date(`${date}T12:00:00Z`);
  const day = Math.floor((parsed.getTime() - Date.UTC(parsed.getUTCFullYear(), 0, 1)) / 86400000);
  // A leap year's final day shares the final passage; all other dates have a stable calendar slot.
  const passage = DAILY_PASSAGES[Math.min(day, 364)];
  if (!passage) throw new Error("Daily passage unavailable");
  return passage;
}
export function dailyPrompt(work: string): string {
  if (work === "meditations")
    return "Where can you meet today’s circumstances with greater justice, patience, or clarity? Choose one concrete action.";
  if (work === "enchiridion")
    return "What judgment is yours to examine today? Separate the event from the meaning you have given it.";
  return "What would it mean to put this counsel into practice before the day is over? Name one small change you can make.";
}
export function shiftDate(date: string, days: number): string {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return utcDate(d);
}
export function xmlEscape(s: string): string {
  return s.replace(
    /[<>&"']/g,
    (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[c] ?? c,
  );
}
export function dailyRss(date: string): string {
  const items = Array.from({ length: 14 }, (_, i) => {
    const day = shiftDate(date, -i);
    const p = dailyPassage(day);
    const url = `https://askthestoics.org/today?date=${day}`;
    return `<item><title>${xmlEscape(`${day} · ${p.author}`)}</title><link>${xmlEscape(url)}</link><guid isPermaLink="true">${xmlEscape(url)}</guid><pubDate>${new Date(`${day}T00:00:00Z`).toUTCString()}</pubDate><description>${xmlEscape(`${p.text}\n\n${p.author}, ${p.work}, ${p.section}. Trans. ${p.translator}.\n\nReflection: ${dailyPrompt(p.sourceWork)}`)}</description></item>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>The Stoic Reference · Daily Passage</title><link>https://askthestoics.org/today</link><description>A sourced Stoic passage and an original reflection prompt each day.</description><language>en</language>${items.join("")}</channel></rss>`;
}
