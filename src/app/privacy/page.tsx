import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Kibozera — AI & Automation Studio",
  description:
    "Privacy Policy for Kibozera. Learn how we handle client data, proprietary documents, and ensure confidentiality under strict NDAs for all AI and automation projects.",
  alternates: {
    canonical: "https://www.kibozera.com/privacy",
  },
};

export default function PrivacyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Privacy Policy | Kibozera",
    url: "https://www.kibozera.com/privacy",
    description: "Kibozera's Privacy Policy and client data protection commitments.",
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
            LEGAL &amp; COMPLIANCE
          </div>
          <h1 className="font-display-lg text-3xl md:text-4xl font-bold text-white mb-2">
            Privacy Policy
          </h1>
          <p className="text-on-surface-variant text-sm">
            Last Updated: November 2026 · Kibozera (Tiruppur, Tamil Nadu, India)
          </p>
        </div>

        <div className="space-y-6 text-sm leading-relaxed text-on-surface-variant">
          <section>
            <h2 className="text-base font-bold text-white mb-2">1. Our Commitment to Data Privacy</h2>
            <p>
              Kibozera (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is an AI and automation engineering studio based in Tiruppur, Tamil Nadu, India. Because we build systems that interact with internal databases, documents, and messaging channels, we treat data privacy and confidentiality as first-class engineering requirements.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-white mb-2">2. Client Data &amp; Non-Disclosure Agreements (NDAs)</h2>
            <p>
              All proprietary data, source code, workflow credentials, and operational documents provided to Kibozera are governed by mutual Non-Disclosure Agreements. We never use client proprietary data or business documents to train public or commercial third-party foundation models.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-white mb-2">3. Local-First &amp; On-Premise AI Deployment</h2>
            <p>
              For clients requiring complete data isolation, we design and deploy local-first AI architectures using self-hosted runtimes (e.g., Ollama, vLLM, private pgvector). Under this architecture, no text prompts, embeddings, or customer records leave your private infrastructure or Virtual Private Cloud (VPC).
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-white mb-2">4. Information We Collect on This Website</h2>
            <p>
              When you submit our contact form, we collect the details you provide: your name, business email address, company name, primary automation requirements, and project description. We use this information solely to evaluate your technical requirements and respond to your inquiry.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-white mb-2">5. Third-Party Services &amp; APIs</h2>
            <p>
              When developing cloud-connected automations (such as OpenWA WhatsApp bots, Playwright scripts, or Zapier webhooks), data processing occurs only through the infrastructure endpoints specified and approved by you. We do not sell, rent, or monetize your contact or project data to third-party advertisers.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-white mb-2">6. Contact &amp; Inquiries</h2>
            <p>
              For questions regarding our privacy practices, security protocols, or to request data deletion, contact us directly at{" "}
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
