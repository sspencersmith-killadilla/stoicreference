import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ANSWERS, getAnswer } from "@/data/answers";
import { LEXICON } from "@/data/lexicon";
import { getTheme } from "@/data/themes";
import { ReferencePage } from "@/components/reference/ReferencePage";
import { cardImageUrl } from "@/lib/share-cards";
import { ShareBar } from "@/components/share/ShareBar";
import { referenceHead } from "@/lib/reference-seo";
import { supportingQuotes } from "@/lib/answers";

const BASE = "https://askthestoics.org";

export const Route = createFileRoute("/answers/$slug")({
  loader: ({ params }) => {
    const answer = getAnswer(params.slug);
    if (!answer) throw notFound();
    return { answer, quotes: supportingQuotes(answer) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        ...referenceHead("Question not found", "Browse common questions about Stoicism.", "/answers"),
        meta: [{ title: "Question not found — The Stoic Reference" }, { name: "robots", content: "noindex" }],
      };
    }
    const { answer, quotes } = loaderData;
    const url = `${BASE}/answers/${answer.slug}`;
    return {
      ...referenceHead(answer.question, answer.answer, `/answers/${answer.slug}`, "article", cardImageUrl("answer", answer.slug)),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: answer.question,
            description: answer.answer,
            url,
            mainEntityOfPage: url,
            publisher: { "@type": "Organization", name: "The Stoic Reference", url: BASE },
            about: answer.concepts.map((c) => ({
              "@type": "DefinedTerm",
              name: LEXICON.find((t) => t.slug === c)?.title ?? c,
              url: `${BASE}/lexicon/${c}`,
            })),
            citation: quotes.map((q) => ({
              "@type": "Quotation",
              text: q.text,
              creator: { "@type": "Person", name: q.author },
              isPartOf: { "@type": "Book", name: q.work },
              ...(q.translator ? { translator: { "@type": "Person", name: q.translator } } : {}),
            })),
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
              { "@type": "ListItem", position: 2, name: "Questions", item: `${BASE}/answers` },
              { "@type": "ListItem", position: 3, name: answer.question, item: url },
            ],
          }),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <ReferencePage label="Questions" title="Question not found">
      <Link to="/answers" className="underline">Browse all questions</Link>
    </ReferencePage>
  ),
  errorComponent: () => (
    <ReferencePage label="Questions" title="This answer could not load">
      <Link to="/answers" className="underline">Browse all questions</Link>
    </ReferencePage>
  ),
  component: AnswerPage,
});

function AnswerPage() {
  const { answer, quotes } = Route.useLoaderData();
  const related = ANSWERS.filter(
    (x) => x.slug !== answer.slug && x.themes.some((t) => answer.themes.includes(t)),
  ).slice(0, 4);
  return (
    <ReferencePage label="Common question" title={answer.question}>
      <Link to="/answers" className="text-sm underline decoration-border underline-offset-4">
        ← All questions
      </Link>
      <div className="grid md:grid-cols-[2fr_1fr] gap-12 mt-10">
        <article className="space-y-8 text-base leading-relaxed">
          <section aria-labelledby="short-answer" className="border-l-2 border-ink pl-5">
            <h2 id="short-answer" className="small-caps text-[10px] mb-3">The short answer</h2>
            <p className="text-lg">{answer.answer}</p>
            <ShareBar
              title={answer.question}
              text={`${answer.question}\n\n${answer.answer}`}
              path={`/answers/${answer.slug}`}
            />
          </section>
          <section className="space-y-4">
            <h2 className="font-display text-2xl">In more detail</h2>
            {answer.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>
          {quotes.length > 0 && (
            <section className="border-t border-border pt-7">
              <h2 className="font-display text-2xl mb-5">From the sources</h2>
              <ul className="space-y-6">
                {quotes.map((q) => (
                  <li key={q.id}>
                    <blockquote className="font-display text-lg leading-snug">“{q.text}”</blockquote>
                    <p className="mt-2 text-sm text-muted-foreground">
                      <Link to="/q/$id" params={{ id: q.id }} className="underline decoration-border underline-offset-4">
                        {q.author}, {q.work} {q.section}
                      </Link>
                      {q.translator ? ` · trans. ${q.translator}` : ""}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <p className="text-xs text-muted-foreground border-t border-border pt-5">
            Summaries are editorial; quotations are from public-domain translations.{" "}
            <Link to="/sources" className="underline">About our sources</Link>.
          </p>
        </article>
        <aside className="space-y-10 text-sm">
          <div>
            <h2 className="small-caps text-[10px] mb-4">Key concepts</h2>
            <ul className="space-y-3">
              {answer.concepts.map((c) => {
                const term = LEXICON.find((t) => t.slug === c);
                return term ? (
                  <li key={c}>
                    <Link to="/lexicon/$term" params={{ term: c }} className="underline decoration-border underline-offset-4">
                      {term.title}
                    </Link>
                  </li>
                ) : null;
              })}
            </ul>
          </div>
          <div>
            <h2 className="small-caps text-[10px] mb-4">Themes</h2>
            <ul className="space-y-3">
              {answer.themes.map((t) => {
                const theme = getTheme(t);
                return theme ? (
                  <li key={t}>
                    <Link to="/themes/$slug" params={{ slug: t }} className="underline decoration-border underline-offset-4">
                      {theme.title}
                    </Link>
                  </li>
                ) : null;
              })}
            </ul>
          </div>
          {related.length > 0 && (
            <div>
              <h2 className="small-caps text-[10px] mb-4">Related questions</h2>
              <ul className="space-y-3">
                {related.map((x) => (
                  <li key={x.slug}>
                    <Link to="/answers/$slug" params={{ slug: x.slug }} className="underline decoration-border underline-offset-4">
                      {x.question}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </ReferencePage>
  );
}
