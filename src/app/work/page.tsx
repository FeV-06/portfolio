import Link from "next/link";
import { projects } from "@/lib/data";
import { Footer } from "@/components/Footer";
import { ProjectVisual } from "@/components/ProjectVisual";

export const metadata = {
  title: "Work — Gourish Julka",
};

export default function WorkPage() {
  return (
    <>
      <section className="px-6 md:px-10 pt-16 md:pt-24">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">Selected projects</h1>
        <p className="text-muted text-sm mt-4 max-w-lg leading-relaxed">
          Systems I&apos;ve designed and built — offline-first messengers, local-first
          platforms, and auth systems that verify the physical world.
        </p>
      </section>

      <section className="px-6 md:px-10 mt-16">
        <ul className="divide-y divide-hairline border-t border-hairline">
          {projects.map((project, i) => (
            <li key={project.slug}>
              <Link
                href={`/work/${project.slug}`}
                className="group block py-8 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center"
              >
                <div className="md:col-span-3 flex md:flex-col md:justify-center gap-3 md:gap-2">
                  <span className="label">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-muted group-hover:text-foreground transition-colors duration-300">
                    {project.name}
                  </h3>
                  <p className="text-faint text-xs mt-1">{project.category}</p>
                </div>

                <div className="md:col-span-6 group-hover:opacity-90 transition-opacity">
                  <ProjectVisual project={project} />
                </div>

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
        next={{ label: "About me", href: "/about", sub: "You are one click away" }}
      />
    </>
  );
}
