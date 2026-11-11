import { projects, archive, sideProjects } from "@/lib/data";
import { Footer } from "@/components/Footer";
import { WorkList } from "@/components/WorkList";
import { WorksWheel } from "@/components/ui/works-wheel";

export const metadata = {
  title: "Work — Gourish Julka",
};

export default function WorkPage() {
  return (
    <>
      <section id="featured-work" data-label="FEATURED WORK">
        <h1 className="sr-only">Selected projects</h1>
        <WorksWheel
          items={projects.map((project) => ({ title: project.name, image: project.image, href: `/work/${project.slug}` }))}
          label="Selected work"
          action="View project"
        />
        <p className="px-6 pb-4 text-center text-xs text-white/60 md:px-10">Scroll over the wheel to explore · Use the index to select a project</p>
      </section>

      {/* Earlier Systems Archive */}
      <section id="archive" data-label="ARCHIVE" className="px-6 md:px-10 mt-20">
        <div className="pb-4">
          <span className="label-caps font-mono">EARLIER SYSTEMS ARCHIVE</span>
        </div>
        <WorkList items={archive} />
      </section>

      {/* Side Projects & Utilities */}
      <section id="experiments" data-label="EXPERIMENTS" className="px-6 md:px-10 mt-20 max-w-4xl">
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
