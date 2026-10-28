"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { GlobeScene3D, WAYPOINTS, type Waypoint } from "@/components/GlobeScene3D";

type HeroProps = {
  alias: string;
  bio: string;
  left: string;
  right: string;
};

export function Hero({ alias, bio, left, right }: HeroProps) {
  const [selectedWaypoint, setSelectedWaypoint] = useState<Waypoint | null>(null);

  // Keyboard shortcut listener: keys 1..5 cycle through waypoints
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement instanceof HTMLInputElement || document.activeElement instanceof HTMLTextAreaElement) {
        return;
      }
      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= WAYPOINTS.length) {
        setSelectedWaypoint(WAYPOINTS[num - 1]);
      } else if (e.key === "Escape") {
        setSelectedWaypoint(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const scrollToExplore = () => {
    window.scrollTo({
      top: window.innerHeight * 0.95,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative min-h-[calc(100vh-4.5rem)] w-full flex flex-col items-center justify-between overflow-hidden pt-4 pb-10">
      {/* 3D WebGL Interactive Globe Stage */}
      <div className="absolute inset-0 w-full h-full pointer-events-auto z-0">
        <GlobeScene3D
          className="w-full h-full"
          activeWaypointId={selectedWaypoint ? selectedWaypoint.id : null}
          onSelectWaypoint={(wp) => setSelectedWaypoint(wp)}
        />
      </div>

      {/* Atmospheric Background Glow */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-[1]">
        <div className="w-[85vw] h-[85vw] max-w-[1000px] max-h-[1000px] rounded-full bg-gradient-to-b from-sky-500/[0.04] via-blue-500/[0.015] to-transparent blur-3xl" />
      </div>

      {/* Mirrored Technical Micro-Telemetry at Midline */}
      <div className="hidden lg:flex flex-col gap-1 absolute left-8 top-1/2 -translate-y-1/2 select-none pointer-events-none z-10">
        <span className="label font-mono text-[0.8rem] text-foreground/80 tracking-wide">{left}</span>
        <span className="label-caps font-mono text-[0.68rem] text-faint">31.6340° N, 74.8723° E</span>
        <span className="label-caps font-mono text-[0.65rem] text-emerald-400/90 mt-1 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          SYSTEM ONLINE // HYPRLAND
        </span>
      </div>

      <div className="hidden lg:flex flex-col gap-1 items-end absolute right-8 top-1/2 -translate-y-1/2 select-none text-right pointer-events-none z-10">
        <span className="label font-mono text-[0.8rem] text-foreground/80 tracking-wide">{right}</span>
        <span className="label-caps font-mono text-[0.68rem] text-faint">DISTRIBUTED & LOCAL-FIRST</span>
        <span className="label-caps font-mono text-[0.65rem] text-faint mt-1">PRESS 1–5 FOR WAYPOINTS</span>
      </div>

      {/* Central Brand Headline / Wordmark Overlay */}
      <div className="relative my-auto pointer-events-none select-none text-center z-10 flex flex-col items-center justify-center pt-8">
        <h1 className="text-[9vw] md:text-[5.5vw] font-black uppercase tracking-tight text-white/95 drop-shadow-[0_20px_40px_rgba(0,0,0,0.95)]">
          {alias}
        </h1>
        <p className="text-[0.72rem] md:text-[0.8rem] font-mono tracking-[0.25em] text-zinc-300 uppercase -mt-2 bg-black/60 px-3 py-0.5 rounded-full border border-white/10 backdrop-blur-md shadow-lg">
          Systems // Distributed Architecture
        </p>
      </div>

      {/* ── Interactive HUD Floating Waypoint Card ── */}
      <AnimatePresence>
        {selectedWaypoint && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed md:absolute z-30 bottom-24 md:bottom-auto md:top-24 md:right-10 w-[90vw] max-w-sm p-5 rounded-2xl border border-white/15 bg-[#090b12]/90 backdrop-blur-2xl shadow-2xl pointer-events-auto"
          >
            {/* Header / Badge */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span
                className="text-[0.68rem] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                style={{
                  color: selectedWaypoint.color,
                  backgroundColor: `${selectedWaypoint.color}15`,
                  border: `1px solid ${selectedWaypoint.color}40`,
                }}
              >
                {selectedWaypoint.badge}
              </span>
              <button
                onClick={() => setSelectedWaypoint(null)}
                className="text-faint hover:text-white text-sm px-1.5 py-0.5 rounded transition-colors cursor-pointer"
                aria-label="Dismiss waypoint preview"
              >
                ✕
              </button>
            </div>

            {/* Waypoint Narrative */}
            <div className="pt-3 space-y-2">
              <h3 className="text-base font-bold text-white tracking-tight">
                {selectedWaypoint.name}
              </h3>
              <p className="text-[0.75rem] font-mono text-faint">
                {selectedWaypoint.tagline}
              </p>
              <p className="text-[0.84rem] text-muted leading-relaxed pt-1">
                {selectedWaypoint.desc}
              </p>
            </div>

            {/* Action Links */}
            <div className="flex items-center gap-3 pt-4">
              {selectedWaypoint.slug ? (
                <Link
                  href={`/work/${selectedWaypoint.slug}`}
                  className="pill !py-1.5 !px-3.5 !text-[0.78rem]"
                >
                  Explore case study →
                </Link>
              ) : selectedWaypoint.link ? (
                <a
                  href={selectedWaypoint.link}
                  target={selectedWaypoint.link.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="pill !py-1.5 !px-3.5 !text-[0.78rem]"
                >
                  Open link ↗
                </a>
              ) : null}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Segmented HUD Bookmark Navigation Rail ── */}
      <div className="relative z-20 flex flex-col items-center max-w-2xl px-6 py-5 text-center mt-auto pointer-events-auto w-full bg-[#06080e]/90 backdrop-blur-2xl rounded-3xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.9)]">
        {/* Navigation Tour Bar */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-full border border-white/15 bg-black/80 backdrop-blur-2xl mb-4 shadow-xl">
          {WAYPOINTS.map((wp, idx) => {
            const isSelected = selectedWaypoint?.id === wp.id;
            return (
              <button
                key={wp.id}
                onClick={() => setSelectedWaypoint(isSelected ? null : wp)}
                className={`relative px-3 py-1.5 rounded-full text-[0.72rem] md:text-[0.78rem] font-mono transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? "text-white font-bold"
                    : "text-zinc-400 hover:text-white hover:bg-white/[0.08]"
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="active-waypoint-pill"
                    className="absolute inset-0 rounded-full"
                    style={{
                      backgroundColor: `${wp.color}25`,
                      border: `1px solid ${wp.color}80`,
                    }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="opacity-60">0{idx + 1}</span>
                <span className="relative z-10">{wp.name.split(":")[0].replace(" // ", " ")}</span>
                {wp.badge.includes("1ST") && (
                  <span className="relative z-10 text-[0.65rem] text-amber-400">★</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Narrative Bio */}
        <p className="text-zinc-200 text-[0.9rem] md:text-[0.96rem] leading-relaxed mb-4 max-w-lg font-normal drop-shadow-md">
          {bio}
        </p>

        {/* Scroll Cue */}
        <button
          onClick={scrollToExplore}
          className="pill-ghost group hover:border-white/30 transition-all duration-300 cursor-pointer !py-1.5 !px-4 !text-xs font-mono"
        >
          <span className="text-faint group-hover:text-foreground transition-colors">
            Scroll to explore systems
          </span>
          <span className="text-sky-400 group-hover:translate-y-0.5 transition-transform duration-300 ml-1.5">
            ↓
          </span>
        </button>
      </div>
    </section>
  );
}
