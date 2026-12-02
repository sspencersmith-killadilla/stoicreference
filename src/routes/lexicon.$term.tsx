import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { LEXICON } from "@/data/lexicon";
import { ReferencePage, SourceLink } from "@/components/reference/ReferencePage";
import { cardImageUrl } from "@/lib/share-cards";
import { referenceHead } from "@/lib/reference-seo";
import { ReferencedIn } from "@/components/reference/ReferencedIn";
import { receptionFor } from "@/data/reception";
export const Route = createFileRoute("/lexicon/$term")({
  loader: ({ params }) => {
    const concept = LEXICON.find((t) => t.slug === params.term);
    if (!concept) throw notFound();
    return concept;
  },
  head: ({ loaderData }) => ({
    ...referenceHead(
      loaderData?.title ?? "Concept unavailable",
      loaderData?.definition ?? "Explore the Stoic lexicon.",
      `/lexicon/${loaderData?.slug ?? ""}`,
      "article",
      loaderData ? cardImageUrl("lexicon", loaderData.slug) : undefined,
    ),
    scripts: loaderData
      ? [
          {
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "DefinedTerm",
              name: loaderData.title,
              description: loaderData.definition,
              inDefinedTermSet: "https://askthestoics.org/lexicon",
              url: `https://askthestoics.org/lexicon/${loaderData.slug}`,
            }),
          },
        ]
      : [],
  }),
  component: ConceptPage,
});
function ConceptPage() {
  const t = Route.useLoaderData();
  return (
    <ReferencePage
      label={`${t.category} · ${t.original}`}
      title={t.title}
      introduction={t.definition}
    >
      <Link to="/lexicon" className="text-sm underline decoration-border underline-offset-4">
        ← All concepts
      </Link>
      <div className="grid md:grid-cols-[2fr_1fr] gap-12 mt-10">
        <article className="space-y-9 text-base leading-relaxed">
          <section>
            <h2 className="font-display text-2xl mb-4">What it means</h2>
            <p>{t.explanation}</p>
          </section>
          <section className="border-t border-border pt-7">
            <h2 className="font-display text-2xl mb-4">A distinction worth keeping</h2>
            <p>{t.misconception}</p>
          </section>
          <section className="border-t border-border pt-7">
            <h2 className="font-display text-2xl mb-4">In ordinary life</h2>
            <p>{t.example}</p>
          </section>
          <p className="text-xs text-muted-foreground border-t border-border pt-5">
            Definitions and examples are editorial summaries, not ancient quotations. Source
            chapters provide context rather than word-for-word definitions.
          </p>
          <ReferencedIn studies={receptionFor.concept(t.slug)} />
        </article>
        <aside>
          <h2 className="small-caps text-[10px] mb-4">Primary-source reading</h2>
          <ul className="space-y-4 text-sm">
            {t.sources.map((s) => (
              <li key={`${s.work}-${s.chapter}`}>
                <SourceLink work={s.work} chapter={s.chapter}>
                  {s.label} →
                </SourceLink>
              </li>
            ))}
          </ul>
          <h2 className="small-caps text-[10px] mt-10 mb-4">Related concepts</h2>
          <ul className="space-y-3 text-sm">
            {t.related.map((slug) => {
              const related = LEXICON.find((c) => c.slug === slug);
              return related ? (
                <li key={slug}>
                  <Link
                    to="/lexicon/$term"
                    params={{ term: slug }}
                    className="underline decoration-border underline-offset-4"
                  >
                    {related.title}
                  </Link>
                </li>
              ) : null;
            })}
          </ul>
          <Link
            to="/practice"
            className="inline-block mt-10 text-sm underline decoration-border underline-offset-4"
          >
            Put it into practice →
          </Link>
        </aside>
      </div>
    </ReferencePage>
  );
}
