import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found | Kibozera",
  description: "The page you are looking for doesn't exist. Return to Kibozera's homepage.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center px-5 text-center bg-[#050608]">
      <div className="max-w-xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-label-sm text-xs mb-4">
          404 — PAGE NOT FOUND
        </div>
        <h1 className="font-display-lg text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
          This Page Doesn&apos;t Exist
        </h1>
        <p className="text-on-surface-variant text-base mb-8 leading-relaxed">
          The link you followed may be broken or the page has moved. Head back to the homepage or explore our engineering disciplines.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/">
            <button className="btn-primary w-full sm:w-auto px-6 py-2.5">
              Back to Home
            </button>
          </Link>
          <Link href="/services">
            <button className="btn-secondary w-full sm:w-auto px-6 py-2.5">
              Explore Services
            </button>
          </Link>
          <Link href="/contact">
            <button className="btn-secondary w-full sm:w-auto px-6 py-2.5">
              Contact Us
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
