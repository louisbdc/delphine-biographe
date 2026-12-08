import { MetadataRoute } from "next";

// Robots des moteurs de réponse IA autorisés explicitement : on veut être cité par ChatGPT, Perplexity, Claude, Gemini.
const AI_BOTS = [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "PerplexityBot",
    "ClaudeBot",
    "Claude-SearchBot",
    "Google-Extended",
];

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            { userAgent: "*", allow: "/" },
            { userAgent: AI_BOTS, allow: "/" },
        ],
        sitemap: "https://www.biographedelphinedelapeyriere.fr/sitemap.xml",
    };
}
