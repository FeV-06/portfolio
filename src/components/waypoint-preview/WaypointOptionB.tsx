"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Waypoint } from "@/components/CobeGlobe";
import { projects } from "@/lib/data";

interface WaypointOptionBProps {
  waypoint: Waypoint;
  onClose: () => void;
}

/**
 * Option B: Spatial Reticle Capsule
 * Tactical HUD design with corner bracket reticles, orbital azimuth & elevation,
 * signal carrier frequency telemetry, and high-density technical briefing.
 */
export function WaypointOptionB({ waypoint, onClose }: WaypointOptionBProps) {
  const project = projects.find(
    (p) => p.slug === waypoint.slug || (waypoint.slug && p.slug.includes(waypoint.slug))
  );

  const accentRgb = project
    ? `${project.accent.r}, ${project.accent.g}, ${project.accent.b}`
    : "202, 138, 4";

  // Compute mock orbital azimuth and carrier telemetry
  const az = ((waypoint.lng + 180) % 360).toFixed(1);
  const el = (90 - Math.abs(waypoint.lat)).toFixed(1);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, y: 12 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="fixed md:absolute z-30 bottom-24 md:bottom-auto md:top-36 md:right-12 w-[92vw] max-w-[370px] rounded-xl border border-accent/40 bg-black/95 backdrop-blur-2xl shadow-[0_0_35px_rgba(202,138,4,0.18)] p-4 sm:p-5 pointer-events-auto"
    >
      {/* Tactical HUD Corner Reticle Accents */}
      <span className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t-2 border-l-2 border-accent pointer-events-none" />
      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 border-t-2 border-r-2 border-accent pointer-events-none" />
      <span className="absolute -bottom-1 -left-1 w-2.5 h-2.5 border-b-2 border-l-2 border-accent pointer-events-none" />
      <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b-2 border-r-2 border-accent pointer-events-none" />

      {/* Reticle Status Bar */}
      <div className="flex items-center justify-between pb-2 border-b border-white/10 text-[10px] font-mono text-faint">
        <span className="flex items-center gap-1.5 text-accent font-semibold tracking-normal">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
          TARGET ACQUIRED // 0x{waypoint.id.toUpperCase().slice(0, 4)}
        </span>
        <button
          onClick={onClose}
          className="hover:text-foreground text-xs px-1 text-faint transition-colors cursor-pointer select-none"
          aria-label="Dismiss reticle"
        >
          ✕
        </button>
      </div>

      {/* Node Spatial Telemetry Grid */}
      <div className="grid grid-cols-2 gap-2 py-2.5 my-1 text-[10px] font-mono border-b border-white/5 bg-white/[0.02] -mx-1 px-2 rounded">
        <div>
          <span className="text-faint block">AZ / EL SPHERE</span>
          <span className="text-foreground/90 font-medium">
            {az}° / {el}°
          </span>
        </div>
        <div>
          <span className="text-faint block">CARRIER</span>
          <span className="text-accent font-medium">
            2.4GHz · BLE / TCP
          </span>
        </div>
      </div>

      {/* Main Project Dossier */}
      <div className="space-y-2 pt-1">
        <div className="flex items-center gap-2">
          <span
            className="text-[9px] font-mono uppercase tracking-widest px-1.5 py-0.5 rounded font-bold"
            style={{
              background: `rgba(${accentRgb}, 0.15)`,
              color: `rgb(${accentRgb})`,
            }}
          >
            {waypoint.badge}
          </span>
          <span className="text-[10px] font-mono text-faint truncate">
            {waypoint.region}
          </span>
        </div>

        <h3 className="text-base font-black text-foreground tracking-tight">
          {waypoint.name}
        </h3>

        <p className="text-xs text-muted leading-relaxed font-normal">
          {waypoint.desc}
        </p>

        {project?.outcome?.[0] && (
          <div className="p-2 rounded bg-[#09090d] border border-white/5 font-mono text-[10px] text-emerald-400/90 leading-tight">
            &gt; VERIFIED: {project.outcome[0]}
          </div>
        )}
      </div>

      {/* Tactical Action Buttons */}
      <div className="flex items-center gap-2 pt-3 border-t border-white/10 mt-3">
        {waypoint.slug ? (
          <Link
            href={`/work/${waypoint.slug}`}
            className="flex-1 text-center py-1.5 px-3 rounded text-[11px] font-mono font-bold uppercase tracking-normal bg-accent text-black hover:bg-accent/90 transition-colors shadow"
          >
            Engage Case Study →
          </Link>
        ) : waypoint.link ? (
          <a
            href={waypoint.link}
            target={waypoint.link.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="flex-1 text-center py-1.5 px-3 rounded text-[11px] font-mono font-bold uppercase tracking-normal bg-accent text-black hover:bg-accent/90 transition-colors shadow"
          >
            Open Node Link ↗
          </a>
        ) : null}
      </div>
    </motion.div>
  );
}
