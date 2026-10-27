import Link from "next/link";
import { projects, archive, sideProjects } from "@/lib/data";
import { Footer } from "@/components/Footer";
import { WorkList } from "@/components/WorkList";

export const metadata = {
  title: "Work — Gourish Julka",
};

export default function WorkPage() {
  return (
    <>
      <section className="px-6 md:px-10 pt-24 md:pt-28">
        <div className="flex items-baseline justify-between">
          <h1 className="text-[1.4rem] md:text-[1.75rem] font-bold">Selected projects</h1>
          <span className="pill-ghost !py-1.5 !px-3.5">2024 — 2026</span>
        </div>
        <p className="text-muted text-[0.9rem] mt-4 max-w-xl leading-relaxed">
          Systems I&apos;ve architected and shipped — agentic tool loops, local-first platforms,
          AST interpreters, and computer-vision environmental telemetry.
        </p>
      </section>

      {/* Featured Systems */}
      <section className="px-6 md:px-10 mt-12">
        <div className="pb-4">
          <span className="label-caps font-mono">FEATURED WORK</span>
        </div>
        <WorkList items={projects} />
      </section>

      {/* Earlier Systems Archive */}
      <section className="px-6 md:px-10 mt-20">
        <div className="pb-4">
          <span className="label-caps font-mono">EARLIER SYSTEMS ARCHIVE</span>
        </div>
        <WorkList items={archive} />
      </section>

      {/* Side Projects & Utilities */}
      <section className="px-6 md:px-10 mt-20 max-w-4xl">
        <div className="pb-4 border-b border-hairline flex items-baseline justify-between">
          <span className="label-caps font-mono">OTHER BUILDS &amp; EXPERIMENTS</span>
          <span className="text-faint text-xs font-mono">{sideProjects.length} REPOSITORIES</span>
        </div>
        <ul className="divide-y divide-hairline">
          {sideProjects.map((item) => (
            <li key={item.name} className="py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h3 className="font-semibold text-[0.95rem] text-foreground tracking-tight sm:w-48 shrink-0">
                {item.name}
              </h3>
              <p className="text-muted text-xs md:text-sm leading-relaxed flex-1">
                {item.note}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <Footer next={{ label: "About me", href: "/about" }} />
    </>
  );
}
