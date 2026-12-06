/* Resource Lab Production Client Runtime (Idempotent — guarded against duplicate bindings) */
(function () {
  "use strict";
  if (window.__rlSiteRuntimeBound) return;
  window.__rlSiteRuntimeBound = true;

  const THEME_KEY = "resource-lab:v1:theme";
  const FAV_KEY = "resource-lab:v1:favorites";
  const SCROLL_KEY = "resource-lab:v1:list-scroll";
  const RECENT_SEARCH_KEY = "resource-lab:v1:recent-searches";
  const ANALYTICS_KEY = "resource-lab:v1:analytics-log";
  const ANALYTICS_EVENTS = new Set([
    "resource_detail_view",
    "code_search",
    "demo_interact",
    "source_copy",
    "ai_prompt_copy",
    "file_download_click",
    "resource_favorite"
  ]);
  const RECOMMENDED_TERMS = ["#001", "液态圆角", "八大微交互", "smart-upload", "artifact-preview", "WebGL"];
  const BASE = (document.documentElement.getAttribute("data-base") || "/").replace(/\/?$/, "/");

  function withBase(p) {
    if (!p) return BASE;
    if (/^https?:\/\//.test(p)) return p;
    return BASE + p.replace(/^\/+/, "");
  }

  // --- Lightweight Privacy-First Operational Analytics (Zero PII, Zero Third-Party SDK) ---
  const analyticsConfig = {
    endpoint: "",
    debug: typeof window !== "undefined" && new URLSearchParams(window.location.search).get("debug") === "analytics"
  };

  function getAnalyticsEvents() {
    try {
      const raw = JSON.parse(sessionStorage.getItem(ANALYTICS_KEY) || "[]");
      return Array.isArray(raw) ? raw : [];
    } catch (_) { return []; }
  }

  function trackEvent(eventName, payload) {
    if (!ANALYTICS_EVENTS.has(eventName)) return null;
    const entry = {
      schema: "rl.analytics.v1",
      event: eventName,
      ts: new Date().toISOString(),
      path: window.location.pathname,
      viewport: `${window.innerWidth}x${window.innerHeight}`,
      theme: document.documentElement.getAttribute("data-theme") || "light",
      payload: payload && typeof payload === "object" ? payload : {}
    };
    try {
      const prev = getAnalyticsEvents();
      prev.push(entry);
      sessionStorage.setItem(ANALYTICS_KEY, JSON.stringify(prev.slice(-100)));
    } catch (_) {}
    if (analyticsConfig.debug) {
      try { console.info("[RLAnalytics]", entry.event, entry.payload); } catch (_) {}
    }
    try {
      window.dispatchEvent(new CustomEvent("rl:analytics", { detail: entry }));
    } catch (_) {}
    if (analyticsConfig.endpoint && navigator.sendBeacon) {
      try {
        navigator.sendBeacon(
          analyticsConfig.endpoint,
          new Blob([JSON.stringify(entry)], { type: "application/json" })
        );
      } catch (_) {}
    }
    return entry;
  }

  const RLAnalytics = {
    events: Array.from(ANALYTICS_EVENTS),
    track: trackEvent,
    getEvents: getAnalyticsEvents,
    clear() { try { sessionStorage.removeItem(ANALYTICS_KEY); } catch (_) {} },
    configure(opts) {
      if (!opts || typeof opts !== "object") return;
      if (typeof opts.endpoint === "string") analyticsConfig.endpoint = opts.endpoint;
      if (typeof opts.debug === "boolean") analyticsConfig.debug = opts.debug;
    }
  };
  window.RLAnalytics = RLAnalytics;

  // --- Toast ---
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("rl-global-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2400);
  }

  // --- Honest Clipboard Copy with In-App WebView Manual Fallback Dialog ---
  function openCopyFallbackDialog(text) {
    let ov = document.getElementById("rlCopyFallbackDialog");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "rlCopyFallbackDialog";
      ov.className = "rl-overlay";
      ov.setAttribute("role", "dialog");
      ov.setAttribute("aria-modal", "true");
      ov.setAttribute("aria-label", "手动复制内容");
      ov.innerHTML = `
        <div class="rl-dialog" style="max-width:520px;padding:18px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px;">
            <strong style="font-size:15px;">当前浏览器限制自动复制</strong>
            <button type="button" class="rl-btn rl-btn--ghost rl-btn--sm" data-close-copy-fallback>关闭</button>
          </div>
          <p style="margin:0 0 10px;font-size:13px;color:var(--rl-color-text-secondary);line-height:1.55;">
            已为你选中全部文本，请直接长按或按 Ctrl/⌘+C 复制下方内容：
          </p>
          <textarea class="rl-copy-fallback-ta" readonly aria-label="待手动复制的内容"></textarea>
        </div>
      `;
      ov.addEventListener("click", (e) => {
        if (e.target === ov || e.target.closest("[data-close-copy-fallback]")) {
          ov.hidden = true;
        }
      });
      document.body.appendChild(ov);
    }
    const ta = ov.querySelector("textarea");
    if (ta) ta.value = String(text || "");
    ov.hidden = false;
    if (ta) {
      ta.focus();
      try { ta.setSelectionRange(0, ta.value.length); } catch (_) { ta.select(); }
    }
  }

  async function copyText(text, successMsg, meta) {
    const val = String(text == null ? "" : text);
    let copied = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(val);
        copied = true;
      }
    } catch (_) {}
    if (!copied) {
      const ta = document.createElement("textarea");
      ta.value = val;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;left:-9999px;top:0;";
      document.body.appendChild(ta);
      ta.select();
      try { ta.setSelectionRange(0, val.length); } catch (_) {}
      try { copied = Boolean(document.execCommand("copy")); } catch (_) { copied = false; }
      ta.remove();
    }

    if (copied) {
      showToast(successMsg || "已复制到剪贴板");
    } else {
      openCopyFallbackDialog(val);
      showToast("自动复制受限，请手动复制弹窗内文本");
    }

    if (meta && meta.kind) {
      trackEvent(meta.kind === "source" ? "source_copy" : "ai_prompt_copy", {
        target: meta.target || window.location.pathname,
        copied,
        length: val.length
      });
    }
    return copied;
  }

  // --- Theme ---
  function applyTheme(theme, persist = true) {
    const resolved = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", resolved);
    if (persist) {
      try { localStorage.setItem(THEME_KEY, resolved); } catch (_) {}
    }
    const mLabel = document.getElementById("mobileThemeLabel");
    if (mLabel) mLabel.textContent = resolved === "dark" ? "深色" : "浅色";
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    applyTheme(cur === "dark" ? "light" : "dark", true);
  }

  // --- Favorites (Zero-login localStorage persistence) ---
  function getFavorites() {
    try {
      const raw = JSON.parse(localStorage.getItem(FAV_KEY) || "[]");
      return Array.isArray(raw) ? raw : [];
    } catch (_) { return []; }
  }

  function setFavorites(arr) {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(arr)); } catch (_) {}
  }

  function toggleFavorite(id) {
    const set = new Set(getFavorites());
    if (set.has(id)) set.delete(id);
    else set.add(id);
    const next = Array.from(set);
    setFavorites(next);
    syncFavoriteUI();
    const added = set.has(id);
    showToast(added ? "已加入本地收藏" : "已取消收藏");
    trackEvent("resource_favorite", { itemId: String(id || ""), action: added ? "add" : "remove", total: next.length });
    return added;
  }

  function syncFavoriteUI() {
    const favs = new Set(getFavorites());
    const dot = document.getElementById("navFavCount");
    if (dot) {
      dot.textContent = String(favs.size);
      dot.classList.toggle("hidden", favs.size === 0);
    }
    const mDot = document.getElementById("mobileFavCount");
    if (mDot) mDot.textContent = `${favs.size} 项`;

    document.querySelectorAll("[data-fav-toggle]").forEach((btn) => {
      const id = btn.getAttribute("data-fav-toggle");
      const saved = favs.has(id);
      btn.classList.toggle("is-saved", saved);
      btn.setAttribute("aria-pressed", String(saved));
      if (btn.hasAttribute("data-fav-text")) {
        btn.textContent = saved ? "已收藏" : "收藏资源";
      }
    });
  }

  // --- Recent Searches (real localStorage history only — never fabricated) ---
  function getRecentSearches() {
    try {
      const raw = JSON.parse(localStorage.getItem(RECENT_SEARCH_KEY) || "[]");
      return Array.isArray(raw) ? raw.filter((x) => typeof x === "string" && x.trim()).slice(0, 6) : [];
    } catch (_) { return []; }
  }

  function pushRecentSearch(term) {
    const clean = String(term || "").trim();
    if (!clean) return;
    const prev = getRecentSearches().filter((x) => x.toLowerCase() !== clean.toLowerCase());
    const next = [clean, ...prev].slice(0, 6);
    try { localStorage.setItem(RECENT_SEARCH_KEY, JSON.stringify(next)); } catch (_) {}
  }

  function clearRecentSearches() {
    try { localStorage.removeItem(RECENT_SEARCH_KEY); } catch (_) {}
  }

  // --- Unified Search Engine (Exact code #001 priority + Chinese note title hit + stem match) ---
  let cachedIndex = null;
  let sharedQuery = "";

  async function loadSearchIndex() {
    if (cachedIndex) return cachedIndex;
    const res = await fetch(withBase("search-index.json"));
    cachedIndex = await res.json();
    return cachedIndex;
  }

  function getRecentlyUpdatedResources(items) {
    return items
      .filter((it) => it.kind === "resource")
      .slice()
      .sort((a, b) => {
        const uDiff = String(b.updatedAt || b.publishedAt || "").localeCompare(String(a.updatedAt || a.publishedAt || ""));
        if (uDiff !== 0) return uDiff;
        return String(b.publishedAt || "").localeCompare(String(a.publishedAt || ""));
      })
      .slice(0, 4)
      .map((item) => ({ item, score: 100, matchKind: "recent-update", hitNote: null }));
  }

  function scoreSearch(items, rawQuery) {
    const q = String(rawQuery || "").trim().toLowerCase();
    if (!q) return getRecentlyUpdatedResources(items);

    const normCode = q.replace(/^#/, "").replace(/^rl-/, "");
    const qStem = q.replace(/(动效|组件|效果|拆解)$/g, "").trim();
    const out = [];

    for (const it of items) {
      let score = 0;
      let matchKind = "";
      let hitNote = null;
      const codeNum = String(it.code || "").toLowerCase().replace(/^#/, "");

      if (
        String(it.code || "").toLowerCase() === q ||
        codeNum === normCode ||
        String(it.id || "").toLowerCase() === q
      ) {
        score = 220;
        matchKind = "exact-code";
      } else {
        if (String(it.title || "").toLowerCase().includes(q)) score += 65;
        const hay = [it.id, it.title, it.subtitle, it.category, ...(it.tags || []), ...(it.aliases || [])].join(" ").toLowerCase();
        if (hay.includes(q)) score += 32;
        else if (qStem.length >= 2 && hay.includes(qStem)) score += 28;

        (it.notes || []).forEach((n, idx) => {
          if (String(n.title || "").toLowerCase().includes(q) || String(n.series || "").toLowerCase().includes(q)) {
            if (!hitNote) hitNote = n;
            score += idx === 0 ? 95 : 32;
            if (!matchKind) matchKind = "note-title";
          }
        });
      }
      if (score > 0) {
        if (it.kind === "resource") score += 10;
        out.push({ item: it, score, matchKind, hitNote });
      }
    }

    out.sort((a, b) => b.score - a.score);
    return out.slice(0, 12);
  }

  function esc(v) {
    return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function renderResultsHtml(hits, query, selectedIdx) {
    if (!hits.length) {
      return `
        <div class="rl-search-empty-box">
          <div>未找到与「<strong>${esc(query)}</strong>」匹配的资源，可点选下方推荐词或清空重搜：</div>
          <div class="search-chip-wrap">
            ${RECOMMENDED_TERMS.map((term) => `<button type="button" class="search-suggest-chip" data-suggest-term="${esc(term)}">${esc(term)}</button>`).join("")}
          </div>
          <div class="rl-recovery-actions">
            <button type="button" class="rl-btn rl-btn--sm" data-reset-search>清空搜索</button>
            <a href="${esc(withBase("resources/"))}" class="rl-btn rl-btn--sm rl-btn--ghost">浏览全部资源库 →</a>
          </div>
        </div>
      `;
    }
    return hits.map((h, idx) => `
      <a class="search-dd-row ${idx === selectedIdx ? "is-selected" : ""}" href="${esc(withBase(h.item.href))}" data-hit-idx="${idx}" role="option" aria-selected="${idx === selectedIdx}">
        <img class="search-dd-thumb" src="${esc(withBase(h.item.cover))}" alt="" />
        <div style="min-width:0;">
          <div class="search-dd-title">
            <span>${esc(h.item.title)}</span>
            ${h.matchKind === "exact-code" ? `<span class="rl-badge rl-badge--accent">精确编号</span>` : ""}
          </div>
          ${h.hitNote
            ? `<div class="search-dd-note">命中笔记：《${esc(h.hitNote.title)}》</div>`
            : `<div class="search-dd-sub">${esc(h.item.subtitle)}</div>`
          }
        </div>
        <span class="rl-mono" style="font-size:12px;color:var(--rl-color-text-muted);">${esc(h.item.code)}</span>
      </a>
    `).join("");
  }

  function renderProgressiveIdleHtml(recentTerms, recentResourcesHtml) {
    const recentBlock = recentTerms.length
      ? `
        <div class="search-panel-group">
          <div class="search-panel-label">
            <span>最近搜索</span>
            <button type="button" class="search-clear-recent" data-clear-recent>清空</button>
          </div>
          <div class="search-chip-wrap">
            ${recentTerms.map((term) => `<button type="button" class="search-suggest-chip" data-suggest-term="${esc(term)}">${esc(term)}</button>`).join("")}
          </div>
        </div>
      `
      : "";

    const recommendedBlock = `
      <div class="search-panel-group">
        <div class="search-panel-label"><span>推荐搜索</span></div>
        <div class="search-chip-wrap">
          ${RECOMMENDED_TERMS.map((term) => `<button type="button" class="search-suggest-chip" data-suggest-term="${esc(term)}">${esc(term)}</button>`).join("")}
        </div>
      </div>
    `;

    return `
      ${recommendedBlock}
      ${recentBlock}
      <div class="search-dd-head"><span>最近更新资源</span><span>Enter 直达</span></div>
      <div class="search-dd-list">${recentResourcesHtml}</div>
    `;
  }

  function attachSearchWidget(boxEl, inputEl, dropdownEl, isModal) {
    if (!inputEl || !dropdownEl) return null;
    let hits = [];
    let selected = 0;

    async function refresh() {
      const q = inputEl.value.trim();
      sharedQuery = inputEl.value;
      const items = await loadSearchIndex();
      hits = scoreSearch(items, q);
      selected = 0;

      if (!q) {
        const recentTerms = getRecentSearches();
        dropdownEl.innerHTML = renderProgressiveIdleHtml(recentTerms, renderResultsHtml(hits, "", 0));
      } else {
        dropdownEl.innerHTML = `
          <div class="search-dd-head"><span>匹配到 ${hits.length} 条结果</span><span>Enter 打开</span></div>
          <div class="search-dd-list">${renderResultsHtml(hits, q, 0)}</div>
        `;
      }
      dropdownEl.hidden = false;

      dropdownEl.querySelectorAll("[data-suggest-term]").forEach((chip) => {
        chip.addEventListener("mousedown", (e) => e.preventDefault());
        chip.addEventListener("click", (e) => {
          e.stopPropagation();
          const term = chip.getAttribute("data-suggest-term") || "";
          inputEl.value = term;
          pushRecentSearch(term);
          inputEl.focus();
          refresh();
        });
      });

      const clrBtn = dropdownEl.querySelector("[data-clear-recent]");
      if (clrBtn) {
        clrBtn.addEventListener("mousedown", (e) => e.preventDefault());
        clrBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          clearRecentSearches();
          refresh();
        });
      }

      const resetBtn = dropdownEl.querySelector("[data-reset-search]");
      if (resetBtn) {
        resetBtn.addEventListener("mousedown", (e) => e.preventDefault());
        resetBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          inputEl.value = "";
          inputEl.focus();
          refresh();
        });
      }

      if (q && hits.length === 0) {
        const isCode = /^#?(rl-)?\d{3}$/i.test(q);
        trackEvent("code_search", { queryType: isCode ? "code" : "keyword", hitCount: 0, outcome: "empty" });
      }

      dropdownEl.querySelectorAll(".search-dd-row").forEach((a) => {
        a.addEventListener("click", () => {
          if (q) {
            pushRecentSearch(q);
            const isCode = /^#?(rl-)?\d{3}$/i.test(q);
            trackEvent("code_search", {
              queryType: isCode ? "code" : "keyword",
              hitCount: hits.length,
              outcome: "success",
              targetHref: a.getAttribute("href") || ""
            });
          }
          closeGlobalSearch();
          dropdownEl.hidden = true;
        });
      });
    }

    inputEl.addEventListener("input", () => refresh());
    inputEl.addEventListener("focus", () => refresh());
    inputEl.addEventListener("click", () => refresh());
    inputEl.addEventListener("keydown", (e) => {
      if (dropdownEl.hidden) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        selected = Math.min(hits.length - 1, selected + 1);
        dropdownEl.querySelectorAll(".search-dd-row").forEach((el, i) => el.classList.toggle("is-selected", i === selected));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        selected = Math.max(0, selected - 1);
        dropdownEl.querySelectorAll(".search-dd-row").forEach((el, i) => el.classList.toggle("is-selected", i === selected));
      } else if (e.key === "Enter") {
        if (hits[selected]) {
          e.preventDefault();
          const q = inputEl.value.trim();
          if (q) {
            pushRecentSearch(q);
            const isCode = /^#?(rl-)?\d{3}$/i.test(q);
            trackEvent("code_search", {
              queryType: isCode ? "code" : "keyword",
              hitCount: hits.length,
              outcome: "success",
              targetHref: hits[selected].item.href || ""
            });
          }
          const href = withBase(hits[selected].item.href);
          closeGlobalSearch();
          dropdownEl.hidden = true;
          window.location.href = href;
        }
      } else if (e.key === "Escape") {
        dropdownEl.hidden = true;
        inputEl.blur();
        if (isModal) closeGlobalSearch();
      }
    });

    const form = inputEl.closest("form");
    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const q = inputEl.value.trim();
        await refresh();
        if (hits.length > 0 && q) {
          pushRecentSearch(q);
          const isCode = /^#?(rl-)?\d{3}$/i.test(q);
          trackEvent("code_search", {
            queryType: isCode ? "code" : "keyword",
            hitCount: hits.length,
            outcome: "success",
            targetHref: (hits[selected] || hits[0]).item.href || ""
          });
          const href = withBase((hits[selected] || hits[0]).item.href);
          closeGlobalSearch();
          dropdownEl.hidden = true;
          window.location.href = href;
        }
      });
    }

    if (!isModal && boxEl) {
      document.addEventListener("click", (e) => {
        if (!boxEl.contains(e.target)) dropdownEl.hidden = true;
      });
    }

    return { refresh };
  }

  let modalCtrl = null;
  function openGlobalSearch() {
    const ov = document.getElementById("globalSearchDialog");
    const inp = document.getElementById("globalSearchInput");
    if (!ov || !inp) return;
    const homeDd = document.getElementById("homeSearchDropdown");
    if (homeDd) homeDd.hidden = true;
    ov.hidden = false;
    if (sharedQuery && !inp.value) inp.value = sharedQuery;
    inp.focus();
    if (modalCtrl) modalCtrl.refresh();
  }

  function closeGlobalSearch() {
    const ov = document.getElementById("globalSearchDialog");
    if (ov) ov.hidden = true;
  }

  // --- Homepage Scroll-Triggered Compact Navbar Search ---
  function initHomeScrollSearch() {
    const homeSearchBox = document.getElementById("homeSearchBox");
    const navTrigger = document.querySelector("[data-home-scroll-search]");
    if (!homeSearchBox || !navTrigger) return;

    function setRevealed(show) {
      navTrigger.classList.toggle("is-scroll-hidden", !show);
      navTrigger.setAttribute("aria-hidden", String(!show));
      if (show) navTrigger.removeAttribute("tabindex");
      else navTrigger.setAttribute("tabindex", "-1");
    }

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          const passedAbove = !entry.isIntersecting && entry.boundingClientRect.bottom < 72;
          setRevealed(passedAbove);
        },
        { threshold: 0, rootMargin: "-64px 0px 0px 0px" }
      );
      io.observe(homeSearchBox);
    } else {
      window.addEventListener("scroll", () => {
        const rect = homeSearchBox.getBoundingClientRect();
        setRevealed(rect.bottom < 72);
      }, { passive: true });
    }
  }

  // --- List Scroll Position Memory ---
  function saveListScroll() {
    try {
      sessionStorage.setItem(SCROLL_KEY, JSON.stringify({ path: window.location.pathname, y: window.scrollY }));
    } catch (_) {}
  }

  function maybeRestoreListScroll() {
    try {
      const raw = JSON.parse(sessionStorage.getItem(SCROLL_KEY) || "null");
      if (raw && raw.path === window.location.pathname && typeof raw.y === "number" && raw.y > 0) {
        const navEntry = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
        const cameFromDetail = document.referrer && document.referrer.includes("/resources/RL-");
        if (cameFromDetail || (navEntry && navEntry.type === "back_forward")) {
          window.scrollTo({ top: raw.y, left: 0, behavior: "instant" });
          requestAnimationFrame(() => window.scrollTo({ top: raw.y, left: 0, behavior: "instant" }));
        }
        sessionStorage.removeItem(SCROLL_KEY);
      }
    } catch (_) {}
  }

  // --- Deep-Link Code Resolver (/?code=001 | /?item=RL-001 | /#001) ---
  async function maybeResolveCodeDeepLink() {
    const page = document.documentElement.getAttribute("data-page");
    if (page !== "home") return;
    const params = new URLSearchParams(window.location.search);
    const rawCode = params.get("code") || params.get("item") || (window.location.hash && /^#(RL-)?\d{3}$/i.test(window.location.hash) ? window.location.hash : "");
    if (!rawCode) return;
    const norm = rawCode.trim().toLowerCase().replace(/^#/, "").replace(/^rl-/, "");
    if (!norm) return;
    try {
      const items = await loadSearchIndex();
      const target = items.find((it) => {
        if (it.kind !== "resource") return false;
        const c = String(it.code || "").toLowerCase().replace(/^#/, "");
        const id = String(it.id || "").toLowerCase();
        return c === norm || id === rawCode.trim().toLowerCase() || id === `rl-${norm}`;
      });
      if (target && target.href) {
        window.location.replace(withBase(target.href));
      }
    } catch (_) {}
  }

  // --- Resilient Download Helper (Mobile / WeChat / Xiaohongshu WebView Recovery) ---
  function revealRecoveryPanel(focus) {
    const box = document.getElementById("detailDownloadRecovery");
    const toggle = document.querySelector("[data-toggle-recovery]");
    if (!box) return;
    box.hidden = false;
    if (toggle) toggle.setAttribute("aria-expanded", "true");
    if (focus) {
      try { box.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (_) {}
    }
  }

  async function triggerResilientDownload(url, label) {
    if (!url) return;
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 5000) : null;
    try {
      const res = await fetch(url, { method: "HEAD", cache: "no-store", signal: ctrl ? ctrl.signal : undefined });
      if (timer) clearTimeout(timer);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const a = document.createElement("a");
      a.href = url;
      a.setAttribute("download", "");
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      a.remove();

      const ua = navigator.userAgent || "";
      const isInApp = /MicroMessenger|Weibo|xhs|Discover|QQ\//i.test(ua);
      if (isInApp) {
        revealRecoveryPanel(false);
        showToast("已触发下载；如内置浏览器无响应，请用下方备用方式");
      } else {
        showToast(`已开始下载${label ? `：${label}` : ""}`);
      }
    } catch (_) {
      if (timer) clearTimeout(timer);
      revealRecoveryPanel(true);
      showToast("直下未成功，已展开 3 步备用获取方式");
    }
  }

  // --- Progressive Mobile Detail Sticky Bar (Avoid Duplicate First-Screen Buttons) ---
  function initMobileStickyBar() {
    const bar = document.getElementById("mobileStickyBar");
    const cta = document.querySelector(".detail-cta-bar");
    if (!bar || !cta) return;
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          const passedAbove = entry && !entry.isIntersecting && entry.boundingClientRect.bottom < 72;
          bar.classList.toggle("is-cta-visible", !passedAbove);
        },
        { threshold: 0, rootMargin: "-64px 0px 0px 0px" }
      );
      io.observe(cta);
    } else {
      bar.classList.remove("is-cta-visible");
    }
  }

  // --- Smart Detail Back Button (Preserves Origin List & Scroll Position) ---
  function initDetailBackButton() {
    const backBtn = document.getElementById("detailBackBtn");
    if (!backBtn) return;
    backBtn.addEventListener("click", (e) => {
      try {
        if (window.history.length > 1 && document.referrer) {
          const ref = new URL(document.referrer);
          if (ref.origin === window.location.origin && ref.pathname !== window.location.pathname) {
            e.preventDefault();
            window.history.back();
          }
        }
      } catch (_) {}
    });
  }

  // --- Boot all interactive bindings once ---
  document.addEventListener("DOMContentLoaded", () => {
    const mLabel = document.getElementById("mobileThemeLabel");
    if (mLabel) mLabel.textContent = document.documentElement.getAttribute("data-theme") === "dark" ? "深色" : "浅色";

    syncFavoriteUI();
    maybeRestoreListScroll();
    initHomeScrollSearch();
    maybeResolveCodeDeepLink();
    initMobileStickyBar();
    initDetailBackButton();

    // Auto-emit resource_detail_view on public resource detail pages
    const detailRoot = document.querySelector(".detail-page[data-resource-id]");
    if (detailRoot) {
      trackEvent("resource_detail_view", {
        resourceId: detailRoot.getAttribute("data-resource-id") || "",
        code: detailRoot.getAttribute("data-resource-code") || "",
        category: detailRoot.getAttribute("data-resource-category") || ""
      });
    }

    // Theme toggles
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => btn.addEventListener("click", toggleTheme));

    // Mobile drawer toggle
    const mBtn = document.getElementById("mobileMenuBtn");
    const mDrawer = document.getElementById("mobileDrawer");
    if (mBtn && mDrawer) {
      mBtn.addEventListener("click", () => {
        const nextHidden = !mDrawer.classList.contains("hidden");
        mDrawer.classList.toggle("hidden", nextHidden);
        mBtn.setAttribute("aria-expanded", String(!nextHidden));
      });
    }

    // Global ⌘K dialog (reused on non-home pages & scrolled-home compact trigger)
    document.querySelectorAll("[data-open-search]").forEach((b) => b.addEventListener("click", openGlobalSearch));
    document.getElementById("closeGlobalSearchBtn")?.addEventListener("click", closeGlobalSearch);
    document.getElementById("globalSearchDialog")?.addEventListener("click", (e) => {
      if (e.target.id === "globalSearchDialog") closeGlobalSearch();
    });
    modalCtrl = attachSearchWidget(
      document.getElementById("globalSearchDialog"),
      document.getElementById("globalSearchInput"),
      document.getElementById("globalSearchResults"),
      true
    );

    // Homepage inline primary search (progressive focus panel)
    const homeSearchCtrl = attachSearchWidget(
      document.getElementById("homeSearchBox"),
      document.getElementById("homeSearchInput"),
      document.getElementById("homeSearchDropdown"),
      false
    );

    // Favorite & Copy & Scroll Memory
    document.addEventListener("click", (e) => {
      const favBtn = e.target.closest("[data-fav-toggle]");
      if (favBtn) {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(favBtn.getAttribute("data-fav-toggle"));
        return;
      }
      const copyBtn = e.target.closest("[data-copy-text]");
      if (copyBtn) {
        e.preventDefault();
        e.stopPropagation();
        const msg = copyBtn.getAttribute("data-copy-msg") || "已复制到剪贴板";
        const kind = copyBtn.getAttribute("data-copy-kind") || (/源码|代码|CSS|HTML/i.test(msg) ? "source" : "ai");
        copyText(copyBtn.getAttribute("data-copy-text"), msg, { kind, target: copyBtn.textContent.trim().slice(0, 32) });
        return;
      }
      const copyCodeBtn = e.target.closest("[data-copy-code-link]");
      if (copyCodeBtn) {
        e.preventDefault();
        e.stopPropagation();
        const codeNum = copyCodeBtn.getAttribute("data-copy-code-link") || "";
        const link = `${window.location.origin}${withBase(`?code=${encodeURIComponent(codeNum)}`)}`;
        copyText(link, `已复制编号直链：?code=${codeNum}`);
        return;
      }
      const toggleRec = e.target.closest("[data-toggle-recovery]");
      if (toggleRec) {
        e.preventDefault();
        const box = document.getElementById("detailDownloadRecovery");
        if (box) {
          const nextHidden = !box.hidden;
          box.hidden = nextHidden;
          toggleRec.setAttribute("aria-expanded", String(!nextHidden));
        }
        return;
      }
      const retryBtn = e.target.closest("[data-retry-download]");
      if (retryBtn) {
        e.preventDefault();
        const lbl = retryBtn.getAttribute("data-file-label") || "";
        trackEvent("file_download_click", { fileLabel: lbl, via: "retry" });
        triggerResilientDownload(retryBtn.getAttribute("data-retry-download"), lbl);
        return;
      }
      const newTabDl = e.target.closest("a[data-download-newtab]");
      if (newTabDl) {
        trackEvent("file_download_click", {
          resourceId: newTabDl.getAttribute("data-resource-id") || "",
          fileLabel: newTabDl.getAttribute("data-download-newtab") || "",
          via: "new_tab"
        });
      }
      const resDl = e.target.closest("a[data-resilient-download]");
      if (resDl) {
        e.preventDefault();
        const lbl = resDl.getAttribute("data-file-label") || "";
        trackEvent("file_download_click", {
          resourceId: resDl.getAttribute("data-resource-id") || "",
          fileLabel: lbl,
          via: "direct"
        });
        triggerResilientDownload(resDl.getAttribute("data-file-url") || resDl.getAttribute("href"), lbl);
        return;
      }
      const demoAction = e.target.closest("[data-ml-speed], [data-ml-replay], [data-ml-inspect], #detailStageTabs .rl-tab");
      if (demoAction) {
        trackEvent("demo_interact", {
          action: demoAction.hasAttribute("data-ml-speed")
            ? `speed:${demoAction.getAttribute("data-ml-speed")}`
            : demoAction.hasAttribute("data-ml-replay")
            ? `replay:${demoAction.getAttribute("data-ml-replay")}`
            : demoAction.hasAttribute("data-ml-inspect")
            ? `inspect:${demoAction.getAttribute("data-ml-inspect")}`
            : `tab:${demoAction.getAttribute("data-key") || "switch"}`
        });
      }
      const miCopyBtn = e.target.closest(".ml-mi-root button");
      if (miCopyBtn) {
        const txt = (miCopyBtn.textContent || "").trim();
        if (/复制源码|Copy Code/i.test(txt)) {
          trackEvent("source_copy", { target: "media-inspector", copied: true });
        } else if (/复制 AI|Copy AI/i.test(txt)) {
          trackEvent("ai_prompt_copy", { target: "media-inspector", copied: true });
        }
      }
      const cardLink = e.target.closest("a[data-save-scroll]");
      if (cardLink) {
        saveListScroll();
      }
    });

    // Keyboard shortcut ⌘K / Ctrl+K
    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const homeBox = document.getElementById("homeSearchBox");
        const homeInp = document.getElementById("homeSearchInput");
        if (homeBox && homeInp && homeBox.getBoundingClientRect().bottom >= 72) {
          homeInp.focus();
          if (homeSearchCtrl) homeSearchCtrl.refresh();
        } else {
          openGlobalSearch();
        }
      } else if (e.key === "Escape") {
        closeGlobalSearch();
        const cf = document.getElementById("rlCopyFallbackDialog");
        if (cf) cf.hidden = true;
      }
    });
  });

  window.RLSite = { showToast, copyText, getFavorites, toggleFavorite, syncFavoriteUI, withBase, analytics: RLAnalytics };
})();
