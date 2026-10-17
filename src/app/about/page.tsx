import { profile, education, skills, interests, achievements, activity } from "@/lib/data";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "About — Gourish Julka",
};

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="px-6 md:px-10 pt-16 md:pt-24">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] max-w-3xl">
          Systems thinker,
          <br />
          <span className="text-muted">full-stack builder.</span>
        </h1>
        <p className="text-muted text-sm md:text-base mt-6 max-w-xl leading-relaxed">
          {profile.bio} I build experimental open-source tools and developer
          utilities — the kind of software that works when the network doesn&apos;t.
        </p>
      </section>

      {/* EDUCATION + ACTIVITY */}
      <section className="px-6 md:px-10 mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <p className="label mb-5">Education</p>
          <div className="border-l border-hairline pl-6">
            <h3 className="text-lg font-semibold">{education.school}</h3>
            <p className="text-muted text-sm mt-1">{education.degree}</p>
            <div className="flex gap-6 mt-4">
              <div>
                <p className="label">Class of</p>
                <p className="text-sm mt-1">{education.graduation}</p>
              </div>
              <div>
                <p className="label">CGPA</p>
                <p className="text-sm mt-1">{education.cgpa}</p>
              </div>
            </div>
          </div>

          <p className="label mt-12 mb-5">Currently</p>
          <ul className="space-y-3">
            {activity.map((a, i) => (
              <li key={i} className="flex gap-4 text-sm text-foreground/85 leading-relaxed">
                <span className="label pt-0.5 shrink-0">—</span>
                {a}
              </li>
            ))}
          </ul>
        </div>

        {/* INTERESTS — 2x2 cluster */}
        <div>
          <p className="label mb-5">Fields of interest</p>
          <div className="grid grid-cols-2 gap-3">
            {interests.map((item) => (
              <div
                key={item.title}
                className="p-4 border border-hairline rounded-sm hover:border-accent/50 transition-colors"
              >
                <h4 className="text-sm font-semibold tracking-tight">{item.title}</h4>
                <p className="text-faint text-xs mt-2 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <p className="label mt-12 mb-5">Achievements</p>
          <ul className="divide-y divide-hairline border-t border-hairline">
            {achievements.map((a, i) => (
              <li key={i} className="py-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium">{a.title}</p>
                  <p className="text-faint text-xs mt-1">{a.desc}</p>
                </div>
                <span className="label shrink-0 pt-0.5">{a.year}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SKILLS — columned groups */}
      <section className="px-6 md:px-10 mt-20">
        <p className="label mb-6">Technical skills</p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-x-6 gap-y-10">
          {skills.map((group) => (
            <div key={group.group}>
              <h3 className="text-sm font-semibold mb-4 pb-3 border-b border-hairline">
                {group.group}
              </h3>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="text-muted text-xs leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <Footer
        next={{ label: "Selected work", href: "/work", sub: "You are one click away" }}
      />
    </>
  );
}
