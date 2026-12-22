"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { BAR_BASE_Y, BAR_HEIGHTS } from "./constants";

const FRONT_BAR_COLORS_DARK = [
  "#2C2D2A",
  "#3E403B",
  "#54564F",
  "#73766C",
  "#9DA28E",
  "#C4DA36",
  "#D2F317",
  "#DAFF01",
] as const;

const FRONT_BAR_COLORS_LIGHT = [
  "#CFCFC5",
  "#B9BBA9",
  "#9FA48B",
  "#858D6B",
  "#6B7847",
  "#8AA519",
  "#A9CD08",
  "#C8EE00",
] as const;

const ECHO_BAR_COLORS_DARK = ["#1A1B18", "#222320", "#2B2C28", "#35372E"] as const;
const ECHO_BAR_COLORS_LIGHT = ["#DFDFD5", "#D6D7CB", "#CCCCBE", "#C2C3B2"] as const;

const PARTICLE_COLORS_DARK = ["#DAFF01", "#FFFFFF", "#C4C4C4", "#757671"] as const;
const PARTICLE_COLORS_LIGHT = ["#435700", "#8AA519", "#62655B", "#11120F"] as const;

function createSeededRng(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function CameraRig() {
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const nx = event.clientX / Math.max(1, window.innerWidth) - 0.5;
      const ny = event.clientY / Math.max(1, window.innerHeight) - 0.5;
      target.current.x = nx * 0.68;
      target.current.y = -ny * 0.44;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  useFrame((state, delta) => {
    const step = Math.min(delta, 0.05);
    const alpha = 1 - Math.pow(0.002, step);
    const cam = state.camera;
    cam.position.set(
      THREE.MathUtils.lerp(cam.position.x, target.current.x, alpha),
      THREE.MathUtils.lerp(cam.position.y, target.current.y, alpha),
      cam.position.z
    );
    cam.lookAt(0, 0, 0);
  });

  return null;
}

function ParticleField({ isLight }: { isLight: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);
  const clockRef = useRef(0);

  const { positions, colors } = useMemo(() => {
    const rng = createSeededRng(20261215);
    const count = 180;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const sourcePalette = isLight ? PARTICLE_COLORS_LIGHT : PARTICLE_COLORS_DARK;
    const palette = sourcePalette.map((hex) => new THREE.Color(hex));

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rng() - 0.5) * 10.6;
      pos[i * 3 + 1] = (rng() - 0.5) * 6.8;
      pos[i * 3 + 2] = -1.2 - rng() * 4.8;

      const c = palette[Math.floor(rng() * palette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col };
  }, [isLight]);

  useFrame((_, delta) => {
    const points = pointsRef.current;
    if (!points) return;
    const step = Math.min(delta, 0.05);
    clockRef.current += step;
    points.rotation.y += step * 0.015;
    points.rotation.z = Math.sin(clockRef.current * 0.2) * 0.032;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={isLight ? 0.042 : 0.034}
        sizeAttenuation
        transparent
        opacity={isLight ? 0.35 : 0.65}
        vertexColors
        depthWrite={false}
        blending={isLight ? THREE.NormalBlending : THREE.AdditiveBlending}
      />
    </points>
  );
}

interface SingleBarProps {
  index: number;
  x: number;
  z: number;
  targetHeight: number;
  widthDepth: number;
  color: string;
  capColor: string;
  delay: number;
  opacity?: number;
  capOpacity?: number;
  emissiveIntensity: number;
  depthWrite?: boolean;
  elapsedRef: React.RefObject<number>;
}

function GlassBar({
  index,
  x,
  z,
  targetHeight,
  widthDepth,
  color,
  capColor,
  delay,
  opacity = 1,
  capOpacity = 1,
  emissiveIntensity,
  depthWrite = true,
  elapsedRef,
}: SingleBarProps) {
  const barRef = useRef<THREE.Mesh>(null);
  const capRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    const elapsed = elapsedRef.current;
    const p = THREE.MathUtils.clamp((elapsed - delay) / 0.92, 0, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    const breathe =
      p >= 1 ? Math.sin(elapsed * 1.75 - index * 0.45) * 0.012 : 0;
    const currentH = Math.max(0.002, targetHeight * (eased + breathe));

    if (barRef.current) {
      barRef.current.scale.y = currentH;
      barRef.current.position.y = currentH / 2;
    }
    if (capRef.current) {
      capRef.current.position.y = currentH + 0.02;
      capRef.current.visible = p > 0.02;
    }
  });

  return (
    <group position={[x, 0, z]}>
      <mesh ref={barRef} position={[0, 0.001, 0]} scale={[1, 0.002, 1]}>
        <boxGeometry args={[widthDepth, 1, widthDepth]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.14}
          metalness={0.42}
          clearcoat={0.95}
          clearcoatRoughness={0.1}
          emissive={color}
          emissiveIntensity={emissiveIntensity}
          transparent={opacity < 1}
          opacity={opacity}
          depthWrite={depthWrite}
        />
      </mesh>
      <mesh ref={capRef} position={[0, 0.022, 0]}>
        <boxGeometry args={[widthDepth + 0.032, 0.038, widthDepth + 0.032]} />
        <meshBasicMaterial
          color={capColor}
          toneMapped={false}
          transparent={capOpacity < 1}
          opacity={capOpacity}
          depthWrite={depthWrite}
        />
      </mesh>
    </group>
  );
}

function BarField({ isLight }: { isLight: boolean }) {
  const elapsedRef = useRef(0);
  const size = useThree((state) => state.size);
  const xScale = Math.min(1, size.width / Math.max(1, size.height) / 1.25);

  const frontColors = isLight ? FRONT_BAR_COLORS_LIGHT : FRONT_BAR_COLORS_DARK;
  const echoColors = isLight ? ECHO_BAR_COLORS_LIGHT : ECHO_BAR_COLORS_DARK;

  useFrame((_, delta) => {
    elapsedRef.current += Math.min(delta, 0.05);
  });

  return (
    <group position={[0, BAR_BASE_Y, 0]} scale={[xScale, 1, 1]}>
      {/* Echo bars behind */}
      {BAR_HEIGHTS.map((height, idx) => (
        <GlassBar
          key={`echo-${idx}`}
          index={idx}
          x={-2.45 + idx * 0.7 + 0.16}
          z={-1.35}
          targetHeight={height * 0.62}
          widthDepth={0.28}
          color={echoColors[idx % echoColors.length]}
          capColor={isLight ? "#A7AB9A" : "#C4C4C4"}
          delay={0.2 + idx * 0.048}
          opacity={isLight ? 0.42 : 0.28}
          capOpacity={isLight ? 0.35 : 0.22}
          emissiveIntensity={isLight ? 0.04 : 0.08}
          depthWrite={false}
          elapsedRef={elapsedRef}
        />
      ))}

      {/* Front primary glass bars */}
      {BAR_HEIGHTS.map((height, idx) => (
        <GlassBar
          key={`front-${idx}`}
          index={idx}
          x={-2.45 + idx * 0.7}
          z={0}
          targetHeight={height}
          widthDepth={0.42}
          color={frontColors[idx]}
          capColor={
            isLight
              ? idx >= 5
                ? "#DAFF01"
                : "#435700"
              : idx >= 5
                ? "#F4FFAE"
                : "#FFFFFF"
          }
          delay={idx * 0.072}
          emissiveIntensity={isLight ? (idx >= 5 ? 0.16 : 0.04) : idx >= 5 ? 0.24 : 0.1}
          elapsedRef={elapsedRef}
        />
      ))}
    </group>
  );
}

interface HeroScene3DProps {
  scene: number;
  running: boolean;
  cycleKey: number;
  theme?: "dark" | "light";
}

export default function HeroScene3D({
  scene,
  running,
  cycleKey,
  theme = "dark",
}: HeroScene3DProps) {
  const isLight = theme === "light";

  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      }}
      camera={{ position: [0, 0, 9], fov: 38, near: 0.1, far: 40 }}
      frameloop={running ? "always" : "demand"}
      fallback={<span aria-hidden="true" />}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <ambientLight intensity={isLight ? 1.85 : 1.3} />
      <directionalLight position={[4, 6, 8]} intensity={isLight ? 2.1 : 2.5} color="#FFFFFF" />
      <pointLight
        position={[4.2, 2.5, 4]}
        intensity={isLight ? 26 : 48}
        color={isLight ? "#C8EE00" : "#DAFF01"}
        distance={18}
        decay={2}
      />
      <pointLight
        position={[-4, -1, 3.5]}
        intensity={isLight ? 22 : 36}
        color={isLight ? "#ECECE5" : "#C4C4C4"}
        distance={16}
        decay={2}
      />

      <CameraRig />
      <ParticleField isLight={isLight} />
      {scene === 0 && <BarField key={`${cycleKey}-${theme}`} isLight={isLight} />}
    </Canvas>
  );
}
