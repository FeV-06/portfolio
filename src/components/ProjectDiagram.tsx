import { memo } from "react";
import type { Project } from "@/lib/data";

/**
 * Hand-composed SVG architecture diagrams — one per project.
 * Monochrome hairlines + accent strokes; small caps labels; no images.
 * Each reads as a technical blueprint of the system the case study claims.
 */
const Diagram = memo(function Diagram({ project }: { project: Project }) {
  const { r, g, b } = project.accent;
  const accent = `rgb(${r}, ${g}, ${b})`;
  const accentFaint = `rgba(${r}, ${g}, ${b}, 0.35)`;
  const line = "rgba(255,255,255,0.16)";
  const lineFaint = "rgba(255,255,255,0.08)";
  const text = "rgba(240,240,240,0.55)";
  const textBright = "rgba(240,240,240,0.85)";
  const mono = "var(--font-mono), monospace";

  if (project.slug === "cev") {
    return (
      <svg viewBox="0 0 640 280" className="w-full h-auto" role="img" aria-label="CeV v1.0.0 Android client, 0xC2 AEAD transport, and Rust Linux daemon architecture">
        <defs>
          <marker id="cev-arrow" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L6,3 L0,6 z" fill={accent} />
          </marker>
          <marker id="cev-arrow-dim" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L6,3 L0,6 z" fill={accentFaint} />
          </marker>
        </defs>

        {/* Android Client */}
        <rect x="20" y="34" width="176" height="140" rx="10" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="36" y="60" fontSize="11" fill={textBright} fontFamily={mono} fontWeight="600">android client (v1.0)</text>
        <text x="36" y="82" fontSize="8.5" fill={text} fontFamily={mono}>compose · 240hz trackpad</text>
        <text x="36" y="99" fontSize="8.5" fill={text} fontFamily={mono}>gyro · live ime · cev hub</text>
        <text x="36" y="116" fontSize="8.5" fill={text} fontFamily={mono}>mediacodec hevc / h.264</text>
        <rect x="36" y="132" width="144" height="26" rx="5" fill="rgba(202,138,4,0.08)" stroke={accentFaint} />
        <text x="108" y="149" fontSize="8.5" fill={accent} fontFamily={mono} textAnchor="middle">cev-core (rust / jni)</text>

        {/* Transport Hub */}
        <path d="M196 86 H232" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#cev-arrow)" />
        <path d="M408 86 H444" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#cev-arrow)" />

        <rect x="234" y="48" width="172" height="112" rx="10" fill="rgba(255,255,255,0.03)" stroke={accentFaint} />
        <text x="320" y="74" fontSize="10.5" fill={accent} fontFamily={mono} fontWeight="600" textAnchor="middle">0xC2 AEAD transport</text>
        <text x="320" y="95" fontSize="8.5" fill={textBright} fontFamily={mono} textAnchor="middle">chacha20-poly1305</text>
        <text x="320" y="114" fontSize="8" fill={text} fontFamily={mono} textAnchor="middle">input: udp + tcp_nodelay</text>
        <text x="320" y="131" fontSize="8" fill={text} fontFamily={mono} textAnchor="middle">video: 1152B tailscale udp</text>
        <text x="320" y="148" fontSize="8" fill={text} fontFamily={mono} textAnchor="middle">lan · usb adb · tailscale</text>

        {/* Linux Daemon */}
        <rect x="446" y="34" width="174" height="140" rx="10" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="462" y="60" fontSize="11" fill={textBright} fontFamily={mono} fontWeight="600">cevd (rust daemon)</text>
        <text x="462" y="82" fontSize="8.5" fill={text} fontFamily={mono}>/dev/uinput · evdev</text>
        <text x="462" y="99" fontSize="8.5" fill={text} fontFamily={mono}>niri &amp; hyprland ipc</text>
        <text x="462" y="116" fontSize="8.5" fill={text} fontFamily={mono}>pipewire · mpris · im_v2</text>
        <rect x="462" y="132" width="142" height="26" rx="5" fill="rgba(202,138,4,0.08)" stroke={accentFaint} />
        <text x="533" y="149" fontSize="8.5" fill={accent} fontFamily={mono} textAnchor="middle">wlr-screencopy + nvenc</text>

        {/* Video Return Path */}
        <path d="M533 174 V224 H108 V176" fill="none" stroke={accentFaint} strokeWidth="1.5" strokeDasharray="5 4" className="stroke-animate" markerEnd="url(#cev-arrow-dim)" />
        <rect x="200" y="208" width="240" height="30" rx="6" fill="#07080c" stroke={line} />
        <text x="320" y="227" fontSize="8.5" fill={textBright} fontFamily={mono} textAnchor="middle">low-latency hevc / h.264 stream (103.5 fps @ 1440p)</text>

        {/* Security footer badge */}
        <text x="320" y="264" fontSize="8" fill={text} fontFamily={mono} textAnchor="middle">ZERO CLOUD RELAYS · PER-DEVICE CREDENTIALS · SENSITIVE-FIELD SUPPRESSION</text>
      </svg>
    );
  }

  if (project.slug === "blinky") {
    return (
      <svg viewBox="0 0 640 280" className="w-full h-auto" role="img" aria-label="Blinky dual-engine desktop agent architecture">
        <defs>
          <marker id="arrow-k" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L6,3 L0,6 z" fill={accentFaint} />
          </marker>
          <marker id="arrow-k-bright" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L6,3 L0,6 z" fill={accent} />
          </marker>
        </defs>

        {/* 1. User Intent In */}
        <rect x="24" y="16" width="130" height="44" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="36" y="36" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">user intent</text>
        <text x="36" y="50" fontSize="8" fill={text} fontFamily={mono}>voice · text · shortcut</text>

        {/* Arrow: Intent -> System 1 */}
        <path d="M154 38 L188 38" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-k-bright)" />

        {/* 2. System 1 Classifier */}
        <rect x="190" y="16" width="180" height="44" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="202" y="36" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">system 1 classifier</text>
        <text x="202" y="50" fontSize="8" fill={accent} fontFamily={mono}>&lt;5ms fast-path &amp; routing</text>

        {/* 3. Screen Perception & Capture (Top Right) */}
        <rect x="464" y="16" width="152" height="44" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="476" y="36" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">screen capture</text>
        <text x="476" y="50" fontSize="8" fill={text} fontFamily={mono}>pipewire · hyprland · dxcam</text>

        {/* Split Arrows from System 1 */}
        {/* Left Branch: Fast-Path Reflex */}
        <path d="M230 60 C 200 78, 150 82, 120 96" fill="none" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-k-bright)" />
        {/* Right Branch: System 2 Agent Loop */}
        <path d="M330 60 C 340 74, 350 82, 356 96" fill="none" stroke={lineFaint} strokeWidth="1.4" markerEnd="url(#arrow-k)" />

        {/* 4. Reflex Fast-Path Box (Left) */}
        <rect x="24" y="98" width="190" height="54" rx="8" fill="rgba(255,255,255,0.03)" stroke={accentFaint} />
        <text x="36" y="118" fontSize="10" fill={accent} fontFamily={mono} fontWeight="600">reflex fast-path (&lt;5ms)</text>
        <text x="36" y="132" fontSize="8" fill={textBright} fontFamily={mono}>media · volume · apps · lock</text>
        <text x="36" y="144" fontSize="8" fill={text} fontFamily={mono}>bypasses llm inference</text>

        {/* 5. System 2 Agent Loop Box (Middle) */}
        <rect x="230" y="98" width="210" height="54" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="242" y="118" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">system 2 agent loop</text>
        <text x="242" y="132" fontSize="8" fill={text} fontFamily={mono}>ollama · openai · groq · gemini</text>
        <text x="242" y="144" fontSize="8" fill={accent} fontFamily={mono}>mcp tools · step circuit breakers</text>

        {/* Perception Arrow: Capture -> Spatial Grounding */}
        <path d="M540 60 L540 96" stroke={lineFaint} strokeWidth="1.4" markerEnd="url(#arrow-k)" />

        {/* 6. Spatial Grounding Box (Right) */}
        <rect x="464" y="98" width="152" height="54" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="476" y="118" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">spatial grounding</text>
        <text x="476" y="132" fontSize="8" fill={text} fontFamily={mono}>tesseract ocr · omniparser</text>
        <text x="476" y="144" fontSize="8" fill={text} fontFamily={mono}>@ref chips [@eN] · iou cache</text>

        {/* Feed spatial ground to System 2 */}
        <path d="M464 125 L442 125" stroke={accentFaint} strokeWidth="1.4" strokeDasharray="4 3" markerEnd="url(#arrow-k)" />

        {/* Arrows to blinky-daemon */}
        <path d="M119 152 L119 186" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-k-bright)" />
        <path d="M335 152 L335 186" stroke={lineFaint} strokeWidth="1.4" markerEnd="url(#arrow-k)" />

        {/* 7. Actuation Core: blinky-daemon (Bottom Left/Center) */}
        <rect x="24" y="188" width="416" height="54" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="36" y="208" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">blinky-daemon // actuation core</text>
        <text x="36" y="222" fontSize="8" fill={text} fontFamily={mono}>linux: uinput virtual kbd/mouse · atspi accessibility · hyprland ipc</text>
        <text x="36" y="234" fontSize="8" fill={text} fontFamily={mono}>windows: sendinput · pywinauto · uia element tree</text>

        {/* 8. Expo Mobile Companion (Bottom Right) */}
        <rect x="464" y="188" width="152" height="54" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="476" y="208" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">expo mobile sentinel</text>
        <text x="476" y="222" fontSize="8" fill={text} fontFamily={mono}>wss :9001 · wol magic packet</text>
        <text x="476" y="234" fontSize="8" fill={accent} fontFamily={mono}>tls pinning · antigravity gate</text>

        {/* Bi-directional link daemon <-> mobile */}
        <path d="M440 215 L462 215" stroke={accentFaint} strokeWidth="1.2" strokeDasharray="3 3" />

        {/* Port callouts */}
        <text x="24" y="268" fontSize="8.5" fill={text} fontFamily={mono}>windows · x11 · wayland — dual-engine system 1/2 · sub-5ms reflex bypass · 1st global overall</text>
      </svg>
    );
  }

  if (project.slug === "voicenotes") {
    return (
      <svg viewBox="0 0 640 280" className="w-full h-auto" role="img" aria-label="VoiceNotes local-first architecture">
        <defs>
          <marker id="arrow-v" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L6,3 L0,6 z" fill={accentFaint} />
          </marker>
          <marker id="arrow-v-bright" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L6,3 L0,6 z" fill={accent} />
          </marker>
        </defs>

        {/* 1. Tri-Surface Clients & Secure Ingress */}
        <rect x="24" y="16" width="168" height="44" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="36" y="36" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">expo android app</text>
        <text x="36" y="50" fontSize="8" fill={text} fontFamily={mono}>120hz reanimated 4 · native</text>

        <rect x="204" y="16" width="168" height="44" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="216" y="36" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">neural dashboard</text>
        <text x="216" y="50" fontSize="8" fill={text} fontFamily={mono}>next.js 16 · web streaming</text>

        <rect x="384" y="16" width="232" height="44" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="396" y="36" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">tailscale funnel (https)</text>
        <text x="396" y="50" fontSize="8" fill={accent} fontFamily={mono}>signed-url audio stream · direct</text>

        {/* Downward links from clients */}
        <path d="M108 60 L108 82" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-v-bright)" />
        <path d="M288 60 L288 82" stroke={lineFaint} strokeWidth="1.2" />

        {/* 2. Offline Sync Queue */}
        <rect x="24" y="82" width="276" height="32" rx="6" fill="none" stroke={accentFaint} />
        <text x="36" y="102" fontSize="9" fill={accent} fontFamily={mono}>offline sync queue · idempotent tombstones</text>

        {/* 3. Multi-Model Engine Ladder (Top Right) */}
        <rect x="320" y="76" width="296" height="56" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="332" y="96" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">multi-model ollama ladder</text>
        <text x="332" y="110" fontSize="8" fill={text} fontFamily={mono}>gemma4:e4b (router/judge) · e2b (rag chat)</text>
        <text x="332" y="122" fontSize="8" fill={accent} fontFamily={mono}>per-role dispatch · adaptive 75% compaction</text>

        {/* Downward link from Sync Queue to FastAPI */}
        <path d="M162 114 L162 134" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-v-bright)" />

        {/* 4. FastAPI Neural Core (Bottom Left) */}
        <rect x="24" y="136" width="276" height="66" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="36" y="156" fontSize="10.5" fill={textBright} fontFamily={mono} fontWeight="600">fastapi neural core</text>
        <text x="36" y="172" fontSize="8" fill={text} fontFamily={mono}>4-field intent router [ctx, query, act, mode]</text>
        <text x="36" y="184" fontSize="8" fill={accent} fontFamily={mono}>confirmation gate · citation verification</text>
        <text x="36" y="196" fontSize="7.5" fill={text} fontFamily={mono}>faster-whisper transcription</text>

        {/* Core <-> Model Ladder */}
        <path d="M300 152 L320 108" stroke={lineFaint} strokeWidth="1.2" strokeDasharray="3 3" />

        {/* Core -> RAG Storage */}
        <path d="M300 174 L320 174" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-v-bright)" />

        {/* 5. Hybrid Storage & Semantic Vector Mesh (Bottom Right) */}
        <rect x="320" y="146" width="296" height="56" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="332" y="166" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">hybrid search // rrf fusion</text>
        <text x="332" y="180" fontSize="8" fill={text} fontFamily={mono}>pgvector (nomic-embed) + tsvector fts</text>
        <text x="332" y="192" fontSize="8" fill={accent} fontFamily={mono}>reciprocal rank fusion · lean context capping</text>

        {/* Footer info line */}
        <rect x="16" y="220" width="608" height="46" rx="10" fill="none" stroke={lineFaint} strokeDasharray="3 6" />
        <text x="28" y="238" fontSize="8.5" fill={text} fontFamily={mono}>zero cloud dependency anywhere in the loop — inference, embeddings, retrieval stay on private hardware</text>
        <text x="28" y="252" fontSize="8.5" fill={accent} fontFamily={mono}>174 tests passing · faster-whisper · signed-url streaming (tailscale funnel) · systemd deploy</text>
      </svg>
    );
  }

  if (project.slug === "fermas") {
    return (
      <svg viewBox="0 0 640 280" className="w-full h-auto" role="img" aria-label="Fermas pure-Rust autonomous AI agent architecture">
        <defs>
          <marker id="arrow-fr" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L6,3 L0,6 z" fill={accentFaint} />
          </marker>
          <marker id="arrow-fr-bright" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L6,3 L0,6 z" fill={accent} />
          </marker>
        </defs>

        {/* 1. Top Ingress: TUI -> Core State Machine -> LLM */}
        <rect x="24" y="16" width="180" height="44" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="36" y="36" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">fermas-cli // ratatui tui</text>
        <text x="36" y="50" fontSize="8" fill={text} fontFamily={mono}>zero node.js · native terminal ui</text>

        <path d="M204 38 L232 38" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-fr-bright)" />

        <rect x="234" y="16" width="200" height="44" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="246" y="36" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">fermas-core (tokio actor)</text>
        <text x="246" y="50" fontSize="8" fill={accent} fontFamily={mono}>byte-stable prompt cache prefix</text>

        <path d="M434 38 L462 38" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-fr-bright)" />

        <rect x="464" y="16" width="152" height="44" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="476" y="36" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">fermas-llm transport</text>
        <text x="476" y="50" fontSize="8" fill={text} fontFamily={mono}>anthropic · openrouter · ollama</text>

        {/* Downward links to subsystem tier */}
        <path d="M114 60 L114 84" stroke={lineFaint} strokeWidth="1.2" />
        <path d="M334 60 L334 84" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-fr-bright)" />
        <path d="M530 60 L530 84" stroke={lineFaint} strokeWidth="1.2" />

        {/* 2. Subsystem Tier: Memory/Skills, Tools/PTY, Linux Desktop Daemon */}
        <rect x="24" y="86" width="195" height="56" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="36" y="106" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">jit skill engine &amp; memory</text>
        <text x="36" y="120" fontSize="8" fill={text} fontFamily={mono}>procedural memory · wasm sandbox</text>
        <text x="36" y="132" fontSize="8" fill={accent} fontFamily={mono}>curator background telemetry</text>

        <rect x="231" y="86" width="200" height="56" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="243" y="106" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">fermas-tools // sandbox</text>
        <text x="243" y="120" fontSize="8" fill={text} fontFamily={mono}>portable-pty · ripgrep · cdp browser</text>
        <text x="243" y="132" fontSize="8" fill={accent} fontFamily={mono}>secret redaction · smart approvals</text>

        <rect x="443" y="86" width="173" height="56" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="455" y="106" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">fermas-daemon // linux os</text>
        <text x="455" y="120" fontSize="8" fill={text} fontFamily={mono}>niri &amp; hyprland wayland ipc</text>
        <text x="455" y="132" fontSize="8" fill={accent} fontFamily={mono}>uinput virtual kbd · pipewire</text>

        {/* Downward links to Orchestration & Storage Core */}
        <path d="M334 142 L334 166" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-fr-bright)" />

        {/* 3. Orchestration & Persistence Core (Bottom) */}
        <rect x="24" y="168" width="592" height="64" rx="10" fill="rgba(255,255,255,0.03)" stroke={line} />
        <g transform="translate(36, 186)">
          <text x="0" y="0" fontSize="10.5" fill={textBright} fontFamily={mono} fontWeight="600">fermas-orchestration // subagent dag scheduler</text>
          <text x="0" y="16" fontSize="8" fill={text} fontFamily={mono}>isolated child channels · schema validation · tick-locked cron</text>
          <text x="0" y="30" fontSize="8" fill={accent} fontFamily={mono}>telegram &amp; whatsapp multi-profile gateways</text>
        </g>
        <g transform="translate(370, 186)">
          <text x="0" y="0" fontSize="10.5" fill={textBright} fontFamily={mono} fontWeight="600">fermas-state // sqlite fts5</text>
          <text x="0" y="16" fontSize="8" fill={text} fontFamily={mono}>multi-profile isolation: Arc&lt;ProfileContext&gt;</text>
          <text x="0" y="30" fontSize="8" fill={accent} fontFamily={mono}>atomic rollback snapshots · zero gc pauses</text>
        </g>

        {/* Footer info line */}
        <text x="24" y="268" fontSize="8.5" fill={text} fontFamily={mono}>pure rust 2021 · 15 tokio crates · zero gc pauses · 1/10th memory footprint vs python runtime</text>
      </svg>
    );
  }

  if (project.slug === "simide") {
    return (
      <svg viewBox="0 0 640 280" className="w-full h-auto" role="img" aria-label="SimIDE C++ debugging & interactive physics simulation architecture">
        <defs>
          <marker id="arrow-sm" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L6,3 L0,6 z" fill={accentFaint} />
          </marker>
          <marker id="arrow-sm-bright" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L6,3 L0,6 z" fill={accent} />
          </marker>
        </defs>

        {/* 1. Source & Compile Ingress */}
        <rect x="24" y="16" width="168" height="44" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="36" y="36" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">user c++17 source</text>
        <text x="36" y="50" fontSize="8" fill={text} fontFamily={mono}>g++ / clang++ -g -O0 compile</text>

        <path d="M192 38 L220 38" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-sm-bright)" />

        {/* 2. DAP Execution Engine */}
        <rect x="222" y="16" width="220" height="44" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="234" y="36" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">dap debug adapter tracker</text>
        <text x="234" y="50" fontSize="8" fill={accent} fontFamily={mono}>native gdb / lldb execution process</text>

        <path d="M442 38 L470 38" stroke={lineFaint} strokeWidth="1.4" markerEnd="url(#arrow-sm)" />

        {/* 3. Live State Extractor */}
        <rect x="472" y="16" width="144" height="44" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="484" y="36" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">state extractor</text>
        <text x="484" y="50" fontSize="8" fill={text} fontFamily={mono}>heap nodes · call frames</text>

        {/* Downward links to Physics & Introspection */}
        <path d="M332 60 L332 84" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-sm-bright)" />

        {/* 4. Spring-Damper Physics Canvas (Middle) */}
        <rect x="24" y="86" width="592" height="74" rx="10" fill="rgba(255,255,255,0.02)" stroke={line} />
        <g transform="translate(36, 104)">
          <text x="0" y="0" fontSize="10.5" fill={textBright} fontFamily={mono} fontWeight="600">spring-damper physics canvas (d3-force integration)</text>
          <text x="0" y="16" fontSize="8.5" fill={text} fontFamily={mono}>dynamic pointer discovery [head, prev, curr, forward] · aliasing detection</text>
          <text x="0" y="32" fontSize="8.5" fill={accent} fontFamily={mono}>elastic springs with natural recoil · excalidraw-style pan &amp; zoom (0.35x - 2.5x)</text>
        </g>
        {/* Visual linked list node pair */}
        <g transform="translate(480, 94)">
          <rect x="0" y="6" width="50" height="26" rx="4" fill="rgba(255,255,255,0.04)" stroke={accent} strokeWidth="1.2" />
          <text x="12" y="23" fill="#ffffff" fontSize="9" fontFamily={mono}>10 | •</text>
          <path d="M50 19 L70 19" stroke={accent} strokeWidth="1.4" markerEnd="url(#arrow-sm-bright)" />
          <rect x="74" y="6" width="46" height="26" rx="4" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <text x="82" y="23" fill="#ffffff" fontSize="9" fontFamily={mono}>20 | ∅</text>
        </g>

        {/* Downward links to Presentation Tier */}
        <path d="M168 160 L168 184" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-sm-bright)" />
        <path d="M472 160 L472 184" stroke={lineFaint} strokeWidth="1.4" markerEnd="url(#arrow-sm)" />

        {/* 5. Pedagogical Explanations & CRT Protection (Bottom Left) */}
        <rect x="24" y="186" width="288" height="52" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="36" y="206" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">pedagogical teaching engine</text>
        <text x="36" y="220" fontSize="8" fill={text} fontFamily={mono}>plain-english assignment explanations</text>
        <text x="36" y="232" fontSize="8" fill={accent} fontFamily={mono}>crt boundary protection · return 0; exit lock</text>

        {/* 6. Live Output Terminal & Time Travel (Bottom Right) */}
        <rect x="328" y="186" width="288" height="52" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="340" y="206" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">terminal &amp; time travel</text>
        <text x="340" y="220" fontSize="8" fill={text} fontFamily={mono}>std::cout &amp; printf emulated terminal stream</text>
        <text x="340" y="232" fontSize="8" fill={accent} fontFamily={mono}>non-destructive step backward / forward</text>

        {/* Footer info line */}
        <text x="24" y="268" fontSize="8.5" fill={text} fontFamily={mono}>vs code extension · gdb/lldb dap bridge · d3-force physics · leetcode &amp; bst traversals · production vsix</text>
      </svg>
    );
  }

  if (project.slug === "fermas-vscode") {
    return (
      <svg viewBox="0 0 640 280" className="w-full h-auto" role="img" aria-label="Fermas-VSCode execution engine architecture">
        <defs>
          <marker id="arrow-f" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L6,3 L0,6 z" fill={accentFaint} />
          </marker>
          <marker id="arrow-f-bright" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L6,3 L0,6 z" fill={accent} />
          </marker>
        </defs>

        {/* 1. Source In */}
        <rect x="24" y="16" width="150" height="44" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="36" y="36" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">arbitrary source code</text>
        <text x="36" y="50" fontSize="8" fill={text} fontFamily={mono}>js/ts · python · rust</text>

        {/* Arrow: Source -> Interpreter */}
        <path d="M174 38 L208 38" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-f-bright)" />

        {/* 2. Omniscient AST Interpreter */}
        <rect x="210" y="16" width="200" height="44" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="222" y="36" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">ast step interpreter</text>
        <text x="222" y="50" fontSize="8" fill={accent} fontFamily={mono}>zero host toolchains · no compiler installs</text>

        {/* Arrow: Interpreter -> Snapshots */}
        <path d="M410 38 L444 38" stroke={lineFaint} strokeWidth="1.4" markerEnd="url(#arrow-f)" />

        {/* 3. Snapshot Protocol */}
        <rect x="446" y="16" width="170" height="44" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="458" y="36" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">immutable snapshots</text>
        <text x="458" y="50" fontSize="8" fill={text} fontFamily={mono}>MemorySnapshot[] contract</text>

        {/* Split arrows to middle layer */}
        <path d="M280 60 C 260 76, 200 82, 162 96" fill="none" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-f-bright)" />
        <path d="M340 60 C 360 76, 420 82, 468 96" fill="none" stroke={lineFaint} strokeWidth="1.4" markerEnd="url(#arrow-f)" />

        {/* 4. Scope & Pointer Introspection Box (Middle Left) */}
        <rect x="24" y="98" width="276" height="56" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="36" y="118" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">heap &amp; pointer introspection</text>
        <text x="36" y="132" fontSize="8" fill={accent} fontFamily={mono}>auto-inferred badges: [left] [right] [i] [ptr]</text>
        <text x="36" y="144" fontSize="8" fill={text} fontFamily={mono}>cell read/write glow · recursion call-tree</text>

        {/* 5. Tri-Lingual Concurrency Swimlanes (Middle Right) */}
        <rect x="320" y="98" width="296" height="56" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="332" y="118" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">concurrency event-loop swimlanes</text>
        <text x="332" y="132" fontSize="8" fill={textBright} fontFamily={mono}>js: stack → microtasks (strict priority) → timers</text>
        <text x="332" y="144" fontSize="8" fill={accent} fontFamily={mono}>py: asyncio ready queue · rust: lazy future (0 cpu)</text>

        {/* Arrows to Frontend Presentation Layer */}
        <path d="M162 154 L162 186" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-f-bright)" />
        <path d="M468 154 L468 186" stroke={lineFaint} strokeWidth="1.4" markerEnd="url(#arrow-f)" />

        {/* 6. Native VS Code Host Box (Bottom Left) */}
        <rect x="24" y="188" width="276" height="52" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="36" y="208" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">native vs code editor host</text>
        <text x="36" y="222" fontSize="8" fill={text} fontFamily={mono}>codelens [⚡ run in visualizer] · gutter sync</text>
        <text x="36" y="234" fontSize="8" fill={accent} fontFamily={mono}>inlay hints: /* [tick 3: nums[left]=0] */</text>

        {/* 7. React 19 / Vite Webview Dock Box (Bottom Right) */}
        <rect x="320" y="188" width="296" height="52" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="332" y="208" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">react 19 / vite webview dock</text>
        <text x="332" y="222" fontSize="8" fill={text} fontFamily={mono}>secondary sidebar dock · time-travel scrubber</text>
        <text x="332" y="234" fontSize="8" fill={text} fontFamily={mono}>predict-first interactive pedagogical checks</text>

        {/* Footer info line */}
        <text x="24" y="268" fontSize="8.5" fill={text} fontFamily={mono}>velocity hackathon 2026 1st place · 4-hr build · zero compiler dependencies · production vsix</text>
      </svg>
    );
  }

  if (project.slug === "raintrace") {
    return (
      <svg viewBox="0 0 640 280" className="w-full h-auto" role="img" aria-label="RainTrace spatiotemporal flood mesh architecture">
        <defs>
          <marker id="arrow-r" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L6,3 L0,6 z" fill={accentFaint} />
          </marker>
          <marker id="arrow-r-bright" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L6,3 L0,6 z" fill={accent} />
          </marker>
        </defs>

        {/* 1. CCTV Video Ingress */}
        <rect x="24" y="16" width="160" height="44" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="36" y="36" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">cctv camera feeds</text>
        <text x="36" y="50" fontSize="8" fill={text} fontFamily={mono}>25-30 fps · 8-frame sliding window</text>

        <path d="M184 38 L212 38" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-r-bright)" />

        {/* 2. Spatiotemporal Model */}
        <rect x="214" y="16" width="220" height="44" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="226" y="36" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">mobilenetv2 + gru model</text>
        <text x="226" y="50" fontSize="8" fill={accent} fontFamily={mono}>100% accuracy · 0% FAR @ thr=0.02</text>

        <path d="M434 38 L462 38" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-r-bright)" />

        {/* 3. Disdrometer Benchmark */}
        <rect x="464" y="16" width="152" height="44" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="476" y="36" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">ground truth scoring</text>
        <text x="476" y="50" fontSize="8" fill={text} fontFamily={mono}>laser disdrometer verified</text>

        {/* Downward link to 100m Lattice */}
        <path d="M324 60 L324 84" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-r-bright)" />

        {/* 4. 100m Micro-Lattice Mesh & Delta WebSockets */}
        <rect x="24" y="86" width="592" height="74" rx="10" fill="rgba(255,255,255,0.02)" stroke={line} />
        <g transform="translate(36, 104)">
          <text x="0" y="0" fontSize="10.5" fill={textBright} fontFamily={mono} fontWeight="600">100m micro-lattice road-weather mesh (amritsar 5km radius)</text>
          <text x="0" y="16" fontSize="8.5" fill={text} fontFamily={mono}>9,119 virtual surveillance towers · 2 cameras per tower @ 180° diagonal tiling</text>
          <text x="0" y="32" fontSize="8.5" fill={accent} fontFamily={mono}>pure delta-encoded websocket broadcasts (1 hz tick) → 99.7% bandwidth reduction</text>
        </g>
        {/* Micro-lattice dot grid */}
        <g transform="translate(485, 96)">
          {Array.from({ length: 4 }).map((_, r) =>
            Array.from({ length: 7 }).map((_, c) => (
              <circle
                key={`${r}-${c}`}
                cx={c * 16}
                cy={r * 12}
                r={1.8}
                fill={(r + c) % 3 === 0 ? accent : "rgba(255,255,255,0.15)"}
              />
            ))
          )}
        </g>

        {/* Downward link to GIS Presentation & Privacy Layer */}
        <path d="M324 160 L324 184" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-r-bright)" />

        {/* 5. GIS Map Presentation (Bottom Left) */}
        <rect x="24" y="186" width="280" height="52" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="36" y="206" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">osm dynamic road shader</text>
        <text x="36" y="220" fontSize="8" fill={text} fontFamily={mono}>81,557 openstreetmap road segments</text>
        <text x="36" y="232" fontSize="8" fill={accent} fontFamily={mono}>multi-class level-of-detail flood shading</text>

        {/* 6. Privacy by Construction (Bottom Right) */}
        <rect x="320" y="186" width="296" height="52" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="332" y="206" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">privacy-by-construction flow</text>
        <text x="332" y="220" fontSize="8" fill={text} fontFamily={mono}>video processed at edge &amp; discarded instantly</text>
        <text x="332" y="232" fontSize="8" fill={accent} fontFamily={mono}>server receives only sparse float precipitation reports</text>

        {/* Footer info line */}
        <text x="24" y="268" fontSize="8.5" fill={text} fontFamily={mono}>optical rainfall telemetry · 9,119 towers · 99.7% bandwidth savings · zero surveillance video centralized</text>
      </svg>
    );
  }

  if (project.slug === "blechat") {
    return (
      <svg viewBox="0 0 640 280" className="w-full h-auto" role="img" aria-label="BLEchat constraint-driven peer-to-peer protocol architecture">
        <defs>
          <marker id="arrow-b" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L6,3 L0,6 z" fill={accentFaint} />
          </marker>
          <marker id="arrow-b-bright" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L6,3 L0,6 z" fill={accent} />
          </marker>
        </defs>

        {/* 1. 4-Step Mutual Handshake FSM (Top Row) */}
        <rect x="24" y="16" width="592" height="44" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="36" y="34" fontSize="9.5" fill={textBright} fontFamily={mono} fontWeight="600">mutual 4-step handshake protocol (state machine)</text>
        <text x="36" y="48" fontSize="8" fill={accent} fontFamily={mono}>client → init · server → ack · client → confirm · server → confirm_ack (mutual success lock)</text>

        <path d="M320 60 L320 82" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-b-bright)" />

        {/* 2. Frozen Wire-Frame Specification (Middle Top) */}
        <rect x="24" y="84" width="592" height="46" rx="8" fill="rgba(255,255,255,0.02)" stroke={line} />
        <text x="36" y="100" fontSize="9" fill={textBright} fontFamily={mono} fontWeight="600">frozen wire-frame protocol</text>
        <g transform="translate(36, 108)">
          {[
            { label: "TYPE", w: 55 },
            { label: "FLAGS", w: 60 },
            { label: "MSG_ID", w: 75 },
            { label: "CHUNK_IDX", w: 90 },
            { label: "TOTAL", w: 65 },
            { label: "TTL", w: 50 },
            { label: "PAYLOAD (MTU-ADAPTIVE)", w: 175 },
          ].reduce((acc, f, i) => {
            const x = acc.offset;
            acc.nodes.push(
              <g key={f.label}>
                <rect x={x} y="0" width={f.w} height="16" rx="3" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" />
                <text x={x + f.w / 2} y="11" textAnchor="middle" fontSize="7.5" fill={i === 6 ? accent : textBright} fontFamily={mono}>{f.label}</text>
              </g>
            );
            acc.offset += f.w + 4;
            return acc;
          }, { offset: 0, nodes: [] as React.ReactNode[] }).nodes}
        </g>

        {/* Downward links to transport & reliability layer */}
        <path d="M162 130 L162 152" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-b-bright)" />
        <path d="M470 130 L470 152" stroke={lineFaint} strokeWidth="1.2" />

        {/* 3. Reliable Chunking & GATT Transfer (Bottom Left) */}
        <rect x="24" y="154" width="280" height="66" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="36" y="174" fontSize="10.5" fill={textBright} fontFamily={mono} fontWeight="600">reliable gatt chunking engine</text>
        <text x="36" y="190" fontSize="8" fill={text} fontFamily={mono}>dynamic mtu negotiation · 1 chunk per write callback</text>
        <text x="36" y="202" fontSize="8" fill={accent} fontFamily={mono}>atomic reassembly · ack emitted only on full verify</text>
        <text x="36" y="214" fontSize="7.5" fill={text} fontFamily={mono}>zero packet drops across android 13–16</text>

        {/* 4. Session Layer Hardening (Bottom Right) */}
        <rect x="320" y="154" width="296" height="66" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="332" y="174" fontSize="10.5" fill={textBright} fontFamily={mono} fontWeight="600">session hardening &amp; audit logging</text>
        <text x="332" y="190" fontSize="8" fill={text} fontFamily={mono}>rolling msg_id replay defense · ttl packet expiration</text>
        <text x="332" y="202" fontSize="8" fill={accent} fontFamily={mono}>link-drop recovery · deterministic peer selection</text>
        <text x="332" y="214" fontSize="7.5" fill={text} fontFamily={mono}>strict state transition logs as protocol contracts</text>

        {/* Footer info line */}
        <text x="24" y="268" fontSize="8.5" fill={text} fontFamily={mono}>blechat protocol v1.0 · zero cloud/wifi/cellular · 4-step mutual handshake · frozen wire format</text>
      </svg>
    );
  }

  if (project.slug === "theblackbox") {
    return (
      <svg viewBox="0 0 640 280" className="w-full h-auto" role="img" aria-label="TheBlackBox local-first widget platform architecture">
        <defs>
          <marker id="arrow-t" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L6,3 L0,6 z" fill={accentFaint} />
          </marker>
          <marker id="arrow-t-bright" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L6,3 L0,6 z" fill={accent} />
          </marker>
        </defs>

        {/* 1. Top Control Layer: Canvas, Manifest Runtime, AES Vault */}
        <rect x="24" y="16" width="190" height="44" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="36" y="36" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">freeform canvas engine</text>
        <text x="36" y="50" fontSize="8" fill={text} fontFamily={mono}>react-rnd · multi-canvas · snap</text>

        <rect x="226" y="16" width="230" height="44" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="238" y="36" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">manifest widget runtime</text>
        <text x="238" y="50" fontSize="8" fill={accent} fontFamily={mono}>schema-driven forms · json portability</text>

        <rect x="468" y="16" width="148" height="44" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="480" y="36" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">client aes vault</text>
        <text x="480" y="50" fontSize="8" fill={text} fontFamily={mono}>encrypted local secrets</text>

        {/* Connection from top to widget bus */}
        <path d="M119 60 L119 82" stroke={lineFaint} strokeWidth="1.2" />
        <path d="M341 60 L341 82" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-t-bright)" />
        <path d="M542 60 L542 82" stroke={lineFaint} strokeWidth="1.2" />

        {/* 2. 14+ Built-In Widget Deck */}
        <rect x="24" y="84" width="592" height="44" rx="8" fill="rgba(255,255,255,0.02)" stroke={lineFaint} />
        {[
          { x: 34, name: "custom_api", badge: "json inspector" },
          { x: 132, name: "kanban", badge: "subtasks & dnd" },
          { x: 230, name: "focus_session", badge: "pomodoro / charts" },
          { x: 332, name: "google_cal", badge: "month crud" },
          { x: 428, name: "gmail_inbox", badge: "query presets" },
          { x: 524, name: "news_reader", badge: "readability" },
        ].map((w) => (
          <g key={w.name}>
            <rect x={w.x} y="90" width="90" height="32" rx="5" fill="rgba(255,255,255,0.03)" stroke={line} />
            <text x={w.x + 8} y="103" fontSize="8.5" fill={textBright} fontFamily={mono} fontWeight="600">{w.name}</text>
            <text x={w.x + 8} y="115" fontSize="7" fill={accent} fontFamily={mono}>{w.badge}</text>
          </g>
        ))}

        {/* Connection to Local Core */}
        <path d="M189 128 L189 152" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-t-bright)" />

        {/* 3. Local-First Core Store (Bottom Left) */}
        <rect x="24" y="154" width="330" height="84" rx="10" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="38" y="176" fontSize="11" fill={textBright} fontFamily={mono} fontWeight="600">local-first core (zustand)</text>
        <text x="38" y="194" fontSize="8.5" fill={text} fontFamily={mono}>0ms optimistic ui latency · instant localStorage persistence</text>
        <text x="38" y="208" fontSize="8.5" fill={text} fontFamily={mono}>multi-canvas switching · undo/redo · mobile deck layouts</text>
        <text x="38" y="224" fontSize="8.5" fill={accent} fontFamily={mono}>100% functional offline without cloud connectivity</text>

        {/* Arrow to Sync & OAuth */}
        <path d="M354 174 L378 174" stroke={accent} strokeWidth="1.4" className="stroke-animate" markerEnd="url(#arrow-t-bright)" />
        <path d="M354 216 L378 216" stroke={lineFaint} strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#arrow-t)" />

        {/* 4. Supabase Hybrid Sync (Bottom Right Top) */}
        <rect x="380" y="154" width="236" height="38" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="392" y="170" fontSize="9.5" fill={textBright} fontFamily={mono} fontWeight="600">supabase sync engine</text>
        <text x="392" y="183" fontSize="8" fill={text} fontFamily={mono}>debounced push · offline queue · realtime</text>

        {/* 5. Server-Isolated OAuth (Bottom Right Bottom) */}
        <rect x="380" y="200" width="236" height="38" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="392" y="216" fontSize="9.5" fill={textBright} fontFamily={mono} fontWeight="600">server-isolated oauth</text>
        <text x="392" y="229" fontSize="8" fill={accent} fontFamily={mono}>httponly cookies · 0 client token leakage</text>

        {/* Footer info line */}
        <text x="24" y="268" fontSize="8.5" fill={text} fontFamily={mono}>local-first freeform canvas · 14+ widgets · manifest sdk · client aes vault · zero cloud lock-in</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 640 280" className="w-full h-auto" role="img" aria-label="Smart Attendance 4-layer anti-proxy physical presence verification architecture">
      <defs>
        <marker id="arrow-s" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L6,3 L0,6 z" fill={accentFaint} />
        </marker>
        <marker id="arrow-s-bright" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L6,3 L0,6 z" fill={accent} />
        </marker>
      </defs>

      {/* 1. Student Intent & Role Ingress */}
      <rect x="24" y="16" width="168" height="44" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
      <text x="36" y="36" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">student presence claim</text>
      <text x="36" y="50" fontSize="8" fill={text} fontFamily={mono}>session initiation / scan</text>

      <path d="M192 38 L220 38" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-s-bright)" />

      {/* 2. Institutional Role Gates */}
      <rect x="222" y="16" width="394" height="44" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
      <text x="234" y="34" fontSize="9.5" fill={textBright} fontFamily={mono} fontWeight="600">role-based institutional governance</text>
      <text x="234" y="48" fontSize="8" fill={accent} fontFamily={mono}>student (scan) · professor (session qrSecret generator) · admin (audit overrides)</text>

      {/* Downward links to 3 verification pillars */}
      <path d="M120 60 L120 84" stroke={lineFaint} strokeWidth="1.2" />
      <path d="M320 60 L320 84" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-s-bright)" />
      <path d="M520 60 L520 84" stroke={lineFaint} strokeWidth="1.2" />

      {/* 3. Three Independent Verification Pillars */}
      {/* Pillar 1: Haversine GPS Geofence */}
      <rect x="24" y="86" width="186" height="66" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
      <text x="36" y="106" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">layer 1: gps geofence</text>
      <text x="36" y="120" fontSize="8" fill={text} fontFamily={mono}>haversine distance formula</text>
      <text x="36" y="132" fontSize="8" fill={accent} fontFamily={mono}>meter-level boundary check</text>
      <text x="36" y="144" fontSize="7.5" fill={text} fontFamily={mono}>must be inside classroom</text>

      {/* Pillar 2: 10s Dynamic QR Code */}
      <rect x="224" y="86" width="192" height="66" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
      <text x="236" y="106" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">layer 2: rotating qr (10s)</text>
      <text x="236" y="120" fontSize="8" fill={text} fontFamily={mono}>totp HMAC-derived token</text>
      <text x="236" y="132" fontSize="8" fill={accent} fontFamily={mono}>screenshots expire in 10s</text>
      <text x="236" y="144" fontSize="7.5" fill={text} fontFamily={mono}>defeats forwarded code fraud</text>

      {/* Pillar 3: Two-Factor Email OTP */}
      <rect x="430" y="86" width="186" height="66" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
      <text x="442" y="106" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">layer 3: email otp (2fa)</text>
      <text x="442" y="120" fontSize="8" fill={text} fontFamily={mono}>time-limited smtp verification</text>
      <text x="442" y="132" fontSize="8" fill={accent} fontFamily={mono}>institutional inbox binding</text>
      <text x="442" y="144" fontSize="7.5" fill={text} fontFamily={mono}>prevents shared credentials</text>

      {/* Convergence to Immutable Prisma Truth */}
      <path d="M117 152 L117 174 L320 174" stroke={lineFaint} strokeWidth="1.2" />
      <path d="M320 152 L320 186" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-s-bright)" />
      <path d="M523 152 L523 174 L320 174" stroke={lineFaint} strokeWidth="1.2" />

      {/* 4. Layer 4: Immutable Prisma Audit Trail (Bottom) */}
      <rect x="24" y="188" width="592" height="52" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
      <g transform="translate(36, 206)">
        <text x="0" y="0" fontSize="10" fill={textBright} fontFamily={mono} fontWeight="600">layer 4: immutable prisma relational persistence</text>
        <text x="0" y="14" fontSize="8" fill={text} fontFamily={mono}>AttendanceRecord [unique: sessionId_studentId] · AttendanceAttempt failure logs</text>
        <text x="0" y="26" fontSize="8" fill={accent} fontFamily={mono}>AttendanceOverride audit logging · zero simultaneous claims permitted</text>
      </g>

      {/* Footer info line */}
      <text x="24" y="268" fontSize="8.5" fill={text} fontFamily={mono}>4-factor anti-proxy physical defense · geofencing + rotating qr + email otp + immutable prisma audit</text>
    </svg>
  );
});

/**
 * The blueprints are hand-composed against a 640x280 grid, so shrinking them
 * to a phone width crushes the 8-unit labels to ~3px and the diagram stops
 * reading as a diagram. Hold a readable minimum width and let narrow screens
 * pan across it instead of scaling the type into the ground.
 */
export function ProjectDiagram({ project }: { project: Project }) {
  return (
    <div className="w-full overflow-x-auto overscroll-x-contain">
      <div className="min-w-[760px]">
        <Diagram project={project} />
      </div>
    </div>
  );
}
