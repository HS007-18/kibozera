"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

interface OrbitDiscipline {
  id: string;
  label: string;
  shortDesc: string;
  href: string;
  accent: string;
  icon: "agents" | "rag" | "workflow" | "chatbot" | "web" | "portal";
}

const DISCIPLINES: readonly OrbitDiscipline[] = [
  {
    id: "ai-agents",
    label: "AI Agents & Local AI",
    shortDesc: "Private on-premise LLMs & autonomous tool-using agents",
    href: "/services/ai-agents",
    accent: "#60A5FA",
    icon: "agents",
  },
  {
    id: "rag-systems",
    label: "RAG & Fine-Tuning",
    shortDesc: "Grounded document retrieval & domain-tuned models",
    href: "/services/rag-systems",
    accent: "#A78BFA",
    icon: "rag",
  },
  {
    id: "workflow-automation",
    label: "WhatsApp & Browser",
    shortDesc: "Self-hosted OpenWA & Playwright automation pipelines",
    href: "/services/workflow-automation",
    accent: "#38BDF8",
    icon: "workflow",
  },
  {
    id: "ai-chatbots",
    label: "AI Support Bots",
    shortDesc: "24/7 cited web & WhatsApp customer support assistants",
    href: "/services/ai-chatbots",
    accent: "#34D399",
    icon: "chatbot",
  },
  {
    id: "website-design-hosting",
    label: "Websites & Hosting",
    shortDesc: "Fast Next.js sites wired straight to your AI & CRM",
    href: "/services/website-design-hosting",
    accent: "#F472B6",
    icon: "web",
  },
  {
    id: "custom-portals",
    label: "Custom Ops Portals",
    shortDesc: "Role-based internal portals replacing manual spreadsheets",
    href: "/services",
    accent: "#FBBF24",
    icon: "portal",
  },
] as const;

function DisciplineIcon({
  icon,
  color,
}: {
  icon: OrbitDiscipline["icon"];
  color: string;
}) {
  const props = {
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": true as const,
    className: "h-4 w-4 sm:h-5 sm:w-5",
    style: { color },
  };

  switch (icon) {
    case "agents":
      return (
        <svg {...props}>
          <rect x="4" y="6" width="16" height="12" rx="3" stroke="currentColor" strokeWidth="1.7" />
          <path d="M9 11.5h.01M15 11.5h.01M9.5 15h5M12 3v3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "rag":
      return (
        <svg {...props}>
          <ellipse cx="12" cy="6.5" rx="7" ry="2.6" stroke="currentColor" strokeWidth="1.7" />
          <path d="M5 6.5v5c0 1.45 3.13 2.6 7 2.6s7-1.15 7-2.6v-5M5 11.5v5c0 1.45 3.13 2.6 7 2.6s7-1.15 7-2.6v-5" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case "workflow":
      return (
        <svg {...props}>
          <rect x="3.5" y="4" width="6.5" height="6.5" rx="1.6" stroke="currentColor" strokeWidth="1.7" />
          <rect x="14" y="13.5" width="6.5" height="6.5" rx="1.6" stroke="currentColor" strokeWidth="1.7" />
          <path d="M10 7.25h4.25A2.75 2.75 0 0 1 17 10v3.5M14 16.75H9.75A2.75 2.75 0 0 1 7 14v-3.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "chatbot":
      return (
        <svg {...props}>
          <path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v6A2.5 2.5 0 0 1 16.5 15H10l-4.5 4v-4A2.5 2.5 0 0 1 5 12.5v-6z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M9 9.5h6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "web":
      return (
        <svg {...props}>
          <rect x="3" y="4.5" width="18" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M3 9h18M9.5 13l-2 1.5 2 1.5M14.5 13l2 1.5-2 1.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "portal":
      return (
        <svg {...props}>
          <rect x="3.5" y="4" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
          <rect x="13.5" y="4" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
          <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
          <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
  }
}

export default function HeroOrbitalShowcase() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setInterval(() => {
      setStep((prev) => prev + 1);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  const count = DISCIPLINES.length;
  const activeIndex = ((step % count) + count) % count;
  const activeItem = DISCIPLINES[activeIndex];
  const rotationDeg = reducedMotion ? 0 : -step * (360 / count);

  function bringToSpotlight(targetIdx: number) {
    if (reducedMotion) {
      setStep(targetIdx);
      return;
    }
    const current = ((step % count) + count) % count;
    let delta = targetIdx - current;
    if (delta > count / 2) delta -= count;
    if (delta < -count / 2) delta += count;
    setStep((prev) => prev + delta);
  }

  return (
    <div
      className="flex flex-col items-center"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setPaused(true);
      }}
      onPointerLeave={() => setPaused(false)}
    >
      {/* Orbital Stage */}
      <div className="hero-orbit-stage relative mx-auto aspect-square w-full max-w-[330px] select-none sm:max-w-[440px] lg:max-w-[468px]">
        {/* Deep space ambient aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-6 rounded-full opacity-90 blur-2xl"
          style={{
            background: `radial-gradient(circle at 50% 42%, ${activeItem.accent}28, rgba(45, 91, 255, 0.14) 46%, transparent 72%)`,
            transition: "background 450ms ease",
          }}
        />

        {/* Concentric dashed orbit rings */}
        <svg
          viewBox="0 0 460 460"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <circle
            cx="230"
            cy="230"
            r="204"
            fill="none"
            stroke="rgba(184, 195, 255, 0.1)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle
            cx="230"
            cy="230"
            r="168"
            fill="none"
            stroke="rgba(184, 195, 255, 0.16)"
            strokeWidth="1.2"
            strokeDasharray="3 5"
          />
          <circle
            cx="230"
            cy="230"
            r="96"
            fill="none"
            stroke="rgba(56, 189, 248, 0.14)"
            strokeWidth="1"
          />
          {/* Top spotlight focal halo */}
          <circle
            cx="230"
            cy="58"
            r="46"
            fill="url(#spotlight-top-glow)"
          />
          <defs>
            <radialGradient id="spotlight-top-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={activeItem.accent} stopOpacity="0.28" />
              <stop offset="100%" stopColor={activeItem.accent} stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>

        {/* Center Kibozera Medallion */}
        <div className="absolute left-1/2 top-1/2 z-20 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/18 bg-[#0A101E]/92 shadow-[0_0_45px_-10px_rgba(45,91,255,0.55),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-xl sm:h-32 sm:w-32">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/95 p-1 shadow-sm sm:h-12 sm:w-12">
            <Image
              src="/kz.png"
              alt="Kibozera Core"
              width={48}
              height={48}
              priority
              className="h-full w-full object-contain"
            />
          </span>
          <span className="font-headline-md mt-1.5 text-xs font-bold tracking-wide text-white sm:text-sm">
            Kibozera
          </span>
          <span className="text-[9px] text-[#9FB2D4] sm:text-[10px]">
            Core Systems
          </span>
        </div>

        {/* Rotating Ring Container */}
        <div
          className="absolute inset-0 z-30 transition-transform duration-[680ms] ease-[var(--ease-out)]"
          style={{
            transform: `rotate(${rotationDeg}deg)`,
          }}
        >
          {DISCIPLINES.map((item, idx) => {
            const angleDeg = idx * (360 / count);
            const innerDeg = -angleDeg - rotationDeg;
            const isSpotlight = idx === activeIndex;

            return (
              <div
                key={item.id}
                className="absolute left-1/2 top-1/2 transition-transform duration-[680ms] ease-[var(--ease-out)]"
                style={{
                  transform: `translate(-50%, -50%) rotate(${angleDeg}deg) translateY(calc(-1 * var(--orbit-r))) rotate(${innerDeg}deg)`,
                }}
              >
                <button
                  type="button"
                  onClick={() => bringToSpotlight(idx)}
                  aria-pressed={isSpotlight}
                  aria-label={`${item.label}: ${item.shortDesc}`}
                  className={`pressable group flex w-[92px] cursor-pointer flex-col items-center rounded-2xl border px-2 py-2 text-center backdrop-blur-xl transition-[transform,opacity,border-color,background-color,box-shadow] duration-[420ms] ease-[var(--ease-out)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-[118px] sm:px-3 sm:py-2.5 ${
                    isSpotlight
                      ? "scale-[1.08] border-white/25 bg-[#0F1930]/95 opacity-100 shadow-[0_18px_36px_-14px_rgba(45,91,255,0.65),inset_0_1px_0_rgba(255,255,255,0.2)]"
                      : "scale-[0.92] border-white/10 bg-[#090E1B]/78 opacity-65 hover:border-white/20 hover:opacity-95"
                  }`}
                >
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-xl border transition-colors duration-300 sm:h-9 sm:w-9"
                    style={{
                      backgroundColor: isSpotlight
                        ? `${item.accent}24`
                        : "rgba(255,255,255,0.04)",
                      borderColor: isSpotlight
                        ? `${item.accent}60`
                        : "rgba(255,255,255,0.1)",
                    }}
                  >
                    <DisciplineIcon icon={item.icon} color={item.accent} />
                  </span>
                  <span className="mt-1.5 line-clamp-2 text-[10px] font-semibold leading-tight text-white sm:text-[11.5px]">
                    {item.label}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Spotlight Readout Bar */}
      <div className="mt-2 flex max-w-md flex-wrap items-center justify-center gap-2.5 rounded-2xl border border-white/10 bg-[#0A101D]/85 px-4 py-2.5 text-center backdrop-blur-md">
        <span
          className="h-2 w-2 shrink-0 rounded-full"
          style={{ backgroundColor: activeItem.accent }}
          aria-hidden="true"
        />
        <span className="text-xs text-on-surface-variant">
          <strong className="font-semibold text-white">{activeItem.label}:</strong>{" "}
          {activeItem.shortDesc}
        </span>
        <Link
          href={activeItem.href}
          className="pressable inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-white"
        >
          <span>Explore</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
