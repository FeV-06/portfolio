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
 * The Studio Mirage-inspired 3D Hero.
 * Hosts an interactive WebGL Three.js viewport featuring a shaded
 * celestial core, counter-rotating orbital corona rings, star dust particles,
 * and dynamic pointer specular lighting.
 */
export function Hero({ alias, bio, left, right }: HeroProps) {
  const ref = useRef<HTMLElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 22, mass: 0.8 });
  const sy = useSpring(my, { stiffness: 60, damping: 22, mass: 0.8 });

  // Floating wordmark parallax
  const wordX = useTransform(sx, (v) => v * 16);
  const wordY = useTransform(sy, (v) => v * 12);
  const leftX = useTransform(sx, (v) => v * -12);
  const rightX = useTransform(sx, (v) => v * 12);

  const scrollToExplore = () => {
    window.scrollTo({
      top: window.innerHeight * 0.85,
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
      className="relative min-h-[calc(100vh-4rem)] flex flex-col items-center justify-between overflow-hidden pt-8 pb-12"
    >
      {/* Background radial gradient bloom */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full bg-gradient-to-b from-white/[0.035] via-accent/[0.02] to-transparent blur-3xl" />
      </div>

      {/* Mirrored micro-labels at hero midline */}
      <motion.div
        style={{ x: leftX }}
        className="hidden md:flex flex-col gap-1 absolute left-6 md:left-10 top-1/2 -translate-y-1/2 select-none"
      >
        <span className="label font-mono text-[0.8rem] text-foreground/80 tracking-wide">{left}</span>
        <span className="label-caps font-mono text-[0.68rem] text-faint">31.6340° N, 74.8723° E</span>
        <span className="label-caps font-mono text-[0.65rem] text-accent/80 mt-1">● NODE ONLINE</span>
      </motion.div>

      <motion.div
        style={{ x: rightX }}
        className="hidden md:flex flex-col gap-1 items-end absolute right-6 md:right-10 top-1/2 -translate-y-1/2 select-none text-right"
      >
        <span className="label font-mono text-[0.8rem] text-foreground/80 tracking-wide">{right}</span>
        <span className="label-caps font-mono text-[0.68rem] text-faint">SYSTEMS & ARCHITECTURE</span>
        <span className="label-caps font-mono text-[0.65rem] text-faint mt-1">LOCAL-FIRST PROTOCOLS</span>
      </motion.div>

      {/* 3D WebGL Centerpiece */}
      <div className="relative w-full max-w-[680px] h-[48vh] md:h-[58vh] flex items-center justify-center my-auto">
        <MirageScene3D className="w-full h-full" />

        {/* Central Floating Wordmark */}
        <motion.div
          style={{ x: wordX, y: wordY }}
          className="absolute pointer-events-none select-none text-center"
        >
          <h1 className="text-[5.5vw] md:text-[3.8vw] font-black uppercase tracking-tight text-foreground/90 drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)]">
            {alias}
          </h1>
          <p className="text-[0.72rem] font-mono tracking-widest text-faint uppercase -mt-1">
            Studio // Systems
          </p>
        </motion.div>
      </div>

      {/* Bottom Editorial Narrative */}
      <div className="relative z-10 flex flex-col items-center max-w-xl px-6 text-center mt-4">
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
