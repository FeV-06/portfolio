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
    offset: ["start end", "end start"],
  });

  // Track stage active state to smoothly slide the navbar up & down
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // Symmetrical Navbar Visibility:
    // Entry: hides when container top is ~80px below navbar, about to hit it (latest >= 0.18)
    // Exit: reveals when container has tilted and cleared the top (latest >= 0.94)
    const inProjectsStage = latest >= 0.18 && latest <= 0.94;
    setIsProjectsStageActive(inProjectsStage);

    // Locked full-screen stage between 20% and 80%
    const locked = latest >= 0.20 && latest <= 0.80;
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

  // Phase 1 (0.00..0.20): Symmetrical Entry Tilt & Zoom In (20deg -> 0deg, scale 0.84 -> 1.0)
  // Phase 2 (0.20..0.80): Locked 100% Full-Screen Stage (0deg, scale 1.0)
  // Phase 3 (0.80..1.00): Symmetrical Exit Tilt & Zoom Out (0deg -> -20deg, scale 1.0 -> 0.84)
  const rotateX = useTransform(
    scrollYProgress,
    [0, 0.20, 0.80, 1],
    isMobile ? [12, 0, 0, -12] : [20, 0, 0, -20]
  );

  const scale = useTransform(
    scrollYProgress,
    [0, 0.20, 0.80, 1],
    isMobile ? [0.90, 1, 1, 0.90] : [0.84, 1, 1, 0.84]
  );

  const borderRadius = useTransform(
    scrollYProgress,
    [0, 0.20, 0.80, 1],
    ["32px", "0px", "0px", "32px"]
  );

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.08, 0.92, 1],
    [0.75, 1, 1, 0.75]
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
