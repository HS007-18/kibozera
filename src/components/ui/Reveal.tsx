"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

export type RevealVariant = "up" | "left" | "right" | "scale" | "fade";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  variant?: RevealVariant;
}

export default function Reveal({
  children,
  className = "",
  delayMs = 0,
  variant = "up",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      el.setAttribute("data-reveal", "visible");
      return;
    }

    // Enter observer: symmetrical margins clear fixed header (~96px) on scroll-up and bottom edge on scroll-down
    const enterObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.setAttribute("data-reveal", "visible");
          }
        }
      },
      {
        threshold: 0.06,
        rootMargin: "-104px 0px -96px 0px",
      }
    );

    // Exit observer: re-primes directionally only after element is 100% off-screen (zero flicker)
    const exitObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            const rect = entry.boundingClientRect;
            const exitedTop = rect.bottom <= 0;
            el.setAttribute("data-reveal", exitedTop ? "hidden-above" : "");
          }
        }
      },
      {
        threshold: 0,
        rootMargin: "0px",
      }
    );

    enterObserver.observe(el);
    exitObserver.observe(el);

    return () => {
      enterObserver.disconnect();
      exitObserver.disconnect();
    };
  }, []);

  const style =
    delayMs > 0
      ? ({ "--reveal-delay": `${delayMs}ms` } as CSSProperties)
      : undefined;

  return (
    <div
      ref={ref}
      data-reveal=""
      data-reveal-variant={variant !== "up" ? variant : undefined}
      style={style}
      className={className}
    >
      {children}
    </div>
  );
}
