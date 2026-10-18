"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "@/lib/data";

export function FeaturedShowcase({ projects }: { projects: Project[] }) {
  const [index, setIndex] = useState(0);
  const current = projects[index];

  const nextProject = () => {
    setIndex((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <section className="relative px-6 md:px-10 py-16 border-t border-hairline overflow-hidden">
      {/* Section Header */}
      <div className="flex items-baseline justify-between pb-8">
        <div className="flex items-center gap-4">
          <span className="label-caps font-mono">0{index + 1} / 0{projects.length}</span>
          <h2 className="text-[1.35rem] md:text-[1.65rem] font-bold">Featured Showcase</h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={prevProject}
            className="pill-ghost !py-1 !px-3 hover:border-white/40 transition-colors cursor-pointer"
            aria-label="Previous project"
          >
            ← PREV
          </button>
          <button
            onClick={nextProject}
            className="pill-ghost !py-1 !px-3 hover:border-white/40 transition-colors cursor-pointer"
            aria-label="Next project"
          >
            NEXT →
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.slug}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white/[0.015] border border-hairline rounded-2xl p-6 md:p-10"
        >
          {/* Left Column: Narrative Metadata */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="label-caps">{current.year}</span>
                <span className="text-faint text-[0.8rem]">•</span>
                <span className="text-faint text-[0.8rem] font-mono">{current.category}</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
                {current.name}
              </h3>
              <p className="text-muted text-[0.95rem] leading-relaxed mb-6">
                {current.short}
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {current.tags.map((tag) => (
                <span
                  key={tag}
                  className="tag"
                  style={{
                    borderColor: `rgba(${current.accent.r}, ${current.accent.g}, ${current.accent.b}, 0.35)`,
                    color: `rgb(${current.accent.r}, ${current.accent.g}, ${current.accent.b})`,
                    background: `rgba(${current.accent.r}, ${current.accent.g}, ${current.accent.b}, 0.08)`,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex items-center gap-4 pt-2">
              <Link
                href={`/work/${current.slug}`}
                className="pill !text-[0.84rem]"
              >
                Case study →
              </Link>
              {current.link && (
                <a
                  href={current.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.85rem] font-semibold text-muted hover:text-foreground sweep"
                >
                  Live preview ↗
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Interactive System Canvas */}
          <div className="lg:col-span-7 h-[280px] md:h-[340px] rounded-xl border border-hairline bg-[#070709] relative overflow-hidden flex flex-col justify-between p-6">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />

            {/* Accent Ambient Glow */}
            <div
              className="absolute pointer-events-none rounded-full blur-[80px] opacity-25"
              style={{
                width: "280px",
                height: "280px",
                right: "-40px",
                bottom: "-40px",
                background: `rgb(${current.accent.r}, ${current.accent.g}, ${current.accent.b})`,
              }}
            />

            {/* Top Bar Status */}
            <div className="relative z-10 flex items-center justify-between text-xs font-mono text-faint border-b border-hairline pb-3">
              <span className="flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-full animate-ping"
                  style={{ background: `rgb(${current.accent.r}, ${current.accent.g}, ${current.accent.b})` }}
                />
                PROTOCOL ACTIVE // {current.slug.toUpperCase()}
              </span>
              <span>ROLE: {current.role}</span>
            </div>

            {/* Center Dynamic HUD Graphics */}
            <div className="relative z-10 flex-1 flex items-center justify-center py-4">
              {current.slug === "blechat" && (
                <div className="w-full flex items-center justify-around px-4">
                  {[
                    { id: "NODE_01", label: "Origin (BLE)", ping: "2ms" },
                    { id: "RELAY_02", label: "Multi-Hop", ping: "8ms" },
                    { id: "TARGET_03", label: "Peer (AES-256)", ping: "14ms" },
                  ].map((node, i) => (
                    <div key={node.id} className="flex items-center gap-3">
                      <div className="p-3 rounded-lg border border-hairline bg-black/40 backdrop-blur-sm text-center">
                        <div className="text-[0.75rem] font-mono font-bold text-foreground">{node.id}</div>
                        <div className="text-[0.68rem] text-faint mt-1">{node.label}</div>
                        <div className="text-[0.65rem] font-mono text-accent mt-0.5">{node.ping}</div>
                      </div>
                      {i < 2 && (
                        <div className="flex items-center gap-1 text-faint">
                          <span className="w-6 h-[1px] bg-accent/40" />
                          <span className="text-[0.65rem] font-mono text-accent">➔</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {current.slug === "theblackbox" && (
                <div className="grid grid-cols-3 gap-3 w-full max-w-md">
                  {[
                    { title: "CALENDAR", tag: "Google API", status: "SYNCED" },
                    { title: "JSON_INSP", tag: "REST Inspector", status: "READY" },
                    { title: "LOCAL_CRDT", tag: "Zero-Cloud", status: "0 CONFLICT" },
                  ].map((w) => (
                    <div key={w.title} className="p-3 rounded-lg border border-hairline bg-black/40 text-left">
                      <div className="text-[0.72rem] font-mono font-bold text-foreground">{w.title}</div>
                      <div className="text-[0.65rem] text-faint mt-1">{w.tag}</div>
                      <div className="text-[0.62rem] font-mono text-accent mt-2">{w.status}</div>
                    </div>
                  ))}
                </div>
              )}

              {current.slug === "smart-attendance" && (
                <div className="flex items-center justify-center gap-8 w-full">
                  <div className="relative w-28 h-28 rounded-full border border-hairline flex items-center justify-center">
                    <div className="absolute inset-2 rounded-full border border-dashed border-accent/40 animate-spin" style={{ animationDuration: "12s" }} />
                    <div className="text-center font-mono text-[0.7rem]">
                      <div className="text-accent font-bold">GEO-LOCK</div>
                      <div className="text-faint text-[0.62rem]">VALIDATED</div>
                    </div>
                  </div>
                  <div className="space-y-2 text-left font-mono text-xs">
                    <div className="text-foreground flex items-center gap-2">
                      <span className="text-accent">✓</span> QR Nonce: <span className="text-faint">SHA-256 (10s)</span>
                    </div>
                    <div className="text-foreground flex items-center gap-2">
                      <span className="text-accent">✓</span> Perimeter: <span className="text-faint">Within 25m</span>
                    </div>
                    <div className="text-foreground flex items-center gap-2">
                      <span className="text-accent">✓</span> Signature: <span className="text-faint">Hardware Bound</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Stack Badges */}
            <div className="relative z-10 flex items-center justify-between text-xs font-mono text-faint border-t border-hairline pt-3">
              <span className="truncate">STACK: {current.stack.join(" • ")}</span>
              <span className="hidden sm:inline">OFFLINE-FIRST ARCHITECTURE</span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
