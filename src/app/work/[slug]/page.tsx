import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { allProjects } from "@/lib/data";
import { Footer } from "@/components/Footer";
import { ProjectDiagram } from "@/components/ProjectDiagram";
import { ProjectMediaLibrary } from "@/components/ProjectMediaLibrary";
import { CeVLandingPage } from "@/components/CeVLandingPage";

export function generateStaticParams() {
  return allProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = allProjects.find((p) => p.slug === slug);
  if (!project) return { title: "Project — Gourish Julka" };
  return {
    title: `${project.name} — Gourish Julka`,
    description: project.short,
  };
}

async function ProjectContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = allProjects.find((p) => p.slug === slug);
  if (!project) notFound();

  if (project.slug === "cev") {
    return <CeVLandingPage project={project} />;
  }

  const a = project.accent;
  const rgb = `${a.r}, ${a.g}, ${a.b}`;

  return (
    <>
      <div className="w-full max-w-[1720px] mx-auto px-6 sm:px-8 md:px-12 pt-10 md:pt-24 pb-20">
        {/* ── TOP BREADCRUMB & TAXONOMY HEADER ── */}
        <section className="mb-10 md:mb-14">
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-foreground-38 hover:text-foreground transition-colors mb-6 px-3 py-1.5 rounded-md border border-white/10 bg-white/[0.02] hover:border-white/20 group"
          >
            <span className="text-foreground-38 group-hover:text-accent transition-colors">INDEX //</span>
            <span className="text-foreground/80 font-semibold">{project.slug.toUpperCase()}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 mb-5">
            <span
              className="tag font-mono text-xs font-semibold"
              style={{
                borderColor: `rgba(${rgb}, 0.6)`,
                color: `rgb(${rgb})`,
                background: `rgba(${rgb}, 0.12)`,
              }}
            >
              {project.category}
            </span>
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="tag !text-foreground-58 font-mono text-xs"
                style={{ borderColor: "rgba(255, 255, 255, 0.12)" }}
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
            {project.name}
          </h1>
          <p className="text-foreground-58 text-base sm:text-lg max-w-4xl leading-relaxed mt-4 font-normal">
            {project.short}
          </p>
        </section>

        {/* ── OPTION A: ASYMMETRICAL SPLIT-STAGE DOSSIER ── */}
        <div className="flex flex-col lg:flex-row gap-8 xl:gap-12 items-start">
          
          {/* ── LEFT STICKY DOSSIER RAIL (340px - 380px) ── */}
          <aside className="w-full lg:w-[340px] xl:w-[380px] shrink-0 lg:sticky lg:top-24 self-start space-y-6">
            
            {/* System Specification Dossier Card */}
            <div className="rounded-2xl border border-white/10 bg-[#07080c] p-5 sm:p-6 shadow-xl space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="font-mono text-[11px] uppercase tracking-normal text-accent font-semibold">
                  {"//"} System Dossier
                </span>
                <span className="font-mono text-xs text-foreground-38">
                  {project.year}
                </span>
              </div>

              <div className="space-y-3.5 text-xs">
                <div className="flex items-baseline justify-between border-b border-dashed border-white/10 pb-2.5">
                  <span className="font-mono text-foreground-38">ROLE</span>
                  <span className="font-medium text-foreground text-right max-w-[210px]">
                    {project.role}
                  </span>
                </div>

                <div className="flex items-baseline justify-between border-b border-dashed border-white/10 pb-2.5">
                  <span className="font-mono text-foreground-38">CATEGORY</span>
                  <span className="font-medium text-foreground text-right">
                    {project.category}
                  </span>
                </div>

                <div className="space-y-2 pt-1 border-b border-dashed border-white/10 pb-3">
                  <span className="font-mono text-foreground-38 block">TECHNOLOGY STACK</span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/[0.04] border border-white/10 text-foreground/80"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex flex-col gap-2">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2 px-3 rounded-lg text-center font-mono text-xs font-semibold bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-foreground transition-all flex items-center justify-center gap-1.5 group"
                    >
                      <span>Live Platform</span>
                      <span className="text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">↗</span>
                    </a>
                  )}

                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2 px-3 rounded-lg text-center font-mono text-xs font-medium text-foreground-58 hover:text-foreground bg-transparent hover:bg-white/[0.04] border border-white/10 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <span>Source Repository ↗</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Verified Outcomes & Accolades Card */}
            <div
              className="rounded-2xl border p-5 sm:p-6 shadow-xl space-y-4"
              style={{
                borderColor: `rgba(${rgb}, 0.25)`,
                background: `linear-gradient(180deg, rgba(${rgb}, 0.05) 0%, rgba(7, 8, 12, 0.95) 100%)`,
              }}
            >
              <div className="flex items-center justify-between pb-2 border-b border-white/10">
                <span className="font-mono text-[11px] uppercase tracking-normal text-accent font-semibold flex items-center gap-1.5">
                  <span>★</span>
                  <span>Verified Receipts</span>
                </span>
                <span className="font-mono text-[10px] text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded border border-emerald-400/20">
                  EMPIRICAL
                </span>
              </div>

              <div className="space-y-3">
                {project.outcome.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-foreground/85 leading-relaxed">
                    <span className="text-accent font-bold mt-0.5 shrink-0">✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Section Quick Jump Anchors */}
            <div className="rounded-xl border border-white/10 bg-[#07080c] p-4 text-xs font-mono space-y-2">
              <span className="text-foreground-38 text-[10px] uppercase tracking-normal block mb-1">
                NAVIGATE DOSSIER
              </span>
              <a
                href="#media-hub"
                className="block text-foreground-58 hover:text-foreground transition-colors py-1 px-2 rounded hover:bg-white/[0.03]"
              >
                01 · Media Hub &amp; Theater
              </a>
              <a
                href="#challenge"
                className="block text-foreground-58 hover:text-foreground transition-colors py-1 px-2 rounded hover:bg-white/[0.03]"
              >
                02 · Engineering Challenge
              </a>
              <a
                href="#approach"
                className="block text-foreground-58 hover:text-foreground transition-colors py-1 px-2 rounded hover:bg-white/[0.03]"
              >
                03 · 4-Step Pipeline
              </a>
              <a
                href="#schematic"
                className="block text-foreground-58 hover:text-foreground transition-colors py-1 px-2 rounded hover:bg-white/[0.03]"
              >
                04 · System Blueprint
              </a>
              <a
                href="#more-work"
                className="block text-foreground-58 hover:text-foreground transition-colors py-1 px-2 rounded hover:bg-white/[0.03]"
              >
                05 · Adjacent Systems
              </a>
            </div>

          </aside>

          {/* ── RIGHT EXPANSIVE MEDIA & NARRATIVE CANVAS ── */}
          <div className="w-full lg:w-auto flex-1 min-w-0 space-y-10 xl:space-y-12">
            
            {/* Primary Media Library Stage */}
            <section id="media-hub" className="scroll-mt-24">
              <ProjectMediaLibrary project={project} />
            </section>

            {/* Engineering Challenge Section */}
            <section
              id="challenge"
              className="scroll-mt-24 rounded-2xl border border-white/10 bg-[#07080c] p-6 sm:p-8 xl:p-10 shadow-xl space-y-4"
            >
              <div className="font-mono text-xs uppercase tracking-normal text-accent font-semibold">
                {"//"} 01 · THE PROBLEM STATEMENT &amp; ARCHITECTURAL CONSTRAINTS
              </div>
              <h2 className="text-xl sm:text-2xl xl:text-3xl font-bold text-foreground leading-snug">
                {project.challenge.split(".")[0]}.
              </h2>
              <p className="text-foreground-58 text-sm sm:text-base leading-relaxed max-w-3xl pt-2">
                {project.challenge}
              </p>
            </section>

            {/* 4-Step Engineering Approach Section */}
            <section
              id="approach"
              className="scroll-mt-24 rounded-2xl border border-white/10 bg-[#07080c] p-6 sm:p-8 xl:p-10 shadow-xl space-y-6"
            >
              <div className="font-mono text-xs uppercase tracking-normal text-accent font-semibold">
                {"//"} 02 · 4-STEP SYSTEM ENGINEERING PIPELINE
              </div>
              <div className="space-y-4">
                {project.approach.map((step, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row gap-3 sm:gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:border-white/15 transition-colors"
                  >
                    <span className="font-mono text-xs font-bold text-accent bg-accent/10 border border-accent/20 px-2 py-1 rounded w-fit h-fit shrink-0">
                      STEP {String(idx + 1).padStart(2, "0")}
                    </span>
                    <p className="text-foreground/90 text-sm sm:text-[0.95rem] leading-relaxed max-w-3xl">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Standalone Deep-Dive Architecture Blueprint */}
            <section
              id="schematic"
              className="scroll-mt-24 rounded-2xl border border-white/10 bg-[#07080c] p-6 sm:p-8 xl:p-10 shadow-xl space-y-6"
            >
              <div className="flex items-center justify-between">
                <div className="font-mono text-xs uppercase tracking-normal text-accent font-semibold">
                  {"//"} 03 · SYSTEM BLUEPRINT &amp; DATA FLOW SCHEMATIC
                </div>
                <span className="font-mono text-xs text-foreground-38 hidden sm:inline">
                  PURE SVG VECTOR ENGINE
                </span>
              </div>
              <div className="w-full p-4 sm:p-8 rounded-xl bg-black/60 border border-white/5 flex items-center justify-center">
                <div className="w-full max-w-4xl">
                  <ProjectDiagram project={project} />
                </div>
              </div>
            </section>

            {/* Adjacent Work Strip */}
            <section id="more-work" className="scroll-mt-24 pt-6">
              <div className="flex items-baseline justify-between pb-4 border-b border-hairline mb-6">
                <span className="font-mono text-xs uppercase tracking-normal text-foreground-38">
                  MORE SYSTEMS ARCHITECTURE
                </span>
                <Link href="/work" className="font-mono text-xs text-accent hover:underline">
                  Full Works Index →
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {allProjects
                  .filter((p) => p.slug !== project.slug)
                  .slice(0, 2)
                  .map((p) => (
                    <Link
                      key={p.slug}
                      href={`/work/${p.slug}`}
                      className="group border border-hairline rounded-xl p-6 hover:border-white/25 bg-[#07080c] transition-all hover:-translate-y-0.5"
                    >
                      <p className="label-caps mb-2 text-foreground-38 font-mono">Next System</p>
                      <h3 className="text-lg font-semibold text-foreground/80 group-hover:text-foreground transition-colors">
                        {p.name}
                      </h3>
                      <p className="text-foreground-38 text-sm mt-1">{p.category}</p>
                    </Link>
                  ))}
              </div>
            </section>

          </div>
        </div>
      </div>

      <Footer next={{ label: "About me", href: "/about" }} />
    </>
  );
}

export default function ProjectPage(props: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#050505]" />}>
      <ProjectContent params={props.params} />
    </Suspense>
  );
}
