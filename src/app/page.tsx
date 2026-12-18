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
  PROJECT_TYPES,
  SERVICE_PRACTICES,
  SHIPPED_PRODUCTS,
  SITE_URL,
  type ProjectType,
} from "@/data/site";

export const metadata: Metadata = {
  title:
    "Kibozera — Full-Stack Web Platforms, Operational Portals & Private AI",
  description:
    "Kibozera engineers custom websites, full-stack applications, operational portals, and private AI assistants, alongside our Question Paper Generator and COE Portal.",
  alternates: {
    canonical: SITE_URL,
  },
};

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

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: BRAND.name,
    url: SITE_URL,
    logo: BRAND.logoUrl,
    email: BRAND.email,
    telephone: BRAND.phoneSchema,
    description:
      "Kibozera is a software and AI engineering firm based in Tiruppur, Tamil Nadu, India, building full-stack web platforms, institutional portals, and private AI assistants worldwide.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Tiruppur",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    areaServed: "Worldwide",
    sameAs: BRAND.sameAs,
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: BRAND.name,
    url: SITE_URL,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  const servicesSchema = SERVICE_PRACTICES.map((service) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    serviceType: service.title,
    areaServed: "Worldwide",
    provider: {
      "@id": `${SITE_URL}/#organization`,
      "@type": "Organization",
      name: BRAND.name,
      url: SITE_URL,
    },
  }));

  const qgenProductSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SHIPPED_PRODUCTS[0].name,
    description: SHIPPED_PRODUCTS[0].description,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    creator: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  const coeProductSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SHIPPED_PRODUCTS[1].name,
    description: SHIPPED_PRODUCTS[1].description,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    creator: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(qgenProductSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(coeProductSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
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
