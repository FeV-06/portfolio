"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence } from "framer-motion";
import { CobeGlobe, getSeededWaypoints, type MarkerBallStyle } from "@/components/CobeGlobe";
import { WaypointOptionA } from "@/components/waypoint-preview/WaypointOptionA";
import { WaypointOptionB } from "@/components/waypoint-preview/WaypointOptionB";
import { WaypointOptionC } from "@/components/waypoint-preview/WaypointOptionC";

export default function WaypointsPreviewPage() {
  const [selectedOption, setSelectedOption] = useState<"A" | "B" | "C">("A");
  const [hotspotStyle, setHotspotStyle] = useState<"A" | "B" | "C">("C");
  const [markerBallStyle, setMarkerBallStyle] = useState<MarkerBallStyle>("none");
  const [activeSeed, setActiveSeed] = useState<number>(2026);
  const [activeWaypointId, setActiveWaypointId] = useState<string | null>("voicenotes");

  const waypoints = getSeededWaypoints(activeSeed);
  const selectedWaypoint = waypoints.find((w) => w.id === activeWaypointId) || null;

  // Keyboard shortcut listener:
  // - Shift+A/B/C: Hotspot style
  // - Alt+1/2/3/0: Marker Ball style (1=Needle, 2=Clean/None, 3=Pad, 0=Original)
  // - A/B/C: UI design options
  // - 1..5: Waypoints
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement instanceof HTMLInputElement ||
        document.activeElement instanceof HTMLTextAreaElement
      ) {
        return;
      }
      const key = e.key.toUpperCase();
      if (e.shiftKey) {
        if (key === "A") setHotspotStyle("A");
        if (key === "B") setHotspotStyle("B");
        if (key === "C") setHotspotStyle("C");
        return;
      }

      if (e.altKey) {
        if (e.key === "1") setMarkerBallStyle("needle");
        if (e.key === "2") setMarkerBallStyle("none");
        if (e.key === "3") setMarkerBallStyle("pad");
        if (e.key === "0") setMarkerBallStyle("original");
        return;
      }

      if (key === "A") setSelectedOption("A");
      if (key === "B") setSelectedOption("B");
      if (key === "C") setSelectedOption("C");

      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= waypoints.length) {
        setActiveWaypointId(waypoints[num - 1].id);
      } else if (e.key === "Escape") {
        setActiveWaypointId(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [waypoints]);

  return (
    <div className="relative w-full h-[100dvh] bg-[#050505] text-foreground overflow-hidden flex flex-col justify-between">
      {/* ── TOP FLOATING CONTROL DOCK (Cleanly positioned at top-20 below header at z-[80]) ── */}
      <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[80] flex flex-wrap items-center justify-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 rounded-2xl border border-white/20 bg-black/90 backdrop-blur-2xl shadow-2xl max-w-[96vw] pointer-events-auto">
        {/* Option Selector */}
        <div className="flex items-center gap-1 bg-white/[0.06] p-1 rounded-xl border border-white/10">
          <span className="text-[10px] font-mono text-accent uppercase px-2 font-bold hidden sm:inline">
            PREVIEW:
          </span>
          <button
            type="button"
            onClick={() => setSelectedOption("A")}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer select-none ${
              selectedOption === "A"
                ? "bg-accent text-black shadow-lg scale-[1.02]"
                : "text-muted hover:text-foreground hover:bg-white/10"
            }`}
          >
            Option A [A]
          </button>
          <button
            type="button"
            onClick={() => setSelectedOption("B")}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer select-none ${
              selectedOption === "B"
                ? "bg-accent text-black shadow-lg scale-[1.02]"
                : "text-muted hover:text-foreground hover:bg-white/10"
            }`}
          >
            Option B [B]
          </button>
          <button
            type="button"
            onClick={() => setSelectedOption("C")}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer select-none ${
              selectedOption === "C"
                ? "bg-accent text-black shadow-lg scale-[1.02]"
                : "text-muted hover:text-foreground hover:bg-white/10"
            }`}
          >
            Option C [C]
          </button>
        </div>

        {/* Seed Re-Roll Switcher */}
        <div className="flex items-center gap-1 bg-white/[0.06] px-2.5 py-1 rounded-xl border border-white/10 text-xs font-mono">
          <span className="text-faint text-[10px] hidden md:inline">SEED:</span>
          {[2026, 42, 1337, 777].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setActiveSeed(s)}
              className={`px-2 py-1 rounded text-[11px] font-bold transition-colors cursor-pointer select-none ${
                activeSeed === s
                  ? "bg-white/25 text-accent border border-accent/40"
                  : "text-faint hover:text-foreground"
              }`}
            >
              #{s}
            </button>
          ))}
        </div>

        {/* Hotspot Visual Style Selector */}
        <div className="flex items-center gap-1 bg-white/[0.06] p-1 rounded-xl border border-white/10">
          <span className="text-[10px] font-mono text-accent uppercase px-2 font-bold hidden sm:inline">
            HOTSPOT:
          </span>
          <button
            type="button"
            onClick={() => setHotspotStyle("A")}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer select-none ${
              hotspotStyle === "A"
                ? "bg-accent text-black shadow-lg scale-[1.02]"
                : "text-muted hover:text-foreground hover:bg-white/10"
            }`}
            title="Option A: Tactical Radar Reticle (Shift+A)"
          >
            A // Radar
          </button>
          <button
            type="button"
            onClick={() => setHotspotStyle("B")}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer select-none ${
              hotspotStyle === "B"
                ? "bg-accent text-black shadow-lg scale-[1.02]"
                : "text-muted hover:text-foreground hover:bg-white/10"
            }`}
            title="Option B: Optical Lens Flare (Shift+B)"
          >
            B // Beacon
          </button>
          <button
            type="button"
            onClick={() => setHotspotStyle("C")}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer select-none ${
              hotspotStyle === "C"
                ? "bg-accent text-black shadow-lg scale-[1.02]"
                : "text-muted hover:text-foreground hover:bg-white/10"
            }`}
            title="Option C: Target Caliper (Shift+C)"
          >
            C // Caliper
          </button>
        </div>

        {/* WebGL Marker Ball Style Selector (White/Orange Spheres) */}
        <div className="flex items-center gap-1 bg-white/[0.06] p-1 rounded-xl border border-white/10">
          <span className="text-[10px] font-mono text-accent uppercase px-2 font-bold hidden sm:inline">
            MARKER BALLS:
          </span>
          <button
            type="button"
            onClick={() => setMarkerBallStyle("none")}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer select-none ${
              markerBallStyle === "none"
                ? "bg-accent text-black shadow-lg scale-[1.02]"
                : "text-muted hover:text-foreground hover:bg-white/10"
            }`}
            title="Option 2: Clean DOM Unification (0 WebGL balls, Alt+2)"
          >
            2 // Clean (DOM)
          </button>
          <button
            type="button"
            onClick={() => setMarkerBallStyle("needle")}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer select-none ${
              markerBallStyle === "needle"
                ? "bg-accent text-black shadow-lg scale-[1.02]"
                : "text-muted hover:text-foreground hover:bg-white/10"
            }`}
            title="Option 1: Micro-Luminous Needle Point (Alt+1)"
          >
            1 // Needle
          </button>
          <button
            type="button"
            onClick={() => setMarkerBallStyle("pad")}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer select-none ${
              markerBallStyle === "pad"
                ? "bg-accent text-black shadow-lg scale-[1.02]"
                : "text-muted hover:text-foreground hover:bg-white/10"
            }`}
            title="Option 3: Translucent Surface Radar Pad (Alt+3)"
          >
            3 // Pad
          </button>
          <button
            type="button"
            onClick={() => setMarkerBallStyle("original")}
            className={`px-2 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer select-none ${
              markerBallStyle === "original"
                ? "bg-accent text-black shadow-lg scale-[1.02]"
                : "text-faint hover:text-foreground hover:bg-white/10"
            }`}
            title="Legacy: Original Bulky 0.09 Discs (Alt+0)"
          >
            Orig
          </button>
        </div>

        {/* Home Link */}
        <Link
          href="/"
          className="text-xs font-mono text-faint hover:text-foreground px-2 py-1 transition-colors select-none"
        >
          ← Home
        </Link>
      </div>

      {/* ── 3D GLOBE STAGE ── */}
      <div className="absolute inset-0 w-full h-full pointer-events-auto z-0 flex items-center justify-center">
        <CobeGlobe
          className="w-full h-full"
          activeWaypointId={activeWaypointId}
          onSelectWaypoint={(wp) => setActiveWaypointId(wp ? wp.id : null)}
          hotspotStyle={hotspotStyle}
          markerBallStyle={markerBallStyle}
        />
      </div>

      {/* Subtle Radial Vignette */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-[1]">
        <div className="w-[85vw] h-[85vw] max-w-[850px] max-h-[850px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_0%,transparent_70%)]" />
      </div>

      {/* ── ACTIVE WAYPOINT INSPECTION COMPONENT RENDERER ── */}
      <AnimatePresence mode="wait">
        {selectedWaypoint && selectedOption === "A" && (
          <WaypointOptionA
            key={`opt-a-${selectedWaypoint.id}`}
            waypoint={selectedWaypoint}
            onClose={() => setActiveWaypointId(null)}
          />
        )}
        {selectedWaypoint && selectedOption === "B" && (
          <WaypointOptionB
            key={`opt-b-${selectedWaypoint.id}`}
            waypoint={selectedWaypoint}
            onClose={() => setActiveWaypointId(null)}
          />
        )}
        {selectedWaypoint && selectedOption === "C" && (
          <WaypointOptionC
            key={`opt-c-${selectedWaypoint.id}`}
            waypoint={selectedWaypoint}
            onClose={() => setActiveWaypointId(null)}
          />
        )}
      </AnimatePresence>

      {/* ── BOTTOM WAYPOINT SELECTOR RAIL ── */}
      <div className="relative z-20 flex flex-col items-center gap-2 pb-5 pointer-events-auto w-full px-4">
        <div className="inline-flex items-center gap-1 sm:gap-2 p-1 rounded-full border border-white/10 bg-[#050505]/85 backdrop-blur-xl shadow-xl max-w-full overflow-x-auto">
          {waypoints.map((wp, idx) => {
            const isSelected = wp.id === activeWaypointId;
            const isBase = wp.id === "amritsar";

            return (
              <button
                key={wp.id}
                onClick={() => setActiveWaypointId(isSelected ? null : wp.id)}
                className={`group flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full text-xs font-mono transition-all duration-200 cursor-pointer select-none shrink-0 ${
                  isSelected
                    ? "bg-accent text-black font-bold shadow-[0_0_15px_rgba(202,138,4,0.4)]"
                    : "text-muted hover:text-foreground hover:bg-white/[0.04]"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isSelected
                      ? "bg-black"
                      : isBase
                      ? "bg-accent"
                      : "bg-white/40 group-hover:bg-white"
                  }`}
                />
                <span className="text-[10px] opacity-75">0{idx + 1}</span>
                <span className="truncate max-w-[120px] sm:max-w-none">
                  {wp.name.split(":")[0]}
                </span>
                {wp.region && !isSelected && (
                  <span className="text-[9px] text-faint hidden lg:inline">
                    // {wp.region}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
