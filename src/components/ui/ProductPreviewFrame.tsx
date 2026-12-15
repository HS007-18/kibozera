"use client";

import Image from "next/image";
import { useState } from "react";

interface ProductPreviewFrameProps {
  variant: "qgen" | "coe";
  imageSrc?: string;
  imageAlt: string;
  compact?: boolean;
}

/**
 * Architectural browser frame for Kibozera shipped product previews.
 * Pass imageSrc="/images/qgen-preview.webp" or "/images/coe-preview.webp"
 * once static screenshot assets are placed under public/images/.
 */
export default function ProductPreviewFrame({
  variant,
  imageSrc,
  imageAlt,
  compact = false,
}: ProductPreviewFrameProps) {
  return (
    <div className="card-elevation group overflow-hidden rounded-2xl border border-white/14 bg-[#141414]">
      {/* Window chrome dots */}
      <div className="flex items-center border-b border-white/12 bg-[#1A1A1A] px-4 py-3">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
        </div>
      </div>

      {/* Preview stage: zoom only static screenshots; keep interactive previews locked to prevent text/layout jitter */}
      <div className="overflow-hidden bg-[#121212]">
        {imageSrc ? (
          <div className="product-frame-zoom origin-center">
            <Image
              src={imageSrc}
              alt={imageAlt}
              width={1200}
              height={780}
              className="h-auto w-full object-cover"
            />
          </div>
        ) : variant === "qgen" ? (
          <QgenInteractivePreview compact={compact} />
        ) : (
          <CoeInteractivePreview compact={compact} />
        )}
      </div>
    </div>
  );
}

const QGEN_SETS = {
  A: {
    code: "CS3401 · SET-A",
    partA: "Define asymptotic notation and classify growth rates. [Unit I · 2M]",
    partB: "Derive recurrence bounds for divide-and-conquer sorting. [Unit II · 16M]",
    units: [
      { code: "Unit I", share: "20%", count: "18 Qs" },
      { code: "Unit II", share: "20%", count: "16 Qs" },
      { code: "Unit III", share: "20%", count: "20 Qs" },
      { code: "Unit IV", share: "20%", count: "15 Qs" },
      { code: "Unit V", share: "20%", count: "17 Qs" },
    ],
  },
  B: {
    code: "CS3401 · SET-B",
    partA: "Distinguish greedy choice from dynamic programming subproblems. [Unit III · 2M]",
    partB: "Compare branch-and-bound pruning across state trees. [Unit IV · 16M]",
    units: [
      { code: "Unit I", share: "20%", count: "16 Qs" },
      { code: "Unit II", share: "20%", count: "19 Qs" },
      { code: "Unit III", share: "20%", count: "17 Qs" },
      { code: "Unit IV", share: "20%", count: "18 Qs" },
      { code: "Unit V", share: "20%", count: "16 Qs" },
    ],
  },
} as const;

export function QgenInteractivePreview({ compact = false }: { compact?: boolean }) {
  const [tab, setTab] = useState<"syllabus" | "layout">("syllabus");
  const [paperSet, setPaperSet] = useState<"A" | "B">("A");
  const active = QGEN_SETS[paperSet];

  return (
    <div
      className={`bg-[#141414] ${compact ? "p-4 sm:p-5" : "p-5 sm:p-6"}`}
      aria-label="Automated Question Paper Generator workspace preview"
    >
      {/* Controls bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
        <div>
          <p className="font-mono-index !text-[10px] text-[#DAFF01]">
            PAPER TEMPLATE · 100 MARKS
          </p>
          <p className="mt-0.5 text-sm font-semibold text-white">
            Semester Examination · {active.code}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <div
            role="tablist"
            aria-label="Question Paper Generator view"
            className="inline-flex rounded-lg border border-white/12 bg-[#0C0C0C] p-0.5 text-[11px] font-medium"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "syllabus"}
              onClick={() => setTab("syllabus")}
              className={`cursor-pointer rounded-md px-2.5 py-1 transition-[background-color,color] duration-150 ${
                tab === "syllabus"
                  ? "bg-white text-[#0C0C0C] font-semibold"
                  : "text-[#C4C4C4] hover:text-white"
              }`}
            >
              Syllabus Rules
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "layout"}
              onClick={() => setTab("layout")}
              className={`cursor-pointer rounded-md px-2.5 py-1 transition-[background-color,color] duration-150 ${
                tab === "layout"
                  ? "bg-white text-[#0C0C0C] font-semibold"
                  : "text-[#C4C4C4] hover:text-white"
              }`}
            >
              Print Sheet
            </button>
          </div>

          <button
            type="button"
            onClick={() => setPaperSet((prev) => (prev === "A" ? "B" : "A"))}
            className="cursor-pointer rounded-lg border border-white/16 bg-[#1C1C1C] px-2.5 py-1 text-[11px] font-medium text-white transition-colors duration-150 hover:border-[#DAFF01]/60 hover:text-[#DAFF01]"
          >
            Set {paperSet}
          </button>
        </div>
      </div>

      {/* Main view — fixed minimum body height keeps sibling description stationary across tab/set switches */}
      <div className="mt-4 sm:min-h-[268px]">
        {tab === "syllabus" ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
            {/* Unit Balance */}
            <div className="rounded-xl border border-white/10 bg-[#0C0C0C] p-3.5 sm:col-span-5">
              <div className="flex items-center justify-between text-[11px] font-medium text-[#93948E]">
                <span>Unit Balance</span>
                <span className="text-white">5 Units</span>
              </div>
              <div className="mt-3 space-y-2.5">
                {active.units.slice(0, compact ? 4 : 5).map((unit) => (
                  <div key={unit.code} className="space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-medium text-white">{unit.code}</span>
                      <span className="text-[#93948E]">
                        {unit.count} · {unit.share}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/10">
                      <div className="h-full w-full rounded-full bg-[#DAFF01]" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Paper structure */}
            <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#181818] p-3.5 sm:col-span-7">
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-xs font-semibold text-white">
                    Pattern Validation
                  </span>
                  <span className="text-[11px] font-medium text-[#DAFF01]">
                    0 Errors
                  </span>
                </div>

                <div className="mt-3 space-y-2.5 text-[11px] text-[#C4C4C4]">
                  <div className="rounded-lg border border-white/10 bg-[#0C0C0C] p-2.5">
                    <div className="flex items-center justify-between gap-2 font-medium text-white">
                      <span>Part A · Short Answer</span>
                      <span className="whitespace-nowrap text-[#DAFF01]">
                        10 × 2 = 20 Marks
                      </span>
                    </div>
                    <p className="mt-1 min-h-[2.75em] text-[#93948E]">
                      {active.partA}
                    </p>
                  </div>

                  <div className="rounded-lg border border-white/10 bg-[#0C0C0C] p-2.5">
                    <div className="flex items-center justify-between gap-2 font-medium text-white">
                      <span>Part B · Structured Essay</span>
                      <span className="whitespace-nowrap text-[#DAFF01]">
                        5 × 16 = 80 Marks
                      </span>
                    </div>
                    <p className="mt-1 min-h-[2.75em] text-[#93948E]">
                      {active.partB}
                    </p>
                  </div>
                </div>
              </div>

              {!compact && (
                <div className="flex items-center justify-between gap-2 pt-2.5 text-[11px] text-[#93948E]">
                  <span>Template &amp; marks verified</span>
                  <span className="shrink-0 whitespace-nowrap font-medium text-white">
                    Print Ready
                  </span>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex h-full min-h-[268px] flex-col justify-between rounded-xl border border-white/10 bg-[#0C0C0C] p-4">
            <div className="border-b border-white/10 pb-2.5 text-center">
              <p className="font-mono-index !text-[10px] text-[#93948E]">
                END SEMESTER EXAMINATION · {active.code}
              </p>
              <p className="mt-1 text-xs font-semibold text-white">
                Max Marks: 100 · Duration: 3 Hours · Print Export Verified
              </p>
            </div>
            <div className="mt-3 space-y-2.5 text-xs text-[#C4C4C4]">
              <p className="font-semibold text-white">
                PART A (Answer all questions — 10 × 2 = 20 Marks)
              </p>
              <p className="min-h-[3.25em] rounded-lg border border-white/10 bg-[#161616] px-3 py-2 text-[11px]">
                1. {active.partA}
              </p>
              <p className="pt-1 font-semibold text-white">
                PART B (Answer all questions — 5 × 16 = 80 Marks)
              </p>
              <p className="min-h-[3.25em] rounded-lg border border-white/10 bg-[#161616] px-3 py-2 text-[11px]">
                11 (a). {active.partB}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const COE_DEPARTMENTS = [
  { dept: "Computer Science & Engg.", papers: "18 Papers", status: "Approved" },
  { dept: "Electronics & Comm.", papers: "14 Papers", status: "Approved" },
  { dept: "Mechanical Engineering", papers: "16 Papers", status: "In Review" },
  { dept: "Business Administration", papers: "12 Papers", status: "Locked" },
] as const;

export function CoeInteractivePreview({ compact = false }: { compact?: boolean }) {
  const [filter, setFilter] = useState<"All" | "Approved">("All");
  const rows =
    filter === "All"
      ? COE_DEPARTMENTS
      : COE_DEPARTMENTS.filter((row) => row.status === "Approved");

  return (
    <div
      className={`bg-[#141414] ${compact ? "p-4 sm:p-5" : "p-5 sm:p-6"}`}
      aria-label="COE Examination Portal workspace preview"
    >
      {/* Top bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
        <div>
          <p className="font-mono-index !text-[10px] text-[#DAFF01]">
            CONTROLLER OF EXAMINATIONS
          </p>
          <p className="mt-0.5 text-sm font-semibold text-white">
            Examination Operations &amp; Records
          </p>
        </div>
        <div
          role="tablist"
          aria-label="COE status filter"
          className="inline-flex rounded-lg border border-white/12 bg-[#0C0C0C] p-0.5 text-[11px] font-medium"
        >
          <button
            type="button"
            role="tab"
            aria-selected={filter === "All"}
            onClick={() => setFilter("All")}
            className={`cursor-pointer rounded-md px-2.5 py-1 transition-[background-color,color] duration-150 ${
              filter === "All"
                ? "bg-white text-[#0C0C0C] font-semibold"
                : "text-[#C4C4C4] hover:text-white"
            }`}
          >
            All Depts
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === "Approved"}
            onClick={() => setFilter("Approved")}
            className={`cursor-pointer rounded-md px-2.5 py-1 transition-[background-color,color] duration-150 ${
              filter === "Approved"
                ? "bg-white text-[#0C0C0C] font-semibold"
                : "text-[#C4C4C4] hover:text-white"
            }`}
          >
            Approved
          </button>
        </div>
      </div>

      {/* Metrics row */}
      <div className="mt-4 grid grid-cols-3 gap-2.5">
        <div className="rounded-xl border border-white/10 bg-[#0C0C0C] p-3">
          <p className="text-[11px] text-[#93948E]">Active Session</p>
          <p className="mt-0.5 text-sm font-semibold text-white">
            End-Sem Cycle
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#0C0C0C] p-3">
          <p className="text-[11px] text-[#93948E]">Departments</p>
          <p className="mt-0.5 text-sm font-semibold text-white">
            12 Active
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#0C0C0C] p-3">
          <p className="text-[11px] text-[#93948E]">Audit Log</p>
          <p className="mt-0.5 text-sm font-semibold text-[#DAFF01]">
            Verified
          </p>
        </div>
      </div>

      {/* Workflow table */}
      <div className="mt-4 overflow-hidden rounded-xl border border-white/10">
        <div className="grid grid-cols-12 border-b border-white/10 bg-[#1A1A1A] px-3.5 py-2 text-[11px] font-medium text-[#93948E]">
          <span className="col-span-6">Department</span>
          <span className="col-span-3">Queue</span>
          <span className="col-span-3 text-right">Status</span>
        </div>
        <div
          className={`flex flex-col justify-between bg-[#0C0C0C] ${
            compact ? "min-h-[112px]" : "min-h-[148px]"
          }`}
        >
          <div className="divide-y divide-white/10">
            {rows.slice(0, compact ? 3 : 4).map((row) => (
              <div
                key={row.dept}
                className="grid grid-cols-12 items-center px-3.5 py-2.5 text-xs"
              >
                <span className="col-span-6 truncate font-medium text-white">
                  {row.dept}
                </span>
                <span className="col-span-3 text-[#C4C4C4]">{row.papers}</span>
                <span
                  className={`col-span-3 text-right font-medium ${
                    row.status === "Approved" ? "text-[#DAFF01]" : "text-[#C4C4C4]"
                  }`}
                >
                  {row.status}
                </span>
              </div>
            ))}
          </div>
          {filter === "Approved" && (
            <div className="border-t border-white/10 px-3.5 py-2 text-[11px] text-[#757671]">
              Showing approved departments only
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
