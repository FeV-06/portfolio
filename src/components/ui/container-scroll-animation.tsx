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
    // Symmetrical Navbar Visibility:
    // Entry: hides when container top is ~80px below navbar, about to hit it (latest >= 0.20)
    // Exit: reveals when container has finished RainTrace and zoomed out into card (latest >= 0.95)
    const inProjectsStage = latest >= 0.20 && latest <= 0.95;
    setIsProjectsStageActive(inProjectsStage);

    // Locked full-screen stage between 24% and 78%
    const locked = latest >= 0.24 && latest <= 0.78;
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

  // Phase 1 (0.00..0.24): Rising Entry Tilt & Zoom In (20deg -> 0deg, scale 0.84 -> 1.0)
  // Phase 2 (0.24..0.78): Locked 100% Full-Screen Stage (0deg, scale 1.0)
  // Phase 3 (0.78..0.98): In-View Exit Tilt & Zoom Out (0deg -> -16deg, scale 1.0 -> 0.84)
  const rotateX = useTransform(
    scrollYProgress,
    [0, 0.24, 0.78, 0.98],
    isMobile ? [12, 0, 0, -10] : [20, 0, 0, -16]
  );

  const scale = useTransform(
    scrollYProgress,
    [0, 0.24, 0.78, 0.98],
    isMobile ? [0.90, 1, 1, 0.90] : [0.84, 1, 1, 0.84]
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
