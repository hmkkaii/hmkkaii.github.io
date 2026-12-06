/* Motion Lab Studies — Surfaces Category (adaptive-card, origin-menu, scale-dialog) */
(function () {
  "use strict";
  const reg = window.MotionLabStudies;
  if (!reg) return;

  reg.register({
    id: "adaptive-card",
    title: "Adaptive Card Resize",
    category: "Surfaces",
    tagline: "Smooth width and height continuity when a surface toggles density.",
    specLabel: "300ms · smooth-out",
    hint: "Click Toggle Size repeatedly (including mid-transition) to inspect smooth width/height reversal.",
    triggers: "Click / Mid-flight interrupt",
    defaultEasing: "cubic-bezier(0.22, 1, 0.36, 1)",
    controls: [
      { key: "--s-dur", label: "Duration", type: "range", min: 100, max: 900, step: 20, unit: "ms", value: 300 },
      { key: "--s-ease", label: "Easing Curve", type: "easing", value: "cubic-bezier(0.22, 1, 0.36, 1)" }
    ],
    notes: "Uses a decelerating smooth-out curve so layout changes feel responsive immediately on click and settle cleanly without bounce.",
    mount(container, ctx) {
      container.innerHTML = `
        <div class="st-resize-card" data-target>
          <div class="st-resize-head"><span>Release Build</span><span class="st-resize-dot"></span></div>
          <div class="st-bar w92"></div>
          <div class="st-bar w60"></div>
          <div class="st-bar w80"></div>
          <div class="st-bar w45"></div>
        </div>
        <button type="button" class="st-trigger" data-action>Toggle Size</button>
      `;
      const card = container.querySelector("[data-target]");
      const btn = container.querySelector("[data-action]");
      let compact = false;
      const toggle = () => {
        compact = !compact;
        card.classList.toggle("is-compact", compact);
        btn.setAttribute("aria-pressed", String(compact));
        ctx.emit(`adaptive-card → ${compact ? "compact (162×138)" : "expanded (232×112)"}`);
      };
      btn.addEventListener("click", toggle);
      return { target: card, trigger: toggle };
    }
  });

  reg.register({
    id: "origin-menu",
    title: "Origin-Aware Action Menu",
    category: "Surfaces",
    tagline: "Anchored popover growing from its trigger with asymmetric open and close timings.",
    specLabel: "250ms in / 150ms out",
    hint: "Click Actions to open/close, pick an item, or press Escape / click outside.",
    triggers: "Click / Outside dismiss / Escape / Interrupt",
    defaultEasing: "cubic-bezier(0.22, 1, 0.36, 1)",
    controls: [
      { key: "--s-open-dur", label: "Open Duration", type: "range", min: 100, max: 700, step: 10, unit: "ms", value: 250 },
      { key: "--s-close-dur", label: "Close Duration", type: "range", min: 60, max: 500, step: 10, unit: "ms", value: 150 },
      { key: "--s-pre-scale", label: "Open Start Scale", type: "range", min: 0.85, max: 0.99, step: 0.01, unit: "", value: 0.97 },
      { key: "--s-ease", label: "Easing Curve", type: "easing", value: "cubic-bezier(0.22, 1, 0.36, 1)" }
    ],
    notes: "Transform origin locks to top-center so the surface expands from its button; closing is 100ms faster with softer scale (0.99) to stay out of the user's way.",
    mount(container, ctx) {
      container.innerHTML = `
        <div class="st-menu-anchor">
          <button type="button" class="st-menu-btn" data-toggle aria-expanded="false" aria-haspopup="menu">
            <span>Actions</span>
            <svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 8l5 5 5-5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <div class="st-menu-pop" role="menu" data-target>
            <button type="button" class="st-menu-item is-selected" role="menuitem" data-item="Duplicate"><span>Duplicate</span><span class="ml-card-spec">⌘D</span></button>
            <button type="button" class="st-menu-item" role="menuitem" data-item="Inspect"><span>Inspect Tokens</span><span class="ml-card-spec">⌘I</span></button>
            <button type="button" class="st-menu-item" role="menuitem" data-item="Export"><span>Export Preset</span><span class="ml-card-spec">⌘E</span></button>
          </div>
        </div>
      `;
      const btn = container.querySelector("[data-toggle]");
      const pop = container.querySelector("[data-target]");
      const items = Array.from(pop.querySelectorAll("[data-item]"));
      let open = false;

      function setOpen(next, reason, restoreFocus) {
        if (next === open) return;
        open = next;
        btn.setAttribute("aria-expanded", String(open));
        const cs = getComputedStyle(pop);
        const openDur = (pop.style.getPropertyValue("--s-open-dur") || cs.getPropertyValue("--s-open-dur") || "250ms").trim();
        const closeDur = (pop.style.getPropertyValue("--s-close-dur") || cs.getPropertyValue("--s-close-dur") || "150ms").trim();
        const preScale = (pop.style.getPropertyValue("--s-pre-scale") || cs.getPropertyValue("--s-pre-scale") || "0.97").trim();

        if (open) {
          pop.classList.remove("is-closing");
          void pop.offsetWidth;
          pop.classList.add("is-open");
          ctx.emit(`origin-menu → open (${openDur}, scale ${preScale}→1)`);
        } else {
          pop.classList.remove("is-open");
          pop.classList.add("is-closing");
          ctx.emit(`origin-menu → close (${reason ? `${reason}, ` : ""}${closeDur}, scale 1→0.99)`);
          if (restoreFocus) btn.focus();
        }
      }

      pop.addEventListener("transitionend", (e) => {
        if (!open && e.propertyName === "opacity") pop.classList.remove("is-closing");
      });

      btn.addEventListener("click", (e) => { e.stopPropagation(); setOpen(!open); });
      items.forEach((it) => {
        it.addEventListener("click", () => {
          items.forEach((x) => x.classList.remove("is-selected"));
          it.classList.add("is-selected");
          ctx.emit(`origin-menu selected "${it.dataset.item}"`);
          setOpen(false, "selected", true);
        });
      });

      const onDocClick = (e) => {
        if (open && !pop.contains(e.target) && !btn.contains(e.target)) {
          setOpen(false, "outside click", false);
        }
      };
      const onDocKeydown = (e) => {
        if (!open) return;
        if (e.key === "Escape") {
          e.preventDefault();
          setOpen(false, "Escape", true);
        } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          const cur = items.indexOf(document.activeElement);
          const delta = e.key === "ArrowDown" ? 1 : -1;
          const nextIdx = cur === -1 ? 0 : (cur + delta + items.length) % items.length;
          items[nextIdx].focus();
        }
      };
      document.addEventListener("click", onDocClick);
      document.addEventListener("keydown", onDocKeydown);
      ctx.onCleanup(() => {
        document.removeEventListener("click", onDocClick);
        document.removeEventListener("keydown", onDocKeydown);
      });

      return { target: pop, trigger: () => setOpen(!open) };
    }
  });

  reg.register({
    id: "scale-dialog",
    title: "Focal Scale Dialog",
    category: "Surfaces",
    tagline: "Centered confirmation dialog pairing subtle 0.96 scale with a soft backdrop veil.",
    specLabel: "250ms in / 150ms out",
    hint: "Open the dialog, close via Cancel, backdrop click, or Escape key (focus returns to trigger).",
    triggers: "Click / Backdrop / Escape",
    defaultEasing: "cubic-bezier(0.22, 1, 0.36, 1)",
    controls: [
      { key: "--s-open-dur", label: "Open Duration", type: "range", min: 100, max: 700, step: 10, unit: "ms", value: 250 },
      { key: "--s-close-dur", label: "Close Duration", type: "range", min: 60, max: 500, step: 10, unit: "ms", value: 150 },
      { key: "--s-scale", label: "Closed Scale", type: "range", min: 0.85, max: 0.99, step: 0.01, unit: "", value: 0.96 },
      { key: "--s-ease", label: "Easing Curve", type: "easing", value: "cubic-bezier(0.22, 1, 0.36, 1)" }
    ],
    notes: "Starting at 0.96 instead of 0.8 keeps focal modals crisp and architectural rather than cartoonish.",
    mount(container, ctx) {
      container.innerHTML = `
        <div class="st-dialog-wrap">
          <button type="button" class="ml-btn ml-btn-primary" data-open>Open Dialog</button>
          <div class="st-dialog-veil" data-target aria-hidden="true">
            <div class="st-dialog-box" role="dialog" aria-modal="true" aria-label="Publish Snapshot">
              <h3 class="st-dialog-title">Publish Snapshot?</h3>
              <p class="st-dialog-body">Motion tokens will lock to this release preset and remain reversible.</p>
              <div class="st-dialog-actions">
                <button type="button" class="st-chip-btn" data-close>Cancel</button>
                <button type="button" class="st-chip-btn" style="background:var(--ml-ink);color:var(--ml-bg);border-color:var(--ml-ink);" data-confirm>Confirm</button>
              </div>
            </div>
          </div>
        </div>
      `;
      const openBtn = container.querySelector("[data-open]");
      const veil = container.querySelector("[data-target]");
      const closeBtn = veil.querySelector("[data-close]");
      const confirmBtn = veil.querySelector("[data-confirm]");
      let open = false;

      function setOpen(next, reason, restoreFocus) {
        if (next === open) return;
        open = next;
        veil.classList.toggle("is-open", open);
        veil.setAttribute("aria-hidden", String(!open));
        const cs = getComputedStyle(veil);
        const openDur = (veil.style.getPropertyValue("--s-open-dur") || cs.getPropertyValue("--s-open-dur") || "250ms").trim();
        const closeDur = (veil.style.getPropertyValue("--s-close-dur") || cs.getPropertyValue("--s-close-dur") || "150ms").trim();
        const scale = (veil.style.getPropertyValue("--s-scale") || cs.getPropertyValue("--s-scale") || "0.96").trim();
        ctx.emit(`scale-dialog → ${open ? `open (${openDur}, ${scale}→1)` : `close (${reason || closeDur})`}`);
        if (open) {
          ctx.setTimeout(() => closeBtn.focus(), 40);
        } else if (restoreFocus) {
          openBtn.focus();
        }
      }

      openBtn.addEventListener("click", () => setOpen(true));
      closeBtn.addEventListener("click", () => setOpen(false, "cancel", true));
      confirmBtn.addEventListener("click", () => setOpen(false, "confirmed", true));
      veil.addEventListener("click", (e) => { if (e.target === veil) setOpen(false, "backdrop", true); });

      const onDocKeydown = (e) => {
        if (open && e.key === "Escape") {
          e.preventDefault();
          setOpen(false, "Escape", true);
        }
      };
      document.addEventListener("keydown", onDocKeydown);
      ctx.onCleanup(() => document.removeEventListener("keydown", onDocKeydown));

      return { target: veil, trigger: () => setOpen(!open, "toggle", !open) };
    }
  });
})();
