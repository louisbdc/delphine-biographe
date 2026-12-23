import { articles } from "@/lib/articles";
import { ROUTES } from "@/lib/routes";
import { SITE_URL } from "@/lib/schema";

export const dynamic = "force-static";

const line = (path: string, label: string, summary: string) => `- [${label}](${SITE_URL}${path}): ${summary}`;

// Les listes suivent le sitemap et lib/articles.tsx ; prix, zone et séances sont ceux de /tarif-biographe.
const CONTENT = `# Delphine de Lapeyrière, biographe familiale

> Biographe familiale à Versailles et en région parisienne. Elle recueille les souvenirs d’une personne au fil d’entretiens d’une heure et en fait un livre pour sa famille.

## Identité
- Nom : Delphine de Lapeyrière
- Métier : biographe familiale (écrivain biographe), formée à la Plume Académie d’Anne-Sylvie Pinel
- Zone : Versailles, Yvelines, Paris, Hauts-de-Seine ; ailleurs en France sur demande, ou en visio
- Téléphone : 06 19 42 66 86
- E-mail : delphine.biographe@gmail.com

## Tarif
- 55 € de l’heure. Une séance = 1 h d’entretien + 7 h d’écriture, soit 440 €, réglée en avance.
- Récit ciblé sur une période : une dizaine de séances, environ 4 400 €.
- Biographie complète : 15 à 20 séances, 6 600 € à 8 800 €.
- En plus : l’impression (environ 17 € à 22 € par livre) et les déplacements hors région parisienne.
- Le premier contact est gratuit et sans engagement.

## Pages
${ROUTES.map(({ path, label, summary }) => line(path, label, summary)).join("\n")}

## Articles
${articles.map(({ slug, title, description }) => line(`/conseils/${slug}`, title, description)).join("\n")}
`;

export function GET(): Response {
  return new Response(CONTENT, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
