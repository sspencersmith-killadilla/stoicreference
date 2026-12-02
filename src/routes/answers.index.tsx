import { createFileRoute, Link } from "@tanstack/react-router";
import { ANSWERS } from "@/data/answers";
import { ReferencePage } from "@/components/reference/ReferencePage";
import { referenceHead } from "@/lib/reference-seo";
export const Route = createFileRoute("/answers/")({
  head: () => ({
    ...referenceHead(
      "Common Questions About Stoicism",
      "Clear, sourced answers to the most common questions about Stoicism: anger, anxiety, death, the four virtues, the dichotomy of control, and where to start reading.",
      "/answers",
    ),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Common questions about Stoicism",
          itemListElement: ANSWERS.map((x, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: x.question,
            url: `https://askthestoics.org/answers/${x.slug}`,
          })),
        }),
      },
    ],
  }),
  component: AnswersIndex,
});
function AnswersIndex() {
  return (
    <ReferencePage
      label="Short answers, primary sources"
      title="Questions about Stoicism"
      introduction="Each answer opens with a direct summary, then points to the ancient texts so you can read the context for yourself."
    >
      <ul className="grid md:grid-cols-2 gap-x-12 border-t border-border">
        {ANSWERS.map((x) => (
          <li key={x.slug} className="border-b border-border py-5">
            <Link to="/answers/$slug" params={{ slug: x.slug }} className="group block">
              <h2 className="font-display text-xl group-hover:text-ink">{x.question}</h2>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{x.answer}</p>
            </Link>
          </li>
        ))}
      </ul>
    </ReferencePage>
  );
}
