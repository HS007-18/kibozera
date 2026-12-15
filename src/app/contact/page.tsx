import type { Metadata } from "next";
import ContactForm from "@/components/sections/ContactForm";
import { CONTACT_INFO } from "@/data/contact";

export const metadata: Metadata = {
  title: "Start a Project | Contact Kibozera",
  description:
    "Contact Kibozera's engineering team in Tiruppur, Tamil Nadu. Reach out for custom AI agents, local AI infrastructure, OpenWA WhatsApp automation, and web development.",
  keywords: [
    "contact Kibozera",
    "Kibozera email",
    "hire AI developer India",
    "WhatsApp automation development",
    "custom AI engineering Tiruppur",
    "AI studio contact",
  ],
  alternates: {
    canonical: "https://www.kibozera.com/contact",
    languages: {
      "x-default": "https://www.kibozera.com/contact",
      en: "https://www.kibozera.com/contact",
      "en-IN": "https://www.kibozera.com/contact",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.kibozera.com/contact",
    title: "Start a Project | Contact Kibozera",
    description:
      "Get in touch with Kibozera's engineering studio. We scope your automation or AI project and reply within one business day.",
    siteName: "Kibozera",
    images: [
      {
        url: "/kz.png",
        width: 1200,
        height: 630,
        alt: "Contact Kibozera",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@kibozera",
    title: "Start a Project | Contact Kibozera",
    description:
      "Get in touch with Kibozera's engineering studio. Response within one business day.",
    images: ["/kz.png"],
  },
};

export default function ContactPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.kibozera.com" },
        { "@type": "ListItem", position: 2, name: "Contact", item: "https://www.kibozera.com/contact" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "@id": "https://www.kibozera.com/contact#webpage",
      url: "https://www.kibozera.com/contact",
      name: "Contact Kibozera — Start a Project",
      description: "Direct contact page for Kibozera's AI and automation engineering studio.",
      isPartOf: { "@id": "https://www.kibozera.com/#website" },
      about: { "@id": "https://www.kibozera.com/#organization" },
      mainEntity: {
        "@type": "Organization",
        name: "Kibozera",
        telephone: CONTACT_INFO.telephone,
        email: CONTACT_INFO.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: "KIT Campus",
          addressLocality: "Tiruppur",
          addressRegion: "Tamil Nadu",
          postalCode: "641402",
          addressCountry: "IN",
        },
      },
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="min-h-[85vh] py-10 md:py-16 relative bg-[#050608]">
        <div className="max-w-container-max mx-auto px-5 md:px-margin-desktop relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Direct info rendered immediately without blur/blank loading */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div>
                <h1 className="font-display-lg text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-white mb-3">
                  Start a Project
                </h1>
                <p className="font-body-md text-base text-on-surface-variant leading-relaxed">
                  Have a manual process you want automated or an AI system to build? Talk directly to our engineering team. We review technical requirements and reply within one business day.
                </p>
              </div>

              {/* Direct Details Card */}
              <div className="glass-card rounded-2xl p-6 flex flex-col gap-4 border border-white/8">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center flex-shrink-0 text-primary">
                    <span className="material-symbols-outlined text-xl">mail</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white uppercase tracking-wider mb-0.5">Direct Email</p>
                    <a
                      href={CONTACT_INFO.emailHref}
                      className="text-sm text-primary hover:underline font-mono"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-white/8">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center flex-shrink-0 text-primary">
                    <span className="material-symbols-outlined text-xl">call</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white uppercase tracking-wider mb-0.5">Direct Phone</p>
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="text-sm text-primary hover:underline font-mono"
                    >
                      {CONTACT_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-white/8">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center flex-shrink-0 text-primary">
                    <span className="material-symbols-outlined text-xl">location_on</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white uppercase tracking-wider mb-0.5">Engineering Studio</p>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      KIT Campus, Tiruppur, Tamil Nadu 641402, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-white/8">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center flex-shrink-0 text-primary">
                    <span className="material-symbols-outlined text-xl">schedule</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white uppercase tracking-wider mb-0.5">Response Time</p>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      We respond to all technical inquiries within one business day.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-white/8">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center flex-shrink-0 text-primary">
                    <span className="material-symbols-outlined text-xl">shield</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white uppercase tracking-wider mb-0.5">Confidentiality &amp; NDAs</p>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      We gladly sign mutual NDAs before reviewing internal documentation or database schemas.
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="flex items-center gap-3 pt-1">
                <span className="text-xs text-on-surface-variant font-semibold">Social:</span>
                <a
                  href="https://www.linkedin.com/company/kibozera/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg border border-white/10 bg-white/[0.02] text-xs text-on-surface-variant hover:text-white hover:border-primary/40 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>LinkedIn</span>
                  <span className="material-symbols-outlined text-xs">arrow_outward</span>
                </a>
                <a
                  href="https://www.instagram.com/kibo_zera?igsh=MTFqY3l0MnZoNHQ2eg=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg border border-white/10 bg-white/[0.02] text-xs text-on-surface-variant hover:text-white hover:border-primary/40 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Instagram</span>
                  <span className="material-symbols-outlined text-xs">arrow_outward</span>
                </a>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
