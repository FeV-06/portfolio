"use client";

import { useEffect, useRef } from "react";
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
}

export const WAYPOINTS: Waypoint[] = [
  {
    id: "amritsar",
    name: "Base Node // Amritsar",
    tagline: "GNDU ECM '28 · Core Workstation",
    badge: "ACTIVE NODE",
    lat: 31.634,
    lng: 74.8723,
    desc: "Arch Linux daily driver, local Ollama gateways, self-hosted AI infrastructure, and systems core.",
    link: "/about",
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

  const isDraggingRef = useRef(false);
  const pointerDownRef = useRef(false);
  const prevXRef = useRef(0);
  const prevYRef = useRef(0);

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
  }, [activeWaypointId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let width = canvas.clientWidth || 800;
    let height = canvas.clientHeight || 800;

    // Marker styling: Warm amber (#ca8a04 -> [0.79, 0.54, 0.02]), bone white for others
    const markers = WAYPOINTS.map((wp) => {
      const isFocused = wp.id === activeWaypointId;
      const isBase = wp.id === "amritsar";
      return {
        id: wp.id,
        location: [wp.lat, wp.lng] as [number, number],
        size: isFocused ? 0.09 : isBase ? 0.075 : 0.06,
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
      mapSamples: 24000,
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

    const renderLoop = (now: number) => {
      animId = requestAnimationFrame(renderLoop);
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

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
        // Slow ambient rotation when idle
        phiRef.current += 0.035 * delta;
      }

      globe.update({
        phi: phiRef.current,
        theta: thetaRef.current,
      });
    };

    animId = requestAnimationFrame(renderLoop);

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
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      globe.destroy();
    };
  }, [activeWaypointId]);

  // Pointer Drag Interaction
  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    pointerDownRef.current = true;
    isDraggingRef.current = false;
    prevXRef.current = e.clientX;
    prevYRef.current = e.clientY;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!pointerDownRef.current) return;
    const dx = e.clientX - prevXRef.current;
    const dy = e.clientY - prevYRef.current;

    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      isDraggingRef.current = true;
    }

    phiRef.current += dx * 0.005;
    thetaRef.current = Math.max(
      -Math.PI * 0.38,
      Math.min(Math.PI * 0.38, thetaRef.current + dy * 0.005)
    );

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
      <canvas
        ref={canvasRef}
        style={{ width: "100%", height: "100%", maxWidth: "1000px", maxHeight: "1000px", margin: "0 auto" }}
        className="w-full h-full aspect-square mx-auto block"
      />
    </div>
  );
}
