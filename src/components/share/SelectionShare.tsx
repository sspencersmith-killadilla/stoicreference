import { useEffect, useRef, useState, type ReactNode } from "react";
import { Copy, Download } from "lucide-react";
import { shareLink, substackNote, SUBSTACK_NOTES_URL, fitForPost } from "@/lib/share-links";
import { deliverImage, renderQuoteImage } from "@/lib/quote-image";

type Props = {
  children: ReactNode;
  author: string;
  /** Citation such as "Meditations · Book IV, trans. Long". */
  citation: string;
  path: string;
};

/** Shows a small share menu above text the reader highlights inside its children. */
export function SelectionShare({ children, author, citation, path }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [sel, setSel] = useState<{ text: string; x: number; y: number; anchor: string } | null>(null);
  const [done, setDone] = useState<string | null>(null);

  useEffect(() => {
    function onUp() {
      const s = window.getSelection();
      const root = ref.current;
      const text = s?.toString().replace(/\s+/g, " ").trim() ?? "";
      if (!s || !root || s.rangeCount === 0 || text.length < 12 || !root.contains(s.anchorNode)) {
        setSel(null);
        return;
      }
      const rect = s.getRangeAt(0).getBoundingClientRect();
      const box = root.getBoundingClientRect();
      const para = (s.anchorNode?.parentElement?.closest("[id^='p-']") as HTMLElement | null)?.id ?? "";
      setSel({ text: text.slice(0, 600), x: rect.left + rect.width / 2 - box.left, y: rect.top - box.top, anchor: para });
      setDone(null);
    }
    document.addEventListener("mouseup", onUp);
    document.addEventListener("touchend", onUp);
    return () => {
      document.removeEventListener("mouseup", onUp);
      document.removeEventListener("touchend", onUp);
    };
  }, []);

  const url = sel ? `https://askthestoics.org${path}${sel.anchor ? `#${sel.anchor}` : ""}` : "";
  const quoted = sel ? `"${sel.text}"\n— ${author}, ${citation}` : "";
  const btn = "inline-flex items-center gap-1 px-2 py-1 text-[11px] hover:bg-background/15 rounded-sm";
  const keep = (e: React.MouseEvent) => e.preventDefault();

  async function copy(msg: string, value = `${quoted}\n${url}`) {
    await navigator.clipboard.writeText(value).catch(() => undefined);
    setDone(msg);
  }

  return (
    <div ref={ref} className="relative">
      {children}
      {sel && (
        <div
          role="toolbar"
          aria-label="Share highlighted passage"
          onMouseDown={keep}
          onMouseUp={(e) => e.stopPropagation()}
          className="absolute z-30 -translate-x-1/2 -translate-y-full -mt-2 flex flex-nowrap whitespace-nowrap items-center gap-0.5 bg-foreground text-background font-sans shadow-md rounded-sm px-1 py-1 max-w-[92vw]"
          style={{ left: sel.x, top: sel.y - 8 }}
        >
          {done ? (
            <span className="px-2 py-1 text-[11px]">{done}</span>
          ) : (
            <>
              <button type="button" className={btn} onClick={() => copy("Copied with citation")}>
                <Copy className="h-3 w-3" /> Copy
              </button>
              <a className={btn} target="_blank" rel="noopener noreferrer" href={shareLink("x", fitForPost(quoted, url, 280), url)}>X</a>
              <a className={btn} target="_blank" rel="noopener noreferrer" href={shareLink("threads", fitForPost(quoted, url), url)}>Threads</a>
              <a className={btn} target="_blank" rel="noopener noreferrer" href={shareLink("bluesky", fitForPost(quoted, url), url)}>Bluesky</a>
              <a className={btn} target="_blank" rel="noopener noreferrer" href={shareLink("whatsapp", quoted, url)}>WhatsApp</a>
              <button
                type="button"
                className={btn}
                onClick={async () => {
                  await copy("Copied — paste into Substack", substackNote(quoted, url));
                  window.open(SUBSTACK_NOTES_URL, "_blank", "noopener,noreferrer");
                }}
              >
                Substack
              </button>
              <button
                type="button"
                className={btn}
                onClick={async () => {
                  const blob = await renderQuoteImage({ text: sel.text, author, source: citation }, "square");
                  await deliverImage(blob, "stoic-passage.png", author);
                  setDone("Image ready");
                }}
              >
                <Download className="h-3 w-3" /> Image
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
