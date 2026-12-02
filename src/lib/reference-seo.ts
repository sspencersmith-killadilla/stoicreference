export function referenceHead(title: string, description: string, path: string, type = "website") {
  const fullTitle = `${title} — The Stoic Reference`;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: `https://askthestoics.org${path}` },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: fullTitle },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: `https://askthestoics.org${path}` }],
  };
}
