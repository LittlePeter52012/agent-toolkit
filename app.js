/* Local-First Agent Toolkit — Data-driven bilingual renderer & accessible interactions */
const UI_COPY = {
  en: {
    navToolkit: "Toolkit",
    navWatchdog: "How Watchdog Works",
    navStart: "Quick Start",
    navTrust: "Privacy & License",
    kicker: "Local-First Agent Toolkit · Open Source",
    heroTitle: "One quiet desk for all your AI coding assistants.",
    heroLead: "A modular, zero-bloat suite of local-first tools for Claude Code, Codex, Antigravity, Cursor, Gemini CLI, and OpenCode. Your private configuration stays on your machine; open-source tools share it, supervise long tasks, and find the right skill.",
    ctaStart: "60-second Quick Start",
    ctaGithub: "Browse on GitHub",
    meta1: "Zero third-party deps",
    meta2: "Private Hub stays on your machine",
    meta3: "Works standalone or together",
    heroAlt: "Local-First Agent Toolkit overview: private Agent Hub, agent-sync, agent-watchdog, and optional skill-router",
    toolkitEyebrow: "Modular Architecture",
    toolkitTitle: "Every piece works on its own — and clicks together cleanly",
    toolkitSub: "Start with whichever friction hurts most today. Keep your private configuration on your own machine while open-source tools handle syncing, supervision, and skill discovery.",
    watchdogEyebrow: "In Practice",
    watchdogTitle: "Alert when you're free. Wait quietly when you're typing.",
    watchdogSub: "agent-watchdog pairs native turn-completion hooks with a calm local read-only probe so disconnects and stalls never go unnoticed — and queues notifications politely whenever a draft is detected.",
    watchdogAlt: "How agent-watchdog works: wakes your reviewer when idle and queues politely when a draft is detected",
    startEyebrow: "Quick Start",
    startTitle: "Pick the workflow you need first",
    startSub: "Real, copy-ready commands. Every write operation supports a dry-run preview first.",
    copy: "Copy",
    copied: "Copied",
    trustEyebrow: "Privacy & Open-Source Attribution",
    trustTitle: "Built in the open, respectful of your boundaries",
    privacyTitle: "Your configuration always stays yours",
    privacyP1: "Public repositories contain only generic tools and clean starter templates. Running `agent-sync init` creates an empty private Hub (~/.config/agent-hub) on your own machine without enabling any third-party MCP or rule automatically.",
    privacyP2: "Credentials remain inside each product's own authentication store. Local CLIs and MCP definitions keep execution location and external API destinations transparent.",
    licenseTitle: "Clear authorship & open-source licensing",
    licenseP1: "Created and maintained by LittlePeter52012. Core synchronization and supervision tools use AGPL-3.0-only to ensure open attribution and prevent closed-source appropriation; this site uses Apache-2.0 with mandatory NOTICE attribution.",
    thProject: "Component",
    thLicense: "License",
    thScope: "Attribution & Rights",
    licSync: "Strong copyleft + copyright notice",
    licWatch: "Strong copyleft + copyright notice",
    licRouter: "Permissive + copyright notice",
    licSite: "Permissive + mandatory NOTICE file",
    footerAuthor: "Built & maintained by LittlePeter52012 · Local-First Agent Toolkit",
  },
  zh: {
    navToolkit: "工具套件",
    navWatchdog: "监军情境",
    navStart: "快速上手",
    navTrust: "隐私与协议",
    kicker: "LOCAL-FIRST AGENT TOOLKIT · 开源工具系列",
    heroTitle: "一张整洁的书桌，管好你的所有 AI 助手。",
    heroLead: "面向 Claude Code、Codex、Antigravity、Cursor、Gemini CLI、OpenCode 的本地优先开源工具箱。私人配置安稳留在本机，开源工具负责跨端同步、长任务监军与本地技能发现。",
    ctaStart: "60 秒快速上手",
    ctaGithub: "访问 GitHub 主页",
    meta1: "零第三方臃肿依赖",
    meta2: "私有 Hub 仅留本机",
    meta3: "可单独使用，也可无缝衔接",
    heroAlt: "Local-First Agent Toolkit 系列全景图：私有 Agent Hub、agent-sync、agent-watchdog 监军与可选伴侣 skill-router",
    toolkitEyebrow: "模块化设计",
    toolkitTitle: "每件工具都能单独上场，也能自然连成一套",
    toolkitSub: "从你当下最头疼的那一步开始即可。私人规则与凭据留在自己电脑里，开源 CLI 负责跨端分发、长任务守护与技能路由。",
    watchdogEyebrow: "工作情境",
    watchdogTitle: "空闲时轻声提醒，正在输入时安静等候",
    watchdogSub: "agent-watchdog（监军）结合轮次结束钩子与本地只读巡检，及时发现完结、掉线与停滞；检测到监军忙碌或正在输入草稿时先放入托盘排队，空闲后再提醒。",
    watchdogAlt: "agent-watchdog 监军工作情境图：空闲时提醒验收，检测到草稿时放进托盘稍后提醒",
    startEyebrow: "快速上手",
    startTitle: "按你的使用场景直接开始",
    startSub: "以下均为可直接执行的真实命令，写入前均支持只读预览。",
    copy: "复制",
    copied: "已复制",
    trustEyebrow: "隐私边界与开源协议",
    trustTitle: "坦诚开源，清楚署名，守住本地边界",
    privacyTitle: "你的配置始终由你掌握",
    privacyP1: "公开仓库只提供通用工具与空白起步模板。执行 `agent-sync init` 只会在本机创建空白私有 Hub（~/.config/agent-hub），不会暗自启用任何外部服务或规则。",
    privacyP2: "各产品的登录态与 API 密钥继续保留在原厂凭据环境中；工具严格区分本机执行与云端模型/服务通信边界。",
    licenseTitle: "明确原作者署名与开源保障",
    licenseP1: "由 LittlePeter52012 创作并持续维护。核心同步与监军工具采用 AGPL-3.0-only（保留署名并防止闭源套壳）；本官网采用 Apache-2.0 并附带须保留的 NOTICE 署名文件。",
    thProject: "组件",
    thLicense: "开源协议",
    thScope: "署名与使用边界",
    licSync: "强著佐权 · 保留版权与源码开放",
    licWatch: "强著佐权 · 保留版权与源码开放",
    licRouter: "宽松开源 · 保留版权声明",
    licSite: "宽松开源 · 强制保留 NOTICE 署名",
    footerAuthor: "由 LittlePeter52012 创作与维护 · Local-First Agent Toolkit",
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
    heroImg.src = lang === "zh" ? "assets/toolkit-series-zh.png" : "assets/toolkit-series-en.png";
    heroImg.alt = copy.heroAlt;
  }
  const watchImg = document.getElementById("watchdog-story-img");
  if (watchImg) {
    watchImg.src = lang === "zh" ? "assets/agent-watchdog-story-zh.png" : "assets/agent-watchdog-story-en.png";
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
    const resp = await fetch("./data/toolkit.json", { cache: "no-cache" });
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
