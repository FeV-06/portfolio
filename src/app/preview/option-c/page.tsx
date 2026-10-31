"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/lib/data";
import { ProjectDiagram } from "@/components/ProjectDiagram";
import { BorderBeam } from "@/components/BorderBeam";

export default function OptionCPage() {
  const [activeSlug, setActiveSlug] = useState(projects[0].slug);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    approach: true,
  });
  const [viewMode, setViewMode] = useState<"hud" | "diagram">("hud");

  const toggleSection = (section: "challenge" | "approach" | "outcome") => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const current = projects.find((p) => p.slug === activeSlug) || projects[0];
  const accentHex = `rgb(${current.accent.r}, ${current.accent.g}, ${current.accent.b})`;

  return (
    <div className="w-full bg-[#050505] text-foreground pb-24">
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
          className="px-3 py-1 rounded-full text-xs font-mono text-faint hover:text-foreground hover:bg-white/5 transition-colors"
        >
          Option B (Sticky Scrub)
        </Link>
        <Link
          href="/preview/option-c"
          className="px-3 py-1 rounded-full text-xs font-mono bg-accent/20 border border-accent/60 text-accent font-semibold"
        >
          Option C (Expandable Bay)
        </Link>
      </header>

      {/* Intro Header */}
      <div className="pt-32 pb-8 px-6 md:px-12 max-w-7xl mx-auto border-b border-hairline flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="label-caps font-mono text-accent">OPTION C // PROTOTYPE</span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight mt-2">
            Edge-to-Edge Expandable Dossier
          </h1>
          <p className="text-muted text-sm md:text-base mt-2 max-w-2xl">
            Retains standard scroll without scroll-hijacking, but expands into a fluid 90vh technical dossier with interactive accordions and dual media views.
          </p>
        </div>
        <div className="text-xs font-mono text-faint">
          SELECT SYSTEM TABS BELOW
        </div>
      </div>

      <div className="px-6 md:px-12 max-w-7xl mx-auto mt-8">
        {/* Project Selector Rail */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl border border-hairline bg-[#08080c] mb-8">
          {projects.map((p, idx) => {
            const isSelected = p.slug === activeSlug;
            return (
              <button
                key={p.slug}
                onClick={() => setActiveSlug(p.slug)}
                className={`relative px-4 py-2 rounded-lg text-xs md:text-sm font-mono transition-all cursor-pointer flex items-center gap-2 select-none ${
                  isSelected ? "text-foreground font-bold" : "text-faint hover:text-muted"
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="active-option-c-pill"
                    className="absolute inset-0 rounded-lg border border-accent/60 bg-accent/15"
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                  />
                )}
                <span className={isSelected ? "text-accent font-bold" : "opacity-40"}>0{idx + 1}</span>
                <span className="relative z-10">{p.name}</span>
              </button>
            );
          })}
        </div>

        {/* Fluid 90vh Workstation Card */}
        <div className="relative w-full rounded-2xl border border-white/10 bg-[#08080c] p-6 md:p-10 shadow-2xl overflow-hidden">
          <BorderBeam size={450} duration={12} borderWidth={1.5} colorFrom={accentHex} colorTo="#ffffff" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Expandable Dossier (5 Cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="label-caps">{current.year}</span>
                  <span className="text-faint text-xs">•</span>
                  <span className="text-faint text-xs font-mono">{current.category}</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-black tracking-tight text-foreground">
                  {current.name}
                </h2>
                <p className="text-muted text-sm leading-relaxed mt-3">
                  {current.short}
                </p>
              </div>

              {/* Accordion Dossier with Multi-Open & Smooth Collapse */}
              <div className="space-y-2 border-t border-hairline pt-4">
                {/* 1. Challenge */}
                <div className="rounded-lg border border-hairline bg-white/[0.015] overflow-hidden">
                  <button
                    onClick={() => toggleSection("challenge")}
                    className="w-full px-4 py-3 text-left font-mono text-xs flex justify-between items-center text-foreground hover:bg-white/[0.03] transition-colors cursor-pointer select-none"
                  >
                    <span>01 // THE CHALLENGE</span>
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
                        key="option-c-challenge"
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
                        <div className="px-4 pb-4 pt-0.5 text-xs text-muted leading-relaxed font-normal">
                          {current.challenge}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* 2. Approach */}
                <div className="rounded-lg border border-hairline bg-white/[0.015] overflow-hidden">
                  <button
                    onClick={() => toggleSection("approach")}
                    className="w-full px-4 py-3 text-left font-mono text-xs flex justify-between items-center text-foreground hover:bg-white/[0.03] transition-colors cursor-pointer select-none"
                  >
                    <span>02 // ARCHITECTURAL APPROACH</span>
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
                        key="option-c-approach"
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
                        <div className="px-4 pb-4 pt-0.5 space-y-2 text-xs text-foreground/80 leading-relaxed font-mono">
                          {current.approach.map((step, idx) => (
                            <div key={idx} className="flex gap-2">
                              <span className="text-accent">↳</span>
                              <span>{step}</span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* 3. Outcome */}
                <div className="rounded-lg border border-hairline bg-white/[0.015] overflow-hidden">
                  <button
                    onClick={() => toggleSection("outcome")}
                    className="w-full px-4 py-3 text-left font-mono text-xs flex justify-between items-center text-foreground hover:bg-white/[0.03] transition-colors cursor-pointer select-none"
                  >
                    <span>03 // CONCRETE OUTCOMES &amp; TESTS</span>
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
                        key="option-c-outcome"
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
                        <div className="px-4 pb-4 pt-0.5 space-y-2 text-xs text-emerald-400/90 leading-relaxed font-mono">
                          {current.outcome.map((res, idx) => (
                            <div key={idx} className="flex gap-2">
                              <span>✓</span>
                              <span className="text-foreground/80">{res}</span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-4 pt-2">
                <Link href={`/work/${current.slug}`} className="pill !text-sm">
                  Full Case study →
                </Link>
                {current.link && (
                  <a
                    href={current.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-muted hover:text-foreground sweep"
                  >
                    Repository ↗
                  </a>
                )}
              </div>
            </div>

            {/* Right Column: Fluid Media Bay (7 Cols) */}
            <div className="lg:col-span-7 flex flex-col h-[460px] md:h-[540px] rounded-xl border border-hairline bg-[#050508] relative overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-hairline bg-black/60">
                <div className="flex gap-2">
                  <button
                    onClick={() => setViewMode("hud")}
                    className={`px-3 py-1 rounded text-xs font-mono transition-colors ${
                      viewMode === "hud" ? "bg-white/10 text-foreground font-semibold" : "text-faint hover:text-muted"
                    }`}
                  >
                    HUD Visual Screen
                  </button>
                  <button
                    onClick={() => setViewMode("diagram")}
                    className={`px-3 py-1 rounded text-xs font-mono transition-colors ${
                      viewMode === "diagram" ? "bg-white/10 text-foreground font-semibold" : "text-faint hover:text-muted"
                    }`}
                  >
                    Interactive SVG Flow
                  </button>
                </div>
                <span className="text-[10px] font-mono text-faint">
                  ROLE: {current.role}
                </span>
              </div>

              <div className="flex-1 w-full h-full relative overflow-hidden p-4 flex items-center justify-center">
                {viewMode === "hud" ? (
                  <div className="w-full h-full relative rounded-lg overflow-hidden">
                    <img
                      src={current.image}
                      alt={current.name}
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-transparent opacity-60 pointer-events-none" />
                  </div>
                ) : (
                  <div className="w-full max-w-xl">
                    <ProjectDiagram project={current} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
