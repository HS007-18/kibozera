"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  INTERNSHIP_DOMAINS,
  INTERNSHIP_FORM_URL,
  type InternshipDomain,
} from "@/data/site";
import InternshipVisual from "@/components/ui/InternshipVisual";

const subscribeVisibility = (callback: () => void) => {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
};

const getVisibilitySnapshot = () => !document.hidden;
const getVisibilityServerSnapshot = () => true;

function DomainMarqueeCard({
  domain,
  isDuplicate,
}: {
  domain: InternshipDomain;
  isDuplicate: boolean;
}) {
  return (
    <article className="card-elevation flex flex-col gap-3.5 rounded-2xl border border-white/14 bg-[#141414] p-4 transition-[border-color,background-color] duration-200 hover:border-[#DAFF01]/55 hover:bg-[#191919] sm:flex-row sm:items-center sm:gap-4 sm:p-5">
      <InternshipVisual
        id={domain.id}
        className="h-24 w-full shrink-0 sm:h-[88px] sm:w-36"
      />

      <div className="min-w-0 flex-1">
        <h3 className="font-heading text-base font-bold leading-snug text-white">
          {domain.title}
        </h3>
        <p className="mt-1 text-[13px] leading-[1.5] text-[#C4C4C4]">
          {domain.summary}
        </p>
      </div>

      <a
        href={INTERNSHIP_FORM_URL}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={isDuplicate ? -1 : undefined}
        aria-label={`Apply for ${domain.title}`}
        className="pressable group inline-flex min-h-[42px] w-full shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#DAFF01]/50 bg-[#DAFF01] px-4 py-2 text-xs font-semibold text-[#0C0C0C] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] hover:bg-[#E5FF47] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
      >
        <span>Apply</span>
        <svg
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className="h-3.5 w-3.5 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5"
        >
          <path
            d="M3.5 8h9M8.5 4l4 4-4 4"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </article>
  );
}

/**
 * Continuous vertical infinite scroll feed of all internship domains with per-card Apply buttons.
 */
export default function InternshipMarquee() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [manualPaused, setManualPaused] = useState(false);
  const [inView, setInView] = useState(true);

  const documentVisible = useSyncExternalStore(
    subscribeVisibility,
    getVisibilitySnapshot,
    getVisibilityServerSnapshot
  );

  useEffect(() => {
    const el = viewportRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const paused = manualPaused || !inView || !documentVisible;

  return (
    <div>
      {/* Stream Status + Pause Control */}
      <div className="mb-3 flex items-center justify-between gap-3 px-1">
        <div className="flex items-center gap-2 text-xs text-[#93948E]">
          <span
            aria-hidden="true"
            className={`h-2 w-2 rounded-full ${
              manualPaused ? "bg-[#757671]" : "bg-[#DAFF01]"
            }`}
          />
          <span>
            {manualPaused
              ? "Paused · Click Apply on any track"
              : `${INTERNSHIP_DOMAINS.length} Tracks · Hover any card to pause`}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setManualPaused((prev) => !prev)}
          aria-pressed={manualPaused}
          className="pressable inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-full border border-white/14 bg-[#141414] px-3 py-1 text-xs font-medium text-[#C4C4C4] transition-colors hover:border-[#DAFF01]/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DAFF01]"
        >
          {manualPaused ? (
            <>
              <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="h-3 w-3 text-[#DAFF01]">
                <path d="M4.5 3.25 12.5 8l-8 4.75V3.25Z" />
              </svg>
              <span>Resume</span>
            </>
          ) : (
            <>
              <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="h-3 w-3 text-[#DAFF01]">
                <rect x="4" y="3.5" width="2.75" height="9" rx="0.75" />
                <rect x="9.25" y="3.5" width="2.75" height="9" rx="0.75" />
              </svg>
              <span>Pause</span>
            </>
          )}
        </button>
      </div>

      {/* Vertical Infinite Scroll Viewport */}
      <div
        ref={viewportRef}
        data-paused={paused ? "true" : "false"}
        aria-label="Internship domains vertical scroll"
        className="internship-marquee-viewport internship-marquee-mask relative h-[520px] overflow-hidden sm:h-[560px]"
      >
        <div className="internship-marquee-track">
          <div className="flex flex-col gap-4 pb-4">
            {INTERNSHIP_DOMAINS.map((domain) => (
              <DomainMarqueeCard
                key={domain.id}
                domain={domain}
                isDuplicate={false}
              />
            ))}
          </div>

          <div
            aria-hidden="true"
            className="internship-marquee-duplicate flex flex-col gap-4 pb-4"
          >
            {INTERNSHIP_DOMAINS.map((domain) => (
              <DomainMarqueeCard
                key={`${domain.id}-dup`}
                domain={domain}
                isDuplicate={true}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
