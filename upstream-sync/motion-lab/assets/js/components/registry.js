/* Motion Lab — Lightweight Modular UI Components Registry, Lifecycle & Standalone Code Exporter */
(function () {
  "use strict";

  const EASINGS = window.MOTION_EASINGS || [
    { name: "Smooth Out (Primary)", value: "cubic-bezier(0.22, 1, 0.36, 1)" },
    { name: "Bounce Pop", value: "cubic-bezier(0.34, 1.36, 0.64, 1)" },
    { name: "Like Overshoot", value: "cubic-bezier(0.34, 1.96, 0.64, 1)" },
    { name: "Strong Spring Return", value: "cubic-bezier(0.34, 3.85, 0.64, 1)" },
    { name: "Ease In-Out", value: "cubic-bezier(0.42, 0, 0.58, 1)" },
    { name: "Sharp Ease Out", value: "cubic-bezier(0, 0, 0.2, 1)" }
  ];

  const components = [];
  const byId = new Map();

  function register(def) {
    if (!def || !def.id || typeof def.mount !== "function") {
      throw new Error("MotionLabComponents.register requires { id, mount }");
    }
    const idx = components.findIndex((c) => c.id === def.id);
    if (idx !== -1) components[idx] = def;
    else components.push(def);
    byId.set(def.id, def);
    window.MOTION_COMPONENTS = components;
  }

  function getDefaultParams(def) {
    const out = {};
    (def.controls || []).forEach((c) => {
      out[c.key] = c.value;
    });
    return out;
  }

  function formatParamValue(ctrl, val) {
    if (ctrl.type === "range" && ctrl.unit) return `${val}${ctrl.unit}`;
    return String(val);
  }

  function buildFullStandaloneHtml(def, parts, darkBg) {
    const title = def.title || def.id;
    const bg = darkBg ? "#0e1014" : "#f6f5f1";
    const ink = darkBg ? "#f3f4f6" : "#14161a";
    return [
      "<!DOCTYPE html>",
      '<html lang="en">',
      "<head>",
      '  <meta charset="UTF-8" />',
      '  <meta name="viewport" content="width=device-width, initial-scale=1.0" />',
      `  <title>${title} — Standalone Demo</title>`,
      "  <style>",
      "    *, *::before, *::after { box-sizing: border-box; }",
      `    body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 24px; background: ${bg}; color: ${ink}; font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }`,
      "    :focus-visible { outline: 2px solid #2257f2; outline-offset: 2px; }",
      "    @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; } }",
      parts.css,
      "  </style>",
      "</head>",
      "<body>",
      parts.html,
      "  <script>",
      parts.js,
      "  </script>",
      "</body>",
      "</html>"
    ].join("\n");
  }

  function getExportBundle(def, params) {
    const merged = Object.assign(getDefaultParams(def), params || {});
    const parts = typeof def.getExportCode === "function"
      ? def.getExportCode(merged)
      : { html: "", css: "", js: "" };
    return {
      html: parts.html || "",
      css: parts.css || "",
      js: parts.js || "",
      fullHtml: buildFullStandaloneHtml(def, parts, Boolean(def.darkStandaloneBg))
    };
  }

  function buildAiPrompt(def, params, stateSummary) {
    const merged = Object.assign(getDefaultParams(def), params || {});
    const paramLines = (def.controls || []).map((c) => {
      const val = merged[c.key] !== undefined ? merged[c.key] : c.value;
      return `- ${c.label} (${c.key}): ${formatParamValue(c, val)}`;
    });
    const notes = def.designNotes || {};
    const deps = def.designDependencies || null;
    const statesList = (notes.states || []).map((s) => `- ${s}`).join("\n");
    const a11yList = (notes.accessibility || []).map((a) => `- ${a}`).join("\n");
    const decisionsList = (notes.decisions || []).map((d) => `- ${d}`).join("\n");
    const depsBlock = deps ? [
      "\nDesign Asset Dependencies:",
      deps.primitives && deps.primitives.length ? `- Primitives: ${deps.primitives.join("; ")}` : "",
      deps.semanticTokens && deps.semanticTokens.length ? `- Semantic Tokens: ${deps.semanticTokens.join(", ")}` : "",
      deps.localTokens && deps.localTokens.length ? `- Local Expressive Tokens: ${deps.localTokens.join("; ")}` : "",
      deps.runtimeDependencies && deps.runtimeDependencies.length ? `- Runtime Dependencies: ${deps.runtimeDependencies.join("; ")}` : ""
    ].filter(Boolean).join("\n") : "";

    return [
      `Build an interactive "${def.title}" UI component (${def.category}).`,
      "",
      `Problem & Goal: ${notes.problem || def.tagline}`,
      `Summary: ${def.tagline}`,
      `User Triggers: ${def.triggers}`,
      stateSummary ? `Current Interactive State: ${stateSummary}` : "",
      "",
      "Active Motion & Configuration Parameters:",
      paramLines.length ? paramLines.join("\n") : `- Tokens: ${def.tokens}`,
      "",
      `Motion Principle: ${notes.motionPrinciple || def.tokens}`,
      statesList ? `\nInteractive States to Support:\n${statesList}` : "",
      decisionsList ? `\nKey Design Decisions:\n${decisionsList}` : "",
      a11yList ? `\nAccessibility & Keyboard Requirements:\n${a11yList}` : "",
      depsBlock,
      "",
      "Implementation Guidelines:",
      "- Keep zero layout shift (use tabular-nums on animated figures and overflow: clip on rounded cards).",
      "- Respect @media (prefers-reduced-motion: reduce) in both CSS and JS.",
      "- Support clean unmount/cleanup of any intervals, timeouts, and listeners.",
      "- Adapt cleanly to my project's stack (Vanilla HTML/CSS/JS, React, Vue, or Svelte) without requiring external animation libraries."
    ].filter((line, idx, arr) => !(line === "" && arr[idx - 1] === "")).join("\n");
  }

  function mountComponent(id, container, opts) {
    const def = byId.get(id);
    if (!def) {
      container.innerHTML = `<div style="font-size:13px;color:var(--ml-ink-muted)">Unknown component: ${id}</div>`;
      return {
        setParam() {},
        getParams: () => ({}),
        getStateSummary: () => "",
        reset() {},
        replay() {},
        setPaused() {},
        destroy() {}
      };
    }

    const options = opts || {};
    const onStateChange = typeof options.onStateChange === "function" ? options.onStateChange : function () {};
    const onParamSync = typeof options.onParamSync === "function" ? options.onParamSync : null;
    const cleanups = [];
    const timers = new Set();
    const intervals = new Set();
    const params = Object.assign(getDefaultParams(def), options.initialParams || {});
    let paused = false;

    container.innerHTML = "";

    const ctx = {
      params,
      emitState(summary) {
        onStateChange(summary);
      },
      syncParam(key, val) {
        params[key] = val;
        if (onParamSync) onParamSync(key, val);
      },
      isReducedMotion() {
        if (window.MotionLabApp && typeof window.MotionLabApp.isReducedMotion === "function") {
          return window.MotionLabApp.isReducedMotion(container);
        }
        return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      },
      isPaused: () => paused,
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

    const useContext = options.mode === "context" && typeof def.mountContext === "function";
    const api = (useContext ? def.mountContext(container, ctx) : def.mount(container, ctx)) || {};

    return {
      def,
      getParams: () => Object.assign({}, params),
      getStateSummary() {
        return typeof api.getStateSummary === "function" ? api.getStateSummary() : "";
      },
      setParam(key, val) {
        params[key] = val;
        if (typeof api.setParam === "function") api.setParam(key, val);
      },
      reset() {
        paused = false;
        if (typeof api.reset === "function") api.reset();
      },
      replay() {
        if (typeof api.replay === "function") api.replay();
      },
      setPaused(next) {
        paused = Boolean(next);
        if (typeof api.setPaused === "function") api.setPaused(paused);
      },
      isPaused: () => paused,
      destroy() {
        timers.forEach((t) => window.clearTimeout(t));
        timers.clear();
        intervals.forEach((i) => window.clearInterval(i));
        intervals.clear();
        if (typeof api.destroy === "function") {
          try { api.destroy(); } catch (_) {}
        }
        cleanups.forEach((fn) => {
          try { fn(); } catch (_) {}
        });
        cleanups.length = 0;
      }
    };
  }

  window.MOTION_COMPONENTS = components;
  window.MotionLabComponents = {
    EASINGS,
    register,
    getAll: () => components,
    getById: (id) => byId.get(id) || null,
    getDefaultParams,
    getExportBundle,
    buildAiPrompt,
    mountComponent
  };
  window.MotionLabComponentsRuntime = { mountComponent };
})();
