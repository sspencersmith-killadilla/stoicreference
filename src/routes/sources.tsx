import { createFileRoute, Link } from "@tanstack/react-router";
import { LIBRARY } from "@/data/library-catalog";
import { ReferencePage } from "@/components/reference/ReferencePage";
import { referenceHead } from "@/lib/reference-seo";
export const Route = createFileRoute("/sources")({
  head: () =>
    referenceHead(
      "About Our Sources & Methods",
      "Which translations The Stoic Reference uses, how quotations are cited, how fragments of the lost Stoics are presented, and where AI assistance is involved.",
      "/sources",
    ),
  component: SourcesPage,
});
function SourcesPage() {
  return (
    <ReferencePage
      label="Editions, citations & methods"
      title="About our sources"
      introduction="Every quotation on this site comes from a named, public-domain English translation of an ancient text. This page explains which editions we use and how to read our citations."
    >
      <div className="grid md:grid-cols-[2fr_1fr] gap-12">
        <article className="space-y-8 text-base leading-relaxed">
          <section>
            <h2 className="font-display text-2xl mb-3">How citations work</h2>
            <p>
              Quotations name the author, the work and the book, letter or section. Where we hold
              the full text, the citation links to the chapter in our library so you can read the
              surrounding context. Translations differ in wording and numbering, so a linked chapter
              is cited context, not a claim that every edition uses the same words.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl mb-3">The lost Stoics</h2>
            <p>
              No complete work survives from Zeno, Cleanthes (apart from the Hymn to Zeus),
              Chrysippus, Panaetius or Posidonius. Their library volumes collect ancient testimony
              in a later writer's words, chiefly Diogenes Laërtius and Cicero, with the reporting
              author and translator credited.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl mb-3">Editorial content and AI</h2>
            <p>
              Lexicon definitions, question summaries and theme introductions are editorial
              summaries, not ancient quotations. The <Link to="/ask" className="underline">Ask</Link>{" "}
              feature uses AI to choose relevant passages and write a short interpretation. Please
              check the cited source before quoting an interpretation.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl mb-3">Scanned texts</h2>
            <p>
              Some older translations were digitised from scans of printed books and cleaned up for
              page numbers and scanning errors. Small slips may remain; corrections are welcome.
            </p>
          </section>
        </article>
        <aside>
          <h2 className="small-caps text-[10px] mb-4">Editions in the library</h2>
          <ul className="space-y-3 text-sm">
            {LIBRARY.map((w) => (
              <li key={w.slug}>
                <Link to="/library/$work" params={{ work: w.slug }} className="underline decoration-border underline-offset-4">
                  {w.title}
                </Link>
                <span className="text-muted-foreground"> · {w.author}, trans. {w.translator}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </ReferencePage>
  );
}
