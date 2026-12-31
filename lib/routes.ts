import type { MetadataRoute } from "next";

interface SiteRoute {
  path: string;
  label: string;
  summary: string; // une ligne, reprise dans llms.txt
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  lastModified: string; // dernier vrai changement de texte, AAAA-MM-JJ
}

// Pages du site hors articles : source unique du sitemap et de llms.txt.
export const ROUTES: SiteRoute[] = [
  {
    path: "/",
    label: "Accueil",
    summary: "Présentation, étapes, tarif, avis et prise de rendez-vous",
    priority: 1.0,
    changeFrequency: "weekly",
    lastModified: "2026-12-24",
  },
  {
    path: "/qui-suis-je",
    label: "Qui suis-je ?",
    summary: "Parcours, formation, extraits de biographies écrites",
    priority: 0.9,
    changeFrequency: "monthly",
    lastModified: "2026-12-24",
  },
  {
    path: "/pourquoi-ecrire-ses-memoires",
    label: "Pourquoi écrire ses mémoires",
    summary: "Quatre raisons d’écrire et de transmettre son histoire",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-12-24",
  },
  {
    path: "/offrir-une-biographie",
    label: "Offrir une biographie",
    summary: "Préparer ce cadeau pour un parent ou un grand-parent, questions fréquentes",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-12-24",
  },
  {
    path: "/faire-ecrire-sa-biographie",
    label: "Faire écrire sa biographie",
    summary: "Les étapes, du premier café au livre imprimé",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-12-24",
  },
  {
    path: "/tarif-biographe",
    label: "Tarif d’un écrivain biographe",
    summary: "Prix d’une séance, budgets selon le projet, ce qui fait varier le devis",
    priority: 0.9,
    changeFrequency: "monthly",
    lastModified: "2026-12-31",
  },
  {
    path: "/exemple-biographie-familiale",
    label: "Exemples de biographies familiales",
    summary: "Trois extraits de livres écrits à partir d’entretiens",
    priority: 0.9,
    changeFrequency: "monthly",
    lastModified: "2026-12-24",
  },
  {
    path: "/biographe-versailles-yvelines",
    label: "Biographe à Versailles et dans les Yvelines",
    summary: "Zone d’intervention, entretiens à domicile, tarif",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-12-24",
  },
  {
    path: "/biographe-paris",
    label: "Biographe à Paris et dans les Hauts-de-Seine",
    summary: "Rencontre, entretiens à domicile, tarif",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-12-24",
  },
  {
    path: "/biographe-a-distance",
    label: "Biographe à distance",
    summary: "Entretiens en visio partout en France, déroulement et tarif",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-12-31",
  },
  {
    path: "/avis",
    label: "Avis",
    summary: "Témoignages de clients et de leurs proches",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-12-24",
  },
  {
    path: "/contact",
    label: "Contact",
    summary: "Prendre rendez-vous par téléphone, e-mail ou formulaire",
    priority: 0.7,
    changeFrequency: "yearly",
    lastModified: "2026-12-24",
  },
  {
    path: "/conseils",
    label: "Conseils",
    summary: "Articles pour écrire et transmettre son histoire",
    priority: 0.6,
    changeFrequency: "weekly",
    lastModified: "2026-12-31",
  },
];
