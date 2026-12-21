<p align="center">
  <sub><strong><a href="https://littlepeter52012.github.io/agent-toolkit/">Local-First Agent Toolkit</a></strong> · <a href="https://github.com/LittlePeter52012/agent-sync/tree/main/templates/hub">Agent Hub (template)</a> · <a href="https://github.com/LittlePeter52012/agent-sync">agent-sync</a> · <a href="https://github.com/LittlePeter52012/agent-watchdog">agent-watchdog</a> · <a href="https://github.com/LittlePeter52012/skill-router">skill-router</a></sub>
</p>

# Local-First Agent Toolkit — Official Website

Live site: **https://littlepeter52012.github.io/agent-toolkit/**

This repository hosts the static showcase, design system, and documentation hub for the **Local-First Agent Toolkit** — a modular, local-first suite of tools for developers running multiple AI coding agents side by side ([Agent Hub template](https://github.com/LittlePeter52012/agent-sync/tree/main/templates/hub), [agent-sync](https://github.com/LittlePeter52012/agent-sync), [agent-watchdog](https://github.com/LittlePeter52012/agent-watchdog), and [skill-router](https://github.com/LittlePeter52012/skill-router)).

> **简体中文说明：** 本仓库承载 **Local-First Agent Toolkit（本地优先 AI 编程工具箱）** 的独立公开官网与统一 UI 设计规范（[`DESIGN.md`](DESIGN.md)），采用零依赖静态页面 + 数据驱动目录架构（[`data/toolkit.json`](data/toolkit.json)），所有工具均可独立使用，也能无缝组合。

## Unified Design System (`DESIGN.md`)

All pages, illustrations, README banners, and future tools in this series share one canonical visual contract in **[`DESIGN.md`](DESIGN.md)** (Tactile Daylight Studio + Native Dark Studio, semantic pillar accents, typography scale, accessible tabs, and anti-AI-slop rules) to prevent visual drift across repositories.

## Architecture & Extensibility

The site uses pure static HTML, modern CSS (`color-scheme: light dark`, responsive auto-fit grid), and vanilla JavaScript with zero build step or runtime CDN dependencies.

All toolkit components and quick-start workflows are driven declaratively by [`data/toolkit.json`](data/toolkit.json):

- **Add a new tool or module**: append an entry to `pillars[]` (and optionally `scenarios[]`) in `data/toolkit.json` (and mirror it in `index.html`'s inline bootstrap block), following [`DESIGN.md`](DESIGN.md). The responsive card grid, stage badge, highlights, and bilingual EN/ZH views adapt automatically without layout rewrites.
- **Attach a custom domain later**: configure it in repository **Settings → Pages → Custom domain** (which manages the `CNAME` file), add the required DNS records (`CNAME` for a subdomain or `A`/`AAAA` for an apex domain), and wait for DNS propagation (up to 24 hours) plus automatic HTTPS certificate provisioning.

## Local Preview

```bash
python3 -m http.server 8765
# Open http://localhost:8765
```

## License & Attribution

- Website source, design system, layout, and original illustrations: **Apache-2.0** (see [`LICENSE`](LICENSE) and mandatory attribution in [`NOTICE`](NOTICE)).
- Copyright © 2026 **LittlePeter52012**.
- Each linked tool repository retains its own license (`AGPL-3.0-only` for `agent-sync` and `agent-watchdog`; `MIT` for `skill-router`).
