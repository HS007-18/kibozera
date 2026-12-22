import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, SITE_URL } from "@/data/site";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for Kibozera. Clear terms governing project scopes, software delivery, intellectual property ownership, and client engagements.",
  alternates: {
    canonical: `${SITE_URL}/terms`,
  },
};

export default function TermsPage() {
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Terms of Service | Kibozera",
    url: `${SITE_URL}/terms`,
    description:
      "Terms of Service and software engineering engagement terms for Kibozera.",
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
              Terms of Service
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
                1. Scope of Engineering Services
              </h2>
              <p className="mt-2">
                {BRAND.name} delivers custom websites and full-stack
                applications, operational portals, private AI assistants, and
                dedicated software platforms including our Automated Question
                Paper Generator, HR Management System, Hospital Management
                System, College Outpass System, College Directory, and
                Enterprise &amp; Campus ERP System. Each engagement is governed
                by an agreed written scope outlining deliverables, milestones,
                and handover criteria.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                2. Intellectual Property &amp; Ownership
              </h2>
              <p className="mt-2">
                Unless specified otherwise in a product license agreement, all
                custom application code, interfaces, and configurations built
                specifically for a client engagement transfer to full client
                ownership upon final milestone settlement and production
                handover.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                3. Client Infrastructure &amp; Credentials
              </h2>
              <p className="mt-2">
                Clients remain the sole account owners of their hosting
                providers, domain registrars, databases, and third-party model
                or messaging subscriptions used in production deployments.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                4. Acceptance &amp; Post-Launch Support
              </h2>
              <p className="mt-2">
                All deliverables are verified against agreed functional
                requirements before handover. Standard post-launch bug-fix
                support and optional maintenance agreements are defined in the
                corresponding project scope.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                5. Governing Law &amp; Contact
              </h2>
              <p className="mt-2">
                These terms are governed by the laws of India with jurisdiction
                in Tamil Nadu, India. For questions regarding project
                agreements, email{" "}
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
