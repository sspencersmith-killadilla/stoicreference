import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { LIBRARY } from "@/data/library-catalog";
import { ReferencePage } from "@/components/reference/ReferencePage";
import { referenceHead } from "@/lib/reference-seo";
export const Route = createFileRoute("/library/$work/")({
  loader: ({ params }) => {
    const work = LIBRARY.find((w) => w.slug === params.work);
    if (!work) throw notFound();
    return work;
  },
  head: ({ loaderData }) =>
    referenceHead(
      loaderData?.title ?? "Work unavailable",
      loaderData?.description ?? "This work is not in the Stoic library.",
      `/library/${loaderData?.slug ?? ""}`,
    ),
  component: WorkContents,
});
function WorkContents() {
  const work = Route.useLoaderData();
  return (
    <ReferencePage
      label={`${work.author} · ${work.translator}`}
      title={work.title}
      introduction={work.description}
    >
      <Link to="/library" className="text-sm underline decoration-border underline-offset-4">
        ← Library
      </Link>
      <div className="mt-8 border-y border-border py-5 flex flex-wrap gap-6 text-sm text-muted-foreground">
        <span>{work.chapters.length} chapters</span>
        <a
          href={work.source}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-border underline-offset-4"
        >
          Source edition ↗
        </a>
      </div>
      <ol className="mt-8 grid md:grid-cols-2 gap-x-10">
        {work.chapters.map((c) => (
          <li key={c.id} className="border-b border-border">
            <Link
              to="/library/$work/$chapter"
              params={{ work: work.slug, chapter: c.id }}
              className="flex justify-between items-baseline gap-4 py-5"
            >
              <span className="font-display text-base leading-relaxed">{c.title}</span>
              <span className="text-xs text-muted-foreground shrink-0">{c.count} ¶ →</span>
            </Link>
          </li>
        ))}
      </ol>
    </ReferencePage>
  );
}
