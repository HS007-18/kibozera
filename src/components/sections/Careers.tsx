import Link from "next/link";
import { CAREER_VALUES, type CareerValue } from "@/data/site";
import Reveal from "@/components/ui/Reveal";

function ValueIcon({ id }: { id: CareerValue["id"] }) {
  switch (id) {
    case "growth":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5 text-[var(--accent-ink)]">
          <path
            d="M4.5 16.5c1.5-4.5 5-8 10.5-10.5l4.5-.5-.5 4.5C16.5 15.5 13 19 8.5 20.5l-4-4Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="10" r="1.5" fill="currentColor" />
        </svg>
      );
    case "mentorship":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5 text-[var(--accent-ink)]">
          <circle cx="9" cy="8.5" r="3" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="16.5" cy="9.5" r="2.25" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M16.5 14.5c2 0 3.6 1.3 4 3.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "portfolio":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5 text-[var(--accent-ink)]">
          <path
            d="m12 3.75 8.25 4.25L12 12.25 3.75 8 12 3.75Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="m3.75 12 8.25 4.25L20.25 12"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="m3.75 16 8.25 4.25L20.25 16"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "ai":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5 text-[var(--accent-ink)]">
          <rect
            x="6.5"
            y="6.5"
            width="11"
            height="11"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <rect
            x="9.5"
            y="9.5"
            width="5"
            height="5"
            rx="0.75"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M9.5 3.5v3M14.5 3.5v3M9.5 17.5v3M14.5 17.5v3M3.5 9.5h3M3.5 14.5h3M17.5 9.5h3M17.5 14.5h3"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export default function Careers() {
  return (
    <section
      id="careers"
      aria-labelledby="careers-heading"
      className="relative overflow-hidden border-t border-[var(--border-divider)] bg-[var(--surface-canvas)] py-28 md:py-36"
    >
      {/* Top specular border highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,var(--accent-ring),transparent)]"
      />

      {/* Multi-layered atmospheric gradient backdrop */}
      <div
        aria-hidden="true"
        style={{ background: "var(--careers-bg)" }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Subtle architectural grid fade */}
      <div
        aria-hidden="true"
        className="bg-grid-fade pointer-events-none absolute inset-0 opacity-40"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <h2
              id="careers-heading"
              className="font-heading text-4xl font-bold leading-[1.2] !tracking-[0.025em] ![word-spacing:0.14em] text-[var(--text-primary)] sm:text-5xl md:text-[56px]"
            >
              <span className="block">Build Your Career</span>
              <span className="text-gradient mt-2 block">With Kibozera</span>
            </h2>
          </Reveal>
          <Reveal delayMs={100}>
            <p className="mx-auto mt-7 max-w-2xl text-base leading-[1.7] text-[var(--text-secondary)] sm:text-lg">
              Work directly on real software, design systems, automation
              pipelines, and AI applications alongside our engineering team.
            </p>
          </Reveal>

          <div className="mx-auto mt-14 grid max-w-xl grid-cols-2 gap-x-5 gap-y-7 sm:grid-cols-4 sm:gap-4">
            {CAREER_VALUES.map((item, idx) => (
              <Reveal
                key={item.id}
                variant="scale"
                delayMs={80 + idx * 80}
                className="career-value-item flex cursor-default flex-col items-center gap-3"
              >
                <span className="career-value-tile flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--border-medium)]">
                  <span className="career-value-icon inline-flex">
                    <ValueIcon id={item.id} />
                  </span>
                </span>
                <span className="career-value-label text-sm font-semibold text-[var(--text-primary)] sm:text-[15px]">
                  {item.title}
                </span>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Centered Primary Apply CTA */}
        <Reveal delayMs={160} className="mt-16 flex justify-center md:mt-20">
          <Link
            href="/careers/apply"
            className="pressable career-cta group inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[var(--accent-fill-border)] bg-[var(--accent-fill)] px-8 py-3 text-sm font-semibold text-[var(--accent-on-fill)] shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_16px_34px_-14px_rgba(67,87,0,0.34)] hover:bg-[var(--accent-fill-hover)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--text-primary)] sm:text-base"
          >
            <span>Apply for Internship</span>
            <svg
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-1"
            >
              <path
                d="M3.5 8h9M8.5 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
