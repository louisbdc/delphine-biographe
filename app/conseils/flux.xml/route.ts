import { articles } from "@/lib/articles";
import { SITE_URL } from "@/lib/schema";

export const dynamic = "force-static";

const escapeXml = (value: string): string =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Flux RSS des conseils, du plus récent au plus ancien.
export function GET(): Response {
  const items = [...articles]
    .sort((a, b) => b.datePublished.localeCompare(a.datePublished))
    .map(({ slug, title, description, datePublished }) => {
      const url = `${SITE_URL}/conseils/${slug}`;
      return `<item><title>${escapeXml(title)}</title><link>${url}</link><guid>${url}</guid><description>${escapeXml(description)}</description><pubDate>${new Date(datePublished).toUTCString()}</pubDate></item>`;
    })
    .join("\n");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>Conseils de Delphine de Lapeyrière, biographe familiale</title>
<link>${SITE_URL}/conseils</link>
<atom:link href="${SITE_URL}/conseils/flux.xml" rel="self" type="application/rss+xml"/>
<description>Recueillir les souvenirs de ses proches, écrire sa biographie, transmettre son histoire.</description>
<language>fr-FR</language>
${items}
</channel></rss>
`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } },
  );
}
