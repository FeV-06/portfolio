import Link from "next/link";
import { profile, projects } from "@/lib/data";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { WorkList } from "@/components/WorkList";

export default function Home() {
  return (
    <>
      <Hero
        alias={profile.alias}
        bio={profile.bio}
        left="Amritsar"
        right="India"
      />

      {/* FEATURED WORK — Mirage list rows with cursor previews */}
      <section className="px-6 md:px-10">
        <div className="flex items-baseline justify-between pb-8">
          <h2 className="text-[1.4rem] md:text-[1.75rem] font-bold">Selected projects</h2>
          <Link href="/work" className="text-[0.85rem] font-semibold text-muted hover:text-foreground transition-colors sweep">
            All projects →
          </Link>
        </div>

        <WorkList items={projects} />
      </section>

      <Footer next={{ label: "About me", href: "/about" }} />
    </>
  );
}
