import Link from "next/link";
import { profile, projects } from "@/lib/data";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* HERO — the eclipse: centered ring object, wordmark inside */}
      <section className="relative min-h-[calc(100vh-4rem)] flex flex-col items-center overflow-hidden">
        {/* mirrored micro-labels at midline */}
        <p className="label absolute left-6 md:left-10 top-1/2 -translate-y-1/2">
          Amritsar
        </p>
        <p className="label absolute right-6 md:right-10 top-1/2 -translate-y-1/2">
          India
        </p>

        <div className="flex-1 flex items-center justify-center py-12">
          <div className="eclipse">
            <div className="eclipse-glow" />
            <div className="eclipse-inner" />
            <div className="eclipse-ring" />
            <h1 className="relative text-[4.5vw] md:text-[3.4vw] font-bold uppercase select-none">
              {profile.alias}
            </h1>
          </div>
        </div>

        <p className="text-center text-[0.9rem] text-muted max-w-md leading-relaxed pb-14">
          {profile.bio}
        </p>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <span className="pill-ghost">Scroll to start exploring ↓</span>
        </div>
      </section>

      {/* FEATURED WORK — Mirage list rows: title left, colored tags right */}
      <section className="px-6 md:px-10">
        <div className="flex items-baseline justify-between pb-8">
          <h2 className="text-[1.4rem] md:text-[1.75rem] font-bold">Selected projects</h2>
          <Link href="/work" className="text-[0.85rem] font-semibold text-muted hover:text-foreground transition-colors sweep">
            All projects →
          </Link>
        </div>

        <ul className="divide-y divide-hairline border-t border-hairline">
          {projects.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/work/${project.slug}`}
                className="group flex flex-col md:flex-row md:items-center justify-between gap-4 py-7 md:py-8"
              >
                <div className="flex items-baseline gap-5">
                  <span className="label-caps">{project.year}</span>
                  <h3 className="text-[1.05rem] md:text-[1.15rem] font-semibold text-muted group-hover:text-foreground transition-colors duration-300">
                    {project.name}
                  </h3>
                  <span className="hidden md:inline text-faint text-[0.85rem]">
                    {project.category}
                  </span>
                </div>

                <div className="flex flex-wrap md:justify-end gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="tag"
                      style={{
                        borderColor: `rgba(${project.accent.r}, ${project.accent.g}, ${project.accent.b}, 0.45)`,
                        color: `rgb(${project.accent.r}, ${project.accent.g}, ${project.accent.b})`,
                        background: `rgba(${project.accent.r}, ${project.accent.g}, ${project.accent.b}, 0.10)`,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Footer
        next={{ label: "About me", href: "/about" }}
      />
    </>
  );
}
