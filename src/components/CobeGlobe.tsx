"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import createGlobe, { type Globe } from "cobe";

export interface Waypoint {
  id: string;
  name: string;
  tagline: string;
  badge: string;
  lat: number;
  lng: number;
  desc: string;
  link?: string;
  slug?: string;
  region?: string;
}

// Mulberry32 deterministic seeded PRNG
function mulberry32(a: number) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Major continental tech hub clusters on real landmasses to prevent ocean voids
const CONTINENTAL_ZONES = [
  { region: "US West Coast", lat: 37.7749, lng: -122.4194 },
  { region: "Western Europe", lat: 52.5200, lng: 13.4050 },
  { region: "East Asia", lat: 35.6762, lng: 139.6503 },
  { region: "US East Coast", lat: 40.7128, lng: -74.0060 },
  { region: "Southeast Asia", lat: 1.3521, lng: 103.8198 },
  { region: "Northern Europe", lat: 59.3293, lng: 18.0686 },
  { region: "South America", lat: -23.5505, lng: -46.6333 },
  { region: "Oceania", lat: -33.8688, lng: 151.2093 },
  { region: "East Africa", lat: -1.2921, lng: 36.8219 },
];

export const RAW_WAYPOINTS: Waypoint[] = [
  {
    id: "amritsar",
    name: "Base Node // Amritsar",
    tagline: "GNDU ECM '28 · Core Workstation",
    badge: "ACTIVE NODE",
    lat: 31.634,
    lng: 74.8723,
    desc: "Arch Linux daily driver, local Ollama gateways, self-hosted AI infrastructure, and systems core.",
    link: "/about",
    region: "South Asia // Base",
  },
  {
    id: "blinky",
    name: "Blinky: AI Desktop Tutor & Agent",
    tagline: "1st Global Overall — Namespace HACKHAZARDS' 2026",
    badge: "1ST GLOBAL WIN",
    lat: 15.2993,
    lng: 74.124,
    desc: "Agentic tool loop with MCP schema normalization, circuit breakers, and Windows-to-Linux port across X11 & Wayland.",
    link: "https://github.com/KingSahil/Blinky",
    slug: "blinky",
  },
  {
    id: "fermas",
    name: "Fermas-VSCode: In-Editor DSA Visualizer",
    tagline: "1st Place — Velocity Hackathon 2026",
    badge: "1ST PLACE WIN",
    lat: 28.6139,
    lng: 77.209,
    desc: "Built in 4 hours. In-editor AST step interpreter for JS/TS, Python, and Rust with zero host toolchains.",
    link: "https://github.com/Aizen-sys957/fermas-vscode",
    slug: "fermas-vscode",
  },
  {
    id: "voicenotes",
    name: "VoiceNotes: Local-First AI Voice Platform",
    tagline: "100% Offline AI Voice Notes & RAG",
    badge: "122+ BACKEND TESTS",
    lat: 37.7749,
    lng: -122.4194,
    desc: "Offline-first sync queue, 4-field intent router RAG gate, multi-model Ollama ladder, and Tailscale Funnel streaming.",
    slug: "voicenotes",
  },
  {
    id: "raintrace",
    name: "RainTrace: Flood & Weather Mesh",
    tagline: "Computer Vision Precipitation Telemetry",
    badge: "VISION LATTICE",
    lat: 30.7333,
    lng: 76.7794,
    desc: "MobileNetV2 + GRU turns municipal traffic cameras into optical rain gauges feeding a 100m street flood mesh.",
    slug: "raintrace",
  },
];

export const GLOBE_SEED = 2026;

/**
 * Deterministically distributes project nodes across continental landmasses using a seed
 * to completely eliminate node pin collisions while keeping Base Node Amritsar anchored.
 */
export function getSeededWaypoints(seed: number = GLOBE_SEED): Waypoint[] {
  const rng = mulberry32(seed);
  const shuffled = [...CONTINENTAL_ZONES];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return RAW_WAYPOINTS.map((wp, idx) => {
    // Keep Amritsar anchored as the primary physical station
    if (wp.id === "amritsar" || idx === 0) {
      return { ...wp };
    }
    const zone = shuffled[(idx - 1) % shuffled.length];
    // Seeded micro-jitter within +/- 2.5 degrees so it stays on landmass
    const jitterLat = (rng() - 0.5) * 5.0;
    const jitterLng = (rng() - 0.5) * 5.0;
    return {
      ...wp,
      lat: parseFloat((zone.lat + jitterLat).toFixed(4)),
      lng: parseFloat((zone.lng + jitterLng).toFixed(4)),
      region: zone.region,
    };
  });
}

export const WAYPOINTS: Waypoint[] = getSeededWaypoints(GLOBE_SEED);

interface CobeGlobeProps {
  className?: string;
  activeWaypointId: string | null;
  onSelectWaypoint?: (waypoint: Waypoint | null) => void;
}

export function CobeGlobe({
  className = "",
  activeWaypointId,
  onSelectWaypoint,
}: CobeGlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const globeRef = useRef<Globe | null>(null);

  // Initial orientation so India / Asia faces forward
  const phiRef = useRef<number>(-0.8);
  const thetaRef = useRef<number>(0.3);
  const targetPhiRef = useRef<number | null>(null);
  const targetThetaRef = useRef<number | null>(null);

  // Inertial Throw Physics
  const velPhiRef = useRef<number>(0);
  const velThetaRef = useRef<number>(0);

  const pointerDownRef = useRef(false);
  const prevXRef = useRef(0);
  const prevYRef = useRef(0);

  // Direct DOM pin references to avoid re-rendering entire React component tree at 30fps
  const pinRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const isVisibleRef = useRef<boolean>(true);

  // Target angles when activeWaypointId changes
  useEffect(() => {
    if (!activeWaypointId) {
      targetPhiRef.current = null;
      targetThetaRef.current = null;
      return;
    }
    const wp = WAYPOINTS.find((w) => w.id === activeWaypointId);
    if (!wp) return;

    const PI = Math.PI;
    const targetPhi = -(wp.lng * PI) / 180 - PI * 0.5;
    const targetTheta = (wp.lat * PI) / 180;

    // Normalize phi to closest rotational equivalent
    let curPhi = phiRef.current;
    let diffPhi = (targetPhi - (curPhi % (PI * 2))) % (PI * 2);
    if (diffPhi > PI) diffPhi -= PI * 2;
    if (diffPhi < -PI) diffPhi += PI * 2;

    targetPhiRef.current = curPhi + diffPhi;
    targetThetaRef.current = targetTheta;
    velPhiRef.current = 0;
    velThetaRef.current = 0;
  }, [activeWaypointId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let width = canvas.clientWidth || 800;
    let height = canvas.clientHeight || 800;

    // Marker styling: Warm amber (#ca8a04 -> [0.85, 0.58, 0.05]) for active/base, bone white for others
    const markers = WAYPOINTS.map((wp) => {
      const isFocused = wp.id === activeWaypointId;
      const isBase = wp.id === "amritsar";
      return {
        id: wp.id,
        location: [wp.lat, wp.lng] as [number, number],
        size: isFocused ? 0.09 : isBase ? 0.075 : 0.055,
        color: (isFocused || isBase
          ? [0.85, 0.58, 0.05]
          : [0.88, 0.88, 0.92]) as [number, number, number],
      };
    });

    // Platinum hairline trajectory arcs from Base Node Amritsar
    const arcs = WAYPOINTS.filter((w) => w.id !== "amritsar").map((w) => ({
      from: [31.634, 74.8723] as [number, number],
      to: [w.lat, w.lng] as [number, number],
      color: (w.id === activeWaypointId
        ? [0.85, 0.58, 0.05]
        : [0.38, 0.38, 0.42]) as [number, number, number],
    }));

    const globe = createGlobe(canvas, {
      width,
      height,
      devicePixelRatio: Math.min(window.devicePixelRatio || 2, 2),
      phi: phiRef.current,
      theta: thetaRef.current,
      dark: 1,
      diffuse: 1.4,
      mapSamples: 16000,
      mapBrightness: 5.2,
      mapBaseBrightness: 0.04,
      // Refined Monochromatic & Amber Palette (Mirage Noir)
      baseColor: [0.14, 0.14, 0.16],
      markerColor: [0.85, 0.58, 0.05],
      glowColor: [0.12, 0.12, 0.14],
      markers,
      arcs,
      arcWidth: 0.7,
      arcHeight: 0.22,
    });

    // Ensure Cobe's injected wrapper container stays strictly centered in the viewport
    if (canvas.parentElement) {
      canvas.parentElement.style.display = "flex";
      canvas.parentElement.style.alignItems = "center";
      canvas.parentElement.style.justifyContent = "center";
    }

    globeRef.current = globe;

    let animId = 0;
    let lastTime = performance.now();
    let tickCount = 0;

    const renderLoop = (now: number) => {
      animId = requestAnimationFrame(renderLoop);
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      tickCount++;

      // Handle Smooth Rotation Tweening to Waypoint
      if (targetPhiRef.current !== null && targetThetaRef.current !== null) {
        const speed = 4.2 * delta;
        phiRef.current += (targetPhiRef.current - phiRef.current) * speed;
        thetaRef.current += (targetThetaRef.current - thetaRef.current) * speed;

        if (
          Math.abs(targetPhiRef.current - phiRef.current) < 0.002 &&
          Math.abs(targetThetaRef.current - thetaRef.current) < 0.002
        ) {
          phiRef.current = targetPhiRef.current;
          thetaRef.current = targetThetaRef.current;
          targetPhiRef.current = null;
          targetThetaRef.current = null;
        }
      } else if (!pointerDownRef.current) {
        // Inertial Throw Decay + Slow Ambient Drift
        phiRef.current += velPhiRef.current + 0.035 * delta;
        thetaRef.current = Math.max(
          -Math.PI * 0.38,
          Math.min(Math.PI * 0.38, thetaRef.current + velThetaRef.current)
        );

        velPhiRef.current *= 0.94;
        velThetaRef.current *= 0.94;
      }

      globe.update({
        phi: phiRef.current,
        theta: thetaRef.current,
      });

      // Update Waypoint Screen Projections via direct DOM style updates (zero React re-renders)
      if (tickCount % 2 === 0) {
        const PI = Math.PI;
        const curPhi = phiRef.current;
        const curTheta = thetaRef.current;
        const cosTheta = Math.cos(curTheta);
        const sinTheta = Math.sin(curTheta);
        const cosPhi = Math.cos(curPhi);
        const sinPhi = Math.sin(curPhi);

        for (const wp of WAYPOINTS) {
          const btn = pinRefs.current[wp.id];
          if (!btn) continue;

          const r = (wp.lat * PI) / 180;
          const a = (wp.lng * PI) / 180 - PI;
          const cosLat = Math.cos(r);
          const sinLat = Math.sin(r);
          const t = [-cosLat * Math.cos(a), sinLat, cosLat * Math.sin(a)];

          const c = cosPhi * t[0] + sinPhi * t[2];
          const s = sinPhi * sinTheta * t[0] + cosTheta * t[1] - cosPhi * sinTheta * t[2];
          const vis = -sinPhi * cosTheta * t[0] + sinTheta * t[1] + cosPhi * cosTheta * t[2];

          if (vis > 0.15) {
            btn.style.display = "flex";
            btn.style.left = `${((c + 1) / 2) * 100}%`;
            btn.style.top = `${((-s + 1) / 2) * 100}%`;
          } else {
            btn.style.display = "none";
          }
        }
      }
    };

    animId = requestAnimationFrame(renderLoop);

    // Pause WebGL rendering loop when globe is scrolled off-screen
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
        if (!entry.isIntersecting) {
          if (animId) {
            cancelAnimationFrame(animId);
            animId = 0;
          }
        } else {
          if (!animId) {
            lastTime = performance.now();
            animId = requestAnimationFrame(renderLoop);
          }
        }
      },
      { threshold: 0.05 }
    );

    if (canvas.parentElement) {
      observer.observe(canvas.parentElement);
    }

    const onResize = () => {
      if (!canvas) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w === 0 || h === 0) return;
      width = w;
      height = h;
      globe.update({ width: w, height: h });
    };

    window.addEventListener("resize", onResize);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      globe.destroy();
    };
  }, [activeWaypointId]);

  // Pointer Drag & Inertia Interaction
  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    pointerDownRef.current = true;
    velPhiRef.current = 0;
    velThetaRef.current = 0;
    prevXRef.current = e.clientX;
    prevYRef.current = e.clientY;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!pointerDownRef.current) return;
    const dx = e.clientX - prevXRef.current;
    const dy = e.clientY - prevYRef.current;

    const dPhi = dx * 0.005;
    const dTheta = dy * 0.005;

    phiRef.current += dPhi;
    thetaRef.current = Math.max(
      -Math.PI * 0.38,
      Math.min(Math.PI * 0.38, thetaRef.current + dTheta)
    );

    velPhiRef.current = dPhi * 0.4;
    velThetaRef.current = dTheta * 0.4;

    prevXRef.current = e.clientX;
    prevYRef.current = e.clientY;
    targetPhiRef.current = null;
    targetThetaRef.current = null;
  };

  const handlePointerUp = () => {
    pointerDownRef.current = false;
  };

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing select-none ${className}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    >
      {/* Outer Astrometry Framing Ring */}
      <div className="absolute w-[86vw] h-[86vw] max-w-[min(72vh,1200px)] max-h-[min(72vh,1200px)] rounded-full border border-white/[0.04] pointer-events-none" />
      <div className="absolute w-[94vw] h-[94vw] max-w-[min(78vh,1300px)] max-h-[min(78vh,1300px)] rounded-full border border-dashed border-white/[0.025] pointer-events-none" />

      {/* The 3D Cobe Canvas */}
      <div className="relative w-full h-full max-w-[min(68vh,1100px)] max-h-[min(68vh,1100px)] aspect-square mx-auto">
        <canvas
          ref={canvasRef}
          style={{ width: "100%", height: "100%" }}
          className="w-full h-full block"
        />

        {/* Precision Screen-Space Waypoint Overlays */}
        {WAYPOINTS.map((wp) => {
          const isFocused = wp.id === activeWaypointId;
          const isBase = wp.id === "amritsar";

          return (
            <button
              key={wp.id}
              ref={(el) => {
                pinRefs.current[wp.id] = el;
              }}
              onClick={(e) => {
                e.stopPropagation();
                if (onSelectWaypoint) {
                  onSelectWaypoint(isFocused ? null : wp);
                }
              }}
              style={{
                display: "none",
                transform: "translate(-50%, -50%)",
              }}
              className="absolute z-20 pointer-events-auto group flex items-center gap-1.5 focus:outline-none cursor-pointer select-none"
              title={`${wp.name} — Click to focus`}
            >
              {/* Precision Reticle Crosshair */}
              <div
                className={`relative flex items-center justify-center transition-all duration-200 ${
                  isFocused ? "scale-125" : "group-hover:scale-110"
                }`}
              >
                <div
                  className={`w-2.5 h-2.5 rounded-full border transition-colors ${
                    isFocused || isBase
                      ? "border-accent bg-accent"
                      : "border-white/60 bg-white/20 group-hover:border-accent group-hover:bg-accent"
                  }`}
                />
                {(isFocused || isBase) && (
                  <div className="absolute inset-0 rounded-full border border-accent animate-ping opacity-75" />
                )}
              </div>

              {/* Minimalist Micro Label */}
              <span
                className={`hidden sm:inline-block text-[0.62rem] font-mono tracking-wider uppercase px-1.5 py-0.5 rounded transition-all backdrop-blur-sm ${
                  isFocused
                    ? "bg-accent/20 border border-accent/60 text-white font-bold"
                    : "bg-black/60 border border-white/10 text-faint group-hover:text-foreground group-hover:border-white/30"
                }`}
              >
                {wp.id.toUpperCase()}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
