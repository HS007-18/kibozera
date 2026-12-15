import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kibozera — Software & AI Engineering",
    short_name: "Kibozera",
    description:
      "Kibozera engineers custom websites, full-stack applications, operational portals, and private AI assistants, alongside our Question Paper Generator and COE Portal.",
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
