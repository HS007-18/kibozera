"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BRAND } from "@/data/site";

const NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Products", href: "/#products" },
  { label: "Process", href: "/#process" },
  { label: "FAQ", href: "/#faq" },
  { label: "Internship", href: "/#internship" },
  { label: "Contact", href: "/#contact" },
] as const;

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [indicator, setIndicator] = useState<{
    href: string | null;
    left: number;
    width: number;
    visible: boolean;
  }>({ href: null, left: 0, width: 0, visible: false });

  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  function showPillFor(el: HTMLElement, href: string) {
    setIndicator({
      href,
      left: el.offsetLeft,
      width: el.offsetWidth,
      visible: true,
    });
  }

  function hidePill() {
    setIndicator((prev) => (prev.visible ? { ...prev, href: null, visible: false } : prev));
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-6 sm:pt-3.5">
      <div className="mx-auto max-w-6xl">
        <nav
          aria-label="Kibozera primary navigation"
          className="relative flex h-14 items-center justify-between rounded-full border border-white/14 bg-[#0C0C0C]/80 pl-3 pr-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_18px_40px_-18px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:h-16 sm:pl-4 sm:pr-2.5"
        >
          {/* Specular top glass border highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(218,255,1,0.38),transparent)]"
          />

          {/* Left: Preserved Kibozera Logo + Wordmark */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            aria-label="Kibozera Home"
            className="pressable group flex min-h-[44px] items-center gap-2.5 rounded-full py-1 pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DAFF01]"
          >
            <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg border border-white/20 bg-white/95 p-0.5 shadow-sm transition-transform duration-200 ease-[var(--ease-out)] group-hover:scale-[1.04]">
              <Image
                src={BRAND.logoPath}
                alt="Kibozera Logo"
                width={32}
                height={32}
                className="h-full w-full object-contain"
                priority
              />
            </span>
            <span className="font-heading text-base font-bold tracking-[-0.02em] text-white transition-colors duration-200 group-hover:text-[#DAFF01] sm:text-lg">
              {BRAND.name}
            </span>
          </Link>

          {/* Center Nav with Cursor-Following Sliding Pill */}
          <div
            onPointerLeave={hidePill}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                hidePill();
              }
            }}
            className="relative hidden items-center gap-1 md:flex"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 rounded-full border border-[#DAFF01]/35 bg-[#DAFF01]/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-[transform,width,opacity] duration-200 ease-[var(--ease-out)]"
              style={{
                width: `${indicator.width}px`,
                transform: `translate3d(${indicator.left}px, 0, 0)`,
                opacity: indicator.visible ? 1 : 0,
              }}
            />

            {NAV_LINKS.map((link) => {
              const highlighted = indicator.visible && indicator.href === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") {
                      showPillFor(e.currentTarget, link.href);
                    }
                  }}
                  onFocus={(e) => showPillFor(e.currentTarget, link.href)}
                  className={`pressable relative z-10 rounded-full px-3 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DAFF01] lg:px-4 ${
                    highlighted
                      ? "text-white"
                      : "text-[#C4C4C4] hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right Primary CTA + Mobile Drawer Toggle */}
          <div className="flex items-center gap-1.5">
            <Link
              href="/#contact"
              onClick={() => setMenuOpen(false)}
              className="pressable hidden min-h-[40px] items-center gap-1.5 rounded-full border border-[#DAFF01]/50 bg-[#DAFF01] px-4 text-xs font-semibold text-[#0C0C0C] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] hover:bg-[#E5FF47] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:inline-flex md:px-5 md:text-sm"
            >
              <span>Start a Project</span>
            </Link>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="pressable flex h-11 w-11 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-full border border-white/14 bg-white/[0.05] text-white transition-colors hover:border-[#DAFF01]/40 hover:bg-white/[0.1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DAFF01] md:hidden"
            >
              <span
                className={`block h-0.5 w-4 rounded-full bg-current transition-transform duration-200 ease-[var(--ease-out)] ${
                  menuOpen ? "translate-y-[4px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-4 rounded-full bg-current transition-transform duration-200 ease-[var(--ease-out)] ${
                  menuOpen ? "-translate-y-[4px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </nav>

        {/* Mobile Glass Slide-Down Drawer */}
        <div
          id="mobile-menu"
          aria-hidden={!menuOpen}
          className={`origin-top transition-[transform,opacity] duration-200 ease-[var(--ease-drawer)] md:hidden ${
            menuOpen
              ? "mt-2 translate-y-0 scale-100 opacity-100"
              : "pointer-events-none h-0 -translate-y-2 scale-95 overflow-hidden opacity-0"
          }`}
        >
          <div className="flex flex-col gap-1 rounded-2xl border border-white/14 bg-[#121212]/98 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_24px_48px_-16px_rgba(0,0,0,0.95)] backdrop-blur-2xl">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                className="pressable flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium text-[#C4C4C4] transition-colors duration-150 hover:bg-white/[0.06] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DAFF01]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              className="pressable mt-1.5 flex min-h-[44px] items-center justify-center rounded-xl bg-[#DAFF01] px-4 text-sm font-semibold text-[#0C0C0C] hover:bg-[#E5FF47] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Start a Project
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
