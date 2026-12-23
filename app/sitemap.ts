import { MetadataRoute } from "next";
import { articles } from "@/lib/articles";

type RouteConfig = {
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    lastModified: string; // dernier vrai changement de texte, AAAA-MM-JJ
};

const ROUTES: RouteConfig[] = [
    { path: "/", priority: 1.0, changeFrequency: "weekly", lastModified: "2026-12-23" },
    { path: "/qui-suis-je", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-23" },
    { path: "/pourquoi-ecrire-ses-memoires", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-23" },
    { path: "/offrir-une-biographie", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-23" },
    { path: "/faire-ecrire-sa-biographie", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-23" },
    { path: "/tarif-biographe", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-23" },
    { path: "/exemple-biographie-familiale", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-23" },
    { path: "/biographe-versailles-yvelines", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-23" },
    { path: "/biographe-paris", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-23" },
    { path: "/avis", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-17" },
    { path: "/contact", priority: 0.7, changeFrequency: "yearly", lastModified: "2026-12-17" },
    { path: "/conseils", priority: 0.6, changeFrequency: "weekly", lastModified: "2026-12-23" },
];

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://www.biographedelphinedelapeyriere.fr";

    const pages: MetadataRoute.Sitemap = ROUTES.map(({ path, priority, changeFrequency, lastModified }) => ({
        url: path === "/" ? `${baseUrl}/` : `${baseUrl}${path}`,
        lastModified: new Date(lastModified),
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
