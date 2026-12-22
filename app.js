/* Local-First Agent Toolkit — Data-driven bilingual renderer & accessible interactions */
const ASSET_VERSION = "20261222f";
const UI_COPY = {
  en: {
    navToolkit: "Toolkit",
    navWatchdog: "How Watchdog Works",
    navStart: "Quick Start",
    navTrust: "Local-First",
    kicker: "Local-First Agent Toolkit · Open Source",
    heroTitle: "One quiet desk for all your AI coding assistants.",
    heroLead: "A modular, zero-bloat suite of local-first tools for Claude Code, Codex, Antigravity, Cursor, Gemini CLI, and OpenCode. Your private configuration stays on your machine; open-source tools share it, supervise long tasks, and find the right skill.",
    ctaStart: "60-second Quick Start",
    ctaGithub: "Explore the Repos",
    meta1: "Zero third-party deps",
    meta2: "Private Hub stays on your machine",
    meta3: "Works standalone or together",
    heroAlt: "Local-First Agent Toolkit overview: private Agent Hub, agent-sync, agent-watchdog, and optional skill-router",
    toolkitEyebrow: "Modular Architecture",
    toolkitTitle: "Every piece works on its own — and clicks together cleanly",
    toolkitSub: "Start with whichever friction hurts most today. Keep your private configuration on your own machine while open-source tools handle syncing, supervision, and skill discovery.",
    watchdogEyebrow: "Two-AI Supervision Loop",
    watchdogTitle: "Let a second AI audit the work — return gaps, or escalate.",
    watchdogSub: "The CLI only sends a wake cue when Agent A finishes, drops, or stalls (queueing politely if Agent B is busy or has a draft). Agent B then follows the review rule to verify requirements, send missed items back, and either close on pass or escalate to you if the same issue fails twice.",
    watchdogAlt: "Two-AI supervision loop: CLI wakes Agent B on finish or drop; Agent B audits requirements per rule, sends missed items back to re-check, and closes on pass or escalates to you after 2 tries on the same issue",
    startEyebrow: "Quick Start",
    startTitle: "Pick the workflow you need first",
    startSub: "Real, copy-ready commands. Every write operation supports a dry-run preview first.",
    copy: "Copy",
    copied: "Copied",
    trust1Title: "Private Hub stays local",
    trust1Body: "Public repos ship only generic CLIs and starter templates. agent-sync init creates an empty local Hub without enabling anything behind your back.",
    trust2Title: "Credentials stay put",
    trust2Body: "API keys and sign-ins remain inside each agent's own auth store. Local execution and external API destinations stay explicit.",
    trust3Title: "Modular & open source",
    trust3Body: "Zero third-party bloat or telemetry. Use any single CLI standalone or link them cleanly across your coding agents.",
    footerPrefix: "Built by",
    footerLicense: "Open source: Apache-2.0 on main (agent-sync, agent-watchdog, site; older release tags keep each tag's LICENSE) · MIT (skill-router)",
  },
  zh: {
    navToolkit: "工具套件",
    navWatchdog: "监军情境",
    navStart: "快速上手",
    navTrust: "本地边界",
    kicker: "LOCAL-FIRST AGENT TOOLKIT · 开源工具系列",
    heroTitle: "一张整洁的书桌，管好你的所有 AI 助手。",
    heroLead: "面向 Claude Code、Codex、Antigravity、Cursor、Gemini CLI、OpenCode 的本地优先开源工具箱。私人配置安稳留在本机，开源工具负责跨端同步、长任务监军与本地技能发现。",
    ctaStart: "60 秒快速上手",
    ctaGithub: "浏览开源仓库",
    meta1: "零第三方臃肿依赖",
    meta2: "私有 Hub 仅留本机",
    meta3: "可单独使用，也可无缝衔接",
    heroAlt: "Local-First Agent Toolkit 系列全景图：私有 Agent Hub、agent-sync、agent-watchdog 监军与可选伴侣 skill-router",
    toolkitEyebrow: "模块化设计",
    toolkitTitle: "每件工具都能单独上场，也能自然连成一套",
    toolkitSub: "从你当下最头疼的那一步开始即可。私人规则与凭据留在自己电脑里，开源 CLI 负责跨端分发、长任务守护与技能路由。",
    watchdogEyebrow: "双 AI 监军闭环",
    watchdogTitle: "让另一个 AI 替你盯梢验收，有漏项按规则打回复验",
    watchdogSub: "CLI 仅在 AI A 结束、掉线或卡住时发送唤醒线索（若监军正忙或有草稿则排队等候）；监军 AI 按内置规则逐条核对需求与交付物，有遗漏则打回原会话修后复验——全部通过即结案，同一问题打回 2 次仍未解决则停手升级交给你。",
    watchdogAlt: "双 AI 监军闭环图：CLI 在 AI A 结束或掉线时唤醒 AI B，监军 AI 按规则逐条核对需求，有漏项打回修后复验，全部通过结案或同错 2 次升级交用户",
    startEyebrow: "快速上手",
    startTitle: "按你的使用场景直接开始",
    startSub: "以下均为可直接执行的真实命令，写入前均支持只读预览。",
    copy: "复制",
    copied: "已复制",
    trust1Title: "私有配置留在本地",
    trust1Body: "公开仓库只提供通用工具与空白模板。agent-sync init 仅在本机生成空白 Hub，不会暗自启用任何规则或服务。",
    trust2Title: "凭据留在原处",
    trust2Body: "API 密钥与登录态始终保留在各产品原厂环境中，本机执行与云端服务边界清晰分离。",
    trust3Title: "模块化开源",
    trust3Body: "零第三方臃肿依赖与遥测；可任选单件独立使用，也可按需组合成整套工作流。",
    footerPrefix: "作者",
    footerLicense: "开源协议：main 分支为 Apache-2.0（agent-sync / agent-watchdog / 官网；历史发布按各 tag LICENSE）· MIT（skill-router）",
  },
};

let toolkitData = null;
let currentLang = "en";
let activeScenarioId = "sync";

function detectInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get("lang");
  if (q === "zh" || q === "en") return q;
  try {
    const saved = localStorage.getItem("toolkit_lang");
    if (saved === "zh" || saved === "en") return saved;
  } catch (_) {}
  const navLang = (navigator.language || "en").toLowerCase();
  return navLang.startsWith("zh") ? "zh" : "en";
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderPillars(data, lang) {
  const grid = document.getElementById("pillar-grid");
  if (!grid || !data || !Array.isArray(data.pillars)) return;
  const sorted = [...data.pillars].sort((a, b) => (a.order || 99) - (b.order || 99));
  grid.innerHTML = sorted.map((p) => {
    const highlights = (p.highlights && p.highlights[lang]) || [];
    const items = highlights.map((h) => `<li><span>${escapeHtml(h)}</span></li>`).join("");
    const secondary = p.secondaryUrl
      ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(p.secondaryUrl)}" target="_blank" rel="noopener">${escapeHtml(p.secondaryLabel[lang])}</a>`
      : "";
    return `
      <article class="pillar-card" data-accent="${escapeHtml(p.accent || "blue")}" id="pillar-${escapeHtml(p.id)}">
        <div>
          <div class="pillar-top">
            <span class="stage-pill">${escapeHtml(p.stage[lang])}</span>
            <span class="vis-pill">${escapeHtml(p.visibilityLabel[lang])}</span>
          </div>
          <h3>${escapeHtml(p.name)}</h3>
          <p class="pillar-sub">${escapeHtml(p.subtitle[lang])}</p>
          <p class="pillar-summary">${escapeHtml(p.summary[lang])}</p>
          <ul class="pillar-list">${items}</ul>
        </div>
        <div class="pillar-actions">
          <a class="btn btn-primary btn-sm" href="${escapeHtml(p.primaryUrl)}" target="_blank" rel="noopener">${escapeHtml(p.primaryLabel[lang])}</a>
          ${secondary}
        </div>
      </article>
    `;
  }).join("");
}

function renderScenarios(data, lang) {
  const tablist = document.getElementById("quickstart-tablist");
  const panels = document.getElementById("quickstart-panels");
  if (!tablist || !panels || !data || !Array.isArray(data.scenarios)) return;
  const copyLabel = UI_COPY[lang].copy;

  if (!data.scenarios.some((s) => s.id === activeScenarioId)) {
    activeScenarioId = data.scenarios[0].id;
  }

  tablist.innerHTML = data.scenarios.map((s) => {
    const sel = s.id === activeScenarioId;
    return `<button type="button" role="tab" id="tab-${escapeHtml(s.id)}" data-scenario="${escapeHtml(s.id)}" aria-selected="${sel}" tabindex="${sel ? "0" : "-1"}">${escapeHtml(s.tab[lang])}</button>`;
  }).join("");

  panels.innerHTML = data.scenarios.map((s) => {
    const sel = s.id === activeScenarioId;
    const cmdText = s.commands.join("\n");
    return `
      <div role="tabpanel" id="panel-${escapeHtml(s.id)}" aria-labelledby="tab-${escapeHtml(s.id)}" ${sel ? "" : 'hidden="until-found"'}>
        <div class="panel-inner">
          <h3>${escapeHtml(s.title[lang])}</h3>
          <p class="panel-note">${escapeHtml(s.note[lang])}</p>
          <div class="code-card">
            <div class="code-bar">
              <span>shell</span>
              <button type="button" class="copy-btn" data-copy="${escapeHtml(cmdText)}">${escapeHtml(copyLabel)}</button>
            </div>
            <pre><code>${escapeHtml(cmdText)}</code></pre>
          </div>
        </div>
      </div>
    `;
  }).join("");

  bindTabs(tablist, panels);
  bindCopyButtons(panels);
}

function activateTab(tablist, panels, scenarioId, focusTab = false) {
  activeScenarioId = scenarioId;
  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  for (const tab of tabs) {
    const isSel = tab.dataset.scenario === scenarioId;
    tab.setAttribute("aria-selected", String(isSel));
    tab.tabIndex = isSel ? 0 : -1;
    if (isSel) {
      tab.scrollIntoView({ block: "nearest", inline: "nearest" });
      if (focusTab) tab.focus();
    }
  }
  const panelEls = Array.from(panels.querySelectorAll('[role="tabpanel"]'));
  for (const panel of panelEls) {
    const isSel = panel.id === `panel-${scenarioId}`;
    if (isSel) {
      panel.removeAttribute("hidden");
    } else {
      panel.setAttribute("hidden", "until-found");
    }
  }
}

function bindTabs(tablist, panels) {
  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => activateTab(tablist, panels, tab.dataset.scenario, false));
    tab.addEventListener("keydown", (e) => {
      let next = null;
      if (e.key === "ArrowRight") next = (idx + 1) % tabs.length;
      else if (e.key === "ArrowLeft") next = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabs.length - 1;
      if (next !== null) {
        e.preventDefault();
        activateTab(tablist, panels, tabs[next].dataset.scenario, true);
      }
    });
  });

  Array.from(panels.querySelectorAll('[role="tabpanel"]')).forEach((panel) => {
    panel.addEventListener("beforematch", () => {
      const sid = panel.id.replace(/^panel-/, "");
      activateTab(tablist, panels, sid, false);
    });
  });
}

function bindCopyButtons(root) {
  root.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy || "";
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = UI_COPY[currentLang].copied;
        setTimeout(() => {
          btn.textContent = UI_COPY[currentLang].copy;
        }, 1500);
      } catch (_) {}
    });
  });
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  try { localStorage.setItem("toolkit_lang", lang); } catch (_) {}

  const copy = UI_COPY[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (copy[key]) el.textContent = copy[key];
  });

  const heroImg = document.getElementById("hero-series-img");
  if (heroImg) {
    heroImg.src = (lang === "zh" ? "assets/toolkit-series-zh.png" : "assets/toolkit-series-en.png") + `?v=${ASSET_VERSION}`;
    heroImg.alt = copy.heroAlt;
  }
  const watchImg = document.getElementById("watchdog-story-img");
  if (watchImg) {
    watchImg.src = (lang === "zh" ? "assets/agent-watchdog-story-zh.png" : "assets/agent-watchdog-story-en.png") + `?v=${ASSET_VERSION}`;
    watchImg.alt = copy.watchdogAlt;
  }

  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
  });

  if (toolkitData) {
    renderPillars(toolkitData, lang);
    renderScenarios(toolkitData, lang);
  }
}

async function init() {
  const bootstrap = document.getElementById("toolkit-bootstrap");
  if (bootstrap) {
    try { toolkitData = JSON.parse(bootstrap.textContent); } catch (_) {}
  }
  try {
    const resp = await fetch(`./data/toolkit.json?v=${ASSET_VERSION}`, { cache: "no-cache" });
    if (resp.ok) {
      toolkitData = await resp.json();
    }
  } catch (_) {}

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  applyLanguage(detectInitialLang());
}

init();
