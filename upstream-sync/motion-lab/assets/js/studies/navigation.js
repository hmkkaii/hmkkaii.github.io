/* Motion Lab Studies — Navigation Category (sliding-tabs, accordion-disclosure, page-transition) */
(function () {
  "use strict";
  const reg = window.MotionLabStudies;
  if (!reg) return;

  reg.register({
    id: "sliding-tabs",
    title: "Measured Sliding Tabs",
    category: "Navigation",
    tagline: "Segmented control whose active pill measures width and offset for fluid tracking.",
    specLabel: "250ms · measured pill",
    hint: "Click across tabs or use Left/Right/Home/End arrow keys to observe mid-flight redirection.",
    triggers: "Click / Arrow keys / Rapid interrupt",
    defaultEasing: "cubic-bezier(0.22, 1, 0.36, 1)",
    controls: [
      { key: "--s-dur", label: "Slide Duration", type: "range", min: 80, max: 700, step: 10, unit: "ms", value: 250 },
      { key: "--s-ease", label: "Easing Curve", type: "easing", value: "cubic-bezier(0.22, 1, 0.36, 1)" }
    ],
    notes: "Measures offsetLeft and offsetWidth of the target button on click and on ResizeObserver, keeping transform and width synchronized.",
    mount(container, ctx) {
      const tabs = ["Overview", "Curves", "Tokens", "Export"];
      container.innerHTML = `
        <div class="st-tabs-box" data-target>
          <div class="st-tabs-bar" role="tablist" aria-label="Measured tabs demo">
            <div class="st-tabs-pill" data-pill></div>
            ${tabs.map((t, i) => `<button type="button" class="st-tab-btn" role="tab" aria-selected="${i === 0}" data-idx="${i}">${t}</button>`).join("")}
          </div>
          <div class="st-tabs-caption" data-cap>Active panel: Overview</div>
        </div>
      `;
      const box = container.querySelector("[data-target]");
      const bar = container.querySelector(".st-tabs-bar");
      const pill = container.querySelector("[data-pill]");
      const btns = Array.from(container.querySelectorAll(".st-tab-btn"));
      const cap = container.querySelector("[data-cap]");
      let activeIdx = 0;

      function positionPill(idx, instant) {
        const el = btns[idx];
        if (!el) return;
        if (instant) pill.style.transition = "none";
        pill.style.width = `${el.offsetWidth}px`;
        pill.style.transform = `translateX(${el.offsetLeft}px)`;
        if (instant) {
          void pill.offsetWidth;
          pill.style.transition = "";
        }
      }

      const kb = window.MotionLabApp && window.MotionLabApp.bindTablistKeys
        ? window.MotionLabApp.bindTablistKeys(bar, () => btns, () => activeIdx, (i) => select(i))
        : null;
      if (kb) ctx.onCleanup(() => kb.destroy());

      function select(idx) {
        activeIdx = idx;
        btns.forEach((b, i) => b.setAttribute("aria-selected", String(i === idx)));
        if (kb) kb.sync(idx);
        positionPill(idx, false);
        cap.textContent = `Active panel: ${tabs[idx]}`;
        ctx.emit(`sliding-tabs → "${tabs[idx]}" (x=${btns[idx].offsetLeft}px, w=${btns[idx].offsetWidth}px)`);
      }

      btns.forEach((b, i) => b.addEventListener("click", () => select(i)));
      requestAnimationFrame(() => positionPill(0, true));
      if (typeof ResizeObserver !== "undefined") {
        const ro = new ResizeObserver(() => positionPill(activeIdx, true));
        ro.observe(box);
        ctx.onCleanup(() => ro.disconnect());
      }

      return { target: box, trigger: () => select((activeIdx + 1) % tabs.length) };
    }
  });

  reg.register({
    id: "accordion-disclosure",
    title: "Grid-Row Accordion",
    category: "Navigation",
    tagline: "Intrinsic height disclosure driven by CSS grid-template-rows with synced chevron flip.",
    specLabel: "250ms · 0fr ↔ 1fr",
    hint: "Click either section header to expand, collapse, or reverse mid-animation.",
    triggers: "Click / Toggle / Interrupt",
    defaultEasing: "cubic-bezier(0.22, 1, 0.36, 1)",
    controls: [
      { key: "--s-dur", label: "Expand / Collapse", type: "range", min: 100, max: 700, step: 10, unit: "ms", value: 250 },
      { key: "--s-ease", label: "Easing Curve", type: "easing", value: "cubic-bezier(0.22, 1, 0.36, 1)" }
    ],
    notes: "Animates grid-template-rows from 0fr to 1fr without hardcoded max-height hacks, preserving exact content height.",
    mount(container, ctx) {
      container.innerHTML = `
        <div class="st-acc" data-target>
          <div class="st-acc-item">
            <button type="button" class="st-acc-head" aria-expanded="true" data-acc="0">
              <span>Interruptible Physics</span>
              <svg class="st-acc-chev" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 8l5 5 5-5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
            <div class="st-acc-panel is-open" data-panel="0"><div class="st-acc-inner"><div class="st-acc-content">CSS grid rows transition smoothly between 0fr and 1fr without measuring pixels.</div></div></div>
          </div>
          <div class="st-acc-item">
            <button type="button" class="st-acc-head" aria-expanded="false" data-acc="1">
              <span>Asymmetric Timing</span>
              <svg class="st-acc-chev" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 8l5 5 5-5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
            <div class="st-acc-panel" data-panel="1"><div class="st-acc-inner"><div class="st-acc-content">Entrances take 250ms to register clearly while exits settle briskly.</div></div></div>
          </div>
        </div>
      `;
      const acc = container.querySelector("[data-target]");
      const heads = Array.from(container.querySelectorAll("[data-acc]"));
      function toggleIdx(idx) {
        const h = heads[idx];
        const panel = container.querySelector(`[data-panel="${idx}"]`);
        const next = h.getAttribute("aria-expanded") !== "true";
        h.setAttribute("aria-expanded", String(next));
        panel.classList.toggle("is-open", next);
        ctx.emit(`accordion #${idx + 1} → ${next ? "expanded (1fr)" : "collapsed (0fr)"}`);
      }
      heads.forEach((h, i) => h.addEventListener("click", () => toggleIdx(i)));
      return { target: acc, trigger: () => toggleIdx(1) };
    }
  });

  reg.register({
    id: "page-transition",
    title: "Directional View Slide",
    category: "Navigation",
    tagline: "Forward and backward drill-down view swap with directional offset and cross-blur.",
    specLabel: "250ms · ±10px + 3px blur",
    hint: "Select any item to slide forward, then click Back to reverse direction.",
    triggers: "Click Forward / Back",
    defaultEasing: "cubic-bezier(0.22, 1, 0.36, 1)",
    controls: [
      { key: "--s-dur", label: "Transition Duration", type: "range", min: 100, max: 700, step: 10, unit: "ms", value: 250 },
      { key: "--s-dist", label: "Slide Distance", type: "range", min: 4, max: 32, step: 2, unit: "px", value: 10 },
      { key: "--s-blur", label: "Cross Blur", type: "range", min: 0, max: 8, step: 0.5, unit: "px", value: 3 },
      { key: "--s-ease", label: "Easing Curve", type: "easing", value: "cubic-bezier(0.22, 1, 0.36, 1)" }
    ],
    notes: "Short spatial displacement paired with mild blur communicates hierarchy direction without causing motion fatigue.",
    mount(container, ctx) {
      container.innerHTML = `
        <div class="st-pager" data-target>
          <div class="st-page is-active" data-p="0">
            <div style="font-size:12px;font-weight:700;color:var(--ml-ink-muted);">WORKSPACE</div>
            <button type="button" class="st-page-row" data-go="Motion Tokens"><span>Motion Tokens</span><span>→</span></button>
            <button type="button" class="st-page-row" data-go="Easing Presets"><span>Easing Presets</span><span>→</span></button>
          </div>
          <div class="st-page is-right" data-p="1">
            <button type="button" class="st-chip-btn" style="align-self:flex-start;" data-back>← Back</button>
            <strong style="font-size:14px;" data-detail-title>Motion Tokens</strong>
            <span style="font-size:12px;color:var(--ml-ink-secondary);">Forward entry slides from +10px with 3px cross-blur.</span>
          </div>
        </div>
      `;
      const pager = container.querySelector("[data-target]");
      const p0 = container.querySelector('[data-p="0"]');
      const p1 = container.querySelector('[data-p="1"]');
      const dt = container.querySelector("[data-detail-title]");
      const backBtn = container.querySelector("[data-back]");
      let depth = 0;

      function goForward(name) {
        depth = 1;
        dt.textContent = name || "Motion Tokens";
        p0.className = "st-page is-left";
        p1.className = "st-page is-active";
        ctx.emit(`page-transition → forward to "${dt.textContent}"`);
      }
      function goBack() {
        depth = 0;
        p0.className = "st-page is-active";
        p1.className = "st-page is-right";
        ctx.emit("page-transition → back to index");
      }

      container.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => goForward(b.dataset.go)));
      backBtn.addEventListener("click", goBack);
      return { target: pager, trigger: () => (depth === 0 ? goForward("Motion Tokens") : goBack()) };
    }
  });
})();
