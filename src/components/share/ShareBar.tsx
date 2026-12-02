import { useState } from "react";
import { Check, Copy, Download, Link as LinkIcon, Share2 } from "lucide-react";
import { fitForPost, shareLink, substackNote, SUBSTACK_NOTES_URL, type ShareChannel } from "@/lib/share-links";
import { deliverImage, renderQuoteImage, type ImageFormat, type QuoteImageInput } from "@/lib/quote-image";

type Props = {
  title: string;
  /** Text placed in the post. */
  text: string;
  /** Site path for the link, e.g. /answers/foo. Omit for passages without a page. */
  path?: string;
  /** Longer text for "Copy" (defaults to text). */
  copyText?: string;
  /** When set, offers "Save image" for feeds and stories. */
  image?: QuoteImageInput;
  className?: string;
};

const CHANNELS: { id: ShareChannel; label: string }[] = [
  { id: "x", label: "X" },
  { id: "threads", label: "Threads" },
  { id: "bluesky", label: "Bluesky" },
  { id: "whatsapp", label: "WhatsApp" },
  { id: "linkedin", label: "LinkedIn" },
  { id: "facebook", label: "Facebook" },
];

const item = "inline-flex items-center gap-1.5 small-caps text-[10px] text-foreground/70 hover:text-ink cursor-pointer";

export function ShareBar({ title, text, path, copyText, image, className }: Props) {
  const [status, setStatus] = useState<string | null>(null);
  const url = path ? `https://askthestoics.org${path}` : "";

  function flash(msg: string) {
    setStatus(msg);
    setTimeout(() => setStatus((s) => (s === msg ? null : s)), 2400);
  }
  async function copy(value: string, msg: string) {
    try {
      await navigator.clipboard.writeText(value);
      flash(msg);
    } catch {
      flash("Copy failed");
    }
  }
  async function native() {
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url: url || undefined });
      } catch {
        /* cancelled */
      }
    } else copy(substackNote(copyText ?? text, url), "Copied");
  }
  async function substack() {
    await copy(substackNote(copyText ?? text, url), "Copied — paste it into your Substack note");
    window.open(SUBSTACK_NOTES_URL, "_blank", "noopener,noreferrer");
  }
  async function save(format: ImageFormat) {
    if (!image) return;
    try {
      const blob = await renderQuoteImage(image, format);
      const name = `${image.author.toLowerCase().replace(/[^a-z]+/g, "-")}-${format}.png`;
      await deliverImage(blob, name, title);
      flash("Image ready");
    } catch {
      flash("Could not create image");
    }
  }

  const postText = fitForPost(text, url);
  return (
    <div className={className ?? "mt-6"}>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className="small-caps text-[10px] text-foreground/50">Share</span>
        <button type="button" onClick={native} className={`md:hidden ${item}`} aria-label="Share">
          <Share2 className="h-3.5 w-3.5" /> Share
        </button>
        {CHANNELS.map((c) => (
          <a
            key={c.id}
            href={shareLink(c.id, c.id === "x" ? fitForPost(text, url, 280) : postText, url)}
            target="_blank"
            rel="noopener noreferrer"
            className={item}
            aria-label={`Share on ${c.label}`}
          >
            {c.label}
          </a>
        ))}
        <button type="button" onClick={substack} className={item} aria-label="Share on Substack">
          Substack
        </button>
        <button type="button" onClick={() => copy(copyText ?? text, "Copied")} className={item}>
          <Copy className="h-3.5 w-3.5" /> Copy text
        </button>
        {url && (
          <button type="button" onClick={() => copy(url, "Link copied")} className={item}>
            <LinkIcon className="h-3.5 w-3.5" /> Copy link
          </button>
        )}
        {image && (
          <>
            <button type="button" onClick={() => save("square")} className={item} aria-label="Save square image">
              <Download className="h-3.5 w-3.5" /> Image
            </button>
            <button type="button" onClick={() => save("story")} className={item} aria-label="Save story image">
              <Download className="h-3.5 w-3.5" /> Story
            </button>
          </>
        )}
      </div>
      <p role="status" aria-live="polite" className="text-[11px] text-muted-foreground mt-2 min-h-4">
        {status && (
          <span className="inline-flex items-center gap-1">
            <Check className="h-3 w-3" /> {status}
          </span>
        )}
      </p>
    </div>
  );
}
