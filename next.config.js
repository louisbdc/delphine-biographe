/** @type {import('next').NextConfig} */

const ONE_YEAR = 60 * 60 * 24 * 365;

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: ONE_YEAR,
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
