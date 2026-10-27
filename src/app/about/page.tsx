import { profile, education, skills, achievements, activity } from "@/lib/data";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "About — Gourish Julka",
};

const skillContext: Record<string, string> = {
  Languages: "the ones i ship in",
  Backend: "where the state lives",
  "AI / LLM": "agent loops & local inference",
  "Systems & DevOps": "the layer underneath",
  Frontend: "interfaces that stay quiet",
  "Core areas": "architecture & protocols",
};

export default function AboutPage() {
  return (
    <>
      {/* HERO — centered two-line headline (Mirage about pattern) */}
      <section className="px-6 md:px-10 pt-32 md:pt-44 pb-16 flex flex-col items-center text-center">
        <h1 className="text-[2rem] md:text-[3.2rem] font-bold leading-[1.12] max-w-2xl">
          Backend &amp; systems developer,
          <br />
          <span className="text-muted">distributed &amp; local-first.</span>
        </h1>
        <p className="text-muted text-[0.95rem] md:text-base max-w-xl mt-7 leading-relaxed">
          {profile.bio}
        </p>

        {/* Contact links */}
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          <a
            href={`mailto:${profile.email}`}
            className="pill !py-1.5 !px-4 !text-[0.8rem]"
          >
            {profile.email} ↗
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-ghost !py-1.5 !px-4 !text-[0.8rem] hover:border-white/30 transition-colors"
          >
            GitHub ↗
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-ghost !py-1.5 !px-4 !text-[0.8rem] hover:border-white/30 transition-colors"
          >
            LinkedIn ↗
          </a>
        </div>
      </section>

      {/* EXPERTISE — narrative-led directory, not a CV dump */}
      <section className="px-6 md:px-10 mt-12 max-w-3xl mx-auto">
        <h2 className="text-[1.4rem] md:text-[1.75rem] font-bold mb-14">
          Field of expertise
        </h2>
        <div className="divide-y divide-hairline border-t border-hairline">
          {skills.map((group) => (
            <div key={group.group} className="py-8 grid grid-cols-1 md:grid-cols-[180px_1fr] gap-4 md:gap-8">
              <div>
                <h3 className="text-[0.95rem] font-bold">{group.group}</h3>
                <p className="label text-[0.78rem] mt-1">{skillContext[group.group] ?? ""}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="text-[0.8rem] font-medium text-muted px-3 py-1 rounded-full border border-hairline hover:text-foreground hover:border-foreground/30 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION + CURRENTLY — two-column */}
      <section className="px-6 md:px-10 mt-24 grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
        <div>
          <h3 className="text-[0.95rem] font-bold uppercase mb-5">Education</h3>
          <p className="font-semibold">{education.school}</p>
          <p className="text-muted text-sm mt-1">{education.degree}</p>
          <div className="flex gap-8 mt-5">
            <div>
              <p className="label mb-1">Class of</p>
              <p className="text-sm">{education.graduation}</p>
            </div>
            <div>
              <p className="label mb-1">CGPA</p>
              <p className="text-sm">{education.cgpa}</p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-[0.95rem] font-bold uppercase mb-5">Currently</h3>
          <ul className="space-y-3">
            {activity.map((a, i) => (
              <li key={i} className="flex gap-3 text-sm text-muted leading-relaxed">
                <span className="text-faint">—</span>
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ACHIEVEMENTS — numbered rows */}
      <section className="px-6 md:px-10 mt-24 max-w-4xl mx-auto">
        <h2 className="text-[1.4rem] md:text-[1.75rem] font-bold mb-10 text-center">
          Achievements
        </h2>
        <ul className="divide-y divide-hairline border-t border-hairline">
          {achievements.map((a, i) => (
            <li key={i} className="py-6 flex items-start gap-6">
              <span className="label-caps pt-0.5 shrink-0">{String(i + 1).padStart(2, "0")}</span>
              <div className="flex-1">
                <p className="font-semibold text-[0.95rem]">{a.title}</p>
                <p className="text-faint text-sm mt-1">{a.desc}</p>
              </div>
              <span className="label shrink-0">{a.year}</span>
            </li>
          ))}
        </ul>
      </section>

      <Footer next={{ label: "Selected work", href: "/work" }} />
    </>
  );
}
