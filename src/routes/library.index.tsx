import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { LIBRARY } from "@/data/library-catalog";
import { ReferencePage } from "@/components/reference/ReferencePage";
import { referenceHead } from "@/lib/reference-seo";
import { useNotebook } from "@/lib/notebook";
import { Search, ArrowUpRight } from "lucide-react";
export const Route = createFileRoute("/library/")({
  head: () =>
    referenceHead(
      "The Canonical Library",
      "Read complete public-domain works by Marcus Aurelius, Epictetus, and Seneca, with chapter navigation, source credits, and reading progress.",
      "/library",
    ),
  component: LibraryIndex,
});
function LibraryIndex() {
  const [query, setQuery] = useState("");
  const { data } = useNotebook();
  const works = LIBRARY.filter((w) =>
    `${w.title} ${w.author}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <ReferencePage
      label="Primary sources · 16 complete works"
      title="The Canonical Library"
      introduction="Read the arguments around the quotations. These historical translations preserve the authors’ words, with the vocabulary and assumptions of their editions."
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10 border-y border-border py-5">
        <p className="text-sm text-muted-foreground">
          806 chapters · 3 authors · Public-domain reading editions
        </p>
        <label className="flex items-center gap-3 border-b border-border pb-2">
          <Search size={16} aria-hidden />
          <input
            aria-label="Find a work or author"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find a work or author"
            className="bg-transparent outline-none text-sm w-full sm:w-56"
          />
        </label>
      </div>
      {works.length === 0 && (
        <p role="status" className="py-10">
          No works match “{query}”.
        </p>
      )}
      <ul className="divide-y divide-border">
        {works.map((w) => (
          <li key={w.slug} className="grid md:grid-cols-[1fr_2fr] gap-4 py-7">
            <div>
              <p className="small-caps text-[10px] text-muted-foreground mb-3">{w.author}</p>
              <Link
                to="/library/$work"
                params={{ work: w.slug }}
                className="font-display text-xl md:text-2xl hover:underline decoration-border underline-offset-4"
              >
                {w.title}
              </Link>
              <p className="text-xs text-muted-foreground mt-3">
                {w.chapters.length} chapters · {w.translator}
              </p>
            </div>
            <div>
              <p className="text-sm leading-relaxed text-muted-foreground max-w-xl">
                {w.description}
              </p>
              <div className="flex flex-wrap gap-6 mt-4 text-sm">
                <Link
                  to="/library/$work"
                  params={{ work: w.slug }}
                  className="underline underline-offset-4 decoration-border"
                >
                  Contents →
                </Link>
                {data.reader[w.slug] && (
                  <Link
                    to="/library/$work/$chapter"
                    params={{ work: w.slug, chapter: data.reader[w.slug] ?? "1" }}
                    className="underline underline-offset-4 decoration-border"
                  >
                    Continue reading →
                  </Link>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
      <section className="mt-12 border-t border-border pt-8">
        <h2 className="font-display text-2xl mb-4">Musonius Rufus: archival edition</h2>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
          The surviving lectures and fragments are available in Cora E. Lutz’s 1947 edition. The
          scan is linked here rather than presented as an unchecked transcription.
        </p>
        <a
          href="https://archive.org/details/MUSONIUSRUFUSSTOICFRAGMENTS"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm mt-4 underline decoration-border underline-offset-4"
        >
          Read the archival edition <ArrowUpRight size={15} />
        </a>
      </section>
      <section className="mt-12 border-t border-border pt-8 max-w-3xl">
        <h2 className="font-display text-2xl mb-4">A note on translations</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Long’s “in our power,” Gummere’s moral vocabulary, and Stewart’s Victorian prose can
          differ from contemporary translations. A quote elsewhere on this site may use another
          translator or an excerpted wording. Chapter links identify the cited location, not a
          guarantee of identical wording. Enchiridion follows Long’s 52-section numbering; many
          editions use 53.
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground mt-4">
          The reading texts were transcribed from Project Gutenberg and Standard Ebooks editions,
          with numbered reading paragraphs and editorial footnote markers omitted. The source
          editions retain their notes. Their historical claims are not medical advice or
          endorsements of ancient social hierarchies.
        </p>
      </section>
    </ReferencePage>
  );
}
