import Link from "next/link";
import Image from "next/image";
import { profile, education, skills, achievements, activity, allProjects } from "@/lib/data";
import { Footer } from "@/components/Footer";
import "./reel.module.css";

export const metadata = { title: "About — Gourish Julka" };

const decisions = [
  { slug: "voicenotes", idea: "Keep the intelligence close.", thought: "Your notes should stay yours: local inference and offline sync, without a cloud dependency." },
  { slug: "blinky", idea: "Give agents boundaries.", thought: "An agent that can touch your desktop needs guardrails, not just a good prompt." },
  { slug: "fermas-vscode", idea: "Make execution visible.", thought: "See scopes, pointers, and recursion as they change, right beside the code." },
];
const label = "font-mono text-[0.72rem] uppercase tracking-tight text-foreground-38";

export default function AboutPage() {
  return <>
    <section id="about" data-label="ABOUT" className={`band mx-auto max-w-[1720px] px-6 pt-28 pb-0 md:px-10 md:pt-36`}>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.7fr)] lg:items-end lg:gap-20">
        <div><p className="mb-7 text-sm text-muted">{profile.name} <span className="mx-2 text-accent">/</span> {profile.role}</p><h1 className="max-w-4xl text-balance text-[clamp(2.6rem,5.2vw,4.5rem)] font-semibold leading-[1.02] tracking-tight">Build the system.<br /><span className="text-foreground-58">Understand the why.</span></h1></div>
        <div className="max-w-lg border-t border-hairline pt-6 lg:mb-1"><p className="text-base leading-relaxed text-muted md:text-lg">{profile.bio}</p><div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm"><a href={`mailto:${profile.email}`} className="text-foreground underline decoration-accent underline-offset-8 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">Get in touch ↗</a><a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">GitHub ↗</a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">LinkedIn ↗</a></div></div>
      </div>
      <div className="mt-20 flex flex-wrap justify-between gap-3 border-t border-hairline pt-5 md:mt-28"><span className={label}>Based in {profile.location}</span><a href="#decisions" className={`${label} hover:text-accent`}>Explore the decisions ↓</a></div>
    </section>
    <section id="decisions" data-label="DECISION TRAIL" className="mx-auto mt-24 max-w-[1720px] px-6 md:px-10 lg:mt-32">
      <div className={`band pb-10`}><h2 className="text-balance text-3xl font-semibold tracking-tight md:text-5xl">The thinking<br /><span className="text-foreground-58">behind the work.</span></h2></div>
      <div className="border-t border-hairline">{decisions.map((decision, i) => {
        const project = allProjects.find((item) => item.slug === decision.slug);
        if (!project) return null;
        return <article key={project.slug} className={`band grid items-center gap-7 border-b border-hairline py-10 md:grid-cols-2 md:gap-12 md:py-14 lg:gap-20`}>
          <div className={i % 2 ? "md:order-2" : ""}>
            <p className={`${label} text-accent`}>{project.name}</p>
            <h3 className="mt-4 max-w-lg text-balance text-3xl font-medium tracking-tight md:text-4xl xl:text-5xl">{decision.idea}</h3>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted">{decision.thought}</p>
            <Link href={`/work/${project.slug}`} className="mt-7 inline-block text-sm text-foreground underline decoration-foreground-38 underline-offset-8 transition-colors hover:decoration-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">Explore {project.name} ↗</Link>
          </div>
          <Link href={`/work/${project.slug}`} aria-label={`Explore ${project.name}`} className="group block overflow-hidden border border-hairline bg-white/[0.02] transition-colors hover:border-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
            <Image src={project.image} alt="" width={1200} height={750} className="h-auto w-full transition-transform duration-500 motion-safe:group-hover:scale-[1.02]" />
          </Link>
        </article>;
      })}</div>
    </section>
    <section id="expertise" data-label="EXPERTISE" className={`band mx-auto mt-24 grid max-w-[1720px] gap-10 px-6 md:px-10 lg:mt-32 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}><div><h2 className="text-3xl font-semibold tracking-tight md:text-5xl">What I work with.</h2><p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">From the interface down to the systems underneath it.</p></div><div className="border-t border-hairline">{skills.map(group => <details key={group.group} className="group border-b border-hairline"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">{group.group}<span aria-hidden="true" className="text-xl font-normal text-foreground-58 group-open:rotate-45">+</span></summary><p className="pb-5 text-sm leading-7 text-muted">{group.items.join(" · ")}</p></details>)}</div></section>
    <section id="background" data-label="BACKGROUND" className={`band mx-auto mt-24 max-w-[1720px] px-6 md:px-10 lg:mt-32`}><div className="grid gap-12 border-t border-hairline pt-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"><div><h2 className="text-3xl font-semibold tracking-tight md:text-5xl">Beyond the code.</h2><p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">The places, practice, and people behind the work.</p></div><div className="grid gap-12 md:grid-cols-2"><div><h3 className={label}>Education</h3><p className="mt-4 font-medium">{education.school}</p><p className="mt-2 text-sm leading-relaxed text-muted">{education.degree}</p><p className="mt-4 text-sm text-muted">{education.graduation} · CGPA {education.cgpa}</p></div><div><h3 className={label}>Currently</h3><ul className="mt-4 space-y-4">{activity.map(item => <li key={item} className="text-sm leading-relaxed text-muted">{item}</li>)}</ul></div></div></div><div className="mt-20 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"><h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Selected achievements.</h2><ul className="border-t border-hairline">{achievements.map(achievement => <li key={achievement.title} className="flex justify-between gap-4 border-b border-hairline py-6"><div><h3 className="text-sm font-semibold md:text-base">{achievement.title}</h3><p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{achievement.desc}</p></div><span className={`${label} shrink-0`}>{achievement.year}</span></li>)}</ul></div></section>
    <Footer next={{ label: "Selected work", href: "/work" }} />
  </>;
}
