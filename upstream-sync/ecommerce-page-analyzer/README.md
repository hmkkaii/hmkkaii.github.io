# E-commerce Page Analyzer (AI Design Teardown Skill)

An **AI Agent / Claude Code skill** that analyzes public e-commerce product detail pages from a senior **UX/UI design & front-end architecture** perspective — turning any product URL into structured, evidence-based design documentation.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Format: SKILL.md](https://img.shields.io/badge/Format-Agent%20Skill-7c6cff.svg)](SKILL.md)

---

## What It Analyzes (5 Structured Dimensions)

Instead of generating superficial surface summaries, [`SKILL.md`](SKILL.md) guides your AI coding/design agent through a rigorous 5-part product page teardown:

1. **Page Structure & Information Hierarchy** — Identifies every visible content module, vertical ordering, layout rhythm, and module relationships.
2. **Visual Design System Extraction** — Captures color palette, typography scale, spacing cadence, surface elevation, and visual hierarchy rules.
3. **Interaction & Micro-UX Documentation** — Maps variant pickers, sticky buy bars, gallery zoom/swipes, disclosures, and conversion states.
4. **Conversion & UX Insights** — Explains *why* specific layout and copywriting decisions reduce friction or build buyer trust.
5. **Reusable Design Analysis Report** — Outputs clean, structured Markdown ready for competitive audits, design reviews, or redesign briefs.

---

## Quick Install

### Option 1: Claude Code / Codex / Antigravity (Local Skill Folder)

Clone into your agent's skills directory (for example `~/.claude/skills/` or your project's `.claude/skills/`):

```bash
git clone https://github.com/hmkkaii/ecommerce-page-analyzer.git ~/.claude/skills/ecommerce-page-analyzer
```

> **Tip**: If your agent expects uppercase `SKILL.md`, rename or symlink `SKILL.md` → `SKILL.md` (or keep both).

### Option 2: Direct Prompt Usage (Any LLM)

Copy [`SKILL.md`](SKILL.md) into your system prompt or project rules, then send any public e-commerce product page URL or screenshot.

---

## Example Prompts

```text
Use ecommerce-page-analyzer to do a full UX/UI teardown of https://example.com/product/wireless-headphones — extract its module hierarchy, visual tokens, and conversion interaction patterns.
```

```text
Analyze these two competitor product detail pages with ecommerce-page-analyzer and compare their above-the-fold hierarchy and mobile buy-box UX.
```

---

## License & Credits

- Licensed under the **[MIT License](LICENSE)** — free to fork, customize for your own design team, or extend for other verticals (SaaS landing pages, mobile checkout flows, etc.).
- Created by **[kai (@hmkkaii)](https://github.com/hmkkaii)** — UX/UI Designer & AI Design Workflow Explorer.
