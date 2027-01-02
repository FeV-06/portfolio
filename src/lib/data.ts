export const profile = {
  name: "Gourish Julka",
  alias: "FeV",
  role: "Backend & Systems Developer",
  focus: "Distributed & Local-First Applications",
  bio: "Backend & systems developer. I build agentic backends, local-first platforms, and ML meshes that run without the cloud — hackathon-proven across desktop agents, in-editor execution engines, and rainfall detection from traffic cameras.",
  location: "Amritsar, India",
  email: "fev.gjulka@gmail.com",
  github: "https://github.com/FeV-06",
  linkedin: "https://linkedin.com/in/gourish-julka-472a1632b",
  x: "https://x.com/FeV_06",
};

export const education = {
  school: "Guru Nanak Dev University (GNDU), Amritsar",
  degree: "B.Tech in Electronics and Computer Engineering (ECM)",
  graduation: "Expected 2028",
  cgpa: "7.58 / 10",
};

export const skills = [
  {
    group: "Languages",
    items: ["Rust", "Python", "TypeScript", "C++", "C", "SQL", "Bash", "Kotlin", "x86 Assembly"],
  },
  {
    group: "Backend",
    items: ["FastAPI", "Node.js", "REST API design", "WebSocket & SSE streaming", "Prisma ORM", "Supabase (PostgreSQL)", "pytest"],
  },
  {
    group: "AI / LLM",
    items: ["Ollama (local inference)", "LangChain", "Vector Databases", "LLM function/tool calling", "MCP", "ONNX Runtime", "PyTorch (inference)"],
  },
  {
    group: "Systems & DevOps",
    items: ["Linux (advanced)", "systemd services", "Docker", "Git", "Networking (TCP/UDP, BLE)", "AES-256 encryption", "Tailscale"],
  },
  {
    group: "Frontend",
    items: ["React", "Next.js", "React Native / Expo", "TailwindCSS", "Framer Motion"],
  },
  {
    group: "Core areas",
    items: ["System design", "Distributed systems", "Local-first architecture", "Offline-first sync", "Real-time systems", "API architecture"],
  },
];

export const interests = [
  { title: "Distributed Systems", desc: "High-availability architecture and consensus protocols." },
  { title: "Protocols", desc: "Transport layers, BLE, and machine-to-machine communication." },
  { title: "Local-First", desc: "Offline-first apps that sync without owning your data." },
  { title: "Security", desc: "Encryption fundamentals, end-to-end by default." },
];

export const achievements = [
  {
    title: "1st Place — Velocity Hackathon 2026",
    org: "TSS, GNDU",
    desc: "Built Fermas-VSCode, an in-editor DSA execution and visual debugging extension, within a 4-hour time constraint.",
    year: "2026",
  },
  {
    title: "1st Global Overall — Namespace HACKHAZARDS' 2026",
    org: "Hacker House Goa",
    desc: "Blinky, team of 4. Handled backend architecture and the Windows-to-Linux port.",
    year: "2026",
  },
  {
    title: "3rd Place — Technovista Hackathon",
    org: "GNDU Departmental",
    desc: "Departmental hackathon placement.",
    year: "2025",
  },
];

export const activity = [
  "Regular data structures & algorithms practice on LeetCode and GeeksforGeeks.",
  "Merged PR #1 into social-detective (OSINT): CUDA face embedding at 19 ms per face vs 175 ms on CPU (9x faster), plus a pipeline fix that lifted an unmatchable image from 31% to 98.9% match confidence. 114 tests passing.",
  "Advanced Linux user (Arch Linux daily driver): Hyprland desktop, systemd user services, self-hosted AI infrastructure (Ollama, Docker model gateways).",
];

export type Project = {
  slug: string;
  name: string;
  short: string;
  category: string;
  tags: string[];
  stack: string[];
  link?: string;
  repo?: string;
  year: string;
  role: string;
  accent: { r: string; g: string; b: string };
  image: string;
  challenge: string;
  approach: string[];
  outcome: string[];
};

/** Featured — the resume's case-study projects, in priority order. */
export const projects: Project[] = [
  {
    slug: "blinky",
    name: "Blinky",
    short:
      "Autonomous AI desktop tutor & computer-use agent. Dual-engine architecture (System 1 reflex fast-path + System 2 agentic loop), full Windows-to-Linux Wayland/Hyprland port, spatial OCR/@ref grounding, and an authenticated Expo mobile companion.",
    category: "AI / Desktop Agent",
    tags: ["1st Global Overall", "Dual-Engine (System 1/2)", "Linux Port", "Computer-Use"],
    stack: ["Rust", "Tauri 2", "Python", "Tokio", "TypeScript", "React 19", "Expo", "uinput"],
    link: "https://github.com/KingSahil/Blinky",
    repo: "https://github.com/KingSahil/Blinky",
    year: "2026",
    role: "Backend architecture, Linux port & agent loop",
    accent: { r: "167", g: "139", b: "250" },
    image: "/assets/projects/blinky.png",
    challenge:
      "Desktop agents that automate real software suffer from two fatal bottlenecks: multi-second conversational latency when executing simple OS tasks through LLMs, and brittle coordinate targeting across divergent display compositors (Windows UIA vs Linux Wayland/Hyprland). The platform needed sub-5ms reflex execution, robust spatial screen grounding, and zero-compromise Linux parity.",
    approach: [
      "Architected a dual-engine agent loop (System 1 & System 2): built a fast-path reflex classifier that intercepts atomic system commands (volume, media, window management, lock) and executes them directly via blinky-daemon in <5ms without LLM overhead.",
      "Engineered the full Windows-to-Linux port: built the pure-Rust blinky-daemon with native Hyprland/Wayland compositor bindings, PipeWire screen capture, kernel uinput virtual keyboard/mouse actuation, and ATSPI accessibility tree parsing.",
      "Built the spatial computer-use perception pipeline: fused high-speed Tesseract OCR and OmniParser YOLO detection to index on-screen targets with stable @ref tags (@eN) and normalized bounding boxes, cached and attached directly to daemon frame buffers.",
      "Integrated cross-runtime MCP schema normalization with time/step circuit breakers and a mobile companion (Expo/React Native) featuring OkHttp TLS cert pinning and an Antigravity human-in-the-loop approval gate.",
    ],
    outcome: [
      "1st Global Overall at Namespace HACKHAZARDS' 2026 (Hacker House Goa; team of 4).",
      "Sub-5ms reflex latency on atomic OS controls via System 1 fast-path vs ~1,200ms roundtrip through remote LLMs.",
      "Complete Linux desktop parity: unified agent loop driving native X11 and Wayland/Hyprland GUI automation with zero external cloud dependencies for local execution.",
    ],
  },
  {
    slug: "voicenotes",
    name: "VoiceNotes",
    short:
      "Privacy-first voice intelligence platform. Local-first tri-surface architecture (120Hz Expo Android app, Next.js 16 Neural Dashboard, Dockerized FastAPI backend), 4-field intent router RAG gate, faster-whisper, and Ollama-served LLMs running end-to-end with zero cloud dependencies.",
    category: "Local-First / AI Platform",
    tags: ["Privacy-First", "Offline Sync", "Hybrid RAG (RRF)", "174 Tests Passing"],
    stack: ["FastAPI", "Expo / React Native", "Next.js 16", "Ollama", "pgvector", "faster-whisper", "Tailscale Funnel", "Docker"],
    year: "2025",
    role: "Lead Systems Architect & Full-Stack Developer",
    accent: { r: "34", g: "197", b: "94" },
    image: "/assets/projects/voicenotes.png",
    challenge:
      "Voice recordings represent deeply intimate personal data. Commercial voice assistants upload audio and transcripts to cloud datacenters, creating privacy exposure and failing when offline. The architecture required complete local-first isolation: transcription, semantic embedding, LLM reasoning, and audio storage running entirely on private consumer hardware with zero cloud dependencies, backed by robust offline sync and multi-device streaming.",
    approach: [
      "Engineered a local-first tri-surface architecture: built a native Android Expo companion (React Native / Reanimated 4 at 120Hz), a Next.js 16 Neural Dashboard, and a Dockerized FastAPI backend serving local Ollama models (gemma4:e4b / e2b) and faster-whisper with zero cloud deps.",
      "Designed a 4-field structured intent router: analyzes queries across needs_context, retrieval_query, actions, and answer_mode to gate RAG retrieval, prevent hallucinated citations on action requests, and enforce a client-side confirmation gate before creating notes.",
      "Implemented multi-query hybrid search with Reciprocal Rank Fusion (RRF): combines pgvector semantic embeddings (nomic-embed-text) and PostgreSQL full-text search (tsvector) with citation verification ensuring only genuinely referenced notes attach to chat history.",
      "Built an engine capability ladder & adaptive context compaction: dynamically discovers model token limits, routes specialized roles (router, judge, summarizer, note intelligence), compacts active sessions at 75% limit, and streams signed audio over Tailscale Funnel (HTTPS).",
    ],
    outcome: [
      "174 backend unit & integration tests passing with zero failures.",
      "100% privacy-preserving local execution: zero audio, vector, or prompt leakage outside the user's private network.",
      "Resilient offline sync queue: mobile mutations drain idempotently upon reconnection with tombstone soft-deletes.",
    ],
  },
  {
    slug: "fermas",
    name: "Fermas",
    short:
      "Pure-Rust autonomous AI agent runtime. High-throughput async actor model across 15 Tokio crates, byte-stable prompt caching, Ratatui TUI, JIT skill discovery, and native Linux desktop daemon.",
    category: "Systems / Autonomous Agents",
    tags: ["Pure Rust", "Async Actor Runtime", "Prompt Cache Integrity", "Ratatui TUI"],
    stack: ["Rust", "Tokio", "Ratatui", "SQLite FTS5", "uinput", "PipeWire", "WASM"],
    repo: "https://github.com/FeV-06/fermas-private",
    year: "2026",
    role: "Lead Systems Architect & Runtime Engineer",
    accent: { r: "239", g: "68", b: "68" },
    image: "/assets/projects/fermas.png",
    challenge:
      "Traditional Python agent frameworks suffer from garbage collection pauses, heavy memory footprints (>1.5 GB), fragile global state, and non-deterministic prompt cache invalidation that destroys LLM prefix caching. Building an autonomous agent in pure Rust required an actor-based runtime with sub-millisecond turn cycles, strict prompt-cache byte stability, and safe Linux desktop automation.",
    approach: [
      "Architected a modular 15-crate pure-Rust agent runtime on Tokio: decoupled state machines (fermas-core), model transport (fermas-llm), TUI presentation (fermas-tui), tool execution (fermas-tools), and subagent orchestration (fermas-orchestration).",
      "Enforced strict prompt cache integrity: guaranteed byte-stable system prompts (SOUL.md, AGENTS.md) and strict user/assistant turn alternation to achieve 100% KV prefix cache hits across Anthropic, OpenRouter, and Ollama sessions.",
      "Engineered a JIT skill engine with procedural memory: dynamic SKILL.md parsing with sandboxed WASM/C-ABI execution (wasmtime/libloading) and automated background curator usage telemetry.",
      "Built native Linux desktop daemon (fermas-daemon): integrated MIT Niri and Hyprland Wayland compositors, PipeWire video frame capture, and a persistent kernel uinput virtual keyboard/mouse device.",
    ],
    outcome: [
      "1/10th memory footprint and instant cold-start compared to Python agent runtimes with zero garbage collection overhead.",
      "100% byte-stable prompt caching prefix verified across multi-turn sessions, reducing token latency by up to 70%.",
      "Unified single static binary deploying zero external runtime dependencies with bundled SQLite FTS5 session persistence.",
    ],
  },
  {
    slug: "theblackbox",
    name: "TheBlackBox",
    short:
      "Local-first personal control center & modular widget platform. Freeform draggable canvas, schema-driven manifest widget engine, client-side AES security vault, and hybrid Supabase realtime sync.",
    category: "Full-Stack / Local-First",
    tags: ["Local-First", "Canvas & Widget SDK", "OAuth Vault", "Realtime Sync"],
    stack: ["Next.js 16", "React 19", "TypeScript", "Zustand", "Supabase", "TailwindCSS", "Framer Motion", "react-rnd"],
    link: "https://the-black-box.vercel.app/dashboard",
    year: "2025",
    role: "Lead Architect & Full-Stack Developer",
    accent: { r: "202", g: "138", b: "4" },
    image: "/assets/projects/theblackbox.png",
    challenge:
      "Productivity workflows fragment across dozens of disconnected web apps and browser tabs. Existing dashboard tools are either rigid, static grids with fixed built-in widgets or cloud-locked admin panels that introduce network latency on everyday actions and expose private API credentials in unencrypted cloud databases.",
    approach: [
      "Architected a local-first freeform widget canvas (react-rnd + Zustand) with multi-canvas switching, snap-to-grid, independent mobile deck ordering, and instantaneous optimistic persistence to localStorage.",
      "Engineered an extensible manifest-driven widget engine: decoupled runtime execution from UI manifests, enabling schema-driven custom widget authoring, JSON import/export portability, and a custom API widget with deep JSON response path inspection.",
      "Built hybrid cloud synchronization over Supabase PostgreSQL: implemented an offline mutation queue with debounced background pushes, soft-delete reconciliation, and Realtime WebSocket multi-device sync.",
      "Implemented client-side vault encryption & server-isolated OAuth: encrypted third-party API tokens in local state before disk persistence, and quarantined Google OAuth tokens strictly in server-side HttpOnly cookies with on-demand refresh helpers.",
    ],
    outcome: [
      "Shipped live production platform at the-black-box.vercel.app/dashboard supporting 14+ built-in widgets (Kanban, Focus sessions, Gmail, Calendar, Custom API).",
      "Zero-latency local-first execution: all canvas moves, widget interactions, and task CRUD resolve optimistically on-device with zero network wait.",
      "Complete configuration portability: full dashboards and custom widget manifests export to portable JSON bundles with zero cloud lock-in.",
    ],
  },
  {
    slug: "simide",
    name: "SimIDE",
    short:
      "Real-time C++ debugging & interactive DSA algorithm simulation directly in VS Code. Real C++17 execution over native GDB/LLDB via Debug Adapter Protocol (DAP), spring-damper physics canvas (d3-force), dynamic pointer discovery, and CRT boundary protection.",
    category: "Dev Tools / Simulation",
    tags: ["C++17 Debugger", "DAP Protocol", "Physics Canvas", "VS Code Extension"],
    stack: ["TypeScript", "C++17", "GDB / LLDB", "VS Code API", "DAP", "d3-force", "Vite"],
    link: "https://github.com/KingSahil/Simide",
    repo: "https://github.com/KingSahil/Simide",
    year: "2026",
    role: "Co-Architect & Core Engine Developer",
    accent: { r: "14", g: "165", b: "233" },
    image: "/assets/projects/simide.png",
    challenge:
      "Mastering memory management and pointer-based data structures in C++ is notoriously difficult: raw hexadecimal addresses in debugger variable panes (e.g. 0x74a3b0) are impossible to visualize as connected graphs, while disconnected browser visualizers disconnect learners from real language servers, build tasks, and compiler diagnostics.",
    approach: [
      "Built genuine debugger orchestration on the Debug Adapter Protocol (DAP): compiles native C++17 with debug flags (-g -O0), coordinates with GDB/LLDB across process boundaries, and captures live heap and stack state upon every step.",
      "Engineered dynamic pointer discovery via source regex and line thresholds: automatically identifies and tracks pointer movements across function calls (printList, reverseList) without hardcoding variable names.",
      "Developed a spring-damper physics canvas (integrated with d3-force): renders interactive bodies connected by elastic springs with Excalidraw-style pan/zoom (0.35x–2.5x), live pointer aliasing alerts, and pedagogical plain-English explanations.",
      "Implemented detached allocation tracking & CRT boundary protection: tracks newly allocated heap nodes before pointer linkage and cleanly detects return 0 / C-runtime exit routines without visual diagram flickering.",
    ],
    outcome: [
      "Live interactive simulation backed by real native C++17 binaries and GDB/LLDB execution rather than pre-rendered animations.",
      "Packaged as a production VSIX extension (simide-ide-0.1.1.vsix) with comprehensive examples (LeetCode 206 reversals, OOP lists, BST traversals).",
      "Seamless multi-file switching and zero-distraction debugging suppressing noisy background terminals.",
    ],
  },
  {
    slug: "cev",
    name: "CeV",
    short:
      "Privacy-first, ultra-low-latency remote trackpad, keyboard, gyro air-mouse, media deck, and HEVC/UDP display streamer for Arch Linux (Niri & Hyprland) and Android. Pure-Rust daemon backed by a custom 0xC2 AEAD protocol and native Jetpack Compose client.",
    category: "Systems / Remote Workstation",
    tags: ["v1.0.0 Released", "Rust + Android", "HEVC / UDP Stream", "Wayland Native"],
    stack: ["Rust", "Tokio", "Kotlin", "Jetpack Compose", "JNI", "NVENC (H.264 / HEVC)", "0xC2 AEAD", "Linux uinput", "Wayland"],
    link: "https://github.com/FeV-06/CeV/releases/tag/v1.0.0",
    repo: "https://github.com/FeV-06/CeV",
    year: "2027",
    role: "Sole Architect & Systems Engineer",
    accent: { r: "202", g: "138", b: "4" },
    image: "/assets/projects/cev.svg",
    challenge:
      "Controlling and viewing a Linux desktop from a phone usually means pushing everyday keystrokes and screen frames through cloud relays, fighting sluggish VNC/RDP lag, or accepting broken Wayland support across compositors. CeV delivers a zero-cloud, hardware-accelerated remote workstation deck that stays responsive on LAN, USB, and mobile data over Tailscale.",
    approach: [
      "Engineered a zero-allocation Rust wire protocol (0xC2 ChaCha20-Poly1305 AEAD over unbuffered UDP + TCP_NODELAY) with per-session key rotation, 64-bit replay protection, and automatic TCP fallback on restrictive networks.",
      "Built the native Arch Linux daemon (cevd) with direct kernel /dev/uinput injection, native Niri and Hyprland IPC (Lua hl.dsp.* & legacy dispatchers), PipeWire/MPRIS control, and a pipelined wl_shm wlr-screencopy → NVENC ULL H.264/HEVC encoder.",
      "Designed a Tailscale-safe 1152 B UDP video lane with kernel TCP tuning (IP_TOS, TCP_NOTSENT_LOWAT, TIOCOUTQ backpressure), 3-slot recycled raw-frame buffer pools, and live preset/codec/transport switching without dropping the session.",
      "Shipped a native 240Hz+ Android Jetpack Compose client bridged to Rust (cev-core) via JNI, featuring CeV Hub (hero status, host carousel, LAN-first QR pairing, USB adb TCP mode), fullscreen zero-chrome PAD UX, gyro air-mouse, and a live IME bridge with sensitive-field suppression.",
    ],
    outcome: [
      "Published public v1.0.0 release on GitHub with prebuilt cevd (x86_64) and R8-minified CeV-1.0.0.apk (arm64-v8a), plus a pure-bash dynamic TUI installer for fresh Arch installs (Niri & Hyprland) with manual/guided sudo modes.",
      "Live Wayland capture test verified 103.5 fps (311 AUs, 6 keyframes) at 2560×1440@120 with NVENC ULL; HEVC/UDP streaming confirmed working on Android over mobile internet via Tailscale.",
      "Workspace test suite passing (cev-proto: 2, cev-core: 6, cevd: 33 passed / 6 ignored) plus Android release lint, R8 assembly, and unit tests (HostPriorityTest, TypingViewportTest).",
    ],
  },
];

/** Archive — earlier work, demoted to the secondary strip but still fully documented. */
export const archive: Project[] = [
  {
    slug: "fermas-vscode",
    name: "Fermas-VSCode",
    short:
      "In-editor code execution & algorithm visualizer. Omniscient AST step interpreter for JS/TS, Python, and Rust running directly in VS Code — zero host toolchains, auto-inferred pointer badges, and live tri-lingual concurrency swimlanes.",
    category: "Dev Tools / Visualizer",
    tags: ["1st Place Winner", "AST Step Interpreter", "Tri-Lingual Concurrency", "VS Code"],
    stack: ["TypeScript", "Rust", "VS Code API", "React 19", "AST", "Vite", "TailwindCSS"],
    link: "https://github.com/Aizen-sys957/fermas-vscode",
    repo: "https://github.com/Aizen-sys957/fermas-vscode",
    year: "2026",
    role: "Lead Architect & Engine Developer, 4-hour build",
    accent: { r: "59", g: "130", b: "246" },
    image: "/assets/projects/fermas-vscode.png",
    challenge:
      "Developers learning data structures and concurrency step through code blind: they cannot see scope bindings filling, pointers mutating across heap structures, or the runtime interleaving between call stacks, microtasks, and event loops. Existing visualizers either require heavyweight host toolchains (Python/Rust compilers) installed locally or only support toy, hardcoded algorithms.",
    approach: [
      "Engineered an in-editor omniscient AST step interpreter: parses and steps through arbitrary JS/TS, Python, and Rust code with zero host toolchains or local runtime compiler installs required.",
      "Implemented auto-inferred heap pointer badges: statically analyzes array index operations in active stack frames to project dynamic colored pointer badges (left, right, i, ptr) directly above indexed heap array cells with read/write glowing.",
      "Built tri-lingual concurrency event-loop swimlanes: models JavaScript eager Promises (call stack → microtask queue priority → macrotask timers), Python cooperative coroutines (asyncio ready queue), and Rust lazy pull-based Future state machines (zero CPU execution until explicitly polled).",
      "Deep native editor integration: built CodeLens triggers (⚡ Run in Fermas), synchronized gutter markers, live recursion call-tree unwinding, and statement-level inlay hints (/* [Tick 3: nums[left]=0, nums[right]=2] */).",
    ],
    outcome: [
      "1st Place at Velocity Hackathon 2026 (TSS, GNDU; built under a 4-hour constraint).",
      "Zero-toolchain instant execution: runs and visualizes three language paradigms in a self-contained webview sandbox on clean machines without local compiler dependencies.",
      "Packaged as a production VSIX extension (fermas-0.1.0.vsix) with decoupled host/webview contracts consuming immutable memory snapshots.",
    ],
  },
  {
    slug: "raintrace",
    name: "RainTrace",
    short:
      "Hyperlocal rainfall detection & urban flood mesh. MobileNetV2 + GRU spatiotemporal network turns municipal traffic cameras into optical rain gauges feeding a 100 m micro-lattice road-weather simulation over Amritsar.",
    category: "ML / Geospatial",
    tags: ["Computer Vision", "Privacy-First", "100m Micro-Lattice", "GIS"],
    stack: ["Python", "PyTorch", "FastAPI", "React", "Leaflet", "WebSockets", "OpenStreetMap"],
    repo: "https://github.com/FeV-06/RainTrace-private",
    year: "2025",
    role: "Lead Systems Architect & ML Engineer",
    accent: { r: "34", g: "211", b: "238" },
    image: "/assets/projects/raintrace.png",
    challenge:
      "Municipalities need real-time, street-by-street flood awareness during monsoon storms without deploying expensive physical rain gauge hardware on every intersection. Centralizing raw CCTV surveillance video creates massive bandwidth saturation and severe citizen privacy violations.",
    approach: [
      "Trained a MobileNetV2 + GRU spatiotemporal deep learning model on 8-frame (5-second) sliding windows across 25–30 fps traffic camera video to quantify optical rainfall signals without physical sensors.",
      "Engineered a 100 m square micro-lattice road-weather mesh simulating 9,119 virtual surveillance towers over a 5 km urban radius in Amritsar on an ESRI Dark Canvas.",
      "Built pure delta-encoded WebSocket streaming on a 1 Hz FastAPI tick loop, achieving 99.7% bandwidth reduction over full grid state broadcasts.",
      "Implemented privacy by construction: camera streams are processed at the edge and discarded; the central server renders road flood states across 81,557 OpenStreetMap (OSM) road segments purely from sparse float reports.",
    ],
    outcome: [
      "100.0% accuracy on in-domain surveillance benchmarks (4/4, 0% False Alarm Rate @ threshold=0.02) validated against laser-disdrometer ground truth.",
      "99.7% network bandwidth savings via delta-compressed WebSocket road network updates.",
      "Privacy preserved by construction: zero raw surveillance video leaves the camera node; city flood maps generate purely from sparse telemetry.",
    ],
  },
  {
    slug: "blechat",
    name: "BLEchat",
    short:
      "Constraint-driven peer-to-peer messaging protocol over Bluetooth Low Energy. Custom 4-step mutual handshake state machine, dynamic MTU negotiation, reliable packet chunking, and session hardening on Android 13–16.",
    category: "Systems / Mobile Protocols",
    tags: ["P2P Protocol", "Offline-First", "State Machines", "Android BLE"],
    stack: ["Kotlin", "Jetpack Compose", "Android BLE GATT", "Coroutines", "State Machines"],
    link: "https://github.com/FeV-06/BLEchat",
    repo: "https://github.com/FeV-06/BLEchat",
    year: "2025",
    role: "Lead Protocol Architect & Android Developer",
    accent: { r: "34", g: "197", b: "94" },
    image: "/assets/projects/blechat.png",
    challenge:
      "Bluetooth Low Energy is an inherently lossy, asynchronous, and fragile transport: packets drop silently, MTU limits vary by radio chipset, and concurrent callbacks cause hard GATT race conditions. Building a serverless chat system required designing a formal communication protocol from scratch with guaranteed message delivery, flow control, and session hardening.",
    approach: [
      "Engineered a strict 4-step mutual handshake state machine (HANDSHAKE_INIT → ACK → CONFIRM → CONFIRM_ACK) enforcing mutual SUCCESS verification and deterministic client/server role allocation before data transmission.",
      "Defined a frozen wire-frame protocol ([TYPE][FLAGS][MSG_ID][CHUNK_IDX][TOTAL][TTL][PAYLOAD]) with dynamic MTU adaptation and serialized single-chunk transmission locked to BLE write callbacks.",
      "Implemented atomic message reassembly and explicit ACK/NACK signaling emitted only after full payload verification, eliminating partial message corruption.",
      "Hardened session security against hostile transport states: enforced rolling message IDs for replay protection, TTL packet expiration, link-drop recovery, and detailed protocol audit logging.",
    ],
    outcome: [
      "Guaranteed reliable message delivery over lossy Bluetooth transport with zero packet loss or race-condition crashes across Android 13–16 devices.",
      "100% serverless peer-to-peer operation requiring zero internet, cellular signal, or centralized coordination.",
      "Frozen protocol specification (BLEChat Protocol v1.0) with formal state machine transitions and audit verification contracts.",
    ],
  },
  {
    slug: "smart-attendance",
    name: "Smart Attendance",
    short:
      "Multi-tier anti-proxy physical presence verification platform. 4-factor physical defense combining Haversine GPS geofencing, 10-second rotating cryptographic QR codes, email OTPs, and immutable Prisma audit trails.",
    category: "Systems / Auth & Security",
    tags: ["Anti-Proxy Auth", "GPS Geofencing", "Rotating QR (TOTP)", "Prisma ORM"],
    stack: ["React", "Node.js", "Express", "TypeScript", "PostgreSQL", "Prisma ORM", "Nodemailer"],
    repo: "https://github.com/FeV-06/fev-attendance-system-local",
    year: "2024",
    role: "Lead Full-Stack & Systems Developer",
    accent: { r: "59", g: "130", b: "246" },
    image: "/assets/projects/smart-attendance.png",
    challenge:
      "Traditional attendance logging fails on one fundamental axis: presence is claimed, not proven. Students routinely share credentials, forward QR code screenshots across group chats, or fake their locations to game attendance quotas. The system had to turn proxy attendance into an insurmountable physical impossibility.",
    approach: [
      "Architected a multi-role institutional workflow across Student, Professor, and Administrator personas with strict privilege boundaries.",
      "Implemented meter-level GPS geofencing validation using the Haversine formula to enforce physical perimeter presence within the classroom before session interaction.",
      "Engineered 10-second rotating dynamic QR codes generated from session-specific cryptographic secrets (qrSecret) and epoch timestamps, rendering forwarded screenshots expired in moments.",
      "Integrated dual-factor email OTP verification over SMTP and enforced database relational constraints in Prisma ORM with unique composite keys ([sessionId, studentId]) and full audit logs of failed attempts.",
    ],
    outcome: [
      "Defeats proxy attendance by construction: marking attendance requires bypassing GPS geofencing, 10-second rotating tokens, and two-factor OTPs simultaneously.",
      "Immutable institutional record keeping: automated AttendanceRecord table with separate AttendanceAttempt failure logging and AttendanceOverride accountability.",
      "Deployed and verified across university classroom sessions with zero multi-device proxy fraud.",
    ],
  },
];

export const allProjects: Project[] = [...projects, ...archive];

/** Compact strip — the resume's "other projects", one line each. */
export const sideProjects = [
  {
    name: "ReV",
    note: "Local-first developer handover engine (Rust + Next.js): turns selected Git, GitHub & Slack evidence into reviewable handovers with quote-checked citations, departure interviews, and VS Code/MCP integrations.",
  },
  {
    name: "GridWatch",
    note: "Android power outage sentinel (Kotlin): detects mains disconnection → UDP 9898 triple broadcast → desktop listener with 15 s auto-hibernate countdown & critical desktop OSD.",
  },
  {
    name: "Social Detective",
    note: "OSINT facial recognition pipeline. Merged upstream PR #1: GPU CUDA embeddings at 19 ms/face vs 175 ms on CPU (9x faster), 98.9% match confidence, 114 tests passing.",
  },
  {
    name: "Voice Indic RAG",
    note: "Low-latency non-LLM multilingual retrieval pipeline for Indic languages with semantic chunking and zero-hallucination guardrails (Hacker House Goa 2026 build).",
  },
  {
    name: "Punjab Rain Mesh",
    note: "Privacy-first GIS rainfall simulation over Amritsar (FastAPI + React/Leaflet) with canvas per-segment street coloring computed purely from sparse tower reports.",
  },
  {
    name: "VoiceOverlay",
    note: "On-device whisper.cpp + llama.cpp NEON (Whisper Tiny, Gemma 4 E2B, Qwen) offline dictation overlay for Android with full-width morphing pill, keyboard clearance hover, and VoiceNotes AIDL.",
  },
  {
    name: "Punjab Crop Doctor",
    note: "Offline-first Android crop-diagnosis app (Expo SDK 52) running quantized on-device TFLite models against PAU Package of Practices agronomy knowledge base with zero cloud dependency.",
  },
  {
    name: "HackScout",
    note: "Deterministic Devpost, Devfolio & Unstop hackathon scout Telegram bot (Python + uv) with SQLite WAL storage, priority push alerts, and automated 24h/48h deadline monitors.",
  },
];

export const nav = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
];
