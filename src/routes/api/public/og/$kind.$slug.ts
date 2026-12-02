import { createFileRoute } from "@tanstack/react-router";
import { resolveCard } from "@/lib/share-cards";
import { renderCard } from "@/lib/og-card.server";

export const Route = createFileRoute("/api/public/og/$kind/$slug")({
  server: {
    handlers: {
      GET: async ({ params, request }) => {
        const card = resolveCard(params.kind, decodeURIComponent(params.slug));
        if (!card) return new Response("Not found", { status: 404 });
        return renderCard(card, request);
      },
    },
  },
});
