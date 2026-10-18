import Link from "next/link";
import { projects } from "@/lib/data";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "Work — Gourish Julka",
};

export default function WorkPage() {
  return (
    <>
      <section className="px-6 md:px-10 pt-24 md:pt-28">
        <div className="flex items-baseline justify-between">
          <h1 className="text-[1.4rem] md:text-[1.75rem] font-bold">Selected projects</h1>
          <span className="pill-ghost !py-1.5 !px-3.5">Filters ▸</span>
        </div>
        <p className="text-muted text-[0.9rem] mt-4 max-w-lg leading-relaxed">
          Systems I&apos;ve designed and built — offline-first messengers, local-first
          platforms, and auth that verifies the physical world.
        </p>
      </section>

      <section className="px-6 md:px-10 mt-12">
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

      <Footer next={{ label: "About me", href: "/about" }} />
    </>
  );
}
