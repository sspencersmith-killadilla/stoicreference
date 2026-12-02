import { createFileRoute, Link } from "@tanstack/react-router";
import { RECEPTION, RECEPTION_CATEGORIES } from "@/data/reception";
import { ReferencePage } from "@/components/reference/ReferencePage";
import { referenceHead } from "@/lib/reference-seo";

export const Route = createFileRoute("/reception/")({
  validateSearch: (search: Record<string, unknown>): { category?: string } =>
    typeof search["category"] === "string" && search["category"] !== "all"
      ? { category: search["category"] }
      : {},
  head: () =>
    referenceHead(
      "Classical Reception & Modern Media",
      "Scholarly case studies of Stoic philosophy in literature, film, television and historical biography, each read against the primary texts.",
      "/reception",
    ),
  component: ReceptionIndex,
});

function ReceptionIndex() {
  const { category } = Route.useSearch();
  const active = RECEPTION_CATEGORIES.some((c) => c.id === category) ? category : "all";
  const studies =
    active === "all" ? RECEPTION : RECEPTION.filter((s) => s.categories.some((c) => c === active));
  return (
    <ReferencePage
      label="Classical Reception"
      title="Classical Reception & Modern Media"
      introduction="How Stoic philosophy has been read, quoted and practised outside the ancient schools. Each case study sets a modern work or life against the primary texts, and notes where the depiction departs from ancient doctrine."
    >
      <nav aria-label="Filter case studies" className="flex flex-wrap gap-2 mb-10">
        {RECEPTION_CATEGORIES.map((c) => (
          <Link
            key={c.id}
            to="/reception"
            search={c.id === "all" ? {} : { category: c.id }}
            aria-current={active === c.id ? "page" : undefined}
            className={`border px-3 py-1 text-xs transition-colors ${active === c.id ? "border-foreground text-ink" : "border-border text-muted-foreground hover:text-ink"}`}
          >
            {c.label}
          </Link>
        ))}
      </nav>
      {studies.length ? (
        <ul className="divide-y divide-border border-y border-border">
          {studies.map((s) => (
            <li key={s.slug} className="py-7 grid md:grid-cols-[200px_1fr] gap-3 md:gap-10">
              <p className="small-caps text-[10px] text-muted-foreground pt-1">
                {s.medium} · {s.year}
                <br />
                {s.type}
              </p>
              <div>
                <h2 className="font-display text-2xl">
                  <Link to="/reception/$slug" params={{ slug: s.slug }} className="hover:underline underline-offset-4 decoration-border">
                    {s.title}
                  </Link>
                </h2>
                <p className="text-sm text-muted-foreground mt-1">{s.creator}</p>
                <p className="mt-3 leading-relaxed max-w-2xl">{s.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted-foreground">No case studies in this category yet.</p>
      )}
      <p className="text-xs text-muted-foreground mt-10 max-w-2xl">
        Analyses are editorial essays. Quoted passages are exact excerpts from the public-domain
        translations in the Library and link to the paragraph they come from.
      </p>
    </ReferencePage>
  );
}
