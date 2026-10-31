"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { projects, type Project } from "@/lib/data";
import { ProjectDiagram } from "@/components/ProjectDiagram";
import { BorderBeam } from "@/components/BorderBeam";

export default function OptionAPage() {
  return (
    <div className="w-full bg-[#050505] text-foreground">
      {/* Floating Preview Switcher Toolbar */}
      <header className="fixed top-20 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 p-1.5 rounded-full border border-white/15 bg-black/80 backdrop-blur-2xl shadow-2xl">
        <span className="text-[10px] font-mono text-faint uppercase px-3">PREVIEW:</span>
        <Link
          href="/preview/option-a"
          className="px-3 py-1 rounded-full text-xs font-mono bg-accent/20 border border-accent/60 text-accent font-semibold"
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
          className="px-3 py-1 rounded-full text-xs font-mono text-faint hover:text-foreground hover:bg-white/5 transition-colors"
        >
          Option C (Expandable Bay)
        </Link>
      </header>

      {/* Intro Indicator */}
      <div className="pt-32 pb-8 px-6 md:px-12 max-w-7xl mx-auto border-b border-hairline flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="label-caps font-mono text-accent">OPTION A // PROTOTYPE</span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight mt-2">
            100vh Full-Bleed Cinematic Stages
          </h1>
          <p className="text-muted text-sm md:text-base mt-2 max-w-2xl">
            Each project commands 100% of the viewport. Smooth scroll glides naturally between full-screen chapters with high-res media bays and interactive architecture tabs.
          </p>
        </div>
        <div className="text-xs font-mono text-faint">
          ↓ SCROLL TO EXPLORE CHAPTERS (4 VIEWPORTS)
        </div>
      </div>

      {/* Sequential 100vh Full-Bleed Sections */}
      <main className="divide-y divide-hairline">
        {projects.map((project, idx) => (
          <ProjectStageSection key={project.slug} project={project} index={idx} total={projects.length} />
        ))}
      </main>
    </div>
  );
}

function ProjectStageSection({
  project,
  index,
  total,
}: {
  project: Project;
  index: number;
  total: number;
}) {
  const [activeTab, setActiveTab] = useState<"visual" | "blueprint" | "telemetry">("visual");
  const accentHex = `rgb(${project.accent.r}, ${project.accent.g}, ${project.accent.b})`;

  return (
    <section className="relative min-h-[100dvh] w-full flex items-center justify-center px-6 md:px-12 py-16 overflow-hidden">
      {/* Background Accent Atmospheric Glow */}
      <div
        className="absolute pointer-events-none rounded-full blur-[140px] opacity-15 z-0"
        style={{
          width: "55vw",
          height: "55vw",
          right: index % 2 === 0 ? "5%" : "auto",
          left: index % 2 === 0 ? "auto" : "5%",
          top: "20%",
          background: accentHex,
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Technical Narrative & Spec Sheet (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-mono px-2 py-0.5 rounded border border-white/10 bg-white/[0.03] text-accent font-semibold">
                CHAPTER 0{index + 1} / 0{total}
              </span>
              <span className="text-faint text-xs font-mono">{project.year}</span>
              <span className="text-faint text-xs">•</span>
              <span className="text-faint text-xs font-mono">{project.category}</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-foreground mb-4">
              {project.name}
            </h2>

            <p className="text-muted text-sm md:text-base leading-relaxed mb-6 font-normal">
              {project.short}
            </p>

            {/* Tags / Honors */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="tag font-mono text-xs"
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

            {/* Key Takeaways */}
            <div className="space-y-3 p-4 rounded-xl border border-hairline bg-white/[0.015] mb-6">
              <span className="text-[11px] font-mono text-faint uppercase tracking-wider block">
                CORE SYSTEM VERIFICATION
              </span>
              {project.outcome.slice(0, 2).map((item, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-foreground/80 leading-relaxed font-mono">
                  <span className="text-accent shrink-0">✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex items-center gap-4 pt-2">
              <Link href={`/work/${project.slug}`} className="pill !text-sm">
                Full Case Study →
              </Link>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-muted hover:text-foreground sweep"
                >
                  GitHub Repository ↗
                </a>
              )}
            </div>
          </div>

          {/* Bottom Spec Strip */}
          <div className="pt-4 border-t border-hairline flex items-center justify-between text-xs font-mono text-faint">
            <span>ROLE: {project.role}</span>
            <span className="truncate max-w-[200px]">STACK: {project.stack[0]}</span>
          </div>
        </div>

        {/* Right Column: 100% Responsive Media Bay (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col w-full h-[450px] md:h-[580px] rounded-2xl border border-white/10 bg-[#08080c] relative overflow-hidden shadow-2xl group">
          {/* Border Glow Beam */}
          <BorderBeam size={400} duration={12} borderWidth={1.5} colorFrom={accentHex} colorTo="#ffffff" />

          {/* Media Switcher Tab Header */}
          <div className="relative z-20 flex items-center justify-between px-4 py-3 border-b border-hairline bg-black/60 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab("visual")}
                className={`px-3 py-1 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                  activeTab === "visual"
                    ? "bg-white/10 text-foreground font-semibold"
                    : "text-faint hover:text-muted"
                }`}
              >
                HUD Visual Artifact
              </button>
              <button
                onClick={() => setActiveTab("blueprint")}
                className={`px-3 py-1 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                  activeTab === "blueprint"
                    ? "bg-white/10 text-foreground font-semibold"
                    : "text-faint hover:text-muted"
                }`}
              >
                SVG Architecture Blueprint
              </button>
              <button
                onClick={() => setActiveTab("telemetry")}
                className={`px-3 py-1 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                  activeTab === "telemetry"
                    ? "bg-white/10 text-foreground font-semibold"
                    : "text-faint hover:text-muted"
                }`}
              >
                Live Log Stream
              </button>
            </div>

            <span className="text-[11px] font-mono text-faint hidden sm:inline">
              RESOLUTION: 100% FLUID
            </span>
          </div>

          {/* Media Stage Canvas */}
          <div className="relative flex-1 w-full h-full overflow-hidden flex items-center justify-center p-4">
            {activeTab === "visual" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="w-full h-full relative rounded-lg overflow-hidden"
              >
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08080c] via-transparent to-transparent opacity-60 pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-faint bg-black/60 backdrop-blur-md px-3 py-1.5 rounded border border-white/5">
                  <span>HIGH-DPI COMPRESSED ARTIFACT</span>
                  <span className="text-accent">1200 × 750 NATIVE</span>
                </div>
              </motion.div>
            )}

            {activeTab === "blueprint" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="w-full h-full flex items-center justify-center p-6 bg-black/40 rounded-lg overflow-hidden"
              >
                <div className="w-full max-w-xl">
                  <ProjectDiagram project={project} />
                </div>
              </motion.div>
            )}

            {activeTab === "telemetry" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="w-full h-full font-mono text-xs p-6 bg-[#040406] rounded-lg overflow-y-auto space-y-3 border border-hairline/60"
              >
                <div className="text-faint">&gt; [KERNEL_BOOT] Target: {project.slug.toUpperCase()}</div>
                <div className="text-foreground/80">&gt; Runtime status: 100% offline-first · zero cloud dependency</div>
                <div className="text-accent">&gt; Model: {project.stack.join(" • ")}</div>
                <div className="text-muted leading-relaxed">
                  &gt; Challenge statement: "{project.challenge}"
                </div>
                <div className="text-emerald-400">
                  &gt; Verified outcomes:
                  {project.outcome.map((o, idx) => (
                    <div key={idx} className="ml-4 text-foreground/70">
                      ↳ {o}
                    </div>
                  ))}
                </div>
                <div className="text-faint text-[10px] pt-4">
                  [END TELEMETRY STREAM — PRESS ESC OR SWITCH TAB]
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
