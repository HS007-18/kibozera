import type { Metadata } from "next";
import { headers } from "next/headers";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Products from "@/components/sections/Products";
import Process from "@/components/sections/Process";
import FAQ from "@/components/sections/FAQ";
import Internship from "@/components/sections/Internship";
import ContactSection from "@/components/sections/ContactSection";
import {
  BRAND,
  FAQ_ITEMS,
  INTERNSHIP_DOMAINS,
  INTERNSHIP_FORM_URL,
  KNOWS_ABOUT,
  PROJECT_TYPES,
  SEO_KEYWORDS,
  SERVICE_PRACTICES,
  SHIPPED_PRODUCTS,
  SITE_URL,
  type ProjectType,
} from "@/data/site";

export const metadata: Metadata = {
  title: "Kibozera — Software, Web Design, AI & Automations Company",
  description:
    "Kibozera is a software, UI/UX web design, and AI & automations company in Tiruppur, India building full-stack platforms, operational portals, and private AI worldwide.",
  keywords: [...SEO_KEYWORDS],
  alternates: {
    canonical: SITE_URL,
  },
};

function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ project?: string }>;
}) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const resolvedSearchParams = await searchParams;
  const requestedProject = resolvedSearchParams.project;
  const initialProjectType: ProjectType =
    requestedProject &&
    (PROJECT_TYPES as readonly string[]).includes(requestedProject)
      ? (requestedProject as ProjectType)
      : PROJECT_TYPES[0];

  const organizationId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;
  const webpageId = `${SITE_URL}/#webpage`;

  const structuredDataGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": organizationId,
        name: BRAND.name,
        legalName: BRAND.name,
        alternateName: [...BRAND.alternateNames],
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: BRAND.logoUrl,
          width: 512,
          height: 512,
        },
        image: `${SITE_URL}/opengraph-image`,
        email: BRAND.email,
        telephone: BRAND.phoneSchema,
        slogan: "We listen... before we build...",
        description:
          "Kibozera is a software engineering, UI/UX web design, and AI & automations company based in Nachipalayam, Tiruppur, Tamil Nadu, India, delivering full-stack platforms, institutional portals, workflow automation, and private AI assistants worldwide.",
        address: {
          "@type": "PostalAddress",
          addressLocality: BRAND.addressLocality,
          addressRegion: BRAND.addressRegion,
          postalCode: BRAND.postalCode,
          addressCountry: BRAND.addressCountry,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 11.1085,
          longitude: 77.3411,
        },
        areaServed: [
          { "@type": "Country", name: "India" },
          { "@type": "Country", name: "United States" },
          { "@type": "Country", name: "United Kingdom" },
          { "@type": "Country", name: "United Arab Emirates" },
          { "@type": "AdministrativeArea", name: "Worldwide" },
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: BRAND.email,
          telephone: BRAND.phoneSchema,
          availableLanguage: ["English", "Tamil"],
          areaServed: "Worldwide",
        },
        knowsAbout: [...KNOWS_ABOUT],
        serviceType: [
          ...SERVICE_PRACTICES.map((service) => service.title),
          "UI/UX & Product Design",
          "Backend & API Engineering",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Kibozera Software, Web Design & AI Automation Services",
          itemListElement: SERVICE_PRACTICES.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.description,
              serviceType: service.title,
              areaServed: "Worldwide",
              provider: { "@id": organizationId },
            },
          })),
        },
        sameAs: [...BRAND.sameAs],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: BRAND.name,
        alternateName: [...BRAND.alternateNames],
        url: SITE_URL,
        inLanguage: "en",
        publisher: { "@id": organizationId },
      },
      {
        "@type": "WebPage",
        "@id": webpageId,
        url: SITE_URL,
        name: "Kibozera — Software, Web Design, AI & Automations Company",
        description:
          "Kibozera engineers custom websites, UI/UX product design, full-stack applications, operational portals, workflow automations, and private AI assistants, alongside our Question Paper Generator, COE Portal, and Free 1-Month Remote Internship.",
        inLanguage: "en",
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}/opengraph-image`,
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#question-paper-generator`,
        name: SHIPPED_PRODUCTS[0].name,
        description: SHIPPED_PRODUCTS[0].description,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        creator: { "@id": organizationId },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#coe-examination-portal`,
        name: SHIPPED_PRODUCTS[1].name,
        description: SHIPPED_PRODUCTS[1].description,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        creator: { "@id": organizationId },
      },
      {
        "@type": "EducationalOccupationalProgram",
        "@id": `${SITE_URL}/#internship-program`,
        name: "Kibozera AI & Automations — Free 1-Month Remote Internship",
        description:
          "Free 1-month remote internship (23 December 2026 – 23 January 2027; registration deadline 22 December 2026) with guided mentoring, weekly progress reviews, real-world projects, and an official completion certificate.",
        url: `${SITE_URL}/#internship`,
        provider: { "@id": organizationId },
        programType: "Internship",
        educationalProgramMode: "online",
        timeToComplete: "P1M",
        startDate: "2026-12-23",
        endDate: "2027-01-23",
        applicationDeadline: "2026-12-22",
        occupationalCategory: INTERNSHIP_DOMAINS.map((domain) => domain.title),
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: INTERNSHIP_FORM_URL,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faqpage`,
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(structuredDataGraph),
        }}
      />

      <Hero />
      <Services />
      <Products />
      <Process />
      <FAQ />
      <Internship />
      <ContactSection nonce={nonce} initialProjectType={initialProjectType} />
    </>
  );
}
