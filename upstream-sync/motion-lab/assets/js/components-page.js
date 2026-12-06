/* Motion Lab — Components List Page Controller (components.html) */
(function () {
  "use strict";

  const grid = document.getElementById("ml-components-grid");
  const filterWrap = document.getElementById("ml-comp-filters");
  const countBadge = document.getElementById("ml-comp-count");
  const api = window.MotionLabComponents;
  if (!grid || !api) return;

  const allComponents = api.getAll();
  const categories = ["All", "AI Interface", "Navigation", "Controls", "Cards", "Media", "Creative", "Productivity", "Developer"];
  let activeCat = "All";
  let mounted = [];

  function unmountAll() {
    mounted.forEach((m) => m && m.destroy && m.destroy());
    mounted = [];
  }

  function renderFilters() {
    if (!filterWrap) return;
    filterWrap.innerHTML = categories.map((cat) => {
      const cnt = cat === "All"
        ? allComponents.length
        : allComponents.filter((c) => c.category === cat).length;
      return `<button type="button" class="ml-pill" data-cat="${cat}" aria-pressed="${cat === activeCat}">${cat} (${cnt})</button>`;
    }).join("");

    filterWrap.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.cat;
        filterWrap.querySelectorAll("[data-cat]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === activeCat)));
        renderGrid();
      });
    });
  }

  function renderGrid() {
    unmountAll();
    const list = activeCat === "All"
      ? allComponents
      : allComponents.filter((c) => c.category === activeCat);

    if (countBadge) countBadge.textContent = `${list.length} / ${allComponents.length}`;
    grid.innerHTML = "";

    list.forEach((comp) => {
      const card = document.createElement("article");
      card.className = "ml-comp-shell";
      card.id = comp.id;
      card.dataset.compId = comp.id;
      const detailUrl = `./component.html?id=${encodeURIComponent(comp.id)}`;

      card.innerHTML = `
        <div class="ml-comp-stage" data-stage></div>
        <div class="ml-comp-foot">
          <div class="ml-comp-foot-top">
            <h2 class="ml-comp-title"><a href="${detailUrl}">${comp.title}</a></h2>
            <span class="ml-badge">${comp.category}</span>
          </div>
          <p class="ml-comp-desc">${comp.tagline}</p>
          <div class="ml-comp-actions">
            <span class="ml-card-spec">${comp.triggers}</span>
            <div class="ml-comp-btn-group">
              <button type="button" class="ml-mini-btn" data-copy-ai>Copy AI Prompt</button>
              <a class="ml-open-link" href="${detailUrl}">
                <span>Inspect &amp; Code</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      `;

      grid.appendChild(card);
      const inst = api.mountComponent(comp.id, card.querySelector("[data-stage]"));
      mounted.push(inst);

      card.querySelector("[data-copy-ai]").addEventListener("click", () => {
        const prompt = api.buildAiPrompt(comp, inst.getParams(), inst.getStateSummary());
        if (window.MotionLabApp) {
          window.MotionLabApp.copyText(prompt, `Copied "${comp.title}" AI prompt`);
        }
      });
    });
  }

  renderFilters();
  renderGrid();
})();
