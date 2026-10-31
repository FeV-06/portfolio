"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CobeGlobe, WAYPOINTS, type Waypoint } from "@/components/CobeGlobe";
import { usePortfolioStore } from "@/lib/store";

type HeroProps = {
  alias: string;
  bio: string;
  left: string;
  right: string;
};

export function Hero({ alias, bio, left, right }: HeroProps) {
  const activeWaypointId = usePortfolioStore((s) => s.activeWaypointId);
  const setActiveWaypoint = usePortfolioStore((s) => s.setActiveWaypoint);
  const selectedWaypoint = WAYPOINTS.find((w) => w.id === activeWaypointId) || null;

  // Keyboard shortcut listener: keys 1..5 cycle through waypoints
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement instanceof HTMLInputElement ||
        document.activeElement instanceof HTMLTextAreaElement
      ) {
        return;
      }
      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= WAYPOINTS.length) {
        setActiveWaypoint(WAYPOINTS[num - 1].id);
      } else if (e.key === "Escape") {
        setActiveWaypoint(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setActiveWaypoint]);

  const scrollToExplore = () => {
    window.scrollTo({
      top: window.innerHeight * 0.95,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative min-h-[calc(100vh-4rem)] w-full flex flex-col items-center justify-between overflow-hidden pt-3 pb-6">
      {/* 3D WebGL Cobe Globe Canvas Stage — Naturally Centered */}
      <div className="absolute inset-0 w-full h-full pointer-events-auto z-0 flex items-center justify-center">
        <CobeGlobe
          className="w-full h-full"
          activeWaypointId={activeWaypointId}
          onSelectWaypoint={(wp) => setActiveWaypoint(wp ? wp.id : null)}
        />
      </div>

      {/* Subtle Studio Mirage Radial Vignette */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-[1]">
        <div className="w-[85vw] h-[85vw] max-w-[850px] max-h-[850px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_0%,transparent_70%)]" />
      </div>

      {/* Mirrored Technical Astrometry / Coordinates at Midline */}
      <div className="hidden lg:flex flex-col gap-1 absolute left-8 top-1/2 -translate-y-1/2 select-none pointer-events-none z-10 font-mono">
        <span className="text-[0.78rem] text-foreground/80 tracking-wide">{left}</span>
        <span className="text-[0.66rem] text-faint">31.6340° N, 74.8723° E</span>
        <span className="text-[0.65rem] text-accent/90 mt-1 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          STATION ONLINE
        </span>
      </div>

      <div className="hidden lg:flex flex-col gap-1 items-end absolute right-8 top-1/2 -translate-y-1/2 select-none text-right pointer-events-none z-10 font-mono">
        <span className="text-[0.78rem] text-foreground/80 tracking-wide">{right}</span>
        <span className="text-[0.66rem] text-faint">DISTRIBUTED & LOCAL-FIRST</span>
        <span className="text-[0.65rem] text-faint mt-1">NODES [ 1 – 5 ]</span>
      </div>

      {/* Top Editorial Subhead / Bio — Unobstructed, tight, elegant */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-xl px-6 pt-2 pointer-events-none select-none">
        <p className="text-muted text-[0.82rem] sm:text-[0.88rem] leading-relaxed font-normal">
          {bio}
        </p>
      </div>

      {/* ── Interactive HUD Floating Waypoint Card (When Node Selected) ── */}
      <AnimatePresence>
        {selectedWaypoint && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed md:absolute z-30 bottom-24 md:bottom-auto md:top-20 md:right-10 w-[90vw] max-w-sm p-5 rounded-xl border border-hairline bg-[#08080a]/95 backdrop-blur-2xl shadow-2xl pointer-events-auto"
          >
            {/* Header / Badge */}
            <div className="flex items-center justify-between pb-2.5 border-b border-hairline">
              <span className="text-[0.65rem] font-mono uppercase tracking-wider px-2 py-0.5 rounded border border-accent/40 bg-accent/10 text-accent font-semibold">
                {selectedWaypoint.badge}
              </span>
              <button
                onClick={() => setActiveWaypoint(null)}
                className="text-faint hover:text-foreground text-xs px-1.5 py-0.5 rounded transition-colors cursor-pointer"
                aria-label="Dismiss waypoint preview"
              >
                ✕
              </button>
            </div>

            {/* Waypoint Narrative */}
            <div className="pt-3 space-y-1.5">
              <h3 className="text-[0.95rem] font-bold text-foreground tracking-tight">
                {selectedWaypoint.name}
              </h3>
              <p className="text-[0.72rem] font-mono text-faint">
                {selectedWaypoint.tagline}
              </p>
              <p className="text-[0.82rem] text-muted leading-relaxed pt-1 font-normal">
                {selectedWaypoint.desc}
              </p>
            </div>

            {/* Action Links */}
            <div className="flex items-center gap-3 pt-4 border-t border-hairline mt-3">
              {selectedWaypoint.slug ? (
                <Link
                  href={`/work/${selectedWaypoint.slug}`}
                  className="pill !py-1 !px-3.5 !text-[0.75rem]"
                >
                  Case study →
                </Link>
              ) : selectedWaypoint.link ? (
                <a
                  href={selectedWaypoint.link}
                  target={selectedWaypoint.link.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="pill !py-1 !px-3.5 !text-[0.75rem]"
                >
                  Open link ↗
                </a>
              ) : null}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Deconstructed Floating Waypoint Rail (Option A: Zero Boxed Occlusion) ── */}
      <div className="relative z-20 flex flex-col items-center gap-3 pb-2 pointer-events-auto w-full px-4">
        {/* Ultra-slim single-line hairline glass rail */}
        <div className="inline-flex items-center gap-1 sm:gap-2 p-1 rounded-full border border-white/10 bg-[#050505]/75 backdrop-blur-xl shadow-xl max-w-full overflow-x-auto">
          {WAYPOINTS.map((wp, idx) => {
            const isSelected = selectedWaypoint?.id === wp.id;
            return (
              <button
                key={wp.id}
                onClick={() => setActiveWaypoint(isSelected ? null : wp.id)}
                className={`relative px-2.5 sm:px-3 py-1 rounded-full text-[0.7rem] sm:text-[0.74rem] font-mono transition-colors duration-150 cursor-pointer flex items-center gap-1.5 whitespace-nowrap select-none ${
                  isSelected
                    ? "text-foreground font-semibold"
                    : "text-faint hover:text-foreground"
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="active-waypoint-pill"
                    className="absolute inset-0 rounded-full border border-accent/60 bg-accent/15"
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                  />
                )}
                <span className={isSelected ? "text-accent font-bold" : "opacity-40"}>0{idx + 1}</span>
                <span className="relative z-10 hidden sm:inline">{wp.name.split(":")[0].replace(" // ", " ")}</span>
                <span className="relative z-10 sm:hidden">{wp.name.split(":")[0].split(" ")[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Discrete Scroll Indicator */}
        <button
          onClick={scrollToExplore}
          className="inline-flex items-center gap-1 text-[0.66rem] font-mono text-faint hover:text-foreground transition-colors cursor-pointer group"
        >
          <span>Scroll to explore systems</span>
          <span className="text-accent/80 group-hover:translate-y-0.5 transition-transform duration-200">↓</span>
        </button>
      </div>
    </section>
  );
}
