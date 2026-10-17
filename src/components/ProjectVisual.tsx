"use client";

import { motion } from "framer-motion";
import type { Project } from "@/lib/data";

/**
 * CSS-composed visual panel per project — abstract, no screenshots needed.
 * Each project gets a distinct accent glow over a shared grid language.
 */
export function ProjectVisual({ project, wide = false, bare = false }: { project: Project; wide?: boolean; bare?: boolean }) {
  const a = project.accent;
  const rgb = `${a.r}, ${a.g}, ${a.b}`;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`visual ${wide ? "h-[240px] md:h-[380px]" : "h-[200px]"}`}
    >
      <div className="grid-lines" />
      <div
        className="glow"
        style={{
          width: "55%",
          height: "75%",
          left: "10%",
          bottom: "-25%",
          background: `radial-gradient(closest-side, rgba(${rgb}, 0.55), transparent)`,
        }}
      />
      <div
        className="glow"
        style={{
          width: "35%",
          height: "55%",
          right: "5%",
          top: "-15%",
          background: `radial-gradient(closest-side, rgba(${rgb}, 0.3), transparent)`,
        }}
      />
      {/* abstract motif: stacked bars = signals/layers */}
      <div className="absolute inset-0 flex items-end justify-center gap-1.5 pb-10 md:pb-16 px-8">
        {Array.from({ length: 12 }).map((_, i) => {
          const h = 18 + ((i * 37 + project.slug.length * 13) % 60);
          return (
            <div
              key={i}
              className="w-1.5 md:w-2 rounded-t-sm"
              style={{
                height: `${h}%`,
                background: `linear-gradient(to top, rgba(${rgb}, 0.55), rgba(${rgb}, 0.05))`,
              }}
            />
          );
        })}
      </div>
      {!bare && <div className="absolute top-4 left-4 label !text-[0.55rem]">{project.category}</div>}
      {!bare && <div className="absolute bottom-4 right-4 label !text-[0.55rem]">{project.year}</div>}
    </motion.div>
  );
}
