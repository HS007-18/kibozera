"use client";

import { useEffect, useRef, useState } from "react";
import { PROCESS_STEPS } from "@/data/site";
import Reveal from "@/components/ui/Reveal";

const PART_ONE = "We Listen...";
const PART_TWO = " Before We Build...";
const SLOGAN = `${PART_ONE}${PART_TWO}`;

export default function Process() {
  const [charCount, setCharCount] = useState(0);
  const [done, setDone] = useState(false);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let timerId: number | undefined;
    let doneTimerId: number | undefined;

    const startTyping = () => {
      if (startedRef.current) return;
      startedRef.current = true;

      if (prefersReducedMotion) {
        setCharCount(SLOGAN.length);
        setDone(true);
        return;
      }

      let current = 0;
      const tick = () => {
        current += 1;
        setCharCount(current);
        if (current < SLOGAN.length) {
          let delay = 45;
          if (current === PART_ONE.length) {
            delay = 320; // Pause briefly after "We listen..."
          } else if (SLOGAN[current - 1] === ".") {
            delay = 125; // Deliberate cadence on ellipsis dots
          }
          timerId = window.setTimeout(tick, delay);
        } else {
          doneTimerId = window.setTimeout(() => setDone(true), 1200);
        }
      };

      timerId = window.setTimeout(tick, 90);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          startTyping();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);

    return () => {
      startedRef.current = false;
      observer.disconnect();
      if (timerId !== undefined) window.clearTimeout(timerId);
      if (doneTimerId !== undefined) window.clearTimeout(doneTimerId);
    };
  }, []);

  const part1Text = PART_ONE.slice(0, Math.min(charCount, PART_ONE.length));
  const part2Text =
    charCount > PART_ONE.length
      ? PART_TWO.slice(0, charCount - PART_ONE.length)
      : "";

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-t border-[var(--border-divider)] bg-[var(--surface-band)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <h2
          ref={headingRef}
          id="process-heading"
          className="font-heading max-w-3xl text-2xl font-bold leading-[1.25] tracking-[-0.01em] [word-spacing:0.05em] text-[var(--text-primary)] sm:text-3xl md:text-[34px]"
        >
          <span className="sr-only">{SLOGAN}</span>
          <span className="grid" aria-hidden="true">
            {/* Invisible spacer locks exact bounding box across desktop & mobile */}
            <span className="invisible col-start-1 row-start-1 select-none">
              <span>{PART_ONE}</span>
              <span className="text-[var(--accent-ink)]">{PART_TWO}</span>
            </span>
            <span className="col-start-1 row-start-1">
              <span className="text-[var(--text-primary)]">{part1Text}</span>
              <span className="text-[var(--accent-ink)]">{part2Text}</span>
              <span
                className={`ml-1.5 inline-block h-[0.86em] w-[3px] translate-y-[0.08em] rounded-full bg-[var(--accent-ink)] transition-opacity duration-500 ${
                  done ? "opacity-0" : "opacity-100"
                }`}
              />
            </span>
          </span>
        </h2>

        <Reveal delayMs={80}>
          <div className="mt-10 grid grid-cols-1 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-[var(--border-subtle)]">
            {PROCESS_STEPS.map((step, idx) => (
              <div
                key={step.number}
                className={`py-7 sm:px-6 ${
                  idx === 0 ? "sm:pl-0" : ""
                } ${idx === PROCESS_STEPS.length - 1 ? "lg:pr-0" : ""} ${
                  idx >= 2 ? "sm:border-t sm:border-[var(--border-subtle)] lg:border-t-0" : ""
                } ${idx % 2 === 1 ? "sm:border-l sm:border-[var(--border-subtle)] lg:border-l-0" : ""}`}
              >
                <span className="font-mono-index text-[var(--accent-ink)]">
                  {step.number}
                </span>
                <h3 className="font-heading mt-3 text-lg font-bold text-[var(--text-primary)]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.6] text-[var(--text-secondary)]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
