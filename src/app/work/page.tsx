import Link from "next/link";
import { projects } from "@/lib/data";
import { Footer } from "@/components/Footer";
import { WorkList } from "@/components/WorkList";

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
        <WorkList items={projects} />
      </section>

      <Footer next={{ label: "About me", href: "/about" }} />
    </>
  );
}
