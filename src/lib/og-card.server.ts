import { createElement as h, type ReactNode } from "react";
import type { CardContent } from "./share-cards";

type FontEntry = { name: string; data: ArrayBuffer; weight?: 400 | 500 | 600 | 700; style?: "normal" | "italic" };
let cachedFonts: FontEntry[] | null = null;

export async function loadOgFonts(request: Request): Promise<FontEntry[]> {
  if (cachedFonts) return cachedFonts;
  const origin = new URL(request.url).origin;
  const f = (path: string) =>
    fetch(`${origin}${path}`).then((r) => {
      if (!r.ok) throw new Error(`font fetch failed: ${path} ${r.status}`);
      return r.arrayBuffer();
    });
  const [a, b, c, d] = await Promise.all([
    f("/fonts/Inter-Regular.woff"),
    f("/fonts/Inter-SemiBold.woff"),
    f("/fonts/CormorantGaramond-Medium.woff"),
    f("/fonts/CormorantGaramond-MediumItalic.woff"),
  ]);
  cachedFonts = [
    { name: "Inter", data: a, weight: 400, style: "normal" },
    { name: "Inter", data: b, weight: 600, style: "normal" },
    { name: "Cormorant", data: c, weight: 500, style: "normal" },
    { name: "Cormorant", data: d, weight: 500, style: "italic" },
  ];
  return cachedFonts;
}

export const FALLBACK_OG =
  "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/479b7464-bd65-4a2b-b212-fb4d19586c84";

function cardTree(c: CardContent): ReactNode {
  const titleSize = c.title.length <= 40 ? 64 : c.title.length <= 80 ? 52 : 42;
  const bodySize = c.body.length <= 160 ? 34 : c.body.length <= 260 ? 29 : 25;
  return h(
    "div",
    { style: { display: "flex", flexDirection: "column", width: "100%", height: "100%", background: "#FAF8F4", padding: "64px 88px", fontFamily: "Inter", color: "#1A1A1A" } },
    h(
      "div",
      { style: { display: "flex", justifyContent: "space-between", fontSize: 18, letterSpacing: "0.22em", textTransform: "uppercase", color: "#6B6B6B" } },
      h("span", null, c.kicker),
      h("span", { style: { display: "flex", alignItems: "center", gap: 10 } }, h("span", { style: { width: 8, height: 8, background: "#1E40AF", borderRadius: 9999 } }), "askthestoics.org"),
    ),
    h(
      "div",
      { style: { display: "flex", flexDirection: "column", flex: 1, justifyContent: "center" } },
      h("div", { style: { display: "flex", fontFamily: "Cormorant", fontSize: titleSize, lineHeight: 1.08, color: "#1A1A1A" } }, c.title),
      h(
        "div",
        { style: { display: "flex", marginTop: 24, fontFamily: c.quote ? "Cormorant" : "Inter", fontStyle: c.quote ? "italic" : "normal", fontSize: c.quote ? bodySize + 4 : bodySize, lineHeight: 1.35, color: "#3A3A3A", maxWidth: 1010 } },
        c.quote ? `\u201C${c.body}\u201D` : c.body,
      ),
    ),
    h("div", { style: { display: "flex", borderTop: "1px solid rgba(0,0,0,0.12)", paddingTop: 20, fontSize: 20, color: "#6B6B6B" } }, c.footer),
  );
}

export async function renderCard(c: CardContent, request: Request): Promise<Response> {
  try {
    // Hidden from Vite's SSR scanner; workers-og's wasm only loads on the production worker.
    const pkg = "workers-og";
    const { ImageResponse } = await import(/* @vite-ignore */ pkg);
    return new ImageResponse(cardTree(c), {
      width: 1200,
      height: 630,
      fonts: await loadOgFonts(request),
      headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800" },
    });
  } catch (err) {
    console.error("og render failed", err);
    return Response.redirect(FALLBACK_OG, 302);
  }
}
