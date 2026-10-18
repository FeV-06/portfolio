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
 * Studio Mirage-style Work Index with dynamic cursor-bound preview card
 * and sibling row dimming on hover.
 */
export function WorkList({ items }: { items: Project[] }) {
  const [active, setActive] = useState<Project | null>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 320, damping: 30, mass: 0.5 });
  const sy = useSpring(my, { stiffness: 320, damping: 30, mass: 0.5 });

  return (
    <div
      onMouseMove={(e) => {
        mx.set(e.clientX);
        my.set(e.clientY);
      }}
      onMouseLeave={() => setActive(null)}
      className="relative"
    >
      <ul className="divide-y divide-hairline border-t border-hairline">
        {items.map((project) => {
          const isCurrentActive = active?.slug === project.slug;
          const isOtherActive = active !== null && !isCurrentActive;

          return (
            <li
              key={project.slug}
              onMouseEnter={() => setActive(project)}
              className={`transition-opacity duration-300 ${
                isOtherActive ? "opacity-25" : "opacity-100"
              }`}
            >
              <Link
                href={`/work/${project.slug}`}
                className="group flex flex-col md:flex-row md:items-center justify-between gap-4 py-7 md:py-8"
              >
                <div className="flex items-baseline gap-5">
                  <span className="label-caps font-mono">{project.year}</span>
                  <h3 className="text-[1.1rem] md:text-[1.25rem] font-semibold text-muted group-hover:text-foreground transition-colors duration-200">
                    {project.name}
                  </h3>
                  <span className="hidden md:inline text-faint text-[0.85rem] font-mono">
                    {project.category}
                  </span>
                </div>

                <div className="flex flex-wrap md:justify-end gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="tag"
                      style={{
                        borderColor: `rgba(${project.accent.r}, ${project.accent.g}, ${project.accent.b}, 0.3)`,
                        color: `rgb(${project.accent.r}, ${project.accent.g}, ${project.accent.b})`,
                        background: `rgba(${project.accent.r}, ${project.accent.g}, ${project.accent.b}, 0.06)`,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                  <span className="hidden group-hover:inline-block text-foreground ml-2">
                    ↗
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Cursor-bound floating preview card */}
      <AnimatePresence>
        {active && (
          <motion.div
            key={active.slug}
            initial={{ opacity: 0, scale: 0.92, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 10 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ left: sx, top: sy }}
            className="pointer-events-none fixed z-50 hidden lg:block w-[340px] -translate-y-1/2 ml-8"
          >
            <div className="relative rounded-xl border border-hairline bg-[#09090c]/95 backdrop-blur-xl p-3 flex flex-col justify-between overflow-hidden shadow-2xl">
              {/* Project preview image thumbnail */}
              <div className="relative w-full h-[155px] rounded-lg overflow-hidden border border-white/10 bg-black mb-3">
                <img
                  src={active.image}
                  alt={active.name}
                  className="w-full h-full object-cover object-top opacity-90"
                />
                <div
                  className="absolute inset-0 pointer-events-none opacity-20"
                  style={{
                    background: `linear-gradient(to top, rgba(${active.accent.r}, ${active.accent.g}, ${active.accent.b}, 0.4), transparent)`,
                  }}
                />
              </div>

              {/* Card Meta */}
              <div className="relative z-10 px-1 pb-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-[0.95rem] text-foreground tracking-tight">
                    {active.name}
                  </span>
                  <span className="label-caps font-mono">{active.year}</span>
                </div>
                <p className="text-muted text-[0.74rem] line-clamp-2 leading-relaxed">
                  {active.short}
                </p>
                <div className="flex items-center justify-between border-t border-hairline/80 mt-2.5 pt-2 text-[0.7rem] font-mono text-faint">
                  <span>{active.stack[0]}</span>
                  <span className="text-accent">OPEN BLUEPRINT ↗</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
