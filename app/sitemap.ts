import { MetadataRoute } from "next";
import { articles } from "@/lib/articles";

type RouteConfig = {
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
};

// Date de la dernière vraie modification du contenu : à mettre à jour à chaque refonte de texte.
const LAST_MODIFIED = new Date("2026-12-17");

const ROUTES: RouteConfig[] = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/qui-suis-je", priority: 0.9, changeFrequency: "monthly" },
    { path: "/pourquoi-ecrire-ses-memoires", priority: 0.8, changeFrequency: "monthly" },
    { path: "/offrir-une-biographie", priority: 0.8, changeFrequency: "monthly" },
    { path: "/faire-ecrire-sa-biographie", priority: 0.8, changeFrequency: "monthly" },
    { path: "/tarif-biographe", priority: 0.9, changeFrequency: "monthly" },
    { path: "/biographe-versailles-yvelines", priority: 0.8, changeFrequency: "monthly" },
    { path: "/avis", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
    { path: "/conseils", priority: 0.6, changeFrequency: "weekly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://www.biographedelphinedelapeyriere.fr";

    const pages: MetadataRoute.Sitemap = ROUTES.map(({ path, priority, changeFrequency }) => ({
        url: path === "/" ? `${baseUrl}/` : `${baseUrl}${path}`,
        lastModified: LAST_MODIFIED,
        changeFrequency,
        priority,
    }));
    const posts: MetadataRoute.Sitemap = articles.map(({ slug, datePublished, dateModified }) => ({
        url: `${baseUrl}/conseils/${slug}`,
        lastModified: new Date(dateModified ?? datePublished),
        changeFrequency: "yearly",
        priority: 0.6,
    }));
    return [...pages, ...posts];
}
