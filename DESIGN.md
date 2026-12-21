# DESIGN.md — Local-First Agent Toolkit Design System

> Canonical visual and interaction contract for all public websites, documentation hubs, diagrams, and social previews in the **Local-First Agent Toolkit** family.
> Any AI coding agent or human contributor adding a new tool, page, or visual asset must follow this document so the entire series stays visually cohesive.

---

## 1. Visual Theme & Atmosphere

- **Design identity:** **Tactile Daylight Studio** (with an automatic **Native Dark Studio** counterpart).
- **Mood:** Calm, organized, editorial, and human-first — like a quiet, well-lit designer desk where every instrument has a clear home.
- **Core metaphor:** *One quiet desk for all your AI coding assistants.* Private configuration stays safely locked at home; open-source instruments keep every tool in sync and alert you politely.
- **Anti-patterns (strictly forbidden):**
  - Generic dark neon / purple-cyan cyberpunk "AI slop" hero gradients.
  - Boxy engineer box-and-arrow flowcharts filled with CLI flags, shell commands, or internal lock diagrams as primary hero illustrations.
  - Hardcoded marketing exaggerations (e.g., "zero polling" when a local probe runs, or "never clobbers" when a check-then-send window exists).

---

## 2. Color Palette & Semantic Roles

All colors adapt automatically via `color-scheme: light dark` and CSS `light-dark()` (with `@media (prefers-color-scheme: dark)` fallback).

### Base Surfaces & Ink

| Token | Light Mode | Dark Mode | Role |
|---|---|---|---|
| `--bg` | `#FBFAF7` | `#090E1A` | Primary porcelain-daylight / deep-slate canvas |
| `--surface` | `#FFFFFF` | `#111827` | Elevated cards, nav controls, interactive shells |
| `--surface-soft` | `#F4F2EC` | `#172033` | Subtle tab bars, code pill backdrops, table headers |
| `--ink` | `#0F172A` | `#F1F5F9` | Primary headings and body copy (AAA contrast) |
| `--muted` | `#475569` | `#94A3B8` | Supporting paragraphs, captions, metadata |
| `--line` | `rgba(15, 23, 42, 0.10)` | `rgba(148, 163, 184, 0.18)` | Hairline borders and structural dividers |

### Pillar Semantic Accents

Each tool in the toolkit owns one calm semantic color so users recognize roles across websites, READMEs, badges, and illustrations without reading dense labels:

| Accent Name | Light Hex | Dark Hex | Assigned Role |
|---|---|---|---|
| `indigo` | `#4F46E5` | `#818CF8` | **Define / Private State** (`Agent Hub`) |
| `blue` | `#2563EB` | `#60A5FA` | **Sync / Distribution** (`agent-sync`) |
| `teal` | `#0D9488` | `#2DD4BF` | **Watch / Supervision** (`agent-watchdog`) + global focus/active tab accent |
| `amber` | `#B45309` | `#FBBF24` | **Discover / Routing** (`skill-router`) + polite "queued/typing" indicator |

*Adding a future standalone tool:* pick a distinct muted studio accent (`emerald #059669`, `rose #BE123C`, or `slate #334155`) that maintains `>= 4.5:1` text contrast against both `--surface` modes, and register it once in `styles.css` (`[data-accent="<name>"]`).

### Dark Terminal & Code Blocks

- Always lock code/command cards to `color-scheme: dark` with `#0D1322` canvas and `#E2E8F0` ink regardless of page theme so terminal snippets feel tactile and consistent.

---

## 3. Typography Rules

- **Display & Body Sans:** `-apple-system, BlinkMacSystemFont, "SF Pro Display", "PingFang SC", "Hiragino Sans GB", Inter, "Segoe UI", sans-serif` (zero runtime web-font CDN latency; crisp native CJK + Latin pairing).
- **Monospace (commands & paths only):** `"SF Mono", "JetBrains Mono", ui-monospace, Menlo, Consolas, monospace`.
- **Type Scale:**
  - Hero `h1`: `clamp(2rem, 4.4vw, 3.35rem)`, weight `780`, line-height `1.1`, tracking `-0.03em`.
  - Section `h2`: `clamp(1.55rem, 2.8vw, 2.15rem)`, weight `700`, line-height `1.2`, tracking `-0.025em`.
  - Card `h3`: `21px`, weight `700`, tracking `-0.02em`.
  - Body prose: `15.5px–18px` hero lead, `14px` card summary, line-height `1.6–1.65`.
  - Eyebrows / stage pills: `11px–12px`, uppercase, weight `750`, tracking `0.10em–0.11em`.

---

## 4. Component Stylings

- **Sticky Header:** `64px` height, `backdrop-filter: blur(14px)`, 82% mixed `--bg` fill, `1px` `--line` bottom border. Contains brand mark, 4 max anchor links, EN/中文 segmented pill toggle, and GitHub button.
- **Pillar Cards (`.pillar-card`):** `20px` radius, `22px` padding, `3px` top semantic accent bar (`--card-accent`), soft ambient elevation shadow, vertical flex layout (`stage pill + visibility` → `name + subtitle` → `plain-language summary` → `3 checkmark highlights` → `primary/secondary action footer`).
- **Editorial Illustrations (`.hero-figure`, `.spotlight-frame`):** `24px` radius (`16px` on mobile), `1px` `--line` frame, `1600×760` aspect ratio (2x Retina PNG), warm studio tabletop art with organic curved connectors and plain-language captions — zero CLI flags inside story scenes.
- **Interactive Tabs (`.tablist`):** Single non-wrapping scrollable row (`overflow-x: auto`, `scroll-snap-type: inline proximity`). Active tab indicated by both ink color AND a `3px` `::after` `border-block-end` underline (forced-colors safe, zero layout shift). Hidden panels use `hidden="until-found"` with `beforematch` sync and sit in a shared grid cell (`grid-area: 1 / 1`).
- **Buttons:** `12px` radius (`10px` for `.btn-sm`), weight `650`. Primary uses `--ink` fill + `--bg` text; Secondary uses `--surface` fill + `1px` `--line` border. Subtle `-1px` hover lift (disabled under `prefers-reduced-motion`).

---

## 5. Layout Principles & Spacing

- **Container:** `width: min(1140px, calc(100% - 36px))`, centered.
- **Section vertical rhythm:** `clamp(44px, 6vw, 72px)` top/bottom padding.
- **N-Pillar Responsive Grid:** `grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))` with `18px` gap — scales cleanly from 1 column (mobile `375px`) through 2 columns (tablet) to 4 columns (desktop `1140px+`) and adapts cleanly as new pillars join `data/toolkit.json`.
- **Image Priority (Core Web Vitals):**
  - Hero LCP diagram: `fetchpriority="high"`, explicit `width="1600" height="760"`, never `loading="lazy"`.
  - Below-the-fold diagrams: `loading="lazy"` (without `fetchpriority="low"`), explicit `width` and `height`.

---

## 6. Depth & Elevation

- **Ambient Backdrop:** Subtle fixed multi-point radial wash (`6–9%` opacity of indigo, teal, and blue) — felt as daylight atmosphere, never distracting.
- **Card Elevation:** `--shadow-card: 0 18px 40px -22px rgba(15, 23, 42, 0.14), 0 2px 8px -2px rgba(15, 23, 42, 0.05)` in light mode; deeper diffused dark shadow in dark mode.
- **Social Previews (`1280×640` PNG):** Dark slate dot-grid family (`#090D16` → `#111F36`), left column (`OPEN SOURCE · LOCAL-FIRST CLI` pill + `70px` title + 2-line subtitle + 2-line real terminal command box + 3 capability pills), right framed emblem card with soft semantic glow. Every repo in the series shares this exact twin layout.

---

## 7. Do's and Don'ts

### Do
- Write from the user's side of the screen: plain verbs, concrete outcomes, honest capability boundaries.
- Keep `data/toolkit.json` as the single source of truth for pillars and quick-start workflows (mirrored into `index.html`'s offline bootstrap block).
- Verify every command shown in UI or docs against the real CLI before publishing.
- Check both desktop (`1440×900`) and mobile (`390×844`) plus real interactive clicks (language switch, tabs, clipboard copy) in a real browser.

### Don't
- Never publish personal paths, private repositories, credentials, or unreleased project spoilers/teasers into public repos or `DESIGN.md`.
- Never load external runtime fonts or JS CDNs — keep every page fast, self-contained, and zero-dependency.
- Never add placeholder cards for unshipped tools; only publish complete, verifiable tools.
- Never let a single repo invent a conflicting badge color, broken anchor, or disconnected navigation bar.

---

## 8. Series Navigation Bar Standard (GitHub READMEs)

Every public repository in the toolkit displays this exact navigation strip directly below its language switcher (bolding the current repo and linking all siblings plus the website):

```html
<p align="center">
  <sub><strong><a href="https://littlepeter52012.github.io/agent-toolkit/">Local-First Agent Toolkit</a></strong> · <a href="https://github.com/LittlePeter52012/agent-sync/tree/main/templates/hub">Agent Hub (template)</a> · <a href="https://github.com/LittlePeter52012/agent-sync">agent-sync</a> · <a href="https://github.com/LittlePeter52012/agent-watchdog">agent-watchdog</a> · <a href="https://github.com/LittlePeter52012/skill-router">skill-router</a></sub>
</p>
```
