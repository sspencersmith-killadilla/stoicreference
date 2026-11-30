import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { QUOTES, type Quote } from "@/data/quotes";
import { loadWork } from "@/lib/library";
import { referenceHead } from "@/lib/reference-seo";
import { useNotebook, emptyNotebook, parseNotebook, type Note } from "@/lib/notebook";
import { ReferencePage, SourceLink } from "@/components/reference/ReferencePage";
import { QuoteCard } from "@/components/QuoteCard";
import { Button } from "@/components/ui/button";
import { BookmarkButton } from "@/components/reference/BookmarkButton";
import { Download, Upload, Trash2, Pencil, Plus, Save, X } from "lucide-react";
export const Route = createFileRoute("/notebook")({
  head: () => ({
    ...referenceHead(
      "Your Private Notebook",
      "Your locally saved Stoic passages, personal notes, and reflections.",
      "/notebook",
    ),
    meta: [
      ...referenceHead(
        "Your Private Notebook",
        "Your locally saved Stoic passages, personal notes, and reflections.",
        "/notebook",
      ).meta,
      { name: "robots", content: "noindex,follow" },
    ],
  }),
  component: NotebookPage,
});
type ReaderBookmark = {
  id: string;
  work: string;
  chapter: string;
  paragraph: number;
  title: string;
  author: string;
  text: string;
};
function NotebookPage() {
  const { data, ready, error, update } = useNotebook();
  const [tab, setTab] = useState<"saved" | "notes">("saved");
  const [readerSaved, setReaderSaved] = useState<ReaderBookmark[]>([]);
  const [loading, setLoading] = useState(false);
  const [lookupError, setLookupError] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [quoteId, setQuoteId] = useState<string | undefined>();
  const [message, setMessage] = useState("");
  const upload = useRef<HTMLInputElement>(null);
  useEffect(() => {
    let alive = true;
    setLoading(true);
    setLookupError("");
    const slugs = [
      ...new Set(
        data.saved
          .filter((id) => id.startsWith("reader:"))
          .map((id) => id.split(":")[1])
          .filter((s): s is string => !!s),
      ),
    ];
    Promise.all(slugs.map(async (slug) => [slug, await loadWork(slug)] as const))
      .then((entries) => {
        if (!alive) return;
        const works = new Map(entries);
        const passages: ReaderBookmark[] = [];
        for (const id of data.saved) {
          const [, slug, chapter, number] = id.split(":");
          if (!id.startsWith("reader:") || !slug || !chapter || !number) continue;
          const work = works.get(slug);
          const text = work?.chapters.find((c) => c.id === chapter)?.paragraphs[Number(number) - 1];
          if (work && text)
            passages.push({
              id,
              work: slug,
              chapter,
              paragraph: Number(number),
              title: work.title,
              author: work.author,
              text,
            });
        }
        setReaderSaved(passages);
        setLoading(false);
      })
      .catch(() => {
        if (alive) {
          setLoading(false);
          setLookupError(
            "Some saved passages could not be opened. Try refreshing; your bookmarks have been kept.",
          );
        }
      });
    return () => {
      alive = false;
    };
  }, [data.saved]);
  const existing: Quote[] = data.saved.flatMap((id) => {
    const q = QUOTES.find((q) => q.id === id);
    return q ? [q] : [];
  });
  function edit(note?: Note, linked?: string) {
    setTab("notes");
    setEditing(note?.id ?? "new");
    setTitle(note?.title ?? "");
    setBody(note?.body ?? "");
    setQuoteId(note?.quoteId ?? linked);
    setMessage("");
  }
  function saveNote() {
    if (!body.trim()) return;
    const note: Note = {
      id: editing === "new" || !editing ? crypto.randomUUID() : editing,
      title: title.trim() || "Untitled reflection",
      body: body.trim(),
      date: new Date().toISOString(),
      ...(quoteId ? { quoteId } : {}),
    };
    if (
      update((d) => ({
        ...d,
        notes:
          editing === "new"
            ? [note, ...d.notes]
            : d.notes.map((n) => (n.id === editing ? note : n)),
      }))
    ) {
      setEditing(null);
      setMessage("Note saved.");
    }
  }
  function exportNotes() {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `stoic-notebook-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }
  async function importNotes(file: File | undefined) {
    if (!file) return;
    try {
      const raw: unknown = JSON.parse(await file.text());
      if (!raw || typeof raw !== "object" || !("version" in raw) || raw.version !== 1)
        throw new Error();
      const imported = parseNotebook(raw);
      if (
        update((d) => ({
          ...d,
          saved: [...new Set([...d.saved, ...imported.saved])],
          completed: [...new Set([...d.completed, ...imported.completed])],
          notes: [
            ...d.notes,
            ...imported.notes.filter((n) => !d.notes.some((old) => old.id === n.id)),
          ],
          drafts: { ...imported.drafts, ...d.drafts },
          reader: { ...imported.reader, ...d.reader },
        }))
      )
        setMessage("Notebook imported. Existing notes were kept.");
    } catch {
      setMessage("That file is not a valid notebook export. Nothing was imported.");
    }
    if (upload.current) upload.current.value = "";
  }
  return (
    <ReferencePage
      label="A personal commonplace book"
      title="Your Notebook"
      introduction="Keep the passages worth returning to, and your own thoughts alongside them."
    >
      <p className="text-xs text-muted-foreground leading-relaxed mb-8 max-w-2xl">
        Stored only in this browser, not in an account. Anyone using this browser can read it.
        Export a backup before clearing browser data or changing devices.
      </p>
      <div className="flex flex-wrap items-center gap-2 border-y border-border py-4 mb-9">
        <Button variant={tab === "saved" ? "secondary" : "ghost"} onClick={() => setTab("saved")}>
          Saved ({data.saved.length})
        </Button>
        <Button variant={tab === "notes" ? "secondary" : "ghost"} onClick={() => setTab("notes")}>
          Notes ({data.notes.length})
        </Button>
        <div className="flex gap-1 ml-auto">
          <Button
            variant="ghost"
            size="icon"
            title="New note"
            aria-label="New note"
            onClick={() => edit()}
            disabled={!ready}
          >
            <Plus />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            title="Export notebook"
            aria-label="Export notebook"
            onClick={exportNotes}
            disabled={!ready}
          >
            <Download />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            title="Import notebook"
            aria-label="Import notebook"
            onClick={() => upload.current?.click()}
            disabled={!ready}
          >
            <Upload />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            title="Delete all notebook data"
            aria-label="Delete all notebook data"
            disabled={!ready}
            onClick={() => {
              if (
                window.confirm(
                  "Delete all bookmarks, notes, practice drafts, and reading progress in this browser? Export a backup first.",
                )
              ) {
                if (update(() => emptyNotebook())) {
                  setEditing(null);
                  setMessage("Notebook cleared.");
                }
              }
            }}
          >
            <Trash2 />
          </Button>
          <input
            type="file"
            accept="application/json,.json"
            ref={upload}
            className="hidden"
            aria-label="Import notebook file"
            onChange={(e) => void importNotes(e.target.files?.[0])}
          />
        </div>
      </div>
      {message && (
        <p role="status" className="text-sm text-muted-foreground mb-6">
          {message}
        </p>
      )}
      {error && (
        <p role="alert" className="text-sm text-destructive mb-6">
          {error}
        </p>
      )}
      {!ready ? (
        <p role="status">Opening your notebook…</p>
      ) : tab === "saved" ? (
        <>
          {!data.saved.length && (
            <div className="py-12 border-b border-border">
              <h2 className="font-display text-2xl mb-4">No saved passages yet.</h2>
              <Link to="/today" className="text-sm underline decoration-border underline-offset-4">
                Read today’s passage →
              </Link>
            </div>
          )}
          <div className="space-y-8">
            {existing.map((q) => (
              <QuoteCard
                key={q.id}
                quote={q}
                footer={
                  <Button variant="ghost" onClick={() => edit(undefined, q.id)}>
                    <Pencil />
                    Write a reflection
                  </Button>
                }
              />
            ))}
            {loading && (
              <p role="status" className="text-sm text-muted-foreground">
                Opening saved reading passages…
              </p>
            )}
            {lookupError && (
              <p role="alert" className="text-sm text-destructive">
                {lookupError}
              </p>
            )}
            {readerSaved.map((p) => (
              <figure key={p.id} className="border-y border-border py-8">
                <blockquote className="font-display text-xl leading-relaxed max-w-3xl">
                  {p.text}
                </blockquote>
                <figcaption className="text-sm text-muted-foreground mt-5">
                  {p.author} ·{" "}
                  <SourceLink work={p.work} chapter={p.chapter}>
                    {p.title} · {p.chapter}, ¶{p.paragraph}
                  </SourceLink>
                </figcaption>
                <div className="mt-4 flex items-center gap-3">
                  <BookmarkButton id={p.id} />
                  <Button variant="ghost" onClick={() => edit(undefined, p.id)}>
                    <Pencil />
                    Write a reflection
                  </Button>
                </div>
              </figure>
            ))}
          </div>
        </>
      ) : (
        <>
          {editing && (
            <section className="border-y border-border py-7 mb-9 max-w-3xl">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-display text-2xl">
                  {editing === "new" ? "A new reflection" : "Edit reflection"}
                </h2>
                <Button
                  variant="ghost"
                  size="icon"
                  title="Close editor"
                  aria-label="Close editor"
                  onClick={() => setEditing(null)}
                >
                  <X />
                </Button>
              </div>
              <label htmlFor="note-title" className="text-xs text-muted-foreground">
                Title
              </label>
              <input
                id="note-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="block w-full bg-transparent border-b border-border py-3 mb-5 text-base"
              />
              <label htmlFor="note-body" className="text-xs text-muted-foreground">
                Reflection
              </label>
              <textarea
                id="note-body"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                rows={7}
                className="block mt-3 w-full bg-transparent border border-border p-4 text-sm leading-relaxed"
              />
              <Button variant="outline" className="mt-4" onClick={saveNote} disabled={!body.trim()}>
                <Save />
                Save note
              </Button>
            </section>
          )}
          {!data.notes.length && !editing && (
            <div className="py-12 border-b border-border">
              <h2 className="font-display text-2xl mb-4">A blank page.</h2>
              <Button variant="outline" onClick={() => edit()}>
                <Plus />
                Write your first note
              </Button>
            </div>
          )}
          <ul className="divide-y divide-border">
            {data.notes.map((n) => (
              <li key={n.id} className="py-8 max-w-3xl">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-3">
                      {new Date(n.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                    <h2 className="font-display text-xl break-words">{n.title}</h2>
                  </div>
                  <div className="flex">
                    <Button
                      variant="ghost"
                      size="icon"
                      title="Edit note"
                      aria-label={`Edit ${n.title}`}
                      onClick={() => edit(n)}
                    >
                      <Pencil />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      title="Delete note"
                      aria-label={`Delete ${n.title}`}
                      onClick={() => {
                        if (window.confirm("Delete this reflection?"))
                          update((d) => ({
                            ...d,
                            notes: d.notes.filter((note) => note.id !== n.id),
                          }));
                      }}
                    >
                      <Trash2 />
                    </Button>
                  </div>
                </div>
                <p className="text-sm leading-relaxed whitespace-pre-wrap break-words mt-5">
                  {n.body}
                </p>
                {n.quoteId &&
                  !n.quoteId.startsWith("reader:") &&
                  QUOTES.some((q) => q.id === n.quoteId) && (
                    <Link
                      to="/q/$id"
                      params={{ id: n.quoteId }}
                      className="inline-block text-xs underline decoration-border underline-offset-4 mt-4"
                    >
                      Original passage →
                    </Link>
                  )}
                {n.quoteId?.startsWith("reader:") && (
                  <SourceLink
                    work={n.quoteId.split(":")[1] ?? ""}
                    chapter={n.quoteId.split(":")[2] ?? ""}
                  >
                    Original reading →
                  </SourceLink>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
    </ReferencePage>
  );
}
