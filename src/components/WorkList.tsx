"use client";

import Link from "next/link";
import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import type { Project } from "@/lib/data";

/**
 * Mirage's signature touch: a floating preview card tracks the cursor
 * while hovering project rows. CSS-composed (no images) — accent glow,
 * grid lines, project stamp.
 */
export function WorkList({ items }: { items: Project[] }) {
  const [active, setActive] = useState<Project | null>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 300, damping: 32, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 300, damping: 32, mass: 0.6 });

  return (
    <div
      onMouseMove={(e) => {
        mx.set(e.clientX);
        my.set(e.clientY);
      }}
      onMouseLeave={() => setActive(null)}
    >
      <ul className="divide-y divide-hairline border-t border-hairline">
        {items.map((project) => (
          <li
            key={project.slug}
            onMouseEnter={() => setActive(project)}
          >
            <Link
              href={`/work/${project.slug}`}
              className="group flex flex-col md:flex-row md:items-center justify-between gap-4 py-7 md:py-8"
            >
              <div className="flex items-baseline gap-5">
                <span className="label-caps">{project.year}</span>
                <h3 className="text-[1.05rem] md:text-[1.15rem] font-semibold text-muted group-hover:text-foreground transition-colors duration-300">
                  {project.name}
                </h3>
                <span className="hidden md:inline text-faint text-[0.85rem]">
                  {project.category}
                </span>
              </div>

              <div className="flex flex-wrap md:justify-end gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="tag"
                    style={{
                      borderColor: `rgba(${project.accent.r}, ${project.accent.g}, ${project.accent.b}, 0.45)`,
                      color: `rgb(${project.accent.r}, ${project.accent.g}, ${project.accent.b})`,
                      background: `rgba(${project.accent.r}, ${project.accent.g}, ${project.accent.b}, 0.10)`,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {/* cursor-tracked preview — desktop only */}
      <AnimatePresence>
        {active && (
          <motion.div
            key={active.slug}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{ left: sx, top: sy }}
            className="pointer-events-none fixed z-40 hidden md:block w-[280px] -translate-y-1/2 ml-7"
          >
            <div className="visual h-[180px]">
              <div className="grid-lines" />
              <div
                className="glow"
                style={{
                  width: "60%",
                  height: "80%",
                  left: "20%",
                  bottom: "-30%",
                  background: `radial-gradient(closest-side, rgba(${active.accent.r}, ${active.accent.g}, ${active.accent.b}, 0.5), transparent)`,
                }}
              />
              <div className="absolute inset-0 flex flex-col justify-between p-4">
                <div className="flex items-center justify-between">
                  <span className="label-caps">{active.year}</span>
                  <span className="label-caps">↗</span>
                </div>
                <div>
                  <p className="font-bold text-sm text-foreground">
                    {active.name}
                  </p>
                  <p className="text-faint text-[0.72rem] mt-0.5">
                    {active.category}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
