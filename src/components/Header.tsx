"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/lib/data";
import { AudioPlayer } from "@/components/AudioPlayer";
import { CommandPalette } from "@/components/CommandPalette";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/70 backdrop-blur-md border-b border-hairline/60">
      <div className="flex items-center justify-between px-6 md:px-10 py-4">
        {/* Logo and Micro Coordinates */}
        <div className="flex items-center gap-3">
          <Link href="/" className="text-[1.15rem] font-bold tracking-tight uppercase hover:text-white transition-colors">
            {profile.alias}
          </Link>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[0.68rem] font-mono text-emerald-400/90 px-2.5 py-0.5 rounded-full border border-emerald-500/20 bg-emerald-500/[0.04]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            NODE ONLINE
          </span>
        </div>

        {/* Navigation, Audio & External CTA */}
        <nav className="flex items-center gap-5 md:gap-7">
          <div className="flex items-center gap-6">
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

          {/* High-contrast Pill CTA */}
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="pill !py-1.5 !px-4 !text-[0.8rem]"
          >
            GitHub ↗
          </a>
        </nav>
      </div>
    </header>
  );
}
