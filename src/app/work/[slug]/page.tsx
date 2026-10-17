import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/lib/data";
import { Footer } from "@/components/Footer";
import { ProjectVisual } from "@/components/ProjectVisual";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({
  params,
}: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const a = project.accent;
  const rgb = `${a.r}, ${a.g}, ${a.b}`;

  return (
    <>
      {/* HERO — lower-third mega title over visual */}
      <section className="relative min-h-[88vh] flex flex-col justify-end px-6 md:px-10 pb-12 overflow-hidden">
        <div className="absolute inset-0">
          <ProjectVisual project={project} wide bare />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
        </div>

        <Link href="/work" className="label absolute top-8 left-6 md:left-10 hover:!text-foreground transition-colors sweep">
          ← Close
        </Link>

        <div className="relative">
          <div className="flex flex-wrap gap-2 mb-5">
            <span
              className="tag"
              style={{ borderColor: `rgba(${rgb}, 0.6)`, color: `rgb(${rgb})` }}
            >
              {project.category}
            </span>
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="tag !text-muted"
                style={{ borderColor: "rgba(255,255,255,0.18)" }}
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-[14vw] md:text-[9vw] leading-[0.9] font-bold tracking-[-0.03em]">
            {project.name}
          </h1>
          <p className="text-muted text-sm md:text-base max-w-xl mt-5 leading-relaxed">
            {project.short}
          </p>
        </div>

        <div className="absolute bottom-12 right-6 md:right-10 hidden md:flex">
          <span className="scroll-cue">Scroll to read more ↓</span>
        </div>
      </section>

      {/* METADATA STRIP */}
      <section className="px-6 md:px-10 border-y border-hairline">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-hairline">
          {[
            { k: "Year", v: project.year },
            { k: "Role", v: project.role },
            { k: "Stack", v: project.stack.join(" / ") },
            {
              k: project.link ? "Live" : "Source",
              v: project.link ?? project.repo ?? "—",
              href: project.link ?? project.repo,
            },
          ].map((item) => (
            <div key={item.k} className="px-4 md:px-6 py-6 first:pl-0">
              <p className="label mb-2">{item.k}</p>
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-foreground sweep break-all"
                >
                  {item.k === "Live" ? "Visit site ↗" : "View repo ↗"}
                </a>
              ) : (
                <p className="text-sm text-foreground/90">{item.v}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* NARRATIVE */}
      <section className="px-6 md:px-10 max-w-3xl mt-16 md:mt-24">
        <p className="label mb-4" style={{ color: `rgb(${rgb})` }}>
          Challenge
        </p>
        <h2 className="text-2xl md:text-4xl font-bold tracking-tight leading-snug">
          {project.challenge.split(".")[0]}.
        </h2>
        <p className="text-muted text-sm md:text-base mt-6 leading-relaxed">
          {project.challenge}
        </p>

        <p className="label mt-16 mb-6" style={{ color: `rgb(${rgb})` }}>
          Approach
        </p>
        <ul className="space-y-4">
          {project.approach.map((step, i) => (
            <li key={i} className="flex gap-5">
              <span className="label pt-1 shrink-0">{String(i + 1).padStart(2, "0")}</span>
              <p className="text-foreground/85 text-sm md:text-base leading-relaxed">{step}</p>
            </li>
          ))}
        </ul>

        <p className="label mt-16 mb-6" style={{ color: `rgb(${rgb})` }}>
          Outcome
        </p>
        <ul className="space-y-4">
          {project.outcome.map((o, i) => (
            <li key={i} className="border-l-2 pl-5 py-1" style={{ borderColor: `rgba(${rgb}, 0.5)` }}>
              <p className="text-foreground/85 text-sm md:text-base leading-relaxed">{o}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* RELATED */}
      <section className="px-6 md:px-10 mt-20">
        <p className="label mb-6">Related projects</p>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects
            .filter((p) => p.slug !== project.slug)
            .map((p) => (
              <li key={p.slug}>
                <Link href={`/work/${p.slug}`} className="group block visual h-[200px]">
                  <div className="grid-lines" />
                  <div
                    className="glow"
                    style={{
                      width: "60%",
                      height: "80%",
                      left: "20%",
                      bottom: "-30%",
                      background: `radial-gradient(closest-side, rgba(${p.accent.r}, ${p.accent.g}, ${p.accent.b}, 0.5), transparent)`,
                    }}
                  />
                  <div className="absolute bottom-5 left-5">
                    <h3 className="text-lg font-semibold text-foreground/90 group-hover:text-foreground transition-colors">
                      {p.name}
                    </h3>
                    <p className="label mt-1">{p.category}</p>
                  </div>
                </Link>
              </li>
            ))}
        </ul>
      </section>

      <Footer
        next={{ label: "About me", href: "/about", sub: "You are one click away" }}
      />
    </>
  );
}
