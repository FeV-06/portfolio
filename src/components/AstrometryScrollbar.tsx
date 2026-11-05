"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { usePathname } from "next/navigation";

interface WaypointNode {
  id: string;
  label: string;
  topPct: number;
}

export function AstrometryScrollbar() {
  const pathname = usePathname();
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const sectionRef = useRef<HTMLSpanElement>(null);
  const readoutRef = useRef<HTMLDivElement>(null);

  const [waypoints, setWaypoints] = useState<WaypointNode[]>([]);
  const [activeWaypointIdx, setActiveWaypointIdx] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isScrolling, setIsScrolling] = useState<boolean>(false);

  const waypointsRef = useRef<WaypointNode[]>([]);
  const activeIdxRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);
  const idleTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Discover page section waypoints dynamically on route/content change
  const discoverWaypoints = useCallback(() => {
    if (typeof window === "undefined") return;

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight <= 0) {
      setWaypoints([]);
      waypointsRef.current = [];
      return;
    }

    // Look for explicit anchored sections with IDs first
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[id], footer[id], main > section")
    );

    if (sections.length > 1) {
      const discovered: WaypointNode[] = [];
      const seenIds = new Set<string>();

      sections.forEach((sec, idx) => {
        const id = sec.id || `sec-${idx}`;
        if (seenIds.has(id)) return;
        seenIds.add(id);

        const rect = sec.getBoundingClientRect();
        const absoluteTop = rect.top + window.scrollY;
        const topPct = Math.min(100, Math.max(0, (absoluteTop / docHeight) * 100));

        // Prioritize explicit data-label attribute
        let label = sec.getAttribute("data-label");
        if (!label) {
          const heading = sec.querySelector("h1, h2, h3, .label, .sec-tag");
          if (heading && heading.textContent) {
            const raw = heading.textContent.trim().replace(/^(\/\/|\*|_)\s*/, "");
            if (raw.length > 0 && raw.length < 28) {
              label = raw;
            }
          }
        }

        if (!label) {
          label = id.toUpperCase().replace(/^SEC-/, "").replace(/-/g, " ");
        }

        // Sanitize bracketed text and leading numbers
        label = label
          .replace(/[\[\]]/g, "")
          .replace(/^\d+\s*[·•\/\-]\s*/, "")
          .trim();

        discovered.push({ id, label, topPct });
      });

      // Sort by vertical position
      discovered.sort((a, b) => a.topPct - b.topPct);
      waypointsRef.current = discovered;
      setWaypoints(discovered);
    } else {
      // Fallback: Default 4 procedural astrometry coordinates across document height
      const fallbackWaypoints: WaypointNode[] = [
        { id: "top", label: "01 // APEX", topPct: 0 },
        { id: "mid-1", label: "02 // ORBIT", topPct: 33 },
        { id: "mid-2", label: "03 // VECTOR", topPct: 66 },
        { id: "bottom", label: "04 // NADIR", topPct: 100 },
      ];
      waypointsRef.current = fallbackWaypoints;
      setWaypoints(fallbackWaypoints);
    }
  }, []);

  // Update track dimensions, thumb position, and live readout with ZERO React re-renders
  const updateScrollPosition = useCallback(() => {
    if (!trackRef.current || !thumbRef.current) return;

    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
    const pct = Math.round(progress * 100);

    const trackHeight = trackRef.current.clientHeight;
    const thumbY = progress * trackHeight;

    // Direct hardware-accelerated transform (0ms CPU cost, zero React state dispatch)
    thumbRef.current.style.transform = `translate(50%, ${thumbY}px)`;

    if (pctRef.current) {
      pctRef.current.textContent = `${pct}%`;
    }

    // Determine active waypoint
    const currentWaypoints = waypointsRef.current;
    if (currentWaypoints.length > 0) {
      const scrollMid = scrollTop + window.innerHeight * 0.35;
      let currentIdx = 0;
      for (let i = 0; i < currentWaypoints.length; i++) {
        const wp = currentWaypoints[i];
        const el = document.getElementById(wp.id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (top <= scrollMid) {
            currentIdx = i;
          }
        }
      }

      if (currentIdx !== activeIdxRef.current) {
        activeIdxRef.current = currentIdx;
        setActiveWaypointIdx(currentIdx);
      }

      if (sectionRef.current && currentWaypoints[currentIdx]) {
        sectionRef.current.textContent = currentWaypoints[currentIdx].label;
      }
    }
  }, []);

  // Bind scroll listeners & idle detection
  useEffect(() => {
    discoverWaypoints();

    const onScroll = () => {
      updateScrollPosition();
      setIsScrolling(true);

      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      idleTimerRef.current = setTimeout(() => {
        setIsScrolling(false);
      }, 1400);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    const onResize = () => {
      discoverWaypoints();
      updateScrollPosition();
    };
    window.addEventListener("resize", onResize);

    // Initial update after DOM hydration
    const timeout = setTimeout(() => {
      discoverWaypoints();
      updateScrollPosition();
    }, 250);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      clearTimeout(timeout);
    };
  }, [pathname, discoverWaypoints, updateScrollPosition]);

  // Pointer drag scrubbing logic
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    e.preventDefault();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !trackRef.current) return;

    const rect = trackRef.current.getBoundingClientRect();
    const relY = Math.min(Math.max(0, e.clientY - rect.top), rect.height);
    const progress = relY / rect.height;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const targetScroll = progress * docHeight;

    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: { immediate?: boolean }) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(targetScroll, { immediate: true });
    } else {
      window.scrollTo({ top: targetScroll, behavior: "instant" });
    }

    updateScrollPosition();
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const scrollToWaypoint = (wp: WaypointNode) => {
    const el = document.getElementById(wp.id);
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const targetScroll = el ? el.getBoundingClientRect().top + window.scrollY - 80 : (wp.topPct / 100) * docHeight;

    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(targetScroll);
    } else {
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
    }
  };

  const isVisible = isHovered || isScrolling || isDraggingRef.current;

  return (
    <aside
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
      className={`fixed right-2 sm:right-3.5 top-28 bottom-16 w-11 z-40 select-none pointer-events-auto hidden md:flex flex-col items-center justify-center transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "opacity-35 hover:opacity-100"
      }`}
      aria-label="Astrometry HUD Navigation Scrubber"
    >
      <div
        ref={trackRef}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        className="relative w-full h-full flex flex-col items-center justify-between cursor-pointer group"
      >
        {/* Vernier Center Spine */}
        <div className="absolute top-0 bottom-0 right-[15px] w-px bg-white/10 group-hover:bg-white/20 transition-colors" />

        {/* Vernier Measurement Ticks (Procedural 32-tick calibrated ruler) */}
        {Array.from({ length: 33 }).map((_, i) => {
          const isMajor = i % 4 === 0;
          return (
            <div
              key={`tick-${i}`}
              className={`absolute right-[15px] h-px transition-colors ${
                isMajor ? "w-2 bg-white/30" : "w-1 bg-white/10"
              }`}
              style={{ top: `${(i / 32) * 100}%`, transform: "translateY(-50%)" }}
            />
          );
        })}

        {/* Section Waypoint Node Pins */}
        {waypoints.map((wp, idx) => {
          const isActive = idx === activeWaypointIdx;

          return (
            <button
              key={wp.id}
              onClick={(e) => {
                e.stopPropagation();
                scrollToWaypoint(wp);
              }}
              style={{ top: `${wp.topPct}%` }}
              className={`absolute right-[11px] w-2.5 h-2.5 rounded-full transform translate-x-1/2 -translate-y-1/2 transition-all duration-200 cursor-pointer flex items-center justify-center ${
                isActive
                  ? "bg-accent border border-accent shadow-[0_0_8px_rgba(202,138,4,0.8)] scale-125 z-10"
                  : "bg-[#050505] border border-white/30 hover:border-accent hover:scale-110 z-5"
              }`}
              title={`${wp.label} (Click to jump)`}
            >
              {/* Tooltip badge on hover */}
              <span className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-0 hover:!opacity-100 peer-hover:opacity-100 transition-opacity font-mono text-[9px] bg-black/90 border border-white/15 px-2 py-0.5 rounded text-foreground whitespace-nowrap pointer-events-none shadow-xl">
                {wp.label}
              </span>
            </button>
          );
        })}

        {/* Interactive Caliper Thumb with Diamond Core */}
        <div
          ref={thumbRef}
          onPointerDown={handlePointerDown}
          className="absolute right-[11px] top-0 w-4 h-4 cursor-grab active:cursor-grabbing z-20 flex items-center justify-center -translate-x-1/2 -translate-y-1/2"
        >
          {/* 45° Rotated Faceted Diamond */}
          <div className="w-3.5 h-3.5 rotate-45 border-1.5 border-accent bg-[#07080c] shadow-[0_0_10px_rgba(202,138,4,0.6)] group-hover:shadow-[0_0_14px_rgba(202,138,4,0.9)] transition-all flex items-center justify-center">
            <span className="w-1 h-1 rounded-full bg-accent" />
          </div>

          {/* Floating Telemetry Readout Pill */}
          <div
            ref={readoutRef}
            className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center gap-1.5 font-mono text-[10px] bg-[#050508]/95 border border-accent/40 px-2 py-0.5 rounded-md text-foreground whitespace-nowrap shadow-2xl pointer-events-none select-none backdrop-blur-md"
          >
            <span ref={pctRef} className="text-accent font-bold">
              0%
            </span>
            <span className="text-white/20">//</span>
            <span ref={sectionRef} className="text-foreground/80 max-w-[140px] truncate text-[9px]">
              {waypoints[0]?.label || "NAV"}
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
