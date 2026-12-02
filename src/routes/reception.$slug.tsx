import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { RECEPTION } from "@/data/reception";
import { LEXICON } from "@/data/lexicon";
import { LIBRARY } from "@/data/library-catalog";
import { ReferencePage } from "@/components/reference/ReferencePage";
import { CopyCitation } from "@/components/reference/CopyCitation";
import { referenceHead } from "@/lib/reference-seo";
import { cardImageUrl, SITE } from "@/lib/share-cards";

export const Route = createFileRoute("/reception/$slug")({
  loader: ({ params }) => {
    const s = RECEPTION.find((x) => x.slug === params.slug);
    if (!s) throw notFound();
    return s;
  },
  head: ({ loaderData: s }) => {
    if (!s)
      return {
        meta: [{ title: "Case study unavailable — The Stoic Reference" }, { name: "robots", content: "noindex" }],
      };
    const url = `${SITE}/reception/${s.slug}`;
    return {
      ...referenceHead(`${s.title}: Stoicism in ${s.medium.toLowerCase()}`, s.summary, `/reception/${s.slug}`, "article", cardImageUrl("reception", s.slug)),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: `${s.title} (${s.year}) and Stoic philosophy`,
            description: s.summary,
            url,
            datePublished: s.published,
            dateModified: s.reviewed,
            citation: s.sources.map((source) => source.url),
            image: cardImageUrl("reception", s.slug),
            author: { "@type": "Organization", name: "Ask the Stoics", url: SITE },
            publisher: { "@type": "Organization", name: "Ask the Stoics", url: SITE },
            about: { "@type": "CreativeWork", name: s.title, creator: s.creator },
            isPartOf: { "@type": "CollectionPage", name: "Classical Reception & Modern Media", url: `${SITE}/reception` },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE },
              { "@type": "ListItem", position: 2, name: "Classical Reception", item: `${SITE}/reception` },
              { "@type": "ListItem", position: 3, name: s.title, item: url },
            ],
          }),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <p>That case study isn’t in the collection.</p>
      <Link to="/reception" className="underline">← Classical Reception</Link>
    </div>
  ),
  errorComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <p>This case study could not be loaded.</p>
      <Link to="/reception" className="underline">← Classical Reception</Link>
    </div>
  ),
  component: StudyPage,
});

function StudyPage() {
  const s = Route.useLoaderData();
  return (
    <ReferencePage label={`Classical Reception · ${s.medium}`} title={s.title}>
      <div className="-mt-6 mb-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground border-y border-border py-4">
        <span>{s.medium}, {s.year}</span>
        <span>{s.creator}</span>
        <span className="border border-foreground/40 px-2 py-0.5 small-caps text-[10px] text-ink">{s.type}</span>
        <Link to="/reception" className="ml-auto underline decoration-border underline-offset-4">← All case studies</Link>
      </div>
      <article className="max-w-3xl space-y-12 text-base leading-relaxed">
        <p className="font-display text-xl leading-relaxed">{s.summary}</p>
        <section>
          <h2 className="font-display text-2xl mb-4"><span className="text-muted-foreground mr-2">I.</span>Context & Synopsis</h2>
          <div className="space-y-4">{s.context.map((p, i) => <p key={i}>{p}</p>)}</div>
        </section>
        <section className="border-t border-border pt-8">
          <h2 className="font-display text-2xl mb-4"><span className="text-muted-foreground mr-2">II.</span>Stoic Concepts at Play</h2>
          <ul className="flex flex-wrap gap-2 mb-5">
            {s.concepts.map((slug) => {
              const c = LEXICON.find((t) => t.slug === slug);
              return c ? (
                <li key={slug}>
                  <Link to="/lexicon/$term" params={{ term: slug }} className="inline-block border border-border px-3 py-1 text-xs hover:border-foreground hover:text-ink transition-colors">
                    {c.title} <span className="text-muted-foreground">· {slug === "memento-mori" ? `Latin: ${c.original}` : c.original}</span>
                  </Link>
                </li>
              ) : null;
            })}
          </ul>
          <div className="space-y-4">{s.analysis.map((p, i) => <p key={i}>{p}</p>)}</div>
        </section>
        <section className="border-t border-border pt-8">
          <h2 className="font-display text-2xl mb-6"><span className="text-muted-foreground mr-2">III.</span>Primary Text Parallels</h2>
          <div className="space-y-10">
            {s.parallels.map((p, i) => (
              <figure key={i}>
                <blockquote className="border-l-2 border-foreground pl-6 font-serif italic text-lg leading-[1.8]">“{p.text}”</blockquote>
                <figcaption className="pl-6 mt-3 text-sm">
                  <span className="text-ink">— {p.citation}</span>
                  <span className="block text-muted-foreground mt-1">Translation: {LIBRARY.find((w) => w.slug === p.work)?.translator}</span>
                  <span className="block text-muted-foreground mt-1">{p.note}</span>
                  <span className="mt-3 flex flex-wrap items-center gap-4">
                    <Link to="/library/$work/$chapter" params={{ work: p.work, chapter: p.chapter }} hash={`p-${p.paragraph}`} className="underline decoration-border underline-offset-4">
                      Read in Library →
                    </Link>
                    <CopyCitation parallel={p} />
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
        <aside aria-labelledby="divergence" className="border border-border bg-secondary/40 p-6 md:p-8">
          <p className="small-caps text-[10px] text-muted-foreground mb-2">IV. Philosophical Divergence · Capital-S vs. lowercase-s Stoicism</p>
          <h2 id="divergence" className="font-display text-2xl mb-4">{s.divergence.heading}</h2>
          <div className="space-y-4">{s.divergence.paragraphs.map((p, i) => <p key={i}>{p}</p>)}</div>
        </aside>
        <section className="border-t border-border pt-8" aria-labelledby="sources">
          <h2 id="sources" className="font-display text-2xl mb-5">Sources &amp; Editorial Notes</h2>
          <ol className="list-decimal pl-5 space-y-5 text-sm">
            {s.sources.map((source) => (
              <li key={source.url} className="pl-1">
                <a href={source.url} className="underline decoration-border underline-offset-4">{source.title}</a>
                <p className="text-muted-foreground mt-1">{source.locator}</p>
                <p className="mt-1">{source.note}</p>
              </li>
            ))}
          </ol>
        </section>
        <p className="text-xs text-muted-foreground border-t border-border pt-5">
          Editorial analysis by Ask the Stoics. Source review: {s.reviewed}. Historical claims and interpretations are distinguished above. Primary text parallels are exact excerpts from the credited Library editions, not necessarily the wording used by the modern work or figure; paragraph anchors refer to this site’s edition.
        </p>
      </article>
    </ReferencePage>
  );
}
