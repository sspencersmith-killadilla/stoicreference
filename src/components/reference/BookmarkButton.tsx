import { Bookmark, BookmarkCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNotebook, toggleSaved } from "@/lib/notebook";
export function BookmarkButton({ id }: { id: string }) {
  const { data, ready, error, update } = useNotebook();
  const saved = data.saved.includes(id);
  return (
    <span className="inline-flex items-center gap-2">
      <Button
        variant="ghost"
        size="icon"
        disabled={!ready}
        aria-label={saved ? "Remove bookmark" : "Bookmark passage"}
        aria-pressed={saved}
        title={saved ? "Remove bookmark" : "Bookmark passage"}
        onClick={() => update((d) => ({ ...d, saved: toggleSaved(d.saved, id) }))}
      >
        {saved ? <BookmarkCheck /> : <Bookmark />}
      </Button>
      {error && (
        <span role="alert" className="text-xs text-destructive">
          {error}
        </span>
      )}
    </span>
  );
}
