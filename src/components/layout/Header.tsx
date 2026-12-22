"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BRAND } from "@/data/site";
import ThemeToggle from "@/components/theme/ThemeToggle";

const NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Products", href: "/#products" },
  { label: "Process", href: "/#process" },
  { label: "Careers", href: "/#careers" },
  { label: "FAQ", href: "/#faq" },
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
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-8 sm:pt-3.5 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <nav
          aria-label="Kibozera primary navigation"
          className="relative flex h-14 items-center justify-between rounded-full border border-[var(--border-medium)] bg-[var(--surface-glass)] pl-3 pr-2 shadow-[var(--shadow-nav)] backdrop-blur-xl sm:h-16 sm:pl-4 sm:pr-2.5"
        >
          {/* Specular top glass border highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-[linear-gradient(90deg,transparent,var(--accent-ring),transparent)]"
          />

          {/* Left: Preserved Kibozera Logo + Wordmark */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            aria-label="Kibozera Home"
            className="pressable group flex min-h-[44px] items-center gap-2.5 rounded-full py-1 pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-ink)]"
          >
            <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg border border-[var(--border-strong)] bg-white/95 p-0.5 shadow-sm transition-transform duration-200 ease-[var(--ease-out)] group-hover:scale-[1.04]">
              <Image
                src={BRAND.logoPath}
                alt="Kibozera Logo"
                width={32}
                height={32}
                className="h-full w-full object-contain"
                priority
              />
            </span>
            <span className="font-heading text-base font-bold tracking-[-0.02em] text-[var(--text-primary)] transition-colors duration-200 group-hover:text-[var(--accent-ink)] sm:text-lg">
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
              className="pointer-events-none absolute inset-y-0 left-0 rounded-full border border-[var(--accent-ring)] bg-[var(--accent-soft)] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-[transform,width,opacity] duration-200 ease-[var(--ease-out)]"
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
                  className={`pressable relative z-10 rounded-full px-3 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-ink)] lg:px-4 ${
                    highlighted
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right Theme Toggle + Primary CTA + Mobile Drawer Toggle */}
          <div className="flex items-center gap-1.5">
            <ThemeToggle className="h-9 w-9 sm:h-10 sm:w-10" />

            <Link
              href="/#contact"
              onClick={() => setMenuOpen(false)}
              className="pressable hidden min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--accent-fill-border)] bg-[var(--accent-fill)] px-4 text-xs font-semibold text-[var(--accent-on-fill)] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] hover:bg-[var(--accent-fill-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-primary)] sm:inline-flex md:px-5 md:text-sm"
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
              className="pressable flex h-11 w-11 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-full border border-[var(--border-medium)] bg-[var(--surface-chip)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-ring)] hover:bg-[var(--surface-chip-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-ink)] md:hidden"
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
          <div className="flex flex-col gap-1 rounded-2xl border border-[var(--border-medium)] bg-[var(--surface-glass-strong)] p-3 shadow-[var(--shadow-drawer)] backdrop-blur-2xl">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                className="pressable flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--surface-chip)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-ink)]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              className="pressable mt-1.5 flex min-h-[44px] items-center justify-center rounded-xl border border-[var(--accent-fill-border)] bg-[var(--accent-fill)] px-4 text-sm font-semibold text-[var(--accent-on-fill)] hover:bg-[var(--accent-fill-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-primary)]"
            >
              Start a Project
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
