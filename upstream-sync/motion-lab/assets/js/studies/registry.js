/* Motion Lab — Lightweight Modular Motion Studies Registry & Lifecycle Core */
(function () {
  "use strict";

  const EASINGS = [
    { name: "Smooth Out (Primary)", value: "cubic-bezier(0.22, 1, 0.36, 1)", p: [0.22, 1, 0.36, 1] },
    { name: "Bounce Pop", value: "cubic-bezier(0.34, 1.36, 0.64, 1)", p: [0.34, 1.36, 0.64, 1] },
    { name: "Like Overshoot", value: "cubic-bezier(0.34, 1.96, 0.64, 1)", p: [0.34, 1.96, 0.64, 1] },
    { name: "Strong Spring Return", value: "cubic-bezier(0.34, 3.85, 0.64, 1)", p: [0.34, 3.85, 0.64, 1] },
    { name: "Ease In-Out", value: "cubic-bezier(0.42, 0, 0.58, 1)", p: [0.42, 0, 0.58, 1] },
    { name: "Sharp Ease Out", value: "cubic-bezier(0, 0, 0.2, 1)", p: [0, 0, 0.2, 1] }
  ];

  const studies = [];
  const byId = new Map();

  function register(def) {
    if (!def || !def.id || typeof def.mount !== "function") {
      throw new Error("MotionLabStudies.register requires { id, mount }");
    }
    const existingIdx = studies.findIndex((s) => s.id === def.id);
    if (existingIdx !== -1) studies[existingIdx] = def;
    else studies.push(def);
    byId.set(def.id, def);
    window.MOTION_STUDIES = studies;
  }

  function isReducedMotion(el) {
    if (window.MotionLabApp && typeof window.MotionLabApp.isReducedMotion === "function") {
      return window.MotionLabApp.isReducedMotion(el);
    }
    if (el && el.closest && el.closest(".ml-reduced-motion")) return true;
    return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function mountStudy(id, container, onEvent) {
    const def = byId.get(id);
    if (!def) {
      container.innerHTML = `<div style="font-size:13px;color:var(--ml-ink-muted)">Unknown study: ${id}</div>`;
      return { target: null, trigger() {}, applyVar() {}, destroy() {} };
    }

    const emit = typeof onEvent === "function" ? onEvent : function () {};
    const cleanups = [];
    const timers = new Set();
    const intervals = new Set();
    container.innerHTML = "";

    const ctx = {
      emit,
      isReducedMotion: () => isReducedMotion(container),
      onCleanup(fn) {
        if (typeof fn === "function") cleanups.push(fn);
      },
      setTimeout(fn, ms) {
        const t = window.setTimeout(() => {
          timers.delete(t);
          fn();
        }, ms);
        timers.add(t);
        return t;
      },
      clearTimeout(t) {
        window.clearTimeout(t);
        timers.delete(t);
      },
      setInterval(fn, ms) {
        const i = window.setInterval(fn, ms);
        intervals.add(i);
        return i;
      },
      clearInterval(i) {
        window.clearInterval(i);
        intervals.delete(i);
      }
    };

    const instance = def.mount(container, ctx) || {};
    const rootTarget = instance.target || container.firstElementChild;

    return {
      target: rootTarget,
      trigger() {
        if (typeof instance.trigger === "function") instance.trigger();
      },
      applyVar(name, val) {
        if (typeof instance.applyVar === "function") {
          instance.applyVar(name, val);
        } else if (rootTarget) {
          rootTarget.style.setProperty(name, val);
        }
      },
      destroy() {
        timers.forEach((t) => window.clearTimeout(t));
        timers.clear();
        intervals.forEach((i) => window.clearInterval(i));
        intervals.clear();
        if (typeof instance.destroy === "function") {
          try { instance.destroy(); } catch (_) {}
        }
        cleanups.forEach((fn) => {
          try { fn(); } catch (_) {}
        });
        cleanups.length = 0;
      }
    };
  }

  window.MOTION_EASINGS = EASINGS;
  window.MOTION_STUDIES = studies;
  window.MotionLabStudies = {
    EASINGS,
    register,
    getAll: () => studies,
    getById: (id) => byId.get(id) || null,
    mountStudy
  };
  window.MotionLabRuntime = { mountStudy };
})();
