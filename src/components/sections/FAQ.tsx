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
      className="border-t border-[var(--border-divider)] bg-[var(--surface-canvas)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h2
              id="faq-heading"
              className="font-heading text-center text-2xl font-bold leading-tight text-[var(--text-primary)] sm:text-3xl md:text-[34px]"
            >
              Clear answers before we start.
            </h2>
          </Reveal>

          <dl className="mt-10 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;

              return (
                <div key={item.question} className="py-5">
                  <Reveal delayMs={idx * 65}>
                    <dt>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        className="flex w-full cursor-pointer items-center justify-between gap-6 rounded text-left text-base font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-ink)]"
                      >
                        <span>{item.question}</span>
                        <span
                          aria-hidden="true"
                          className="relative flex h-5 w-5 shrink-0 items-center justify-center text-[var(--text-secondary)]"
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
                        <p className="pt-3 pr-8 text-sm leading-[1.65] text-[var(--text-secondary)]">
                          {item.answer}
                        </p>
                      </div>
                    </dd>
                  </Reveal>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
