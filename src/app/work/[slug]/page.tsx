import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/lib/data";
import { Footer } from "@/components/Footer";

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
      {/* HERO — centered, small type, tags first (Mirage headline pattern) */}
      <section className="px-6 md:px-10 pt-32 md:pt-40 pb-16 flex flex-col items-center text-center">
        <Link href="/work" className="label-caps hover:text-foreground transition-colors mb-8">
          ← Work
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

        <h1 className="text-[2rem] md:text-[3rem] font-bold leading-[1.15] max-w-2xl">
          {project.name}
        </h1>
        <p className="text-muted text-[0.95rem] md:text-base max-w-xl mt-6 leading-relaxed">
          {project.short}
        </p>
      </section>

      {/* VISUAL — wide, quiet, accent glow */}
      <section className="px-6 md:px-10">
        <div className="visual h-[220px] md:h-[340px] max-w-3xl mx-auto">
          <div className="grid-lines" />
          <div
            className="glow"
            style={{
              width: "55%",
              height: "75%",
              left: "22%",
              bottom: "-25%",
              background: `radial-gradient(closest-side, rgba(${rgb}, 0.5), transparent)`,
            }}
          />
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
          {projects
            .filter((p) => p.slug !== project.slug)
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
