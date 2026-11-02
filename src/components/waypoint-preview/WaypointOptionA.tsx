"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Waypoint } from "@/components/CobeGlobe";
import { projects } from "@/lib/data";
import { ProjectDiagram } from "@/components/ProjectDiagram";

interface WaypointOptionAProps {
  waypoint: Waypoint;
  onClose: () => void;
}

/**
 * Option A: Cockpit Telemetry HUD Terminal
 * Docked top-right with live astrometry coordinates, regional node tag,
 * embedded miniature vector architecture blueprint, and tech stack pills.
 */
export function WaypointOptionA({ waypoint, onClose }: WaypointOptionAProps) {
  const project = projects.find(
    (p) => p.slug === waypoint.slug || (waypoint.slug && p.slug.includes(waypoint.slug))
  );

  const accentRgb = project
    ? `${project.accent.r}, ${project.accent.g}, ${project.accent.b}`
    : "202, 138, 4";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: -8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -8 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="fixed md:absolute z-30 bottom-24 md:bottom-auto md:top-36 right-4 sm:right-6 md:right-8 w-[92vw] max-w-[420px] rounded-2xl border border-white/10 bg-[#07070b]/92 backdrop-blur-2xl shadow-2xl overflow-hidden pointer-events-auto"
      style={{
        boxShadow: `0 24px 60px rgba(0,0,0,0.85), 0 0 40px rgba(${accentRgb}, 0.08)`,
      }}
    >
      {/* Top Telemetry Header Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-hairline bg-black/60 font-mono text-[11px]">
        <div className="flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full animate-ping"
            style={{ background: `rgb(${accentRgb})` }}
          />
          <span className="text-foreground/90 font-semibold tracking-wide">
            NODE // {waypoint.id.toUpperCase()}
          </span>
          <span className="text-faint text-[10px]">
            [{waypoint.lat > 0 ? `${waypoint.lat.toFixed(1)}°N` : `${Math.abs(waypoint.lat).toFixed(1)}°S`},{" "}
            {waypoint.lng > 0 ? `${waypoint.lng.toFixed(1)}°E` : `${Math.abs(waypoint.lng).toFixed(1)}°W`}]
          </span>
        </div>
        <button
          onClick={onClose}
          className="text-faint hover:text-foreground text-xs px-1.5 py-0.5 rounded transition-colors cursor-pointer select-none"
          aria-label="Dismiss waypoint preview"
          title="Close [Esc]"
        >
          ✕
        </button>
      </div>

      <div className="p-4 sm:p-5 space-y-3.5">
        {/* Title, Badge & Region */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span
              className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded font-semibold border"
              style={{
                borderColor: `rgba(${accentRgb}, 0.45)`,
                background: `rgba(${accentRgb}, 0.12)`,
                color: `rgb(${accentRgb})`,
              }}
            >
              {waypoint.badge}
            </span>
            <span className="text-[10px] font-mono text-faint">
              {waypoint.region || "CONTINENTAL SECTOR"}
            </span>
          </div>

          <h3 className="text-lg font-black text-foreground tracking-tight leading-snug">
            {waypoint.name}
          </h3>
          <p className="text-xs font-mono text-faint mt-0.5">
            {waypoint.tagline}
          </p>
        </div>

        {/* Embedded Miniature SVG Architecture Blueprint Canvas */}
        {project ? (
          <div className="rounded-xl border border-white/10 bg-[#040407] p-2 overflow-hidden relative group/blueprint">
            <div className="flex items-center justify-between pb-1.5 mb-1 border-b border-white/5 text-[9px] font-mono text-faint">
              <span className="flex items-center gap-1.5 text-accent">
                <span className="w-1.5 h-1.5 rounded-sm bg-accent inline-block" />
                SYSTEM BLUEPRINT // FLOW ACTIVE
              </span>
              <span>SCALE: 0.72x</span>
            </div>
            <div className="w-full max-w-[360px] mx-auto py-1">
              <ProjectDiagram project={project} />
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-white/10 bg-[#040407] p-3 text-xs font-mono text-muted leading-relaxed">
            {waypoint.desc}
          </div>
        )}

        {/* Tech Stack Chips & Verified Metric */}
        {project && (
          <div className="space-y-2 pt-0.5">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((item) => (
                <span
                  key={item}
                  className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/[0.04] border border-white/10 text-foreground/80"
                >
                  {item}
                </span>
              ))}
            </div>

            {project.outcome?.[0] && (
              <div className="text-[11px] font-mono text-emerald-400 flex items-start gap-1.5 pt-1">
                <span className="text-accent font-bold shrink-0">✓</span>
                <span className="text-foreground/75 truncate">{project.outcome[0]}</span>
              </div>
            )}
          </div>
        )}

        {/* Action Bay */}
        <div className="flex items-center justify-between pt-3 border-t border-hairline mt-2">
          {waypoint.slug ? (
            <Link
              href={`/work/${waypoint.slug}`}
              className="pill !py-1.5 !px-4 !text-xs font-semibold"
            >
              Case study →
            </Link>
          ) : waypoint.link ? (
            <a
              href={waypoint.link}
              target={waypoint.link.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="pill !py-1.5 !px-4 !text-xs font-semibold"
            >
              Inspect node ↗
            </a>
          ) : null}

          {project?.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-muted hover:text-foreground sweep transition-colors"
            >
              View source ↗
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
