"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ProductImage } from "@/data/site";
import { useTheme } from "@/components/theme/ThemeProvider";

interface ProductPreviewFrameProps {
  images: readonly [ProductImage, ProductImage, ProductImage, ProductImage];
  imageAlt: string;
  productName: string;
  priorityFirst?: boolean;
  align?: "left" | "right";
}

const DECK_OFFSETS_DARK = [
  { x: 0, y: 0, zPx: 0, rot: 0, scale: 1, z: 40, dim: 0, shadow: "0 24px 52px -16px rgba(0,0,0,0.8)" },
  { x: 4.5, y: -5.5, zPx: -18, rot: 2.4, scale: 0.96, z: 30, dim: 0.14, shadow: "0 18px 40px -16px rgba(0,0,0,0.68)" },
  { x: 9, y: -11, zPx: -36, rot: 4.8, scale: 0.92, z: 20, dim: 0.28, shadow: "0 14px 32px -16px rgba(0,0,0,0.58)" },
  { x: 13.5, y: -16.5, zPx: -54, rot: 7.2, scale: 0.88, z: 10, dim: 0.42, shadow: "0 10px 26px -16px rgba(0,0,0,0.48)" },
] as const;

const DECK_OFFSETS_LIGHT = [
  { x: 0, y: 0, zPx: 0, rot: 0, scale: 1, z: 40, dim: 0, shadow: "0 22px 46px -18px rgba(17,18,15,0.22)" },
  { x: 4.5, y: -5.5, zPx: -18, rot: 2.4, scale: 0.96, z: 30, dim: 0.06, shadow: "0 16px 34px -16px rgba(17,18,15,0.16)" },
  { x: 9, y: -11, zPx: -36, rot: 4.8, scale: 0.92, z: 20, dim: 0.12, shadow: "0 12px 26px -16px rgba(17,18,15,0.12)" },
  { x: 13.5, y: -16.5, zPx: -54, rot: 7.2, scale: 0.88, z: 10, dim: 0.18, shadow: "0 8px 20px -14px rgba(17,18,15,0.10)" },
] as const;

const WHEEL_THRESHOLD = 42;
const WHEEL_COOLDOWN_MS = 380;
const PEEL_PHASE_MS = 220;
const SWIPE_DISTANCE_PX = 55;
const SWIPE_VELOCITY_THRESHOLD = 0.32; // px/ms

interface TransitionState {
  idx: number;
  kind: "to-back" | "to-front";
}

/**
 * Compact diagonal stacked card deck displaying 4 light-theme product screens.
 * Scrolling deals the front card outward and tucks it smoothly behind to the last slot
 * (and reverses smoothly when scrolling up). Supports 1:1 drag/flick, clicking peeking
 * cards, keyboard arrows, and a click-to-zoom lightbox.
 */
export default function ProductPreviewFrame({
  images,
  imageAlt,
  productName,
  priorityFirst = false,
  align = "left",
}: ProductPreviewFrameProps) {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const offsets = isLight ? DECK_OFFSETS_LIGHT : DECK_OFFSETS_DARK;
  const [activeIndex, setActiveIndex] = useState(0);
  const [transitionCard, setTransitionCard] = useState<TransitionState | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const deckRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const frontButtonRef = useRef<HTMLButtonElement>(null);
  const wheelAccumRef = useRef(0);
  const wheelLockUntilRef = useRef(0);
  const phaseTimerRef = useRef<number | null>(null);
  const activeIndexRef = useRef(0);

  const dragStateRef = useRef<{
    active: boolean;
    moved: boolean;
    pointerId: number | null;
    startX: number;
    startY: number;
    lastX: number;
    lastTime: number;
    velocityX: number;
  }>({
    active: false,
    moved: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    velocityX: 0,
  });

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    return () => {
      if (phaseTimerRef.current !== null) {
        window.clearTimeout(phaseTimerRef.current);
      }
    };
  }, []);

  const count = images.length;
  const activeImage = images[activeIndex];

  const scheduleClearTransition = useCallback(() => {
    if (phaseTimerRef.current !== null) {
      window.clearTimeout(phaseTimerRef.current);
    }
    phaseTimerRef.current = window.setTimeout(() => {
      setTransitionCard(null);
      phaseTimerRef.current = null;
    }, PEEL_PHASE_MS);
  }, []);

  const stepTo = useCallback(
    (nextIdx: number, directionHint?: 1 | -1) => {
      const normalized = ((nextIdx % count) + count) % count;
      const current = activeIndexRef.current;
      if (normalized === current) return;

      const forwardDelta = (normalized - current + count) % count;
      const isForward =
        directionHint !== undefined ? directionHint === 1 : forwardDelta <= count / 2;

      if (!reducedMotion) {
        setTransitionCard({
          idx: isForward ? current : normalized,
          kind: isForward ? "to-back" : "to-front",
        });
        scheduleClearTransition();
      }

      activeIndexRef.current = normalized;
      setActiveIndex(normalized);
    },
    [count, reducedMotion, scheduleClearTransition]
  );

  const goPrev = useCallback(() => {
    stepTo(activeIndexRef.current - 1, -1);
  }, [stepTo]);

  const goNext = useCallback(() => {
    stepTo(activeIndexRef.current + 1, 1);
  }, [stepTo]);

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    window.setTimeout(() => {
      frontButtonRef.current?.focus({ preventScroll: true });
    }, 0);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    const raf = window.requestAnimationFrame(sync);
    mq.addEventListener("change", sync);
    return () => {
      window.cancelAnimationFrame(raf);
      mq.removeEventListener("change", sync);
    };
  }, []);

  // Wheel scroll over the stacked deck cycles cards smoothly, releasing normal page scroll at first/last card
  useEffect(() => {
    const el = deckRef.current;
    if (!el) return;

    const onWheel = (event: WheelEvent) => {
      if (lightboxOpen) return;

      const delta =
        Math.abs(event.deltaY) >= Math.abs(event.deltaX)
          ? event.deltaY
          : event.deltaX;

      if (Math.abs(delta) < 2) return;

      const current = activeIndexRef.current;
      const movingForward = delta > 0;
      const atEnd = current === count - 1;
      const atStart = current === 0;

      // Let normal page scroll continue cleanly at the deck edges
      if ((movingForward && atEnd) || (!movingForward && atStart)) {
        wheelAccumRef.current = 0;
        return;
      }

      event.preventDefault();

      const now = performance.now();
      if (now < wheelLockUntilRef.current) return;

      wheelAccumRef.current += delta;

      if (Math.abs(wheelAccumRef.current) >= WHEEL_THRESHOLD) {
        wheelLockUntilRef.current = now + WHEEL_COOLDOWN_MS;
        const direction: 1 | -1 = wheelAccumRef.current > 0 ? 1 : -1;
        wheelAccumRef.current = 0;
        stepTo(current + direction, direction);
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
    };
  }, [count, lightboxOpen, stepTo]);

  useEffect(() => {
    if (!lightboxOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen, closeLightbox, goPrev, goNext]);

  function handleGalleryKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (lightboxOpen) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  }

  function handleFrontPointerDown(event: React.PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    if (dragStateRef.current.active) return;

    event.currentTarget.setPointerCapture(event.pointerId);
    const now = performance.now();
    dragStateRef.current = {
      active: true,
      moved: false,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      lastTime: now,
      velocityX: 0,
    };
    setIsDragging(true);
  }

  function handleFrontPointerMove(event: React.PointerEvent<HTMLButtonElement>) {
    const state = dragStateRef.current;
    if (!state.active || state.pointerId !== event.pointerId) return;

    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;
    if (!state.moved && Math.hypot(dx, dy) > 8) {
      state.moved = true;
    }

    const now = performance.now();
    const dt = Math.max(1, now - state.lastTime);
    state.velocityX = (event.clientX - state.lastX) / dt;
    state.lastX = event.clientX;
    state.lastTime = now;

    if (state.moved) {
      setDragOffset({ x: dx, y: dy * 0.22 });
    }
  }

  function handleFrontPointerEnd(event: React.PointerEvent<HTMLButtonElement>) {
    const state = dragStateRef.current;
    if (!state.active || state.pointerId !== event.pointerId) return;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    const dx = event.clientX - state.startX;
    const velocity = state.velocityX;
    const wasMoved = state.moved;

    dragStateRef.current.active = false;
    dragStateRef.current.pointerId = null;
    setIsDragging(false);
    setDragOffset({ x: 0, y: 0 });

    if (!wasMoved) {
      setLightboxOpen(true);
      return;
    }

    if (dx <= -SWIPE_DISTANCE_PX || velocity <= -SWIPE_VELOCITY_THRESHOLD) {
      goNext();
    } else if (dx >= SWIPE_DISTANCE_PX || velocity >= SWIPE_VELOCITY_THRESHOLD) {
      goPrev();
    }
  }

  const isRightAligned = align === "right";
  const dir = isRightAligned ? 1 : -1;
  const alignmentClass = isRightAligned
    ? "mx-auto lg:ml-auto lg:mr-0"
    : "mx-auto lg:mr-auto lg:ml-0";
  const deckPaddingClass = isRightAligned
    ? "pt-[12%] pr-[13%] pb-5"
    : "pt-[12%] pl-[13%] pb-5";
  const stageAngle = reducedMotion
    ? "none"
    : `rotateY(${isRightAligned ? -7 : 7}deg) rotateX(2deg)`;

  return (
    <div
      className={`w-full max-w-[480px] space-y-3.5 ${alignmentClass}`}
      onKeyDown={handleGalleryKeyDown}
      aria-label={`${productName} stacked card gallery`}
    >
      {/* Fanned playing-card deck with subtle 3D tilt toward the viewer */}
      <div
        ref={deckRef}
        style={{ perspective: "1200px" }}
        className={`relative w-full touch-pan-y select-none ${deckPaddingClass}`}
      >
        <div
          style={{
            transform: stageAngle,
            transformStyle: "preserve-3d",
            transition: "transform 420ms cubic-bezier(0.23, 1, 0.32, 1)",
          }}
          className="relative aspect-[16/9] w-full"
        >
          {images.map((img, idx) => {
            const depth = (idx - activeIndex + count) % count;
            const slot = offsets[depth] ?? offsets[3];
            const isFront = depth === 0;
            const isPeelingOut =
              !reducedMotion &&
              transitionCard !== null &&
              transitionCard.idx === idx;

            // Physical fanned-card peel-out & tuck-to-back motion
            let transformValue = `translate3d(${slot.x * dir}%, ${slot.y}%, ${slot.zPx}px) scale(${slot.scale}) rotate(${slot.rot * dir}deg)`;
            let zIndexValue: number = slot.z;
            let opacityValue = 1;
            let shadowValue: string = slot.shadow;
            let dimOpacity: number = slot.dim;
            let transitionValue =
              "transform 420ms cubic-bezier(0.23, 1, 0.32, 1), opacity 280ms cubic-bezier(0.23, 1, 0.32, 1), box-shadow 320ms cubic-bezier(0.23, 1, 0.32, 1)";

            if (reducedMotion) {
              transformValue = "translate3d(0, 0, 0)";
              opacityValue = isFront ? 1 : 0;
              transitionValue = "opacity 200ms ease";
            } else if (isFront && isDragging && dragOffset.x !== 0) {
              transformValue = `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 24px) rotate(${Math.max(-8, Math.min(8, dragOffset.x * 0.035))}deg)`;
              transitionValue = "none";
            } else if (isPeelingOut && transitionCard.kind === "to-back") {
              // Phase 1: lift forward and deal off outward before tucking behind into the last slot
              transformValue = `translate3d(${-16 * dir}%, 8%, 28px) scale(0.95) rotate(${-5 * dir}deg)`;
              zIndexValue = 50;
              opacityValue = 0.92;
              dimOpacity = 0;
              shadowValue = "0 30px 64px -18px rgba(0,0,0,0.82)";
              transitionValue =
                "transform 210ms cubic-bezier(0.23, 1, 0.32, 1), opacity 210ms ease-out";
            } else if (isPeelingOut && transitionCard.kind === "to-front") {
              // Reverse Phase 1: sweep out from behind before landing on top as the front card
              transformValue = `translate3d(${-16 * dir}%, 8%, 28px) scale(0.95) rotate(${-5 * dir}deg)`;
              zIndexValue = 50;
              opacityValue = 0.94;
              dimOpacity = 0;
              shadowValue = "0 30px 64px -18px rgba(0,0,0,0.82)";
              transitionValue =
                "transform 210ms cubic-bezier(0.23, 1, 0.32, 1), opacity 210ms ease-out";
            }

            return (
              <div
                key={img.src}
                style={{
                  zIndex: zIndexValue,
                  transform: transformValue,
                  opacity: opacityValue,
                  boxShadow: shadowValue,
                  transition: transitionValue,
                  transformOrigin: "center 82%",
                }}
                className={`absolute inset-0 overflow-hidden rounded-xl border bg-white will-change-transform sm:rounded-2xl ${
                  isLight ? "border-[#11120F]/14" : "border-white/25"
                }`}
              >
                {isFront ? (
                  <button
                    ref={frontButtonRef}
                    type="button"
                    onPointerDown={handleFrontPointerDown}
                    onPointerMove={handleFrontPointerMove}
                    onPointerUp={handleFrontPointerEnd}
                    onPointerCancel={handleFrontPointerEnd}
                    aria-label={`Zoom ${img.label} screenshot for ${productName}`}
                    className={`block h-full w-full focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[var(--accent-ink)] ${
                      isDragging ? "cursor-grabbing" : "cursor-zoom-in"
                    }`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt || imageAlt}
                      width={1280}
                      height={720}
                      draggable={false}
                      loading={priorityFirst && idx === 0 ? "eager" : "lazy"}
                      sizes="(max-width: 1024px) 90vw, 460px"
                      className="pointer-events-none h-full w-full object-cover object-top"
                    />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => stepTo(idx)}
                    aria-label={`Show screen ${idx + 1}: ${img.label}`}
                    className="group/card relative block h-full w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent-ink)]"
                  >
                    <Image
                      src={img.src}
                      alt={img.label}
                      width={1280}
                      height={720}
                      draggable={false}
                      loading="lazy"
                      sizes="(max-width: 1024px) 90vw, 460px"
                      className="pointer-events-none h-full w-full object-cover object-top"
                    />
                    <span
                      aria-hidden="true"
                      style={{ opacity: dimOpacity }}
                      className={`pointer-events-none absolute inset-0 transition-opacity duration-200 group-hover/card:opacity-0 ${
                        isLight ? "bg-[#11120F]" : "bg-[#0C0C0C]"
                      }`}
                    />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Minimal step dots */}
      <div
        className="flex items-center justify-center gap-2 pt-1"
        role="group"
        aria-label={`${productName} screens`}
      >
        {images.map((img, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={img.src}
              type="button"
              onClick={() => stepTo(idx)}
              aria-pressed={isActive}
              aria-label={`View screen ${idx + 1}: ${img.label}`}
              className={`cursor-pointer rounded-full transition-[width,background-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-ink)] ${
                isActive
                  ? "h-2 w-6 bg-[var(--accent-ink)]"
                  : "h-2 w-2 bg-[var(--dot-inactive)] hover:bg-[var(--dot-inactive-hover)]"
              }`}
            />
          );
        })}
      </div>

      {/* Click-to-zoom lightbox modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${productName} — ${activeImage.label}`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--surface-lightbox)] p-4 backdrop-blur-md sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[var(--border-medium)] bg-[var(--surface-card)] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.45)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border-divider)] bg-[var(--surface-elevated)] px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <p className="font-mono-index !text-[10px] text-[var(--accent-ink)]">
                  {productName} · 0{activeIndex + 1} / 0{count}
                </p>
                <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                  {activeImage.label}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close enlarged screenshot"
                className="pressable inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-medium)] bg-[var(--surface-input)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-ring)] hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-ink)]"
              >
                <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-4 w-4">
                  <path
                    d="M4 4l8 8M12 4l-8 8"
                    stroke="currentColor"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <div className="relative aspect-[16/9] w-full bg-[#F8FAFC]">
              <Image
                src={activeImage.src}
                alt={activeImage.alt || imageAlt}
                width={1600}
                height={900}
                sizes="(max-width: 1024px) 95vw, 1024px"
                className="h-full w-full object-contain"
              />

              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous screenshot"
                className="pressable absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#0C0C0C]/80 text-white shadow-lg transition-colors hover:border-[#DAFF01] hover:text-[#DAFF01] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DAFF01]"
              >
                <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-5 w-5">
                  <path
                    d="M10 3.5 5.5 8l4.5 4.5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next screenshot"
                className="pressable absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#0C0C0C]/80 text-white shadow-lg transition-colors hover:border-[#DAFF01] hover:text-[#DAFF01] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DAFF01]"
              >
                <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-5 w-5">
                  <path
                    d="M6 3.5 10.5 8 6 12.5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 border-t border-[var(--border-divider)] bg-[var(--surface-card)] px-4 py-3">
              {images.map((img, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => stepTo(idx)}
                    className={`pressable cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-ink)] ${
                      isActive
                        ? "border-[var(--accent-ring)] bg-[var(--accent-soft-strong)] text-[var(--accent-ink)]"
                        : "border-[var(--border-medium)] bg-[var(--surface-input)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {idx + 1}. {img.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
