import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

const SHOTS = [
  {
    src: "/images/products/qpg-question-bank.jpg",
    alt: "Question Bank and syllabus tagging interface showing unit filters, Bloom's levels, and marks",
    label: "Question Bank & Syllabus Tagging",
  },
  {
    src: "/images/products/qpg-blueprint.jpg",
    alt: "Exam blueprint builder displaying Part A and Part B rules with balanced unit marks allocation",
    label: "Exam Blueprint & Marks Allocation",
  },
  {
    src: "/images/products/qpg-print-pdf.jpg",
    alt: "Print-ready A4 question paper PDF export preview",
    label: "Print-Ready A4 PDF Export",
  },
] as const;

export default function Proof() {
  return (
    <section
      id="proof"
      aria-labelledby="proof-heading"
      className="border-t border-[var(--border-divider)] bg-[var(--surface-canvas)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-14">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)]">
            Proof, not promises
          </p>
          <h2
            id="proof-heading"
            className="font-heading mt-3 max-w-2xl text-2xl font-bold leading-tight text-[var(--text-primary)] sm:text-3xl md:text-[34px]"
          >
            Built here. Running in production.
          </h2>
          <p className="mt-4 max-w-3xl text-[15px] leading-[1.7] text-[var(--text-secondary)]">
            The Automated Question Paper Generator is live at{" "}
            <strong className="text-[var(--text-primary)]">
              Kangeyam Institute of Technology
            </strong>{" "}
            since the 2025–2026 academic year. This is the actual product
            faculty use:
          </p>
        </Reveal>

        <Reveal delayMs={80}>
          <figure className="mt-10 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] shadow-2xl">
            <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] px-4 py-3">
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[var(--accent-fill)]" />
              <span className="ml-2 text-xs font-medium text-[var(--text-muted)]">
                Kibozera ExamGen — Generate Question Sets
              </span>
              <span className="ml-auto rounded-full bg-[var(--accent-fill)] px-3 py-1 text-xs font-bold text-[var(--accent-on-fill)]">
                Live in production
              </span>
            </div>
            <Image
              src="/images/products/qpg-generator.jpg"
              alt="Automated Set A and Set B question paper generator preview with difficulty balance summary"
              width={1344}
              height={756}
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="h-auto w-full"
            />
            <figcaption className="px-4 py-3 text-sm text-[var(--text-secondary)]">
              Balanced Set A / Set B generation — 15 questions, 100 marks,
              difficulty mix handled automatically.
            </figcaption>
          </figure>
        </Reveal>

        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {SHOTS.map((shot, idx) => (
            <Reveal key={shot.src} delayMs={idx * 80}>
              <figure className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)]">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={1344}
                  height={756}
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="h-auto w-full"
                />
                <figcaption className="px-4 py-3 text-sm font-medium text-[var(--text-primary)]">
                  {shot.label}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={120}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="/#contact"
              className="btn-primary inline-flex min-h-[48px] items-center justify-center rounded-xl px-6 text-sm font-semibold sm:text-base"
            >
              Contact for more details
            </Link>
            <Link
              href="/#products"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[var(--border-strong)] px-6 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-ring)] sm:text-base"
            >
              See all products
            </Link>
            <p className="text-sm text-[var(--text-muted)]">
              Minutes, not days — from question bank to print-ready paper.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
