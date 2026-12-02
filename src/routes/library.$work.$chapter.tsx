import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { loadWork } from "@/lib/library";
import { QUOTES } from "@/data/quotes";
import { citedContext } from "@/lib/library";
import { SelectionShare } from "@/components/share/SelectionShare";
import { referenceHead } from "@/lib/reference-seo";
import { useNotebook } from "@/lib/notebook";
import { Button } from "@/components/ui/button";
import { ReadAloud } from "@/components/reference/ReadAloud";
import { BookmarkButton } from "@/components/reference/BookmarkButton";
import { GreekTerm } from "@/components/reference/GreekTerm";
import { ReferencedIn } from "@/components/reference/ReferencedIn";
import { receptionFor } from "@/data/reception";
import { Switch } from "@/components/ui/switch";
import { annotateChapter } from "@/lib/greek-annotations";
import { Minus, Plus, ArrowLeft, ArrowRight } from "lucide-react";
export const Route = createFileRoute("/library/$work/$chapter")({
  loader: async ({ params }) => {
    const work = await loadWork(params.work);
    const index = work?.chapters.findIndex((c) => c.id === params.chapter) ?? -1;
    const chapter = work?.chapters[index];
    if (!work || !chapter) throw notFound();
    return {
      work: {
        slug: work.slug,
        title: work.title,
        author: work.author,
        translator: work.translator,
        source: work.source,
      },
      chapter,
      previous: work.chapters[index - 1],
      next: work.chapters[index + 1],
    };
  },
  head: ({ loaderData }) =>
    referenceHead(
      `${loaderData?.work.title ?? "Reading unavailable"} · ${loaderData?.chapter.title ?? ""}`,
      `Read ${loaderData?.chapter.title ?? "a chapter"} of ${loaderData?.work.title ?? "the Stoic library"} by ${loaderData?.work.author ?? "the Stoics"}, translated by ${loaderData?.work.translator ?? "a public-domain translator"}.`,
      `/library/${loaderData?.work.slug ?? ""}/${loaderData?.chapter.id ?? ""}`,
      "article",
    ),
  component: ChapterReader,
});
function ChapterReader() {
  const { work, chapter, previous, next } = Route.useLoaderData();
  const { data, update, error } = useNotebook();
  const [size, setSize] = useState(1);
  const [reflection, setReflection] = useState("");
  const [saved, setSaved] = useState(false);
  const [showGreek, setShowGreek] = useState(false);
  const annotated = useMemo(() => annotateChapter(chapter.paragraphs, work.slug, chapter.id), [chapter.paragraphs, work.slug, chapter.id]);
  const hasGreek = annotated.some((parts) => parts.some((part) => part.term));
  useEffect(() => {
    update((d) => ({ ...d, reader: { ...d.reader, [work.slug]: chapter.id } }));
    setReflection("");
    setSaved(false);
  }, [work.slug, chapter.id]);
  const relevant = QUOTES.filter((q) => {
    const c = citedContext(q);
    return c?.work === work.slug && c.chapter === chapter.id;
  }).slice(0, 6);
  function saveNote() {
    const body = reflection.trim();
    if (!body) return;
    if (
      update((d) => ({
        ...d,
        notes: [
          {
            id: crypto.randomUUID(),
            title: `${work.title} · ${chapter.title}`,
            body,
            date: new Date().toISOString(),
          },
          ...d.notes,
        ],
      }))
    ) {
      setSaved(true);
      setReflection("");
    }
  }
  return (
    <div className="mx-auto max-w-6xl px-6 md:px-10 py-10 md:py-14">
      <nav className="text-sm text-muted-foreground flex flex-wrap gap-3 mb-9">
        <Link to="/library">Library</Link>
        <span>/</span>
        <Link to="/library/$work" params={{ work: work.slug }}>
          {work.title}
        </Link>
      </nav>
      <div className="grid lg:grid-cols-[minmax(0,1fr)_220px] gap-12 lg:gap-16">
        <article className="min-w-0">
          <p className="small-caps text-[10px] text-muted-foreground mb-4">
            {work.author} · {work.translator}
          </p>
          <h1 className="font-display text-2xl md:text-4xl leading-snug mb-7 break-words">
            {chapter.title}
          </h1>
          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-border py-3 mb-10">
            <div className="flex flex-wrap items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                title="Smaller text"
                aria-label="Smaller text"
                disabled={size === 0}
                onClick={() => setSize((s) => Math.max(0, s - 1))}
              >
                <Minus />
              </Button>
              <span className="text-xs text-muted-foreground min-w-12 text-center">
                {["Small", "Medium", "Large"][size]}
              </span>
              <Button
                variant="ghost"
                size="icon"
                title="Larger text"
                aria-label="Larger text"
                disabled={size === 2}
                onClick={() => setSize((s) => Math.min(2, s + 1))}
              >
                <Plus />
              </Button>
              <ReadAloud text={chapter.paragraphs.join("\n\n")} />
              {hasGreek && <div className="ml-3 flex items-center gap-2">
                <Switch id="reader-greek" checked={showGreek} onCheckedChange={setShowGreek} />
                <label htmlFor="reader-greek" className="text-xs text-muted-foreground cursor-pointer">Greek terms</label>
              </div>}
            </div>
            <a
              href={work.source}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-muted-foreground underline decoration-border underline-offset-4"
            >
              Source edition ↗
            </a>
          </div>
          <p className="text-xs text-muted-foreground mb-4">Tip: highlight any passage to share or quote it with its citation.</p>
          <SelectionShare
            author={work.author}
            citation={`${work.title} · ${chapter.title}${work.translator ? `, trans. ${work.translator}` : ""}`}
            path={`/library/${work.slug}/${chapter.id}`}
          >
          <div className={`font-serif leading-[1.9] ${["text-base", "text-lg", "text-xl"][size]}`}>
            {chapter.paragraphs.map((p, i) => (
              <div
                id={`p-${i + 1}`}
                key={i}
                className="group/paragraph relative scroll-mt-10 py-3 border-l-2 border-transparent target:border-foreground target:bg-secondary/40"
              >
                <p className="pl-6 pr-2 whitespace-pre-line">
                  <a
                    href={`#p-${i + 1}`}
                    aria-label={`Paragraph ${i + 1}`}
                    className="font-sans text-[10px] text-muted-foreground mr-3 align-top"
                  >
                    {i + 1}
                  </a>
                  {showGreek ? annotated[i]?.map((part, index) => part.term ? <GreekTerm key={index} text={part.text} term={part.term} /> : part.text) : p}
                </p>
                <div className="pl-6 flex justify-end">
                  <BookmarkButton id={`reader:${work.slug}:${chapter.id}:${i + 1}`} />
                </div>
              </div>
            ))}
          </div>
          </SelectionShare>
          <nav className="border-y border-border mt-10 py-6 flex justify-between gap-4 text-sm">
            {previous ? (
              <Link
                to="/library/$work/$chapter"
                params={{ work: work.slug, chapter: previous.id }}
                className="inline-flex items-center gap-2"
              >
                <ArrowLeft size={16} /> Previous
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                to="/library/$work/$chapter"
                params={{ work: work.slug, chapter: next.id }}
                className="inline-flex items-center gap-2"
              >
                Next <ArrowRight size={16} />
              </Link>
            ) : (
              <Link to="/library/$work" params={{ work: work.slug }}>
                Back to contents →
              </Link>
            )}
          </nav>
          <section className="mt-10">
            <h2 className="font-display text-2xl mb-4">Your reflection</h2>
            <label className="sr-only" htmlFor="reader-reflection">
              Reflection on this chapter
            </label>
            <textarea
              id="reader-reflection"
              value={reflection}
              onChange={(e) => {
                setReflection(e.target.value);
                setSaved(false);
              }}
              rows={4}
              className="w-full border border-border bg-transparent p-4 text-sm leading-relaxed"
              placeholder="What deserves a second reading? What might you put into practice?"
            />
            <div className="mt-3 flex flex-wrap items-center gap-4">
              <Button variant="outline" disabled={!reflection.trim()} onClick={saveNote}>
                Save reflection
              </Button>
              {saved && (
                <span role="status" className="text-sm text-muted-foreground">
                  Saved to your notebook.
                </span>
              )}
            </div>
            {error && (
              <p role="alert" className="text-sm text-destructive mt-3">
                {error}
              </p>
            )}
          </section>
          <ReferencedIn studies={receptionFor.chapter(work.slug, chapter.id)} />
        </article>
        <aside className="lg:border-l lg:border-border lg:pl-6">
          <div className="lg:sticky lg:top-8">
            <p className="small-caps text-[10px] text-muted-foreground mb-4">In the reference</p>
            <p className="text-xs text-muted-foreground leading-relaxed mb-6">
              Numbered paragraphs are reading anchors. Translations and ancient section divisions
              may differ from a quote’s cited edition.
            </p>
            {relevant.length ? (
              <ul className="divide-y divide-border">
                {relevant.map((q) => (
                  <li key={q.id} className="py-4">
                    <Link
                      to="/q/$id"
                      params={{ id: q.id }}
                      className="text-sm leading-relaxed hover:underline decoration-border underline-offset-4"
                    >
                      {q.text.length > 120 ? `${q.text.slice(0, 120)}…` : q.text}
                    </Link>
                    <p className="text-xs text-muted-foreground mt-2">Cited as {q.section}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">
                No featured quotations for this chapter yet.
              </p>
            )}
            <Link
              to="/notebook"
              className="inline-block text-sm mt-8 underline decoration-border underline-offset-4"
            >
              Your notebook → {data.notes.length > 0 ? `(${data.notes.length})` : ""}
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
