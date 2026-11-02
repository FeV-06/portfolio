"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Waypoint } from "@/components/CobeGlobe";
import { projects } from "@/lib/data";
import { ProjectDiagram } from "@/components/ProjectDiagram";

interface WaypointOptionCProps {
  waypoint: Waypoint;
  onClose: () => void;
}

/**
 * Option C: Bottom Station Command Console
 * Elevated multi-tab inspection drawer positioned above the bottom rail,
 * leaving the entire upper 3D globe and hero centerpiece unobstructed.
 */
export function WaypointOptionC({ waypoint, onClose }: WaypointOptionCProps) {
  const [tab, setTab] = useState<"overview" | "architecture" | "telemetry">("overview");

  const project = projects.find(
    (p) => p.slug === waypoint.slug || (waypoint.slug && p.slug.includes(waypoint.slug))
  );

  const accentRgb = project
    ? `${project.accent.r}, ${project.accent.g}, ${project.accent.b}`
    : "202, 138, 4";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 24, scale: 0.98 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="fixed z-30 bottom-20 md:bottom-22 left-1/2 -translate-x-1/2 w-[95vw] max-w-2xl rounded-2xl border border-white/10 bg-[#08080c]/95 backdrop-blur-2xl shadow-2xl overflow-hidden pointer-events-auto"
      style={{
        boxShadow: `0 -10px 40px rgba(0,0,0,0.85), 0 0 35px rgba(${accentRgb}, 0.1)`,
      }}
    >
      {/* Console Top Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-hairline bg-black/60">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="text-[10px] font-mono text-accent font-bold px-2 py-0.5 rounded bg-accent/10 border border-accent/30">
            STATION DOCK
          </span>
          <button
            onClick={() => setTab("overview")}
            className={`px-2.5 py-1 rounded text-xs font-mono transition-colors cursor-pointer select-none ${
              tab === "overview"
                ? "bg-white/10 text-foreground font-semibold"
                : "text-faint hover:text-muted"
            }`}
          >
            01 // Overview
          </button>
          <button
            onClick={() => setTab("architecture")}
            className={`px-2.5 py-1 rounded text-xs font-mono transition-colors cursor-pointer select-none ${
              tab === "architecture"
                ? "bg-white/10 text-foreground font-semibold"
                : "text-faint hover:text-muted"
            }`}
          >
            02 // Blueprint
          </button>
          <button
            onClick={() => setTab("telemetry")}
            className={`px-2.5 py-1 rounded text-xs font-mono transition-colors cursor-pointer select-none ${
              tab === "telemetry"
                ? "bg-white/10 text-foreground font-semibold"
                : "text-faint hover:text-muted"
            }`}
          >
            03 // Telemetry
          </button>
        </div>

        <button
          onClick={onClose}
          className="text-faint hover:text-foreground text-xs px-2 py-0.5 rounded transition-colors cursor-pointer select-none"
          aria-label="Close command console"
        >
          ✕ Close
        </button>
      </div>

      {/* Tab Viewports */}
      <div className="p-4 sm:p-5 max-h-[40vh] overflow-y-auto">
        {tab === "overview" && (
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <div>
                <span className="text-[10px] font-mono text-accent uppercase tracking-wider">
                  {waypoint.badge} • {waypoint.region || "BASE STATION"}
                </span>
                <h3 className="text-lg font-black text-foreground tracking-tight">
                  {waypoint.name}
                </h3>
              </div>
              {waypoint.slug && (
                <Link
                  href={`/work/${waypoint.slug}`}
                  className="pill !py-1 !px-3.5 !text-xs font-semibold self-start sm:self-auto shrink-0"
                >
                  Case study →
                </Link>
              )}
            </div>

            <p className="text-xs text-muted leading-relaxed font-normal">
              {project?.challenge || waypoint.desc}
            </p>

            {project && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.stack.map((s) => (
                  <span
                    key={s}
                    className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/[0.04] border border-white/10 text-foreground/80"
                  >
                    {s}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "architecture" && (
          <div className="space-y-2">
            <div className="text-[10px] font-mono text-faint flex justify-between">
              <span>SYSTEM SCHEMATIC BLUEPRINT</span>
              <span className="text-accent">{waypoint.name}</span>
            </div>
            {project ? (
              <div className="w-full max-w-lg mx-auto p-2 rounded-xl bg-black/50 border border-white/5">
                <ProjectDiagram project={project} />
              </div>
            ) : (
              <div className="p-4 text-center font-mono text-xs text-faint">
                Base node architecture resides directly on local Arch Linux host.
              </div>
            )}
          </div>
        )}

        {tab === "telemetry" && (
          <div className="font-mono text-xs space-y-1.5 p-3 rounded-xl bg-black/60 border border-white/5 text-foreground/80">
            <div className="text-faint">&gt; [BOOT] Connecting to node {waypoint.id.toUpperCase()}...</div>
            <div className="text-emerald-400">&gt; Status: 100% verified architecture · online</div>
            <div className="text-accent">&gt; Coordinates: {waypoint.lat}° N, {waypoint.lng}° E</div>
            {project && (
              <>
                <div className="text-muted leading-relaxed pt-1">&gt; Focus: {project.short}</div>
                {project.outcome.map((o, idx) => (
                  <div key={idx} className="text-foreground/70 text-[11px] ml-3">
                    ↳ {o}
                  </div>
                ))}
              </>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
