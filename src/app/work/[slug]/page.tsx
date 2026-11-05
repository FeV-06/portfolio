import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { allProjects } from "@/lib/data";
import { Footer } from "@/components/Footer";
import { ProjectDiagram } from "@/components/ProjectDiagram";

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

  const a = project.accent;
  const rgb = `${a.r}, ${a.g}, ${a.b}`;

  return (
    <>
      {/* HERO — centered, small type, tags first (Mirage headline pattern) */}
      <section className="px-6 md:px-10 pt-28 md:pt-36 pb-12 flex flex-col items-center text-center">
        <Link href="/work" className="label-caps hover:text-foreground transition-colors mb-8">
          ← Work index
        </Link>

        <div className="flex flex-wrap justify-center gap-2 mb-7">
          <span
            className="tag"
            style={{
              borderColor: `rgba(${rgb}, 0.6)`,
              color: `rgb(${rgb})`,
              background: `rgba(${rgb}, 0.10)`,
            }}
          >
            {project.category}
          </span>
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="tag !text-muted"
              style={{ borderColor: "rgba(255,255,255,0.16)" }}
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="text-[2.2rem] md:text-[3.4rem] font-bold leading-[1.12] max-w-2xl tracking-tight">
          {project.name}
        </h1>
        <p className="text-muted text-[0.95rem] md:text-base max-w-xl mt-6 leading-relaxed">
          {project.short}
        </p>
      </section>

      {/* PROJECT ARTWORK HERO BANNER */}
      <section className="px-6 md:px-10 max-w-4xl mx-auto mb-10">
        <div className="relative rounded-2xl overflow-hidden border border-hairline bg-[#070709] aspect-[16/9] shadow-2xl">
          <img
            src={project.image}
            alt={project.name}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-transparent opacity-80 pointer-events-none" />
          <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-xs font-mono text-faint bg-black/60 backdrop-blur-md px-4 py-2 rounded-lg border border-white/5">
            <span>OFFLINE-FIRST ARCHITECTURE // {project.slug.toUpperCase()}</span>
            <span className="text-foreground/80">{project.year} ARTIFACT</span>
          </div>
        </div>
      </section>

      {/* DIAGRAM — hand-composed architecture blueprint, accent-colored */}
      <section className="px-6 md:px-10 mt-8">
        <div className="visual max-w-3xl mx-auto px-6 md:px-10 py-8 md:py-10">
          <ProjectDiagram project={project} />
        </div>
      </section>

      {/* METADATA — centered strip */}
      <section className="px-6 md:px-10 mt-14">
        <div className="max-w-3xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-y-8 border-y border-hairline py-7">
          {[
            { k: "Year", v: project.year },
            { k: "Role", v: project.role },
            { k: "Stack", v: project.stack.join(" · ") },
            {
              k: project.link ? "Live" : "Source",
              v: project.link ? "Visit ↗" : "Repo ↗",
              href: project.link ?? project.repo,
            },
          ].map((item) => (
            <div key={item.k} className="text-center">
              <p className="label mb-2">{item.k}</p>
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-foreground sweep"
                >
                  {item.v}
                </a>
              ) : (
                <p className="text-sm text-muted">{item.v}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* NARRATIVE — centered narrow column */}
      <section className="px-6 md:px-10 max-w-2xl mx-auto mt-16 md:mt-20 text-center">
        <p className="label mb-4">Challenge</p>
        <h2 className="text-xl md:text-2xl font-bold leading-snug">
          {project.challenge.split(".")[0]}.
        </h2>
        <p className="text-muted text-sm md:text-[0.95rem] mt-6 leading-relaxed">
          {project.challenge}
        </p>

        <p className="label mt-16 mb-6">Approach</p>
        <ul className="space-y-5 text-left">
          {project.approach.map((step, i) => (
            <li key={i} className="flex gap-5">
              <span className="label-caps pt-1 shrink-0">{String(i + 1).padStart(2, "0")}</span>
              <p className="text-foreground/85 text-sm md:text-[0.95rem] leading-relaxed">{step}</p>
            </li>
          ))}
        </ul>

        <p className="label mt-16 mb-6">Outcome</p>
        <ul className="space-y-4 text-left">
          {project.outcome.map((o, i) => (
            <li
              key={i}
              className="border-l-2 pl-5 py-1"
              style={{ borderColor: `rgba(${rgb}, 0.5)` }}
            >
              <p className="text-foreground/85 text-sm md:text-[0.95rem] leading-relaxed">{o}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* RELATED — Mirage-style footer prev/next */}
      <section className="px-6 md:px-10 mt-20 max-w-3xl mx-auto">
        <p className="label mb-6 text-center">More work</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {allProjects
            .filter((p) => p.slug !== project.slug)
            .slice(0, 2)
            .map((p) => (
              <Link
                key={p.slug}
                href={`/work/${p.slug}`}
                className="group border border-hairline rounded-lg p-6 hover:border-foreground/25 transition-colors"
              >
                <p className="label-caps mb-2">Next</p>
                <h3 className="text-lg font-semibold text-muted group-hover:text-foreground transition-colors">
                  {p.name}
                </h3>
                <p className="text-faint text-sm mt-1">{p.category}</p>
              </Link>
            ))}
        </div>
      </section>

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
