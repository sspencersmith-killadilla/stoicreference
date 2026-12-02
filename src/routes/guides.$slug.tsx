import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { GUIDES } from "@/data/guides";
import { ReferencePage, SourceLink } from "@/components/reference/ReferencePage";
import { cardImageUrl } from "@/lib/share-cards";
import { referenceHead } from "@/lib/reference-seo";
import { useNotebook } from "@/lib/notebook";
import { Button } from "@/components/ui/button";
import { Check, RotateCcw } from "lucide-react";
export const Route = createFileRoute("/guides/$slug")({
  loader: ({ params }) => {
    const g = GUIDES.find((g) => g.slug === params.slug);
    if (!g) throw notFound();
    return g;
  },
  head: ({ loaderData }) =>
    referenceHead(
      loaderData?.title ?? "Path unavailable",
      loaderData?.description ?? "Explore guided Stoic reading.",
      `/guides/${loaderData?.slug ?? ""}`,
      "article",
      loaderData ? cardImageUrl("guide", loaderData.slug) : undefined,
    ),
  component: GuidePage,
});
function GuidePage() {
  const guide = Route.useLoaderData();
  const { data, ready, error, update } = useNotebook();
  const [active, setActive] = useState(0);
  const [reflection, setReflection] = useState("");
  const [message, setMessage] = useState("");
  useEffect(() => {
    setActive(0);
    setReflection("");
    setMessage("");
  }, [guide.slug]);
  const count = guide.steps.filter((_, i) => data.completed.includes(`${guide.slug}:${i}`)).length;
  const step = guide.steps[active];
  if (!step) return null;
  const completed = data.completed.includes(`${guide.slug}:${active}`);
  function complete() {
    const key = `${guide.slug}:${active}`;
    if (
      update((d) => ({
        ...d,
        completed: completed
          ? d.completed.filter((c) => c !== key)
          : [...new Set([...d.completed, key])],
        ...(reflection.trim() && !completed
          ? {
              notes: [
                {
                  id: crypto.randomUUID(),
                  title: `${guide.title} · ${step?.title ?? ""}`,
                  body: reflection.trim(),
                  date: new Date().toISOString(),
                },
                ...d.notes,
              ],
            }
          : {}),
      }))
    ) {
      setMessage(completed ? "Reading marked incomplete." : "Reading completed.");
      if (!completed) setReflection("");
    }
  }
  return (
    <ReferencePage label={guide.audience} title={guide.title} introduction={guide.description}>
      <div className="border-y border-border py-5 flex flex-wrap items-center gap-6 justify-between mb-10">
        <Link to="/guides" className="text-sm">
          ← Reading paths
        </Link>
        <span className="text-sm text-muted-foreground" role="status">
          {count} of {guide.steps.length} readings complete
        </span>
        <Button
          variant="ghost"
          size="icon"
          title="Reset this path’s progress"
          aria-label="Reset this path’s progress"
          disabled={!count}
          onClick={() => {
            if (
              window.confirm(
                "Reset completion marks for this reading path? Saved notes will be kept.",
              )
            )
              update((d) => ({
                ...d,
                completed: d.completed.filter((c) => !c.startsWith(`${guide.slug}:`)),
              }));
          }}
        >
          <RotateCcw />
        </Button>
      </div>
      <div className="grid lg:grid-cols-[260px_1fr] gap-10">
        <nav aria-label="Reading sequence" className="lg:border-r lg:border-border lg:pr-6">
          <ol className="space-y-1">
            {guide.steps.map((s, i) => (
              <li key={i}>
                <Button
                  variant="ghost"
                  className={`w-full h-auto py-3 px-2 justify-start items-start whitespace-normal text-left ${i === active ? "bg-secondary" : ""}`}
                  aria-current={i === active ? "step" : undefined}
                  onClick={() => {
                    setActive(i);
                    setReflection("");
                    setMessage("");
                  }}
                >
                  <span className="text-xs text-muted-foreground min-w-6 pt-1">{i + 1}</span>
                  <span className="text-sm flex-1">{s.title}</span>
                  {data.completed.includes(`${guide.slug}:${i}`) && (
                    <Check size={14} aria-label="Completed" />
                  )}
                </Button>
              </li>
            ))}
          </ol>
        </nav>
        <article className="max-w-2xl">
          <p className="small-caps text-[10px] text-muted-foreground mb-4">
            {guide.slug === "beginner" ? "Day" : "Reading"} {active + 1}
          </p>
          <h2 className="font-display text-2xl md:text-3xl mb-6">{step.title}</h2>
          <p className="text-base leading-relaxed text-muted-foreground">{step.context}</p>
          <div className="my-8 border-y border-border py-5 text-base">
            <SourceLink work={step.work} chapter={step.chapter}>
              Read {step.reading} →
            </SourceLink>
          </div>
          <h3 className="font-display text-xl mb-4">A question to carry</h3>
          <p className="font-display italic text-lg leading-relaxed">{step.prompt}</p>
          <label className="sr-only" htmlFor="guide-reflection">
            Your reading reflection
          </label>
          <textarea
            id="guide-reflection"
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
            rows={4}
            placeholder="Your reflection (optional)"
            className="mt-6 w-full border border-border p-4 bg-transparent text-sm"
          />
          <div className="mt-5 flex flex-wrap gap-4">
            <Button
              variant={completed ? "outline" : "default"}
              disabled={!ready}
              onClick={complete}
            >
              {completed ? (
                <>
                  <Check />
                  Completed
                </>
              ) : (
                "Mark complete"
              )}
            </Button>
            <Button
              variant="ghost"
              disabled={active === guide.steps.length - 1}
              onClick={() => {
                setActive((a) => a + 1);
                setReflection("");
                setMessage("");
              }}
            >
              Next reading →
            </Button>
          </div>
          {message && (
            <p role="status" className="text-sm text-muted-foreground mt-4">
              {message}
            </p>
          )}
          {error && (
            <p role="alert" className="text-sm text-destructive mt-4">
              {error}
            </p>
          )}
          {count === guide.steps.length && (
            <div className="border-t border-border mt-10 pt-6">
              <h3 className="font-display text-2xl mb-4">A beginning, not an ending.</h3>
              <Link
                to="/practice"
                className="text-sm underline decoration-border underline-offset-4"
              >
                Choose a continuing practice →
              </Link>
            </div>
          )}
        </article>
      </div>
    </ReferencePage>
  );
}
