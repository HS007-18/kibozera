"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "@/data/site";
import Reveal from "@/components/ui/Reveal";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-white/10 bg-[#0C0C0C] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h2
              id="faq-heading"
              className="font-heading text-center text-2xl font-bold leading-tight text-white sm:text-3xl md:text-[34px]"
            >
              Clear answers before we start.
            </h2>
          </Reveal>

          <Reveal delayMs={80}>
            <dl className="mt-10 divide-y divide-white/12 border-y border-white/12">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;

              return (
                <div key={item.question} className="py-5">
                  <dt>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-6 rounded text-left text-base font-medium text-white transition-colors hover:text-[#DAFF01] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DAFF01]"
                    >
                      <span>{item.question}</span>
                      <span
                        aria-hidden="true"
                        className="relative flex h-5 w-5 shrink-0 items-center justify-center text-[#C4C4C4]"
                      >
                        <span className="h-[1.5px] w-3 bg-current" />
                        <span
                          className={`absolute h-3 w-[1.5px] bg-current transition-transform duration-200 ease-[var(--ease-out)] ${
                            isOpen ? "scale-y-0" : "scale-y-100"
                          }`}
                        />
                      </span>
                    </button>
                  </dt>

                  {/* Keep all answers rendered in SSR HTML DOM at all times; toggle visually via CSS Grid rows */}
                  <dd
                    id={panelId}
                    className={`grid transition-[grid-template-rows,opacity] duration-250 ease-[var(--ease-out)] ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pt-3 pr-8 text-sm leading-[1.65] text-[#C4C4C4]">
                        {item.answer}
                      </p>
                    </div>
                  </dd>
                </div>
              );
            })}
          </dl>
        </Reveal>
        </div>
      </div>
    </section>
  );
}
