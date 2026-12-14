"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { profile } from "@/lib/data";
import { AudioPlayer } from "@/components/AudioPlayer";
import { CommandPalette } from "@/components/CommandPalette";
import { usePortfolioStore } from "@/lib/store";
import { useCompactExperience } from "@/lib/useCompactExperience";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const compact = useCompactExperience();
  const pushHistory = usePortfolioStore((s) => s.pushHistory);
  const popHistory = usePortfolioStore((s) => s.popHistory);
  const isProjectsStageActive = usePortfolioStore((s) => s.isProjectsStageActive);
  const [isTopHovered, setIsTopHovered] = useState(false);

  useEffect(() => {
    if (pathname) pushHistory(pathname);
  }, [pathname, pushHistory]);

  const handleBack = () => {
    const prev = popHistory();
    if (prev && prev !== pathname) router.push(prev);
    else if (window.history.length > 1) router.back();
    else router.push("/");
  };

  const isHome = pathname === "/";
  const isHidden = compact === false && isProjectsStageActive && !isTopHovered;
  const navItems = [{ label: "Work", href: "/work" }, { label: "About", href: "/about" }];

  return (
    <>
      {compact === false && isProjectsStageActive && (
        <div onMouseEnter={() => setIsTopHovered(true)} className="fixed top-0 left-1/2 z-[60] h-3.5 w-64 -translate-x-1/2 cursor-pointer md:w-96" title="Hover to reveal navigation" />
      )}
      <header
        onMouseEnter={() => setIsTopHovered(true)}
        onMouseLeave={() => setIsTopHovered(false)}
        className={`fixed inset-x-0 top-0 z-50 border-b border-hairline/60 bg-[#050505]/85 backdrop-blur-md transition-transform duration-300 ${isHidden ? "-translate-y-full" : "translate-y-0"}`}
      >
        <div className="relative flex h-16 w-full items-center justify-between gap-2 px-4 sm:px-6 md:px-10">
          <div className="flex shrink-0 items-center lg:min-w-[120px]">
            {!isHome ? (
              <button onClick={handleBack} aria-label="Go back to previous page" title="Return to previous page" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-3 font-mono text-xs text-foreground transition-colors hover:border-white/30 hover:bg-white/[0.08]">
                <span aria-hidden="true" className="text-sm">←</span><span>Back</span>
              </button>
            ) : (
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="pill min-h-11 !px-3 !text-xs sm:!px-3.5 sm:!text-[0.8rem]">GitHub ↗</a>
            )}
          </div>

          <Link href="/" className="absolute left-1/2 hidden -translate-x-1/2 text-[1.2rem] font-bold uppercase tracking-tight text-foreground/90 transition-colors hover:text-white xl:block">{profile.alias}</Link>

          <nav aria-label="Main navigation" className="flex min-w-0 items-center justify-end gap-2 sm:gap-4 lg:gap-6">
            <div className="flex items-center gap-1 sm:gap-3">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} aria-current={pathname.startsWith(item.href) ? "page" : undefined} className={`inline-flex min-h-11 items-center px-2 text-xs font-semibold transition-colors sm:text-sm ${pathname.startsWith(item.href) ? "text-foreground" : "text-muted hover:text-foreground"}`}>{item.label}</Link>
              ))}
            </div>
            <CommandPalette />
            <AudioPlayer />
          </nav>
        </div>
      </header>
    </>
  );
}
