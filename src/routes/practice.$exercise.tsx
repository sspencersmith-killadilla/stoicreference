import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { EXERCISES, PERSPECTIVES } from "@/data/practice";
import { ReferencePage, SourceLink } from "@/components/reference/ReferencePage";
import { referenceHead } from "@/lib/reference-seo";
import { useNotebook } from "@/lib/notebook";
import { utcDate } from "@/lib/daily";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Plus, Trash2, Save } from "lucide-react";
export const Route = createFileRoute("/practice/$exercise")({
  loader: ({ params }) => {
    const e = EXERCISES.find((e) => e.slug === params.exercise);
    if (!e) throw notFound();
    return e;
  },
  head: ({ loaderData }) =>
    referenceHead(
      loaderData?.title ?? "Practice unavailable",
      loaderData?.description ?? "Explore Stoic exercises.",
      `/practice/${loaderData?.slug ?? ""}`,
    ),
  component: ExercisePage,
});
function ExercisePage() {
  const exercise = Route.useLoaderData();
  const { data, ready, error, update } = useNotebook();
  const [fields, setFields] = useState<Record<string, string>>({});
  const [day, setDay] = useState("");
  const [message, setMessage] = useState("");
  const [perspective, setPerspective] = useState(0);
  const [item, setItem] = useState("");
  const [within, setWithin] = useState<string[]>([]);
  const [outside, setOutside] = useState<string[]>([]);
  useEffect(() => {
    setDay(utcDate());
    setPerspective(0);
    setMessage("");
  }, [exercise.slug]);
  const key = `${exercise.slug}:${day}`;
  useEffect(() => {
    if (!ready || !day) return;
    const draft = data.drafts[key] ?? {};
    setFields(draft);
    const readList = (v: string | undefined): string[] => {
      try {
        const a: unknown = JSON.parse(v ?? "[]");
        return Array.isArray(a) ? a.filter((x): x is string => typeof x === "string") : [];
      } catch {
        return [];
      }
    };
    setWithin(readList(draft["within"]));
    setOutside(readList(draft["outside"]));
  }, [ready, key]);
  const change = (name: string, value: string) => {
    setFields((f) => ({ ...f, [name]: value }));
    setMessage("");
  };
  function save() {
    const draft = { ...fields, within: JSON.stringify(within), outside: JSON.stringify(outside) };
    if (update((d) => ({ ...d, drafts: { ...d.drafts, [key]: draft } })))
      setMessage("Draft saved.");
  }
  function finish() {
    const parts = exercise.fields
      .map((f) => `${f.label}\n${fields[f.key] ?? ""}`)
      .filter((_, i) => fields[exercise.fields[i]?.key ?? ""]?.trim());
    if (within.length) parts.push(`Depends on me\n${within.join("\n")}`);
    if (outside.length) parts.push(`Not mine to guarantee\n${outside.join("\n")}`);
    if (!parts.length) {
      setMessage("Add a reflection before saving.");
      return;
    }
    const draft = { ...fields, within: JSON.stringify(within), outside: JSON.stringify(outside) };
    if (
      update((d) => ({
        ...d,
        drafts: { ...d.drafts, [key]: draft },
        notes: [
          {
            id: crypto.randomUUID(),
            title: `${exercise.title} · ${day}`,
            body: parts.join("\n\n"),
            date: new Date().toISOString(),
          },
          ...d.notes,
        ],
      }))
    )
      setMessage("Reflection saved to your notebook.");
  }
  const add = () => {
    if (!item.trim()) return;
    setOutside((v) => [...v, item.trim()]);
    setItem("");
    setMessage("");
  };
  const stage = PERSPECTIVES[perspective];
  return (
    <ReferencePage
      label={`${exercise.duration} · A deliberate exercise`}
      title={exercise.title}
      introduction={exercise.description}
    >
      <div className="flex flex-wrap items-center justify-between gap-5 border-y border-border py-4 mb-10 text-sm">
        <Link to="/practice">← All practices</Link>
        <SourceLink work={exercise.source.work} chapter={exercise.source.chapter}>
          {exercise.source.label} ↗
        </SourceLink>
        <label className="flex items-center gap-3 text-muted-foreground">
          Date
          <input
            aria-label="Reflection date"
            type="date"
            value={day}
            onChange={(e) => {
              if (e.target.value) setDay(e.target.value);
            }}
            className="bg-transparent border-b border-border p-1 text-foreground"
          />
        </label>
      </div>
      {!ready ? (
        <p role="status">Opening your reflection…</p>
      ) : (
        <>
          {exercise.slug === "view-from-above" && stage && (
            <section className="mb-12 border-y border-border py-10 max-w-3xl">
              <p className="small-caps text-[10px] text-muted-foreground mb-5">
                Perspective {perspective + 1} of {PERSPECTIVES.length}
              </p>
              <h2 className="font-display text-3xl mb-5">{stage.title}</h2>
              <p className="font-display italic text-lg leading-relaxed max-w-xl min-h-32">
                {stage.text}
              </p>
              <div className="mt-6 flex gap-4">
                <Button
                  variant="outline"
                  size="icon"
                  title="Previous perspective"
                  aria-label="Previous perspective"
                  disabled={perspective === 0}
                  onClick={() => setPerspective((p) => p - 1)}
                >
                  <ArrowLeft />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  title="Next perspective"
                  aria-label="Next perspective"
                  disabled={perspective === PERSPECTIVES.length - 1}
                  onClick={() => setPerspective((p) => p + 1)}
                >
                  <ArrowRight />
                </Button>
              </div>
            </section>
          )}
          <div className="max-w-3xl space-y-9">
            {exercise.fields.map((f, i) => (
              <section key={f.key}>
                {exercise.slug === "control" && i === 1 && (
                  <div className="mb-10">
                    <h2 className="font-display text-2xl mb-4">Separate choice from outcome</h2>
                    <div className="flex gap-3 mb-6">
                      <input
                        aria-label="Element of the situation"
                        value={item}
                        onChange={(e) => setItem(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            add();
                          }
                        }}
                        placeholder="An element of your concern"
                        className="min-w-0 flex-1 border border-border bg-transparent p-3 text-sm"
                      />
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-12 w-12"
                        aria-label="Add element"
                        title="Add element"
                        disabled={!item.trim()}
                        onClick={add}
                      >
                        <Plus />
                      </Button>
                    </div>
                    <div className="grid sm:grid-cols-2 border-y border-border">
                      <div className="py-5 sm:pr-5 sm:border-r border-border">
                        <h3 className="font-display text-lg">Depends on me</h3>
                        <p className="text-xs text-muted-foreground mt-2 mb-4">
                          Judgments · intentions · choices
                        </p>
                        <ul className="space-y-3">
                          {within.map((v, j) => (
                            <li
                              key={j}
                              className="flex items-center gap-2 border-b border-border pb-3"
                            >
                              <span className="flex-1 text-sm break-words min-w-0">{v}</span>
                              <Button
                                size="icon"
                                variant="ghost"
                                aria-label={`Move ${v} outside my control`}
                                title="Not mine to guarantee"
                                onClick={() => {
                                  setWithin((a) => a.filter((_, k) => k !== j));
                                  setOutside((a) => [...a, v]);
                                }}
                              >
                                <ArrowRight />
                              </Button>
                              <Button
                                size="icon"
                                variant="ghost"
                                aria-label={`Remove ${v}`}
                                title="Remove"
                                onClick={() => setWithin((a) => a.filter((_, k) => k !== j))}
                              >
                                <Trash2 />
                              </Button>
                            </li>
                          ))}
                        </ul>
                        {!within.length && (
                          <p className="text-xs text-muted-foreground py-4">
                            No choices listed yet.
                          </p>
                        )}
                      </div>
                      <div className="py-5 sm:pl-5 border-t sm:border-t-0 border-border">
                        <h3 className="font-display text-lg">Not mine to guarantee</h3>
                        <p className="text-xs text-muted-foreground mt-2 mb-4">
                          Other people · results · external events
                        </p>
                        <ul className="space-y-3">
                          {outside.map((v, j) => (
                            <li
                              key={j}
                              className="flex items-center gap-2 border-b border-border pb-3"
                            >
                              <Button
                                size="icon"
                                variant="ghost"
                                aria-label={`Move ${v} within my control`}
                                title="Depends on me"
                                onClick={() => {
                                  setOutside((a) => a.filter((_, k) => k !== j));
                                  setWithin((a) => [...a, v]);
                                }}
                              >
                                <ArrowLeft />
                              </Button>
                              <span className="flex-1 text-sm break-words min-w-0">{v}</span>
                              <Button
                                size="icon"
                                variant="ghost"
                                aria-label={`Remove ${v}`}
                                title="Remove"
                                onClick={() => setOutside((a) => a.filter((_, k) => k !== j))}
                              >
                                <Trash2 />
                              </Button>
                            </li>
                          ))}
                        </ul>
                        {!outside.length && (
                          <p className="text-xs text-muted-foreground py-4">
                            No outcomes listed yet.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}
                <label htmlFor={f.key} className="font-display text-xl block mb-3">
                  {f.label}
                </label>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{f.prompt}</p>
                <textarea
                  id={f.key}
                  rows={4}
                  value={fields[f.key] ?? ""}
                  onChange={(e) => change(f.key, e.target.value)}
                  className="w-full border border-border bg-transparent p-4 text-sm leading-relaxed focus-visible:outline-1 focus-visible:outline-ring"
                />
              </section>
            ))}
          </div>
          <div className="mt-10 border-t border-border pt-6 flex flex-wrap items-center gap-4">
            <Button variant="outline" onClick={save}>
              <Save />
              Save draft
            </Button>
            <Button onClick={finish}>Save to notebook</Button>
            <Link to="/notebook" className="text-sm underline decoration-border underline-offset-4">
              Your notebook →
            </Link>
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
          <p className="mt-6 text-xs text-muted-foreground">
            Private to this browser. Drafts and saved reflections remain until you delete them or
            clear browser data.
          </p>
        </>
      )}
    </ReferencePage>
  );
}
