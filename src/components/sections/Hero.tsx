"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

const FULL_HEADLINE = "We Listen Before We Automate";

export default function Hero() {
  const [displayed, setDisplayed] = useState(FULL_HEADLINE);
  const [isTyping, setIsTyping] = useState(false);
  const [done, setDone] = useState(true);

  useEffect(() => {
    // Start typewriter after hydration
    setDisplayed("");
    setDone(false);
    setIsTyping(true);

    const startTimeout = setTimeout(() => {
      let idx = 0;
      const interval = setInterval(() => {
        idx++;
        setDisplayed(FULL_HEADLINE.slice(0, idx));
        if (idx >= FULL_HEADLINE.length) {
          clearInterval(interval);
          setDone(true);
          setIsTyping(false);
        }
      }, 55);
      return () => clearInterval(interval);
    }, 200);
    return () => clearTimeout(startTimeout);
  }, []);

  return (
    <section
      className="relative flex items-center justify-center overflow-hidden py-10 md:py-16 bg-[#050608]"
      aria-label="Kibozera — AI & Automation Studio"
    >
      {/* Background image — preloaded via layout */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <Image
          src="/kz.png"
          alt=""
          fill
          priority
          fetchPriority="high"
          className="object-cover object-center opacity-[0.07]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050608]/90 via-[#050608]/70 to-[#050608]" />
      </div>

      <div className="max-w-4xl mx-auto px-5 md:px-margin-desktop flex flex-col items-center justify-center gap-4 w-full relative z-10 text-center">
        {/* Live indicator badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary font-label-sm text-label-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
          </span>
          AI &amp; AUTOMATION STUDIO · TIRUPPUR, INDIA
        </div>

        {/* H1 — SSR-safe: full text always in DOM for Google & LLM crawling */}
        <div className="min-h-[64px] sm:min-h-[80px] md:min-h-[100px] flex items-center justify-center w-full my-2">
          <h1 className="font-display-lg text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-bold leading-[1.15] text-white">
            {/* Semantic text for crawlers and screen readers */}
            <span className="sr-only">Kibozera — AI Agents, Workflow Automation &amp; Web Studio</span>
            
            {/* Visual typewriter for human visitors */}
            <span aria-hidden="true">
              {displayed || FULL_HEADLINE}
              {!done && isTyping && (
                <span className="inline-block animate-blink border-r-4 border-primary ml-1 h-[0.85em] align-middle" />
              )}
            </span>
          </h1>
        </div>

        {/* Value proposition — direct, plain English */}
        <p className="font-body-md text-on-surface max-w-2xl leading-relaxed text-base md:text-lg">
          We build custom AI agents, local-first model setups, practical WhatsApp &amp; browser automations, and fast websites for businesses worldwide.
        </p>

        {/* CTAs using unified button system */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mt-3 w-full sm:w-auto">
          <Link href="/contact" className="w-full sm:w-auto">
            <button className="btn-primary w-full sm:w-auto text-sm md:text-base px-6 py-3">
              <span>Start a Project</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </button>
          </Link>
          <Link href="/services" className="w-full sm:w-auto">
            <button className="btn-secondary w-full sm:w-auto text-sm md:text-base px-6 py-3">
              Explore Our Services
            </button>
          </Link>
        </div>

        {/* Trust strip — single clean row on desktop, wrapping cleanly on mobile */}
        <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap justify-center gap-x-6 gap-y-2.5 text-xs text-on-surface-variant font-label-sm w-full">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[16px] text-primary" aria-hidden="true">security</span>
            <span>Private &amp; Local-First AI</span>
          </div>
          <span className="hidden sm:inline text-white/20">•</span>
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[16px] text-primary" aria-hidden="true">terminal</span>
            <span>OpenWA &amp; Playwright Tooling</span>
          </div>
          <span className="hidden sm:inline text-white/20">•</span>
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[16px] text-primary" aria-hidden="true">public</span>
            <span>Based in Tamil Nadu · Serving Worldwide</span>
          </div>
        </div>
      </div>
    </section>
  );
}
