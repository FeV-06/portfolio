import { memo } from "react";
import type { Project } from "@/lib/data";

/**
 * Hand-composed SVG architecture diagrams — one per project.
 * Monochrome hairlines + accent strokes; small caps labels; no images.
 * Each reads as a technical blueprint of the system the case study claims.
 */
export const ProjectDiagram = memo(function ProjectDiagram({ project }: { project: Project }) {
  const { r, g, b } = project.accent;
  const accent = `rgb(${r}, ${g}, ${b})`;
  const accentFaint = `rgba(${r}, ${g}, ${b}, 0.35)`;
  const line = "rgba(255,255,255,0.16)";
  const lineFaint = "rgba(255,255,255,0.08)";
  const text = "rgba(240,240,240,0.55)";
  const textBright = "rgba(240,240,240,0.85)";
  const mono = "var(--font-mono), monospace";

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
      <svg viewBox="0 0 640 280" className="w-full h-auto" role="img" aria-label="RainTrace rainfall mesh architecture">
        <defs>
          <marker id="arrow-r" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L6,3 L0,6 z" fill={accentFaint} />
          </marker>
        </defs>

        {/* Cameras */}
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={40 + i * 90} y="24" width="70" height="40" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
            <text x={52 + i * 90} y="48" fontSize="8" fill={textBright} fontFamily={mono}>cam {i + 1}</text>
          </g>
        ))}
        <text x="40" y="86" fontSize="9" fill={text} fontFamily={mono}>municipal traffic cameras</text>

        {/* Model */}
        <path d="M300 44 L370 44" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-r)" />
        <rect x="372" y="18" width="230" height="52" rx="10" fill="rgba(255,255,255,0.03)" stroke={line} />
        <text x="386" y="40" fontSize="11" fill={textBright} fontFamily={mono} fontWeight="600">mobilenetv2 + gru</text>
        <text x="386" y="58" fontSize="8" fill={text} fontFamily={mono}>spatiotemporal — video → rain signal</text>

        {/* Lattice */}
        <path d="M487 70 L487 108" stroke={accent} strokeWidth="1.6" className="stroke-animate" markerEnd="url(#arrow-r)" />
        <rect x="40" y="110" width="560" height="88" rx="12" fill="rgba(255,255,255,0.02)" stroke={lineFaint} />
        {Array.from({ length: 7 }).map((_, row) =>
          Array.from({ length: 14 }).map((_, col) => (
            <rect
              key={`${row}-${col}`}
              x={56 + col * 38}
              y={122 + row * 11}
              width="30"
              height="7"
              rx="1.5"
              fill={(row + col) % 5 === 0 ? accentFaint : "rgba(255,255,255,0.045)"}
            />
          ))
        )}
        <text x="56" y="212" fontSize="9" fill={text} fontFamily={mono}>100 m micro-lattice road-weather mesh — street-by-street flood awareness</text>

        {/* Privacy flow */}
        <rect x="16" y="228" width="608" height="44" rx="12" fill="none" stroke={lineFaint} strokeDasharray="3 6" />
        <text x="30" y="248" fontSize="9" fill={text} fontFamily={mono}>privacy-first data flow: the server never knows where rain actually is</text>
        <text x="30" y="264" fontSize="9" fill={accent} fontFamily={mono}>renders streets purely from sparse tower reports — never ground truth</text>
      </svg>
    );
  }

  if (project.slug === "blechat") {
    return (
      <svg viewBox="0 0 640 280" className="w-full h-auto" role="img" aria-label="BLEchat mesh relay architecture">
        <defs>
          <marker id="arrow-b" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L6,3 L0,6 z" fill={accentFaint} />
          </marker>
        </defs>

        {[
          { x: 40, id: "A" },
          { x: 260, id: "B" },
          { x: 480, id: "C" },
        ].map((n) => (
          <g key={n.id}>
            <rect x={n.x} y="60" width="120" height="64" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
            <text x={n.x + 14} y={86} fontSize="11" fill={textBright} fontFamily={mono} fontWeight="600">{n.id}</text>
            <text x={n.x + 14} y={104} fontSize="9" fill={text} fontFamily={mono}>device</text>
          </g>
        ))}

        <path d="M160 92 C 210 130, 230 130, 268 104" fill="none" stroke={accentFaint} strokeWidth="1.5" strokeDasharray="5 5" markerEnd="url(#arrow-b)" />
        <path d="M382 102 C 430 130, 450 130, 490 92" fill="none" stroke={accentFaint} strokeWidth="1.5" strokeDasharray="5 5" markerEnd="url(#arrow-b)" />

        <text x="196" y="150" fontSize="9" fill={text} fontFamily={mono}>AES-256 link</text>
        <text x="424" y="150" fontSize="9" fill={text} fontFamily={mono}>relay hop</text>

        <rect x="16" y="10" width="608" height="180" rx="12" fill="none" stroke={lineFaint} strokeDasharray="3 6" />
        <text x="30" y="200" fontSize="9" fill={text} fontFamily={mono}>no servers · no wi-fi · no cell — radio links only</text>

        <path d="M100 220 C 200 262, 440 262, 540 220" fill="none" stroke={accentFaint} strokeWidth="1" strokeDasharray="2 4" />
        <text x="215" y="268" fontSize="9" fill={text} fontFamily={mono}>multi-hop relay extends range beyond one radio link</text>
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
    <svg viewBox="0 0 640 280" className="w-full h-auto" role="img" aria-label="Smart Attendance layered verification architecture">
      <defs>
        <marker id="arrow-s" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L6,3 L0,6 z" fill={accentFaint} />
        </marker>
      </defs>

      <rect x="48" y="30" width="120" height="64" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
      <text x="62" y="56" fontSize="11" fill={textBright} fontFamily={mono} fontWeight="600">student</text>
      <text x="62" y="74" fontSize="9" fill={text} fontFamily={mono}>claims presence</text>

      <path d="M110 170 C 60 220, 60 250, 110 258 C 160 250, 160 220, 110 170 z" fill="none" stroke={accentFaint} strokeWidth="1.2" strokeDasharray="4 4" />
      <circle cx="110" cy="214" r="4" fill={accent} />
      <text x="140" y="218" fontSize="9" fill={text} fontFamily={mono}>geo-fence — must be inside</text>

      <rect x="260" y="150" width="70" height="70" rx="6" fill="none" stroke={line} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={270 + i * 17} y={160 + (i % 2) * 17} width="12" height="12" fill={accentFaint} rx="1" />
      ))}
      <text x="248" y="242" fontSize="9" fill={text} fontFamily={mono}>rotates / 10s</text>

      <rect x="380" y="150" width="120" height="70" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
      <text x="394" y="176" fontSize="11" fill={textBright} fontFamily={mono} fontWeight="600">OTP</text>
      <text x="394" y="194" fontSize="9" fill={text} fontFamily={mono}>time-limited,</text>
      <text x="394" y="208" fontSize="9" fill={text} fontFamily={mono}>email-verified</text>

      <path d="M168 62 C 300 62, 320 100, 480 132" fill="none" stroke={accentFaint} strokeWidth="1.2" markerEnd="url(#arrow-s)" />
      <path d="M295 124 C 380 124, 420 132, 480 142" fill="none" stroke={accentFaint} strokeWidth="1.2" markerEnd="url(#arrow-s)" />
      <path d="M440 120 C 460 128, 470 134, 480 140" fill="none" stroke={accentFaint} strokeWidth="1.2" markerEnd="url(#arrow-s)" />

      <rect x="480" y="130" width="130" height="60" rx="8" fill="rgba(255,255,255,0.03)" stroke={line} />
      <text x="494" y="154" fontSize="11" fill={textBright} fontFamily={mono} fontWeight="600">verdict</text>
      <text x="494" y="172" fontSize="9" fill={text} fontFamily={mono}>all layers independent</text>
    </svg>
  );
});
