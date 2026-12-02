export type ShareChannel = "x" | "threads" | "bluesky" | "whatsapp" | "linkedin" | "facebook";

const e = encodeURIComponent;

/** Intent URLs for each network. `url` may be empty for passages without a permalink. */
export function shareLink(channel: ShareChannel, text: string, url: string): string {
  const withUrl = url ? `${text}\n\n${url}` : text;
  switch (channel) {
    case "x":
      return `https://twitter.com/intent/tweet?text=${e(text)}${url ? `&url=${e(url)}` : ""}`;
    case "threads":
      return `https://www.threads.net/intent/post?text=${e(withUrl)}`;
    case "bluesky":
      return `https://bsky.app/intent/compose?text=${e(withUrl)}`;
    case "whatsapp":
      return `https://wa.me/?text=${e(withUrl)}`;
    case "linkedin":
      return `https://www.linkedin.com/sharing/share-offsite/?url=${e(url || "https://askthestoics.org/")}`;
    case "facebook":
      return `https://www.facebook.com/sharer/sharer.php?u=${e(url || "https://askthestoics.org/")}`;
  }
}

/** Substack has no public share-intent URL: we copy a ready-to-paste note and open Notes. */
export const SUBSTACK_NOTES_URL = "https://substack.com/notes";

export function substackNote(text: string, url: string): string {
  return url ? `${text}\n\n${url}` : text;
}

/** Bluesky and X count characters; keep shared text within the stricter 300-char Bluesky limit. */
export function fitForPost(text: string, url: string, limit = 300): string {
  const room = limit - (url ? url.length + 2 : 0);
  return text.length <= room ? text : `${text.slice(0, Math.max(0, room - 1)).trimEnd()}…`;
}
