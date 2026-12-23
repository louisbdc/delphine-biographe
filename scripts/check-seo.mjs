// Contrôle SEO du site construit : `npm run build && npm run check:seo`.
// Vérifie canoniques, titres et H1 uniques, liens internes valides et maillage minimal dans le contenu.
import { readFileSync, existsSync } from "node:fs";

const BASE = "https://www.biographedelphinedelapeyriere.fr";
const OUT = ".next/server/app";
const MIN_INBOUND = 3;

const sitemap = readFileSync(`${OUT}/sitemap.xml.body`, "utf8");
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url.replace(BASE, "") || "/");
const errors = [];
const inbound = new Map(paths.map((path) => [path, new Set()]));
const seen = { title: new Map(), description: new Map(), h1: new Map() };

const text = (html) => html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

for (const path of paths) {
  const file = `${OUT}${path === "/" ? "/index" : path}.html`;
  if (!existsSync(file)) {
    errors.push(`${path} : dans le sitemap mais non construite`);
    continue;
  }
  const html = readFileSync(file, "utf8");

  const canonicals = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map(([, href]) => href);
  const expected = path === "/" ? BASE : `${BASE}${path}`;
  if (canonicals.length !== 1 || canonicals[0].replace(/\/$/, "") !== expected) {
    errors.push(`${path} : canonique ${JSON.stringify(canonicals)}, attendu ${expected}`);
  }
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) errors.push(`${path} : noindex dans le sitemap`);

  // Le compilateur JSX supprime parfois l'espace après une balise : « Plume Académied'Anne ».
  const glued = html.replace(/<script[\s\S]*?<\/script>/g, "").match(/[^<>]*<\/(?:a|strong|em|cite|time)>[A-Za-zÀ-ÿ][^<]{0,15}/);
  if (glued) errors.push(`${path} : espace manquante « ${text(glued[0])} »`);

  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map(([, inner]) => text(inner));
  if (h1s.length !== 1) errors.push(`${path} : ${h1s.length} H1`);
  const values = {
    title: html.match(/<title>([^<]*)<\/title>/)?.[1],
    description: html.match(/<meta name="description" content="([^"]*)"/)?.[1],
    h1: h1s[0],
  };
  for (const [kind, value] of Object.entries(values)) {
    if (!value) errors.push(`${path} : ${kind} manquant`);
    else if (seen[kind].has(value)) errors.push(`${path} : même ${kind} que ${seen[kind].get(value)}`);
    else seen[kind].set(value, path);
  }

  // Contenu seul : le menu et le pied de page sont identiques partout.
  const body = html.replace(/<nav class="sticky[\s\S]*?<\/nav>/, "").replace(/<footer[\s\S]*?<\/footer>/, "");
  const ids = new Set([...html.matchAll(/ id="([^"]+)"/g)].map(([, id]) => id));
  for (const [, href] of body.matchAll(/<a [^>]*?href="([^"]+)"/g)) {
    if (href.startsWith("#") && !ids.has(href.slice(1))) errors.push(`${path} : ancre absente ${href}`);
    if (!href.startsWith("/")) continue;
    const target = href.split("#")[0];
    if (!inbound.has(target)) errors.push(`${path} : lien vers ${href}, absent du sitemap`);
    else if (target !== path) inbound.get(target).add(path);
  }
}

for (const [path, sources] of inbound) {
  console.log(`${String(sources.size).padStart(3)} pages mènent à ${path}`);
  if (path !== "/" && sources.size < MIN_INBOUND) errors.push(`${path} : ${sources.size} page(s) entrante(s), minimum ${MIN_INBOUND}`);
}

if (errors.length > 0) {
  console.error(`\n${errors.length} problème(s) :\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(`\n${paths.length} pages contrôlées, aucun problème.`);
