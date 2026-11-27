import type { Metadata } from "next";
import Workflow from "@/components/sections/Workflow";
import TechShowcase from "@/components/sections/TechShowcase";
import CTA from "@/components/sections/CTA";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About Kibozera — AI & Automation Engineering Studio",
  description:
    "Learn about Kibozera — an independent AI and automation engineering studio based in Tiruppur, Tamil Nadu, India. Discover our engineering philosophy, our 4-step workflow, and our real technology stack.",
  keywords: [
    "about Kibozera",
    "Kibozera studio",
    "AI engineering studio India",
    "automation studio Tamil Nadu",
    "Tiruppur AI studio",
    "local AI engineering",
    "OpenWA automation",
  ],
  alternates: {
    canonical: "https://www.kibozera.com/about",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.kibozera.com/about",
    title: "About Kibozera — AI & Automation Engineering Studio",
    description:
      "Kibozera is an independent AI and automation studio based in Tiruppur, Tamil Nadu, serving clients worldwide with clean, practical engineering.",
    siteName: "Kibozera",
    images: [
      {
        url: "/kz.png",
        width: 1200,
        height: 630,
        alt: "About Kibozera",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@kibozera",
    title: "About Kibozera — Engineering Studio in Tamil Nadu, India",
    description:
      "Independent AI and automation studio building local-first AI, custom agents, RAG pipelines, and WhatsApp automations.",
    images: ["/kz.png"],
  },
};

export default function AboutPage() {
  const breadcrumbJsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.kibozera.com" },
        { "@type": "ListItem", position: 2, name: "About", item: "https://www.kibozera.com/about" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "@id": "https://www.kibozera.com/about#webpage",
      url: "https://www.kibozera.com/about",
      name: "About Kibozera — AI & Automation Engineering Studio",
      description:
        "Kibozera is an independent AI and automation engineering studio based in Tiruppur, Tamil Nadu, India. We build private local AI setups, custom agents, RAG systems, and practical automations for clients worldwide.",
      isPartOf: { "@id": "https://www.kibozera.com/#website" },
      about: { "@id": "https://www.kibozera.com/#organization" },
      inLanguage: "en-IN",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="relative min-h-[90vh] overflow-hidden py-10 md:py-16 bg-[#050608]">
        {/* Header Banner — renders immediately with crisp visibility */}
        <div className="max-w-container-max mx-auto px-5 md:px-margin-desktop text-center mt-4 md:mt-8 mb-12 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-label-sm text-label-sm mb-3">
            ABOUT KIBOZERA
          </div>
          <h1 className="font-display-lg text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight text-white">
            About Kibozera
          </h1>
          <p className="font-body-md text-base md:text-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            An independent AI and automation engineering studio based in Tiruppur, Tamil Nadu, India, serving clients worldwide.
          </p>
        </div>

        {/* Engineering Philosophy Section */}
        <section className="max-w-4xl mx-auto px-5 md:px-margin-desktop mb-16 relative z-10">
          <div className="glass-card rounded-2xl p-6 md:p-10 border border-white/8">
            <h2 className="text-xl md:text-2xl font-bold text-white mb-4">
              Our Engineering Philosophy
            </h2>
            <div className="space-y-4 text-sm md:text-base text-on-surface-variant leading-relaxed">
              <p>
                We founded Kibozera around a simple premise: <strong className="text-white">listen before automating</strong>. Too many businesses are sold bloated, complex SaaS subscriptions or generic AI hype that creates more friction than it removes.
              </p>
              <p>
                Instead, we sit down with you, audit your manual operational workflows, and identify the smallest, highest-impact automation to build first. Whether that means a self-hosted WhatsApp customer bot on OpenWA, a headless Playwright script to eliminate repetitive web-portal data entry, a private local LLM running on your own hardware, or a clean Next.js website—we build practical, dependable software with zero unnecessary recurring overhead.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/8 mt-6">
                <div>
                  <h3 className="font-bold text-white text-sm mb-1">Local &amp; Private</h3>
                  <p className="text-xs text-on-surface-variant leading-normal">
                    We deploy on-premise or dedicated instances whenever data confidentiality or token costs matter.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm mb-1">Battle-Tested Tools</h3>
                  <p className="text-xs text-on-surface-variant leading-normal">
                    We choose proven frameworks like OpenWA, Playwright, Python, and Next.js over short-lived hype.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm mb-1">Honest Scoping</h3>
                  <p className="text-xs text-on-surface-variant leading-normal">
                    If a workflow doesn&apos;t need an AI model, we don&apos;t force one. Plain scripts often win.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process and Tech Stack — clean, non-duplicated flow */}
        <div className="relative z-10 space-y-0">
          <Workflow />
          <TechShowcase />
        </div>

        <CTA />
      </div>
    </>
  );
}
