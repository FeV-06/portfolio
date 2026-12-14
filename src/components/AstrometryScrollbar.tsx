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
      document.querySelectorAll<HTMLElement>("section[id], footer[id]")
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

        let label = sec.getAttribute("data-label");
        if (!label) {
          const heading = sec.querySelector("h1, h2, h3, .label, .sec-tag");
          if (heading && heading.textContent) {
            const raw = heading.textContent.trim().replace(/^(\/\/|\*|_)\s*/, "");
            if (raw.length > 0 && raw.length < 24) {
              label = raw;
            }
          }
        }

        if (!label) {
          label = id.toUpperCase().replace(/^SEC-/, "").replace(/-/g, " ");
        }

        // Clean brackets, numbers, and bullets
        label = label
          .replace(/[\[\]]/g, "")
          .replace(/^\d+\s*[·•\/\-]\s*/, "")
          .trim();

        discovered.push({ id, label, topPct });
      });

      discovered.sort((a, b) => a.topPct - b.topPct);
      waypointsRef.current = discovered;
      setWaypoints(discovered);
    } else {
      const fallbackWaypoints: WaypointNode[] = [
        { id: "top", label: "BASE NODE", topPct: 0 },
        { id: "mid-1", label: "SYSTEMS", topPct: 33 },
        { id: "mid-2", label: "ARCHIVE", topPct: 66 },
        { id: "bottom", label: "OFFLINE", topPct: 100 },
      ];
      waypointsRef.current = fallbackWaypoints;
      setWaypoints(fallbackWaypoints);
    }
  }, []);

  // Update track dimensions, thumb position, and live readout with ZERO layout thrashing
  const updateScrollPosition = useCallback(() => {
    if (!trackRef.current || !thumbRef.current) return;

    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
    const pct = Math.round(progress * 100);

    const trackHeight = trackRef.current.clientHeight;
    const thumbY = progress * trackHeight;

    // Center-axis alignment: top position controls vertical travel, transform centers thumb on spine
    thumbRef.current.style.top = `${thumbY}px`;

    if (pctRef.current) {
      pctRef.current.textContent = `${pct}%`;
    }

    // Determine active waypoint purely from in-memory topPct (zero DOM queries / zero forced reflows)
    const currentWaypoints = waypointsRef.current;
    if (currentWaypoints.length > 0) {
      let currentIdx = 0;
      for (let i = currentWaypoints.length - 1; i >= 0; i--) {
        if (pct >= currentWaypoints[i].topPct - 3) {
          currentIdx = i;
          break;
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

  // Bind scroll listeners & idle detection with RAF coalescing (eliminates scroll stutter)
  useEffect(() => {
    discoverWaypoints();

    let scrollRafId = 0;
    const onScroll = () => {
      if (!scrollRafId) {
        scrollRafId = requestAnimationFrame(() => {
          scrollRafId = 0;
          updateScrollPosition();
        });
      }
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

    const timeout = setTimeout(() => {
      discoverWaypoints();
      updateScrollPosition();
    }, 250);

    return () => {
      if (scrollRafId) cancelAnimationFrame(scrollRafId);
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
      className={`astrometry-scrollbar fixed right-3 sm:right-4 top-28 bottom-16 w-10 z-40 select-none pointer-events-auto flex-col items-center justify-center transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "opacity-35 hover:opacity-100"
      }`}
      aria-label="Astrometry HUD Navigation Scrubber"
    >
      <div
        ref={trackRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onLostPointerCapture={handlePointerUp}
        className="relative w-full h-full cursor-pointer group"
      >
        {/* Vernier Center Spine (Exact 50% dead-center) */}
        <div className="absolute top-0 bottom-0 left-1/2 w-px -translate-x-1/2 bg-white/10 group-hover:bg-white/25 transition-colors" />

        {/* Vernier Measurement Ticks (Symmetrically centered across the spine) */}
        {Array.from({ length: 33 }).map((_, i) => {
          const isMajor = i % 4 === 0;
          return (
            <div
              key={`tick-${i}`}
              className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 h-px transition-colors ${
                isMajor ? "w-3 bg-white/30 group-hover:bg-white/50" : "w-1.5 bg-white/10 group-hover:bg-white/25"
              }`}
              style={{ top: `${(i / 32) * 100}%` }}
            />
          );
        })}

        {/* Section Waypoint Node Pins (Precision 5px hollow rings centered on spine) */}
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
              className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full transition-all duration-200 cursor-pointer flex items-center justify-center z-10 ${
                isActive
                  ? "border border-accent/80 bg-accent/20 shadow-[0_0_6px_rgba(202,138,4,0.5)] scale-110"
                  : "border border-white/20 bg-[#050505] hover:border-accent hover:scale-125"
              }`}
              title={`${wp.label} (Click to jump)`}
            >
              {/* Tooltip on hover */}
              <span className="absolute right-7 top-1/2 -translate-y-1/2 opacity-0 hover:!opacity-100 transition-opacity font-mono text-[0.72rem] bg-[#07080d]/95 border border-white/15 px-2 py-0.5 rounded text-foreground/90 whitespace-nowrap pointer-events-none shadow-xl backdrop-blur-md">
                {wp.label}
              </span>
            </button>
          );
        })}

        {/* Interactive Caliper Thumb (Faceted Diamond Reticle, centered on spine) */}
        <div
          ref={thumbRef}
          className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing z-20 flex items-center justify-center"
        >
          {/* Caliper Reticle: 45° Diamond with Amber Core */}
          <div className="relative w-3.5 h-3.5 rotate-45 border-1.5 border-accent bg-[#07080d] shadow-[0_0_10px_rgba(202,138,4,0.7)] group-hover:shadow-[0_0_14px_rgba(202,138,4,0.95)] transition-all flex items-center justify-center">
            <span className="w-1 h-1 rounded-full bg-accent" />
          </div>

          {/* Floating Telemetry Readout Pill with Pointer Notch */}
          <div className="absolute right-8 top-1/2 -translate-y-1/2 flex items-center gap-1.5 font-mono text-[10px] bg-[#07080d]/95 border border-white/15 px-2.5 py-0.5 rounded-md text-foreground whitespace-nowrap shadow-2xl pointer-events-none select-none backdrop-blur-xl">
            <span ref={pctRef} className="text-accent font-bold">
              0%
            </span>
            <span className="text-white/20">//</span>
            <span ref={sectionRef} className="text-foreground/80 max-w-[130px] truncate text-[0.72rem]">
              {waypoints[0]?.label || "NAV"}
            </span>

            {/* Micro Caret pointing right to reticle */}
            <span className="absolute -right-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[#07080d] border-r border-t border-white/15" />
          </div>
        </div>
      </div>
    </aside>
  );
}
