"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

type HeroProps = {
  alias: string;
  bio: string;
  left: string;
  right: string;
};

/**
 * The eclipse — centered ring object, now alive to the cursor.
 * Ring, glow and wordmark drift at different depths (spring-smoothed
 * parallax), so the object reads as dimensional, not flat-CSS.
 */
export function Hero({ alias, bio, left, right }: HeroProps) {
  const ref = useRef<HTMLElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 55, damping: 20, mass: 0.8 });
  const sy = useSpring(my, { stiffness: 55, damping: 20, mass: 0.8 });

  // depth layers: glow deepest, ring mid, wordmark shallow, labels counter
  const glowX = useTransform(sx, (v) => v * -36);
  const glowY = useTransform(sy, (v) => v * -24);
  const ringX = useTransform(sx, (v) => v * -22);
  const ringY = useTransform(sy, (v) => v * -14);
  const wordX = useTransform(sx, (v) => v * 11);
  const wordY = useTransform(sy, (v) => v * 8);
  const leftX = useTransform(sx, (v) => v * -12);
  const rightX = useTransform(sx, (v) => v * 12);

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
      className="relative min-h-[calc(100vh-4rem)] flex flex-col items-center overflow-hidden"
    >
      {/* mirrored micro-labels — counter-drift against the ring */}
      <motion.p
        style={{ x: leftX }}
        className="label absolute left-6 md:left-10 top-1/2 -translate-y-1/2"
      >
        {left}
      </motion.p>
      <motion.p
        style={{ x: rightX }}
        className="label absolute right-6 md:right-10 top-1/2 -translate-y-1/2"
      >
        {right}
      </motion.p>

      <div className="flex-1 flex items-center justify-center py-12">
        <div className="eclipse">
          <motion.div
            style={{ x: glowX, y: glowY }}
            className="absolute inset-0 pointer-events-none"
          >
            <div className="eclipse-glow" />
          </motion.div>
          <div className="eclipse-inner" />
          <motion.div
            style={{ x: ringX, y: ringY }}
            className="absolute inset-0 pointer-events-none"
          >
            <div className="eclipse-ring" />
          </motion.div>
          <motion.h1
            style={{ x: wordX, y: wordY }}
            className="relative text-[4.5vw] md:text-[3.4vw] font-bold uppercase select-none"
          >
            {alias}
          </motion.h1>
        </div>
      </div>

      <p className="text-center text-[0.9rem] text-muted max-w-md leading-relaxed pb-14">
        {bio}
      </p>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <span className="pill-ghost">Scroll to start exploring ↓</span>
      </div>
    </section>
  );
}
