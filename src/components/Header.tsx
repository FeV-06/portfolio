"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { profile } from "@/lib/data";
import { AudioPlayer } from "@/components/AudioPlayer";
import { CommandPalette } from "@/components/CommandPalette";
import { usePortfolioStore } from "@/lib/store";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();

  const pushHistory = usePortfolioStore((s) => s.pushHistory);
  const popHistory = usePortfolioStore((s) => s.popHistory);
  const history = usePortfolioStore((s) => s.history);
  const isProjectsStageActive = usePortfolioStore((s) => s.isProjectsStageActive);

  const [isTopHovered, setIsTopHovered] = useState(false);

  // Track page visits in Zustand history
  useEffect(() => {
    if (pathname) {
      pushHistory(pathname);
    }
  }, [pathname, pushHistory]);

  const handleBack = () => {
    const prev = popHistory();
    if (prev && prev !== pathname) {
      router.push(prev);
    } else if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  const isHome = pathname === "/";
  const hasHistory = history.length > 1;
  const isHidden = isProjectsStageActive && !isTopHovered;

  return (
    <>
      {/* Top Hover Detection Strip: low-width horizontal strip at the top to reveal navbar */}
      {isProjectsStageActive && (
        <div
          onMouseEnter={() => setIsTopHovered(true)}
          className="fixed top-0 left-1/2 -translate-x-1/2 w-64 md:w-96 h-3.5 z-[60] cursor-pointer"
          title="Hover to reveal navigation"
        />
      )}

      <header
        onMouseEnter={() => setIsTopHovered(true)}
        onMouseLeave={() => setIsTopHovered(false)}
        className={`fixed top-0 left-0 right-0 z-50 bg-[#050505]/85 backdrop-blur-md border-b border-hairline/60 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isHidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
      <div className="relative flex items-center justify-between px-6 md:px-10 py-4 w-full">
        {/* Left: Back Button (Subpages) / GitHub Pill (Home Only) */}
        <div className="flex items-center gap-3 min-w-[120px]">
          {!isHome ? (
            <button
              onClick={handleBack}
              className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/15 bg-white/[0.03] text-foreground hover:bg-white/[0.08] hover:border-white/30 text-xs font-mono transition-all duration-200 select-none cursor-pointer shadow-sm"
              aria-label="Go back to previous page"
              title="Return to previous page"
            >
              <span className="transition-transform duration-200 group-hover:-translate-x-0.5 text-sm">
                ←
              </span>
              <span className="font-medium tracking-wide">Back</span>
            </button>
          ) : (
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex pill !py-1.5 !px-3.5 !text-[0.8rem]"
            >
              GitHub ↗
            </a>
          )}
        </div>

        {/* Center: FEV Wordmark (Mathematically Centered on desktop, hidden if colliding on small viewports) */}
        <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 select-none pointer-events-auto">
          <Link
            href="/"
            className="text-[1.2rem] font-bold tracking-tight uppercase text-foreground/90 hover:text-white transition-colors"
          >
            {profile.alias}
          </Link>
        </div>

        {/* Right: Navigation, Command Palette, Audio & External CTA */}
        <nav className="flex items-center gap-4 md:gap-6 justify-end min-w-[120px]">
          <div className="hidden sm:flex items-center gap-5">
            {[
              { label: "Work", href: "/work" },
              { label: "About", href: "/about" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-[0.85rem] font-semibold transition-colors duration-200 ${
                  pathname.startsWith(item.href)
                    ? "text-foreground"
                    : "text-muted hover:text-foreground sweep"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* ⌘K Command Palette */}
          <CommandPalette />

          {/* Studio Mirage Ambient Audio Button */}
          <AudioPlayer />
        </nav>
      </div>
    </header>
    </>
  );
}
