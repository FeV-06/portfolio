"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/data";
import { allProjects } from "@/lib/data";
import { ProjectDiagram } from "@/components/ProjectDiagram";
import { Footer } from "@/components/Footer";

const INSTALL_CMD =
  "curl -fsSL https://raw.githubusercontent.com/FeV-06/CeV/main/scripts/install-cevd.sh | bash";

const METRICS = [
  { value: "103.5", unit: "FPS", label: "2560×1440@120 NVENC capture" },
  { value: "0xC2", unit: "AEAD", label: "ChaCha20-Poly1305 per-session" },
  { value: "1152", unit: "B", label: "Tailscale-safe UDP video chunks" },
  { value: "0", unit: "CLOUD", label: "No relays, accounts, or fees" },
];

const FEATURES = [
  {
    idx: "01",
    title: "HEVC & H.264 NVENC Streaming",
    body: "Pipelined wl_shm wlr-screencopy capture feeding low-latency NVENC encoding with 2-frame VBV, recycled raw-frame buffer pools, and live codec/transport switching.",
    meta: "VIDEO LANE",
  },
  {
    idx: "02",
    title: "240Hz Trackpad & Gyro Air-Mouse",
    body: "Sub-pixel Q12.4 cursor deltas, 1F/2F/3F gestures, edge scroll rail with haptic detents, pinch-to-zoom, and 125Hz orientation tracking anchored on toggle.",
    meta: "INPUT CORE",
  },
  {
    idx: "03",
    title: "Fullscreen Zero-Chrome PAD UX",
    body: "Auto-hiding HUD islands, edge-docked glass modifier rail, relative full-bleed trackpad overlay, and smart typing viewport lift above the landscape keyboard.",
    meta: "MOBILE DECK",
  },
  {
    idx: "04",
    title: "Niri & Hyprland Native IPC",
    body: "Live workspace strip, focused window readout, Focus/Move D-pads, overview toggle, display rotation, PipeWire audio, MPRIS media, and custom TOML macros.",
    meta: "COMPOSITOR",
  },
  {
    idx: "05",
    title: "CeV Hub & LAN-First Pairing",
    body: "Hero status card, horizontal host carousel with always-available USB adb TCP mode, offline CameraX/ZXing QR pairing, Nearby LAN discovery, and 6-digit PIN.",
    meta: "CONNECTIVITY",
  },
  {
    idx: "06",
    title: "Privacy & Security by Design",
    body: "Per-device credentials and desktop grants, 64-bit replay windows, sensitive text-field suppression via zwp_input_method_v2, and zero telemetry leaving your network.",
    meta: "SECURITY",
  },
];

const PRESETS = [
  { name: "Auto", target: "Adaptive", fps: "Auto", bitrate: "Auto", codec: "Auto", transport: "Auto" },
  { name: "Maximum Quality", target: "Native", fps: "120", bitrate: "14 Mbps", codec: "HEVC", transport: "TCP / USB" },
  { name: "Home Wi-Fi", target: "1920w", fps: "90", bitrate: "9 Mbps", codec: "H.264", transport: "TCP" },
  { name: "Remote (Low Latency)", target: "1600w", fps: "60", bitrate: "4.5 Mbps", codec: "HEVC", transport: "UDP" },
  { name: "Balanced (Stable)", target: "1600w", fps: "60", bitrate: "5 Mbps", codec: "H.264", transport: "TCP" },
  { name: "Data Saver", target: "1280w", fps: "30", bitrate: "1.8 Mbps", codec: "HEVC", transport: "UDP" },
];

export function CeVLandingPage({ project }: { project: Project }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL_CMD);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <div className="w-full bg-[#050505] text-foreground">
        {/* ── 01 · HERO ── */}
        <section
          id="cev-hero"
          data-label="CEV // V1.0.0"
          className="relative w-full max-w-[1640px] mx-auto px-6 sm:px-8 md:px-12 pt-4 pb-16 min-h-[calc(100svh-4rem)] flex flex-col justify-between gap-10"
        >
          {/* Top nav strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-foreground-38 hover:text-foreground transition-colors px-3 py-1.5 rounded-md border border-white/10 bg-white/[0.02] hover:border-white/20"
            >
              <span>← INDEX</span>
              <span className="text-foreground/80 font-semibold">/ CEV</span>
            </Link>

            <div className="inline-flex items-center gap-2 font-mono text-[11px] px-3 py-1 rounded-full border border-accent/40 bg-accent/10 text-accent">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span>v1.0.0 · PUBLIC RELEASE · MIT</span>
            </div>
          </div>

          {/* Main hero grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center my-auto">
            <div className="lg:col-span-7 space-y-6">
              <p className="font-mono text-xs text-accent font-semibold uppercase tracking-normal">
                {"//"} ARCH LINUX (NIRI &amp; HYPRLAND) · ANDROID
              </p>

              <h1 className="text-[clamp(2.8rem,6.5vw,5.8rem)] font-bold tracking-tight leading-[0.98] text-foreground">
                CeV<span className="text-accent">.</span>
              </h1>

              <p className="text-[clamp(1.1rem,1.8vw,1.5rem)] text-foreground/90 font-medium leading-snug max-w-2xl">
                Turn your phone into a zero-latency, privacy-first Linux workstation deck.
              </p>

              <p className="text-sm sm:text-base text-foreground-58 leading-relaxed max-w-2xl">
                Ultra-low-latency remote trackpad, keyboard, live IME bridge, gyro air-mouse,
                compositor controller, and hardware-accelerated HEVC/UDP screen streamer over
                LAN, USB, or Tailscale. Zero cloud relays. Zero subscriptions.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://github.com/FeV-06/CeV/releases/tag/v1.0.0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill"
                >
                  <span>Download v1.0.0</span>
                  <span>↗</span>
                </a>
                <a
                  href="#quick-install"
                  className="pill-ghost hover:border-accent/50 hover:text-foreground transition-colors font-mono text-xs px-4 py-2.5"
                >
                  One-Click Arch Install ↓
                </a>
                <a
                  href="https://github.com/FeV-06/CeV"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-ghost hover:border-white/25 hover:text-foreground transition-colors font-mono text-xs px-4 py-2.5"
                >
                  GitHub Source ↗
                </a>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded text-[11px] font-mono bg-white/[0.03] border border-white/10 text-foreground-58"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Right visual frame */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-[#07080c] p-3 sm:p-4 space-y-3">
                <div className="flex items-center justify-between px-2 font-mono text-[11px] text-foreground-38">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent/80" />
                    <span>cev-host :: live pipeline</span>
                  </span>
                  <span>arm64 + x86_64</span>
                </div>
                <div className="overflow-hidden rounded-xl border border-white/8 bg-[#050505]">
                  <img
                    src={project.image}
                    alt="CeV Android remote control and Rust Linux daemon overview"
                    className="w-full h-auto block"
                  />
                </div>
                <div className="flex items-center justify-between px-2 pb-1 font-mono text-[11px] text-foreground-58">
                  <span>cevd 1.0.0 · 2.8 MB</span>
                  <span>CeV-1.0.0.apk · 2.8 MB</span>
                </div>
              </div>
            </div>
          </div>

          {/* Metric strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-4 border-t border-hairline">
            {METRICS.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-white/10 bg-[#07080c] px-4 py-4 sm:px-5 sm:py-5 hover:border-white/20 transition-colors"
              >
                <div className="flex items-baseline gap-1.5 font-mono">
                  <span className="text-2xl sm:text-3xl font-bold text-foreground">{m.value}</span>
                  <span className="text-xs font-semibold text-accent">{m.unit}</span>
                </div>
                <p className="text-xs text-foreground-58 mt-1.5 leading-snug">{m.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── 02 · FEATURE PILLARS ── */}
        <section
          id="features"
          data-label="CAPABILITIES"
          className="w-full max-w-[1640px] mx-auto px-6 sm:px-8 md:px-12 py-16 md:py-24 border-t border-hairline"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="font-mono text-xs text-accent font-semibold">
                {"//"} 01 · SYSTEM CAPABILITIES
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                Engineered for real daily control.
              </h2>
            </div>
            <p className="text-sm text-foreground-58 max-w-md">
              Built from scratch in Rust and Kotlin without Electron, cloud brokers, or bloated
              desktop agent stacks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {FEATURES.map((f) => (
              <div
                key={f.idx}
                className="rounded-2xl border border-white/10 bg-[#07080c] p-6 space-y-3 hover:border-white/20 hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-accent font-semibold">{f.idx}</span>
                  <span className="text-foreground-38">{f.meta}</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground">{f.title}</h3>
                <p className="text-sm text-foreground-58 leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── 03 · ONE-CLICK ARCH INSTALLER ── */}
        <section
          id="quick-install"
          data-label="QUICK INSTALL"
          className="w-full max-w-[1640px] mx-auto px-6 sm:px-8 md:px-12 py-16 md:py-24 border-t border-hairline"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="font-mono text-xs text-accent font-semibold">
                {"//"} 02 · ONE-CLICK ARCH LINUX SETUP
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                Fresh minimal Arch to paired in minutes.
              </h2>
              <p className="text-sm sm:text-base text-foreground-58 leading-relaxed">
                Pure-bash dynamic TUI installer with zero extra dependencies. Pick{" "}
                <span className="text-foreground">Niri</span>,{" "}
                <span className="text-foreground">Hyprland</span>, or both, install deps,
                configure <code className="font-mono text-xs text-accent">/dev/uinput</code>,
                enable <code className="font-mono text-xs text-foreground">cevd.service</code>,
                and print your pairing QR code.
              </p>
              <div className="rounded-xl border border-accent/25 bg-accent/[0.05] p-4 space-y-1.5 text-xs text-foreground-58">
                <p className="font-mono text-accent font-semibold">DUAL-MODE SUDO SECURITY</p>
                <p>
                  Defaults to <span className="text-foreground">Manual mode</span> (prints exact
                  copy-paste <code className="font-mono text-foreground">sudo</code> commands and
                  verifies state after you run them), or switch to{" "}
                  <span className="text-foreground">Guided sudo</span> mid-way via{" "}
                  <code className="font-mono text-foreground">s</code>.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-2xl border border-white/10 bg-[#07080c] p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                  <span className="font-mono text-xs text-foreground-58">
                    $ arch-linux · interactive tui
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="font-mono text-[11px] px-3 py-1 rounded border border-white/15 bg-white/[0.04] hover:border-accent/50 text-foreground transition-colors cursor-pointer"
                  >
                    {copied ? "Copied ✓" : "Copy command"}
                  </button>
                </div>
                <pre className="overflow-x-auto rounded-lg bg-black/70 border border-white/8 p-4 font-mono text-xs sm:text-sm text-foreground leading-relaxed">
                  <code>{INSTALL_CMD}</code>
                </pre>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <a
                    href="https://github.com/FeV-06/CeV/releases/download/v1.0.0/cevd"
                    className="rounded-xl border border-white/10 bg-white/[0.02] hover:border-white/25 p-4 transition-colors block"
                  >
                    <p className="font-mono text-[11px] text-accent">LINUX DAEMON · X86_64</p>
                    <p className="font-semibold text-sm text-foreground mt-1">cevd (v1.0.0)</p>
                    <p className="text-xs text-foreground-38 mt-0.5 font-mono">2.8 MB · stripped ELF</p>
                  </a>
                  <a
                    href="https://github.com/FeV-06/CeV/releases/download/v1.0.0/CeV-1.0.0.apk"
                    className="rounded-xl border border-white/10 bg-white/[0.02] hover:border-white/25 p-4 transition-colors block"
                  >
                    <p className="font-mono text-[11px] text-accent">ANDROID APP · ARM64-V8A</p>
                    <p className="font-semibold text-sm text-foreground mt-1">CeV-1.0.0.apk</p>
                    <p className="text-xs text-foreground-38 mt-0.5 font-mono">2.8 MB · Android 8.0+</p>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 04 · ARCHITECTURE BLUEPRINT ── */}
        <section
          id="architecture"
          data-label="ARCHITECTURE"
          className="w-full max-w-[1640px] mx-auto px-6 sm:px-8 md:px-12 py-16 md:py-24 border-t border-hairline space-y-8"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono text-xs text-accent font-semibold">
                {"//"} 03 · PROTOCOL &amp; VIDEO ARCHITECTURE
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                Bidirectional encrypted input &amp; display loop.
              </h2>
            </div>
            <span className="font-mono text-xs text-foreground-38">
              PURE SVG VECTOR SCHEMATIC
            </span>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#07080c] p-4 sm:p-8 overflow-x-auto">
            <div className="min-w-[600px] max-w-5xl mx-auto">
              <ProjectDiagram project={project} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.approach.map((step, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-white/10 bg-[#07080c] p-5 flex gap-4 items-start"
              >
                <span className="font-mono text-[11px] font-bold text-accent bg-accent/10 border border-accent/20 px-2 py-1 rounded shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="text-sm text-foreground-58 leading-relaxed">{step}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── 05 · STREAM PRESETS ── */}
        <section
          id="presets"
          data-label="STREAM PRESETS"
          className="w-full max-w-[1640px] mx-auto px-6 sm:px-8 md:px-12 py-16 md:py-24 border-t border-hairline space-y-6"
        >
          <div className="space-y-2">
            <p className="font-mono text-xs text-accent font-semibold">
              {"//"} 04 · LIVE STREAM PROFILES
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Tuned for USB, home Wi-Fi, and mobile Tailscale.
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#07080c]">
            <table className="w-full text-left border-collapse font-mono text-xs sm:text-sm min-w-[640px]">
              <thead>
                <tr className="border-b border-white/10 text-foreground-38 text-[11px] uppercase">
                  <th className="py-3.5 px-5">Preset</th>
                  <th className="py-3.5 px-4">Width</th>
                  <th className="py-3.5 px-4">FPS</th>
                  <th className="py-3.5 px-4">Bitrate</th>
                  <th className="py-3.5 px-4">Codec</th>
                  <th className="py-3.5 px-5">Transport</th>
                </tr>
              </thead>
              <tbody>
                {PRESETS.map((p) => (
                  <tr
                    key={p.name}
                    className="border-b border-white/5 last:border-b-0 hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-3.5 px-5 font-semibold text-foreground">{p.name}</td>
                    <td className="py-3.5 px-4 text-foreground-58">{p.target}</td>
                    <td className="py-3.5 px-4 text-foreground-58">{p.fps}</td>
                    <td className="py-3.5 px-4 text-accent">{p.bitrate}</td>
                    <td className="py-3.5 px-4 text-foreground-58">{p.codec}</td>
                    <td className="py-3.5 px-5 text-foreground-58">{p.transport}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── 06 · VERIFIED RECEIPTS & ADJACENT SYSTEMS ── */}
        <section
          id="receipts"
          data-label="RECEIPTS"
          className="w-full max-w-[1640px] mx-auto px-6 sm:px-8 md:px-12 py-16 md:py-24 border-t border-hairline space-y-10"
        >
          <div className="rounded-2xl border border-accent/25 bg-[linear-gradient(180deg,rgba(202,138,4,0.06)_0%,rgba(7,8,12,0.96)_100%)] p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
              <span className="font-mono text-xs uppercase text-accent font-semibold">
                ★ Verified v1.0.0 Receipts
              </span>
              <span className="font-mono text-[10px] text-emerald-400 bg-emerald-400/10 px-2.5 py-0.5 rounded border border-emerald-400/20">
                EMPIRICAL
              </span>
            </div>
            <div className="space-y-3">
              {project.outcome.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 text-sm text-foreground/90 leading-relaxed">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-baseline justify-between pb-3 border-b border-hairline">
              <span className="font-mono text-xs uppercase text-foreground-38">
                More Featured Systems
              </span>
              <Link href="/work" className="font-mono text-xs text-accent hover:underline">
                Full Works Index →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {allProjects
                .filter((p) => p.slug !== project.slug)
                .slice(0, 2)
                .map((p) => (
                  <Link
                    key={p.slug}
                    href={`/work/${p.slug}`}
                    className="group border border-hairline rounded-xl p-6 hover:border-white/25 bg-[#07080c] transition-all hover:-translate-y-0.5"
                  >
                    <p className="label-caps mb-2 text-foreground-38 font-mono">Next System</p>
                    <h3 className="text-lg font-semibold text-foreground/85 group-hover:text-foreground transition-colors">
                      {p.name}
                    </h3>
                    <p className="text-foreground-38 text-sm mt-1">{p.category}</p>
                  </Link>
                ))}
            </div>
          </div>
        </section>
      </div>

      <Footer next={{ label: "About me", href: "/about" }} />
    </>
  );
}
