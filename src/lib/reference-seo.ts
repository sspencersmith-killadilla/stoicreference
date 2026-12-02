export function shareImageMeta(image: string, alt: string) {
  return [
    { property: "og:image", content: image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: alt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: image },
  ];
}

export function referenceHead(
  title: string,
  description: string,
  path: string,
  type = "website",
  image?: string,
) {
  const fullTitle = `${title} — The Stoic Reference`;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: `https://askthestoics.org${path}` },
      ...(image ? shareImageMeta(image, title) : [{ name: "twitter:card", content: "summary" }]),
      { name: "twitter:title", content: fullTitle },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: `https://askthestoics.org${path}` }],
  };
}
