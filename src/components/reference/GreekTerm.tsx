import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import type { GreekAnnotation } from "@/lib/greek-annotations";

export function GreekTerm({ text, term }: { text: string; term: GreekAnnotation }) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="link"
          aria-label={`${text}: Greek term and meaning`}
          className="inline h-auto whitespace-normal rounded-none p-0 align-baseline font-[inherit] text-[length:inherit] font-normal leading-[inherit] text-foreground underline decoration-dotted decoration-muted-foreground/60 underline-offset-4 hover:decoration-foreground"
        >
          {text}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 max-w-[calc(100vw-2rem)] font-sans" sideOffset={8} collisionPadding={16} aria-label={term.english}>
        <h2 className="text-base font-medium">{term.english}</h2>
        <p className="mt-2 text-xl"><span lang="grc">{term.greek}</span> <span className="text-sm italic text-muted-foreground">· {term.transliteration}</span></p>
        <p className="mt-3 text-sm leading-relaxed">{term.definition}</p>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">Conceptual cross-reference, not a word-for-word identification of the original. English translations and Greek forms vary.</p>
        <div className="mt-4 border-t border-border pt-3 space-y-2">
          {term.lexicon && <Link to="/lexicon/$term" params={{ term: term.slug }} className="block text-sm underline decoration-border underline-offset-4">Full definition →</Link>}
          {term.sources.slice(0, 2).map((source) => (
            <Link key={`${source.work}:${source.chapter}`} to="/library/$work/$chapter" params={{ work: source.work, chapter: source.chapter }} className="block text-xs text-muted-foreground underline decoration-border underline-offset-4">Cited context: {source.label}</Link>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}