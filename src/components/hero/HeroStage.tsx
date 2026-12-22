"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { HERO_SCENES, HERO_STAGE_LABEL } from "./constants";
import { useTheme } from "@/components/theme/ThemeProvider";
import {
  ConnectScene,
  OperateScene,
  RiseScene,
  ScaleScene,
  StaticRisingScene,
  TrackScene,
} from "./HeroScenes";

const HeroScene3D = dynamic(() => import("./HeroScene3D"), { ssr: false });

type StageMode = "checking" | "play" | "reduced";

const subscribeReducedMotion = (callback: () => void) => {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
};

const getModeSnapshot = (): StageMode =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "reduced"
    : "play";

const getModeServerSnapshot = (): StageMode => "checking";

const subscribeVisibility = (callback: () => void) => {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
};

const getVisibilitySnapshot = () => !document.hidden;
const getVisibilityServerSnapshot = () => true;

export default function HeroStage() {
  const { theme } = useTheme();
  const stageRef = useRef<HTMLDivElement>(null);
  const mode = useSyncExternalStore(
    subscribeReducedMotion,
    getModeSnapshot,
    getModeServerSnapshot
  );
  const documentVisible = useSyncExternalStore(
    subscribeVisibility,
    getVisibilitySnapshot,
    getVisibilityServerSnapshot
  );

  const [inView, setInView] = useState(true);
  const [activeScene, setActiveScene] = useState(0);
  const [cycle, setCycle] = useState(0);
  const remainingRef = useRef<number>(HERO_SCENES[0].duration);

  const paused = mode !== "play" || !inView || !documentVisible;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = () => {
      remainingRef.current = HERO_SCENES[0].duration;
      setActiveScene(0);
      setCycle(0);
    };
    media.addEventListener("change", onMotionChange);
    return () => media.removeEventListener("change", onMotionChange);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.18 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mode !== "play" || paused) return;

    let fired = false;
    const waitMs = Math.max(0, remainingRef.current);
    const startedAt = performance.now();

    const timer = window.setTimeout(() => {
      fired = true;
      const nextScene = (activeScene + 1) % HERO_SCENES.length;
      remainingRef.current = HERO_SCENES[nextScene].duration;
      if (nextScene === 0) {
        setCycle((c) => c + 1);
      }
      setActiveScene(nextScene);
    }, waitMs);

    return () => {
      window.clearTimeout(timer);
      if (!fired) {
        const elapsed = performance.now() - startedAt;
        remainingRef.current = Math.max(0, remainingRef.current - elapsed);
      }
    };
  }, [mode, paused, activeScene, cycle]);

  const displayIndex = mode === "play" ? activeScene : 0;
  const activeMeta = HERO_SCENES[displayIndex];

  return (
    <div
      ref={stageRef}
      className="hero-stage relative isolate aspect-[4/5] w-full overflow-hidden sm:aspect-[5/4]"
      data-paused={paused ? "true" : "false"}
      data-scene={mode === "reduced" ? "static" : activeMeta.id}
      data-mode={mode}
      role="img"
      aria-label={HERO_STAGE_LABEL}
    >
      {/* Subtle radial perspective floor & soft chartreuse ambient center glow (no enclosing card or borders) */}
      <div aria-hidden="true" className="hero-stage-grid" />
      <div aria-hidden="true" className="hero-stage-glow" />

      {/* Persistent WebGL Canvas in active playback mode */}
      {mode === "play" && (
        <div aria-hidden="true" className="hero-webgl-layer">
          <HeroScene3D scene={activeScene} running={!paused} cycleKey={cycle} theme={theme} />
        </div>
      )}

      {/* Scene Layer */}
      {mode === "play" ? (
        <div key={`${cycle}-${activeMeta.id}`} aria-hidden="true" className="hero-scene">
          {activeScene === 0 && <RiseScene />}
          {activeScene === 1 && <OperateScene duration={activeMeta.duration} />}
          {activeScene === 2 && <TrackScene />}
          {activeScene === 3 && <ConnectScene />}
          {activeScene === 4 && <ScaleScene />}
        </div>
      ) : (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
          <StaticRisingScene />
        </div>
      )}

      {/* Subtle feathered match-cut sweep across transitions */}
      {mode === "play" && (
        <div
          key={`cut-${cycle}-${activeMeta.id}`}
          aria-hidden="true"
          className="stage-cut"
        />
      )}
    </div>
  );
}
