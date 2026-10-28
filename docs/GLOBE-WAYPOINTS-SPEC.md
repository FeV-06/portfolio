# Portfolio Systems & Visual Flow — Comprehensive Enhancement Specification

## 1. Executive Summary & Goals
Transform the portfolio from a stark, static layout with a dim/broken hero into a living, high-craft developer interface. Every interaction should reinforce the candidate's core identity: **Backend Architecture, Distributed Systems, AST Engines, and Local-First Telemetry**.

---

## 2. Component 1: 3D Globe & Interactive Waypoint Engine (`Hero.tsx` + `GlobeScene3D.tsx`)

### Mathematical Foundation: Spherical Pinning
Given a sphere of radius $R = 1.85$, coordinates $(\text{lat}, \text{lng})$ in degrees convert to Cartesian space:
$$\phi = (90 - \text{lat}) \times \frac{\pi}{180}, \quad \theta = (\text{lng} + 180) \times \frac{\pi}{180}$$
$$x = -R \cdot \sin(\phi) \cdot \cos(\theta), \quad y = R \cdot \cos(\phi), \quad z = R \cdot \sin(\phi) \cdot \sin(\theta)$$

### Waypoints Dataset
1. **`amritsar` (Base Node // 31.6340° N, 74.8723° E):** GNDU B.Tech ECM '28, Arch Linux daily driver, local Ollama gateways, 3060 Ti cluster.
2. **`blinky` (Global Winner // 15.2993° N, 74.1240° E):** 1st Global Overall, Namespace HACKHAZARDS' 2026. Agentic tool loop, MCP normalization, Linux X11/Wayland port.
3. **`fermas` (AST Visualizer // 28.6139° N, 77.2090° E):** 1st Place, Velocity Hackathon 2026. 4-hour build, zero-toolchain in-editor code execution visualizer.
4. **`voicenotes` (Local-First AI // 37.7749° N, -122.4194° W):** Offline-first voice intelligence, 4-field intent router RAG gate, Tailscale streaming, 122+ backend tests.
5. **`raintrace` (Vision Mesh // 30.7333° N, 76.7794° E):** MobileNetV2 + GRU traffic camera rain gauges feeding a 100m road-weather grid.

### Visual Styling & Lighting
- **Point Cloud Earth:** 2,400+ procedural dot-matrix coordinates outlining landmasses in luminescent white/slate, elevated over a deep obsidian sphere (`#06080e`).
- **Atmospheric Rim Shader / Glow:** Smooth cyan-to-white Fresnel rim glow (`#38bdf8` at 2.4 intensity) wrapping the sphere horizon.
- **Pulsing Beacons:** At each waypoint coordinate, render concentric expanding rings that pulse radially.
- **Trajectory Arcs:** 3D cubic Bézier spline arcs connecting Amritsar Base Node to each hackathon and project node.
- **HUD Bookmark Rail:** Segmented glass dock (`[01 Base]`, `[02 Blinky 🏆]`, `[03 Fermas 🥇]`, `[04 VoiceNotes]`, `[05 RainTrace]`) that triggers smooth rotation tweening and opens an anchored HUD Glass Card via 3D-to-2D screen projection (`vector.project(camera)`).

---

## 3. Component 2: 3D Perspective Tilt Showcase Card (`FeaturedShowcase.tsx`)
- **Card Tilt Physics:** Cards track cursor movement using CSS 3D perspective (`perspective(1000px)`), smoothly rotating on X and Y axes.
- **Z-Axis Elevation (`translateZ`):** The project architecture diagram and metadata badges lift off the base surface by `40px–60px`, casting dynamic ambient occlusion shadows.
- **Border Beam (`border-beam`):** An animated laser beam traveling around the perimeter of the active card, dynamically matching the project's accent hue (Purple for Blinky, Green for VoiceNotes, Blue for Fermas, Cyan for RainTrace).

---

## 4. Component 3: Living Architecture Diagrams (`ProjectDiagram.tsx`)
Replace static SVG vectors with animated data flows:
- **Blinky:** Glowing packet pulses along SVG paths traveling between the LLM node and schema-normalized MCP tools, with a warning pulse at the step-budget circuit breaker.
- **VoiceNotes:** Audio waves entering the 4-field intent router, branching into hybrid search vectors and the multi-provider Ollama engine ladder.
- **Fermas-VSCode:** Microtasks vs macrotasks streaming into concurrent event-loop swimlanes.
- **RainTrace:** Traffic cam feed pulses converging into a 100m road-weather micro-lattice.

---

## 5. Component 4: Floating Morphing Header & Audio Visualizer (`Header.tsx`, `AudioPlayer.tsx`)
- **Morphing Glass Capsule:** Detached rounded pill container with backdrop blur that condenses into a compact HUD on page scroll.
- **Telemetry Beacon:** Live badge displaying `● ARCH LINUX // HYPRLAND` with a green pulse dot.
- **Audio Frequency Visualizer:** The `AudioPlayer` button becomes an animated 3-bar sound wave indicating when the D-minor ambient drone is active.

---

## 6. Component 5: Filter Pills & Interactive Works List (`WorkList.tsx`)
- **Animated Indicator (`layoutId`):** Smooth pill background indicator that slides effortlessly between category tabs (`All`, `AI & Agents`, `Systems & Local-First`, `Hackathon Winners`).
- **Row Hover Spotlight:** Subtle radial cursor spotlight following the user's mouse across row dividers.

---

## 7. Component 6: Command Palette HUD (`CommandPalette.tsx`)
- Quick hotkey actions (1–5) to instantly focus any waypoint on the globe.
- Direct quick-download action for the verified `Gourish_Julka_Resume.pdf`.
- Direct audio toggle.
