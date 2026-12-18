import { INTERNSHIP_DEADLINE, INTERNSHIP_HIGHLIGHTS } from "@/data/site";
import InternshipMarquee from "@/components/sections/InternshipMarquee";
import Reveal from "@/components/ui/Reveal";

function HighlightIcon({ label }: { label: string }) {
  switch (label) {
    case "Duration":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4 text-[#DAFF01]">
          <rect x="3" y="4.5" width="14" height="12.5" rx="2.2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3 8.5h14M6.5 2.75v3M13.5 2.75v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "Mode":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4 text-[#DAFF01]">
          <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3.5 10h13M10 3a11 11 0 0 1 0 14M10 3a11 11 0 0 0 0 14" stroke="currentColor" strokeWidth="1.35" />
        </svg>
      );
    case "Fee":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4 text-[#DAFF01]">
          <path d="m10 2.75 6 3.25v4c0 4.2-2.55 6.85-6 7.75-3.45-.9-6-3.55-6-7.75V6l6-3.25Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="m7.25 10.25 2 2 3.75-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4 text-[#DAFF01]">
          <path d="M10 3 16.5 6.5 10 10 3.5 6.5 10 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M5.5 8.2v4.3c0 1.4 2 2.5 4.5 2.5s4.5-1.1 4.5-2.5V8.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
  }
}

/**
 * Visual internship overview paired with a continuous vertical infinite scroll of all 7 tracks.
 */
export default function Internship() {
  return (
    <section
      id="internship"
      aria-labelledby="internship-heading"
      className="relative overflow-hidden border-t border-white/10 bg-[#0C0C0C] py-20 md:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(60%_80%_at_50%_0%,rgba(218,255,1,0.065),transparent_75%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
          {/* Left Column: Program Summary & Visual Highlights */}
          <Reveal>
            <h2
              id="internship-heading"
              className="font-heading text-2xl font-bold leading-tight text-white sm:text-3xl md:text-[34px]"
            >
              Free 1-Month Remote Internship.
            </h2>
            <p className="mt-3 text-sm leading-[1.6] text-[#C4C4C4] sm:text-base">
              Pick your domain, build real projects with weekly reviews, and apply directly.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {INTERNSHIP_HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="card-elevation rounded-2xl border border-white/12 bg-[#141414] p-4"
                >
                  <div className="flex items-center gap-2">
                    <HighlightIcon label={item.label} />
                    <span className="font-mono-index text-[#93948E]">
                      {item.label}
                    </span>
                  </div>
                  <p className="font-heading mt-2.5 text-sm font-bold text-white sm:text-[15px]">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-xs text-[#C4C4C4]">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-[#DAFF01]/35 bg-[#141414] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#DAFF01]"
                >
                  <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5" />
                  <path
                    d="M10 6.25V10l2.5 1.75"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="font-mono-index text-[#C4C4C4]">
                  {INTERNSHIP_DEADLINE.label}
                </span>
              </div>
              <span className="font-heading text-sm font-bold text-[#DAFF01]">
                {INTERNSHIP_DEADLINE.value}{" "}
                <span className="text-xs font-medium text-[#C4C4C4]">
                  ({INTERNSHIP_DEADLINE.shortDate})
                </span>
              </span>
            </div>

            <p className="mt-5 text-xs font-medium text-[#93948E]">
              Learn. Build. Grow with Kibozera.
            </p>
          </Reveal>

          {/* Right Column: Vertical Infinite Scroll Domains */}
          <Reveal delayMs={80}>
            <InternshipMarquee />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
