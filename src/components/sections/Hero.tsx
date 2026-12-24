import Link from "next/link";
import HeroStage from "@/components/hero/HeroStage";

export default function Hero() {
  return (
    <section
      aria-label="Overview"
      className="hero-backdrop relative overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-30 lg:pb-20"
    >
      {/* Decorative grid & restrained chartreuse atmospheric corner glow */}
      <div
        aria-hidden="true"
        className="bg-grid-fade pointer-events-none absolute inset-0 opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(218,255,1,0.08),transparent_68%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.06fr_0.94fr] lg:gap-10 xl:gap-14">
          {/* Left Column */}
          <div className="flex flex-col items-start text-left lg:pt-4">
            <h1 className="hero-enter hero-enter-1 font-heading text-[clamp(2.35rem,5.1vw,3.85rem)] font-bold leading-[1.04] tracking-[-0.035em] text-ice">
              Software that makes you{" "}
              <span className="text-gradient">more productive.</span>
            </h1>

            <p className="hero-enter hero-enter-2 mt-5 max-w-xl text-[15px] leading-[1.6] text-mist sm:text-base">
              Custom software, AI and automation for colleges, hospitals
              and growing teams — built in Tiruppur, used in production.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-enter hero-enter-3 mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <Link
                href="/#contact"
                className="btn-primary group min-h-[48px] rounded-xl px-6 text-sm hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan sm:text-base"
              >
                <span>Start a Project</span>
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-1"
                >
                  <path
                    d="M3 8h10M8.5 3.5 13 8l-4.5 4.5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>

              <Link
                href="/#products"
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface-chip)] px-6 text-sm font-semibold text-[var(--text-primary)] transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-ring)] hover:bg-[var(--surface-chip-hover)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-ink)] sm:text-base"
              >
                View Products
              </Link>
            </div>

            <p className="hero-enter hero-enter-3 mt-5 text-xs leading-[1.6] text-[var(--text-muted)] sm:text-[13px]">
              Registered MSME · Tiruppur, Tamil Nadu · Replies within one
              business day
            </p>
          </div>

          {/* Right Column: Borderless Floating Hero Animation (no outer card) */}
          <div className="hero-enter-stage relative">
            <HeroStage />
          </div>
        </div>
      </div>
    </section>
  );
}
