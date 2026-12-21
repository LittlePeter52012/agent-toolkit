# Local-First Agent Toolkit — Official Website

Live site: **https://littlepeter52012.github.io/agent-toolkit/**

This repository hosts the static showcase and documentation hub for the **Local-First Agent Toolkit** — a modular, local-first suite of tools for developers running multiple AI coding agents side by side (`Agent Hub`, `agent-sync`, `agent-watchdog`, and `skill-router`).

## Architecture & Extensibility

The site uses pure static HTML, modern CSS (`color-scheme: light dark`, responsive auto-fit grid), and vanilla JavaScript with zero build step or runtime CDN dependencies.

All toolkit components and quick-start workflows are driven declaratively by [`data/toolkit.json`](data/toolkit.json):

- **Add a new tool or module**: append an entry to `pillars[]` (and optionally `scenarios[]`) in `data/toolkit.json`. The responsive card grid, stage badge, highlights, license summary, and bilingual EN/ZH views adapt automatically without layout rewrites.
- **Attach a custom domain later**: configure it in repository **Settings → Pages → Custom domain** (which manages the `CNAME` file), add the required DNS records (`CNAME` for a subdomain or `A`/`AAAA` for an apex domain), and wait for DNS propagation (up to 24 hours) plus automatic HTTPS certificate provisioning.

## Local Preview

```bash
python3 -m http.server 8765
# Open http://localhost:8765
```

## License & Attribution

- Website source, layout, and original illustrations: **Apache-2.0** (see [`LICENSE`](LICENSE) and mandatory attribution in [`NOTICE`](NOTICE)).
- Copyright © 2026 **LittlePeter52012**.
- Each linked tool repository retains its own license (`AGPL-3.0-only` for `agent-sync` and `agent-watchdog`; `MIT` for `skill-router`).
