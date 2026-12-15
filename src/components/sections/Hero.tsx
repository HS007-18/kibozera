"use client";

import Link from "next/link";
import Image from "next/image";
import HeroOrbitalShowcase from "@/components/ui/HeroOrbitalShowcase";

export default function Hero() {
  return (
    <section
      className="relative flex min-h-[calc(100svh-88px)] items-center overflow-hidden bg-[#050608] py-8 md:py-12"
      aria-label="Kibozera — AI & Automation Studio"
    >
      {/* Subtle atmospheric radial glow + watermark */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <Image
          src="/kz.png"
          alt=""
          fill
          priority
          fetchPriority="high"
          className="object-cover object-center opacity-[0.04]"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 75% 42%, rgba(45, 91, 255, 0.14), transparent 52%), radial-gradient(circle at 18% 24%, rgba(87, 27, 193, 0.1), transparent 48%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050608]/75 via-[#050608]/55 to-[#050608]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: 2-Line Headline + Plain Human Copy + CTAs */}
          <div className="flex flex-col items-start text-left lg:col-span-6">
            <h1 className="font-display-lg text-[clamp(2.05rem,4.6vw,4.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white">
              {/* Semantic text for crawlers and screen readers */}
              <span className="sr-only">
                Kibozera — AI Agents, Workflow Automation &amp; Web Studio
              </span>

              {/* Visual 2-line wrap */}
              <span aria-hidden="true" className="block">
                <span className="block whitespace-nowrap">We Listen Before</span>
                <span className="block text-primary">We Build.</span>
              </span>
            </h1>

            <p className="font-body-md mt-5 max-w-xl text-base leading-relaxed text-on-surface sm:text-lg">
              We build custom AI agents, local-first model setups, practical
              WhatsApp &amp; browser automations, and fast websites for
              businesses worldwide.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <Link
                href="/contact"
                className="pressable btn-primary min-h-[48px] w-full rounded-full px-7 text-sm sm:w-auto sm:text-base"
              >
                <span>Start a Project</span>
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="h-4 w-4"
                >
                  <path
                    d="M3 8h10M8.5 3.5 13 8l-4.5 4.5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>

              <Link
                href="/services"
                className="pressable btn-secondary min-h-[48px] w-full rounded-full px-7 text-sm sm:w-auto sm:text-base"
              >
                Explore Our Services
              </Link>
            </div>

            {/* Clean Left-Aligned Trust Strip */}
            <ul className="mt-8 flex w-full flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-white/10 pt-5 text-xs text-on-surface-variant font-label-sm">
              <li className="flex items-center gap-2">
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                  className="h-4 w-4 text-primary"
                >
                  <path
                    d="M10 2.5l6 2.8v4.3c0 3.7-2.4 6.9-6 8-3.6-1.1-6-4.3-6-8V5.3l6-2.8z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
                <span>Private &amp; Local-First AI</span>
              </li>
              <li className="flex items-center gap-2">
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                  className="h-4 w-4 text-primary"
                >
                  <rect
                    x="3"
                    y="4"
                    width="14"
                    height="12"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M6.5 8.5L8.8 10.5 6.5 12.5M10.5 12.5h3"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>OpenWA &amp; Playwright Tooling</span>
              </li>
              <li className="flex items-center gap-2">
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                  className="h-4 w-4 text-primary"
                >
                  <circle
                    cx="10"
                    cy="10"
                    r="7"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M3.5 10h13M10 3c1.8 2 2.7 4.4 2.7 7s-.9 5-2.7 7c-1.8-2-2.7-4.4-2.7-7S8.2 5 10 3z"
                    stroke="currentColor"
                    strokeWidth="1.3"
                  />
                </svg>
                <span>Based in Tamil Nadu · Serving Worldwide</span>
              </li>
            </ul>
          </div>

          {/* Right Column: Orbital Motion Graphic */}
          <div className="lg:col-span-6">
            <HeroOrbitalShowcase />
          </div>
        </div>
      </div>
    </section>
  );
}
