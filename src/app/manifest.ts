import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kibozera — Software, Web Design & AI Automation",
    short_name: "Kibozera",
    description:
      "Kibozera is a software, UI/UX web design, and AI & automations company building full-stack platforms, operational portals, and private AI assistants.",
    start_url: "/",
    display: "standalone",
    background_color: "#0C0C0C",
    theme_color: "#DAFF01",
    orientation: "portrait-primary",
    scope: "/",
    lang: "en",
    categories: ["business", "productivity", "technology"],
    icons: [
      {
        src: "/kz.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/kz.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
