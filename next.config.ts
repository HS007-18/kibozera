import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Baseline strict CSP for static / API responses; HTML pages receive per-request nonce CSP from src/proxy.ts
const staticCsp = [
  "default-src 'self'",
  `script-src 'self' https://challenges.cloudflare.com${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob:",
  "connect-src 'self' https://challenges.cloudflare.com",
  "frame-src 'self' https://challenges.cloudflare.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  compress: true,
  devIndicators: false,
  poweredByHeader: false,
  generateEtags: true,

  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [375, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 86400,
    dangerouslyAllowSVG: false,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
          },
          { key: "Content-Security-Policy", value: staticCsp },
        ],
      },
      {
        source: "/(.*\\.(?:png|jpg|jpeg|webp|avif|svg|ico|gif))",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/(sitemap.xml|robots.txt|llms.txt|llms-full.txt)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },

  async redirects() {
    return [
      // Enforce apex canonical domain https://kibozera.com
      {
        source: "/(.*)",
        has: [{ type: "host", value: "www.kibozera.com" }],
        destination: "https://kibozera.com/:path*",
        statusCode: 301,
      },
      // Legacy route 301 redirects to preserve equity and prevent 404s
      { source: "/about", destination: "/#process", statusCode: 301 },
      { source: "/contact", destination: "/#contact", statusCode: 301 },
      { source: "/guides", destination: "/#process", statusCode: 301 },
      { source: "/guides/:slug*", destination: "/#process", statusCode: 301 },
      { source: "/services", destination: "/#services", statusCode: 301 },
      { source: "/services/:slug*", destination: "/#services", statusCode: 301 },
      { source: "/solutions/:slug*", destination: "/#services", statusCode: 301 },
      { source: "/industries/:slug*", destination: "/#services", statusCode: 301 },
      { source: "/technologies/:slug*", destination: "/#services", statusCode: 301 },
      { source: "/locations/:slug*", destination: "/#services", statusCode: 301 },
      { source: "/products", destination: "/#products", statusCode: 301 },
      { source: "/kiboexam", destination: "/#products", statusCode: 301 },
    ];
  },
};

export default nextConfig;
