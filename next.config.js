// next.config.js (at project root)
const path = require("path");

const SITE_VERSION = process.env.NEXT_PUBLIC_SITE_VERSION || require("./site.version.js");
if (!["golden", "flight"].includes(SITE_VERSION)) {
  throw new Error(`Unknown site version "${SITE_VERSION}". Use "golden" or "flight".`);
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lets several builds of different versions run side by side.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  env: { NEXT_PUBLIC_SITE_VERSION: SITE_VERSION },
  // "#version/*" resolves to the active version, so the other never ships.
  webpack(config) {
    config.resolve.alias["#version"] = path.join(__dirname, "app/versions", SITE_VERSION);
    return config;
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  images: {
    // Let Next.js serve WebP/AVIF, resize per device, and lazy-load.
    // Site deploys to Vercel, which supports the built-in optimizer.
    unoptimized: false,
    formats: ["image/avif", "image/webp"],
    deviceSizes: [480, 640, 750, 1080, 1440, 1920],
    imageSizes: [48, 96, 256, 384],
    qualities: [60, 65, 70, 75],
    minimumCacheTTL: 60 * 60 * 24 * 365, // 1 year
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
  poweredByHeader: false,
  compress: true,
};

module.exports = nextConfig;
