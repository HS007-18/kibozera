import Hero from "@/components/sections/Hero";
import CoreCapabilities from "@/components/sections/CoreCapabilities";
import Workflow from "@/components/sections/Workflow";
import PracticalBuilds from "@/components/sections/PracticalBuilds";
import FAQ from "@/components/sections/FAQ";
import { faqs } from "@/data/faqs";
import CTA from "@/components/sections/CTA";
import { CONTACT_INFO } from "@/data/contact";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kibozera — AI Agents, Local AI & Workflow Automation Studio",
  description:
    "Kibozera builds custom AI agents, private local AI infrastructure, RAG systems, OpenWA WhatsApp automations, and fast websites. Engineering studio in Tiruppur, India — serving worldwide.",
  keywords: [
    "Kibozera",
    "Kibozera AI",
    "Kibozera automation",
    "AI agents India",
    "local AI infrastructure",
    "RAG systems India",
    "OpenWA WhatsApp automation",
    "Playwright automation",
    "AI engineering studio Tamil Nadu",
    "Tiruppur AI studio",
    "custom AI chatbot",
    "website design and hosting",
  ],
  alternates: {
    canonical: "https://www.kibozera.com",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.kibozera.com",
    title: "Kibozera — AI Agents, Local AI & Workflow Automation Studio",
    description:
      "Kibozera builds private local AI setups, custom agents, RAG systems, OpenWA WhatsApp automations, and fast websites. Based in Tiruppur, India — serving clients worldwide.",
    siteName: "Kibozera",
    images: [
      {
        url: "/kz.png",
        width: 1200,
        height: 630,
        alt: "Kibozera — AI & Automation Engineering Studio",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@kibozera",
    creator: "@kibozera",
    title: "Kibozera — AI Agents, Local AI & Automation",
    description:
      "Custom AI agents, local LLM setups, RAG systems, OpenWA WhatsApp bots, and fast websites. Based in Tamil Nadu, serving worldwide.",
    images: ["/kz.png"],
  },
};

export default function Home() {
  const jsonLd = [
    // ── 1. Organization ──────────────────────────────────────────────────
    {
      "@context": "https://schema.org",
      "@type": ["Organization", "ProfessionalService"],
      "@id": "https://www.kibozera.com/#organization",
      name: "Kibozera",
      alternateName: ["Kibozera AI", "Kibozera Automation", "Kibozera AI Automation"],
      url: "https://www.kibozera.com",
      logo: {
        "@type": "ImageObject",
        url: "https://www.kibozera.com/kz.png",
        width: 512,
        height: 512,
      },
      image: "https://www.kibozera.com/kz.png",
      description:
        "Kibozera is an AI and automation engineering studio based in Tiruppur, Tamil Nadu, India. We build custom AI agents, private local AI infrastructure, domain RAG pipelines, OpenWA WhatsApp automations, and fast websites for businesses worldwide.",
      slogan: "We Listen Before We Automate",
      foundingDate: "2024",
      numberOfEmployees: { "@type": "QuantitativeValue", value: 3 },
      address: {
        "@type": "PostalAddress",
        streetAddress: "KIT Campus",
        addressLocality: "Tiruppur",
        addressRegion: "Tamil Nadu",
        postalCode: "641402",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "11.1085",
        longitude: "77.3411",
      },
      email: CONTACT_INFO.email,
      telephone: CONTACT_INFO.telephone,
      areaServed: [
        { "@type": "Country", name: "India" },
        { "@type": "Country", name: "United States" },
        { "@type": "Country", name: "United Kingdom" },
        { "@type": "AdministrativeArea", name: "Worldwide" },
      ],
      serviceType: [
        "AI Agents & Local AI Infrastructure",
        "RAG Systems & Model Training",
        "Workflow, WhatsApp & Browser Automation",
        "AI Support Chatbots",
        "Website Design & Hosting",
      ],
      knowsAbout: [
        "AI Agents",
        "Local AI Infrastructure",
        "RAG Pipelines",
        "OpenWA WhatsApp Automation",
        "Playwright Automation",
        "Zapier Workflows",
        "AI Chatbots",
        "Website Design and Hosting",
      ],
      sameAs: [
        "https://www.linkedin.com/company/kibozera/",
        "https://www.instagram.com/kibo_zera",
        "https://github.com/HS007-18/kibozera",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        email: CONTACT_INFO.email,
        telephone: CONTACT_INFO.telephone,
        contactType: "customer service",
        availableLanguage: ["English", "Tamil"],
        areaServed: "Worldwide",
      },
    },

    // ── 2. LocalBusiness / ProfessionalService ───────────────────────────
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": "https://www.kibozera.com/#localbusiness",
      name: "Kibozera",
      alternateName: "Kibozera AI Automation",
      description:
        "Kibozera is an AI and automation engineering studio based in Tiruppur, Tamil Nadu. We build AI agents, local AI infrastructure, RAG systems, and custom automation for businesses in India and globally.",
      url: "https://www.kibozera.com",
      telephone: CONTACT_INFO.telephone,
      email: CONTACT_INFO.email,
      image: "https://www.kibozera.com/kz.png",
      logo: "https://www.kibozera.com/kz.png",
      priceRange: "$$",
      currenciesAccepted: "INR, USD",
      paymentAccepted: "Bank Transfer, UPI",
      address: {
        "@type": "PostalAddress",
        streetAddress: "KIT Campus",
        addressLocality: "Tiruppur",
        addressRegion: "Tamil Nadu",
        postalCode: "641402",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "11.1085",
        longitude: "77.3411",
      },
      hasMap: "https://maps.google.com/?q=Tiruppur,Tamil+Nadu,India",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "19:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "10:00",
          closes: "16:00",
        },
      ],
      areaServed: "Worldwide",
      sameAs: [
        "https://www.linkedin.com/company/kibozera/",
        "https://www.instagram.com/kibo_zera",
        "https://github.com/HS007-18/kibozera",
      ],
    },

    // ── 3. WebSite ───────────────────────────────────────────────────────
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": "https://www.kibozera.com/#website",
      name: "Kibozera",
      alternateName: "Kibozera AI Automation",
      url: "https://www.kibozera.com",
      description: "AI agents, local AI infrastructure, RAG systems, workflow automation, and web engineering studio.",
      publisher: { "@id": "https://www.kibozera.com/#organization" },
    },

    // ── 4. WebPage for Home ──────────────────────────────────────────────
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": "https://www.kibozera.com/#webpage",
      url: "https://www.kibozera.com",
      name: "Kibozera — AI Agents, Local AI & Workflow Automation Studio",
      description:
        "Kibozera builds private local AI setups, custom agents, RAG systems, OpenWA WhatsApp automations, and fast websites. Based in Tiruppur, India.",
      isPartOf: { "@id": "https://www.kibozera.com/#website" },
      about: { "@id": "https://www.kibozera.com/#organization" },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.kibozera.com",
          },
        ],
      },
      inLanguage: "en-IN",
    },

    // ── 5. FAQPage (matching visible FAQs for rich snippets) ──────────────
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.answer,
        },
      })),
    },

    // ── 6. ItemList of 5 Core Services ───────────────────────────────────
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Kibozera Core Engineering Disciplines",
      description: "Five core engineering services offered by Kibozera",
      url: "https://www.kibozera.com/services",
      numberOfItems: 5,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "AI Agents & Local AI Infrastructure",
          url: "https://www.kibozera.com/services#ai-agents",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "RAG Systems & Model Training",
          url: "https://www.kibozera.com/services#rag-systems",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Workflow, WhatsApp & Browser Automation",
          url: "https://www.kibozera.com/services#workflow-automation",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "AI Support Chatbots",
          url: "https://www.kibozera.com/services#ai-chatbots",
        },
        {
          "@type": "ListItem",
          position: 5,
          name: "Website Design & Hosting",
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
      <Hero />
      <CoreCapabilities />
      <PracticalBuilds />
      <Workflow />
      <FAQ />
      <CTA />
    </>
  );
}
