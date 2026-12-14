"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CobeGlobe, WAYPOINTS, TOP_FOUR_PROJECT_IDS } from "@/components/CobeGlobe";
import { allProjects } from "@/lib/data";
import { ProjectDiagram } from "@/components/ProjectDiagram";
import { usePortfolioStore } from "@/lib/store";

type HeroProps = {
  alias: string;
  bio: string;
  left: string;
  right: string;
};

export function Hero({ bio, left, right }: HeroProps) {
  const activeWaypointId = usePortfolioStore((s) => s.activeWaypointId);
  const setActiveWaypoint = usePortfolioStore((s) => s.setActiveWaypoint);
  const selectedWaypoint = WAYPOINTS.find((w) => w.id === activeWaypointId) || null;

  // Mobile drawer tab state
  const [mobileTab, setMobileTab] = useState<"overview" | "blueprint" | "telemetry">("overview");

  // Track active project metadata
  const activeProject = selectedWaypoint
    ? allProjects.find(
        (p) =>
          p.slug === selectedWaypoint.slug ||
          (selectedWaypoint.slug && p.slug.includes(selectedWaypoint.slug))
      )
    : null;

  const accentRgb = activeProject
    ? `${activeProject.accent.r}, ${activeProject.accent.g}, ${activeProject.accent.b}`
    : "202, 138, 4";

  // Keyboard shortcut listener: keys 1..5 cycle through waypoints, Esc dismisses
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
    document.getElementById("featured-systems")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" data-label="BASE NODE // AMRITSAR" className="relative min-h-[max(32rem,calc(100svh-4rem))] w-full flex flex-col items-center justify-between overflow-hidden pt-3 pb-6">
      {/* 3D WebGL Cobe Globe Canvas Stage — Centered */}
      <div className="absolute inset-x-0 top-28 bottom-28 xl:inset-0 pointer-events-auto z-0 flex items-center justify-center">
        <CobeGlobe
          className="w-full h-full"
          activeWaypointId={activeWaypointId}
          onSelectWaypoint={(wp) => setActiveWaypoint(wp ? wp.id : null)}
          hotspotStyle="C"
          markerBallStyle="none"
        />
      </div>

      {/* Subtle Studio Mirage Radial Vignette */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-[1]">
        <div className="w-[85vw] h-[85vw] max-w-[min(74vh,1300px)] max-h-[min(74vh,1300px)] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_0%,transparent_70%)]" />
      </div>

      {/* Top Editorial Subhead / Bio */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-xl px-6 pt-2 pointer-events-none select-none">
        <p className="text-foreground/75 text-[0.82rem] sm:text-[0.88rem] leading-relaxed font-normal">
          {bio}
        </p>
      </div>

      {/* ── BILATERAL DESKTOP WORKSPACE (≥ 1280px) ── */}
      <div className="hidden xl:flex absolute inset-0 z-20 items-center justify-between px-6 xl:px-10 2xl:px-14 3xl:px-20 pointer-events-none overflow-hidden [contain:paint]">
        {/* ── LEFT COLUMN: Ambient Astrometry OR Left Wing ── */}
        <div className="w-[clamp(340px,24vw,660px)] flex justify-start pointer-events-none">
          <AnimatePresence mode="wait">
            {!selectedWaypoint ? (
              <motion.div
                key="ambient-left"
                initial={{ opacity: 0, x: -80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -80 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-1.5 select-none pointer-events-none font-mono"
              >
                <span className="text-[clamp(0.8rem,0.85vw,1.2rem)] text-foreground/90 tracking-wide font-semibold">{left}</span>
                <span className="text-[clamp(0.68rem,0.72vw,1.0rem)] text-faint">PRIMARY SYSTEMS CORE</span>
                <span className="text-[clamp(0.66rem,0.7vw,0.95rem)] text-accent/90 mt-1 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  STATION ONLINE
                </span>
              </motion.div>
            ) : (
              <motion.div
                key={`hud-left-${selectedWaypoint.id}`}
                initial={{ opacity: 0, x: -160 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -160 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="w-full rounded-2xl border border-white/10 bg-[#07070b]/96 backdrop-blur-md shadow-2xl overflow-hidden pointer-events-auto flex flex-col justify-between p-[clamp(1.2rem,1.35vw,2.4rem)] space-y-[clamp(0.75rem,0.9vw,1.6rem)] will-change-transform transform-gpu"
                style={{
                  boxShadow: `0 20px 48px -10px rgba(0,0,0,0.85), 0 0 32px -4px rgba(${accentRgb}, 0.14)`,
                }}
              >
                {/* Header Telemetry */}
                <div className="flex items-center justify-between pb-2.5 border-b border-white/10 text-[clamp(10px,0.68vw,15px)] font-mono">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full animate-ping"
                      style={{ background: `rgb(${accentRgb})` }}
                    />
                    <span className="text-foreground/90 font-bold tracking-wide">
                      NODE // {selectedWaypoint.id.toUpperCase()}
                    </span>
                  </div>
                  <span className="text-accent/90 font-semibold uppercase">
                    {selectedWaypoint.region || "ONLINE NODE"}
                  </span>
                </div>

                {/* Title & Narrative */}
                <div className="space-y-1.5 pt-1">
                  <div className="text-[clamp(10px,0.6vw,14px)] font-mono text-faint uppercase tracking-wider">
                    {selectedWaypoint.region || "CONTINENTAL SECTOR"}
                  </div>
                  <h3 className="text-[clamp(1.15rem,1.35vw,2.2rem)] font-black text-foreground tracking-tight leading-snug">
                    {selectedWaypoint.name}
                  </h3>
                  <p className="text-[clamp(0.72rem,0.78vw,1.15rem)] font-mono text-faint">
                    {selectedWaypoint.tagline}
                  </p>
                  <p className="text-[clamp(0.78rem,0.8vw,1.1rem)] text-muted leading-relaxed pt-1 font-normal line-clamp-3">
                    {activeProject?.challenge || selectedWaypoint.desc}
                  </p>
                </div>

                {/* Verified Outcome Receipts */}
                {activeProject?.outcome && activeProject.outcome.length > 0 && (
                  <div className="pt-2.5 space-y-1.5 border-t border-white/5">
                    <span className="text-[clamp(10px,0.6vw,13px)] font-mono text-faint tracking-wider block">
                      VERIFIED OUTCOMES
                    </span>
                    {activeProject.outcome.slice(0, 2).map((item, idx) => (
                      <div
                        key={idx}
                        className="text-[clamp(11px,0.72vw,14.5px)] font-mono text-foreground/80 flex items-start gap-2"
                      >
                        <span className="text-accent font-bold shrink-0">✓</span>
                        <span className="line-clamp-2 leading-relaxed">{item}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Action Bay */}
                <div className="flex items-center justify-between pt-3 border-t border-white/10 mt-1">
                  {selectedWaypoint.slug ? (
                    <Link
                      href={`/work/${selectedWaypoint.slug}`}
                      className="pill !py-[clamp(0.45rem,0.55vw,0.85rem)] !px-[clamp(1rem,1.2vw,2rem)] !text-[clamp(0.75rem,0.78vw,1.05rem)] font-semibold"
                    >
                      Case study →
                    </Link>
                  ) : selectedWaypoint.link ? (
                    <a
                      href={selectedWaypoint.link}
                      target={selectedWaypoint.link.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="pill !py-[clamp(0.45rem,0.55vw,0.85rem)] !px-[clamp(1rem,1.2vw,2rem)] !text-[clamp(0.75rem,0.78vw,1.05rem)] font-semibold"
                    >
                      Open link ↗
                    </a>
                  ) : null}

                  {activeProject?.repo && (
                    <a
                      href={activeProject.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[clamp(0.75rem,0.78vw,1.05rem)] font-mono text-muted hover:text-foreground sweep transition-colors"
                    >
                      View repo ↗
                    </a>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── CENTER CLEARANCE: Reserves the globe zone so wings NEVER overlay the sphere ── */}
        <div className="flex-1 min-w-[clamp(280px,36vw,950px)] pointer-events-none" />

        {/* ── RIGHT COLUMN: Ambient Astrometry OR Right Wing ── */}
        <div className="w-[clamp(340px,24vw,660px)] flex justify-end pointer-events-none">
          <AnimatePresence mode="wait">
            {!selectedWaypoint ? (
              <motion.div
                key="ambient-right"
                initial={{ opacity: 0, x: 80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 80 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-1.5 items-end select-none text-right pointer-events-none font-mono"
              >
                <span className="text-[clamp(0.8rem,0.85vw,1.2rem)] text-foreground/90 tracking-wide font-semibold">{right}</span>
                <span className="text-[clamp(0.68rem,0.72vw,1.0rem)] text-faint">DISTRIBUTED & LOCAL-FIRST</span>
                <span className="text-[clamp(0.66rem,0.7vw,0.95rem)] text-faint mt-1">{`NODES [ 1 – ${WAYPOINTS.length} ]`}</span>
              </motion.div>
            ) : (
              <motion.div
                key={`hud-right-${selectedWaypoint.id}`}
                initial={{ opacity: 0, x: 160 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 160 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="w-full rounded-2xl border border-white/10 bg-[#07070b]/96 backdrop-blur-md shadow-2xl overflow-hidden pointer-events-auto flex flex-col justify-between p-[clamp(1.2rem,1.35vw,2.4rem)] space-y-[clamp(0.75rem,0.9vw,1.6rem)] will-change-transform transform-gpu"
                style={{
                  boxShadow: `0 20px 48px -10px rgba(0,0,0,0.85), 0 0 32px -4px rgba(${accentRgb}, 0.14)`,
                }}
              >
                {/* Header Telemetry & Close Control */}
                <div className="flex items-center justify-between pb-2.5 border-b border-white/10 text-[clamp(10px,0.68vw,15px)] font-mono">
                  <span className="text-accent font-semibold tracking-wider">
                    TECHNICAL BLUEPRINT
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-faint hidden sm:inline">[Esc]</span>
                    <button
                      onClick={() => setActiveWaypoint(null)}
                      className="text-faint hover:text-foreground text-xs px-2 py-0.5 rounded transition-colors cursor-pointer select-none"
                      aria-label="Dismiss waypoint preview"
                    >
                      ✕
                    </button>
                  </div>
                </div>

                {/* Vector Architecture Blueprint */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between text-[clamp(10px,0.6vw,14px)] font-mono text-faint">
                    <span>ARCHITECTURE BLUEPRINT</span>
                    <span className="text-accent uppercase">
                      {activeProject?.category || "LOCAL-FIRST"}
                    </span>
                  </div>

                  {activeProject ? (
                    <div className="rounded-xl border border-white/10 bg-[#040407] p-[clamp(0.6rem,0.9vw,1.4rem)] overflow-hidden flex items-center justify-center [contain:paint] transform-gpu">
                      <div className="w-full mx-auto py-1">
                        <ProjectDiagram project={activeProject} />
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-xl border border-white/10 bg-[#040407] p-4 text-xs font-mono text-muted text-center leading-relaxed">
                      Local system node anchored at Amritsar Base Workstation.
                    </div>
                  )}
                </div>

                {/* Tech Stack Chips */}
                {activeProject && (
                  <div className="pt-2 space-y-1.5 border-t border-white/5">
                    <span className="text-[clamp(10px,0.6vw,13px)] font-mono text-faint tracking-wider block">
                      SYSTEM RUNTIME & STACK
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.stack.map((item) => (
                        <span
                          key={item}
                          className="px-[clamp(0.5rem,0.6vw,1rem)] py-[clamp(0.2rem,0.3vw,0.5rem)] rounded text-[clamp(10px,0.68vw,14px)] font-mono bg-white/[0.04] border border-white/10 text-foreground/80"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Status Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-white/10 mt-1 text-[clamp(10px,0.68vw,15px)] font-mono text-faint">
                  <span className="flex items-center gap-2 text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    VERIFIED RUNTIME
                  </span>
                  <span>ZERO CLOUD DEPS</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ── ON-DEMAND MOBILE & TABLET STATE: Option C Bottom Command Drawer (< 1280px) ── */}
      <AnimatePresence>
        {selectedWaypoint && (
          <motion.div
            key={`drawer-mobile-${selectedWaypoint.id}`}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="xl:hidden absolute z-30 bottom-24 left-1/2 -translate-x-1/2 w-[94vw] max-w-lg rounded-2xl border border-white/15 bg-[#08080c]/96 backdrop-blur-md shadow-2xl overflow-hidden pointer-events-auto transform-gpu will-change-transform"
            style={{
              boxShadow: `0 -10px 40px rgba(0,0,0,0.85), 0 0 28px rgba(${accentRgb}, 0.1)`,
            }}
          >
            {/* Drawer Header Tabs */}
            <div className="flex items-center justify-between gap-1 px-2 py-1 border-b border-hairline bg-black/60">
              <div className="flex min-w-0 items-center gap-0.5">
                <button
                  onClick={() => setMobileTab("overview")}
                  aria-pressed={mobileTab === "overview"}
                  className={`min-h-11 px-2 rounded text-xs font-mono transition-colors cursor-pointer select-none ${
                    mobileTab === "overview"
                      ? "bg-accent text-black font-bold"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setMobileTab("blueprint")}
                  aria-pressed={mobileTab === "blueprint"}
                  className={`min-h-11 px-2 rounded text-xs font-mono transition-colors cursor-pointer select-none ${
                    mobileTab === "blueprint"
                      ? "bg-accent text-black font-bold"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  Blueprint
                </button>
                <button
                  onClick={() => setMobileTab("telemetry")}
                  aria-pressed={mobileTab === "telemetry"}
                  className={`min-h-11 px-2 rounded text-xs font-mono transition-colors cursor-pointer select-none ${
                    mobileTab === "telemetry"
                      ? "bg-accent text-black font-bold"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  Telemetry
                </button>
              </div>

              <button
                onClick={() => setActiveWaypoint(null)}
                className="min-h-11 min-w-11 shrink-0 text-muted hover:text-foreground text-xs px-2 rounded transition-colors cursor-pointer select-none"
                aria-label="Close command console"
              >
                ✕
              </button>
            </div>

            {/* Drawer Body Viewport */}
            <div className="p-4 max-h-[min(38svh,20rem)] overflow-y-auto overscroll-contain">
              {mobileTab === "overview" && (
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-mono text-faint uppercase">
                        {selectedWaypoint.region || "CONTINENTAL NODE"}
                      </span>
                      <h3 className="text-base font-black text-foreground tracking-tight">
                        {selectedWaypoint.name}
                      </h3>
                      <p className="text-[11px] font-mono text-accent mt-0.5">
                        {selectedWaypoint.tagline}
                      </p>
                    </div>

                    {selectedWaypoint.slug && (
                      <Link
                        href={`/work/${selectedWaypoint.slug}`}
                        className="pill min-h-11 !px-3 !text-xs font-semibold shrink-0"
                      >
                        Case study →
                      </Link>
                    )}
                  </div>

                  <p className="text-xs text-muted leading-relaxed font-normal">
                    {activeProject?.challenge || selectedWaypoint.desc}
                  </p>

                  {activeProject && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {activeProject.stack.map((s) => (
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

              {mobileTab === "blueprint" && (
                <div className="space-y-2">
                  <div className="text-[10px] font-mono text-faint flex justify-between">
                    <span>SYSTEM SCHEMATIC BLUEPRINT</span>
                    <span className="text-accent">{selectedWaypoint.name}</span>
                  </div>
                  {activeProject ? (
                    <div className="w-full max-w-sm mx-auto p-2 rounded-xl bg-black/50 border border-white/5 [contain:paint] transform-gpu">
                      <ProjectDiagram project={activeProject} />
                    </div>
                  ) : (
                    <div className="p-4 text-center font-mono text-xs text-faint">
                      Local workstation node.
                    </div>
                  )}
                </div>
              )}

              {mobileTab === "telemetry" && (
                <div className="font-mono text-xs space-y-1.5 p-3 rounded-xl bg-black/60 border border-white/5 text-foreground/80">
                  <div className="text-faint">&gt; [NODE] {selectedWaypoint.id.toUpperCase()}</div>
                  <div className="text-accent">
                    &gt; Architecture: {activeProject?.category || "Local-First"}
                  </div>
                  <div className="text-emerald-400">&gt; Status: 100% offline-local · verified</div>
                  {activeProject && (
                    <div className="pt-1 space-y-1">
                      {activeProject.outcome.map((o, idx) => (
                        <div key={idx} className="text-foreground/75 text-[11px] ml-2">
                          ↳ {o}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Deconstructed Floating Waypoint Rail ── */}
      <div className="relative z-20 flex flex-col items-center gap-3 pb-2 pointer-events-auto w-full px-4">
        {/* Ultra-slim single-line hairline glass rail with Top Four highlighted */}
        <p className="sm:hidden text-[0.7rem] text-muted">Swipe the project rail to explore →</p>
        <div aria-label="Project waypoints" className="inline-flex items-center gap-1 sm:gap-1.5 p-1 rounded-full border border-white/10 bg-[#050505]/80 backdrop-blur-xl shadow-xl max-w-full overflow-x-auto overscroll-x-contain scrollbar-none">
          {WAYPOINTS.map((wp, idx) => {
            const isSelected = selectedWaypoint?.id === wp.id;
            const isTopFive = (TOP_FOUR_PROJECT_IDS as readonly string[]).includes(wp.id);
            const isBase = wp.id === "amritsar";
            const showDividerBefore = idx === 6; // Separates Top 5 from Archive nodes

            return (
              <div key={wp.id} className="inline-flex items-center">
                {showDividerBefore && (
                  <span className="w-px h-3.5 bg-white/10 mx-1.5 shrink-0" aria-hidden="true" />
                )}
                <button
                  onClick={() => setActiveWaypoint(isSelected ? null : wp.id)}
                  aria-pressed={isSelected}
                  className={`relative min-h-11 px-2.5 sm:px-3 py-1 rounded-full text-[0.7rem] sm:text-[0.74rem] font-mono transition-colors duration-150 cursor-pointer flex items-center gap-1.5 whitespace-nowrap select-none ${
                    isSelected
                      ? "text-foreground font-semibold"
                      : isTopFive
                      ? "text-foreground/90 font-medium bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-accent/40"
                      : isBase
                      ? "text-foreground/80 hover:text-foreground"
                      : "text-faint hover:text-foreground/80 opacity-70 hover:opacity-100"
                  }`}
                  title={`${wp.name}${isTopFive ? " (Featured System)" : ""}`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="active-waypoint-pill"
                      className="absolute inset-0 rounded-full border border-accent/60 bg-accent/15"
                      transition={{ type: "spring", stiffness: 450, damping: 32 }}
                    />
                  )}
                  {isTopFive && !isSelected && (
                    <span className="w-1.5 h-1.5 rounded-full bg-accent/90 shrink-0" />
                  )}
                  <span className={isSelected ? "text-accent font-bold" : isTopFive ? "text-accent/80 font-semibold" : "opacity-40"}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="relative z-10 hidden sm:inline">{wp.name.split(":")[0].replace(" // ", " ")}</span>
                  <span className="relative z-10 sm:hidden">{wp.name.split(":")[0].split(" ")[0]}</span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Discrete Scroll Indicator */}
        <button
          onClick={scrollToExplore}
          className="inline-flex min-h-11 items-center gap-1 text-xs font-mono text-muted hover:text-foreground transition-colors cursor-pointer group"
        >
          <span>Scroll to explore systems</span>
          <span className="text-accent/80 group-hover:translate-y-0.5 transition-transform duration-200">↓</span>
        </button>
      </div>
    </section>
  );
}
