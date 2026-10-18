"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/lib/data";

export function Header() {
  const pathname = usePathname();
  return (
    <header className="fixed top-0 left-0 right-0 z-40">
      <div className="flex items-center justify-between px-6 md:px-10 py-5">
        <Link href="/" className="text-[1.1rem] font-bold uppercase sweep">
          {profile.alias}
        </Link>
        <nav className="flex items-center gap-7">
          {[
            { label: "Work", href: "/work" },
            { label: "About", href: "/about" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative text-[0.85rem] font-semibold transition-colors ${
                pathname.startsWith(item.href)
                  ? "text-foreground"
                  : "text-muted hover:text-foreground sweep"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="pill !py-1.5 !px-4 !text-[0.8rem]"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
