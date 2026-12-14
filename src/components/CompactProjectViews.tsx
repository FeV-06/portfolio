"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/lib/data";
import { ProjectMediaLibrary } from "@/components/ProjectMediaLibrary";

export function CompactFeaturedShowcase({ projects }: { projects: Project[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const project = projects[activeIndex];
  if (!project) return null;

  return (
    <section id="featured-systems" data-label="FEATURED SYSTEMS" className="border-t border-hairline bg-background px-6 py-14 sm:px-10 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-5">
          <div>
            <span className="label-caps font-mono">Featured systems</span>
            <h2 className="mt-1 text-2xl font-bold tracking-tight">Explore the work.</h2>
          </div>
          <span className="font-mono text-xs text-muted">{String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
        </div>

        <nav aria-label="Featured projects" className="-mx-6 flex gap-2 overflow-x-auto px-6 py-4 sm:mx-0 sm:px-0">
          {projects.map((item, index) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-pressed={index === activeIndex}
              className={`min-h-11 shrink-0 rounded-full border px-4 font-mono text-xs transition-colors ${
                index === activeIndex
                  ? "border-accent/60 bg-accent/10 text-foreground"
                  : "border-white/10 text-muted hover:border-white/30 hover:text-foreground"
              }`}
            >
              {item.name}
            </button>
          ))}
        </nav>

        <article aria-live="polite" className="pt-4">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
            <span>{project.year}</span><span aria-hidden="true">·</span><span>{project.category}</span>
          </div>
          <h3 className="mt-3 text-3xl font-bold tracking-tight">{project.name}</h3>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-foreground/75 sm:text-base">{project.short}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => <span key={tag} className="tag !border-white/15 !text-foreground/75">{tag}</span>)}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href={`/work/${project.slug}`} className="pill min-h-11">Case study →</Link>
            {project.repo && <a href={project.repo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm text-muted hover:text-foreground">View repository ↗</a>}
          </div>

          <div className="mt-8 grid gap-2">
            <details className="group rounded-xl border border-white/10 bg-white/[0.02]">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 font-mono text-xs font-semibold">The challenge <span aria-hidden="true" className="text-lg text-accent group-open:rotate-45">+</span></summary>
              <p className="px-4 pb-4 text-sm leading-relaxed text-foreground/75">{project.challenge}</p>
            </details>
            <details className="group rounded-xl border border-white/10 bg-white/[0.02]">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 font-mono text-xs font-semibold">Architectural approach <span aria-hidden="true" className="text-lg text-accent group-open:rotate-45">+</span></summary>
              <ol className="list-decimal space-y-3 px-8 pb-4 text-sm leading-relaxed text-foreground/75">{project.approach.map((step) => <li key={step}>{step}</li>)}</ol>
            </details>
            <details className="group rounded-xl border border-white/10 bg-white/[0.02]">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 font-mono text-xs font-semibold">Outcomes <span aria-hidden="true" className="text-lg text-accent group-open:rotate-45">+</span></summary>
              <ul className="list-disc space-y-3 px-8 pb-4 text-sm leading-relaxed text-foreground/75">{project.outcome.map((item) => <li key={item}>{item}</li>)}</ul>
            </details>
          </div>

          <div className="mt-8"><ProjectMediaLibrary key={project.slug} project={project} /></div>
        </article>
      </div>
    </section>
  );
}

export function FeaturedShowcaseFallback({ projects }: { projects: Project[] }) {
  return (
    <section id="featured-systems" data-label="FEATURED SYSTEMS" className="border-t border-hairline px-6 py-14 sm:px-10">
      <h2 className="text-2xl font-bold">Featured systems</h2>
      <ul className="mt-6 divide-y divide-hairline border-t border-hairline">
        {projects.map((project) => <li key={project.slug}><Link href={`/work/${project.slug}`} className="flex min-h-14 items-center justify-between gap-4 py-3"><span>{project.name}</span><span aria-hidden="true" className="text-muted">→</span></Link></li>)}
      </ul>
    </section>
  );
}

type CompactWork = { title: string; image: string; href?: string };

export function CompactWorksIndex({ items, label = "Selected work" }: { items: CompactWork[]; label?: string }) {
  return (
    <section aria-label={label} className="mx-auto max-w-5xl px-6 pb-4 pt-10 sm:px-10 sm:pt-16">
      <span className="label-caps font-mono">Selected work</span>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">Explore the projects and the systems behind them.</p>
      <div className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2">
        {items.map((item, index) => {
          const content = <>
            <div className="aspect-[8/5] overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]">
              <Image src={item.image} alt="" width={1200} height={750} sizes="(max-width: 639px) 100vw, 50vw" className="h-full w-full object-cover" />
            </div>
            <div className="flex min-h-14 items-center justify-between gap-3 py-2">
              <div className="flex items-center gap-3"><span className="font-mono text-xs text-accent">{String(index + 1).padStart(2, "0")}</span><span className="font-semibold text-foreground">{item.title}</span></div>
              {item.href && <span aria-hidden="true" className="text-muted">↗</span>}
            </div>
          </>;
          return item.href ? <Link key={item.title} href={item.href} className="group block rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">{content}</Link> : <div key={item.title}>{content}</div>;
        })}
      </div>
    </section>
  );
}
