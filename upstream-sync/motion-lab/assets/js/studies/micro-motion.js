/* Motion Lab Studies — Micro-Motion Category (spring-like, drum-counter, hover-cluster) */
(function () {
  "use strict";
  const reg = window.MotionLabStudies;
  if (!reg) return;

  reg.register({
    id: "spring-like",
    title: "Spring Heart & Particle Burst",
    category: "Micro-Motion",
    tagline: "Overshoot spring pop paired with a nine-particle radial burst on positive toggle.",
    specLabel: "350ms pop · 600ms burst",
    hint: "Click Like to fire the overshoot pop and radial particles; click again to toggle off cleanly.",
    triggers: "Click / Double-click safe",
    defaultEasing: "cubic-bezier(0.34, 1.96, 0.64, 1)",
    controls: [
      { key: "--s-pop", label: "Heart Pop", type: "range", min: 150, max: 700, step: 10, unit: "ms", value: 350 },
      { key: "--s-particle", label: "Particle Burst", type: "range", min: 250, max: 1100, step: 25, unit: "ms", value: 600 },
      { key: "--s-ease", label: "Pop Easing", type: "easing", value: "cubic-bezier(0.34, 1.96, 0.64, 1)" }
    ],
    notes: "Asymmetry applies to micro-feedback too: liking celebrates with particles and overshoot while unliking stays quiet and immediate.",
    mount(container, ctx) {
      const angles = [-80, -45, -15, 20, 55, 110, 155, 205, 245];
      const particlesHtml = angles.map((deg, idx) => {
        const rad = (deg * Math.PI) / 180;
        const dist = 24 + (idx % 3) * 8;
        const px = Math.round(Math.cos(rad) * dist) + "px";
        const py = Math.round(Math.sin(rad) * dist) + "px";
        return `<span class="st-particle" style="--px:${px};--py:${py};"></span>`;
      }).join("");

      container.innerHTML = `
        <button type="button" class="st-like-btn" data-target aria-pressed="false">
          ${particlesHtml}
          <svg class="st-like-heart" viewBox="0 0 24 24">
            <path d="M12 20.4l-1.35-1.23C5.6 14.6 2.5 11.75 2.5 8.25 2.5 5.45 4.7 3.25 7.5 3.25c1.58 0 3.1.74 4.1 1.92L12 5.65l.4-.48c1-1.18 2.52-1.92 4.1-1.92 2.8 0 5 2.2 5 5 0 3.5-3.1 6.35-8.15 10.92L12 20.4z"/>
          </svg>
          <span data-count>128</span>
        </button>
      `;
      const btn = container.querySelector("[data-target]");
      const countEl = btn.querySelector("[data-count]");
      let liked = false;
      let count = 128;
      let burstTimer = null;

      function toggleLike() {
        liked = !liked;
        count += liked ? 1 : -1;
        countEl.textContent = String(count);
        btn.setAttribute("aria-pressed", String(liked));
        ctx.clearTimeout(burstTimer);
        btn.classList.remove("is-bursting");
        if (liked && !ctx.isReducedMotion()) {
          void btn.offsetWidth;
          btn.classList.add("is-bursting");
          burstTimer = ctx.setTimeout(() => btn.classList.remove("is-bursting"), 950);
          ctx.emit("spring-like → liked (+1, overshoot pop + 9 particles)");
        } else if (liked) {
          ctx.emit("spring-like → liked (+1, Reduced Motion — particles suppressed)");
        } else {
          ctx.emit("spring-like → unliked (quiet reset)");
        }
      }

      btn.addEventListener("click", toggleLike);
      return { target: btn, trigger: toggleLike };
    }
  });

  reg.register({
    id: "drum-counter",
    title: "3D Drum Counter",
    category: "Micro-Motion",
    tagline: "Selective digit-roll counter where only changed digits animate with blur and stagger.",
    specLabel: "520ms · 40ms stagger",
    hint: "Click +12, +135, or -24 to watch unchanged columns stay rock-solid while updated digits pop.",
    triggers: "Click +12 / +135 / -24",
    defaultEasing: "cubic-bezier(0.34, 1.36, 0.64, 1)",
    controls: [
      { key: "--s-dur", label: "Digit Enter", type: "range", min: 200, max: 1000, step: 20, unit: "ms", value: 520 },
      { key: "--s-stagger", label: "Column Stagger", type: "range", min: 0, max: 120, step: 10, unit: "ms", value: 40 },
      { key: "--s-blur", label: "Motion Blur", type: "range", min: 0, max: 6, step: 0.5, unit: "px", value: 2.5 },
      { key: "--s-ease", label: "Landing Easing", type: "easing", value: "cubic-bezier(0.34, 1.36, 0.64, 1)" }
    ],
    notes: "Direction follows value sign (+ rises from below, - drops from above) and tabular numerals prevent horizontal layout jitter.",
    mount(container, ctx) {
      container.innerHTML = `
        <div class="st-counter-readout" data-target aria-live="polite"></div>
        <div class="st-inline-controls">
          <button type="button" class="st-chip-btn" data-delta="-24">−24</button>
          <button type="button" class="st-chip-btn" data-delta="12">+12</button>
          <button type="button" class="st-chip-btn" data-delta="135">+135</button>
        </div>
      `;
      const readout = container.querySelector("[data-target]");
      let val = 2480;
      let prevStr = String(val);

      function renderDigits(nextVal, dir) {
        const nextStr = String(nextVal);
        const maxLen = Math.max(prevStr.length, nextStr.length);
        const pPad = prevStr.padStart(maxLen, " ");
        const nPad = nextStr.padStart(maxLen, " ");
        const staggerRaw = parseFloat(getComputedStyle(readout).getPropertyValue("--s-stagger")) || 40;

        readout.innerHTML = "";
        let changedCount = 0;
        for (let i = 0; i < nPad.length; i++) {
          const ch = nPad[i];
          const oldCh = pPad[i];
          if (ch === " ") continue;
          const slot = document.createElement("span");
          slot.className = "st-digit-slot";
          slot.style.setProperty("--dir", String(dir));

          if (oldCh !== ch && dir !== 0) {
            const delayMs = changedCount * staggerRaw;
            changedCount++;
            if (oldCh !== " ") {
              const oldEl = document.createElement("span");
              oldEl.className = "st-digit-old";
              oldEl.textContent = oldCh;
              slot.appendChild(oldEl);
            }
            const newEl = document.createElement("span");
            newEl.className = "st-digit-new";
            newEl.style.setProperty("--stagger-d", `${delayMs}ms`);
            newEl.textContent = ch;
            slot.appendChild(newEl);
          } else {
            const staticEl = document.createElement("span");
            staticEl.textContent = ch;
            slot.appendChild(staticEl);
          }
          readout.appendChild(slot);
        }
        prevStr = nextStr;
      }

      renderDigits(val, 0);
      function bump(delta) {
        const next = Math.max(0, val + delta);
        if (next === val) {
          ctx.emit("drum-counter → floored at 0");
          return;
        }
        const dir = next > val ? 1 : -1;
        val = next;
        renderDigits(val, dir);
        ctx.emit(`drum-counter → ${val} (${delta > 0 ? "+" : ""}${delta})`);
      }

      container.querySelectorAll("[data-delta]").forEach((b) => {
        b.addEventListener("click", () => bump(Number(b.dataset.delta)));
      });
      return { target: readout, trigger: () => bump(135) };
    }
  });

  reg.register({
    id: "hover-cluster",
    title: "Magnetic Avatar Wave & 3D Tilt",
    category: "Micro-Motion",
    tagline: "Distance-falloff hover lift with bouncy return paired with pointer-tracked 3D card tilt.",
    specLabel: "320ms wave · 3D glare",
    hint: "Sweep across or click the avatar stack for neighbor falloff, then glide over the dark pass card for 3D tilt.",
    triggers: "Hover / Tap / Pointermove / Leave",
    defaultEasing: "cubic-bezier(0.34, 3.85, 0.64, 1)",
    controls: [
      { key: "--s-dur", label: "Avatar Lift", type: "range", min: 140, max: 700, step: 20, unit: "ms", value: 320 },
      { key: "--s-lift", label: "Peak Lift", type: "range", min: -14, max: -2, step: 1, unit: "px", value: -6 },
      { key: "--s-return", label: "Tilt Settle", type: "range", min: 250, max: 1400, step: 50, unit: "ms", value: 850 }
    ],
    notes: "Neighbor displacement decays exponentially (0.45^distance) on hover-in and snaps back with a lively spring curve on mouse leave.",
    mount(container, ctx) {
      const colors = ["#2257f2", "#0d9468", "#d97706", "#e11d48", "#6366f1"];
      const initials = ["KL", "MR", "AN", "JT", "SY"];
      container.innerHTML = `
        <div class="st-cluster-wrap" data-target>
          <div class="st-avatar-row" data-row>
            ${initials.map((t, i) => `<button type="button" class="st-avatar" data-av="${i}" style="background:${colors[i]}" aria-label="Avatar ${t}">${t}</button>`).join("")}
          </div>
          <div class="st-tilt-card" data-tilt>
            <div class="st-tilt-glare"></div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-family:var(--ml-font-mono);font-size:10.5px;opacity:.75;">
              <span>STUDIO PASS</span><span>3D TILT</span>
            </div>
            <div style="font-size:13px;font-weight:600;">Move pointer to tilt</div>
          </div>
        </div>
      `;
      const wrap = container.querySelector("[data-target]");
      const row = container.querySelector("[data-row]");
      const avs = Array.from(container.querySelectorAll("[data-av]"));
      const tilt = container.querySelector("[data-tilt]");
      let waveTimer = null;

      function resetRest() {
        avs.forEach((el) => {
          el.style.setProperty("--shift", "0px");
          el.style.setProperty("--scale", "1");
        });
        tilt.classList.remove("is-tilting");
        tilt.style.setProperty("--rx", "0deg");
        tilt.style.setProperty("--ry", "0deg");
        tilt.style.setProperty("--go", "0");
      }

      function setWave(focusIdx, isLeaving) {
        if (ctx.isReducedMotion()) {
          resetRest();
          return;
        }
        const lift = parseFloat(getComputedStyle(wrap).getPropertyValue("--s-lift")) || -6;
        avs.forEach((el, i) => {
          el.style.setProperty("--avatar-ease", isLeaving ? "var(--s-ease-out)" : "var(--s-ease-in)");
          if (focusIdx === null) {
            el.style.setProperty("--shift", "0px");
            el.style.setProperty("--scale", "1");
          } else {
            const dist = Math.abs(i - focusIdx);
            const falloff = Math.pow(0.45, dist);
            el.style.setProperty("--shift", `${(lift * falloff).toFixed(2)}px`);
            el.style.setProperty("--scale", `${(1 + 0.08 * falloff).toFixed(3)}`);
          }
        });
      }

      avs.forEach((el, i) => {
        el.addEventListener("mouseenter", () => {
          setWave(i, false);
          ctx.emit(`avatar-wave → hover index ${i} (${initials[i]})`);
        });
        el.addEventListener("focus", () => setWave(i, false));
        el.addEventListener("blur", () => setWave(null, true));
        el.addEventListener("click", () => {
          ctx.clearTimeout(waveTimer);
          setWave(i, false);
          waveTimer = ctx.setTimeout(() => setWave(null, true), 450);
          ctx.emit(`avatar-wave → tap index ${i} (${initials[i]})`);
        });
      });
      row.addEventListener("mouseleave", () => {
        setWave(null, true);
        ctx.emit("avatar-wave → bouncy spring return");
      });

      tilt.addEventListener("pointermove", (e) => {
        if (ctx.isReducedMotion()) {
          resetRest();
          return;
        }
        const r = tilt.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        tilt.classList.add("is-tilting");
        tilt.style.setProperty("--rx", ((0.5 - py) * 18).toFixed(2) + "deg");
        tilt.style.setProperty("--ry", ((px - 0.5) * 24).toFixed(2) + "deg");
        tilt.style.setProperty("--gx", (px * 100).toFixed(1) + "%");
        tilt.style.setProperty("--gy", (py * 100).toFixed(1) + "%");
        tilt.style.setProperty("--go", "1");
      });
      tilt.addEventListener("pointerleave", () => {
        tilt.classList.remove("is-tilting");
        tilt.style.setProperty("--rx", "0deg");
        tilt.style.setProperty("--ry", "0deg");
        tilt.style.setProperty("--go", "0");
        ctx.emit("3d-tilt → smooth return to rest");
      });

      return {
        target: wrap,
        applyVar(name, val) {
          wrap.style.setProperty(name, val);
          tilt.style.setProperty(name, val);
        },
        trigger() {
          ctx.clearTimeout(waveTimer);
          if (ctx.isReducedMotion()) {
            resetRest();
            ctx.emit("hover-cluster → suppressed under Reduced Motion");
            return;
          }
          setWave(2, false);
          waveTimer = ctx.setTimeout(() => setWave(null, true), 450);
        }
      };
    }
  });
})();
