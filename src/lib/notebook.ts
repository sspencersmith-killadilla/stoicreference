import { useEffect, useState } from "react";
export type Note = { id: string; title: string; body: string; date: string; quoteId?: string };
export type Notebook = {
  version: 1;
  saved: string[];
  notes: Note[];
  drafts: Record<string, Record<string, string>>;
  completed: string[];
  reader: Record<string, string>;
};
export const STORAGE_KEY = "stoic-reference-notebook-v1";
const EVENT = "stoic-notebook-change";
export const emptyNotebook = (): Notebook => ({
  version: 1,
  saved: [],
  notes: [],
  drafts: {},
  completed: [],
  reader: {},
});
export function parseNotebook(value: unknown): Notebook {
  if (!value || typeof value !== "object") return emptyNotebook();
  const data = value as Partial<Notebook>;
  const strings = (v: unknown): string[] =>
    Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
  const notes = Array.isArray(data.notes)
    ? data.notes.filter(
        (n): n is Note =>
          !!n &&
          typeof n.id === "string" &&
          typeof n.title === "string" &&
          typeof n.body === "string" &&
          typeof n.date === "string" &&
          (n.quoteId === undefined || typeof n.quoteId === "string"),
      )
    : [];
  const drafts: Notebook["drafts"] = {};
  if (data.drafts && typeof data.drafts === "object")
    for (const [key, fields] of Object.entries(data.drafts)) {
      if (!fields || typeof fields !== "object") continue;
      drafts[key] = Object.fromEntries(
        Object.entries(fields).filter(([, v]) => typeof v === "string"),
      );
    }
  const reader =
    data.reader && typeof data.reader === "object"
      ? Object.fromEntries(Object.entries(data.reader).filter(([, v]) => typeof v === "string"))
      : {};
  return {
    version: 1,
    saved: strings(data.saved),
    notes,
    drafts,
    completed: strings(data.completed),
    reader,
  };
}
function readNotebook(): Notebook {
  const text = localStorage.getItem(STORAGE_KEY);
  return text ? parseNotebook(JSON.parse(text)) : emptyNotebook();
}
export function useNotebook() {
  const [data, setData] = useState<Notebook>(emptyNotebook);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    const read = () => {
      try {
        setData(readNotebook());
        setError("");
      } catch {
        setError("Your notebook could not be opened. Browser storage may be unavailable.");
      }
      setReady(true);
    };
    read();
    window.addEventListener(EVENT, read);
    window.addEventListener("storage", read);
    return () => {
      window.removeEventListener(EVENT, read);
      window.removeEventListener("storage", read);
    };
  }, []);
  const update = (change: (current: Notebook) => Notebook): boolean => {
    try {
      const next = change(readNotebook());
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setData(next);
      setError("");
      window.dispatchEvent(new Event(EVENT));
      return true;
    } catch {
      setError(
        "Nothing was saved. Browser storage may be full or unavailable. Export your notes before clearing browser data.",
      );
      return false;
    }
  };
  return { data, ready, error, update };
}
export function toggleSaved(ids: string[], id: string): string[] {
  return ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
}
