import type { CSSProperties } from "react";
import { BAR_HEIGHTS, BAR_LABELS, BAR_VALUES } from "./constants";

const delayStyle = (ms: number): CSSProperties => ({
  animationDelay: `${ms}ms`,
});

const GRID_FRACTIONS = [0, 0.25, 0.5, 0.75, 1] as const;
const Y_TICKS = ["0", "13", "26", "39", "52"] as const;
const GRAPH_TICKS = ["0", "20", "40", "60", "80"] as const;

function GlyphLead() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
      <circle cx="10" cy="6.5" r="2.75" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M4.75 16c.55-2.6 2.65-4.2 5.25-4.2s4.7 1.6 5.25 4.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GlyphAiChip() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
      <rect x="4" y="4.5" width="12" height="11" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M6.8 10h2.1l1.2-2.4 1.6 4.6 1.1-2.2h1.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GlyphDatabase() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
      <ellipse cx="10" cy="5.5" rx="5.5" ry="2.2" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M4.5 5.5v4.5c0 1.2 2.46 2.2 5.5 2.2s5.5-1 5.5-2.2V5.5M4.5 10v4.5c0 1.2 2.46 2.2 5.5 2.2s5.5-1 5.5-2.2V10"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function GlyphMail() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
      <rect x="3" y="4.5" width="14" height="11" rx="2.2" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M3.8 5.8 10 10.6l6.2-4.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GlyphClock() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
      <circle cx="10" cy="10" r="6.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M10 6.5v3.8l2.6 1.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GlyphBolt() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
      <path
        d="M11 2.8 4.8 11h4.7l-.7 6.2 6.4-8.4h-4.7l.5-6z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GlyphTrend() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
      <path
        d="M3.5 14 8.2 9.3l3.1 3.1 5.2-5.4M12.8 7h3.7v3.7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckBadge({ delay }: { delay: number }) {
  return (
    <span
      className="node-check absolute -top-1.5 -right-1.5 flex h-[13px] w-[13px] items-center justify-center rounded-full bg-cyan text-obsidian sm:h-4 sm:w-4"
      style={delayStyle(delay)}
    >
      <svg
        viewBox="0 0 12 12"
        fill="none"
        aria-hidden="true"
        className="h-2.5 w-2.5"
      >
        <path
          d="M2.5 6.2 5 8.7 9.5 3.6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

/* ---------------------------------------------------------------------
   SCENE 1 — LIVE BAR CHART (WebGL 3D bars + Borderless DOM Labels)
   --------------------------------------------------------------------- */
export function RiseScene({ animated = true }: { animated?: boolean }) {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      {/* Heading */}
      <div
        className={`absolute left-[6%] top-[6%] ${animated ? "anim-rise" : ""}`}
        style={animated ? delayStyle(60) : undefined}
      >
        <p className="font-mono-index text-[9px] text-cyan sm:text-[10px]">
          Weekly throughput
        </p>
        <p className="mt-0.5 text-[11px] font-medium text-ice sm:text-[13px]">
          Hours saved by automation
        </p>
      </div>

      {/* Borderless Tooltip */}
      <div
        className={`absolute right-[4%] top-[5%] z-20 rounded-xl bg-[#161616]/90 px-2.5 py-1.5 backdrop-blur-md shadow-[0_20px_44px_-18px_rgba(0,0,0,0.95),0_0_28px_-16px_rgba(218,255,1,0.35)] ${
          animated ? "anim-pop" : ""
        }`}
        style={animated ? delayStyle(520) : undefined}
      >
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
          <span className="font-mono-index text-[7.5px] text-mist sm:text-[8.5px]">
            Hours saved
          </span>
        </div>
        <div className="mt-0.5 flex items-baseline gap-1 leading-none">
          <span className="font-heading text-[13px] font-semibold text-ice sm:text-[14px]">
            52
          </span>
          <span className="text-[8px] text-mist sm:text-[9px]">hrs / week</span>
        </div>
      </div>

      {/* 5 recessed horizontal gridlines (height: 1px span, 0px border) & Y ticks */}
      {GRID_FRACTIONS.map((fraction, idx) => {
        const bottomPct = `${(20.15 + fraction * 55.65).toFixed(2)}%`;
        return (
          <div key={Y_TICKS[idx]}>
            <span
              className={`pointer-events-none absolute left-[9%] right-[9%] h-px ${
                animated ? "anim-fade" : ""
              }`}
              style={{
                bottom: bottomPct,
                background:
                  "linear-gradient(90deg, transparent 0%, var(--border-divider) 12%, var(--border-divider) 88%, transparent 100%)",
                ...(animated ? delayStyle(40 + idx * 45) : undefined),
              }}
            />
            <span
              className={`pointer-events-none absolute left-[3.2%] -translate-y-1/2 font-mono-index text-[7px] text-[#93948E] sm:text-[8px] ${
                animated ? "anim-fade" : ""
              }`}
              style={{
                bottom: bottomPct,
                ...(animated ? delayStyle(60 + idx * 45) : undefined),
              }}
            >
              {Y_TICKS[idx]}
            </span>
          </div>
        );
      })}

      {/* Value labels & X-axis labels */}
      {BAR_HEIGHTS.map((height, idx) => {
        const leftPct = `${(18.38 + idx * 9.03).toFixed(2)}%`;
        const valueBottom = `calc(20.15% + ${((height / 3.45) * 55.65).toFixed(2)}% + 5px)`;
        return (
          <div key={BAR_LABELS[idx]}>
            <span
              className={`pointer-events-none absolute -translate-x-1/2 font-mono-index text-[7.5px] font-medium text-ice/90 sm:text-[9px] ${
                animated ? "anim-fade" : ""
              }`}
              style={{
                left: leftPct,
                bottom: valueBottom,
                ...(animated ? delayStyle(380 + idx * 55) : undefined),
              }}
            >
              {BAR_VALUES[idx]}
            </span>
            <span
              className={`pointer-events-none absolute bottom-[15.4%] -translate-x-1/2 font-mono-index text-[7px] text-[#93948E] sm:text-[8px] ${
                animated ? "anim-fade" : ""
              }`}
              style={{
                left: leftPct,
                ...(animated ? delayStyle(80 + idx * 35) : undefined),
              }}
            >
              {BAR_LABELS[idx]}
            </span>
          </div>
        );
      })}
    </div>
  );
}

const STATIC_BAR_COLORS = [
  "text-[#42443E]",
  "text-[#54564F]",
  "text-[#6A6C63]",
  "text-[#84877C]",
  "text-[#A4AC92]",
  "text-[#C4DA36]",
  "text-[#D2F317]",
  "text-[#DAFF01]",
] as const;

export function StaticRisingScene() {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <div className="static-bars">
        {BAR_HEIGHTS.map((height, idx) => (
          <span
            key={BAR_LABELS[idx]}
            className={STATIC_BAR_COLORS[idx]}
            style={{ height: `${((height / 3.45) * 100).toFixed(2)}%` }}
          />
        ))}
      </div>
      <RiseScene animated={false} />
    </div>
  );
}

/* ---------------------------------------------------------------------
   SCENE 2 — PRODUCTIVITY CONSOLE (Borderless Translucent Dashboard)
   --------------------------------------------------------------------- */
export function OperateScene({ duration = 4200 }: { duration?: number }) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0"
      style={{ "--scene-duration": `${duration}ms` } as CSSProperties}
    >
      <div className="hero-dashboard">
        {/* Top Bar (spacing separation, 0px border) */}
        <div className="flex items-center justify-between gap-2 pb-1.5 sm:pb-2">
          <div className="flex items-center gap-2">
            <span
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md sm:h-6 sm:w-6"
              style={{
                background: "linear-gradient(135deg, #DAFF01, #B9E000)",
              }}
            >
              <svg viewBox="0 0 16 16" fill="none" className="h-3 w-3 text-[#0C0C0C]">
                <path
                  d="M2.5 11.5 6 7.8l2.5 2.4 5-5.7"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <div className="leading-tight">
              <p className="text-[10px] font-semibold text-ice sm:text-[11px]">
                Kibozera Flow
              </p>
              <p className="hidden font-mono-index text-[8px] text-[#93948E] sm:block">
                Operations console
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-1.5 rounded-full bg-white/[0.045] px-2.5 py-1 text-[9px] text-mist md:flex">
            <svg viewBox="0 0 14 14" fill="none" className="h-2.5 w-2.5">
              <circle cx="6" cy="6" r="4" stroke="currentColor" strokeWidth="1.3" />
              <path d="M9.2 9.2 12 12" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
            <span>Search workflows</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="hidden rounded-full bg-cyan/12 px-2 py-0.5 font-mono-index text-[8px] text-cyan sm:inline-block">
              Live
            </span>
            <span
              className="hero-avatar flex h-6 w-6 items-center justify-center rounded-full text-[8px] font-semibold"
              style={{
                background: "linear-gradient(135deg, #27272A, #3F3F46)",
                color: "#FFFFFF",
              }}
            >
              AK
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="mt-1.5 flex min-h-0 flex-1 gap-2 sm:mt-2">
          {/* Sidebar (xl+ only, background separation instead of border) */}
          <div className="hidden w-[88px] shrink-0 flex-col justify-between rounded-lg bg-white/[0.02] p-1.5 xl:flex">
            <div className="space-y-0.5 text-[9px]">
              <div className="flex items-center gap-1.5 rounded-md bg-white/[0.08] px-2 py-1 font-medium text-ice">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                <span>Overview</span>
              </div>
              <div className="px-2 py-1 text-[#93948E]">Tasks</div>
              <div className="px-2 py-1 text-[#93948E]">Automations</div>
              <div className="px-2 py-1 text-[#93948E]">Reports</div>
            </div>

            <div className="rounded-md bg-white/[0.035] px-2 py-1.5 font-mono-index text-[7.5px]">
              <p className="text-[#93948E]">AI brief</p>
              <p className="mt-0.5 text-cyan">Ready</p>
            </div>
          </div>

          {/* Main Column */}
          <div className="flex min-w-0 flex-1 flex-col gap-1.5 sm:gap-2">
            {/* KPI Row */}
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
              {/* Tile 1: Hours saved + sparkline */}
              <div
                className="min-w-0 rounded-lg px-2 py-1.5"
                style={{
                  background:
                    "linear-gradient(140deg, rgba(218,255,1,0.12), rgba(255,255,255,0.03))",
                }}
              >
                <p className="truncate font-mono-index text-[7px] text-mist sm:text-[8px]">
                  Hours saved
                </p>
                <div className="mt-0.5 flex items-center justify-between gap-1">
                  <div className="relative h-4 w-8 sm:h-5 sm:w-10">
                    <span className="kpi-old font-heading absolute inset-0 text-[11px] font-semibold text-ice sm:text-[13px]">
                      52h
                    </span>
                    <span className="kpi-new font-heading absolute inset-0 text-[11px] font-semibold text-cyan sm:text-[13px]">
                      56h
                    </span>
                  </div>
                  <svg viewBox="0 0 48 16" fill="none" className="hidden h-3.5 w-10 sm:block">
                    <path
                      d="M1 14 L8 12 L14 13 L20 9 L27 10 L34 6 L41 7 L47 2"
                      stroke="var(--accent-ink)"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      pathLength={1}
                      className="dash-spark-line"
                    />
                  </svg>
                </div>
              </div>

              {/* Tile 2: Tasks automated */}
              <div className="min-w-0 rounded-lg bg-white/[0.03] px-2 py-1.5">
                <p className="truncate font-mono-index text-[7px] text-[#93948E] sm:text-[8px]">
                  Tasks automated
                </p>
                <div className="mt-0.5 flex items-baseline gap-1">
                  <span className="font-heading text-[11px] font-semibold text-ice sm:text-[13px]">
                    128
                  </span>
                  <span className="font-mono-index text-[7px] text-cyan sm:text-[8px]">
                    +24
                  </span>
                </div>
              </div>

              {/* Tile 3: Output */}
              <div className="min-w-0 rounded-lg bg-white/[0.03] px-2 py-1.5">
                <p className="truncate font-mono-index text-[7px] text-[#93948E] sm:text-[8px]">
                  Output
                </p>
                <div className="mt-0.5 flex items-baseline gap-1">
                  <span className="font-heading text-[11px] font-semibold text-ice sm:text-[13px]">
                    96%
                  </span>
                  <span className="text-[9px] font-semibold text-cyan">↑</span>
                </div>
              </div>
            </div>

            {/* Lower Grid */}
            <div className="grid min-h-0 flex-1 grid-cols-1 gap-2 sm:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
              {/* Priority Queue Panel */}
              <div className="flex min-h-0 min-w-0 flex-col rounded-lg bg-white/[0.03] p-1.5 sm:p-2">
                <div className="mb-1 flex items-center justify-between gap-2 px-0.5">
                  <span className="text-[9px] font-semibold text-ice sm:text-[10px]">
                    Priority queue
                  </span>
                  <span className="font-mono-index text-[7px] text-[#93948E] sm:text-[8px]">
                    3 active
                  </span>
                </div>

                <div className="dash-queue-list">
                  {/* Row 1 — clickable automated row */}
                  <div
                    className="dash-row-flash relative flex items-center justify-between gap-1.5 rounded-md px-1.5 py-1 sm:px-2 sm:py-1.5"
                    style={{
                      backgroundColor: "rgba(218, 255, 1, 0.08)",
                      boxShadow: "0 10px 26px -14px rgba(218, 255, 1, 0.25)",
                    }}
                  >
                    <div className="min-w-0">
                      <p className="text-[9px] font-medium leading-tight text-ice sm:text-[10px]">
                        Ops report
                      </p>
                      <p className="hidden font-mono-index text-[7px] text-mist sm:block sm:text-[7.5px]">
                        Format &amp; send
                      </p>
                    </div>

                    <div className="relative h-[18px] w-[58px] shrink-0">
                      <span className="row-queued absolute inset-0 flex items-center justify-center rounded-full bg-amber-300/12 px-1.5 py-0.5 text-[7px] font-medium text-amber-100 sm:text-[8px]">
                        Queued
                      </span>
                      <span className="row-done absolute inset-0 flex items-center justify-center rounded-full bg-cyan/15 px-1.5 py-0.5 text-[7px] font-medium text-cyan sm:text-[8px]">
                        Automated
                      </span>
                    </div>

                    {/* Cursor + radial click ripple */}
                    <span className="pointer-events-none absolute right-2 top-2 z-20">
                      <span className="dash-cursor inline-block text-cyan drop-shadow-[0_4px_10px_rgba(218,255,1,0.55)]">
                        <svg viewBox="0 0 14 16" fill="currentColor" className="h-3 w-3">
                          <path d="M1 1.5 12 7.2 7.2 8.7 5.3 13.5 1 1.5Z" />
                        </svg>
                      </span>
                    </span>
                  </div>

                  {/* Row 2 */}
                  <div className="flex items-center justify-between gap-1.5 rounded-md bg-white/[0.025] px-1.5 py-1 sm:px-2 sm:py-1.5">
                    <div className="min-w-0">
                      <p className="text-[9px] font-medium leading-tight text-ice sm:text-[10px]">
                        Invoice matching
                      </p>
                      <p className="hidden font-mono-index text-[7px] text-[#93948E] sm:block sm:text-[7.5px]">
                        Ledger sync
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-white/[0.05] px-2 py-0.5 text-[7px] text-mist sm:text-[8px]">
                      • Done
                    </span>
                  </div>

                  {/* Row 3 */}
                  <div className="flex items-center justify-between gap-1.5 rounded-md bg-white/[0.025] px-1.5 py-1 sm:px-2 sm:py-1.5">
                    <div className="min-w-0">
                      <p className="text-[9px] font-medium leading-tight text-ice sm:text-[10px]">
                        Lead routing
                      </p>
                      <p className="hidden font-mono-index text-[7px] text-[#93948E] sm:block sm:text-[7.5px]">
                        Enrich · assign
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-white/[0.05] px-2 py-0.5 text-[7px] text-mist sm:text-[8px]">
                      • Done
                    </span>
                  </div>
                </div>
              </div>

              {/* Throughput Panel (hidden below sm) */}
              <div
                className="hidden min-h-0 min-w-0 flex-col justify-between overflow-hidden rounded-lg p-2 sm:flex"
                style={{
                  background:
                    "linear-gradient(155deg, rgba(218,255,1,0.08), rgba(255,255,255,0.02))",
                }}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[10px] font-semibold text-ice">
                    Throughput
                  </span>
                  <span className="font-mono-index text-[8px] text-cyan">
                    +18%
                  </span>
                </div>

                <div className="relative my-1 min-h-0 flex-1">
                  <svg
                    viewBox="0 0 160 76"
                    preserveAspectRatio="none"
                    className="h-full w-full overflow-visible"
                  >
                    <defs>
                      <linearGradient id="dashFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#DAFF01" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#DAFF01" stopOpacity="0" />
                      </linearGradient>
                      <linearGradient id="dashStroke" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#757671" />
                        <stop offset="55%" stopColor="#C4C4C4" />
                        <stop offset="100%" stopColor="#DAFF01" />
                      </linearGradient>
                    </defs>

                    <line
                      x1="0"
                      y1="18"
                      x2="160"
                      y2="18"
                      stroke="rgba(196,196,196,0.12)"
                      vectorEffect="non-scaling-stroke"
                    />
                    <line
                      x1="0"
                      y1="38"
                      x2="160"
                      y2="38"
                      stroke="rgba(196,196,196,0.12)"
                      vectorEffect="non-scaling-stroke"
                    />
                    <line
                      x1="0"
                      y1="58"
                      x2="160"
                      y2="58"
                      stroke="rgba(196,196,196,0.12)"
                      vectorEffect="non-scaling-stroke"
                    />

                    <path
                      d="M2 62 C 26 58, 38 48, 58 50 S 90 36, 108 32 S 138 18, 158 10 L158 74 L2 74 Z"
                      fill="url(#dashFill)"
                      className="dash-area"
                    />
                    <path
                      d="M2 62 C 26 58, 38 48, 58 50 S 90 36, 108 32 S 138 18, 158 10"
                      fill="none"
                      stroke="url(#dashStroke)"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                      pathLength={1}
                      className="dash-chart-line"
                    />
                  </svg>
                </div>

                <div className="flex justify-between font-mono-index text-[7px] text-[#93948E] sm:text-[8px]">
                  <span>W1</span>
                  <span>W4</span>
                  <span>W8</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------
   SCENE 3 — OUTPUT GRAPH (Borderless Line + Area + Peak Counter)
   --------------------------------------------------------------------- */
export function TrackScene() {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      {/* Top-Left Title */}
      <div className="anim-rise absolute left-[6%] top-[6.5%]" style={delayStyle(40)}>
        <p className="font-mono-index text-[9px] text-cyan sm:text-[10px]">
          Output trend
        </p>
        <p className="mt-0.5 text-[11px] font-medium text-ice sm:text-[13px]">
          Compounding weekly gains
        </p>
      </div>

      {/* Top-Right Borderless Peak Card */}
      <div
        className="anim-pop absolute right-[4%] top-[5.5%] z-20 rounded-xl bg-[#161616]/90 px-2.5 py-1.5 text-right backdrop-blur-md shadow-[0_20px_44px_-18px_rgba(0,0,0,0.95),0_0_28px_-16px_rgba(218,255,1,0.35)]"
        style={delayStyle(650)}
      >
        <p className="font-mono-index text-[8px] text-mist sm:text-[9px]">
          Peak · Week 8
        </p>
        <div className="mt-0.5 flex items-baseline justify-end gap-1">
          <span className="peak-count font-heading text-[12px] font-semibold text-cyan sm:text-[14px]" />
          <span className="text-[8px] text-mist sm:text-[9px]">output</span>
        </div>
      </div>

      {/* Y-axis ticks & subtle horizontal gridlines */}
      {[0, 0.25, 0.5, 0.75, 1].map((fraction, idx) => {
        const topPct = `${(84 - fraction * 58).toFixed(2)}%`;
        return (
          <div key={GRAPH_TICKS[idx]}>
            <span
              className="anim-fade pointer-events-none absolute left-[10%] right-[7%] h-px"
              style={{
                top: topPct,
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.07) 10%, rgba(255,255,255,0.07) 90%, transparent 100%)",
                ...delayStyle(40 + idx * 40),
              }}
            />
            <span
              className="anim-fade pointer-events-none absolute left-[4.2%] -translate-y-1/2 font-mono-index text-[7px] text-[#93948E] sm:text-[8px]"
              style={{ top: topPct, ...delayStyle(60 + idx * 40) }}
            >
              {GRAPH_TICKS[idx]}
            </span>
          </div>
        );
      })}

      {/* Full-stage Curve SVG */}
      <svg
        viewBox="0 0 640 500"
        preserveAspectRatio="none"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient
            id="trackAreaGrad"
            gradientUnits="userSpaceOnUse"
            x1="80"
            y1="90"
            x2="560"
            y2="440"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.03" />
            <stop offset="55%" stopColor="#C4C4C4" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#DAFF01" stopOpacity="0.28" />
          </linearGradient>
          <linearGradient id="trackLineGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--text-subtle)" />
            <stop offset="45%" stopColor="var(--text-secondary)" />
            <stop offset="100%" stopColor="var(--accent-ink)" />
          </linearGradient>
        </defs>

        <line
          x1="563"
          y1="115"
          x2="563"
          y2="420"
          stroke="var(--accent-ring)"
          strokeWidth="1"
          strokeDasharray="3 4"
          vectorEffect="non-scaling-stroke"
          className="anim-fade"
          style={delayStyle(1480)}
        />
        <path
          d="M72 418 C 118 415, 146 396, 206 392 C 262 388, 294 344, 344 316 C 398 286, 442 228, 494 186 C 522 162, 544 134, 563 115 L 563 420 L 72 420 Z"
          fill="url(#trackAreaGrad)"
          className="graph-area"
        />
        <path
          d="M72 418 C 118 415, 146 396, 206 392 C 262 388, 294 344, 344 316 C 398 286, 442 228, 494 186 C 522 162, 544 134, 563 115"
          stroke="url(#trackLineGrad)"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          pathLength={1}
          className="graph-line"
        />
      </svg>

      {/* Leading Endpoint Glowing Dot & Double Pulse Rings */}
      <div
        className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2"
        style={{ left: "87.97%", top: "23%" }}
      >
        <svg viewBox="0 0 36 36" fill="none" className="h-9 w-9 overflow-visible">
          <circle
            cx="18"
            cy="18"
            r="10"
            stroke="var(--accent-ink)"
            strokeWidth="1.4"
            fill="none"
            className="graph-final-ring"
          />
          <circle
            cx="18"
            cy="18"
            r="4.2"
            fill="var(--text-primary)"
            className="graph-final-dot"
          />
        </svg>
      </div>

      {/* X-axis W1–W8 labels */}
      {BAR_LABELS.map((label, idx) => {
        const leftPct = `${(11.25 + idx * 10.96).toFixed(2)}%`;
        return (
          <span
            key={label}
            className="anim-fade pointer-events-none absolute bottom-[12%] -translate-x-1/2 font-mono-index text-[7px] text-[#93948E] sm:text-[8px]"
            style={{ left: leftPct, ...delayStyle(80 + idx * 35) }}
          >
            {label}
          </span>
        );
      })}
    </div>
  );
}

/* ---------------------------------------------------------------------
   SCENE 4 — AUTOMATION WORKFLOW (Borderless Nodes + Check Badges)
   --------------------------------------------------------------------- */
const WORKFLOW_NODES = [
  { title: "New lead", meta: "Instant", icon: "lead" },
  { title: "AI qualifies", meta: "Private model", icon: "ai" },
  { title: "CRM updated", meta: "Synced", icon: "db" },
  { title: "Report sent", meta: "09:00", icon: "mail" },
] as const;

const WORKFLOW_PATHS = [
  "M148 282 C158 282 160 177 170 177",
  "M308 177 C318 177 320 282 328 282",
  "M464 282 C472 282 474 177 482 177",
] as const;

function renderWorkflowGlyph(kind: (typeof WORKFLOW_NODES)[number]["icon"]) {
  switch (kind) {
    case "lead":
      return <GlyphLead />;
    case "ai":
      return <GlyphAiChip />;
    case "db":
      return <GlyphDatabase />;
    case "mail":
      return <GlyphMail />;
  }
}

export function ConnectScene() {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      {/* Top-Left Live Pill */}
      <div
        className="anim-rise absolute left-[5%] top-[7%] flex items-center gap-2"
        style={delayStyle(40)}
      >
        <div className="flex items-center gap-1.5 rounded-full bg-cyan/[0.1] px-2.5 py-1 font-mono-index text-[8px] text-cyan sm:text-[9px]">
          <span className="live-dot h-1.5 w-1.5 rounded-full bg-cyan" />
          <span>AUTOMATION RUNNING</span>
        </div>
        <span className="hidden text-[11px] font-medium text-ice sm:inline">
          Lead intake workflow
        </span>
      </div>

      {/* Connector SVG (desktop / sm+) */}
      <svg
        viewBox="0 0 640 500"
        preserveAspectRatio="none"
        fill="none"
        className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block"
      >
        <defs>
          <linearGradient id="flowStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--text-subtle)" />
            <stop offset="100%" stopColor="var(--accent-ink)" />
          </linearGradient>
        </defs>

        {WORKFLOW_PATHS.map((d, idx) => (
          <g key={d}>
            <path
              d={d}
              stroke="var(--text-secondary)"
              strokeOpacity="0.16"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d={d}
              stroke="url(#flowStroke)"
              strokeWidth="1.8"
              strokeLinecap="round"
              pathLength={1}
              className="node-line"
              style={delayStyle(360 + idx * 300)}
            />
            <path
              d={d}
              stroke="var(--text-primary)"
              strokeWidth="2.6"
              strokeLinecap="round"
              pathLength={1}
              className="node-pulse"
              style={delayStyle(620 + idx * 320)}
            />
          </g>
        ))}
      </svg>

      {/* 4 Borderless Workflow Nodes */}
      {WORKFLOW_NODES.map((node, idx) => (
        <div
          key={node.title}
          className={`workflow-node workflow-node--${idx} anim-pop`}
          style={delayStyle(120 + idx * 250)}
        >
          <span
            className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-lg text-cyan sm:h-5 sm:w-5"
            style={{
              background:
                "linear-gradient(140deg, rgba(218,255,1,0.22), rgba(255,255,255,0.06))",
            }}
          >
            {renderWorkflowGlyph(node.icon)}
          </span>

          <div className="min-w-0 text-left">
            <p className="text-[9px] font-semibold leading-tight whitespace-nowrap text-ice">
              {node.title}
            </p>
            <p className="font-mono-index !text-[6.2px] !tracking-[0.04em] sm:!text-[6.8px] xl:!tracking-[0.08em] whitespace-nowrap text-mist/85">
              {node.meta}
            </p>
          </div>

          <CheckBadge delay={620 + idx * 330} />

          {idx === WORKFLOW_NODES.length - 1 && (
            <span
              aria-hidden="true"
              className="node-final-ring pointer-events-none absolute inset-0 rounded-[inherit]"
            />
          )}
        </div>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------------
   SCENE 5 — COMPOUNDING OUTPUT GAUGE (Borderless Tiles, Gauge & Chips)
   --------------------------------------------------------------------- */
const SCALE_TILES = [
  { style: { left: "7%", top: "19%", width: "21%", ...delayStyle(160) } },
  { style: { right: "8%", top: "16%", width: "16%", ...delayStyle(320) } },
  { style: { left: "11%", bottom: "16%", width: "15%", ...delayStyle(240) } },
  { style: { right: "9%", bottom: "19%", width: "22%", ...delayStyle(420) } },
] as const;

export function ScaleScene() {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      {/* 4 Expanding Glass Background Tiles */}
      {SCALE_TILES.map((tile, idx) => (
        <span key={idx} className="scale-tile" style={tile.style} />
      ))}

      {/* Central Gauge */}
      <div className="scale-gauge">
        <svg viewBox="0 0 400 400" fill="none" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#757671" />
              <stop offset="50%" stopColor="#C4C4C4" />
              <stop offset="100%" stopColor="#DAFF01" />
            </linearGradient>
          </defs>

          <circle
            cx="200"
            cy="200"
            r="150"
            stroke="rgba(218, 255, 1, 0.14)"
            strokeWidth="1"
          />
          <circle
            cx="200"
            cy="200"
            r="186"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="1"
          />
          <circle
            cx="200"
            cy="200"
            r="170"
            stroke="rgba(196, 196, 196, 0.12)"
            strokeWidth="1.5"
          />
          <circle
            cx="200"
            cy="200"
            r="170"
            stroke="#DAFF01"
            strokeWidth="1.5"
            className="gauge-ripple"
          />
          <circle
            cx="200"
            cy="200"
            r="170"
            stroke="url(#gaugeGrad)"
            strokeWidth="7.5"
            strokeLinecap="round"
            pathLength={1}
            className="gauge-arc"
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="gauge-count font-heading text-[clamp(1.8rem,5.2vw,3rem)] font-bold leading-none tracking-[-0.04em] text-ice" />
          <span className="mt-1.5 font-mono-index text-[7.5px] text-mist sm:text-[9px]">
            Productivity index
          </span>
        </div>

        <span className="scale-baseline" />
      </div>

      {/* 3 Borderless KPI Chips */}
      <div className="scale-chip-pos scale-chip-pos--0">
        <div className="scale-chip anim-pop px-2 py-1.5 sm:px-2.5 sm:py-2" style={delayStyle(900)}>
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-cyan/12 text-cyan sm:h-6 sm:w-6">
            <GlyphClock />
          </span>
          <div className="leading-tight">
            <p className="font-mono-index text-[6.5px] text-[#93948E] sm:text-[7.5px]">
              HOURS SAVED
            </p>
            <div className="flex items-baseline gap-1">
              <span className="text-[11px] font-semibold text-ice sm:text-[12px]">
                +52h
              </span>
              <span className="text-[7.5px] text-mist sm:text-[8px]">
                this week
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="scale-chip-pos scale-chip-pos--1">
        <div className="scale-chip anim-pop px-2 py-1.5 sm:px-2.5 sm:py-2" style={delayStyle(1150)}>
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-cyan/12 text-cyan sm:h-6 sm:w-6">
            <GlyphBolt />
          </span>
          <div className="leading-tight">
            <p className="font-mono-index text-[6.5px] text-[#93948E] sm:text-[7.5px]">
              TASKS AUTOMATED
            </p>
            <div className="flex items-baseline gap-1">
              <span className="text-[11px] font-semibold text-ice sm:text-[12px]">
                128
              </span>
              <span className="text-[7.5px] text-mist sm:text-[8px]">
                completed
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="scale-chip-pos scale-chip-pos--2">
        <div className="scale-chip anim-pop px-2 py-1.5 sm:px-2.5 sm:py-2" style={delayStyle(1400)}>
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-cyan/12 text-cyan sm:h-6 sm:w-6">
            <GlyphTrend />
          </span>
          <div className="leading-tight">
            <p className="font-mono-index text-[6.5px] text-[#93948E] sm:text-[7.5px]">
              OUTPUT
            </p>
            <div className="flex items-baseline gap-1">
              <span className="text-[11px] font-semibold text-ice sm:text-[12px]">
                +64%
              </span>
              <span className="text-[7.5px] text-mist sm:text-[8px]">
                this quarter
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
