import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, SITE_URL } from "@/data/site";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Kibozera. Learn how we protect inquiry submissions, client operational records, and proprietary documents under strict confidentiality.",
  alternates: {
    canonical: `${SITE_URL}/privacy`,
  },
};

export default function PrivacyPage() {
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Privacy Policy | Kibozera",
    url: `${SITE_URL}/privacy`,
    description:
      "Privacy Policy and client data protection standards for Kibozera.",
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };

  const linkClass =
    "rounded font-medium text-[var(--accent-ink)] underline decoration-[var(--accent-ring)] underline-offset-4 transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-ink)]";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />

      <article className="bg-[var(--surface-canvas)] pt-28 pb-20 text-[var(--text-primary)] sm:pt-32 md:pb-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-6">
          <Link
            href="/"
            className="pressable inline-flex min-h-[40px] items-center rounded-full border border-[var(--border-medium)] bg-[var(--surface-card)] px-4 py-1.5 font-mono-index text-[var(--text-secondary)] transition-[border-color,color] duration-200 hover:border-[var(--accent-ring)] hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-ink)]"
          >
            ← Back to Home
          </Link>

          <Reveal>
            <h1 className="font-heading mt-5 text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
              Privacy Policy
            </h1>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Last Updated: December 2026 · {BRAND.name} ({BRAND.legalLine} ·{" "}
              {BRAND.locationFull})
            </p>
          </Reveal>

          <Reveal delayMs={100}>
            <div className="card-elevation mt-10 space-y-8 rounded-2xl border border-[var(--border-medium)] bg-[var(--surface-card)] p-6 text-sm leading-[1.7] text-[var(--text-secondary)] sm:p-8">
            <section>
              <h2 className="font-heading text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                1. Commitment to Data Confidentiality
              </h2>
              <p className="mt-2">
                {BRAND.name} (&quot;we&quot;, &quot;us&quot;, or
                &quot;our&quot;) engineers full-stack web platforms, custom
                operational portals, and private AI assistants. Because our
                software interacts with internal institutional records,
                documents, and customer inquiries, we treat data isolation and
                confidentiality as core engineering requirements.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                2. Client Data &amp; Non-Disclosure Agreements
              </h2>
              <p className="mt-2">
                All proprietary documents, source code, workflow specifications,
                and institutional records shared with {BRAND.name} are governed
                by mutual confidentiality obligations. Client data is isolated
                per deployment and is never used to train external public AI
                models.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                3. Private AI &amp; Institutional Deployments
              </h2>
              <p className="mt-2">
                Our private AI assistants are grounded strictly on your
                approved company documents, catalogs, and policies. Operational
                and institutional systems — including our Automated Question
                Paper Generator, HR Management System, Hospital Management
                System, College Outpass System, College Directory, and
                Enterprise &amp; Campus ERP System — are engineered with
                role-scoped access boundaries so sensitive records remain under
                your administrative control.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                4. Information Collected Through This Website
              </h2>
              <p className="mt-2">
                When you submit the project inquiry form on our website, we
                collect your full name, work email address, selected project
                type, and project summary. We use this information solely to
                assess technical feasibility and respond to your inquiry. We do
                not sell, rent, or distribute contact records to third parties.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                5. Contact &amp; Data Requests
              </h2>
              <p className="mt-2">
                For questions about our privacy practices or to request deletion
                of an inquiry record, contact us at{" "}
                <a href={BRAND.emailHref} className={linkClass}>
                  {BRAND.email}
                </a>{" "}
                or call{" "}
                <a href={BRAND.phoneHref} className={linkClass}>
                  {BRAND.phoneDisplay}
                </a>
                .
              </p>
            </section>
            </div>
          </Reveal>
        </div>
      </article>
    </>
  );
}
