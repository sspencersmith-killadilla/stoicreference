import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { LEXICON } from "@/data/lexicon";
import { ReferencePage } from "@/components/reference/ReferencePage";
import { referenceHead } from "@/lib/reference-seo";
export const Route = createFileRoute("/lexicon/")({
  head: () =>
    referenceHead(
      "The Stoic Lexicon",
      "Explore Stoic concepts, Greek terms, the four virtues, and common misconceptions, with primary-source references and practical examples.",
      "/lexicon",
    ),
  component: LexiconIndex,
});
function LexiconIndex() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const terms = LEXICON.filter(
    (t) =>
      (category === "All" || category === t.category) &&
      `${t.title} ${t.original} ${t.definition}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <ReferencePage
      label="Terms, distinctions & ideas"
      title="The Stoic Lexicon"
      introduction="Precise language matters. Explore the concepts behind the quotations, including where modern shorthand differs from ancient philosophy."
    >
      <div className="grid sm:grid-cols-[1fr_220px] gap-6 border-y border-border py-5 mb-8">
        <input
          aria-label="Search the lexicon"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Find a concept or Greek term"
          className="bg-transparent border-b border-border pb-2 outline-none text-sm"
        />
        <select
          aria-label="Concept category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="bg-background border border-border px-3 py-2 text-sm"
        >
          <option>All</option>
          {Array.from(new Set(LEXICON.map((t) => t.category))).map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      <p role="status" className="text-xs text-muted-foreground mb-6">
        {terms.length} concepts
      </p>
      <ul className="grid md:grid-cols-2 gap-x-12">
        {terms.map((t) => (
          <li key={t.slug} className="border-b border-border py-6">
            <Link to="/lexicon/$term" params={{ term: t.slug }} className="block group">
              <p className="small-caps text-[9px] text-muted-foreground mb-2">{t.category}</p>
              <h2 className="font-display text-xl group-hover:underline decoration-border underline-offset-4">
                {t.title} <span className="text-muted-foreground text-sm">→</span>
              </h2>
              <p className="text-xs text-muted-foreground mt-2">{t.original}</p>
              <p className="text-sm leading-relaxed mt-3 text-muted-foreground">{t.definition}</p>
            </Link>
          </li>
        ))}
      </ul>
      {terms.length === 0 && (
        <p className="py-8">No concepts match. Try another term or category.</p>
      )}
    </ReferencePage>
  );
}
