"use client";

import { useEffect, useRef } from "react";
import { usePortfolioStore } from "@/lib/store";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  isAmber: boolean;
  baseAlpha: number;
}

export function InteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse coordinates and velocity
    const mouse = {
      x: -1000,
      y: -1000,
      prevX: -1000,
      prevY: -1000,
      vx: 0,
      vy: 0,
      active: false,
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!mouse.active) {
        mouse.prevX = e.clientX;
        mouse.prevY = e.clientY;
        mouse.active = true;
      }
      mouse.vx = e.clientX - mouse.prevX;
      mouse.vy = e.clientY - mouse.prevY;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.prevX = e.clientX;
      mouse.prevY = e.clientY;
    };

    const handlePointerLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
      mouse.active = false;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    // ── Low-Density Space Dust (32 Particles) ──
    const PARTICLE_COUNT = 32;
    const particles: Particle[] = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        size: Math.random() * 1.2 + 0.8,
        isAmber: Math.random() > 0.75,
        baseAlpha: Math.random() * 0.15 + 0.08,
      });
    }

    // Grid constants
    const SPACING = 38;
    const LATTICE_RADIUS = 200;
    const LATTICE_RADIUS_SQ = LATTICE_RADIUS * LATTICE_RADIUS;
    const DUST_RADIUS = 160;

    // High-performance offscreen canvas: pre-render thousands of resting quiet dots ONCE
    // to eliminate 5,000+ per-frame fillRect calls and free up main thread / GPU for 60fps Cobe globe
    let offscreenCanvas: HTMLCanvasElement | null = null;
    let cols = Math.ceil(width / SPACING);
    let rows = Math.ceil(height / SPACING);

    const buildOffscreenLattice = (w: number, h: number) => {
      offscreenCanvas = document.createElement("canvas");
      offscreenCanvas.width = w;
      offscreenCanvas.height = h;
      const octx = offscreenCanvas.getContext("2d");
      if (!octx) return;
      octx.fillStyle = "rgba(255, 255, 255, 0.035)";
      cols = Math.ceil(w / SPACING);
      rows = Math.ceil(h / SPACING);
      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          octx.fillRect(i * SPACING, j * SPACING, 1, 1);
        }
      }
    };
    buildOffscreenLattice(width, height);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      buildOffscreenLattice(width, height);
    };
    window.addEventListener("resize", handleResize);

    let animId = 0;

    const render = () => {
      animId = requestAnimationFrame(render);

      // Skip heavy background re-drawing when full-screen projects stage covers viewport or project card is open
      const storeState = usePortfolioStore.getState();
      if (storeState.isProjectsStageActive || storeState.activeWaypointId) {
        return;
      }

      // Clear transparently so background never covers HTML content
      ctx.clearRect(0, 0, width, height);

      // Blit pre-cached quiet lattice in a single fast GPU draw call (0ms CPU cost)
      if (offscreenCanvas) {
        ctx.drawImage(offscreenCanvas, 0, 0);
      }

      // Dampen mouse velocity
      mouse.vx *= 0.88;
      mouse.vy *= 0.88;

      // ── 1. Magnetic Crosshair Lattice (Only compute bounded neighborhood near cursor) ──
      if (mouse.active) {
        const minCol = Math.max(0, Math.floor((mouse.x - LATTICE_RADIUS) / SPACING));
        const maxCol = Math.min(cols, Math.ceil((mouse.x + LATTICE_RADIUS) / SPACING));
        const minRow = Math.max(0, Math.floor((mouse.y - LATTICE_RADIUS) / SPACING));
        const maxRow = Math.min(rows, Math.ceil((mouse.y + LATTICE_RADIUS) / SPACING));

        for (let i = minCol; i <= maxCol; i++) {
          for (let j = minRow; j <= maxRow; j++) {
            const originX = i * SPACING;
            const originY = j * SPACING;

            const dx = mouse.x - originX;
            const dy = mouse.y - originY;
            const distSq = dx * dx + dy * dy;

            if (distSq < LATTICE_RADIUS_SQ) {
              const dist = Math.sqrt(distSq);
              const force = 1 - dist / LATTICE_RADIUS;
              // Elastic magnetic pull towards cursor
              const drawX = originX + (dx / dist) * force * 10;
              const drawY = originY + (dy / dist) * force * 10;
              const alpha = 0.035 + force * 0.42;

              // Clear the quiet resting dot underneath
              ctx.clearRect(originX - 1.5, originY - 1.5, 4, 4);

              // Precision Amber Crosshair (+)
              ctx.strokeStyle = `rgba(202, 138, 4, ${alpha * 0.85})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(drawX - 2.5, drawY);
              ctx.lineTo(drawX + 2.5, drawY);
              ctx.moveTo(drawX, drawY - 2.5);
              ctx.lineTo(drawX, drawY + 2.5);
              ctx.stroke();
            }
          }
        }
      }

      // ── 2. Low-Density Kinetic Gravity Dust ──
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        let alpha = p.baseAlpha;

        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < DUST_RADIUS) {
            const force = 1 - dist / DUST_RADIUS;
            // Fluid displacement away from cursor + drag wake
            p.x -= (dx / dist) * force * 2.5;
            p.y -= (dy / dist) * force * 2.5;
            p.x += mouse.vx * force * 0.12;
            p.y += mouse.vy * force * 0.12;
            alpha += force * 0.35;
          }
        }

        ctx.fillStyle = p.isAmber
          ? `rgba(202, 138, 4, ${alpha})`
          : `rgba(240, 240, 240, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // ── 3. Subtle Ambient Torch Cone (Bounded to 480px box to cut 93% GPU fill-rate) ──
      if (mouse.active) {
        const grad = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          10,
          mouse.x,
          mouse.y,
          240
        );
        grad.addColorStop(0, "rgba(202, 138, 4, 0.038)");
        grad.addColorStop(0.45, "rgba(255, 255, 255, 0.012)");
        grad.addColorStop(1, "transparent");
        ctx.fillStyle = grad;
        ctx.fillRect(
          Math.max(0, mouse.x - 240),
          Math.max(0, mouse.y - 240),
          480,
          480
        );
      }
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 w-full h-full select-none"
    />
  );
}
