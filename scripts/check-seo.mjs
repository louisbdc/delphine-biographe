// Contrôle SEO du site construit : `npm run build && npm run check:seo`.
// Vérifie canoniques, titres et H1 uniques, longueurs, alt des images, JSON-LD, liens internes et maillage minimal.
import { readFileSync, existsSync } from "node:fs";

const BASE = "https://www.biographedelphinedelapeyriere.fr";
const OUT = ".next/server/app";
const MIN_INBOUND = 3;
// Pages liées mais volontairement hors du sitemap.
const UNLISTED = ["/mentions-legales"];
// Au-delà, Google coupe le texte dans ses résultats.
const LENGTHS = { title: [20, 65], description: [70, 165] };

const sitemap = readFileSync(`${OUT}/sitemap.xml.body`, "utf8");
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url.replace(BASE, "") || "/");
const errors = [];
const inbound = new Map(paths.map((path) => [path, new Set()]));
const seen = { title: new Map(), description: new Map(), h1: new Map() };

const text = (html) => html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const decode = (value) => value.replace(/&(?:#x27|quot|amp|lt|gt);/g, "x"); // une entité = un caractère affiché

// Texte lu par le visiteur, title et description compris ; chaque balise devient un saut de ligne.
const visibleText = (html) =>
  html
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(?!title|meta name="description")[^>]+>/g, "\n")
    .replace(/&#x27;/g, "'");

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

  // Typographie française, dans le texte visible, le title et la description.
  const visible = visibleText(html);
  const straight = visible.match(/.{0,20}\p{L}'.{0,15}/u);
  if (straight) errors.push(`${path} : apostrophe droite « ${straight[0].trim()} »`);
  const breakable = visible.match(/.{0,20}(?:\S [;:!?»]|« )(?=[\s"<]|\S).{0,15}/u);
  if (breakable) errors.push(`${path} : espace sécable « ${breakable[0].trim()} »`);
  const amount = visible.match(/.{0,20}\d €/u);
  if (amount) errors.push(`${path} : espace sécable avant € « ${amount[0].trim()} »`);

  // Registre soutenu : « nous » ou « vous », jamais « on » (« l’on » reste permis).
  // Les avis, extraits et citations (blockquote, cartes d'extraits) gardent les mots de leurs auteurs.
  const ownText = visibleText(html.replace(/<(blockquote|button)\b[\s\S]*?<\/\1>/g, ""));
  const familiar = ownText.match(/.{0,25}(?<!l’)(?<!\p{L})on(?!\p{L}).{0,20}/iu);
  if (familiar) errors.push(`${path} : « on » familier « ${familiar[0].trim()} »`);

  const unelided = ownText.match(/.{0,20}(?<![\p{L}-])(?:que|de|je|ne|se|le|la) (?:offrir|écrire|un|une|il|elle|ils|elles|est|a|ai|en|y)(?!\p{L}).{0,15}/iu);
  if (unelided) errors.push(`${path} : élision manquante « ${unelided[0].trim()} »`);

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

    const [min, max] = LENGTHS[kind] ?? [0, Infinity];
    const { length } = decode(value ?? "");
    if (value && (length < min || length > max)) errors.push(`${path} : ${kind} de ${length} caractères, attendu ${min} à ${max}`);
  }

  const shareImages = [...html.matchAll(/<meta (?:property="og:image"|name="twitter:image") content="([^"]+)"/g)].map(([, url]) => url);
  if (shareImages.length < 2) errors.push(`${path} : image de partage manquante`);
  for (const url of shareImages) {
    const local = url.slice(BASE.length);
    if (!url.startsWith(`${BASE}/`) || !(existsSync(`public${local}`) || existsSync(`${OUT}${local}.body`))) errors.push(`${path} : image de partage introuvable ${url}`);
  }

  // Aucune image décorative sur ce site : toutes portent une description.
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="[^"]+"/.test(tag)) errors.push(`${path} : image sans alt ${tag.match(/src="([^"]*)"/)?.[1] ?? tag}`);
  }

  for (const [, json] of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(json);
      if (data["@context"] !== "https://schema.org" || !(data["@type"] || data["@graph"])) {
        errors.push(`${path} : JSON-LD sans @context ou @type`);
      }
    } catch (error) {
      errors.push(`${path} : JSON-LD illisible (${error.message})`);
    }
  }

  // Contenu seul : le menu et le pied de page sont identiques partout.
  const body = html.replace(/<nav class="sticky[\s\S]*?<\/nav>/, "").replace(/<footer[\s\S]*?<\/footer>/, "");
  const ids = new Set([...html.matchAll(/ id="([^"]+)"/g)].map(([, id]) => id));
  for (const [, href] of body.matchAll(/<a [^>]*?href="([^"]+)"/g)) {
    if (href.startsWith("#") && !ids.has(href.slice(1))) errors.push(`${path} : ancre absente ${href}`);
    if (!href.startsWith("/")) continue;
    const target = href.split("#")[0];
    if (UNLISTED.includes(target) && existsSync(`${OUT}${target}.html`)) continue;
    if (!inbound.has(target)) errors.push(`${path} : lien vers ${href}, absent du sitemap`);
    else if (target !== path) inbound.get(target).add(path);
  }
}

const llms = readFileSync(`${OUT}/llms.txt.body`, "utf8");
for (const path of paths) {
  if (!llms.includes(`](${BASE}${path})`)) errors.push(`${path} : absente de llms.txt`);
}

// Cannibalisation : chaque page a sa ligne dans la carte des mots-clés, et aucun mot-clé n'y figure deux fois.
const owners = new Map();
const mapped = new Set();
for (const [, path, main, variants] of readFileSync("docs/seo-mots-cles.md", "utf8").matchAll(/^\| `(\/[^`]*)` \|(.*?)\|(.*?)\|$/gm)) {
  mapped.add(path);
  // Les consignes (« **Pas** de ville… ») suivent un point : seul ce qui précède est une liste de mots-clés.
  const keywords = `${main},${variants.split(/\. |\*\*/)[0]}`.replace(/\([^)]*\)/g, "").split(",");
  for (const raw of keywords) {
    const keyword = raw.trim().toLowerCase().replace(/’/g, "'");
    if (!keyword || keyword === "—") continue;
    const owner = owners.get(keyword);
    if (owner && owner !== path) errors.push(`${path} : mot-clé « ${keyword} » déjà réservé par ${owner}`);
    owners.set(keyword, path);
  }
}
for (const path of paths) if (!mapped.has(path)) errors.push(`${path} : absente de docs/seo-mots-cles.md`);

for (const [path, sources] of inbound) {
  console.log(`${String(sources.size).padStart(3)} pages mènent à ${path}`);
  if (path !== "/" && sources.size < MIN_INBOUND) errors.push(`${path} : ${sources.size} page(s) entrante(s), minimum ${MIN_INBOUND}`);
}

if (errors.length > 0) {
  console.error(`\n${errors.length} problème(s) :\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(`\n${paths.length} pages contrôlées, aucun problème.`);
