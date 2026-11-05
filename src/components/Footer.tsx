import Link from "next/link";
import { profile } from "@/lib/data";

export function Footer({ next }: { next?: { label: string; href: string } }) {
  return (
    <footer id="footer" data-label="STATION OFFLINE" className="border-t border-hairline mt-24">
      {/* page-to-page transition — "You are one click away" */}
      {next && (
        <Link
          href={next.href}
          className="group block px-6 md:px-10 py-16 md:py-24 border-b border-hairline"
        >
          <p className="label mb-3">Next page</p>
          <div className="flex items-baseline gap-4 flex-wrap">
            <h3 className="text-2xl md:text-4xl font-bold group-hover:translate-x-2 transition-transform duration-500">
              {next.label}
            </h3>
            <span className="text-faint text-lg md:text-xl">→</span>
          </div>
          <p className="text-muted text-sm mt-3">You are one click away</p>
        </Link>
      )}

      <div className="px-6 md:px-10 py-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <p className="text-xl md:text-2xl font-bold">Let&apos;s build something.</p>
          <p className="text-muted text-sm mt-2">
            Open to collaboration, hackathons, and interesting systems problems.
          </p>
        </div>
        <div className="flex flex-wrap gap-6 text-sm font-medium">
          <a href={`mailto:${profile.email}`} className="text-muted hover:text-foreground sweep">
            Email
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-foreground sweep">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-foreground sweep">
            LinkedIn
          </a>
          <a href={profile.x} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-foreground sweep">
            X / Twitter
          </a>
          <Link href="/about" className="text-muted hover:text-foreground sweep">
            About
          </Link>
        </div>
      </div>
      <div className="px-6 md:px-10 pb-8 flex justify-between items-center">
        <p className="label-caps">© 2026 {profile.name}</p>
        <p className="label-caps">{profile.location}</p>
      </div>
    </footer>
  );
}
