"use client";

import { useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { AnimatePresence, motion } from "framer-motion";
import { profile, projects, archive } from "@/lib/data";
import { usePortfolioStore } from "@/lib/store";

export function CommandPalette() {
  const open = usePortfolioStore((s) => s.commandPaletteOpen);
  const setOpen = usePortfolioStore((s) => s.setCommandPaletteOpen);
  const toggleOpen = usePortfolioStore((s) => s.toggleCommandPalette);
  const router = useRouter();

  // Toggle on ⌘K, Ctrl+K, or /
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const isInput =
        document.activeElement instanceof HTMLInputElement ||
        document.activeElement instanceof HTMLTextAreaElement;

      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !isInput)) {
        e.preventDefault();
        toggleOpen();
      }
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const navigate = useCallback(
    (href: string) => {
      setOpen(false);
      if (href.startsWith("http") || href.startsWith("mailto:")) {
        window.open(href, "_blank", "noopener,noreferrer");
      } else {
        router.push(href);
      }
    },
    [router]
  );

  return (
    <>
      {/* Header quick-trigger micro button */}
      <button
        onClick={() => setOpen(true)}
        className="hidden lg:inline-flex min-h-11 items-center gap-2 px-2.5 py-1 rounded-full border border-hairline bg-white/[0.02] text-faint hover:text-foreground hover:border-white/20 text-xs font-mono transition-colors cursor-pointer select-none"
        aria-label="Open command palette"
      >
        <span>Search</span>
        <kbd className="text-[10px] bg-white/[0.06] text-muted px-1.5 py-0.5 rounded border border-white/10">
          ⌘K
        </kbd>
      </button>

      {/* Palette Modal */}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[100] flex items-start justify-center pt-24 md:pt-32 px-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Dialog Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-xl rounded-2xl border border-white/15 bg-[#09090d]/95 backdrop-blur-2xl shadow-2xl overflow-hidden z-10"
            >
              <Command
                label="Command Menu"
                className="flex flex-col w-full text-foreground font-sans"
              >
                {/* Search Input */}
                <div className="flex items-center px-4 border-b border-hairline">
                  <span className="text-faint font-mono text-xs mr-3 select-none">
                    &gt;
                  </span>
                  <Command.Input
                    placeholder="Search projects, routes, blueprints..."
                    className="w-full bg-transparent py-4 text-sm text-foreground placeholder:text-faint outline-none font-medium"
                    autoFocus
                  />
                  <kbd
                    onClick={() => setOpen(false)}
                    className="text-[10px] font-mono text-faint bg-white/[0.04] px-1.5 py-0.5 rounded border border-white/10 cursor-pointer hover:text-foreground"
                  >
                    ESC
                  </kbd>
                </div>

                {/* Results List */}
                <Command.List className="max-h-[360px] overflow-y-auto p-2 divide-y divide-hairline/40">
                  <Command.Empty className="py-8 text-center text-xs font-mono text-faint">
                    No matching blueprint or route found.
                  </Command.Empty>

                  {/* Navigation Group */}
                  <Command.Group
                    heading="Navigation"
                    className="py-1 text-[10px] font-mono uppercase text-faint tracking-normal px-2 [&_[cmdk-group-heading]]:py-1.5"
                  >
                    {[
                      { label: "Home / 3D Canvas", href: "/", desc: "Hero & Featured systems" },
                      { label: "Selected Works", href: "/work", desc: "Index of all blueprints" },
                      { label: "About / Experience", href: "/about", desc: "Education & Hackathons" },
                    ].map((item) => (
                      <Command.Item
                        key={item.href}
                        value={`${item.label} ${item.desc}`}
                        onSelect={() => navigate(item.href)}
                        className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm text-muted cursor-pointer transition-colors aria-selected:bg-white/[0.06] aria-selected:text-foreground"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-faint font-mono text-xs">/</span>
                          <span className="font-medium text-foreground">{item.label}</span>
                        </div>
                        <span className="text-xs text-faint font-mono hidden sm:inline">
                          {item.desc}
                        </span>
                      </Command.Item>
                    ))}
                  </Command.Group>

                  {/* Featured Projects Group */}
                  <Command.Group
                    heading="Featured Case Studies"
                    className="py-1 text-[10px] font-mono uppercase text-faint tracking-normal px-2 [&_[cmdk-group-heading]]:py-1.5"
                  >
                    {projects.map((p) => (
                      <Command.Item
                        key={p.slug}
                        value={`${p.name} ${p.short} ${p.tags.join(" ")} ${p.category}`}
                        onSelect={() => navigate(`/work/${p.slug}`)}
                        className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm text-muted cursor-pointer transition-colors aria-selected:bg-white/[0.06] aria-selected:text-foreground"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ background: `rgb(${p.accent.r}, ${p.accent.g}, ${p.accent.b})` }}
                          />
                          <div className="flex flex-col">
                            <span className="font-semibold text-foreground text-xs sm:text-sm">
                              {p.name}
                            </span>
                            <span className="text-[11px] text-faint line-clamp-1 hidden sm:inline">
                              {p.short}
                            </span>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono text-faint shrink-0 ml-2">
                          {p.year}
                        </span>
                      </Command.Item>
                    ))}
                  </Command.Group>

                  {/* Earlier Work Group */}
                  <Command.Group
                    heading="Earlier Systems Archive"
                    className="py-1 text-[10px] font-mono uppercase text-faint tracking-normal px-2 [&_[cmdk-group-heading]]:py-1.5"
                  >
                    {archive.map((p) => (
                      <Command.Item
                        key={p.slug}
                        value={`${p.name} ${p.short} ${p.tags.join(" ")} ${p.category}`}
                        onSelect={() => navigate(`/work/${p.slug}`)}
                        className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm text-muted cursor-pointer transition-colors aria-selected:bg-white/[0.06] aria-selected:text-foreground"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-1.5 h-1.5 rounded-full bg-white/20 shrink-0" />
                          <span className="font-medium text-muted hover:text-foreground text-xs sm:text-sm">
                            {p.name}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-faint">
                          {p.category}
                        </span>
                      </Command.Item>
                    ))}
                  </Command.Group>

                  {/* Connect / External */}
                  <Command.Group
                    heading="Links & Direct Channels"
                    className="py-1 text-[10px] font-mono uppercase text-faint tracking-normal px-2 [&_[cmdk-group-heading]]:py-1.5"
                  >
                    {[
                      { label: "Download Resume (.pdf)", href: "/Gourish_Julka_Resume.pdf", tag: "Verified 2026 PDF" },
                      { label: "Email (Direct)", href: `mailto:${profile.email}`, tag: profile.email },
                      { label: "GitHub Profile", href: profile.github, tag: "github.com/FeV-06" },
                      { label: "LinkedIn", href: profile.linkedin, tag: "linkedin.com/in/fev" },
                      { label: "X / Twitter", href: profile.x, tag: "@FeV_06" },
                    ].map((item) => (
                      <Command.Item
                        key={item.href}
                        value={`${item.label} ${item.tag}`}
                        onSelect={() => navigate(item.href)}
                        className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm text-muted cursor-pointer transition-colors aria-selected:bg-white/[0.06] aria-selected:text-foreground"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-faint font-mono text-xs">↗</span>
                          <span className="font-medium text-foreground text-xs sm:text-sm">
                            {item.label}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono text-faint">
                          {item.tag}
                        </span>
                      </Command.Item>
                    ))}
                  </Command.Group>
                </Command.List>

                {/* Footer Micro-Hints */}
                <div className="flex items-center justify-between px-4 py-2 border-t border-hairline/60 bg-black/40 text-[10px] font-mono text-faint">
                  <span>Navigation: ↑ ↓ Enter</span>
                  <span>Close: ESC</span>
                </div>
              </Command>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
