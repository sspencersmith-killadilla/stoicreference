import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { dailyPassage, dailyPrompt, utcDate, validDate, shiftDate } from "@/lib/daily";
import { cardImageUrl } from "@/lib/share-cards";
import { ShareBar } from "@/components/share/ShareBar";
import { referenceHead } from "@/lib/reference-seo";
import { ReferencePage, SourceLink } from "@/components/reference/ReferencePage";
import { BookmarkButton } from "@/components/reference/BookmarkButton";
import { ReadAloud } from "@/components/reference/ReadAloud";
import { Button } from "@/components/ui/button";
import { useNotebook } from "@/lib/notebook";
import { ArrowLeft, ArrowRight, Rss } from "lucide-react";
export const Route = createFileRoute("/today")({
  validateSearch: (search: Record<string, unknown>): { date?: string } =>
    validDate(search["date"]) ? { date: search["date"] } : {},
  loaderDeps: ({ search }) => ({ date: search.date }),
  loader: ({ deps }) => {
    const date = deps.date ?? utcDate();
    return { date, passage: dailyPassage(date) };
  },
  head: ({ loaderData }) => ({
    ...referenceHead(
      `Daily Passage · ${loaderData?.date ?? "Today"}`,
      "A verified public-domain Stoic passage, its source context, and a daily reflection prompt.",
      loaderData ? `/today?date=${loaderData.date}` : "/today",
      "article",
      cardImageUrl("today", loaderData?.date ?? utcDate()),
    ),
    links: [
      {
        rel: "canonical",
        href: `https://askthestoics.org/today${loaderData ? `?date=${loaderData.date}` : ""}`,
      },
      {
        rel: "alternate",
        type: "application/rss+xml",
        title: "Daily Stoic Passage",
        href: "/rss.xml",
      },
    ],
  }),
  component: TodayPage,
});
function TodayPage() {
  const { date, passage } = Route.useLoaderData();
  const navigate = useNavigate();
  const { update, error } = useNotebook();
  const [reflection, setReflection] = useState("");
  const [message, setMessage] = useState("");
  useEffect(() => {
    setReflection("");
    setMessage("");
  }, [date]);
  function save() {
    if (!reflection.trim()) return;
    if (
      update((d) => ({
        ...d,
        notes: [
          {
            id: crypto.randomUUID(),
            title: `Daily passage · ${date}`,
            body: reflection.trim(),
            quoteId: passage.id,
            date: new Date().toISOString(),
          },
          ...d.notes,
        ],
      }))
    ) {
      setMessage("Reflection saved to your notebook.");
      setReflection("");
    }
  }
  return (
    <ReferencePage label="One passage, one day · UTC calendar" title="The Daily Reading">
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-border py-4 mb-10">
        <div className="flex items-center gap-3">
          <Button asChild size="icon" variant="ghost" title="Previous day">
            <Link to="/today" search={{ date: shiftDate(date, -1) }} aria-label="Previous day">
              <ArrowLeft />
            </Link>
          </Button>
          <input
            type="date"
            aria-label="Daily passage date"
            value={date}
            max={utcDate()}
            onChange={(e) => {
              if (validDate(e.target.value))
                navigate({ to: "/today", search: { date: e.target.value } });
            }}
            className="bg-transparent text-sm border-b border-border px-2 py-1"
          />
          <Button asChild size="icon" variant="ghost" title="Next day" disabled={date >= utcDate()}>
            <Link
              to="/today"
              search={{ date: shiftDate(date, 1) }}
              aria-label="Next day"
              aria-disabled={date >= utcDate()}
              onClick={(e) => {
                if (date >= utcDate()) e.preventDefault();
              }}
            >
              <ArrowRight />
            </Link>
          </Button>
        </div>
        <a href="/rss.xml" className="inline-flex gap-2 items-center text-xs text-muted-foreground">
          <Rss size={15} />
          RSS
        </a>
      </div>
      <div className="grid lg:grid-cols-[2fr_1fr] gap-12">
        <article>
          <figure className="relative border-l border-border pl-6 md:pl-10">
            <span className="font-display text-3xl text-foreground/20 block mb-6" aria-hidden>
              ✻
            </span>
            <blockquote className="font-display text-2xl md:text-3xl leading-relaxed">
              {passage.text}
            </blockquote>
            <figcaption className="mt-8 text-sm text-muted-foreground leading-relaxed">
              <p className="small-caps text-[10px] text-ink mb-2">{passage.author}</p>
              <SourceLink work={passage.sourceWork} chapter={passage.chapter}>
                {passage.work} · {passage.section} →
              </SourceLink>
              <p className="text-xs mt-2">Trans. {passage.translator}</p>
            </figcaption>
            <div className="mt-4 flex gap-2">
              <BookmarkButton id={passage.id} />
              <ReadAloud text={passage.text} />
            </div>
            <ShareBar
              title={`The Daily Reading · ${date}`}
              text={`"${passage.text}"\n— ${passage.author}, ${passage.work} ${passage.section}`}
              path={`/today?date=${date}`}
              image={{ text: passage.text, author: passage.author, source: `${passage.work} · ${passage.section}` }}
            />
          </figure>
        </article>
        <aside className="lg:border-l lg:border-border lg:pl-8">
          <h2 className="font-display text-2xl mb-5">A question for today</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {dailyPrompt(passage.sourceWork)}
          </p>
          <label htmlFor="daily-reflection" className="small-caps text-[10px] block mt-8 mb-3">
            Your reflection
          </label>
          <textarea
            id="daily-reflection"
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
            rows={6}
            className="w-full bg-transparent border border-border p-4 text-sm"
          />
          <Button variant="outline" className="mt-4" disabled={!reflection.trim()} onClick={save}>
            Save reflection
          </Button>
          {message && (
            <p role="status" className="text-xs mt-4 text-muted-foreground">
              {message}
            </p>
          )}
          {error && (
            <p role="alert" className="text-xs mt-4 text-destructive">
              {error}
            </p>
          )}
          <div className="mt-8">
            <Link
              to="/practice/$exercise"
              params={{ exercise: "morning" }}
              className="text-sm underline decoration-border underline-offset-4"
            >
              Morning preparation →
            </Link>
          </div>
        </aside>
      </div>
    </ReferencePage>
  );
}
