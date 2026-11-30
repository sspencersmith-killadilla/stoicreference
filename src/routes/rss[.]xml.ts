import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { dailyRss, utcDate } from "@/lib/daily";
export const Route = createFileRoute("/rss.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(dailyRss(utcDate()), {
          headers: {
            "Content-Type": "application/rss+xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        }),
    },
  },
});
