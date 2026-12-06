/* Motion Lab Studies — Feedback Category (toast-stack, validation-shake, confirm-check) */
(function () {
  "use strict";
  const reg = window.MotionLabStudies;
  if (!reg) return;

  reg.register({
    id: "toast-stack",
    title: "Stacked Notification Banners",
    category: "Feedback",
    tagline: "Three-deep notification deck that rises in, recedes with depth blur, and fans on hover or tap.",
    specLabel: "350ms in · Hover/Tap fan-out",
    hint: "Click Push Notice to add cards (capped 3 deep) and hover or tap the stack to expand all items.",
    triggers: "Click Push / Hover or Tap spread",
    defaultEasing: "cubic-bezier(0.22, 1, 0.36, 1)",
    controls: [
      { key: "--s-open", label: "Stack Transition", type: "range", min: 120, max: 750, step: 10, unit: "ms", value: 350 },
      { key: "--s-ease", label: "Easing Curve", type: "easing", value: "cubic-bezier(0.22, 1, 0.36, 1)" }
    ],
    notes: "Receding cards scale down by 6% per layer with progressive opacity and blur, then unfold cleanly into a full list on hover or tap.",
    mount(container, ctx) {
      container.innerHTML = `
        <div class="st-stack-wrap" data-target aria-live="polite"></div>
        <button type="button" class="st-trigger" data-push>Push Notice</button>
      `;
      const stack = container.querySelector("[data-target]");
      const samples = ["Build passed in 1.2s", "Curves synced to CSS", "Preset saved locally", "Preview URL verified"];
      let seq = 0;

      function updateDepths() {
        const cards = Array.from(stack.children);
        cards.forEach((c, idx) => {
          const depth = cards.length - 1 - idx;
          c.dataset.depth = String(Math.min(depth, 2));
        });
      }

      function pushBanner(label) {
        const el = document.createElement("div");
        el.className = "st-banner is-entering";
        el.innerHTML = `<span>${label}</span><span class="ml-card-spec">now</span>`;
        stack.appendChild(el);
        while (stack.children.length > 3) stack.firstElementChild.remove();
        updateDepths();
        void el.offsetHeight;
        requestAnimationFrame(() => el.classList.remove("is-entering"));
        ctx.emit(`toast-stack → pushed "${label}" (depth=${stack.children.length})`);
      }

      stack.addEventListener("click", () => {
        const expanded = stack.classList.toggle("is-expanded");
        ctx.emit(`toast-stack → ${expanded ? "expanded (tap)" : "stacked"}`);
      });

      pushBanner(samples[0]);
      pushBanner(samples[1]);
      seq = 2;

      const trigger = () => pushBanner(samples[seq++ % samples.length]);
      container.querySelector("[data-push]").addEventListener("click", trigger);
      return { target: stack, trigger };
    }
  });

  reg.register({
    id: "validation-shake",
    title: "Segmented Validation Shake",
    category: "Feedback",
    tagline: "Tactile horizontal rejection shake on invalid input with automatic neutral recovery.",
    specLabel: "280ms shake · 3s auto-revert",
    hint: "Click Validate Invalid to trigger the shake & error hint; type or wait 3s for clean auto-revert.",
    triggers: "Click / Auto-revert / Input",
    defaultEasing: "cubic-bezier(0.22, 1, 0.36, 1)",
    controls: [
      { key: "--s-dur", label: "Shake Duration", type: "range", min: 140, max: 600, step: 20, unit: "ms", value: 280 },
      { key: "--s-dist", label: "Amplitude", type: "range", min: 2, max: 14, step: 1, unit: "px", value: 6 },
      { key: "--s-ease", label: "Easing Curve", type: "easing", value: "cubic-bezier(0.22, 1, 0.36, 1)" }
    ],
    notes: "Decaying horizontal oscillations mimic physical rejection while automatically clearing transient error highlights once acknowledged.",
    mount(container, ctx) {
      container.innerHTML = `
        <div class="st-shake-form" data-target>
          <input class="st-shake-input" type="text" value="invalid-token@" aria-label="Workspace handle" />
          <div class="st-shake-msg" role="alert">Only lowercase letters and hyphens allowed.</div>
        </div>
        <button type="button" class="st-trigger" data-validate>Validate Invalid</button>
      `;
      const form = container.querySelector("[data-target]");
      const input = form.querySelector("input");
      let revertTimer = null;

      function triggerShake() {
        ctx.clearTimeout(revertTimer);
        form.classList.remove("is-shaking");
        void form.offsetWidth;
        form.classList.add("is-error", "is-shaking");
        ctx.emit("validation-shake → triggered (auto-revert in 3s)");
        revertTimer = ctx.setTimeout(() => {
          form.classList.remove("is-error", "is-shaking");
          ctx.emit("validation-shake → auto-reverted to neutral");
        }, 3000);
      }

      input.addEventListener("input", () => {
        ctx.clearTimeout(revertTimer);
        form.classList.remove("is-error", "is-shaking");
      });
      container.querySelector("[data-validate]").addEventListener("click", triggerShake);
      return { target: form, trigger: triggerShake };
    }
  });

  reg.register({
    id: "confirm-check",
    title: "Composed Success Check",
    category: "Feedback",
    tagline: "Multi-track celebration combining fade, rotate, vertical bounce, de-blur, and SVG stroke draw.",
    specLabel: "500ms · 80ms stroke delay",
    hint: "Click Replay Check to fire all five synchronized animation tracks.",
    triggers: "Click Replay / Reset",
    defaultEasing: "cubic-bezier(0.22, 1, 0.36, 1)",
    controls: [
      { key: "--s-dur", label: "Master Duration", type: "range", min: 200, max: 1100, step: 20, unit: "ms", value: 500 },
      { key: "--s-delay", label: "Stroke Delay", type: "range", min: 0, max: 250, step: 10, unit: "ms", value: 80 },
      { key: "--s-ease", label: "Main Easing", type: "easing", value: "cubic-bezier(0.22, 1, 0.36, 1)" }
    ],
    notes: "Delaying the SVG checkmark stroke by 80ms lets the circular badge establish presence before the tick draws itself.",
    mount(container, ctx) {
      container.innerHTML = `
        <div class="st-check-wrap is-in" data-target>
          <div class="st-check-circle">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
              <path class="st-check-path" d="M6.5 14.5L11.8 19.5L21.5 9"/>
            </svg>
          </div>
        </div>
        <button type="button" class="st-trigger" data-replay>Replay Check</button>
      `;
      const wrap = container.querySelector("[data-target]");
      function replay() {
        wrap.classList.remove("is-in");
        void wrap.offsetWidth;
        wrap.classList.add("is-in");
        ctx.emit("confirm-check → replayed 5-track entrance + 80ms stroke delay");
      }
      container.querySelector("[data-replay]").addEventListener("click", replay);
      return { target: wrap, trigger: replay };
    }
  });
})();
