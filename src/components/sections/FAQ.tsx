"use client";

import { useState } from "react";
import Reveal from "../ui/Reveal";
import { faqs, FAQItem } from "@/data/faqs";

export type { FAQItem };



export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    // Single-open accordion: collapses previous when new one opens
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-14 md:py-20 relative overflow-hidden bg-[#050608]" id="faq">
      <div className="max-w-3xl mx-auto px-5 md:px-margin-desktop relative z-10">
        <Reveal>
          <div className="text-center mb-10 md:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-label-sm text-label-sm mb-3">
              FREQUENTLY ASKED QUESTIONS
            </div>
            <h2 className="font-headline-md text-2xl md:text-4xl font-bold text-white mb-3">
              Common Questions
            </h2>
            <div className="h-0.5 w-16 bg-primary/40 mx-auto rounded-full mb-3" />
            <p className="text-on-surface-variant text-sm md:text-base max-w-xl mx-auto leading-relaxed">
              Direct, factual answers about our engineering capabilities, tools, and collaboration model.
            </p>
          </div>
        </Reveal>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className={`rounded-xl border transition-colors duration-200 overflow-hidden ${
                  isOpen
                    ? "border-primary/40 bg-white/[0.03]"
                    : "border-white/10 bg-white/[0.015] hover:border-white/20 hover:bg-white/[0.025]"
                }`}
              >
                <button
                  type="button"
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer focus:outline-none"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-sm md:text-base text-white leading-snug">
                    {faq.question}
                  </span>
                  <span
                    className={`material-symbols-outlined text-xl flex-shrink-0 transition-transform duration-200 ${
                      isOpen ? "text-primary rotate-180" : "text-on-surface-variant"
                    }`}
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </button>

                {/* Instant text display when open, no sluggish delayed text fade-in */}
                <div
                  className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm text-on-surface-variant leading-relaxed border-t border-white/5 pt-3.5">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
