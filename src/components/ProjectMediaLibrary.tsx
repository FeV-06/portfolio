"use client";

import { useState } from "react";
import type { Project } from "@/lib/data";
import { ProjectDiagram } from "@/components/ProjectDiagram";

type MediaTab = "visual" | "blueprint" | "telemetry";

export function ProjectMediaLibrary({ project }: { project: Project }) {
  const [activeTab, setActiveTab] = useState<MediaTab>("visual");
  const [isFullscreen, setIsFullscreen] = useState(false);

  const { r, g, b } = project.accent;
  const rgb = `${r}, ${g}, ${b}`;

  return (
    <div className="media-deck w-full rounded-2xl border border-white/10 bg-[#07080c] shadow-2xl overflow-hidden flex flex-col">
      {/* ── Header Control Bar ── */}
      <div className="min-w-0 px-3 py-3 sm:px-4 bg-[#0d0f16] border-b border-white/10 flex flex-wrap items-center justify-between gap-2 select-none">
        {/* Media Tabs */}
        <div className="flex min-w-0 flex-wrap items-center gap-1 sm:gap-2">
          <button
            onClick={() => setActiveTab("visual")}
            aria-pressed={activeTab === "visual"}
            className={`min-h-11 px-2 sm:px-3 rounded-lg text-xs font-mono transition-colors cursor-pointer flex items-center gap-2 ${
              activeTab === "visual"
                ? "bg-white/12 text-foreground font-semibold shadow-inner border border-white/15"
                : "text-foreground-38 hover:text-foreground/80 hover:bg-white/[0.04]"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                activeTab === "visual" ? "bg-accent" : "bg-white/20"
              }`}
            />
            <span className="sm:hidden">Visual</span><span className="hidden sm:inline">01 · Visual HUD</span>
          </button>

          <button
            onClick={() => setActiveTab("blueprint")}
            aria-pressed={activeTab === "blueprint"}
            className={`min-h-11 px-2 sm:px-3 rounded-lg text-xs font-mono transition-colors cursor-pointer flex items-center gap-2 ${
              activeTab === "blueprint"
                ? "bg-white/12 text-foreground font-semibold shadow-inner border border-white/15"
                : "text-foreground-38 hover:text-foreground/80 hover:bg-white/[0.04]"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                activeTab === "blueprint" ? "bg-accent" : "bg-white/20"
              }`}
            />
            <span className="sm:hidden">Blueprint</span><span className="hidden sm:inline">02 · System Schematic</span>
          </button>

          <button
            onClick={() => setActiveTab("telemetry")}
            aria-pressed={activeTab === "telemetry"}
            className={`min-h-11 px-2 sm:px-3 rounded-lg text-xs font-mono transition-colors cursor-pointer flex items-center gap-2 ${
              activeTab === "telemetry"
                ? "bg-white/12 text-foreground font-semibold shadow-inner border border-white/15"
                : "text-foreground-38 hover:text-foreground/80 hover:bg-white/[0.04]"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                activeTab === "telemetry" ? "bg-accent" : "bg-white/20"
              }`}
            />
            <span className="sm:hidden">Telemetry</span><span className="hidden sm:inline">03 · Live Telemetry</span>
          </button>
        </div>

        {/* Status indicator & fullscreen trigger */}
        <div className="flex items-center gap-3 font-mono text-[11px]">
          <span className="hidden sm:inline-flex items-center gap-1.5 text-accent bg-accent/10 px-2.5 py-0.5 rounded-full border border-accent/20">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span>2K FLUID THEATER</span>
          </span>
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            aria-pressed={isFullscreen}
            className="min-h-11 text-muted hover:text-foreground transition-colors cursor-pointer px-3 rounded border border-white/10 hover:border-white/25 bg-white/[0.02]"
            title={isFullscreen ? "Exit Expanded View" : "Expand Stage"}
          >
            {isFullscreen ? "Standard View ⤢" : "Expand ⤡"}
          </button>
        </div>
      </div>

      {/* ── Primary Viewport Canvas ── */}
      <div
        className={`relative w-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] bg-black/80 flex items-center justify-center overflow-hidden ${
          isFullscreen
            ? "min-h-[min(70vh,580px)] lg:min-h-[720px] aspect-auto"
            : "aspect-[16/9] min-h-[220px] sm:min-h-[420px] lg:min-h-[480px] xl:min-h-[540px]"
        }`}
      >
        {/* TAB 1: VISUAL HUD ARTIFACT */}
        {activeTab === "visual" && (
          <div className="w-full h-full relative flex items-center justify-center p-3 sm:p-5 group/hud bg-[#050608]">
            <img
              src={project.image}
              alt={project.name}
              decoding="async"
              className="w-full h-full object-contain transition-transform duration-500 group-hover/hud:scale-[1.01]"
            />
            {/* Subtle Ambient Radial Glow */}
            <div
              className="absolute pointer-events-none z-[1] transition-opacity duration-500 opacity-60"
              style={{
                width: "420px",
                height: "420px",
                right: "-40px",
                bottom: "-40px",
                background: `radial-gradient(circle, rgba(${rgb}, 0.18) 0%, rgba(${rgb}, 0.04) 50%, transparent 70%)`,
              }}
            />
          </div>
        )}

        {/* TAB 2: SYSTEM SCHEMATIC BLUEPRINT */}
        {activeTab === "blueprint" && (
          <div className="w-full h-full flex items-center justify-center p-6 sm:p-10 bg-radial from-[#0e101a] to-[#040407] overflow-y-auto [contain:paint] transform-gpu">
            <div className="w-full max-w-4xl">
              <ProjectDiagram project={project} />
            </div>
          </div>
        )}

        {/* TAB 3: LIVE TELEMETRY LOG STREAM */}
        {activeTab === "telemetry" && (
          <div className="w-full h-full p-6 sm:p-8 font-mono text-xs text-foreground/90 bg-[#07080d] overflow-y-auto space-y-3">
            <div className="text-foreground-38 flex items-center justify-between pb-2 border-b border-white/10">
              <span>{`> [SYSTEM_MONITOR] ${project.slug.toUpperCase()} // ACTIVE CORE`}</span>
              <span className="text-emerald-400">STATUS: VERIFIED</span>
            </div>
            <div className="text-accent">{`> ARCHITECTURE: ${project.category}`}</div>
            <div className="text-foreground/80">{`> STACK: ${project.stack.join(" · ")}`}</div>
            <div className="pt-2 text-foreground/60 leading-relaxed">
              {`> CHALLENGE SPECIFICATION:`}
              <p className="text-foreground/90 mt-1 pl-4 border-l border-white/15">
                &quot;{project.challenge}&quot;
              </p>
            </div>
            <div className="pt-2 space-y-1.5">
              <div className="text-accent">{`> 4-STEP SYSTEM ENGINEERING PIPELINE:`}</div>
              {project.approach.map((step, idx) => (
                <div key={idx} className="pl-4 flex items-start gap-2 text-foreground/80">
                  <span className="text-foreground-38 shrink-0">[{String(idx + 1).padStart(2, "0")}]</span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
            <div className="pt-2 space-y-1">
              <div className="text-emerald-400">{`> VERIFIED OUTCOME RECEIPTS:`}</div>
              {project.outcome.map((receipt, idx) => (
                <div key={idx} className="pl-4 flex items-start gap-2 text-foreground/85">
                  <span className="text-emerald-400 shrink-0">✓</span>
                  <span>{receipt}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Footer Telemetry Bar ── */}
      <div className="px-4 sm:px-5 py-2.5 bg-[#090b10] border-t border-white/10 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-xs text-foreground-38 select-none">
        <span className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span>OFFLINE-FIRST ARCHITECTURE // {project.slug.toUpperCase()}</span>
        </span>
        <span className="text-foreground/70">{project.year} ARTIFACT SPECIFICATION</span>
      </div>
    </div>
  );
}
