# DESIGN.md — FeV Portfolio

## Visual world
Measured adaptation of **studiomirage.io** (2026-10-18). Cinematic-editorial noir: one glowing object at the center of pure black, tiny confident type, whitespace as structure, color confined to tag pills.

## Color
| Token | Value | Role |
|---|---|---|
| `--background` | `#050505` | Ground (measured from Mirage) |
| `--foreground` | `rgba(240,240,240,0.94)` | Primary text (measured) |
| `--foreground-58` / `--muted` | `rgba(240,240,240,0.58)` | Secondary text |
| `--foreground-38` / `--faint` | `rgba(240,240,240,0.38)` | Tertiary labels |
| `--hairline` | `rgba(255,255,255,0.07)` | Rules/dividers |
| `--pill-light` | `rgb(240,240,240)` | CTA pill fill (text = #050505) |
| Per-project accent | green `#22c55e`, amber `#ca8a04`, blue `#3b82f6` | **Only** inside tag chips — never text, never UI chrome |

Hierarchy is opacity steps of ONE hue — never new grays, never colored body text.

## Type
- One family: **Geist** (stand-in for Mirage's PPPangramSans; nearest free geometric sans).
- Base 500 weight; semibold 600 for nav/section heads; bold 700 for headlines; pill 700.
- **No letter-spacing anywhere** (measured: Mirage uses `normal` on all tiers).
- Sentence case everywhere; uppercase only the wordmark and 0.72rem `label-caps` micro labels (PREV/NEXT-class).
- Scale is deliberately small: nav 0.85rem, row titles 1.05–1.15rem, page h1 2–3rem, hero wordmark ~3.4vw. Hierarchy via size/weight/inversion, not scale explosion.

## Components
- **Eclipse** (hero): dashed conic-segment corona ring (90s rotation), breathing radial glow (6s), wordmark inside. `min(56vh, 88vw)`.
- **Tag chips**: 0.72rem, 999px pill, colored border + 10% tinted fill, accent-colored text.
- **CTA pill**: light fill, black text, 700 — used once per surface (nav GitHub).
- **Ghost pill**: translucent 1px-border pill for filters/scroll cues.
- **List rows** (works index): year (caps label) + title left, colored tags right, hairline dividers — no cards, no thumbnails.
- **Footer transition**: "Next page / [label] → / You are one click away" block before the footer proper.
- **Sweep**: 1px underline reveal on links (0.35s, 0.22-1-0.36-1).

## Layout
- Corner-anchored chrome: logo top-left, nav top-right, mirrored micro-labels at hero midline.
- Centered compositions on hero and detail pages; left-aligned density on indices.
- Content max-widths: 2rem–4rem page gutters; 36–56rem narrative columns.

## Motion
- Corona rotation 90s linear; glow breathe 6s ease-in-out; page fade-up 0.5s; row title color 0.3s; sweep 0.35s. `prefers-reduced-motion` disables ring/glow animation.

## Portability rules
- Domain appears nowhere in code; all links relative; metadata is generic. Deployable to any host by moving DNS.
