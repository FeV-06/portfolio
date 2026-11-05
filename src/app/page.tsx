import Link from "next/link";
import { profile, projects } from "@/lib/data";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { FeaturedShowcase } from "@/components/FeaturedShowcase";
import { WorkList } from "@/components/WorkList";

export default function Home() {
  return (
    <>
      {/* 3D WebGL Interactive Hero */}
      <Hero
        alias={profile.alias}
        bio={profile.bio}
        left="Amritsar, IN"
        right="Systems & Protocols"
      />

      {/* Mirage Interactive Featured Showcase Slider */}
      <FeaturedShowcase projects={projects} />

      {/* Selected Projects Directory */}
      <section id="archive-systems" data-label="SYSTEMS ARCHIVE" className="px-6 md:px-10 py-16">
        <div className="flex items-baseline justify-between pb-8">
          <div>
            <span className="label-caps font-mono">ARCHIVE</span>
            <h2 className="text-[1.4rem] md:text-[1.75rem] font-bold mt-1">Selected systems</h2>
          </div>
          <Link
            href="/work"
            className="text-[0.85rem] font-semibold text-muted hover:text-foreground transition-colors sweep"
          >
            All works & blueprints →
          </Link>
        </div>

        <WorkList items={projects} />
      </section>

      <Footer next={{ label: "About me", href: "/about" }} />
    </>
  );
}
