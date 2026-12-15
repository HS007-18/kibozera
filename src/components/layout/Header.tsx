"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
] as const;

function isLinkActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [indicator, setIndicator] = useState<{
    left: number;
    width: number;
    visible: boolean;
  }>({ left: 0, width: 0, visible: false });

  const navTrackRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const toggleRef = useRef<HTMLButtonElement>(null);

  const activeHref =
    NAV_LINKS.find((link) => isLinkActive(pathname, link.href))?.href ?? null;
  const targetHref = hoveredHref ?? activeHref;

  useLayoutEffect(() => {
    const updateIndicator = () => {
      if (!targetHref) {
        setIndicator((prev) => (prev.visible ? { ...prev, visible: false } : prev));
        return;
      }
      const el = linkRefs.current[targetHref];
      const track = navTrackRef.current;
      if (!el || !track) return;

      setIndicator({
        left: el.offsetLeft,
        width: el.offsetWidth,
        visible: true,
      });
    };

    updateIndicator();

    const track = navTrackRef.current;
    if (!track || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(updateIndicator);
    observer.observe(track);
    return () => observer.disconnect();
  }, [targetHref]);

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

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-6 sm:pt-3.5">
      <div className="mx-auto max-w-6xl">
        <nav
          aria-label="Kibozera main navigation"
          className="relative flex h-14 items-center justify-between rounded-full border border-white/14 bg-[#0B101C]/65 pl-3 pr-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_18px_40px_-18px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:h-16 sm:pl-4 sm:pr-2.5"
        >
          {/* Specular top glass highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(184,195,255,0.45),transparent)]"
          />

          {/* Brand Logo */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            aria-label="Kibozera Home"
            className="pressable group flex min-h-[44px] items-center gap-2.5 rounded-full py-1 pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/95 p-0.5 shadow-sm transition-transform duration-200 ease-[var(--ease-out)] group-hover:scale-[1.04]">
              <Image
                src="/kz.png"
                alt="Kibozera Logo"
                width={32}
                height={32}
                className="h-full w-full object-contain"
                priority
              />
            </span>
            <span className="font-headline-md text-base font-bold tracking-wide text-white transition-colors duration-200 group-hover:text-primary sm:text-lg">
              Kibozera
            </span>
          </Link>

          {/* Desktop Transparent Nav with Cursor-Following Sliding Pill */}
          <div
            ref={navTrackRef}
            onPointerLeave={() => setHoveredHref(null)}
            className="relative hidden items-center gap-1 md:flex"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 rounded-full border border-primary/30 bg-primary/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-[transform,width,opacity] duration-200 ease-[var(--ease-out)]"
              style={{
                width: `${indicator.width}px`,
                transform: `translate3d(${indicator.left}px, 0, 0)`,
                opacity: indicator.visible ? 1 : 0,
              }}
            />

            {NAV_LINKS.map((link) => {
              const active = activeHref === link.href;
              const highlighted = targetHref === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  ref={(el) => {
                    linkRefs.current[link.href] = el;
                  }}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") {
                      setHoveredHref(link.href);
                    }
                  }}
                  aria-current={active ? "page" : undefined}
                  className={`pressable relative z-10 rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    highlighted
                      ? "text-white"
                      : "text-on-surface-variant hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-1.5">
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="pressable hidden min-h-[40px] items-center gap-1.5 rounded-full border border-white/18 bg-primary-container px-4 text-xs font-semibold text-white shadow-[0_6px_20px_-4px_rgba(45,91,255,0.55),inset_0_1px_0_rgba(255,255,255,0.22)] hover:bg-[#3b68ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:inline-flex md:px-5 md:text-sm"
            >
              <span>Start a Project</span>
            </Link>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="pressable flex h-11 w-11 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-full border border-white/12 bg-white/[0.05] hover:bg-white/[0.1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:hidden"
            >
              <span
                className={`block h-0.5 w-4.5 rounded-full bg-white transition-transform duration-200 ease-[var(--ease-out)] ${
                  menuOpen ? "translate-y-[4px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-4.5 rounded-full bg-white transition-transform duration-200 ease-[var(--ease-out)] ${
                  menuOpen ? "-translate-y-[4px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </nav>

        {/* Mobile Glass Drawer */}
        <div
          id="mobile-menu"
          aria-hidden={!menuOpen}
          className={`origin-top transition-[transform,opacity] duration-200 ease-[var(--ease-drawer)] md:hidden ${
            menuOpen
              ? "mt-2 translate-y-0 scale-100 opacity-100"
              : "pointer-events-none h-0 -translate-y-2 scale-95 overflow-hidden opacity-0"
          }`}
        >
          <div className="flex flex-col gap-1 rounded-2xl border border-white/14 bg-[#0B101C]/98 p-3 shadow-2xl backdrop-blur-2xl">
            {NAV_LINKS.map((link) => {
              const active = activeHref === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`pressable flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium transition-colors duration-150 ${
                    active
                      ? "border border-primary/25 bg-primary/15 text-white"
                      : "text-on-surface-variant hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <Link
              href="/contact"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              className="pressable mt-1.5 flex min-h-[44px] items-center justify-center rounded-xl bg-primary-container px-4 text-sm font-semibold text-white shadow-[0_6px_20px_-4px_rgba(45,91,255,0.5)] hover:bg-[#3b68ff]"
            >
              Start a Project
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
