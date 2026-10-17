import Link from "next/link";
import { profile, projects } from "@/lib/data";
import { Footer } from "@/components/Footer";
import { ProjectVisual } from "@/components/ProjectVisual";

export default function Home() {
  return (
    <>
      {/* HERO — type-as-graphic, corner anchored */}
      <section className="relative min-h-[92vh] flex flex-col justify-end px-6 md:px-10 pb-14 overflow-hidden">
        <p className="label absolute top-24 left-6 md:left-10">{profile.location}</p>
        <p className="label absolute top-24 right-6 md:right-10">B.Tech ECM — GNDU &apos;28</p>

        <h1 className="text-[17vw] md:text-[13vw] leading-[0.85] font-bold tracking-[-0.04em] select-none">
          {profile.name.split(" ")[0]}
          <br />
          <span className="text-muted">{profile.name.split(" ")[1]}</span>
        </h1>

        <div className="mt-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="h-px w-12 bg-hairline" />
            <p className="label !text-foreground/70">{profile.tagline}</p>
          </div>
          <p className="text-muted text-sm max-w-md leading-relaxed">
            {profile.bio}
          </p>
        </div>

        <div className="absolute bottom-14 left-1/2 -translate-x-1/2 hidden md:flex">
          <span className="scroll-cue">Scroll to explore ↓</span>
        </div>
      </section>

      {/* FEATURED WORK — full-width rows */}
      <section className="px-6 md:px-10">
        <div className="flex items-baseline justify-between border-b border-hairline pb-6">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Selected work</h2>
          <Link href="/work" className="label !text-muted hover:!text-foreground transition-colors sweep">
            All projects →
          </Link>
        </div>

        <ul className="divide-y divide-hairline">
          {projects.map((project, i) => (
            <li key={project.slug}>
              <Link
                href={`/work/${project.slug}`}
                className="group block py-8 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center"
              >
                {/* number + title — fixed-width spine */}
                <div className="md:col-span-3 flex md:flex-col gap-3 md:gap-2 md:justify-center">
                  <span className="label">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-muted group-hover:text-foreground transition-colors duration-300">
                    {project.name}
                  </h3>
                </div>

                {/* visual */}
                <div className="md:col-span-6 group-hover:opacity-90 transition-opacity">
                  <ProjectVisual project={project} />
                </div>

                {/* tags — vertically centered, right aligned */}
                <div className="md:col-span-3 flex md:justify-end flex-wrap gap-2 md:self-center">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="tag"
                      style={{
                        borderColor: `rgba(${project.accent.r}, ${project.accent.g}, ${project.accent.b}, 0.5)`,
                        color: `rgb(${project.accent.r}, ${project.accent.g}, ${project.accent.b})`,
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
        next={{ label: "About me", href: "/about", sub: "Skills, achievements, and what I'm into." }}
      />
    </>
  );
}
