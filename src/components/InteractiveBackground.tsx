"use client";

import { useEffect, useRef } from "react";

export function InteractiveBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: -1000, y: -1000 });
  const targetRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
    };

    const onPointerLeave = () => {
      targetRef.current = { x: -1000, y: -1000 };
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });

    let animId = 0;
    const lerp = (a: number, b: number, n: number) => a + (b - a) * n;

    const tick = () => {
      animId = requestAnimationFrame(tick);
      const container = containerRef.current;
      if (!container) return;

      // Smooth spring/lerp momentum
      posRef.current.x = lerp(posRef.current.x, targetRef.current.x, 0.12);
      posRef.current.y = lerp(posRef.current.y, targetRef.current.y, 0.12);

      const px = posRef.current.x.toFixed(1);
      const py = posRef.current.y.toFixed(1);

      container.style.setProperty("--cursor-x", `${px}px`);
      container.style.setProperty("--cursor-y", `${py}px`);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={
        {
          "--cursor-x": "-1000px",
          "--cursor-y": "-1000px",
        } as React.CSSProperties
      }
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* 1. Base Engineering Micro-Crosshair / Dot Grid — Ultra faint at rest */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            radial-gradient(circle at 1px 1px, rgba(255,255,255,0.7) 1px, transparent 0)
          `,
          backgroundSize: "36px 36px",
        }}
      />

      {/* 2. Interactive Spotlight Proximity Reveal (Active only near cursor) */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          backgroundImage: `
            radial-gradient(circle at 1px 1px, rgba(255,255,255,0.85) 1px, transparent 0),
            linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)
          `,
          backgroundSize: "36px 36px, 144px 144px, 144px 144px",
          maskImage: `
            radial-gradient(circle 360px at var(--cursor-x) var(--cursor-y), black 0%, rgba(0,0,0,0.5) 45%, transparent 80%)
          `,
          WebkitMaskImage: `
            radial-gradient(circle 360px at var(--cursor-x) var(--cursor-y), black 0%, rgba(0,0,0,0.5) 45%, transparent 80%)
          `,
        }}
      />

      {/* 3. Subtle Warm Ambient Halo (FeV Amber + Titanium White) */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle 460px at var(--cursor-x) var(--cursor-y), rgba(202, 138, 4, 0.035) 0%, rgba(255, 255, 255, 0.012) 35%, transparent 70%)
          `,
        }}
      />
    </div>
  );
}
