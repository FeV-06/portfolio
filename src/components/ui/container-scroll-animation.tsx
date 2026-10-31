"use client";

import React, { useRef, useEffect, useState } from "react";
import { useScroll, useTransform, motion, MotionValue, useMotionValueEvent } from "framer-motion";
import { usePortfolioStore } from "@/lib/store";

interface ContainerScrollProps {
  titleComponent?: React.ReactNode;
  children: (props: {
    scrollYProgress: MotionValue<number>;
    isStageLocked: boolean;
  }) => React.ReactNode;
  className?: string;
}

export const ContainerScroll = ({
  titleComponent,
  children,
  className = "",
}: ContainerScrollProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isStageLocked, setIsStageLocked] = useState(false);

  const setIsProjectsStageActive = usePortfolioStore((s) => s.setIsProjectsStageActive);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  // Track stage active state to smoothly slide the navbar up & down
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // Navbar slide-up: triggers ONLY when container is about to hit the navbar (latest >= 0.21)
    // and returns when zooming out (latest <= 0.88)
    const inProjectsStage = latest >= 0.21 && latest <= 0.88;
    setIsProjectsStageActive(inProjectsStage);

    // Locked full-screen stage between 24% and 85%
    const locked = latest >= 0.24 && latest <= 0.85;
    if (locked !== isStageLocked) {
      setIsStageLocked(locked);
    }
  });

  // Unset on unmount
  useEffect(() => {
    return () => {
      setIsProjectsStageActive(false);
    };
  }, [setIsProjectsStageActive]);

  // Phase 1 (0.00..0.24): Rising Entry Tilt & Zoom In (20deg -> 0deg, 0.82 -> 1.0)
  // Phase 2 (0.24..0.85): Locked 100% Full-Screen Stage (0deg, scale 1.0)
  // Phase 3 (0.85..1.00): Exit Zoom Out & Tilt (1.0 -> 0.88, 0deg -> -8deg)
  const rotateX = useTransform(
    scrollYProgress,
    [0, 0.24, 0.85, 1],
    isMobile ? [12, 0, 0, -6] : [20, 0, 0, -8]
  );

  const scale = useTransform(
    scrollYProgress,
    [0, 0.24, 0.85, 1],
    isMobile ? [0.90, 1, 1, 0.92] : [0.82, 1, 1, 0.88]
  );

  const borderRadius = useTransform(
    scrollYProgress,
    [0, 0.24, 0.85, 1],
    ["32px", "0px", "0px", "28px"]
  );

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.05, 0.92, 1],
    [0.7, 1, 1, 0.8]
  );

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-[400vh] ${className}`}
    >
      {/* Sticky 100vh Full-Screen Stage */}
      <div
        className="sticky top-0 h-[100dvh] w-full flex items-center justify-center overflow-hidden"
        style={{ perspective: "1200px" }}
      >
        <motion.div
          style={{
            rotateX,
            scale,
            borderRadius,
            opacity,
            transformStyle: "preserve-3d",
          }}
          className="relative w-full h-full flex flex-col justify-between bg-[#050505] overflow-hidden shadow-2xl transition-shadow duration-300"
        >
          {titleComponent && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 pointer-events-none select-none">
              {titleComponent}
            </div>
          )}

          {/* Children receive the scroll progress and lock status */}
          {children({ scrollYProgress, isStageLocked })}
        </motion.div>
      </div>
    </div>
  );
};
