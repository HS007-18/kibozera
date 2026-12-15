import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/data/site";

export default function Footer() {
  return (
    <footer
      className="w-full bg-[#0C0C0C] text-[#93948E]"
      aria-label="Site footer"
    >
      <div className="mx-auto max-w-6xl border-t border-white/10 px-5 py-8 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 text-xs sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-md border border-white/20 bg-white/95 p-0.5">
              <Image
                src={BRAND.logoPath}
                alt="Kibozera Logo"
                width={28}
                height={28}
                className="h-full w-full object-contain"
              />
            </span>
            <p className="text-[#C4C4C4]/80">
              © 2026 {BRAND.name}. {BRAND.legalLine} · Tiruppur, Tamil Nadu, India.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/privacy"
              className="rounded text-[#93948E] transition-colors duration-150 hover:text-[#DAFF01] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DAFF01]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="rounded text-[#93948E] transition-colors duration-150 hover:text-[#DAFF01] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DAFF01]"
            >
              Terms of Service
            </Link>
            <a
              href="/llms.txt"
              className="rounded text-[#93948E]/80 transition-colors duration-150 hover:text-[#DAFF01] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DAFF01]"
            >
              llms.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
