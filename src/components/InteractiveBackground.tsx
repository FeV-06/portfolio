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

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    window.addEventListener("resize", handleResize);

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
    const DUST_RADIUS = 160;

    let animId = 0;

    const render = () => {
      animId = requestAnimationFrame(render);

      // Skip heavy background re-drawing when full-screen projects stage covers viewport
      if (usePortfolioStore.getState().isProjectsStageActive) {
        return;
      }

      // Clear transparently so background never covers HTML content
      ctx.clearRect(0, 0, width, height);

      // Dampen mouse velocity
      mouse.vx *= 0.88;
      mouse.vy *= 0.88;

      // ── 1. Magnetic Crosshair Lattice (Linear Architecture) ──
      const cols = Math.ceil(width / SPACING);
      const rows = Math.ceil(height / SPACING);

      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          const originX = i * SPACING;
          const originY = j * SPACING;

          const dx = mouse.x - originX;
          const dy = mouse.y - originY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          let drawX = originX;
          let drawY = originY;
          let alpha = 0.035;
          let isNear = false;

          if (mouse.active && dist < LATTICE_RADIUS) {
            const force = 1 - dist / LATTICE_RADIUS;
            // Elastic magnetic pull towards cursor
            drawX += (dx / dist) * force * 10;
            drawY += (dy / dist) * force * 10;
            alpha = 0.035 + force * 0.42;
            isNear = true;
          }

          if (isNear) {
            // Precision Amber Crosshair (+)
            ctx.strokeStyle = `rgba(202, 138, 4, ${alpha * 0.85})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(drawX - 2.5, drawY);
            ctx.lineTo(drawX + 2.5, drawY);
            ctx.moveTo(drawX, drawY - 2.5);
            ctx.lineTo(drawX, drawY + 2.5);
            ctx.stroke();
          } else {
            // Resting quiet dot
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
            ctx.fillRect(drawX, drawY, 1, 1);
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

      // ── 3. Subtle Ambient Torch Cone ──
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
        ctx.fillRect(0, 0, width, height);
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
