<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

<!-- LOVABLE:END -->

- Keep the favicon as a self-contained SVG derived from the site's existing identity glyph, linked in the root head, so it stays crisp at browser-tab sizes without font dependencies.
- Keep canonical text in edition-credited, per-work JSON files loaded on demand; the separate catalog prevents all full texts entering every page bundle.
- Keep personal notes, practice drafts, bookmarks, and progress in a versioned browser-only notebook with explicit export/import; this avoids transmitting private reflection to the Ask service.
- Use a shared UTC calendar and sourced passage collection for the homepage, daily reader, and RSS so daily selections stay consistent.
- Link quote citations to available edition chapters, labeling them as cited context rather than asserting exact wording across translations.
- Present lost-Stoic volumes (Zeno, Cleanthes, Chrysippus, Panaetius, Posidonius) as ancient testimony in a later author's words, with the reporting author and translator credited; no complete works survive.
- Each /answers page opens with a self-contained quotable summary and pulls supporting quotes from the shared corpus by theme; this keeps AI-citable answers sourced without hand-maintained quote IDs.
- Page link-preview images come from one data-driven route (/api/public/og/$kind/$slug) resolved by src/lib/share-cards.ts, so preview text cannot be forged via query strings and new page types need only a resolver case.
- Shareable quote images are drawn client-side on canvas (src/lib/quote-image.ts); no server work or storage per share.
- Substack has no public share-intent URL: the Substack button copies a ready note and opens Substack Notes.
- Keep Greek reading annotations in a browser-safe, chapter-scoped concept registry, separate from canonical text; opt-in popovers mark at most five distinct concepts once per chapter and identify conceptual rather than word-aligned equivalence to avoid false translation claims and reader clutter.
- Reception case studies live in src/data/reception.ts; parallels are verbatim library excerpts with paragraph anchors (enforced by test), and library/lexicon "Referenced in" drawers derive from that data so no reverse links are hand-maintained.
- Reception studies carry source locators and review dates; visible and copied translation credits derive from the library catalog so essays cannot silently drift to another edition.
