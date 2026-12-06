/* Motion Lab v2.1 / V3 Phase 02A — Shared Shell (Theme, Drawer, A11y Helpers, Clipboard & Toast) */
(function () {
  "use strict";

  const THEME_KEY = "motion-lab:theme";
  let toastEl = null;
  let toastTimer = null;

  function applyTheme(theme) {
    const resolved = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", resolved);
    try {
      localStorage.setItem(THEME_KEY, resolved);
    } catch (_) {}
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      const label = resolved === "dark" ? "Light" : "Dark";
      btn.setAttribute("aria-label", `Switch to ${label} theme`);
      const span = btn.querySelector("[data-theme-label]");
      if (span) span.textContent = label;
    });
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch (_) {}
    if (saved === "dark" || saved === "light") {
      applyTheme(saved);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      applyTheme("dark");
    } else {
      applyTheme("light");
    }
  }

  function showToast(message) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "ml-toast-bar";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2200);
  }

  function clearPageSelection() {
    try {
      const sel = window.getSelection && window.getSelection();
      if (sel && sel.rangeCount > 0) sel.removeAllRanges();
    } catch (_) {}
  }

  async function copyText(text, successMsg) {
    const prevFocus = document.activeElement;
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch (_) {
      ok = false;
    }

    if (!ok) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.setAttribute("aria-hidden", "true");
      ta.tabIndex = -1;
      ta.style.cssText = "position:fixed;top:0;left:-9999px;width:1px;height:1px;opacity:0;pointer-events:none;";
      document.body.appendChild(ta);
      try {
        ta.focus({ preventScroll: true });
        ta.select();
        ta.setSelectionRange(0, text.length);
        ok = Boolean(document.execCommand("copy"));
      } catch (_) {
        ok = false;
      }
      ta.blur();
      ta.remove();
    }

    // Always clear any residual selection artifact and restore keyboard focus
    clearPageSelection();
    if (prevFocus && prevFocus.isConnected && typeof prevFocus.focus === "function") {
      try { prevFocus.focus({ preventScroll: true }); } catch (_) {}
    }

    showToast(ok ? (successMsg || "Copied to clipboard") : "Clipboard blocked — copy manually from code panel");
    return ok;
  }

  function isReducedMotion(el) {
    if (el && el.closest && el.closest(".ml-reduced-motion")) return true;
    return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* WAI-ARIA roving tabindex keyboard support for [role="tablist"] */
  function bindTablistKeys(tablistEl, getTabs, getActiveIndex, onSelect) {
    if (!tablistEl) return function () {};
    function syncTabIndex(activeIdx) {
      const tabs = getTabs();
      tabs.forEach((t, i) => {
        t.setAttribute("tabindex", i === activeIdx ? "0" : "-1");
      });
    }
    syncTabIndex(getActiveIndex());

    const onKeydown = (e) => {
      const tabs = getTabs();
      if (!tabs.length) return;
      const cur = getActiveIndex();
      let next = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        next = (cur + 1) % tabs.length;
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        next = (cur - 1 + tabs.length) % tabs.length;
      } else if (e.key === "Home") {
        next = 0;
      } else if (e.key === "End") {
        next = tabs.length - 1;
      }
      if (next !== null) {
        e.preventDefault();
        onSelect(next);
        syncTabIndex(next);
        tabs[next].focus();
      }
    };

    tablistEl.addEventListener("keydown", onKeydown);
    return {
      sync: syncTabIndex,
      destroy() {
        tablistEl.removeEventListener("keydown", onKeydown);
      }
    };
  }

  function initChrome() {
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        applyTheme(current === "dark" ? "light" : "dark");
      });
    });

    const menuBtn = document.querySelector("[data-mobile-menu-btn]");
    const mobileNav = document.querySelector("[data-mobile-nav]");
    if (menuBtn && mobileNav) {
      function closeDrawer(restoreFocus) {
        if (!mobileNav.classList.contains("is-open")) return;
        mobileNav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
        if (restoreFocus) menuBtn.focus();
      }

      menuBtn.addEventListener("click", () => {
        const open = mobileNav.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && mobileNav.classList.contains("is-open")) {
          e.preventDefault();
          closeDrawer(true);
        }
      });

      // Automatically close mobile drawer whenever viewport expands past 860px breakpoint
      if (window.matchMedia) {
        const mq = window.matchMedia("(min-width: 861px)");
        const onBpChange = (ev) => {
          if (ev.matches) closeDrawer(false);
        };
        if (mq.addEventListener) mq.addEventListener("change", onBpChange);
        else if (mq.addListener) mq.addListener(onBpChange);
      }
      window.addEventListener("resize", () => {
        if (window.innerWidth > 860) closeDrawer(false);
      });
    }
  }

  initTheme();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initChrome);
  } else {
    initChrome();
  }

  window.MotionLabApp = {
    applyTheme,
    copyText,
    showToast,
    isReducedMotion,
    escapeHtml,
    bindTablistKeys
  };
})();
