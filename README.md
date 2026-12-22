<p align="center">
  <sub><strong><a href="https://agenttools.cc/">Local-First Agent Toolkit</a></strong> · <a href="https://github.com/LittlePeter52012/agent-sync/tree/main/templates/hub">Agent Hub (template)</a> · <a href="https://github.com/LittlePeter52012/agent-sync">agent-sync</a> · <a href="https://github.com/LittlePeter52012/agent-watchdog">agent-watchdog</a> · <a href="https://github.com/LittlePeter52012/skill-router">skill-router</a></sub>
</p>

# Local-First Agent Toolkit

*Configure once. Work across agents. Stay in control.*

Website: **https://agenttools.cc/**

<p align="center">
  <a href="https://agenttools.cc/">
    <img alt="Local-First Agent Toolkit — One quiet desk for all your AI coding assistants" src="assets/toolkit-series-en.png" width="100%">
  </a>
</p>

A modular, zero-bloat suite of local-first tools for developers running multiple AI coding agents side by side (Claude Code, Codex, Antigravity, Cursor, Gemini CLI, OpenCode). Star this hub repository to follow the toolkit, or jump straight into any individual tool below:

| Component | What it solves | License | Stars / Repo |
|---|---|---|---|
| **Agent Hub** | Private local directory (`~/.config/agent-hub`, created via `agent-sync init`) holding your Skills, MCP definitions, and rules | Private (Starter on `main`: `Apache-2.0`) | [Starter Template](https://github.com/LittlePeter52012/agent-sync/tree/main/templates/hub) |
| **agent-sync** | Sync Skills, shared MCP servers, and managed rules cleanly across 8+ coding agents (`--dry-run` first, zero deps) | `Apache-2.0` (`main`; `v1.15.0`: `MIT`) | [![agent-sync](https://img.shields.io/github/stars/LittlePeter52012/agent-sync?style=social)](https://github.com/LittlePeter52012/agent-sync) |
| **agent-watchdog** | Two-AI review loop: CLI wakes a 2nd AI on finish, disconnect, or stall; the supervisor audits requirements per rule, returns gaps to re-check, and reports & stands by on pass or escalates after 2 tries per issue | `Apache-2.0` (`main`; `v0.2.1`: `AGPL-3.0-only`) | [![agent-watchdog](https://img.shields.io/github/stars/LittlePeter52012/agent-watchdog?style=social)](https://github.com/LittlePeter52012/agent-watchdog) |
| **skill-router** (`skrt`) | Optional single Go binary routing 300+ synced local `SKILL.md` files in `<50ms` | `MIT` | [![skill-router](https://img.shields.io/github/stars/LittlePeter52012/skill-router?style=social)](https://github.com/LittlePeter52012/skill-router) |

> **简体中文说明：** 本仓库是 **Local-First Agent Toolkit（本地优先 AI 编程工具箱）** 的系列总入口与官网仓库（在线访问 **[agenttools.cc](https://agenttools.cc/)**），包含统一视觉规范 [`DESIGN.md`](DESIGN.md) 与数据驱动目录 [`data/toolkit.json`](data/toolkit.json)。你可以直接 Star 本总入口仓库追踪整个系列，也可以按需进入上方单个工具仓库。

## Unified Design System (`DESIGN.md`)

All pages, illustrations, README banners, and future tools in this series share one canonical visual contract in **[`DESIGN.md`](DESIGN.md)** (Tactile Daylight Studio + Native Dark Studio, semantic pillar accents, typography scale, accessible tabs, and anti-AI-slop rules) to prevent visual drift across repositories.

## Architecture & Extensibility

The site uses pure static HTML, modern CSS (`color-scheme: light dark`, responsive auto-fit grid), and vanilla JavaScript with zero build step or runtime CDN dependencies.

All toolkit components and quick-start workflows are driven declaratively by [`data/toolkit.json`](data/toolkit.json):

- **Add a new tool or module**: append an entry to `pillars[]` (and optionally `scenarios[]`) in `data/toolkit.json` (and mirror it in `index.html`'s inline bootstrap block), following [`DESIGN.md`](DESIGN.md). The responsive card grid, stage badge, highlights, and bilingual EN/ZH views adapt automatically without layout rewrites.
- **Custom domain & HTTPS**: served on **`https://agenttools.cc/`** (with `www.agenttools.cc` redirecting to apex) via GitHub Pages `CNAME` and enforced HTTPS.

## Local Preview

```bash
python3 -m http.server 8765
# Open http://localhost:8765
```

## License & Attribution

- Website source, design system, layout, and original illustrations: **Apache-2.0** (see [`LICENSE`](LICENSE) and informational attribution in [`NOTICE`](NOTICE) per Apache-2.0 Section 4(d)).
- Copyright © 2026 **LittlePeter52012**.
- Core series repositories (`agent-toolkit`, `agent-sync`, `agent-watchdog`) are licensed under **Apache-2.0** on `main` (earlier release tags such as `agent-sync v1.15.0` and `agent-watchdog v0.2.1` remain under each tag's `LICENSE`).
- `skill-router` remains under **MIT** (preserving its existing contributor copyright notice).
