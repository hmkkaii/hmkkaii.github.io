/* Motion Lab — Dedicated Interactive Component Detail Page Controller (component.html?id=<slug>) */
(function () {
  "use strict";

  const api = window.MotionLabComponents;
  if (!api) return;

  const list = api.getAll();
  const params = new URLSearchParams(window.location.search);
  const reqId = params.get("id");
  const idx = Math.max(0, list.findIndex((c) => c.id === reqId));
  const comp = list[idx];
  if (!comp) return;

  document.title = `${comp.title} — Motion Lab`;

  const elTitle = document.getElementById("comp-title");
  const elTagline = document.getElementById("comp-tagline");
  const elCat = document.getElementById("comp-category");
  const elTriggers = document.getElementById("comp-triggers");
  const elLiveState = document.getElementById("comp-live-state");
  const elStage = document.getElementById("comp-stage");
  const elControls = document.getElementById("comp-controls");
  const elParamsSnap = document.getElementById("comp-params-snapshot");
  const elCodeOut = document.getElementById("comp-code-output");
  const elPromptOut = document.getElementById("comp-ai-prompt");
  const elNotes = document.getElementById("comp-design-notes");
  const elSource = document.getElementById("comp-source-file");
  const prevLink = document.getElementById("prev-comp");
  const nextLink = document.getElementById("next-comp");

  const btnReset = document.getElementById("btn-comp-reset");
  const btnReplay = document.getElementById("btn-comp-replay");
  const btnPause = document.getElementById("btn-comp-pause");
  const btnRm = document.getElementById("btn-comp-rm");
  const btnResetParams = document.getElementById("btn-reset-params");
  const viewSwitchWrap = document.getElementById("comp-view-switch");
  const btnViewPreview = document.getElementById("btn-view-preview");
  const btnViewContext = document.getElementById("btn-view-context");
  const elIntegSec = document.getElementById("comp-integration-section");
  const elIntegGrid = document.getElementById("comp-integration-guide");
  const btnCopyHostSnippet = document.getElementById("btn-copy-host-snippet");
  const tabWrap = document.getElementById("comp-code-tabs");
  const codeTabs = Array.from(document.querySelectorAll("[data-code-tab]"));

  elTitle.textContent = comp.title;
  elTagline.textContent = comp.tagline;
  elCat.textContent = comp.category;
  elTriggers.textContent = `Triggers: ${comp.triggers}`;
  if (elSource) elSource.textContent = comp.sourceFile || "";

  const prev = list[(idx - 1 + list.length) % list.length];
  const next = list[(idx + 1) % list.length];
  prevLink.href = `./component.html?id=${encodeURIComponent(prev.id)}`;
  prevLink.textContent = `← ${prev.title}`;
  nextLink.href = `./component.html?id=${encodeURIComponent(next.id)}`;
  nextLink.textContent = `${next.title} →`;

  // Show only controls genuinely supported by this component
  const caps = comp.capabilities || { reset: true, replay: false, pause: false };
  btnReset.hidden = !caps.reset;
  btnReplay.hidden = !caps.replay;
  btnPause.hidden = !caps.pause;

  const currentParams = api.getDefaultParams(comp);
  let activeTab = "fullHtml";
  let currentBundle = api.getExportBundle(comp, currentParams);
  let currentStateText = "";
  const supportsContext = typeof comp.mountContext === "function";
  let activeView = supportsContext && params.get("view") === "context" ? "context" : "preview";
  let instance = null;

  function renderCodeAndPrompt() {
    currentBundle = api.getExportBundle(comp, currentParams);
    elCodeOut.textContent = currentBundle[activeTab] || "";

    const snapLines = (comp.controls || []).map((c) => {
      const val = currentParams[c.key];
      const suffix = c.type === "range" && c.unit ? c.unit : "";
      return `  ${c.key}: ${val}${suffix};`;
    });
    elParamsSnap.textContent = `/* ${comp.id} active params */\n{\n${snapLines.join("\n")}\n}`;
    elPromptOut.textContent = api.buildAiPrompt(comp, currentParams, currentStateText);
  }

  function mountCurrentView() {
    if (instance && typeof instance.destroy === "function") {
      instance.destroy();
    }
    elStage.classList.toggle("is-context-view", activeView === "context");
    if (viewSwitchWrap && supportsContext) {
      viewSwitchWrap.hidden = false;
      if (btnViewPreview) btnViewPreview.setAttribute("aria-pressed", String(activeView === "preview"));
      if (btnViewContext) btnViewContext.setAttribute("aria-pressed", String(activeView === "context"));
    }
    instance = api.mountComponent(comp.id, elStage, {
      mode: activeView,
      initialParams: currentParams,
      onStateChange(summary) {
        currentStateText = summary || "";
        if (elLiveState) elLiveState.textContent = currentStateText ? `State: ${currentStateText}` : "";
        elPromptOut.textContent = api.buildAiPrompt(comp, currentParams, currentStateText);
      },
      onParamSync(key, val) {
        const ctrl = (comp.controls || []).find((c) => c.key === key);
        if (!ctrl) return;
        currentParams[key] = val;
        const inp = document.getElementById(`pctrl-${key}`);
        if (inp) {
          inp.value = String(val);
          const valEl = inp.parentElement && inp.parentElement.querySelector("[data-val]");
          if (valEl && ctrl.type === "range") {
            valEl.textContent = `${val}${ctrl.unit || ""}`;
          }
        }
        renderCodeAndPrompt();
      }
    });
    currentStateText = instance.getStateSummary();
    if (elLiveState) elLiveState.textContent = currentStateText ? `State: ${currentStateText}` : "";
  }

  mountCurrentView();

  if (supportsContext && btnViewPreview && btnViewContext) {
    btnViewPreview.addEventListener("click", () => {
      if (activeView === "preview") return;
      activeView = "preview";
      mountCurrentView();
      renderCodeAndPrompt();
    });
    btnViewContext.addEventListener("click", () => {
      if (activeView === "context") return;
      activeView = "context";
      mountCurrentView();
      renderCodeAndPrompt();
    });
  }

  function buildPlaygroundControls() {
    elControls.innerHTML = "";
    const easings = api.EASINGS || [];

    (comp.controls || []).forEach((ctrl) => {
      const wrap = document.createElement("div");
      wrap.className = "ml-control";
      const val = currentParams[ctrl.key];

      if (ctrl.type === "range") {
        const display = `${val}${ctrl.unit || ""}`;
        wrap.innerHTML = `
          <div class="ml-control-label">
            <label for="pctrl-${ctrl.key}">${ctrl.label}</label>
            <span class="ml-control-val" data-val>${display}</span>
          </div>
          <input id="pctrl-${ctrl.key}" class="ml-range" type="range" min="${ctrl.min}" max="${ctrl.max}" step="${ctrl.step}" value="${val}" />
        `;
        const inp = wrap.querySelector("input");
        const valEl = wrap.querySelector("[data-val]");
        inp.addEventListener("input", () => {
          const parsed = Number(inp.value);
          currentParams[ctrl.key] = parsed;
          valEl.textContent = `${parsed}${ctrl.unit || ""}`;
          instance.setParam(ctrl.key, parsed);
          renderCodeAndPrompt();
        });
      } else if (ctrl.type === "easing") {
        const opts = easings.map((e) => `<option value="${e.value}" ${e.value === val ? "selected" : ""}>${e.name}</option>`).join("");
        wrap.innerHTML = `
          <div class="ml-control-label"><label for="pctrl-${ctrl.key}">${ctrl.label}</label></div>
          <select id="pctrl-${ctrl.key}" class="ml-select">${opts}</select>
        `;
        const sel = wrap.querySelector("select");
        sel.addEventListener("change", () => {
          currentParams[ctrl.key] = sel.value;
          instance.setParam(ctrl.key, sel.value);
          renderCodeAndPrompt();
        });
      } else if (ctrl.type === "select") {
        const opts = (ctrl.options || []).map((o) => `<option value="${o.value}" ${String(o.value) === String(val) ? "selected" : ""}>${o.label}</option>`).join("");
        wrap.innerHTML = `
          <div class="ml-control-label"><label for="pctrl-${ctrl.key}">${ctrl.label}</label></div>
          <select id="pctrl-${ctrl.key}" class="ml-select">${opts}</select>
        `;
        const sel = wrap.querySelector("select");
        sel.addEventListener("change", () => {
          currentParams[ctrl.key] = sel.value;
          instance.setParam(ctrl.key, sel.value);
          renderCodeAndPrompt();
        });
      }
      elControls.appendChild(wrap);
    });
  }

  function renderDesignNotes() {
    const n = comp.designNotes || {};
    const d = comp.designDependencies || null;
    const esc = window.MotionLabApp ? window.MotionLabApp.escapeHtml : (s) => String(s || "");
    const ul = (items) => `<ul>${(items || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
    const depsHtml = d ? `
      <div class="ml-note-block is-full">
        <h3>Design Asset Dependencies</h3>
        <div class="ml-deps-grid">
          <div>
            <strong>Primitives Reused</strong>
            ${ul(d.primitives)}
          </div>
          <div>
            <strong>Runtime Dependencies</strong>
            ${ul(d.runtimeDependencies)}
          </div>
          <div>
            <strong>Semantic Tokens</strong>
            <p class="ml-deps-tokens">${(d.semanticTokens || []).map((t) => `<code>${esc(t)}</code>`).join(" ")}</p>
          </div>
          <div>
            <strong>Local Expressive Tokens</strong>
            ${ul(d.localTokens)}
          </div>
        </div>
      </div>` : "";

    elNotes.innerHTML = `
      <div class="ml-note-block is-full">
        <h3>Problem Solved</h3>
        <p>${esc(n.problem || comp.tagline)}</p>
      </div>
      <div class="ml-note-block">
        <h3>Interactive States</h3>
        ${ul(n.states)}
      </div>
      <div class="ml-note-block">
        <h3>Motion Principles</h3>
        <p>${esc(n.motionPrinciple || comp.tokens)}</p>
      </div>
      <div class="ml-note-block">
        <h3>Recommended Use Cases</h3>
        ${ul(n.useWhen)}
      </div>
      <div class="ml-note-block">
        <h3>When to Avoid</h3>
        ${ul(n.avoidWhen)}
      </div>
      <div class="ml-note-block">
        <h3>Key Design Decisions</h3>
        ${ul(n.decisions)}
      </div>
      <div class="ml-note-block">
        <h3>Accessibility &amp; Keyboard</h3>
        ${ul(n.accessibility)}
      </div>
      ${depsHtml}
    `;
  }

  // Stage actions
  btnReset.addEventListener("click", () => {
    instance.reset();
    btnPause.setAttribute("aria-pressed", "false");
    btnPause.textContent = "Pause";
    renderCodeAndPrompt();
  });

  btnReplay.addEventListener("click", () => {
    btnPause.setAttribute("aria-pressed", "false");
    btnPause.textContent = "Pause";
    instance.replay();
  });

  btnPause.addEventListener("click", () => {
    const nextPaused = btnPause.getAttribute("aria-pressed") !== "true";
    btnPause.setAttribute("aria-pressed", String(nextPaused));
    btnPause.textContent = nextPaused ? "Resume" : "Pause";
    instance.setPaused(nextPaused);
  });

  btnRm.addEventListener("click", () => {
    const on = elStage.classList.toggle("ml-reduced-motion");
    btnRm.setAttribute("aria-pressed", String(on));
  });

  btnResetParams.addEventListener("click", () => {
    const defaults = api.getDefaultParams(comp);
    Object.keys(defaults).forEach((k) => {
      currentParams[k] = defaults[k];
      instance.setParam(k, defaults[k]);
    });
    instance.reset();
    elStage.classList.remove("ml-reduced-motion");
    btnRm.setAttribute("aria-pressed", "false");
    btnPause.setAttribute("aria-pressed", "false");
    btnPause.textContent = "Pause";
    buildPlaygroundControls();
    renderCodeAndPrompt();
  });

  // Code Tabs with keyboard support
  function selectCodeTab(tabKey) {
    activeTab = tabKey;
    codeTabs.forEach((t) => {
      t.setAttribute("aria-selected", String(t.dataset.codeTab === activeTab));
    });
    elCodeOut.textContent = currentBundle[activeTab] || "";
  }

  codeTabs.forEach((t) => {
    t.addEventListener("click", () => selectCodeTab(t.dataset.codeTab));
  });

  if (window.MotionLabApp && window.MotionLabApp.bindTablistKeys && tabWrap) {
    window.MotionLabApp.bindTablistKeys(
      tabWrap,
      () => codeTabs,
      () => Math.max(0, codeTabs.findIndex((t) => t.dataset.codeTab === activeTab)),
      (i) => selectCodeTab(codeTabs[i].dataset.codeTab)
    );
  }

  // Copy actions
  function copyStandalone() {
    if (window.MotionLabApp) {
      window.MotionLabApp.copyText(currentBundle.fullHtml, `Copied standalone HTML for "${comp.title}"`);
    }
  }
  function copyActiveTab() {
    const labels = { fullHtml: "Full HTML", html: "HTML", css: "CSS", js: "JavaScript" };
    if (window.MotionLabApp) {
      window.MotionLabApp.copyText(currentBundle[activeTab] || "", `Copied ${labels[activeTab]} for "${comp.title}"`);
    }
  }
  function copyPrompt() {
    if (window.MotionLabApp) {
      window.MotionLabApp.copyText(elPromptOut.textContent, `Copied AI Prompt for "${comp.title}"`);
    }
  }

  document.getElementById("btn-copy-full-top").addEventListener("click", copyStandalone);
  document.getElementById("btn-copy-standalone").addEventListener("click", copyStandalone);
  document.getElementById("btn-copy-tab").addEventListener("click", copyActiveTab);
  document.getElementById("btn-copy-prompt-top").addEventListener("click", copyPrompt);
  document.getElementById("btn-copy-prompt").addEventListener("click", copyPrompt);

  function renderIntegrationGuide() {
    const ig = comp.integrationGuide || null;
    if (!ig || !elIntegSec || !elIntegGrid) return;
    const esc = window.MotionLabApp ? window.MotionLabApp.escapeHtml : (s) => String(s || "");
    const ul = (items) => `<ul>${(items || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
    elIntegSec.hidden = false;
    elIntegGrid.innerHTML = `
      <div class="ml-note-block is-full">
        <h3>External Host Integration</h3>
        <p>${esc(ig.summary || "")}</p>
      </div>
      <div class="ml-note-block">
        <h3>External Config Schema</h3>
        ${ul(ig.configSchema)}
      </div>
      <div class="ml-note-block">
        <h3>Events &amp; Lifecycle</h3>
        ${ul((ig.events || []).concat(ig.lifecycle || []))}
      </div>
      ${ig.hostSnippet ? `
      <div class="ml-note-block is-full">
        <h3>Minimal Host Integration Example</h3>
        <pre class="ml-code-block">${esc(ig.hostSnippet)}</pre>
      </div>` : ""}
    `;
    if (btnCopyHostSnippet) {
      btnCopyHostSnippet.hidden = !ig.hostSnippet;
      btnCopyHostSnippet.onclick = () => {
        if (window.MotionLabApp && ig.hostSnippet) {
          window.MotionLabApp.copyText(ig.hostSnippet, `Copied host snippet for "${comp.title}"`);
        }
      };
    }
  }

  buildPlaygroundControls();
  renderIntegrationGuide();
  renderDesignNotes();
  renderCodeAndPrompt();
})();
