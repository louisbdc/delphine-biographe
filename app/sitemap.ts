import { MetadataRoute } from "next";
import { articles } from "@/lib/articles";

type RouteConfig = {
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
};

// Date de la dernière vraie modification du contenu : à mettre à jour à chaque refonte de texte.
const LAST_MODIFIED = new Date("2026-12-13");

const ROUTES: RouteConfig[] = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/qui-suis-je", priority: 0.9, changeFrequency: "monthly" },
    { path: "/pour-quoi-faire", priority: 0.8, changeFrequency: "monthly" },
    { path: "/pour-qui", priority: 0.8, changeFrequency: "monthly" },
    { path: "/comment", priority: 0.8, changeFrequency: "monthly" },
    { path: "/combien", priority: 0.9, changeFrequency: "monthly" },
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
    const posts: MetadataRoute.Sitemap = articles.map(({ slug, datePublished }) => ({
        url: `${baseUrl}/conseils/${slug}`,
        lastModified: new Date(datePublished),
        changeFrequency: "yearly",
        priority: 0.6,
    }));
    return [...pages, ...posts];
}
