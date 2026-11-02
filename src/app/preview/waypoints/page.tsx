"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence } from "framer-motion";
import { CobeGlobe, getSeededWaypoints } from "@/components/CobeGlobe";
import { WaypointOptionA } from "@/components/waypoint-preview/WaypointOptionA";
import { WaypointOptionB } from "@/components/waypoint-preview/WaypointOptionB";
import { WaypointOptionC } from "@/components/waypoint-preview/WaypointOptionC";

export default function WaypointsPreviewPage() {
  const [selectedOption, setSelectedOption] = useState<"A" | "B" | "C">("A");
  const [activeSeed, setActiveSeed] = useState<number>(2026);
  const [activeWaypointId, setActiveWaypointId] = useState<string | null>("voicenotes");

  const waypoints = getSeededWaypoints(activeSeed);
  const selectedWaypoint = waypoints.find((w) => w.id === activeWaypointId) || null;

  return (
    <div className="relative w-full h-[100dvh] bg-[#050505] text-foreground overflow-hidden flex flex-col justify-between">
      {/* ── TOP FLOATING CONTROL DOCK ── */}
      <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex flex-wrap items-center justify-center gap-3 px-4 py-2.5 rounded-2xl border border-white/15 bg-black/85 backdrop-blur-2xl shadow-2xl max-w-[95vw]">
        {/* Option Selector */}
        <div className="flex items-center gap-1 bg-white/[0.04] p-1 rounded-xl border border-white/10">
          <span className="text-[10px] font-mono text-faint uppercase px-2 font-semibold">
            UI DESIGN:
          </span>
          <button
            onClick={() => setSelectedOption("A")}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              selectedOption === "A"
                ? "bg-accent text-black shadow"
                : "text-muted hover:text-foreground"
            }`}
          >
            Option A (Cockpit HUD)
          </button>
          <button
            onClick={() => setSelectedOption("B")}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              selectedOption === "B"
                ? "bg-accent text-black shadow"
                : "text-muted hover:text-foreground"
            }`}
          >
            Option B (Reticle Capsule)
          </button>
          <button
            onClick={() => setSelectedOption("C")}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              selectedOption === "C"
                ? "bg-accent text-black shadow"
                : "text-muted hover:text-foreground"
            }`}
          >
            Option C (Bottom Station)
          </button>
        </div>

        {/* Seed Re-Roll Switcher */}
        <div className="flex items-center gap-1.5 bg-white/[0.04] px-3 py-1.5 rounded-xl border border-white/10 text-xs font-mono">
          <span className="text-faint text-[10px]">GLOBE SEED:</span>
          {[2026, 42, 1337, 777].map((s) => (
            <button
              key={s}
              onClick={() => setActiveSeed(s)}
              className={`px-2 py-0.5 rounded text-[11px] font-bold transition-colors cursor-pointer ${
                activeSeed === s
                  ? "bg-white/20 text-accent border border-accent/40"
                  : "text-faint hover:text-foreground"
              }`}
            >
              #{s}
            </button>
          ))}
        </div>

        {/* Home Link */}
        <Link
          href="/"
          className="text-xs font-mono text-faint hover:text-foreground px-2 py-1 transition-colors"
        >
          ← Return Home
        </Link>
      </header>

      {/* ── 3D GLOBE STAGE ── */}
      <div className="absolute inset-0 w-full h-full pointer-events-auto z-0 flex items-center justify-center">
        <CobeGlobe
          className="w-full h-full"
          activeWaypointId={activeWaypointId}
          onSelectWaypoint={(wp) => setActiveWaypointId(wp ? wp.id : null)}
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
