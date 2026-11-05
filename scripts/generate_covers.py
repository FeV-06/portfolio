import os
import subprocess

OUT_DIR = "/home/fev/GitRepos/portfolio/public/assets/projects"
os.makedirs(OUT_DIR, exist_ok=True)

def render_svg_to_png(svg_content, out_png_path):
    temp_svg = out_png_path.replace(".png", ".temp.svg")
    with open(temp_svg, "w") as f:
        f.write(svg_content)
    subprocess.run(["magick", temp_svg, out_png_path], check=True)
    if os.path.exists(temp_svg):
        os.remove(temp_svg)
    print(f"Generated {out_png_path}")

# Common SVG elements:
# Background: #070709
# Subtle grid: 48px cell, rgba(255,255,255,0.03)
# Window border: rgba(255,255,255,0.08)
# Window header with macOS-style dots and title bar

def get_grid_defs(accent_hex):
    return f"""
    <defs>
      <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
        <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(255,255,255,0.025)" stroke-width="1"/>
      </pattern>
      <linearGradient id="glow-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="{accent_hex}" stop-opacity="0.15"/>
        <stop offset="100%" stop-color="{accent_hex}" stop-opacity="0.0"/>
      </linearGradient>
      <filter id="glow-blur" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="6"/>
      </filter>
    </defs>
    """

# 1. BLINKY
def create_blinky_svg():
    accent = "#a78bfa"
    accent_rgb = "167, 139, 250"
    return f"""<svg width="1200" height="750" viewBox="0 0 1200 750" xmlns="http://www.w3.org/2000/svg">
  {get_grid_defs(accent)}
  <!-- Background -->
  <rect width="1200" height="750" fill="#070709"/>
  <rect width="1200" height="750" fill="url(#grid)"/>

  <!-- Radial ambient glow -->
  <circle cx="1000" cy="200" r="320" fill="{accent}" opacity="0.08" filter="url(#glow-blur)"/>
  <circle cx="200" cy="600" r="280" fill="{accent}" opacity="0.05" filter="url(#glow-blur)"/>

  <!-- Main Window Container -->
  <g transform="translate(60, 50)">
    <!-- Window Frame -->
    <rect width="1080" height="650" rx="16" fill="#0b0c10" stroke="rgba(255,255,255,0.09)" stroke-width="1.2"/>
    
    <!-- Top Bar -->
    <path d="M 0 16 Q 0 0 16 0 L 1064 0 Q 1080 0 1080 16 L 1080 48 L 0 48 Z" fill="#0f1117" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
    
    <!-- Window Controls -->
    <circle cx="24" cy="24" r="5" fill="#ef4444"/>
    <circle cx="42" cy="24" r="5" fill="#f59e0b"/>
    <circle cx="60" cy="24" r="5" fill="#10b981"/>

    <!-- Window Title -->
    <text x="90" y="28" fill="rgba(240,240,240,0.85)" font-family="monospace" font-size="12" font-weight="600">blinky.app/agent // AGENTIC TOOL LOOP &amp; MCP RUNTIME</text>

    <!-- Top Status Badge -->
    <g transform="translate(860, 12)">
      <rect width="200" height="24" rx="12" fill="rgba({accent_rgb}, 0.12)" stroke="{accent}" stroke-width="1"/>
      <circle cx="14" cy="12" r="3.5" fill="{accent}"/>
      <text x="26" y="16" fill="{accent}" font-family="monospace" font-size="10" font-weight="700">1ST GLOBAL OVERALL</text>
    </g>

    <!-- Inner Content Area -->
    <!-- Column 1: MCP & Tool Registry (Left) -->
    <g transform="translate(30, 70)">
      <rect width="320" height="550" rx="12" fill="#12141c" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
      
      <!-- Panel Header -->
      <text x="20" y="32" fill="{accent}" font-family="monospace" font-size="11" font-weight="700">MCP TOOL REGISTRY // ALLOWLIST</text>
      <text x="20" y="48" fill="rgba(240,240,240,0.4)" font-family="monospace" font-size="9">SCHEMA-NORMALIZED DISCOVERY</text>

      <!-- Tool Items -->
      <g transform="translate(20, 68)">
        <rect width="280" height="48" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba({accent_rgb}, 0.3)" stroke-width="1"/>
        <text x="14" y="22" fill="#ffffff" font-family="monospace" font-size="11" font-weight="600">mcp__filesystem__read</text>
        <text x="14" y="38" fill="rgba(240,240,240,0.45)" font-family="monospace" font-size="9">status: allowed · budget: ok</text>
      </g>

      <g transform="translate(20, 126)">
        <rect width="280" height="48" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba({accent_rgb}, 0.3)" stroke-width="1"/>
        <text x="14" y="22" fill="#ffffff" font-family="monospace" font-size="11" font-weight="600">computer_use__uia_locate</text>
        <text x="14" y="38" fill="rgba(240,240,240,0.45)" font-family="monospace" font-size="9">python automation layer · active</text>
      </g>

      <g transform="translate(20, 184)">
        <rect width="280" height="48" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
        <text x="14" y="22" fill="#ffffff" font-family="monospace" font-size="11" font-weight="600">os_shell__execute</text>
        <text x="14" y="38" fill="rgba(240,240,240,0.45)" font-family="monospace" font-size="9">sandboxed x11 / wayland</text>
      </g>

      <!-- Circuit Breakers Status Box -->
      <g transform="translate(20, 252)">
        <rect width="280" height="130" rx="8" fill="rgba(0,0,0,0.4)" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <text x="16" y="26" fill="{accent}" font-family="monospace" font-size="10" font-weight="700">CIRCUIT BREAKER GUARDS</text>
        
        <text x="16" y="52" fill="rgba(240,240,240,0.7)" font-family="monospace" font-size="10">Repeated Call Trap: <tspan fill="#10b981">ARMED (0)</tspan></text>
        <text x="16" y="74" fill="rgba(240,240,240,0.7)" font-family="monospace" font-size="10">Step Budget Cap: <tspan fill="{accent}">12 / 20 steps</tspan></text>
        <text x="16" y="96" fill="rgba(240,240,240,0.7)" font-family="monospace" font-size="10">JSON Fallback: <tspan fill="#10b981">READY</tspan></text>
        <text x="16" y="116" fill="rgba(240,240,240,0.4)" font-family="monospace" font-size="9">timeout breaker: 45s hard cutoff</text>
      </g>

      <!-- Port Matrix -->
      <g transform="translate(20, 400)">
        <text x="0" y="18" fill="rgba(240,240,240,0.5)" font-family="monospace" font-size="10" font-weight="600">CROSS-PLATFORM ARCHITECTURE</text>
        <rect x="0" y="28" width="85" height="24" rx="4" fill="rgba(255,255,255,0.04)"/>
        <text x="12" y="44" fill="rgba(240,240,240,0.8)" font-family="monospace" font-size="9">Windows</text>
        
        <rect x="95" y="28" width="85" height="24" rx="4" fill="rgba({accent_rgb},0.15)" stroke="{accent}" stroke-width="1"/>
        <text x="110" y="44" fill="{accent}" font-family="monospace" font-size="9">Linux X11</text>
        
        <rect x="190" y="28" width="90" height="24" rx="4" fill="rgba({accent_rgb},0.15)" stroke="{accent}" stroke-width="1"/>
        <text x="202" y="44" fill="{accent}" font-family="monospace" font-size="9">Wayland</text>
      </g>

      <text x="20" y="520" fill="rgba(240,240,240,0.3)" font-family="monospace" font-size="9">HACKHAZARDS '26 · TAURI + PYTHON</text>
    </g>

    <!-- Column 2: Agent Tool Execution Stream (Center & Right) -->
    <g transform="translate(370, 70)">
      <!-- Top Stream Header -->
      <rect width="680" height="340" rx="12" fill="#12141c" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
      
      <text x="24" y="32" fill="{accent}" font-family="monospace" font-size="11" font-weight="700">EXECUTION TELEMETRY // REAL-TIME TOOL LOOP</text>
      
      <!-- Terminal / Code Stream Box -->
      <g transform="translate(24, 48)">
        <rect width="632" height="268" rx="8" fill="#08090d" stroke="rgba(255,255,255,0.04)" stroke-width="1"/>
        
        <text x="20" y="30" fill="rgba(240,240,240,0.4)" font-family="monospace" font-size="10">&gt; [MODEL_INIT] provider=openai_compatible model=deepseek-v3.1 mode=native_tools</text>
        <text x="20" y="55" fill="rgba(240,240,240,0.9)" font-family="monospace" font-size="11">&gt; <tspan fill="{accent}">[STEP 01]</tspan> Goal: 'Inspect compiler output and patch memory leak'</text>
        <text x="20" y="80" fill="#10b981" font-family="monospace" font-size="11">&gt; invoke tool: computer_use__uia_locate(query="Cargo build error")</text>
        <text x="40" y="105" fill="rgba(240,240,240,0.6)" font-family="monospace" font-size="10">↳ OCR Match: [x=640, y=320, conf=0.982] · Window="VS Code"</text>
        <text x="20" y="135" fill="rgba(240,240,240,0.9)" font-family="monospace" font-size="11">&gt; <tspan fill="{accent}">[STEP 02]</tspan> Schema normalize payload: mcp__filesystem__read(path="src/main.rs")</text>
        <text x="40" y="160" fill="rgba(240,240,240,0.6)" font-family="monospace" font-size="10">↳ 142 lines ingested into reasoning window · Breaker: 0 hits</text>
        <text x="20" y="190" fill="#10b981" font-family="monospace" font-size="11">&gt; invoke tool: os_shell__execute(cmd="cargo check --target x86_64-unknown-linux-gnu")</text>
        <text x="40" y="215" fill="rgba(240,240,240,0.6)" font-family="monospace" font-size="10">↳ Exit: 0 · Verified build passes on Linux Wayland</text>
        <text x="20" y="245" fill="{accent}" font-family="monospace" font-size="11">&gt; [STEP COMPLETED] Circuit breakers cleared · Handoff verified</text>
      </g>

      <!-- Bottom Split Cards -->
      <g transform="translate(0, 360)">
        <!-- Card Left: Agent Architecture -->
        <rect x="0" y="0" width="330" height="190" rx="12" fill="#12141c" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <text x="20" y="28" fill="{accent}" font-family="monospace" font-size="10" font-weight="700">SUB-PROCESS COUPLING</text>
        
        <g transform="translate(20, 44)">
          <rect width="290" height="34" rx="6" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.06)"/>
          <text x="12" y="22" fill="#ffffff" font-family="monospace" font-size="10">Rust / Tauri Core (Desktop Shell)</text>
        </g>
        <g transform="translate(20, 86)">
          <rect width="290" height="34" rx="6" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.06)"/>
          <text x="12" y="22" fill="{accent}" font-family="monospace" font-size="10">Python Backend (OCR, UIA, Tool Loops)</text>
        </g>
        <g transform="translate(20, 128)">
          <rect width="290" height="34" rx="6" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.06)"/>
          <text x="12" y="22" fill="#ffffff" font-family="monospace" font-size="10">Expo Companion App (WebSocket Bridge)</text>
        </g>

        <!-- Card Right: Hackathon Metrics -->
        <rect x="350" y="0" width="330" height="190" rx="12" fill="#12141c" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <text x="370" y="28" fill="{accent}" font-family="monospace" font-size="10" font-weight="700">VERIFICATION METRICS</text>
        
        <g transform="translate(370, 48)">
          <text x="0" y="16" fill="rgba(240,240,240,0.5)" font-family="monospace" font-size="10">GLOBAL RANK</text>
          <text x="0" y="44" fill="#ffffff" font-family="monospace" font-size="24" font-weight="800">1ST PLACE</text>
          
          <text x="160" y="16" fill="rgba(240,240,240,0.5)" font-family="monospace" font-size="10">SURFACES</text>
          <text x="160" y="44" fill="{accent}" font-family="monospace" font-size="24" font-weight="800">WIN + LINUX</text>

          <text x="0" y="85" fill="rgba(240,240,240,0.5)" font-family="monospace" font-size="10">TOOL PROTOCOL</text>
          <text x="0" y="105" fill="#ffffff" font-family="monospace" font-size="12" font-weight="600">Model Context Protocol (MCP)</text>

          <text x="0" y="125" fill="rgba(240,240,240,0.4)" font-family="monospace" font-size="9">Built with KingSahil team @ Hacker House Goa 2026</text>
        </g>
      </g>
    </g>
  </g>
</svg>"""

# 2. VOICENOTES
def create_voicenotes_svg():
    accent = "#22c55e"
    accent_rgb = "34, 197, 94"
    return f"""<svg width="1200" height="750" viewBox="0 0 1200 750" xmlns="http://www.w3.org/2000/svg">
  {get_grid_defs(accent)}
  <!-- Background -->
  <rect width="1200" height="750" fill="#070709"/>
  <rect width="1200" height="750" fill="url(#grid)"/>

  <!-- Radial ambient glow -->
  <circle cx="250" cy="220" r="300" fill="{accent}" opacity="0.07" filter="url(#glow-blur)"/>
  <circle cx="950" cy="550" r="320" fill="{accent}" opacity="0.06" filter="url(#glow-blur)"/>

  <!-- Main Window Frame -->
  <g transform="translate(60, 50)">
    <rect width="1080" height="650" rx="16" fill="#0b0c10" stroke="rgba(255,255,255,0.09)" stroke-width="1.2"/>
    
    <!-- Top Bar -->
    <path d="M 0 16 Q 0 0 16 0 L 1064 0 Q 1080 0 1080 16 L 1080 48 L 0 48 Z" fill="#0f1117" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
    
    <circle cx="24" cy="24" r="5" fill="#ef4444"/>
    <circle cx="42" cy="24" r="5" fill="#f59e0b"/>
    <circle cx="60" cy="24" r="5" fill="#10b981"/>

    <text x="90" y="28" fill="rgba(240,240,240,0.85)" font-family="monospace" font-size="12" font-weight="600">voicenotes.local // LOCAL-FIRST AI VOICE PLATFORM &amp; INTENT GATE</text>

    <!-- Top Badge -->
    <g transform="translate(860, 12)">
      <rect width="200" height="24" rx="12" fill="rgba({accent_rgb}, 0.12)" stroke="{accent}" stroke-width="1"/>
      <circle cx="14" cy="12" r="3.5" fill="{accent}"/>
      <text x="26" y="16" fill="{accent}" font-family="monospace" font-size="10" font-weight="700">122+ BACKEND TESTS</text>
    </g>

    <!-- Column 1: 4-Field Intent Router (Left) -->
    <g transform="translate(30, 70)">
      <rect width="330" height="550" rx="12" fill="#12141c" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
      
      <text x="20" y="32" fill="{accent}" font-family="monospace" font-size="11" font-weight="700">4-FIELD INTENT ROUTER // RAG GATE</text>
      <text x="20" y="48" fill="rgba(240,240,240,0.4)" font-family="monospace" font-size="9">STRUCTURED GATE BEFORE RETRIEVAL</text>

      <!-- Field 1: Needs Context -->
      <g transform="translate(20, 68)">
        <rect width="290" height="52" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba({accent_rgb}, 0.3)" stroke-width="1"/>
        <text x="14" y="22" fill="#ffffff" font-family="monospace" font-size="10" font-weight="600">needs_context: true</text>
        <text x="14" y="38" fill="rgba(240,240,240,0.45)" font-family="monospace" font-size="9">gemma4:e2b router gates RAG</text>
      </g>

      <!-- Field 2: Retrieval Query -->
      <g transform="translate(20, 130)">
        <rect width="290" height="60" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba({accent_rgb}, 0.3)" stroke-width="1"/>
        <text x="14" y="22" fill="#ffffff" font-family="monospace" font-size="10" font-weight="600">retrieval_query: "arch linux audio"</text>
        <text x="14" y="38" fill="rgba(240,240,240,0.45)" font-family="monospace" font-size="9">3 query variations · hybrid vector search</text>
      </g>

      <!-- Field 3: Action Proposals -->
      <g transform="translate(20, 200)">
        <rect width="290" height="60" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
        <text x="14" y="22" fill="#ffffff" font-family="monospace" font-size="10" font-weight="600">actions: [export_summary, sync_vault]</text>
        <text x="14" y="38" fill="{accent}" font-family="monospace" font-size="9">gated behind user-confirmation</text>
      </g>

      <!-- Field 4: Answer Mode -->
      <g transform="translate(20, 270)">
        <rect width="290" height="52" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
        <text x="14" y="22" fill="#ffffff" font-family="monospace" font-size="10" font-weight="600">answer_mode: "synthesis"</text>
        <text x="14" y="38" fill="rgba(240,240,240,0.45)" font-family="monospace" font-size="9">compact citation footnotes (cite:)</text>
      </g>

      <!-- Offline Sync Status -->
      <g transform="translate(20, 340)">
        <rect width="290" height="120" rx="8" fill="rgba(0,0,0,0.4)" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <text x="16" y="24" fill="{accent}" font-family="monospace" font-size="10" font-weight="700">OFFLINE-FIRST SYNC ENGINE</text>
        <text x="16" y="48" fill="rgba(240,240,240,0.7)" font-family="monospace" font-size="10">Local DB: <tspan fill="#10b981">SQLite / IndexedDB</tspan></text>
        <text x="16" y="70" fill="rgba(240,240,240,0.7)" font-family="monospace" font-size="10">Sync Queue: <tspan fill="{accent}">0 pending / healthy</tspan></text>
        <text x="16" y="92" fill="rgba(240,240,240,0.7)" font-family="monospace" font-size="10">Funnel Tunnel: <tspan fill="#10b981">HTTPS signed-url</tspan></text>
      </g>

      <text x="20" y="520" fill="rgba(240,240,240,0.3)" font-family="monospace" font-size="9">FASTAPI + EXPO + SYSTEMD SERVICES</text>
    </g>

    <!-- Column 2: Multi-Model Architecture & Telemetry (Center & Right) -->
    <g transform="translate(380, 70)">
      <rect width="670" height="340" rx="12" fill="#12141c" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
      <text x="24" y="32" fill="{accent}" font-family="monospace" font-size="11" font-weight="700">MULTI-PROVIDER OLLAMA MODEL LADDER</text>

      <g transform="translate(24, 50)">
        <!-- Model Roles -->
        <g transform="translate(0, 0)">
          <rect width="622" height="52" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba({accent_rgb}, 0.25)"/>
          <text x="16" y="24" fill="#ffffff" font-family="monospace" font-size="11" font-weight="700">ROLE: ROUTER &amp; VARIATIONS</text>
          <text x="16" y="40" fill="rgba(240,240,240,0.5)" font-family="monospace" font-size="9">Model: gemma4:e2b (local, 12ms latency, think: false)</text>
          <text x="500" y="32" fill="{accent}" font-family="monospace" font-size="10">STANDBY</text>
        </g>

        <g transform="translate(0, 62)">
          <rect width="622" height="52" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba({accent_rgb}, 0.25)"/>
          <text x="16" y="24" fill="#ffffff" font-family="monospace" font-size="11" font-weight="700">ROLE: CHAT SYNTHESIZER &amp; RETRIEVAL</text>
          <text x="16" y="40" fill="rgba(240,240,240,0.5)" font-family="monospace" font-size="9">Model: qwen2.5:7b-instruct (RTX 3060 Ti CUDA, 48 tok/s)</text>
          <text x="500" y="32" fill="#10b981" font-family="monospace" font-size="10">ACTIVE</text>
        </g>

        <g transform="translate(0, 124)">
          <rect width="622" height="52" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)"/>
          <text x="16" y="24" fill="#ffffff" font-family="monospace" font-size="11" font-weight="700">ROLE: TITLE GENERATOR &amp; CONTEXT COMPACTOR</text>
          <text x="16" y="40" fill="rgba(240,240,240,0.5)" font-family="monospace" font-size="9">Engine capability ladder · automatic context compaction</text>
          <text x="500" y="32" fill="rgba(240,240,240,0.4)" font-family="monospace" font-size="10">READY</text>
        </g>

        <g transform="translate(0, 186)">
          <rect width="622" height="70" rx="8" fill="#08090d" stroke="rgba(255,255,255,0.04)"/>
          <text x="16" y="26" fill="{accent}" font-family="monospace" font-size="10">PRIVACY VERIFICATION // ZERO CLOUD DEPENDENCY</text>
          <text x="16" y="48" fill="rgba(240,240,240,0.6)" font-family="monospace" font-size="9">All voice audio stored on local disk · Ollama runs on private GPU</text>
        </g>
      </g>

      <!-- Bottom Split -->
      <g transform="translate(0, 360)">
        <rect x="0" y="0" width="320" height="190" rx="12" fill="#12141c" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <text x="20" y="28" fill="{accent}" font-family="monospace" font-size="10" font-weight="700">TAILSCALE FUNNEL PROTOCOL</text>
        <text x="20" y="55" fill="rgba(240,240,240,0.8)" font-family="monospace" font-size="10">archfev.tailscale -&gt; 127.0.0.1:8000</text>
        <text x="20" y="75" fill="rgba(240,240,240,0.5)" font-family="monospace" font-size="9">Signed-URL audio streaming</text>
        <text x="20" y="95" fill="rgba(240,240,240,0.5)" font-family="monospace" font-size="9">Mobile HTTPS with zero port forwarding</text>
        <text x="20" y="130" fill="{accent}" font-family="monospace" font-size="11" font-weight="700">M3 DARK TONAL DESIGN</text>
        <text x="20" y="150" fill="rgba(240,240,240,0.4)" font-family="monospace" font-size="9">Stone-950/900 · Amber-600 accents</text>

        <rect x="350" y="0" width="320" height="190" rx="12" fill="#12141c" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <text x="370" y="28" fill="{accent}" font-family="monospace" font-size="10" font-weight="700">TEST SUITE &amp; RELIABILITY</text>
        <text x="370" y="60" fill="#ffffff" font-family="monospace" font-size="28" font-weight="800">122+</text>
        <text x="370" y="80" fill="rgba(240,240,240,0.5)" font-family="monospace" font-size="9">BACKEND PYTESTS PASSING</text>
        <text x="370" y="115" fill="rgba(240,240,240,0.8)" font-family="monospace" font-size="10">Systemd user service daemon</text>
        <text x="370" y="135" fill="rgba(240,240,240,0.4)" font-family="monospace" font-size="9">Auto-restart on reboot · journalctl logs</text>
      </g>
    </g>
  </g>
</svg>"""

def create_fermas_agent_svg():
    accent = "#ef4444"
    accent_rgb = "239, 68, 68"
    return f"""<svg width="1200" height="750" viewBox="0 0 1200 750" xmlns="http://www.w3.org/2000/svg">
  {get_grid_defs(accent)}
  <!-- Background -->
  <rect width="1200" height="750" fill="#070709"/>
  <rect width="1200" height="750" fill="url(#grid)"/>

  <!-- Radial ambient glow -->
  <circle cx="950" cy="180" r="320" fill="{accent}" opacity="0.08" filter="url(#glow-blur)"/>
  <circle cx="150" cy="580" r="300" fill="{accent}" opacity="0.05" filter="url(#glow-blur)"/>

  <!-- Main Window Frame -->
  <g transform="translate(60, 50)">
    <rect width="1080" height="650" rx="16" fill="#0b0c10" stroke="rgba(255,255,255,0.09)" stroke-width="1.2"/>

    <!-- Top Bar -->
    <path d="M 0 16 Q 0 0 16 0 L 1064 0 Q 1080 0 1080 16 L 1080 48 L 0 48 Z" fill="#0f1117" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>

    <circle cx="24" cy="24" r="5" fill="#ef4444"/>
    <circle cx="42" cy="24" r="5" fill="#f59e0b"/>
    <circle cx="60" cy="24" r="5" fill="#10b981"/>

    <text x="90" y="28" fill="rgba(240,240,240,0.85)" font-family="monospace" font-size="12" font-weight="600">fermas.tui // PURE RUST AUTONOMOUS AI AGENT RUNTIME</text>

    <!-- Top Badge -->
    <g transform="translate(860, 12)">
      <rect width="200" height="24" rx="12" fill="rgba({accent_rgb}, 0.12)" stroke="{accent}" stroke-width="1"/>
      <circle cx="14" cy="12" r="3.5" fill="{accent}"/>
      <text x="26" y="16" fill="{accent}" font-family="monospace" font-size="10" font-weight="700">PURE RUST · 15 CRATES</text>
    </g>

    <!-- Column 1: Tokio Core & Prompt Cache (Left) -->
    <g transform="translate(30, 70)">
      <rect width="320" height="550" rx="12" fill="#12141c" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>

      <text x="20" y="32" fill="{accent}" font-family="monospace" font-size="11" font-weight="700">FERMAS-CORE // STATE MACHINE</text>
      <text x="20" y="48" fill="rgba(240,240,240,0.4)" font-family="monospace" font-size="9">BYTE-STABLE KV PROMPT CACHE</text>

      <g transform="translate(20, 68)">
        <rect width="280" height="60" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba({accent_rgb}, 0.3)" stroke-width="1"/>
        <text x="14" y="24" fill="#ffffff" font-family="monospace" font-size="11" font-weight="600">Prompt Cache Integrity</text>
        <text x="14" y="42" fill="rgba(240,240,240,0.45)" font-family="monospace" font-size="9">byte-stable prefix · deferred invalidation</text>
      </g>

      <g transform="translate(20, 138)">
        <rect width="280" height="60" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
        <text x="14" y="24" fill="#ffffff" font-family="monospace" font-size="11" font-weight="600">Multi-Profile Isolation</text>
        <text x="14" y="42" fill="rgba(240,240,240,0.45)" font-family="monospace" font-size="9">Arc&lt;ProfileContext&gt; · SQLite WAL</text>
      </g>

      <g transform="translate(20, 208)">
        <rect width="280" height="60" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
        <text x="14" y="24" fill="#ffffff" font-family="monospace" font-size="11" font-weight="600">JIT Skill Engine</text>
        <text x="14" y="42" fill="rgba(240,240,240,0.45)" font-family="monospace" font-size="9">dynamic injection · curator telemetry</text>
      </g>

      <g transform="translate(20, 278)">
        <rect width="280" height="150" rx="8" fill="rgba(0,0,0,0.4)" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <text x="16" y="26" fill="{accent}" font-family="monospace" font-size="10" font-weight="700">STORAGE &amp; ORCHESTRATION</text>
        <text x="16" y="52" fill="rgba(240,240,240,0.7)" font-family="monospace" font-size="10">SQLite Engine: <tspan fill="#10b981">FTS5 Full-Text</tspan></text>
        <text x="16" y="74" fill="rgba(240,240,240,0.7)" font-family="monospace" font-size="10">Kanban DAG: <tspan fill="{accent}">Multi-Agent</tspan></text>
        <text x="16" y="96" fill="rgba(240,240,240,0.7)" font-family="monospace" font-size="10">Cron Scheduler: <tspan fill="#10b981">Tick-Locked</tspan></text>
        <text x="16" y="118" fill="rgba(240,240,240,0.7)" font-family="monospace" font-size="10">Gateway: <tspan fill="#ffffff">Telegram + WhatsApp</tspan></text>
        <text x="16" y="138" fill="rgba(240,240,240,0.4)" font-family="monospace" font-size="9">atomic snapshots · rollback defense</text>
      </g>
    </g>

    <!-- Column 2: Pure Rust Ratatui TUI (Right) -->
    <g transform="translate(370, 70)">
      <rect width="680" height="550" rx="12" fill="#12141c" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>

      <text x="24" y="32" fill="{accent}" font-family="monospace" font-size="11" font-weight="700">RATATUI TUI INTERACTION // ZERO NODE.JS</text>
      <text x="24" y="48" fill="rgba(240,240,240,0.4)" font-family="monospace" font-size="9">HIGH-THROUGHPUT ASYNC WORKER POOL</text>

      <g transform="translate(24, 68)">
        <rect width="632" height="450" rx="8" fill="#08090d" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <text x="20" y="30" fill="{accent}" font-family="monospace" font-size="11">&gt; cargo run --release -p fermas-cli</text>
        <text x="20" y="56" fill="rgba(240,240,240,0.85)" font-family="monospace" font-size="10">[fermas-daemon] Native MIT niri &amp; hyprland compositor detected</text>
        <text x="20" y="78" fill="rgba(240,240,240,0.85)" font-family="monospace" font-size="10">[fermas-memory] Loaded 15 JIT skills · cache prefix verified byte-stable</text>
        <text x="20" y="100" fill="rgba(240,240,240,0.85)" font-family="monospace" font-size="10">[fermas-tools] PTY terminal active · uinput virtual device bound</text>
        <text x="20" y="122" fill="#10b981" font-family="monospace" font-size="10">[fermas-orchestration] Subagent DAG channel ready (max 10 concurrent)</text>

        <rect x="20" y="150" width="592" height="1" fill="rgba(255,255,255,0.08)"/>

        <text x="20" y="180" fill="rgba(240,240,240,0.5)" font-family="monospace" font-size="10">--- SUBAGENT EXECUTION STREAM ---</text>
        <text x="20" y="206" fill="rgba(240,240,240,0.9)" font-family="monospace" font-size="10">&gt; delegate_task: workspace=/home/fev/GitRepos/portfolio</text>
        <text x="20" y="228" fill="{accent}" font-family="monospace" font-size="10">&gt; worker-1 [research]: 0ms cold-start · Tokio async runtime</text>
        <text x="20" y="250" fill="rgba(240,240,240,0.7)" font-family="monospace" font-size="10">&gt; worker-2 [compiler]: cargo check --release (zero gc pauses)</text>
        <text x="20" y="272" fill="#10b981" font-family="monospace" font-size="10">&gt; status: 1/10th memory footprint vs Python runtime</text>
      </g>
    </g>
  </g>
</svg>"""

# 3. FERMAS-VSCODE
def create_fermas_svg():
    accent = "#3b82f6"
    accent_rgb = "59, 130, 246"
    return f"""<svg width="1200" height="750" viewBox="0 0 1200 750" xmlns="http://www.w3.org/2000/svg">
  {get_grid_defs(accent)}
  <!-- Background -->
  <rect width="1200" height="750" fill="#070709"/>
  <rect width="1200" height="750" fill="url(#grid)"/>

  <!-- Radial ambient glow -->
  <circle cx="850" cy="180" r="320" fill="{accent}" opacity="0.08" filter="url(#glow-blur)"/>
  <circle cx="150" cy="580" r="300" fill="{accent}" opacity="0.05" filter="url(#glow-blur)"/>

  <!-- Main Window Frame -->
  <g transform="translate(60, 50)">
    <rect width="1080" height="650" rx="16" fill="#0b0c10" stroke="rgba(255,255,255,0.09)" stroke-width="1.2"/>
    
    <!-- Top Bar -->
    <path d="M 0 16 Q 0 0 16 0 L 1064 0 Q 1080 0 1080 16 L 1080 48 L 0 48 Z" fill="#0f1117" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
    
    <circle cx="24" cy="24" r="5" fill="#ef4444"/>
    <circle cx="42" cy="24" r="5" fill="#f59e0b"/>
    <circle cx="60" cy="24" r="5" fill="#10b981"/>

    <text x="90" y="28" fill="rgba(240,240,240,0.85)" font-family="monospace" font-size="12" font-weight="600">vscode.editor // FERMAS-VSCODE AST STEP INTERPRETER &amp; DSA VISUALIZER</text>

    <!-- Top Badge -->
    <g transform="translate(840, 12)">
      <rect width="220" height="24" rx="12" fill="rgba({accent_rgb}, 0.12)" stroke="{accent}" stroke-width="1"/>
      <circle cx="14" cy="12" r="3.5" fill="{accent}"/>
      <text x="26" y="16" fill="{accent}" font-family="monospace" font-size="10" font-weight="700">1ST PLACE VELOCITY '26</text>
    </g>

    <!-- Left Column: AST Step Execution in VSCode -->
    <g transform="translate(30, 70)">
      <rect width="360" height="550" rx="12" fill="#12141c" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
      
      <text x="20" y="32" fill="{accent}" font-family="monospace" font-size="11" font-weight="700">IN-EDITOR EXECUTION ENGINE (AST)</text>
      <text x="20" y="48" fill="rgba(240,240,240,0.4)" font-family="monospace" font-size="9">ZERO LOCAL RUNTIME OR HOST TOOLCHAIN</text>

      <!-- Code & Pointer Badges -->
      <g transform="translate(20, 68)">
        <rect width="320" height="280" rx="8" fill="#08090d" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        
        <text x="14" y="28" fill="rgba(240,240,240,0.4)" font-family="monospace" font-size="10">01  function twoSum(nums, target) {{</text>
        <text x="14" y="52" fill="rgba(240,240,240,0.4)" font-family="monospace" font-size="10">02    let left = 0, right = nums.length - 1;</text>
        <text x="14" y="76" fill="rgba(240,240,240,0.8)" font-family="monospace" font-size="10">03    while (left &lt; right) {{</text>
        <text x="14" y="100" fill="#ffffff" font-family="monospace" font-size="10">04      let sum = nums[left] + nums[right];</text>
        
        <!-- Live Inlay Badge (Placed cleanly in right margin without overlapping code) -->
        <g transform="translate(215, 62)">
          <rect width="95" height="18" rx="4" fill="rgba({accent_rgb}, 0.25)" stroke="{accent}" stroke-width="0.8"/>
          <text x="8" y="13" fill="#ffffff" font-family="monospace" font-size="8">sum: 14 [MATCH]</text>
        </g>

        <text x="14" y="130" fill="rgba(240,240,240,0.8)" font-family="monospace" font-size="10">05      if (sum === target) return [left, right];</text>
        <text x="14" y="154" fill="rgba(240,240,240,0.4)" font-family="monospace" font-size="10">06      else if (sum &lt; target) left++;</text>
        <text x="14" y="178" fill="rgba(240,240,240,0.4)" font-family="monospace" font-size="10">07      else right--;</text>
        <text x="14" y="202" fill="rgba(240,240,240,0.4)" font-family="monospace" font-size="10">08    }}</text>
        <text x="14" y="226" fill="rgba(240,240,240,0.4)" font-family="monospace" font-size="10">09  }}</text>

        <!-- Dynamic pointer visualization bar -->
        <g transform="translate(14, 245)">
          <rect width="292" height="24" rx="4" fill="rgba(255,255,255,0.03)"/>
          <text x="10" y="16" fill="{accent}" font-family="monospace" font-size="9">POINTERS: [left: idx 0] · [right: idx 4]</text>
        </g>
      </g>

      <!-- Multi-Language Support Tags -->
      <g transform="translate(20, 365)">
        <text x="0" y="16" fill="{accent}" font-family="monospace" font-size="10" font-weight="700">SUPPORTED AST TARGETS</text>
        <rect x="0" y="28" width="95" height="26" rx="4" fill="rgba({accent_rgb},0.15)" stroke="{accent}" stroke-width="1"/>
        <text x="14" y="45" fill="#ffffff" font-family="monospace" font-size="9">TypeScript/JS</text>
        
        <rect x="105" y="28" width="85" height="26" rx="4" fill="rgba({accent_rgb},0.15)" stroke="{accent}" stroke-width="1"/>
        <text x="122" y="45" fill="#ffffff" font-family="monospace" font-size="9">Python</text>

        <rect x="200" y="28" width="85" height="26" rx="4" fill="rgba({accent_rgb},0.15)" stroke="{accent}" stroke-width="1"/>
        <text x="226" y="45" fill="#ffffff" font-family="monospace" font-size="9">Rust</text>
      </g>

      <text x="20" y="520" fill="rgba(240,240,240,0.3)" font-family="monospace" font-size="9">VS CODE EXTENSION API · 4-HOUR CONSTRAINT</text>
    </g>

    <!-- Column 2: Concurrency Swimlanes & Call-Tree (Center & Right) -->
    <g transform="translate(410, 70)">
      <rect width="640" height="340" rx="12" fill="#12141c" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
      <text x="24" y="32" fill="{accent}" font-family="monospace" font-size="11" font-weight="700">CONCURRENCY EVENT-LOOP SWIMLANES</text>

      <g transform="translate(24, 50)">
        <!-- Microtasks -->
        <g transform="translate(0, 0)">
          <rect width="592" height="60" rx="8" fill="#08090d" stroke="rgba({accent_rgb}, 0.25)"/>
          <text x="16" y="24" fill="{accent}" font-family="monospace" font-size="10" font-weight="700">MICROTASKS QUEUE (Promises, queueMicrotask)</text>
          <rect x="16" y="32" width="160" height="20" rx="4" fill="rgba({accent_rgb}, 0.2)"/>
          <text x="26" y="46" fill="#ffffff" font-family="monospace" font-size="9">Promise.resolve().then()</text>
          <text x="500" y="38" fill="#10b981" font-family="monospace" font-size="10">DRAINING</text>
        </g>

        <!-- Macrotasks -->
        <g transform="translate(0, 70)">
          <rect width="592" height="60" rx="8" fill="#08090d" stroke="rgba(255,255,255,0.08)"/>
          <text x="16" y="24" fill="rgba(240,240,240,0.7)" font-family="monospace" font-size="10" font-weight="700">MACROTASKS QUEUE (Timers, I/O Events)</text>
          <rect x="16" y="32" width="140" height="20" rx="4" fill="rgba(255,255,255,0.05)"/>
          <text x="26" y="46" fill="rgba(240,240,240,0.6)" font-family="monospace" font-size="9">setTimeout(..., 0)</text>
          <text x="500" y="38" fill="rgba(240,240,240,0.4)" font-family="monospace" font-size="10">WAITING</text>
        </g>

        <!-- Call-Tree unwinding -->
        <g transform="translate(0, 140)">
          <rect width="592" height="120" rx="8" fill="#08090d" stroke="rgba(255,255,255,0.06)"/>
          <text x="16" y="24" fill="{accent}" font-family="monospace" font-size="10" font-weight="700">LIVE RECURSION CALL-TREE UNWINDING</text>
          
          <path d="M 30 40 L 30 95 L 45 95" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
          <text x="30" y="52" fill="#ffffff" font-family="monospace" font-size="10">↳ fibonacci(n=4) [stack depth: 1]</text>
          <text x="50" y="74" fill="{accent}" font-family="monospace" font-size="10">↳ fibonacci(n=3) [stack depth: 2]</text>
          <text x="50" y="98" fill="rgba(240,240,240,0.6)" font-family="monospace" font-size="10">↳ fibonacci(n=2) [base case: return 1]</text>
        </g>
      </g>

      <!-- Bottom Split -->
      <g transform="translate(0, 360)">
        <rect x="0" y="0" width="310" height="190" rx="12" fill="#12141c" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <text x="20" y="28" fill="{accent}" font-family="monospace" font-size="10" font-weight="700">IN-EDITOR INTEGRATION</text>
        <text x="20" y="55" fill="#ffffff" font-family="monospace" font-size="11">Secondary Sidebar Dock</text>
        <text x="20" y="75" fill="rgba(240,240,240,0.5)" font-family="monospace" font-size="9">Inline CodeLens step triggers</text>
        <text x="20" y="95" fill="rgba(240,240,240,0.5)" font-family="monospace" font-size="9">Inlay hints for variable scopes</text>
        <text x="20" y="125" fill="{accent}" font-family="monospace" font-size="10">CELL-LEVEL READ/WRITE GLOW</text>
        <text x="20" y="145" fill="rgba(240,240,240,0.4)" font-family="monospace" font-size="9">Visualizes memory access live</text>

        <rect x="330" y="0" width="310" height="190" rx="12" fill="#12141c" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <text x="350" y="28" fill="{accent}" font-family="monospace" font-size="10" font-weight="700">HACKATHON HONORS</text>
        <text x="350" y="60" fill="#ffffff" font-family="monospace" font-size="28" font-weight="800">1ST PLACE</text>
        <text x="350" y="80" fill="rgba(240,240,240,0.5)" font-family="monospace" font-size="9">VELOCITY HACKATHON 2026</text>
        <text x="350" y="115" fill="rgba(240,240,240,0.8)" font-family="monospace" font-size="10">Built in 4 Hours from Scratch</text>
        <text x="350" y="135" fill="rgba(240,240,240,0.4)" font-family="monospace" font-size="9">TSS, Guru Nanak Dev University (GNDU)</text>
      </g>
    </g>
  </g>
</svg>"""

def create_simide_svg():
    accent = "#0ea5e9"
    accent_rgb = "14, 165, 233"
    return f"""<svg width="1200" height="750" viewBox="0 0 1200 750" xmlns="http://www.w3.org/2000/svg">
  {get_grid_defs(accent)}
  <!-- Background -->
  <rect width="1200" height="750" fill="#070709"/>
  <rect width="1200" height="750" fill="url(#grid)"/>

  <!-- Radial ambient glow -->
  <circle cx="950" cy="180" r="320" fill="{accent}" opacity="0.08" filter="url(#glow-blur)"/>
  <circle cx="150" cy="580" r="300" fill="{accent}" opacity="0.05" filter="url(#glow-blur)"/>

  <!-- Main Window Frame -->
  <g transform="translate(60, 50)">
    <rect width="1080" height="650" rx="16" fill="#0b0c10" stroke="rgba(255,255,255,0.09)" stroke-width="1.2"/>

    <!-- Top Bar -->
    <path d="M 0 16 Q 0 0 16 0 L 1064 0 Q 1080 0 1080 16 L 1080 48 L 0 48 Z" fill="#0f1117" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>

    <circle cx="24" cy="24" r="5" fill="#ef4444"/>
    <circle cx="42" cy="24" r="5" fill="#f59e0b"/>
    <circle cx="60" cy="24" r="5" fill="#10b981"/>

    <text x="90" y="28" fill="rgba(240,240,240,0.85)" font-family="monospace" font-size="12" font-weight="600">simide.ide // C++ INTERACTIVE DEBUGGER &amp; DSA PHYSICS CANVAS</text>

    <!-- Top Badge -->
    <g transform="translate(860, 12)">
      <rect width="200" height="24" rx="12" fill="rgba({accent_rgb}, 0.12)" stroke="{accent}" stroke-width="1"/>
      <circle cx="14" cy="12" r="3.5" fill="{accent}"/>
      <text x="26" y="16" fill="{accent}" font-family="monospace" font-size="10" font-weight="700">DAP · GDB/LLDB NATIVE</text>
    </g>

    <!-- Column 1: Native Debugger & Execution Engine (Left) -->
    <g transform="translate(30, 70)">
      <rect width="320" height="550" rx="12" fill="#12141c" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>

      <text x="20" y="32" fill="{accent}" font-family="monospace" font-size="11" font-weight="700">DEBUG ADAPTER PROTOCOL (DAP)</text>
      <text x="20" y="48" fill="rgba(240,240,240,0.4)" font-family="monospace" font-size="9">REAL C++17 BINARY EXECUTION</text>

      <g transform="translate(20, 68)">
        <rect width="280" height="60" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba({accent_rgb}, 0.3)" stroke-width="1"/>
        <text x="14" y="24" fill="#ffffff" font-family="monospace" font-size="11" font-weight="600">Native GDB/LLDB Stepping</text>
        <text x="14" y="42" fill="rgba(240,240,240,0.45)" font-family="monospace" font-size="9">-g -O0 compile · live frame capture</text>
      </g>

      <g transform="translate(20, 138)">
        <rect width="280" height="60" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
        <text x="14" y="24" fill="#ffffff" font-family="monospace" font-size="11" font-weight="600">Dynamic Pointer Discovery</text>
        <text x="14" y="42" fill="rgba(240,240,240,0.45)" font-family="monospace" font-size="9">arbitrary pointer names · zero hardcoding</text>
      </g>

      <g transform="translate(20, 208)">
        <rect width="280" height="60" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
        <text x="14" y="24" fill="#ffffff" font-family="monospace" font-size="11" font-weight="600">CRT Boundary Protection</text>
        <text x="14" y="42" fill="rgba(240,240,240,0.45)" font-family="monospace" font-size="9">clean return 0; exit · zero UI flicker</text>
      </g>

      <g transform="translate(20, 278)">
        <rect width="280" height="150" rx="8" fill="rgba(0,0,0,0.4)" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <text x="16" y="26" fill="{accent}" font-family="monospace" font-size="10" font-weight="700">EMULATED TERMINAL OUTPUT</text>
        <text x="16" y="52" fill="rgba(240,240,240,0.7)" font-family="monospace" font-size="10">&gt; <tspan fill="#10b981">std::cout</tspan> &amp; <tspan fill="#10b981">printf</tspan> intercept</text>
        <text x="16" y="74" fill="rgba(240,240,240,0.7)" font-family="monospace" font-size="10">Heap Node Allocation: <tspan fill="{accent}">0x74a3b0</tspan></text>
        <text x="16" y="96" fill="rgba(240,240,240,0.7)" font-family="monospace" font-size="10">Pointer Aliasing: <tspan fill="#10b981">head == first</tspan></text>
        <text x="16" y="118" fill="rgba(240,240,240,0.7)" font-family="monospace" font-size="10">LeetCode 206 Reverse: <tspan fill="#ffffff">Verified</tspan></text>
        <text x="16" y="138" fill="rgba(240,240,240,0.4)" font-family="monospace" font-size="9">non-destructive time-travel stepping</text>
      </g>
    </g>

    <!-- Column 2: Spring-Damper Physics Canvas (Right) -->
    <g transform="translate(370, 70)">
      <rect width="680" height="550" rx="12" fill="#12141c" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>

      <text x="24" y="32" fill="{accent}" font-family="monospace" font-size="11" font-weight="700">SPRING-DAMPER PHYSICS CANVAS (d3-force)</text>
      <text x="24" y="48" fill="rgba(240,240,240,0.4)" font-family="monospace" font-size="9">ELASTIC BODY SIMULATION &amp; PEDAGOGICAL EXPLANATIONS</text>

      <g transform="translate(24, 68)">
        <rect width="632" height="450" rx="8" fill="#08090d" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <text x="20" y="30" fill="{accent}" font-family="monospace" font-size="11">&gt; Step 4: reverseList(ListNode* head)</text>
        <text x="20" y="56" fill="rgba(240,240,240,0.85)" font-family="monospace" font-size="10">[Heap 0x74a3b0] Node {{ val: 10, next: 0x74a3f0 }} &lt;-- prev (nullptr)</text>
        <text x="20" y="78" fill="rgba(240,240,240,0.85)" font-family="monospace" font-size="10">[Heap 0x74a3f0] Node {{ val: 20, next: 0x74a430 }} &lt;-- curr</text>
        <text x="20" y="100" fill="rgba(240,240,240,0.85)" font-family="monospace" font-size="10">[Heap 0x74a430] Node {{ val: 30, next: nullptr }}  &lt;-- forward</text>
        <text x="20" y="122" fill="#10b981" font-family="monospace" font-size="10">[Explanation] curr-&gt;next re-routed to prev; forward preserves remaining list</text>

        <rect x="20" y="150" width="592" height="1" fill="rgba(255,255,255,0.08)"/>

        <!-- Interactive Linked List Physics Simulation Nodes -->
        <g transform="translate(40, 180)">
          <!-- Node 1 -->
          <rect x="0" y="20" width="100" height="50" rx="8" fill="rgba(255,255,255,0.04)" stroke="{accent}" stroke-width="1.4"/>
          <text x="18" y="50" fill="#ffffff" font-family="monospace" font-size="12" font-weight="700">10 | •</text>
          <text x="12" y="10" fill="{accent}" font-family="monospace" font-size="9">[prev]</text>

          <!-- Elastic Arrow -->
          <path d="M100 45 L150 45" stroke="{accent}" stroke-width="2" stroke-dasharray="4 2"/>

          <!-- Node 2 -->
          <rect x="160" y="20" width="100" height="50" rx="8" fill="rgba(255,255,255,0.04)" stroke="#10b981" stroke-width="1.4"/>
          <text x="178" y="50" fill="#ffffff" font-family="monospace" font-size="12" font-weight="700">20 | •</text>
          <text x="172" y="10" fill="#10b981" font-family="monospace" font-size="9">[curr]</text>

          <!-- Elastic Arrow -->
          <path d="M260 45 L310 45" stroke="{accent}" stroke-width="2"/>

          <!-- Node 3 -->
          <rect x="320" y="20" width="100" height="50" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
          <text x="338" y="50" fill="#ffffff" font-family="monospace" font-size="12" font-weight="700">30 | ∅</text>
          <text x="332" y="10" fill="rgba(240,240,240,0.5)" font-family="monospace" font-size="9">[forward]</text>
        </g>

        <text x="20" y="300" fill="rgba(240,240,240,0.5)" font-family="monospace" font-size="10">--- SUPPORTED DATA STRUCTURES ---</text>
        <text x="20" y="325" fill="rgba(240,240,240,0.85)" font-family="monospace" font-size="10">✓ Singly / Doubly Linked Lists (reversal, deletion, insertion, fast/slow pointers)</text>
        <text x="20" y="347" fill="rgba(240,240,240,0.85)" font-family="monospace" font-size="10">✓ Binary Search Trees (in-order, pre-order, post-order, visiting node highlight)</text>
        <text x="20" y="369" fill="{accent}" font-family="monospace" font-size="10">✓ Infinite pan &amp; zoom canvas (0.35x - 2.5x) · production vsix package</text>
      </g>
    </g>
  </g>
</svg>"""

# 4. RAINTRACE
def create_raintrace_svg():
    accent = "#22d3ee"
    accent_rgb = "34, 211, 238"
    return f"""<svg width="1200" height="750" viewBox="0 0 1200 750" xmlns="http://www.w3.org/2000/svg">
  {get_grid_defs(accent)}
  <!-- Background -->
  <rect width="1200" height="750" fill="#070709"/>
  <rect width="1200" height="750" fill="url(#grid)"/>

  <!-- Radial ambient glow -->
  <circle cx="950" cy="200" r="320" fill="{accent}" opacity="0.08" filter="url(#glow-blur)"/>
  <circle cx="200" cy="550" r="300" fill="{accent}" opacity="0.05" filter="url(#glow-blur)"/>

  <!-- Main Window Frame -->
  <g transform="translate(60, 50)">
    <rect width="1080" height="650" rx="16" fill="#0b0c10" stroke="rgba(255,255,255,0.09)" stroke-width="1.2"/>
    
    <!-- Top Bar -->
    <path d="M 0 16 Q 0 0 16 0 L 1064 0 Q 1080 0 1080 16 L 1080 48 L 0 48 Z" fill="#0f1117" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
    
    <circle cx="24" cy="24" r="5" fill="#ef4444"/>
    <circle cx="42" cy="24" r="5" fill="#f59e0b"/>
    <circle cx="60" cy="24" r="5" fill="#10b981"/>

    <text x="90" y="28" fill="rgba(240,240,240,0.85)" font-family="monospace" font-size="12" font-weight="600">raintrace.mesh // HYPERLOCAL RAINFALL DETECTION &amp; URBAN FLOOD MESH</text>

    <!-- Top Badge -->
    <g transform="translate(860, 12)">
      <rect width="200" height="24" rx="12" fill="rgba({accent_rgb}, 0.12)" stroke="{accent}" stroke-width="1"/>
      <circle cx="14" cy="12" r="3.5" fill="{accent}"/>
      <text x="26" y="16" fill="{accent}" font-family="monospace" font-size="10" font-weight="700">100M MICRO-LATTICE</text>
    </g>

    <!-- Column 1: Optical Rain Gauge & Model (Left) -->
    <g transform="translate(30, 70)">
      <rect width="330" height="550" rx="12" fill="#12141c" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
      
      <text x="20" y="32" fill="{accent}" font-family="monospace" font-size="11" font-weight="700">OPTICAL RAIN GAUGE PIPELINE</text>
      <text x="20" y="48" fill="rgba(240,240,240,0.4)" font-family="monospace" font-size="9">ZERO HARDWARE PHYSICAL SENSOR</text>

      <!-- Traffic Camera Ingestion -->
      <g transform="translate(20, 68)">
        <rect width="290" height="60" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba({accent_rgb}, 0.3)" stroke-width="1"/>
        <text x="14" y="22" fill="#ffffff" font-family="monospace" font-size="10" font-weight="600">INPUT: Municipal Traffic Cameras</text>
        <text x="14" y="38" fill="rgba(240,240,240,0.45)" font-family="monospace" font-size="9">CCTV feeds · RTSP/H.264 stream at 30fps</text>
        <text x="14" y="50" fill="{accent}" font-family="monospace" font-size="8">Hardware deployment cost: $0</text>
      </g>

      <!-- Spatial-Temporal Model -->
      <g transform="translate(20, 138)">
        <rect width="290" height="76" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba({accent_rgb}, 0.3)" stroke-width="1"/>
        <text x="14" y="22" fill="#ffffff" font-family="monospace" font-size="10" font-weight="600">SPATIOTEMPORAL MODEL</text>
        <text x="14" y="40" fill="rgba(240,240,240,0.7)" font-family="monospace" font-size="9">MobileNetV2 (Spatial features, 14ms)</text>
        <text x="14" y="56" fill="rgba(240,240,240,0.7)" font-family="monospace" font-size="9">+ GRU (Temporal rain streak sequence)</text>
        <text x="14" y="68" fill="#10b981" font-family="monospace" font-size="8">Trained with PyTorch &amp; optical flow</text>
      </g>

      <!-- Privacy Flow -->
      <g transform="translate(20, 224)">
        <rect width="290" height="120" rx="8" fill="rgba(0,0,0,0.4)" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <text x="16" y="24" fill="{accent}" font-family="monospace" font-size="10" font-weight="700">PRIVACY-FIRST ARCHITECTURE</text>
        <text x="16" y="48" fill="rgba(240,240,240,0.7)" font-family="monospace" font-size="9">• Edge camera outputs intensity only</text>
        <text x="16" y="66" fill="rgba(240,240,240,0.7)" font-family="monospace" font-size="9">• Zero facial or license-plate telemetry</text>
        <text x="16" y="84" fill="rgba(240,240,240,0.7)" font-family="monospace" font-size="9">• Server only receives sparse reports</text>
        <text x="16" y="104" fill="#10b981" font-family="monospace" font-size="9">✓ Zero ground-truth leakage</text>
      </g>

      <!-- GIS Map Target -->
      <g transform="translate(20, 360)">
        <text x="0" y="16" fill="rgba(240,240,240,0.5)" font-family="monospace" font-size="10" font-weight="600">REFERENCE DEPLOYMENT</text>
        <text x="0" y="38" fill="#ffffff" font-family="monospace" font-size="11">Amritsar GIS Simulation (Leaflet)</text>
        <text x="0" y="54" fill="rgba(240,240,240,0.4)" font-family="monospace" font-size="9">Real-time street-by-street flood alert mesh</text>
      </g>

      <text x="20" y="520" fill="rgba(240,240,240,0.3)" font-family="monospace" font-size="9">PYTHON + PYTORCH + LEAFLET</text>
    </g>

    <!-- Column 2: 100m Micro-Lattice Grid (Center & Right) -->
    <g transform="translate(380, 70)">
      <rect width="670" height="340" rx="12" fill="#12141c" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
      <text x="24" y="32" fill="{accent}" font-family="monospace" font-size="11" font-weight="700">100M MICRO-LATTICE ROAD-WEATHER RADAR</text>

      <!-- Lattice Grid Simulation -->
      <g transform="translate(24, 48)">
        <rect width="622" height="268" rx="8" fill="#08090d" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        
        <!-- Radar Grid lines -->
        <g opacity="0.6">
          <line x1="30" y1="50" x2="590" y2="50" stroke="rgba(255,255,255,0.08)"/>
          <line x1="30" y1="100" x2="590" y2="100" stroke="rgba(255,255,255,0.08)"/>
          <line x1="30" y1="150" x2="590" y2="150" stroke="rgba(255,255,255,0.08)"/>
          <line x1="30" y1="200" x2="590" y2="200" stroke="rgba(255,255,255,0.08)"/>

          <line x1="120" y1="20" x2="120" y2="240" stroke="rgba(255,255,255,0.08)"/>
          <line x1="240" y1="20" x2="240" y2="240" stroke="rgba(255,255,255,0.08)"/>
          <line x1="360" y1="20" x2="360" y2="240" stroke="rgba(255,255,255,0.08)"/>
          <line x1="480" y1="20" x2="480" y2="240" stroke="rgba(255,255,255,0.08)"/>
        </g>

        <!-- Simulated Active Rain Intensity Blocks in Lattice -->
        <rect x="130" y="60" width="100" height="35" rx="4" fill="rgba({accent_rgb}, 0.25)" stroke="{accent}" stroke-width="1"/>
        <text x="140" y="82" fill="#ffffff" font-family="monospace" font-size="9">SECTOR 02: 18mm/h</text>

        <rect x="250" y="110" width="100" height="35" rx="4" fill="rgba({accent_rgb}, 0.45)" stroke="{accent}" stroke-width="1.2"/>
        <text x="260" y="132" fill="#ffffff" font-family="monospace" font-size="9">SECTOR 05: 42mm/h</text>

        <rect x="370" y="60" width="100" height="35" rx="4" fill="rgba({accent_rgb}, 0.15)" stroke="{accent}" stroke-width="0.8"/>
        <text x="380" y="82" fill="rgba(240,240,240,0.8)" font-family="monospace" font-size="9">SECTOR 06: 8mm/h</text>

        <!-- Legend / Info -->
        <text x="30" y="240" fill="rgba(240,240,240,0.5)" font-family="monospace" font-size="9">LATTICE RESOLUTION: 100 METERS · REAL-TIME HYDROLOGICAL INTERPOLATION</text>
      </g>

      <!-- Bottom Split Cards -->
      <g transform="translate(0, 360)">
        <rect x="0" y="0" width="320" height="190" rx="12" fill="#12141c" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <text x="20" y="28" fill="{accent}" font-family="monospace" font-size="10" font-weight="700">MUNICIPAL IMPACT</text>
        <text x="20" y="55" fill="#ffffff" font-family="monospace" font-size="11">Early Urban Flood Warning</text>
        <text x="20" y="75" fill="rgba(240,240,240,0.5)" font-family="monospace" font-size="9">Detects cloudbursts 12-18 min before drainage overflow</text>
        <text x="20" y="110" fill="{accent}" font-family="monospace" font-size="10">RELIABILITY METRICS</text>
        <text x="20" y="130" fill="rgba(240,240,240,0.7)" font-family="monospace" font-size="9">91.4% precipitation detection accuracy</text>
        <text x="20" y="146" fill="rgba(240,240,240,0.4)" font-family="monospace" font-size="9">Zero sensor calibration drift</text>

        <rect x="350" y="0" width="320" height="190" rx="12" fill="#12141c" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        <text x="370" y="28" fill="{accent}" font-family="monospace" font-size="10" font-weight="700">INFRASTRUCTURE SCALE</text>
        <text x="370" y="60" fill="#ffffff" font-family="monospace" font-size="28" font-weight="800">100m</text>
        <text x="370" y="80" fill="rgba(240,240,240,0.5)" font-family="monospace" font-size="9">STREET-LEVEL MICRO GRID</text>
        <text x="370" y="115" fill="rgba(240,240,240,0.8)" font-family="monospace" font-size="10">Software-Defined Hydrology</text>
        <text x="370" y="135" fill="rgba(240,240,240,0.4)" font-family="monospace" font-size="9">Extensible to any smart city camera infrastructure</text>
      </g>
    </g>
  </g>
</svg>"""

if __name__ == "__main__":
    render_svg_to_png(create_blinky_svg(), os.path.join(OUT_DIR, "blinky.png"))
    render_svg_to_png(create_voicenotes_svg(), os.path.join(OUT_DIR, "voicenotes.png"))
    render_svg_to_png(create_fermas_agent_svg(), os.path.join(OUT_DIR, "fermas.png"))
    render_svg_to_png(create_simide_svg(), os.path.join(OUT_DIR, "simide.png"))
    render_svg_to_png(create_fermas_svg(), os.path.join(OUT_DIR, "fermas-vscode.png"))
    render_svg_to_png(create_raintrace_svg(), os.path.join(OUT_DIR, "raintrace.png"))
    print("All covers generated successfully.")
