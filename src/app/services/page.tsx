import type { Metadata } from "next";
import CoreCapabilities from "@/components/sections/CoreCapabilities";
import CTA from "@/components/sections/CTA";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "What We Build — 5 Core Engineering Disciplines | Kibozera",
  description:
    "Explore Kibozera's 5 core disciplines: AI agents & local AI infrastructure, RAG systems, OpenWA WhatsApp & Playwright automation, AI support chatbots, and fast websites.",
  keywords: [
    "Kibozera services",
    "AI agents",
    "local AI infrastructure",
    "RAG systems India",
    "OpenWA WhatsApp automation",
    "Playwright automation",
    "AI support chatbots",
    "website design and hosting",
    "custom AI engineering India",
  ],
  alternates: {
    canonical: "https://www.kibozera.com/services",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.kibozera.com/services",
    title: "What We Build — 5 Core Engineering Disciplines | Kibozera",
    description:
      "Kibozera engineers 5 focused disciplines: local AI infrastructure, RAG systems, OpenWA WhatsApp bots, Playwright automations, and fast websites.",
    siteName: "Kibozera",
    images: [
      {
        url: "/kz.png",
        width: 1200,
        height: 630,
        alt: "Kibozera Engineering Disciplines",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@kibozera",
    title: "Kibozera Services — 5 Core Engineering Disciplines",
    description:
      "AI agents, private local AI, RAG pipelines, OpenWA WhatsApp bots, Playwright automations, and fast websites.",
    images: ["/kz.png"],
  },
};

export default function ServicesPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.kibozera.com" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://www.kibozera.com/services" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": "https://www.kibozera.com/services#webpage",
      url: "https://www.kibozera.com/services",
      name: "What We Build — Kibozera Engineering Disciplines",
      description: "Explore Kibozera's 5 core disciplines: AI agents & local AI, RAG systems, OpenWA WhatsApp automation, AI chatbots, and fast websites.",
      isPartOf: { "@id": "https://www.kibozera.com/#website" },
      about: { "@id": "https://www.kibozera.com/#organization" },
      inLanguage: "en-IN",
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Kibozera Engineering Services",
      url: "https://www.kibozera.com/services",
      description: "List of core engineering services offered by Kibozera",
      numberOfItems: 5,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "AI Agents & Local AI Infrastructure",
          description: "Custom autonomous agents and private local-first LLM setups on dedicated hardware.",
          url: "https://www.kibozera.com/services#ai-agents",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "RAG Systems & Model Training",
          description: "Domain-specific RAG pipelines, semantic search, and custom model fine-tuning on company data.",
          url: "https://www.kibozera.com/services#rag-systems",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Workflow, WhatsApp & Browser Automation",
          description: "Practical automations connecting systems via self-hosted OpenWA, Playwright, and Zapier.",
          url: "https://www.kibozera.com/services#workflow-automation",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "AI Support Chatbots",
          description: "Web and WhatsApp support chatbots connected directly to verified business documentation.",
          url: "https://www.kibozera.com/services#ai-chatbots",
        },
        {
          "@type": "ListItem",
          position: 5,
          name: "Website Design & Hosting",
          description: "Fast, modern websites designed, deployed, and wired into AI chatbots and automation workflows.",
          url: "https://www.kibozera.com/services#website-design-hosting",
        },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="relative min-h-[90vh] overflow-hidden py-10 md:py-16 bg-[#050608]">
        {/* Page Header */}
        <div className="max-w-container-max mx-auto px-5 md:px-margin-desktop text-center mt-4 md:mt-8 mb-4 relative z-10">
          <Reveal direction="up" delay={0}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-label-sm text-label-sm mb-3">
              WHAT WE BUILD
            </div>
          </Reveal>
          <Reveal direction="up" delay={80}>
            <h1 className="font-display-lg text-3xl sm:text-4xl md:text-5xl font-bold mb-3 leading-tight text-white">
              Engineering Disciplines &amp; Deliverables
            </h1>
          </Reveal>
          <Reveal direction="up" delay={160}>
            <p className="font-body-md text-base md:text-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
              We focus on five practical disciplines: private local AI setups, domain RAG pipelines, OpenWA WhatsApp automations, Playwright browser scripts, and fast websites.
            </p>
          </Reveal>
        </div>

        <div className="relative z-10">
          <CoreCapabilities showTitle={false} />
        </div>

        <CTA />
      </div>
    </>
  );
}
