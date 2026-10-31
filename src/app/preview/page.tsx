import Link from "next/link";

export default function PreviewHubPage() {
  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-[#050505] text-foreground px-6 md:px-12 pt-32 pb-24">
      <div className="max-w-4xl mx-auto space-y-12">
        <div>
          <span className="label-caps font-mono text-accent">PROTOTYPE SHOWCASE SUITE</span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight mt-2">
            Project Card Architecture Previews
          </h1>
          <p className="text-muted text-base mt-4 leading-relaxed">
            We built full interactive prototypes for each brainstormed option using our real portfolio data, high-res HUD artworks, and SVG blueprints. Test each option live to evaluate how it feels on your display.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Option A Card */}
          <Link
            href="/preview/option-a"
            className="group rounded-2xl border border-white/10 hover:border-accent/60 bg-[#08080c] p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
          >
            <div>
              <span className="text-xs font-mono text-accent block mb-2 font-bold">OPTION A</span>
              <h2 className="text-xl font-bold tracking-tight text-foreground group-hover:text-accent transition-colors">
                100vh Cinematic Stages
              </h2>
              <p className="text-muted text-xs leading-relaxed mt-3">
                Full-bleed chapters where each project claims 100% of the viewport. Natural vertical pacing with tabbed media bays (HUD, SVG Blueprint, Live Logs).
              </p>
            </div>
            <div className="pt-6 border-t border-hairline mt-6 flex justify-between items-center text-xs font-mono text-faint group-hover:text-foreground">
              <span>Scroll-Driven Chapters</span>
              <span>Launch ↗</span>
            </div>
          </Link>

          {/* Option B Card */}
          <Link
            href="/preview/option-b"
            className="group rounded-2xl border border-white/10 hover:border-accent/60 bg-[#08080c] p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
          >
            <div>
              <span className="text-xs font-mono text-accent block mb-2 font-bold">OPTION B</span>
              <h2 className="text-xl font-bold tracking-tight text-foreground group-hover:text-accent transition-colors">
                Sticky Scrubbing Deck
              </h2>
              <p className="text-muted text-xs leading-relaxed mt-3">
                One pinned 100vh stage that locks on screen while continuous scrolling scrubs between all 4 systems in place with progress elevator rails.
              </p>
            </div>
            <div className="pt-6 border-t border-hairline mt-6 flex justify-between items-center text-xs font-mono text-faint group-hover:text-foreground">
              <span>Pinned In-Place Deck</span>
              <span>Launch ↗</span>
            </div>
          </Link>

          {/* Option C Card */}
          <Link
            href="/preview/option-c"
            className="group rounded-2xl border border-white/10 hover:border-accent/60 bg-[#08080c] p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
          >
            <div>
              <span className="text-xs font-mono text-accent block mb-2 font-bold">OPTION C</span>
              <h2 className="text-xl font-bold tracking-tight text-foreground group-hover:text-accent transition-colors">
                Expandable Dossier Bay
              </h2>
              <p className="text-muted text-xs leading-relaxed mt-3">
                Edge-to-edge 90vh fluid workstation with expandable accordion technical dossiers (Challenge, Approach, Outcome) and dual media views.
              </p>
            </div>
            <div className="pt-6 border-t border-hairline mt-6 flex justify-between items-center text-xs font-mono text-faint group-hover:text-foreground">
              <span>Accordion Workstation</span>
              <span>Launch ↗</span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
