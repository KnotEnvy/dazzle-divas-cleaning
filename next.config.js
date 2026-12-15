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
  async rewrites() {
    return {
      beforeFiles: [
        // Markdown versions of pages (app/md, built from the facts module).
        { source: "/index.md", destination: "/md" },
        { source: "/:slug.md", destination: "/md/:slug" },
        { source: "/:section/:slug.md", destination: "/md/:section/:slug" },
        // Agent discovery files, served by route handlers.
        { source: "/.well-known/ard.json", destination: "/api/agent/ai-catalog" },
        { source: "/.well-known/ai-catalog.json", destination: "/api/agent/ai-catalog" },
        // Old draft path still checked by some scanners; same card, no old fields.
        { source: "/.well-known/mcp/server-card.json", destination: "/mcp/server-card" },
      ],
    };
  },
  async headers() {
    const { MARKDOWN_PATHS, markdownUrl } = await import("./app/lib/markdown-negotiation.mjs");
    const { SITE_URL } = await import("./app/lib/business-facts-core.mjs");
    // The Chrome WebMCP origin trial token, when one is registered.
    const originTrial = process.env.WEBMCP_OT_TOKEN
      ? [{ source: "/:path*", headers: [{ key: "Origin-Trial", value: process.env.WEBMCP_OT_TOKEN }] }]
      : [];
    const home = '</llms.txt>; rel="describedby"; type="text/plain", ' +
      '</.well-known/ard.json>; rel="ard"; type="application/ai-catalog+json", ';
    return [
      ...originTrial,
      // Pages with a Markdown version: advertise it. proxy.js serves Markdown
      // at the same URL when asked for it. Next replaces this Vary on HTML
      // responses, so only Markdown responses list Accept (see proxy.js and
      // docs/agents.md). The Link header also reaches negotiated Markdown
      // responses, so it carries the canonical HTML URL too.
      ...MARKDOWN_PATHS.map((path) => ({
        source: path,
        headers: [
          { key: "Vary", value: "Accept" },
          {
            key: "Link",
            value:
              `<${SITE_URL}${path === "/" ? "/" : path}>; rel="canonical", ${path === "/" ? home : ""}` +
              `<${markdownUrl(path)}>; rel="alternate"; type="text/markdown"`,
          },
        ],
      })),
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
