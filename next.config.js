/** @type {import('next').NextConfig} */

const ONE_YEAR = 60 * 60 * 24 * 365;

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "base-uri 'self'; object-src 'none'; frame-ancestors 'self'" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: ONE_YEAR,
  },
  // Anciennes adresses → adresses porteuses du mot-clé (redirection permanente 308).
  async redirects() {
    return [
      // Adresse de production Vercel → domaine principal. Les aperçus de branche ont un autre nom d'hôte.
      {
        source: "/:path*",
        has: [{ type: "host", value: "delphine-biographe\\.vercel\\.app" }],
        destination: "https://www.biographedelphinedelapeyriere.fr/:path*",
        permanent: true,
      },
      { source: "/combien", destination: "/tarif-biographe", permanent: true },
      { source: "/comment", destination: "/faire-ecrire-sa-biographie", permanent: true },
      { source: "/pour-qui", destination: "/offrir-une-biographie", permanent: true },
      { source: "/pour-quoi-faire", destination: "/pourquoi-ecrire-ses-memoires", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // Les images de public/ ne changent pas de nom : cache navigateur long.
        // shortcut: si une image est remplacée sous le même nom, la renommer pour casser le cache.
        source: "/:file*.(jpg|jpeg|png|webp|avif|svg)",
        headers: [{ key: "Cache-Control", value: `public, max-age=${ONE_YEAR}, immutable` }],
      },
    ];
  },
};

module.exports = nextConfig;
