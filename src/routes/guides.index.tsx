import { createFileRoute, Link } from "@tanstack/react-router";
import { GUIDES } from "@/data/guides";
import { ReferencePage } from "@/components/reference/ReferencePage";
import { referenceHead } from "@/lib/reference-seo";
import { useNotebook } from "@/lib/notebook";
export const Route = createFileRoute("/guides/")({
  head: () =>
    referenceHead(
      "Stoic Reading Paths",
      "Begin with a 14-day Stoicism primer, or follow primary-source reading guides on grief, leadership, anxiety, and illness.",
      "/guides",
    ),
  component: GuideIndex,
});
function GuideIndex() {
  const { data } = useNotebook();
  return (
    <ReferencePage
      label="A way through the sources"
      title="Reading Paths"
      introduction="Read with a question, not just a highlighter. Each path pairs primary texts with context and a reflection to carry into ordinary life."
    >
      <ul className="border-y border-border divide-y divide-border">
        {GUIDES.map((g) => {
          const count = g.steps.filter((_, i) => data.completed.includes(`${g.slug}:${i}`)).length;
          return (
            <li key={g.slug}>
              <Link
                to="/guides/$slug"
                params={{ slug: g.slug }}
                className="grid md:grid-cols-[1fr_2fr] gap-5 py-9 group"
              >
                <div>
                  <p className="small-caps text-[10px] text-muted-foreground mb-3">{g.audience}</p>
                  <h2 className="font-display text-2xl group-hover:underline decoration-border underline-offset-4">
                    {g.title}
                  </h2>
                  <p className="text-xs text-muted-foreground mt-4">
                    {g.steps.length} readings {count > 0 ? `· ${count} completed` : ""}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">
                    {g.description}
                  </p>
                  <span className="inline-block mt-5 text-sm underline decoration-border underline-offset-4">
                    {count ? "Continue" : "Begin"} →
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </ReferencePage>
  );
}
