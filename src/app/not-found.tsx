import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
      <p className="label mb-4">404</p>
      <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
        Signal lost.
      </h1>
      <p className="text-muted text-sm mt-4">This page doesn&apos;t exist — or never did.</p>
      <Link href="/" className="pill mt-10">
        Back home
      </Link>
    </section>
  );
}
