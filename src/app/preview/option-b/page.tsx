"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { projects } from "@/lib/data";
import { ProjectDiagram } from "@/components/ProjectDiagram";
import { BorderBeam } from "@/components/BorderBeam";

export default function OptionBPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // Map 0..1 to 0..3 (4 projects)
    const count = projects.length;
    const rawIndex = Math.min(Math.floor(latest * count), count - 1);
    setActiveIndex(rawIndex);
  });

  const current = projects[activeIndex];
  const accentHex = `rgb(${current.accent.r}, ${current.accent.g}, ${current.accent.b})`;

  const scrollToProject = (i: number) => {
    const target = containerRef.current;
    if (!target) return;
    const clamped = Math.max(0, Math.min(i, projects.length - 1));
    setActiveIndex(clamped);

    const rect = target.getBoundingClientRect();
    const containerTop = rect.top + window.scrollY;
    const totalScrollableDistance = target.offsetHeight - window.innerHeight;

    if (totalScrollableDistance > 0) {
      const targetProgress = (clamped + 0.5) / projects.length;
      const scrollTarget = containerTop + targetProgress * totalScrollableDistance;

      const lenis = (window as unknown as { __lenis?: { scrollTo: (target: number) => void } }).__lenis;
      if (lenis) {
        lenis.scrollTo(scrollTarget);
      } else {
        window.scrollTo({ top: scrollTarget, behavior: "smooth" });
      }
    }
  };

  return (
    <div className="w-full bg-[#050505] text-foreground">
      {/* Floating Preview Switcher Toolbar */}
      <header className="fixed top-20 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 p-1.5 rounded-full border border-white/15 bg-black/80 backdrop-blur-2xl shadow-2xl">
        <span className="text-[10px] font-mono text-faint uppercase px-3">PREVIEW:</span>
        <Link
          href="/preview/option-a"
          className="px-3 py-1 rounded-full text-xs font-mono text-faint hover:text-foreground hover:bg-white/5 transition-colors"
        >
          Option A (100vh Stages)
        </Link>
        <Link
          href="/preview/option-b"
          className="px-3 py-1 rounded-full text-xs font-mono bg-accent/20 border border-accent/60 text-accent font-semibold"
        >
          Option B (Sticky Scrub)
        </Link>
        <Link
          href="/preview/option-c"
          className="px-3 py-1 rounded-full text-xs font-mono text-faint hover:text-foreground hover:bg-white/5 transition-colors"
        >
          Option C (Expandable Bay)
        </Link>
      </header>

      {/* Intro Header */}
      <div className="pt-32 pb-8 px-6 md:px-12 max-w-7xl mx-auto border-b border-hairline flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="label-caps font-mono text-accent">OPTION B // PROTOTYPE</span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight mt-2">
            Sticky Pinned Scrubbing Deck
          </h1>
          <p className="text-muted text-sm md:text-base mt-2 max-w-2xl">
            The viewport stays locked at 100% height while continuous scrolling scrubs smoothly through all 4 systems in place without jumping.
          </p>
        </div>
        <div className="text-xs font-mono text-accent">
          ↓ SCROLL CONTINUOUSLY TO SCRUB DECK
        </div>
      </div>

      {/* Multi-Viewport Scroll Track Container (350vh) */}
      <div ref={containerRef} className="relative h-[380vh] w-full">
        {/* Sticky 100vh Viewport Stage */}
        <div className="sticky top-0 h-[100dvh] w-full flex items-center justify-center px-6 md:px-12 overflow-hidden">
          {/* Ambient Lighting */}
          <div
            className="absolute pointer-events-none rounded-full blur-[140px] opacity-15 z-0 transition-colors duration-700"
            style={{
              width: "60vw",
              height: "60vw",
              right: "10%",
              top: "20%",
              background: accentHex,
            }}
          />

          {/* Main Stage Grid */}
          <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Pinned Scrub Narrative (5 Cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.slug}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs font-mono px-2 py-0.5 rounded border border-white/10 bg-white/[0.03] text-accent font-semibold">
                      DECK 0{activeIndex + 1} / 0{projects.length}
                    </span>
                    <span className="text-faint text-xs font-mono">{current.year}</span>
                    <span className="text-faint text-xs">•</span>
                    <span className="text-faint text-xs font-mono">{current.category}</span>
                  </div>

                  <h2 className="text-4xl md:text-5xl font-black tracking-tight text-foreground mb-4">
                    {current.name}
                  </h2>

                  <p className="text-muted text-sm md:text-base leading-relaxed mb-6 font-normal">
                    {current.short}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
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

                  {/* Key Takeaways */}
                  <div className="space-y-3 p-4 rounded-xl border border-hairline bg-white/[0.015] mb-6">
                    <span className="text-[11px] font-mono text-faint uppercase tracking-wider block">
                      ARCHITECTURAL HIGHLIGHTS
                    </span>
                    {current.approach.slice(0, 2).map((item, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-foreground/80 leading-relaxed font-mono">
                        <span className="text-accent shrink-0">→</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTAs */}
                  <div className="flex items-center gap-4 pt-2">
                    <Link href={`/work/${current.slug}`} className="pill !text-sm">
                      Case study →
                    </Link>
                    {current.link && (
                      <a
                        href={current.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-muted hover:text-foreground sweep"
                      >
                        View repo ↗
                      </a>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Vertical Scrub Index Rails */}
              <div className="pt-6 border-t border-hairline flex items-center gap-2">
                {projects.map((p, i) => {
                  const isActive = activeIndex === i;
                  return (
                    <div
                      key={p.slug}
                      className="flex-1 flex flex-col gap-1 cursor-pointer"
                      onClick={() => scrollToProject(i)}
                    >
                      <div
                        className={`h-1 rounded-full transition-all duration-300 ${
                          isActive ? "bg-accent scale-y-125" : "bg-white/10 hover:bg-white/20"
                        }`}
                      />
                      <span className={`text-[10px] font-mono truncate ${isActive ? "text-foreground font-semibold" : "text-faint"}`}>
                        0{i + 1} {p.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Full-Height Dynamic Media Stage (7 Cols) */}
            <div className="lg:col-span-7 h-[460px] md:h-[600px] rounded-2xl border border-white/10 bg-[#08080c] relative overflow-hidden shadow-2xl flex flex-col">
              <BorderBeam size={420} duration={14} borderWidth={1.5} colorFrom={accentHex} colorTo="#ffffff" />

              <div className="relative z-10 flex items-center justify-between px-4 py-3 border-b border-hairline bg-black/60 backdrop-blur-md">
                <span className="text-xs font-mono text-faint flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full animate-ping" style={{ background: accentHex }} />
                  SCRUB STAGE // {current.slug.toUpperCase()}
                </span>
                <span className="text-[11px] font-mono text-accent">
                  INERTIA SCRUB ACTIVE
                </span>
              </div>

              <div className="relative flex-1 w-full h-full p-4 flex items-center justify-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.slug}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full relative rounded-lg overflow-hidden flex flex-col justify-between"
                  >
                    <img
                      src={current.image}
                      alt={current.name}
                      className="absolute inset-0 w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08080c] via-transparent to-[#08080c]/60 pointer-events-none" />

                    <div className="relative z-10 text-xs font-mono text-faint p-2 bg-black/50 backdrop-blur rounded flex justify-between">
                      <span>VERIFIED ARTIFACT</span>
                      <span>ROLE: {current.role}</span>
                    </div>

                    <div className="relative z-10 text-xs font-mono text-faint p-2 bg-black/50 backdrop-blur rounded flex justify-between mt-auto">
                      <span>STACK: {current.stack.join(" • ")}</span>
                      <span className="text-accent">100% FLUID VIEWPORT</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
