import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | Kibozera — AI & Automation Studio",
  description:
    "Terms of Service for Kibozera. Plain-English terms covering our project scopes, engineering deliverables, intellectual property ownership, and client engagements.",
  alternates: {
    canonical: "https://www.kibozera.com/terms",
  },
};

export default function TermsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Terms of Service | Kibozera",
    url: "https://www.kibozera.com/terms",
    description: "Kibozera's Terms of Service and engineering engagement policies.",
    isPartOf: { "@id": "https://www.kibozera.com/#website" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-3xl mx-auto px-5 md:px-8 py-14 md:py-20 text-[#e2e2e8]">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-label-sm text-xs mb-3">
            LEGAL &amp; AGREEMENTS
          </div>
          <h1 className="font-display-lg text-3xl md:text-4xl font-bold text-white mb-2">
            Terms of Service
          </h1>
          <p className="text-on-surface-variant text-sm">
            Last Updated: November 2026 · Kibozera (Tiruppur, Tamil Nadu, India)
          </p>
        </div>

        <div className="space-y-6 text-sm leading-relaxed text-on-surface-variant">
          <section>
            <h2 className="text-base font-bold text-white mb-2">1. Scope of Engagements</h2>
            <p>
              Kibozera provides software engineering, AI agent implementation, RAG system development, OpenWA WhatsApp automation, Playwright browser scripting, and website design and hosting. Every custom engineering project is initiated under a written Scope of Work (SOW) outlining technical deliverables, milestones, and testing criteria.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-white mb-2">2. Intellectual Property &amp; Code Ownership</h2>
            <p>
              Unless otherwise agreed in a specific contract, all custom code, automation scripts, Docker configurations, and integration pipelines developed specifically for your project become your intellectual property upon receipt of final milestone payment.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-white mb-2">3. Client Responsibilities &amp; API Accounts</h2>
            <p>
              Clients are responsible for providing necessary sandbox access, API keys, or self-hosted server credentials required to execute the agreed project scope. Clients maintain ownership and responsibility for their respective third-party accounts (e.g., hosting providers, VPS instances, model provider subscriptions).
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-white mb-2">4. Warranties &amp; Ongoing Support</h2>
            <p>
              We test all deliverables against agreed acceptance criteria prior to handover. Following deployment, we provide a standard post-launch support window to address bugs or integration discrepancies. Ongoing maintenance retainers and SLA monitoring can be arranged separately.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-white mb-2">5. Governing Law</h2>
            <p>
              These terms and any related agreements are governed by the laws of India, with jurisdiction in Tamil Nadu, India.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-white mb-2">6. Inquiries</h2>
            <p>
              For legal questions or custom agreement inquiries, please email{" "}
              <a href="mailto:kibozera.services@gmail.com" className="text-primary hover:underline">
                kibozera.services@gmail.com
              </a>.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
