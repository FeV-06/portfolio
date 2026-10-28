"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { Project } from "@/lib/data";
import { BorderBeam } from "@/components/BorderBeam";

export function FeaturedShowcase({ projects }: { projects: Project[] }) {
  const [index, setIndex] = useState(0);
  const current = projects[index];

  const containerRef = useRef<HTMLDivElement>(null);

  // 3D Perspective Tilt Motion Values
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 120, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 120, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-6deg", "6deg"]);

  const nextProject = () => {
    setIndex((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const accentHex = `rgb(${current.accent.r}, ${current.accent.g}, ${current.accent.b})`;

  return (
    <section className="relative px-6 md:px-10 py-16 border-t border-hairline overflow-hidden">
      {/* Section Header */}
      <div className="flex items-baseline justify-between pb-8">
        <div className="flex items-center gap-4">
          <span className="label-caps font-mono">0{index + 1} / 0{projects.length}</span>
          <h2 className="text-[1.35rem] md:text-[1.65rem] font-bold">Featured Systems</h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={prevProject}
            className="pill-ghost !py-1 !px-3 hover:border-white/40 transition-colors cursor-pointer"
            aria-label="Previous project"
          >
            ← PREV
          </button>
          <button
            onClick={nextProject}
            className="pill-ghost !py-1 !px-3 hover:border-white/40 transition-colors cursor-pointer"
            aria-label="Next project"
          >
            NEXT →
          </button>
        </div>
      </div>

      {/* 3D Perspective Canvas Container */}
      <div style={{ perspective: "1200px" }} className="w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.slug}
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#07070a]/90 border border-white/10 rounded-2xl p-6 md:p-10 backdrop-blur-xl shadow-2xl transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden"
          >
            {/* Dynamic Laser Border Beam */}
            <BorderBeam
              size={320}
              duration={10}
              borderWidth={1.5}
              colorFrom={accentHex}
              colorTo="#ffffff"
            />

            {/* Left Column: Narrative Metadata */}
            <div
              style={{ transform: "translateZ(30px)" }}
              className="lg:col-span-5 flex flex-col justify-between space-y-6"
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="label-caps">{current.year}</span>
                  <span className="text-faint text-[0.8rem]">•</span>
                  <span className="text-faint text-[0.8rem] font-mono">{current.category}</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
                  {current.name}
                </h3>
                <p className="text-muted text-[0.95rem] leading-relaxed mb-6 font-normal">
                  {current.short}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {current.tags.map((tag) => (
                  <span
                    key={tag}
                    className="tag font-mono text-xs"
                    style={{
                      borderColor: `rgba(${current.accent.r}, ${current.accent.g}, ${current.accent.b}, 0.35)`,
                      color: `rgb(${current.accent.r}, ${current.accent.g}, ${current.accent.b})`,
                      background: `rgba(${current.accent.r}, ${current.accent.g}, ${current.accent.b}, 0.08)`,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex items-center gap-4 pt-2">
                <Link
                  href={`/work/${current.slug}`}
                  className="pill !text-[0.84rem]"
                >
                  Case study →
                </Link>
                {current.link && (
                  <a
                    href={current.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[0.85rem] font-semibold text-muted hover:text-foreground sweep"
                  >
                    View repo ↗
                  </a>
                )}
              </div>
            </div>

            {/* Right Column: Visual Artifact & Live Telemetry Canvas */}
            <div
              style={{ transform: "translateZ(55px)" }}
              className="lg:col-span-7 h-[300px] md:h-[380px] rounded-xl border border-white/10 bg-[#070709] relative overflow-hidden flex flex-col justify-between p-4 group shadow-xl"
            >
              {/* Visual Project Image Asset */}
              <div className="absolute inset-0 z-0">
                <img
                  src={current.image}
                  alt={current.name}
                  className="w-full h-full object-cover object-center opacity-85 transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-[#070709]/80 pointer-events-none" />
              </div>

              {/* Accent Ambient Glow */}
              <div
                className="absolute pointer-events-none rounded-full blur-[90px] opacity-25 z-[1]"
                style={{
                  width: "280px",
                  height: "280px",
                  right: "-30px",
                  bottom: "-30px",
                  background: accentHex,
                }}
              />

              {/* Top Bar Status */}
              <div className="relative z-10 flex items-center justify-between text-xs font-mono text-faint border-b border-white/10 bg-black/60 backdrop-blur-md px-3 py-2 rounded-lg">
                <span className="flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full animate-ping"
                    style={{ background: accentHex }}
                  />
                  PROTOCOL ACTIVE // {current.slug.toUpperCase()}
                </span>
                <span>ROLE: {current.role}</span>
              </div>

              {/* Bottom Stack Badges */}
              <div className="relative z-10 flex items-center justify-between text-xs font-mono text-faint border-t border-white/10 bg-black/60 backdrop-blur-md px-3 py-2 rounded-lg mt-auto">
                <span className="truncate">STACK: {current.stack.join(" • ")}</span>
                <span className="hidden sm:inline">OFFLINE-FIRST ARCHITECTURE</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
