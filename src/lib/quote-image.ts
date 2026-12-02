export type QuoteImageInput = { text: string; author: string; source: string };
export type ImageFormat = "square" | "story";

const SIZES: Record<ImageFormat, [number, number]> = { square: [1080, 1080], story: [1080, 1920] };

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

/** Draws a typeset quote card in the browser and returns a PNG blob. */
export async function renderQuoteImage(q: QuoteImageInput, format: ImageFormat): Promise<Blob> {
  const [W, H] = SIZES[format];
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");
  const serif = '"Libre Baskerville", Georgia, serif';
  const sans = '"IBM Plex Sans", system-ui, sans-serif';
  try {
    await Promise.all([
      document.fonts.load(`italic 40px "Libre Baskerville"`),
      document.fonts.load(`600 28px "IBM Plex Sans"`),
    ]);
  } catch {
    /* fall back to system fonts */
  }
  ctx.fillStyle = "#FAF8F4";
  ctx.fillRect(0, 0, W, H);
  const pad = 96;
  ctx.fillStyle = "#1E40AF";
  ctx.fillRect(pad, pad, 56, 4);

  // Pick the largest font size at which the quote fits the available height.
  const maxText = H - pad * 2 - 300;
  let size = format === "story" ? 64 : 56;
  let lines: string[] = [];
  for (; size >= 26; size -= 2) {
    ctx.font = `italic ${size}px ${serif}`;
    lines = wrap(ctx, `\u201C${q.text}\u201D`, W - pad * 2);
    if (lines.length * size * 1.45 <= maxText) break;
  }
  const lh = size * 1.45;
  const blockH = lines.length * lh;
  let y = (H - blockH) / 2 - 40 + size;
  ctx.fillStyle = "#1A1A1A";
  ctx.font = `italic ${size}px ${serif}`;
  for (const l of lines) {
    ctx.fillText(l, pad, y);
    y += lh;
  }
  y += 40;
  ctx.font = `600 34px ${sans}`;
  ctx.fillText(q.author, pad, y);
  ctx.font = `400 26px ${sans}`;
  ctx.fillStyle = "#6B6B6B";
  for (const l of wrap(ctx, q.source, W - pad * 2).slice(0, 2)) {
    y += 40;
    ctx.fillText(l, pad, y);
  }
  ctx.font = `500 24px ${sans}`;
  ctx.fillStyle = "#6B6B6B";
  ctx.fillText("ASKTHESTOICS.ORG", pad, H - pad);
  return new Promise((res, rej) => canvas.toBlob((b) => (b ? res(b) : rej(new Error("Export failed"))), "image/png"));
}

/** Shares the image as a file where the device supports it (phones), otherwise downloads it. */
export async function deliverImage(blob: Blob, filename: string, title: string) {
  const file = new File([blob], filename, { type: "image/png" });
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
  if (nav.canShare?.({ files: [file] }) && window.matchMedia("(pointer: coarse)").matches) {
    try {
      await nav.share({ files: [file], title });
      return;
    } catch {
      /* cancelled — fall through to download */
    }
  }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
