import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/data/site";
import Reveal from "@/components/ui/Reveal";

export default function Footer() {
  return (
    <footer
      className="w-full bg-[var(--surface-canvas)] text-[var(--text-muted)]"
      aria-label="Site footer"
    >
      <div className="mx-auto max-w-6xl border-t border-[var(--border-divider)] px-6 py-8 sm:px-10 lg:px-14">
        <Reveal variant="fade">
          <div className="flex flex-col items-start justify-between gap-4 text-xs sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-md border border-[var(--border-strong)] bg-white/95 p-0.5">
                <Image
                  src={BRAND.logoPath}
                  alt="Kibozera Logo"
                  width={28}
                  height={28}
                  className="h-full w-full object-contain"
                />
              </span>
              <p className="text-[var(--text-secondary)]">
                © 2026 {BRAND.name}. {BRAND.legalLine} · Tiruppur, Tamil Nadu, India.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <Link
                href="/privacy"
                className="rounded text-[var(--text-muted)] transition-colors duration-150 hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-ink)]"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="rounded text-[var(--text-muted)] transition-colors duration-150 hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-ink)]"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
