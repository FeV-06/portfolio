"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { MirageScene3D } from "@/components/MirageScene3D";

type HeroProps = {
  alias: string;
  bio: string;
  left: string;
  right: string;
};

/**
 * Studio Mirage-style Full-Bleed 3D Hero.
 * The WebGL canvas occupies the full viewport stage, completely eliminating
 * any rectangular clipping or edge cutoff when dragging or tracking cursor movement.
 */
export function Hero({ alias, bio, left, right }: HeroProps) {
  const ref = useRef<HTMLElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 22, mass: 0.8 });
  const sy = useSpring(my, { stiffness: 60, damping: 22, mass: 0.8 });

  // Floating wordmark parallax
  const wordX = useTransform(sx, (v) => v * 14);
  const wordY = useTransform(sy, (v) => v * 10);
  const leftX = useTransform(sx, (v) => v * -12);
  const rightX = useTransform(sx, (v) => v * 12);

  const scrollToExplore = () => {
    window.scrollTo({
      top: window.innerHeight * 0.9,
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className="relative min-h-[calc(100vh-4rem)] w-full flex flex-col items-center justify-between overflow-hidden pt-6 pb-12"
    >
      {/* 3D WebGL Canvas Layer - Full bleed, never cut out */}
      <div className="absolute inset-0 w-full h-full pointer-events-auto z-0">
        <MirageScene3D className="w-full h-full" />
      </div>

      {/* Background radial gradient bloom */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-[1]">
        <div className="w-[70vw] h-[70vw] max-w-[900px] max-h-[900px] rounded-full bg-gradient-to-b from-white/[0.03] via-accent/[0.015] to-transparent blur-3xl" />
      </div>

      {/* Mirrored micro-labels at hero midline */}
      <motion.div
        style={{ x: leftX }}
        className="hidden md:flex flex-col gap-1 absolute left-6 md:left-10 top-1/2 -translate-y-1/2 select-none pointer-events-none z-10"
      >
        <span className="label font-mono text-[0.8rem] text-foreground/80 tracking-wide">{left}</span>
        <span className="label-caps font-mono text-[0.68rem] text-faint">31.6340° N, 74.8723° E</span>
        <span className="label-caps font-mono text-[0.65rem] text-accent/80 mt-1">● NODE ONLINE</span>
      </motion.div>

      <motion.div
        style={{ x: rightX }}
        className="hidden md:flex flex-col gap-1 items-end absolute right-6 md:right-10 top-1/2 -translate-y-1/2 select-none text-right pointer-events-none z-10"
      >
        <span className="label font-mono text-[0.8rem] text-foreground/80 tracking-wide">{right}</span>
        <span className="label-caps font-mono text-[0.68rem] text-faint">SYSTEMS & ARCHITECTURE</span>
        <span className="label-caps font-mono text-[0.65rem] text-faint mt-1">LOCAL-FIRST PROTOCOLS</span>
      </motion.div>

      {/* Central Floating Wordmark Overlay */}
      <div className="relative my-auto pointer-events-none select-none text-center z-10 flex flex-col items-center justify-center py-16">
        <motion.div style={{ x: wordX, y: wordY }}>
          <h1 className="text-[7.5vw] md:text-[4.2vw] font-black uppercase tracking-tight text-foreground/90 drop-shadow-[0_15px_35px_rgba(0,0,0,0.9)]">
            {alias}
          </h1>
          <p className="text-[0.72rem] md:text-[0.78rem] font-mono tracking-widest text-faint uppercase -mt-1">
            Studio // Systems
          </p>
        </motion.div>
      </div>

      {/* Bottom Editorial Narrative */}
      <div className="relative z-10 flex flex-col items-center max-w-xl px-6 text-center mt-auto pointer-events-auto">
        <p className="text-muted text-[0.92rem] md:text-[1rem] leading-relaxed mb-6 font-normal">
          {bio}
        </p>

        <button
          onClick={scrollToExplore}
          className="pill-ghost group hover:border-white/30 transition-all duration-300 cursor-pointer"
        >
          <span className="text-faint group-hover:text-foreground transition-colors">Scroll to start exploring</span>
          <span className="text-accent group-hover:translate-y-0.5 transition-transform duration-300">↓</span>
        </button>
      </div>
    </section>
  );
}
