import { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { ROUTES } from "@/lib/routes";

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
