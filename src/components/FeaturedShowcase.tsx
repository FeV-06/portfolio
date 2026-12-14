"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import type { Project } from "@/lib/data";
import { ProjectDiagram } from "@/components/ProjectDiagram";
import { CompactFeaturedShowcase, FeaturedShowcaseFallback } from "@/components/CompactProjectViews";
import { usePortfolioStore } from "@/lib/store";
import { useCompactExperience } from "@/lib/useCompactExperience";

export function FeaturedShowcase({ projects }: { projects: Project[] }) {
  const compact = useCompactExperience();
  if (compact === null) {
    return <FeaturedShowcaseFallback projects={projects} />;
  }
  return compact ? <CompactFeaturedShowcase projects={projects} /> : <DesktopFeaturedShowcase projects={projects} />;
}

function DesktopFeaturedShowcase({ projects }: { projects: Project[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const setIsProjectsStageActive = usePortfolioStore((s) => s.setIsProjectsStageActive);
  const isStageActiveRef = useRef(false);

  // Lock to prevent scroll events from fighting programmatic click transitions
  const isClickingRef = useRef(false);
  const clickTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const activeIndexRef = useRef(activeIndex);
  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  // Pre-decode all project cover assets off the main thread directly into GPU texture memory
  useEffect(() => {
    projects.forEach((p) => {
      const img = new Image();
      img.src = p.image;
      if (img.decode) {
        img.decode().catch(() => {});
      }
    });
  }, [projects]);

  // Option C: Multi-open accordion state for project depth
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    approach: true,
  });

  const toggleSection = (section: "challenge" | "approach" | "outcome") => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  // Option A: Multi-tab media stage state (Visual HUD, SVG Blueprint, Live Telemetry)
  const [activeMediaTab, setActiveMediaTab] = useState<"visual" | "blueprint" | "telemetry">("visual");

  // Track viewport width for responsive mobile scale via threshold listener (zero continuous resize re-renders)
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia("(max-width: 768px)");
    setIsMobile(mql.matches);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  // ── Symmetrical Container Scroll Animation Physics (Entry & Exit) ──
  // Offset ["start end", "end start"]:
  // Total scroll distance is containerHeight + window.innerHeight (500vh).
  //
  // Phase 1 (0.00..0.20): Symmetrical Entry Tilt & Zoom In (20deg -> 0deg, scale 0.84 -> 1.0)
  // Phase 2 (0.20..0.80): Locked 100% Full-Screen Stage (0deg, scale 1.0) - Scrubbing 4 projects
  // Phase 3 (0.80..1.00): Symmetrical Exit Tilt & Zoom Out (0deg -> -20deg, scale 1.0 -> 0.84)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const rotateX = useTransform(
    scrollYProgress,
    [0, 0.20, 0.80, 1],
    isMobile ? [12, 0, 0, -12] : [20, 0, 0, -20]
  );

  const scale = useTransform(
    scrollYProgress,
    [0, 0.20, 0.80, 1],
    isMobile ? [0.90, 1, 1, 0.90] : [0.84, 1, 1, 0.84]
  );

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.08, 0.92, 1],
    [0.75, 1, 1, 0.75]
  );

  // Synchronize Navbar hide/show & Scrubbing
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // Symmetrical Navbar Visibility:
    // Entry: hides when container top is ~80px below navbar, about to hit it (latest >= 0.18)
    // Exit: reveals when container has tilted and cleared the top (latest >= 0.94)
    const inProjectsStage = latest >= 0.18 && latest <= 0.94;
    if (inProjectsStage !== isStageActiveRef.current) {
      isStageActiveRef.current = inProjectsStage;
      setIsProjectsStageActive(inProjectsStage);
    }

    if (isClickingRef.current) return;

    const count = projects.length;
    const scrubStart = 0.20;
    const scrubEnd = 0.80;
    const scrubRange = scrubEnd - scrubStart;

    if (latest < scrubStart) {
      if (activeIndexRef.current !== 0) {
        activeIndexRef.current = 0;
        setActiveIndex(0);
      }
      return;
    }
    if (latest > scrubEnd) {
      if (activeIndexRef.current !== count - 1) {
        activeIndexRef.current = count - 1;
        setActiveIndex(count - 1);
      }
      return;
    }

    const scrubProgress = (latest - scrubStart) / scrubRange;
    const currentIdx = activeIndexRef.current;
    const step = 1 / count;
    const hysteresis = 0.035; // 3.5% deadband hysteresis to eliminate boundary jitter

    let newIdx = currentIdx;
    if (scrubProgress > (currentIdx + 1) * step + hysteresis && currentIdx < count - 1) {
      newIdx = Math.min(count - 1, Math.floor(scrubProgress * count));
    } else if (scrubProgress < currentIdx * step - hysteresis && currentIdx > 0) {
      newIdx = Math.max(0, Math.floor(scrubProgress * count));
    }

    if (newIdx !== currentIdx) {
      activeIndexRef.current = newIdx;
      setActiveIndex(newIdx);
    }
  });

  // Reset navbar state on unmount
  useEffect(() => {
    return () => {
      setIsProjectsStageActive(false);
    };
  }, [setIsProjectsStageActive]);

  const scrollToProject = (targetIdx: number) => {
    if (!containerRef.current) return;
    const clamped = Math.max(0, Math.min(targetIdx, projects.length - 1));

    // Lock scroll-change updates during programmatic navigation
    isClickingRef.current = true;
    if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    clickTimeoutRef.current = setTimeout(() => {
      isClickingRef.current = false;
    }, 850);

    activeIndexRef.current = clamped;
    setActiveIndex(clamped);

    const rect = containerRef.current.getBoundingClientRect();
    const containerTop = rect.top + window.scrollY;
    const containerHeight = containerRef.current.offsetHeight;

    // In ["start end", "end start"] offset:
    // Scroll progress 0.0 begins when top enters bottom: containerTop - window.innerHeight
    // Total travel distance from 0.0 to 1.0 is: containerHeight + window.innerHeight
    const scrollStart = containerTop - window.innerHeight;
    const totalTravelDistance = containerHeight + window.innerHeight;

    const scrubStart = 0.20;
    const scrubEnd = 0.80;
    const scrubRange = scrubEnd - scrubStart;
    const targetProgress = scrubStart + ((clamped + 0.5) / projects.length) * scrubRange;
    const scrollTarget = scrollStart + targetProgress * totalTravelDistance;

    const lenis = (window as unknown as { __lenis?: { scrollTo: (target: number, opts?: { onComplete?: () => void }) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(scrollTarget, {
        onComplete: () => {
          isClickingRef.current = false;
        },
      });
    } else {
      window.scrollTo({ top: scrollTarget, behavior: "smooth" });
    }
  };

  const current = projects[activeIndex];

  return (
    <section id="featured-systems" data-label="FEATURED SYSTEMS" className="relative w-full border-t border-hairline bg-[#050505]">
      {/* Scroll track spanning multiple viewports (400vh) for full-screen entry, scrub, and exit */}
      <div ref={containerRef} className="relative h-[400vh] w-full">
        {/* Sticky 100vh Full-Screen Stage with 3D Perspective */}
        <div
          className="sticky top-0 h-[100dvh] w-full flex items-center justify-center overflow-hidden"
          style={{ perspective: "1200px" }}
        >
          {/* Animated Container Card with GPU-accelerated transforms (60fps/120fps smooth) */}
          <motion.div
            style={{
              rotateX,
              scale,
              opacity,
              willChange: "transform, opacity",
            }}
            transformTemplate={(_, t) => `${t} translateZ(0)`}
            className="relative w-full h-full flex flex-col justify-between px-4 sm:px-6 md:px-8 xl:px-12 py-4 md:py-6 overflow-hidden bg-[#050505] shadow-2xl border border-white/10 rounded-2xl md:rounded-3xl [backface-visibility:hidden] [transform-style:preserve-3d]"
          >
            {/* GPU-native ambient radial lighting (0ms Gaussian blur cost) */}
            <div
              className="absolute pointer-events-none z-0 transition-opacity duration-700 will-change-[opacity]"
              style={{
                width: "60vw",
                height: "60vw",
                right: "5%",
                top: "10%",
                background: `radial-gradient(circle, rgba(${current.accent.r}, ${current.accent.g}, ${current.accent.b}, 0.14) 0%, rgba(${current.accent.r}, ${current.accent.g}, ${current.accent.b}, 0.03) 45%, transparent 70%)`,
              }}
            />

            {/* Section Deck Header Bar */}
            <div className="relative z-10 flex items-center justify-between pb-3 border-b border-hairline/60 w-full max-w-[94vw] 2xl:max-w-[1720px] mx-auto">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono px-2 py-0.5 rounded border border-white/10 bg-white/[0.03] text-accent font-semibold">
                  DECK 0{activeIndex + 1} / 0{projects.length}
                </span>
                <h2 className="text-base sm:text-lg font-bold tracking-tight text-foreground">
                  Featured Systems
                </h2>
                <span className="hidden sm:inline-block text-xs font-mono text-faint">
                  {"// FULL-SCREEN INERTIA SCRUB"}
                </span>
              </div>

              {/* Stepper Buttons & Scrubber Hint */}
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono text-faint hidden md:inline mr-2">
                  SCROLL OR SELECT DECK:
                </span>
                <button
                  onClick={() => scrollToProject(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  className="pill-ghost !py-1 !px-3 disabled:opacity-50 disabled:pointer-events-none cursor-pointer text-xs font-mono hover:border-white/40 transition-colors"
                  aria-label="Previous project deck"
                >
                  ← PREV
                </button>
                <button
                  onClick={() => scrollToProject(activeIndex + 1)}
                  disabled={activeIndex === projects.length - 1}
                  className="pill-ghost !py-1 !px-3 disabled:opacity-50 disabled:pointer-events-none cursor-pointer text-xs font-mono hover:border-white/40 transition-colors"
                  aria-label="Next project deck"
                >
                  NEXT →
                </button>
              </div>
            </div>

            {/* Main Stage Grid Container — Fluid max width for widescreen / 2K displays */}
            <div className="relative z-10 w-full max-w-[94vw] 2xl:max-w-[1720px] mx-auto my-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-10 items-center">
              {/* ── LEFT COLUMN: Option C's Expandable Technical Dossier (5 cols on laptop, 4.5 cols on wide) ── */}
              <div className="lg:col-span-5 xl:col-span-5 2xl:col-span-4 relative max-h-[75vh] overflow-y-auto pr-1 scrollbar-none">
                <div className="grid grid-cols-1 grid-rows-1 w-full">
                  {projects.map((project, idx) => {
                    const isActive = activeIndex === idx;
                    return (
                      <div
                        key={project.slug}
                        style={{ gridArea: "1 / 1 / 2 / 2" }}
                        className={`space-y-4 transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] ${
                          isActive
                            ? "opacity-100 translate-y-0 pointer-events-auto z-10 visible"
                            : "opacity-0 translate-y-2 pointer-events-none z-0 invisible"
                        }`}
                      >
                        {/* Category & Year */}
                        <div>
                          <div className="flex items-center gap-2.5 mb-1.5">
                            <span className="label-caps font-mono">{project.year}</span>
                            <span className="text-faint text-xs">•</span>
                            <span className="text-faint text-xs font-mono">{project.category}</span>
                          </div>

                          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                            {project.name}
                          </h3>

                          <p className="text-muted text-xs sm:text-sm leading-relaxed mt-2 font-normal line-clamp-2 md:line-clamp-3">
                            {project.short}
                          </p>
                        </div>

                        {/* ── Option C Expandable Sub-Components (Accordion Dossier with Multi-Open & Smooth Collapse) ── */}
                        <div className="space-y-2 border-t border-hairline/70 pt-3">
                          {/* 01. The Challenge */}
                          <div className="rounded-xl border border-hairline bg-[#09090d]/80 overflow-hidden transition-colors">
                            <button
                              onClick={() => toggleSection("challenge")}
                              className="w-full px-3.5 py-2.5 text-left font-mono text-xs flex justify-between items-center text-foreground hover:bg-white/[0.03] transition-colors cursor-pointer select-none"
                            >
                              <span className="font-semibold tracking-normal">01 // THE CHALLENGE</span>
                              <motion.span
                                animate={{ rotate: openSections.challenge ? 45 : 0 }}
                                transition={{ duration: 0.2, ease: "easeOut" }}
                                className="text-accent font-bold text-sm inline-block select-none"
                              >
                                +
                              </motion.span>
                            </button>
                            <AnimatePresence initial={false}>
                              {openSections.challenge && (
                                <motion.div
                                  key="challenge-content"
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{
                                    opacity: 1,
                                    height: "auto",
                                    transition: {
                                      height: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                                      opacity: { duration: 0.2, delay: 0.05 },
                                    },
                                  }}
                                  exit={{
                                    opacity: 0,
                                    height: 0,
                                    transition: {
                                      height: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
                                      opacity: { duration: 0.15 },
                                    },
                                  }}
                                  className="overflow-hidden"
                                >
                                  <div className="px-3.5 pb-3 pt-0.5 text-xs text-muted leading-relaxed font-normal">
                                    {project.challenge}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>

                          {/* 02. Architectural Approach */}
                          <div className="rounded-xl border border-hairline bg-[#09090d]/80 overflow-hidden transition-colors">
                            <button
                              onClick={() => toggleSection("approach")}
                              className="w-full px-3.5 py-2.5 text-left font-mono text-xs flex justify-between items-center text-foreground hover:bg-white/[0.03] transition-colors cursor-pointer select-none"
                            >
                              <span className="font-semibold tracking-normal">02 // ARCHITECTURAL APPROACH</span>
                              <motion.span
                                animate={{ rotate: openSections.approach ? 45 : 0 }}
                                transition={{ duration: 0.2, ease: "easeOut" }}
                                className="text-accent font-bold text-sm inline-block select-none"
                              >
                                +
                              </motion.span>
                            </button>
                            <AnimatePresence initial={false}>
                              {openSections.approach && (
                                <motion.div
                                  key="approach-content"
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{
                                    opacity: 1,
                                    height: "auto",
                                    transition: {
                                      height: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                                      opacity: { duration: 0.2, delay: 0.05 },
                                    },
                                  }}
                                  exit={{
                                    opacity: 0,
                                    height: 0,
                                    transition: {
                                      height: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
                                      opacity: { duration: 0.15 },
                                    },
                                  }}
                                  className="overflow-hidden"
                                >
                                  <div className="px-3.5 pb-3 pt-0.5 space-y-1.5 text-xs text-foreground/80 leading-relaxed font-mono">
                                    {project.approach.slice(0, 3).map((step, sIdx) => (
                                      <div key={sIdx} className="flex gap-2 items-start">
                                        <span className="text-accent font-bold shrink-0">↳</span>
                                        <span className="line-clamp-2">{step}</span>
                                      </div>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>

                          {/* 03. Concrete Outcomes & Tests */}
                          <div className="rounded-xl border border-hairline bg-[#09090d]/80 overflow-hidden transition-colors">
                            <button
                              onClick={() => toggleSection("outcome")}
                              className="w-full px-3.5 py-2.5 text-left font-mono text-xs flex justify-between items-center text-foreground hover:bg-white/[0.03] transition-colors cursor-pointer select-none"
                            >
                              <span className="font-semibold tracking-normal">03 // CONCRETE OUTCOMES &amp; TESTS</span>
                              <motion.span
                                animate={{ rotate: openSections.outcome ? 45 : 0 }}
                                transition={{ duration: 0.2, ease: "easeOut" }}
                                className="text-accent font-bold text-sm inline-block select-none"
                              >
                                +
                              </motion.span>
                            </button>
                            <AnimatePresence initial={false}>
                              {openSections.outcome && (
                                <motion.div
                                  key="outcome-content"
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{
                                    opacity: 1,
                                    height: "auto",
                                    transition: {
                                      height: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                                      opacity: { duration: 0.2, delay: 0.05 },
                                    },
                                  }}
                                  exit={{
                                    opacity: 0,
                                    height: 0,
                                    transition: {
                                      height: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
                                      opacity: { duration: 0.15 },
                                    },
                                  }}
                                  className="overflow-hidden"
                                >
                                  <div className="px-3.5 pb-3 pt-0.5 space-y-1.5 text-xs text-emerald-400/90 leading-relaxed font-mono">
                                    {project.outcome.map((res, rIdx) => (
                                      <div key={rIdx} className="flex gap-2 items-start">
                                        <span className="text-accent font-bold shrink-0">✓</span>
                                        <span className="text-foreground/80">{res}</span>
                                      </div>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="tag font-mono text-[11px] !py-0.5 !px-2.5"
                              style={{
                                borderColor: `rgba(${project.accent.r}, ${project.accent.g}, ${project.accent.b}, 0.35)`,
                                color: `rgb(${project.accent.r}, ${project.accent.g}, ${project.accent.b})`,
                                background: `rgba(${project.accent.r}, ${project.accent.g}, ${project.accent.b}, 0.08)`,
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* CTAs */}
                        <div className="flex items-center gap-4 pt-1">
                          <Link
                            href={`/work/${project.slug}`}
                            className="pill !py-1.5 !px-4 !text-xs font-semibold"
                          >
                            Case study →
                          </Link>
                          {project.link && (
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-semibold text-muted hover:text-foreground sweep"
                            >
                              View repo ↗
                            </a>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* ── RIGHT COLUMN: Option A's Multi-Tab High-DPI Media Bay (7-8 Cols, Dynamic Height) ── */}
              <div className="lg:col-span-7 xl:col-span-7 2xl:col-span-8 h-[clamp(420px,68vh,820px)] rounded-2xl border border-white/10 hover:border-white/20 bg-[#08080c] relative overflow-hidden shadow-2xl flex flex-col group transition-colors duration-300">
                {/* Option A: Media Switcher Tab Header Bar */}
                <div className="relative z-20 flex items-center justify-between px-3 sm:px-4 py-2.5 border-b border-hairline bg-black/60 backdrop-blur-md">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <button
                      onClick={() => setActiveMediaTab("visual")}
                      className={`px-2.5 sm:px-3 py-1 rounded-md text-[11px] sm:text-xs font-mono transition-colors cursor-pointer select-none ${
                        activeMediaTab === "visual"
                          ? "bg-white/10 text-foreground font-semibold shadow-inner"
                          : "text-faint hover:text-muted"
                      }`}
                    >
                      HUD Visual Artifact
                    </button>
                    <button
                      onClick={() => setActiveMediaTab("blueprint")}
                      className={`px-2.5 sm:px-3 py-1 rounded-md text-[11px] sm:text-xs font-mono transition-colors cursor-pointer select-none ${
                        activeMediaTab === "blueprint"
                          ? "bg-white/10 text-foreground font-semibold shadow-inner"
                          : "text-faint hover:text-muted"
                      }`}
                    >
                      SVG Architecture Blueprint
                    </button>
                    <button
                      onClick={() => setActiveMediaTab("telemetry")}
                      className={`px-2.5 sm:px-3 py-1 rounded-md text-[11px] sm:text-xs font-mono transition-colors cursor-pointer select-none ${
                        activeMediaTab === "telemetry"
                          ? "bg-white/10 text-foreground font-semibold shadow-inner"
                          : "text-faint hover:text-muted"
                      }`}
                    >
                      Live Log Stream
                    </button>
                  </div>

                  <span className="text-[10px] font-mono text-faint hidden sm:inline">
                    RESOLUTION: 100% FLUID (DYNAMIC)
                  </span>
                </div>

                {/* Media Viewport Canvas — Grid-stacked for 100% glitch-free hardware cross-fading */}
                <div className="relative flex-1 w-full h-full overflow-hidden p-3 sm:p-4 grid grid-cols-1 grid-rows-1">
                  {projects.map((project, idx) => {
                    const isActive = activeIndex === idx;

                    return (
                      <div
                        key={`media-${project.slug}`}
                        style={{ gridArea: "1 / 1 / 2 / 2" }}
                        className={`w-full h-full relative transition-[opacity,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity] ${
                          isActive
                            ? "opacity-100 pointer-events-auto z-10 visible"
                            : "opacity-0 pointer-events-none z-0 invisible"
                        }`}
                      >
                        {activeMediaTab === "visual" && (
                          <div className="w-full h-full relative rounded-xl overflow-hidden border border-white/5 bg-[#050508] group/img">
                            {/* High-Res Visual Image Asset */}
                            <img
                              src={project.image}
                              alt={project.name}
                              decoding="async"
                              className="w-full h-full object-contain p-2 sm:p-3 transition-transform duration-700 group-hover/img:scale-[1.01]"
                            />
                            {/* Subtle Ambient Accent Glow */}
                            <div
                              className="absolute pointer-events-none z-[1] transition-opacity duration-500"
                              style={{
                                width: "320px",
                                height: "320px",
                                right: "-20px",
                                bottom: "-20px",
                                background: `radial-gradient(circle, rgba(${project.accent.r}, ${project.accent.g}, ${project.accent.b}, 0.22) 0%, rgba(${project.accent.r}, ${project.accent.g}, ${project.accent.b}, 0.05) 50%, transparent 70%)`,
                              }}
                            />
                          </div>
                        )}

                        {activeMediaTab === "blueprint" && (
                          <div className="w-full h-full flex items-center justify-center p-4 sm:p-8 bg-black/50 rounded-xl overflow-hidden border border-white/5 [contain:paint] transform-gpu">
                            <div className="w-full max-w-2xl xl:max-w-3xl 2xl:max-w-4xl">
                              <ProjectDiagram project={project} />
                            </div>
                          </div>
                        )}

                        {activeMediaTab === "telemetry" && (
                          <div className="w-full h-full font-mono text-xs p-5 sm:p-6 bg-[#050508] rounded-xl overflow-y-auto space-y-2.5 border border-white/5">
                            <div className="text-faint">&gt; [KERNEL_BOOT] Target: {project.slug.toUpperCase()}</div>
                            <div className="text-foreground/80">&gt; Runtime status: 100% offline-first · verified architecture</div>
                            <div className="text-accent">&gt; Stack: {project.stack.join(" • ")}</div>
                            <div className="text-muted leading-relaxed pt-1">
                              &gt; Challenge: &quot;{project.challenge}&quot;
                            </div>
                            <div className="text-emerald-400 pt-1 space-y-1">
                              &gt; Verified outcomes:
                              {project.outcome.map((o, oIdx) => (
                                <div key={oIdx} className="ml-4 text-foreground/75 text-[11px]">
                                  ↳ {o}
                                </div>
                              ))}
                            </div>
                            <div className="text-faint text-[10px] pt-3">
                              [END TELEMETRY STREAM // VERIFICATION CONFIRMED]
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Scrub Progress Rail (Option B Navigation) */}
            <div className="relative z-10 w-full max-w-[94vw] 2xl:max-w-[1720px] mx-auto pt-3 border-t border-hairline/60 flex items-center gap-2 sm:gap-4">
              {projects.map((p, i) => {
                const isActive = activeIndex === i;
                return (
                  <button
                    key={p.slug}
                    onClick={() => scrollToProject(i)}
                    className="flex-1 flex flex-col gap-1.5 cursor-pointer text-left group select-none"
                    aria-label={`Jump to project ${p.name}`}
                  >
                    <div className="relative h-1 w-full rounded-full bg-white/10 overflow-hidden">
                      <div
                        className={`absolute inset-0 rounded-full transition-opacity duration-300 ${
                          isActive ? "bg-accent opacity-100" : "bg-transparent opacity-0"
                        }`}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[10px] font-mono h-3.5">
                      <span className={`truncate transition-colors duration-200 ${isActive ? "text-foreground font-bold" : "text-faint group-hover:text-muted"}`}>
                        0{i + 1} {p.name}
                      </span>
                      <span
                        className={`text-accent text-[0.72rem] hidden sm:inline transition-opacity duration-200 shrink-0 ml-1 ${
                          isActive ? "opacity-100 font-semibold" : "opacity-0 pointer-events-none select-none"
                        }`}
                      >
                        ACTIVE
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
