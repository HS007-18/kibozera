import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found. Return to Kibozera.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className="flex min-h-[78vh] items-center justify-center bg-[#0C0C0C] px-5 pt-28 pb-20 text-center sm:px-6">
      <div className="card-elevation w-full max-w-lg rounded-2xl border border-white/14 bg-[#161616] px-6 py-10 sm:px-10">
        <h1 className="font-heading text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
          Page not found.
        </h1>
        <p className="mt-3 text-sm leading-[1.6] text-[#C4C4C4]">
          The page you requested does not exist or has moved. Return to the
          homepage to review our services, products, or contact our team.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="pressable inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#DAFF01]/50 bg-[#DAFF01] px-6 py-2.5 text-sm font-semibold text-[#0C0C0C] hover:bg-[#E5FF47] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Back to Home
          </Link>
          <Link
            href="/#contact"
            className="pressable inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/16 bg-white/[0.04] px-6 py-2.5 text-sm font-medium text-white hover:border-[#DAFF01]/55 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DAFF01]"
          >
            Start a Project
          </Link>
        </div>
      </div>
    </section>
  );
}
