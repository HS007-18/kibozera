"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { BRAND, CUSTOM_SOLUTIONS } from "@/data/site";
import { selectProjectAndScroll } from "@/lib/projectSelect";
import { useTheme } from "@/components/theme/ThemeProvider";
import Reveal from "@/components/ui/Reveal";

const DIAL_CENTER = 200;
const DIAL_OUTER_R = 186;
const DIAL_INNER_R = 52;
const DIAL_MID_R = 124;
const ORBIT_RADIUS_PCT = (DIAL_MID_R / 400) * 100; // 31%

function polar(r: number, deg: number) {
  const rad = (deg * Math.PI) / 180;
  return {
    x: Number((DIAL_CENTER + r * Math.cos(rad)).toFixed(2)),
    y: Number((DIAL_CENTER + r * Math.sin(rad)).toFixed(2)),
  };
}

function buildWedgePath(
  rInner: number,
  rOuter: number,
  startDeg: number,
  endDeg: number
) {
  const p1 = polar(rOuter, startDeg);
  const p2 = polar(rOuter, endDeg);
  const p3 = polar(rInner, endDeg);
  const p4 = polar(rInner, startDeg);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;

  return [
    `M ${p1.x} ${p1.y}`,
    `A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${p2.x} ${p2.y}`,
    `L ${p3.x} ${p3.y}`,
    `A ${rInner} ${rInner} 0 ${largeArc} 0 ${p4.x} ${p4.y}`,
    "Z",
  ].join(" ");
}

function buildOuterArcPath(r: number, startDeg: number, endDeg: number) {
  const p1 = polar(r, startDeg);
  const p2 = polar(r, endDeg);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${p1.x} ${p1.y} A ${r} ${r} 0 ${largeArc} 1 ${p2.x} ${p2.y}`;
}

// Precompute static 72deg sector dividers & active rotating wedge (rounded to 2 decimals for SSR parity)
const SECTOR_DIVIDERS = Array.from({ length: 5 }, (_, idx) => {
  const deg = -126 + idx * 72;
  const inner = polar(DIAL_INNER_R, deg);
  const outer = polar(DIAL_OUTER_R, deg);
  return {
    idx,
    x1: inner.x.toFixed(2),
    y1: inner.y.toFixed(2),
    x2: outer.x.toFixed(2),
    y2: outer.y.toFixed(2),
  };
});

const ACTIVE_WEDGE_PATH = buildWedgePath(DIAL_INNER_R, DIAL_OUTER_R, -126, -54);
const ACTIVE_RIM_PATH = buildOuterArcPath(DIAL_OUTER_R - 2, -125.5, -54.5);

function SolutionIcon({ id, active }: { id: string; active: boolean }) {
  const strokeClass = active ? "text-[var(--accent-ink)]" : "text-[var(--text-primary)]/85";

  switch (id) {
    case "websites":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={`h-[18px] w-[18px] transition-colors duration-200 ${strokeClass}`}>
          <rect x="2.5" y="3.5" width="15" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M2.5 7.5h15" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="5.2" cy="5.5" r="0.7" fill="currentColor" />
          <circle cx="7.4" cy="5.5" r="0.7" fill="currentColor" />
        </svg>
      );
    case "saas":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={`h-[18px] w-[18px] transition-colors duration-200 ${strokeClass}`}>
          <path d="M10 3 17 6.8 10 10.6 3 6.8 10 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="m3 10.2 7 3.8 7-3.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m3 13.4 7 3.8 7-3.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "full-stack":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={`h-[18px] w-[18px] transition-colors duration-200 ${strokeClass}`}>
          <path d="m6.5 6.5-3.5 3.5 3.5 3.5M13.5 6.5 17 10l-3.5 3.5M11.2 4.5l-2.4 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "ai":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={`h-[18px] w-[18px] transition-colors duration-200 ${strokeClass}`}>
          <path d="M10 2.75 11.9 8.1 17.25 10l-5.35 1.9L10 17.25 8.1 11.9 2.75 10l5.35-1.9L10 2.75Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={`h-[18px] w-[18px] transition-colors duration-200 ${strokeClass}`}>
          <path d="M4.2 8.5A6 6 0 0 1 14.5 5.2L16 6.7M16 3.5v3.2h-3.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.8 11.5A6 6 0 0 1 5.5 14.8L4 13.3M4 16.5v-3.2h3.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export default function Services() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const [activeIndex, setActiveIndex] = useState(0);
  const [rotationDeg, setRotationDeg] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const activeIndexRef = useRef<number>(0);
  const lastScrollBandRef = useRef<number>(0);

  const count = CUSTOM_SOLUTIONS.length;
  const stepDeg = 360 / count;

  const selectSolution = useCallback(
    (nextIndex: number) => {
      const normalized = ((nextIndex % count) + count) % count;
      if (normalized === activeIndexRef.current) return;
      activeIndexRef.current = normalized;

      setRotationDeg((prevDeg) => {
        const targetBase = normalized * stepDeg;
        const currentMod = ((prevDeg % 360) + 360) % 360;
        let delta = targetBase - currentMod;
        if (delta > 180) delta -= 360;
        if (delta < -180) delta += 360;
        return prevDeg + delta;
      });
      setActiveIndex(normalized);
    },
    [count, stepDeg]
  );

  // Sync reduced motion preference cleanly after mount
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncReduced = () => setReducedMotion(mq.matches);
    const raf = window.requestAnimationFrame(syncReduced);
    mq.addEventListener("change", syncReduced);
    return () => {
      window.cancelAnimationFrame(raf);
      mq.removeEventListener("change", syncReduced);
    };
  }, []);

  // Automatically step through the 5 wheel options as the user scrolls through #services
  useEffect(() => {
    const computeScrollStep = () => {
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Ignore scroll tracking when section is completely outside viewport
      if (rect.bottom <= 0 || rect.top >= vh) return;

      const scrollable = rect.height - vh;
      let progress = 0;

      if (scrollable > 120) {
        progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      } else {
        const total = rect.height + vh * 0.4;
        const walked = vh * 0.7 - rect.top;
        progress = Math.min(1, Math.max(0, walked / Math.max(1, total)));
      }

      const band = Math.min(count - 1, Math.floor(progress * count));
      if (band !== lastScrollBandRef.current) {
        lastScrollBandRef.current = band;
        selectSolution(band);
      }
    };

    const raf = window.requestAnimationFrame(computeScrollStep);
    window.addEventListener("scroll", computeScrollStep, { passive: true });
    window.addEventListener("resize", computeScrollStep, { passive: true });

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", computeScrollStep);
      window.removeEventListener("resize", computeScrollStep);
    };
  }, [count, selectSolution]);

  function handleDialRingClick(event: React.MouseEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement;
    if (target.closest("button")) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = event.clientX - cx;
    const dy = event.clientY - cy;
    const dist = Math.hypot(dx, dy);
    const innerBound = (DIAL_INNER_R / 400) * rect.width;
    const outerBound = (DIAL_OUTER_R / 400) * rect.width;

    if (dist < innerBound || dist > outerBound) return;

    const degFromTop = ((Math.atan2(dy, dx) * 180) / Math.PI + 90 + 360) % 360;
    const sliceIdx = Math.round(degFromTop / stepDeg) % count;
    selectSolution(sliceIdx);
  }

  function handleTabKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      selectSolution(idx + 1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      selectSolution(idx - 1);
    }
  }

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className="overflow-x-clip border-t border-[var(--border-divider)] bg-[var(--surface-band)] py-20 lg:min-h-[210vh] lg:py-0"
    >
      <div className="lg:sticky lg:top-0 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:pt-16 lg:pb-14">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-14">
          <Reveal>
            <h2
              id="services-heading"
              className="font-heading max-w-xl text-2xl font-bold leading-tight text-[var(--text-primary)] sm:text-3xl md:text-[34px]"
            >
              Custom Solutions.
            </h2>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Clickable + Scroll-Driven Radial Donut Dial */}
            <Reveal variant="scale" delayMs={80} className="lg:col-span-5">
              <div
                onClick={handleDialRingClick}
                className="relative mx-auto aspect-square w-full max-w-[330px] cursor-pointer select-none sm:max-w-[385px]"
              >
                <svg
                  viewBox="0 0 400 400"
                  fill="none"
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 h-full w-full ${
                    isLight
                      ? "drop-shadow-[0_20px_38px_rgba(17,18,15,0.12)]"
                      : "drop-shadow-[0_24px_48px_rgba(0,0,0,0.85)]"
                  }`}
                >
                  {/* Solid outer donut ring base */}
                  <circle
                    cx={DIAL_CENTER}
                    cy={DIAL_CENTER}
                    r={DIAL_OUTER_R}
                    fill={isLight ? "#E2E3DA" : "#060606"}
                    stroke={isLight ? "rgba(17,18,15,0.10)" : "rgba(255,255,255,0.10)"}
                    strokeWidth="1"
                  />

                  {/* Smoothly rotating active wedge slice & accent outer rim */}
                  <g
                    style={{
                      transform: `rotate(${rotationDeg}deg)`,
                      transformOrigin: `${DIAL_CENTER}px ${DIAL_CENTER}px`,
                      transition: reducedMotion
                        ? "none"
                        : "transform 460ms var(--ease-in-out)",
                    }}
                  >
                    <path d={ACTIVE_WEDGE_PATH} fill={isLight ? "#FFFFFF" : "#1E1E1E"} />
                    <path
                      d={ACTIVE_RIM_PATH}
                      stroke={isLight ? "#435700" : "#DAFF01"}
                      strokeWidth="4"
                      strokeLinecap="butt"
                    />
                  </g>

                  {/* Hairline sector dividers */}
                  {SECTOR_DIVIDERS.map((div) => (
                    <line
                      key={div.idx}
                      x1={div.x1}
                      y1={div.y1}
                      x2={div.x2}
                      y2={div.y2}
                      stroke={isLight ? "rgba(17,18,15,0.08)" : "rgba(255,255,255,0.06)"}
                      strokeWidth="1"
                    />
                  ))}

                  {/* Smaller center cutout circle framing the Kibozera emblem */}
                  <circle
                    cx={DIAL_CENTER}
                    cy={DIAL_CENTER}
                    r={DIAL_INNER_R}
                    fill={isLight ? "#ECECE5" : "#121212"}
                    stroke={isLight ? "rgba(17,18,15,0.14)" : "rgba(255,255,255,0.16)"}
                    strokeWidth="1"
                  />
                </svg>

                {/* Center Cutout: Preserved Kibozera Logo */}
                <div
                  className={`pointer-events-none absolute top-1/2 left-1/2 flex h-[23%] w-[23%] -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden rounded-full border bg-[#F4F5F8] ${
                    isLight
                      ? "border-[#11120F]/14 shadow-[0_10px_24px_rgba(17,18,15,0.15)]"
                      : "border-white/25 shadow-[0_10px_28px_rgba(0,0,0,0.85)]"
                  }`}
                >
                  <Image
                    src={BRAND.logoPath}
                    alt="Kibozera Logo"
                    width={96}
                    height={96}
                    className="h-full w-full scale-[1.22] object-contain"
                  />
                </div>

                {/* 5 Selectable Radial Sector Triggers */}
                <div
                  role="tablist"
                  aria-label="Custom solutions radial dial"
                  className="contents"
                >
                  {CUSTOM_SOLUTIONS.map((solution, idx) => {
                    const rad = ((idx * stepDeg - 90) * Math.PI) / 180;
                    const leftPct = (
                      50 +
                      ORBIT_RADIUS_PCT * Math.cos(rad)
                    ).toFixed(2);
                    const topPct = (
                      50 +
                      ORBIT_RADIUS_PCT * Math.sin(rad)
                    ).toFixed(2);
                    const isSelected = idx === activeIndex;

                    return (
                      <button
                        key={solution.id}
                        id={`solution-tab-${solution.id}`}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-controls={`solution-panel-${solution.id}`}
                        onClick={() => selectSolution(idx)}
                        onKeyDown={(e) => handleTabKeyDown(e, idx)}
                        style={{
                          left: `${leftPct}%`,
                          top: `${topPct}%`,
                        }}
                        className="group absolute z-10 flex h-[60px] w-[76px] -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-ink)] sm:h-[68px] sm:w-[88px]"
                      >
                        <SolutionIcon id={solution.id} active={isSelected} />
                        <span
                          className={`text-[10px] leading-none tracking-tight transition-colors duration-200 sm:text-[11px] ${
                            isSelected
                              ? "font-semibold text-[var(--text-primary)]"
                              : "font-medium text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]"
                          }`}
                        >
                          {solution.wheelLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            {/* Right Column: Clean Editorial Reading Pane (all 5 panels kept in SSR DOM for crawlers) */}
            <Reveal variant="right" delayMs={150} className="lg:col-span-7">
              {CUSTOM_SOLUTIONS.map((solution, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <article
                    key={solution.id}
                    id={`solution-panel-${solution.id}`}
                    role="tabpanel"
                    aria-labelledby={`solution-tab-${solution.id}`}
                    hidden={!isSelected}
                    className={`card-elevation ${
                      isSelected ? "flex" : "hidden"
                    } min-h-[430px] flex-col justify-between rounded-2xl border border-[var(--border-medium)] bg-[var(--surface-card)] p-6 sm:min-h-[416px] sm:p-8`}
                  >
                    <div>
                      <h3 className="font-heading text-xl font-bold leading-snug text-[var(--text-primary)] sm:text-2xl">
                        {solution.title}
                      </h3>

                      <p className="mt-3 text-sm font-medium leading-[1.6] text-[var(--text-primary)]/95 sm:text-base">
                        {solution.summary}
                      </p>

                      <p className="mt-3.5 max-w-[60ch] text-sm leading-[1.7] text-[var(--text-secondary)]">
                        {solution.description}
                      </p>

                      <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-[var(--border-divider)] pt-5 text-xs font-medium text-[var(--text-secondary)] sm:grid-cols-3">
                        {solution.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[var(--accent-ink)]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Footer Actions */}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-divider)] pt-5">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        {CUSTOM_SOLUTIONS.map((sol, dotIdx) => (
                          <span
                            key={sol.id}
                            className={`h-1.5 rounded-full transition-[width,background-color] duration-200 ${
                              dotIdx === activeIndex
                                ? "w-5 bg-[var(--accent-ink)]"
                                : "w-1.5 bg-[var(--dot-inactive)]"
                            }`}
                          />
                        ))}
                      </div>

                      <a
                        href="#contact"
                        onClick={(e) => {
                          e.preventDefault();
                          selectProjectAndScroll(solution.projectType);
                        }}
                        className="group inline-flex items-center gap-1.5 rounded text-xs font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-ink)]"
                      >
                        <span>Start a project</span>
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden="true"
                          className="h-3.5 w-3.5 transition-transform duration-[240ms] ease-[var(--ease-out)] group-hover:translate-x-1"
                        >
                          <path
                            d="M3.5 8h9M8.5 4l4 4-4 4"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </a>
                    </div>
                  </article>
                );
              })}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
