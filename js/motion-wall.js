/* Resource Lab Phase 07D — Manifest-Driven Motion Lab Runtime Helper
 * Dynamically loads read-only synced Motion Lab CSS/JS for all 57 Live Blocks (23 Components + 34 Studies)
 * on demand via IntersectionObserver, pauses off-screen CSS animations, and preserves component state across --ml-speed switches.
 */
(function () {
  "use strict";
  if (window.__rlMotionWallBound) return;
  window.__rlMotionWallBound = true;

  const BASE = (document.documentElement.getAttribute("data-base") || "/").replace(/\/?$/, "/");
  function withBase(p) {
    if (!p) return "";
    if (/^https?:\/\//.test(p)) return p;
    return BASE + String(p).replace(/^\/+/, "");
  }

  // Provide MotionLabApp bridge expected by upstream Motion Lab scripts
  window.MotionLabApp = {
    applyTheme(theme) {
      document.documentElement.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
    },
    copyText(text, msg) {
      if (window.RLSite) return window.RLSite.copyText(text, msg);
      return Promise.resolve(false);
    },
    showToast(msg) {
      if (window.RLSite) window.RLSite.showToast(msg);
    },
    isReducedMotion(el) {
      if (el && el.closest && el.closest('[data-reduced-motion="true"]')) return true;
      return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    }
  };

  // Parse optional runtime manifest (present on /motion-lab/ full wall)
  let runtimeManifest = null;
  try {
    const manifestEl = document.getElementById("rlMotionRuntimeManifest");
    if (manifestEl && manifestEl.textContent) {
      runtimeManifest = JSON.parse(manifestEl.textContent);
    }
  } catch (_) {}

  const loadedCss = new Set();
  const loadedScripts = new Map();
  let studiesBundlePromise = null;

  function loadCssOnce(href) {
    if (!href) return;
    const url = withBase(href);
    if (loadedCss.has(url) || document.querySelector(`link[href="${url}"]`)) {
      loadedCss.add(url);
      return;
    }
    loadedCss.add(url);
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = url;
    document.head.appendChild(link);
  }

  function loadScriptOnce(src) {
    if (!src) return Promise.resolve();
    const url = withBase(src);
    if (loadedScripts.has(url)) return loadedScripts.get(url);
    if (document.querySelector(`script[src="${url}"]`)) {
      const done = Promise.resolve();
      loadedScripts.set(url, done);
      return done;
    }
    const p = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = url;
      s.async = false;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error(`Failed to load ${url}`));
      document.body.appendChild(s);
    });
    loadedScripts.set(url, p);
    return p;
  }

  function ensureAssetRuntime(id, kind) {
    if (!runtimeManifest) return Promise.resolve();
    if (kind === "motion-component") {
      const cssHref = runtimeManifest.css?.componentsById?.[id];
      if (cssHref) loadCssOnce(cssHref);
      const jsSrc = runtimeManifest.js?.componentsById?.[id];
      return jsSrc ? loadScriptOnce(jsSrc) : Promise.resolve();
    }
    // Study modules register multiple studies per file; load lazily once on first study mount
    if (!studiesBundlePromise) {
      (runtimeManifest.css?.studies || []).forEach(loadCssOnce);
      const studyScripts = runtimeManifest.js?.studies || [];
      studiesBundlePromise = studyScripts.reduce((chain, src) => chain.then(() => loadScriptOnce(src)), Promise.resolve());
    }
    return studiesBundlePromise;
  }

  async function mountBlock(host) {
    if (!host || host.getAttribute("data-ml-mounted") === "true" || host.getAttribute("data-ml-mounting") === "true") return;
    const id = host.getAttribute("data-ml-id");
    const kind = host.getAttribute("data-ml-kind");
    if (!id) return;
    host.setAttribute("data-ml-mounting", "true");
    try {
      await ensureAssetRuntime(id, kind);
      host.innerHTML = "";
      if (kind === "motion-component" && window.MotionLabComponentsRuntime) {
        window.MotionLabComponentsRuntime.mountComponent(id, host);
      } else if (window.MotionLabRuntime) {
        window.MotionLabRuntime.mountStudy(id, host);
      } else {
        throw new Error("Motion Lab runtime unavailable");
      }
      host.setAttribute("data-ml-mounted", "true");
    } catch (err) {
      host.innerHTML = `<div style="font-size:12px;color:var(--rl-color-text-muted);text-align:center;">组件加载异常，请点击重播或查看独立预览</div>`;
    } finally {
      host.removeAttribute("data-ml-mounting");
    }
  }

  function replayById(id) {
    const host = document.querySelector(`.ml-stage-host[data-ml-id="${id}"]`);
    if (host) {
      host.setAttribute("data-ml-mounted", "false");
      mountBlock(host);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const hosts = Array.from(document.querySelectorAll(".ml-stage-host[data-ml-id]"));
    if (!hosts.length) return;

    // Mount eager hosts (first 4 visible cards or featured stage) immediately; lazy-mount & offscreen-pause the rest
    hosts.forEach((h, idx) => {
      if (h.hasAttribute("data-ml-eager") || idx < 4) mountBlock(h);
    });

    // Focus query param (?focus=smart-upload)
    const focusId = new URLSearchParams(window.location.search).get("focus");
    if (focusId) {
      const target = document.getElementById(`ml-card-${focusId}`);
      if (target) {
        target.classList.remove("hidden");
        const h = target.querySelector(".ml-stage-host");
        if (h) mountBlock(h);
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
          target.classList.add("is-focused-highlight");
          setTimeout(() => target.classList.remove("is-focused-highlight"), 2200);
        }, 160);
      }
    }

    if ("IntersectionObserver" in window) {
      const lazyObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            mountBlock(entry.target);
            lazyObs.unobserve(entry.target);
          }
        });
      }, { rootMargin: "260px 0px" });

      const pauseObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          entry.target.setAttribute("data-offscreen", entry.isIntersecting ? "false" : "true");
        });
      }, { threshold: 0.01 });

      hosts.forEach((h) => {
        lazyObs.observe(h);
        pauseObs.observe(h);
      });
    } else {
      hosts.forEach(mountBlock);
    }

    // Non-resetting global / scoped speed switch
    document.querySelectorAll("[data-ml-speed]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sp = btn.getAttribute("data-ml-speed") || "1";
        const scope = btn.getAttribute("data-ml-scope");
        const targets = scope ? document.querySelectorAll(scope) : document.querySelectorAll(".ml-stage-host");
        targets.forEach((el) => el.style.setProperty("--ml-speed", sp));
        const grp = btn.parentElement;
        if (grp) {
          grp.querySelectorAll("[data-ml-speed]").forEach((b) => {
            const on = b === btn;
            b.classList.toggle("is-active", on);
            b.setAttribute("aria-checked", String(on));
          });
        }
      });
    });

    // On-demand single replay
    document.querySelectorAll("[data-ml-replay]").forEach((btn) => {
      btn.addEventListener("click", () => replayById(btn.getAttribute("data-ml-replay")));
    });
  });

  window.RLMotionWall = { mountBlock, replayById, ensureAssetRuntime };
})();
