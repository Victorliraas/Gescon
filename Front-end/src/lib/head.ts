export const pageHead = (title: string, description: string) => ({
    meta: [
      { title: `${title} — Gescon` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Gescon` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  });
  