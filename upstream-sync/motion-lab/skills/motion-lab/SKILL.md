---
name: motion-lab
description: Apply Motion Lab's interactive UI motion tokens, 12 motion studies, and 8 tactile UI components when building or polishing web interfaces in HTML/CSS/JS, React, Vue, or Svelte. Use when adding responsive transitions, dialogs, popovers, sliding tabs, accordions, toasts, counters, or high-craft interactive widgets.
---

# Motion Lab — Interactive UI Motion & Component Skill

Use this skill whenever building, refining, or reviewing UI transitions, micro-interactions, or interactive widgets so interfaces feel crisp, interruptible, and accessible.

- **Live Playground**: https://hmkkaii.github.io/motion-lab/
- **Machine Registry**: https://hmkkaii.github.io/motion-lab/registry.json
- **LLM Index**: https://hmkkaii.github.io/motion-lab/llms.txt
- **Full Single-File Reference**: https://hmkkaii.github.io/motion-lab/llms-full.txt

---

## 1. Core Motion Tokens (Default Palette)

Include these semantic tokens in `:root` and reference them instead of arbitrary ad-hoc easings:

```css
:root {
  --ml-speed: 1;
  --duration-stagger: 40ms;
  --duration-micro: 80ms;
  --duration-quick: 150ms;
  --duration-fast: 250ms;
  --duration-medium: 350ms;
  --duration-slow: 400ms;
  --duration-very-slow: 500ms;

  --ease-smooth-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-bounce: cubic-bezier(0.34, 1.36, 0.64, 1);
  --ease-pop: cubic-bezier(0.34, 1.96, 0.64, 1);
  --ease-bounce-strong: cubic-bezier(0.34, 3.85, 0.64, 1);
  --ease-in-out: cubic-bezier(0.42, 0, 0.58, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
}
```

## 2. Five Engineering Rules

1. **Asymmetric Open / Close Timings**: Open surfaces at `250ms` (`--duration-fast`) and dismiss/close faster at `150ms` (`--duration-quick`) with subtler scale (`0.96–0.99`) so dismissing UI never blocks the user.
2. **Smooth-Out Default, Restrained Overshoot**: Use `--ease-smooth-out` for layout resizes, dialogs, menus, tabs, accordions, and view swaps. Reserve `--ease-bounce` / `--ease-pop` strictly for small tactile controls (segmented thumbs, like hearts, checkmarks, dial knobs).
3. **Mid-Flight Interrupt Safety**: Prefer CSS transitions over fixed JS animation loops when state can flip rapidly (tabs, accordions, popovers, card resize). Always clear pending `setTimeout` / `setInterval` handles and clean up `document` listeners or `ResizeObserver` on unmount.
4. **Reduced Motion Compliance**: Always include `@media (prefers-reduced-motion: reduce)` CSS guards **and** check `window.matchMedia("(prefers-reduced-motion: reduce)").matches` inside JS pointer-tracking or particle/timer effects.
5. **Zero Layout Jitter**: Apply `font-variant-numeric: tabular-nums` to all animated counters, timers, temperatures, and percentages. Use `grid-template-rows: 0fr -> 1fr` instead of hardcoded `max-height` hacks for accordions.

---

<!-- AUTO-GENERATED:CATALOG:START -->
## 3. Catalog Index (57 Live Building Blocks)

### 34 Motion Studies (`get_motion_spec(id)` via MCP or `registry.json`)
- **Surfaces**: `adaptive-card` (300ms · smooth-out), `origin-menu` (250ms in / 150ms out), `scale-dialog` (250ms in / 150ms out), `auto-grow-input` (180ms · scroll handoff), `edge-aware-anchor` (180ms · flip + shift + caret), `contextual-morph` (220ms morph · 120ms fade), `responsive-preview-resize` (300ms · @container reflow), `content-replacement-continuity` (260ms · height bridge), `drop-intent` (160ms · dragDepth guard)
- **Navigation**: `sliding-tabs` (250ms · measured pill), `accordion-disclosure` (250ms · 0fr ↔ 1fr), `page-transition` (250ms · ±10px + 3px blur), `command-selection` (0ms snap · intent arbiter), `code-focus-spotlight` (240ms · line aperture)
- **Feedback**: `toast-stack` (350ms in · Hover/Tap fan-out), `validation-shake` (280ms shake · 3s auto-revert), `confirm-check` (500ms · 80ms stroke delay), `live-step-handoff` (220ms · scroll-anchor lock), `progress-continuity` (140ms · zero fake %), `partial-batch-reconciliation` (240ms exit · atomic undo)
- **Micro-Motion**: `spring-like` (350ms pop · 600ms burst), `drum-counter` (520ms · 40ms stagger), `hover-cluster` (320ms wave · 3D glare), `attachment-reflow` (240ms · FLIP reflow)
- **Text Motion**: `streaming-content-reveal` (85ms chunk · soft reveal)
- **Scroll Motion**: `reading-anchor-preservation` (scroll-lock · jump pill), `viewport-restoration` (scroll lock · target recenter)
- **Layout Motion**: `artifact-panel-transition` (280ms · split layout), `queue-reconciliation` (260ms · 2D FLIP + in-place), `selection-mode-transition` (220ms · 420ms hold / 8px cancel)
- **Micro Interaction**: `product-media-swap` (240ms · decode-gated), `variant-availability` (240ms · strike-draw + detent), `selection-range-feedback` (18ms/item · capped 140ms)
- **Spatial Motion**: `cart-spatial-handoff` (380ms · quadratic Bezier)

### 23 Interactive UI Components (`get_component_code(id)` via MCP or `registry.json`)
- **Controls**: `pulse-climate` ([detail](https://hmkkaii.github.io/motion-lab/component.html?id=pulse-climate)), `luma-control` ([detail](https://hmkkaii.github.io/motion-lab/component.html?id=luma-control)), `optical-control` ([detail](https://hmkkaii.github.io/motion-lab/component.html?id=optical-control))
- **Cards**: `orbit-flight` ([detail](https://hmkkaii.github.io/motion-lab/component.html?id=orbit-flight)), `atlas-gallery` ([detail](https://hmkkaii.github.io/motion-lab/component.html?id=atlas-gallery)), `telemetry-matrix` ([detail](https://hmkkaii.github.io/motion-lab/component.html?id=telemetry-matrix)), `product-card` ([detail](https://hmkkaii.github.io/motion-lab/component.html?id=product-card))
- **Media**: `tempo-audio` ([detail](https://hmkkaii.github.io/motion-lab/component.html?id=tempo-audio)), `shelf-books` ([detail](https://hmkkaii.github.io/motion-lab/component.html?id=shelf-books)), `media-inspector` ([detail](https://hmkkaii.github.io/motion-lab/component.html?id=media-inspector))
- **Creative**: `chroma-mesh` ([detail](https://hmkkaii.github.io/motion-lab/component.html?id=chroma-mesh))
- **Productivity**: `focus-timer` ([detail](https://hmkkaii.github.io/motion-lab/component.html?id=focus-timer)), `relay-triage` ([detail](https://hmkkaii.github.io/motion-lab/component.html?id=relay-triage)), `smart-upload` ([detail](https://hmkkaii.github.io/motion-lab/component.html?id=smart-upload)), `multi-select-actions` ([detail](https://hmkkaii.github.io/motion-lab/component.html?id=multi-select-actions))
- **Developer**: `forge-deploy` ([detail](https://hmkkaii.github.io/motion-lab/component.html?id=forge-deploy))
- **AI Interface**: `ai-composer` ([detail](https://hmkkaii.github.io/motion-lab/component.html?id=ai-composer)), `agent-execution` ([detail](https://hmkkaii.github.io/motion-lab/component.html?id=agent-execution)), `streaming-response` ([detail](https://hmkkaii.github.io/motion-lab/component.html?id=streaming-response)), `artifact-preview` ([detail](https://hmkkaii.github.io/motion-lab/component.html?id=artifact-preview))
- **Navigation**: `command-palette` ([detail](https://hmkkaii.github.io/motion-lab/component.html?id=command-palette)), `resource-filter` ([detail](https://hmkkaii.github.io/motion-lab/component.html?id=resource-filter))
- **Overlay**: `floating-toolbar` ([detail](https://hmkkaii.github.io/motion-lab/component.html?id=floating-toolbar))
<!-- AUTO-GENERATED:CATALOG:END -->

---

## 4. Design System V1 (Three-Tier `--ml-*` Tokens & 18 Primitives)

When creating or extending UI in Motion Lab (or adopting its editorial studio design language):
- **Single Source of Truth**: `design-system/tokens.json` → auto-generates `assets/css/tokens.generated.css` & `design-system/spec.json` (`python3 scripts/build-design-system.py`).
- **18 Reusable Primitives** (`assets/css/primitives.css` + `assets/js/primitives.js`): `button`, `icon-button`, `input`, `search-input`, `slider`, `toggle`, `checkbox`, `radio`, `segmented-control`, `select`, `badge`, `tooltip`, `popover`, `dialog`, `card-surface`, `divider`, `progress`, `skeleton`. These are foundational building blocks and do **not** count toward the 30 showcase UI Components.
- **Two UI Domains**:
  - **System UI** (navigation, galleries, toolbars, workbenches): strictly reuse `--ml-*` Semantic/Component tokens and Primitives.
  - **Expressive UI** (original showcase widgets, motion studies, editorial art plates): free to vary palette, geometry, material, and typography via documented local tokens (`/* @ml-local-token: <design rationale> */`).
- **Automated Design Audit**: Run `python3 scripts/audit-design-system.py` to check undefined variables, duplicate tokens, WCAG AA Light/Dark contrast, and undocumented local overrides.

## 5. How to Retrieve Exact Code & Design Tokens

- **With Motion Lab Python MCP connected (`mcp/motion-lab-mcp.py`)**:
  - Original 5 tools (preserved 100%): `list_motions`, `get_motion_spec`, `list_components`, `get_component_code`, `get_easing_tokens`.
  - Design System V1 tools: `get_design_system(section?)`, `lookup_design_tokens(category?, query?)`, `get_primitive_spec(id?)`.
  - Resources: `motion-lab://registry`, `motion-lab://tokens`, `motion-lab://llms`, `motion-lab://design-system`.
  - *(Note: Node MCP `mcp/motion-lab-mcp.mjs` remains marked unverified in environments without Node.js.)*
- **Without MCP (Web / Local Clone)**: Fetch `https://hmkkaii.github.io/motion-lab/registry.json` (or local `design-system/spec.json` & `llms-full.txt`) and adapt the returned zero-dependency HTML/CSS/JS cleanly while preserving easing curves, asymmetric durations, ARIA attributes, and reduced-motion guards.
