import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        // General search & indexing bots: allow all public routes, disallow API
        userAgent: "*",
        allow: ["/", "/about", "/services", "/contact", "/guides", "/privacy", "/terms"],
        disallow: ["/api/"],
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: "/api/",
      },
      {
        userAgent: "Bingbot",
        allow: "/",
        disallow: "/api/",
      },
      {
        // OpenAI Search & Answer Engine
        userAgent: "OAI-SearchBot",
        allow: "/",
        disallow: "/api/",
      },
      {
        // Perplexity AI search crawler
        userAgent: "PerplexityBot",
        allow: "/",
        disallow: "/api/",
      },
      {
        // Anthropic Claude search bot
        userAgent: "ClaudeBot",
        allow: "/",
        disallow: "/api/",
      },
    ],
    sitemap: "https://www.kibozera.com/sitemap.xml",
    host: "https://www.kibozera.com",
  };
}
