# Implementation Plan: Bhoomija Website

## Phase Overview & Gates

- **Phase 0 (Done — Gate 0 Cleared):** Full source audit, `coverage.md`, `verify-list.md`, Gate 0 clarifications resolved (keep the weapons conversation; follow Bible elsewhere; arrange grouped items and neutral defaults cleanly).
- **Phase 1 (Current — Gate 1):** Sitemap, phone & laptop text wireframes per page type, content model, two visual directions with sample Home & Reading screen previews, and vertical task breakdown.
- **Phase 2 (Gate 2 + Full Writing):** Write the 3 approval samples first (Home page, Golden deer entry, one Source comparison row) → Gate 2 → write all remaining structured data files + list all drafted additions (invocation, glossary definitions, summaries) for approval.
- **Phase 3 (Build, Verify, Review — Gate 3):** Scaffold Astro 7.5 + Tailwind 4 + Pagefind, implement components & pages, run `verify-coverage.mjs`, Playwright (320/360/768/1366/1920px), axe-core, Lighthouse mobile, screenshot review & single polish pass → show running site at Gate 3 → deploy only on approval.

## Vertical Task Breakdown (Phase 2 → Phase 3)

### Phase 2: Content Authoring
- **Task 2.1 (Samples — Gate 2):** Draft structured JSON/Markdown for Home (prose invocation + 3-line view + 4 paths), Golden Deer (`wv-05` / `jr-32`), and one Source Comparison row (`cmp-06` Golden deer), adhering strictly to `<writing>` and `<faithfulness>`.
  - *Acceptance:* Zero production terms, zero `VERIFY` remarks, exact source fidelity, plain clarity.
- **Task 2.2 (Core Viewpoint & Narrative Data):** Author `viewpoint` (12), `worldview` (33), `love-moments` (32), `journey` (7 parts, 63 items including retained weapons conversation), and `key-questions` (7 pages).
  - *Acceptance:* Every `coverage.md` ID present; all cross-links symmetric and valid.
- **Task 2.3 (Reference & Supporting Data):** Author `departures` (45), `comparison` (22), `exclusions` (25), `sources` (17 + 12 used + 3 excluded), `how-this-is-told`, `characters` (15 + Sita's names + Bible-faithful family tree), `stories` (8), `glossary`, `map` places, and `author-note`.
  - *Acceptance:* All counts match Definition of Done; full list of drafted additions compiled for approval.

### Phase 3: Engineering & Verification
- **Task 3.1 (Foundation & Design Tokens):** Initialize Astro 7.5.1, TypeScript strict, Tailwind CSS 4.3.5, self-hosted `Literata` & `Source Sans 3`, CSS custom properties for approved visual direction, base layout, skip link, mobile bottom bar, laptop sticky TOC, text-size & reading-position `localStorage` (`try/catch`).
  - *Verify:* `npm run build` compiles empty shell cleanly with zero JS required for reading.
- **Task 3.2 (Content Collections & Integrity Script):** Implement `src/content.config.ts` Zod schemas and `scripts/verify-coverage.mjs` (verifying every `coverage.md` ID, cross-link target, and zero banned-term leaks in `dist/`).
  - *Verify:* `node scripts/verify-coverage.mjs` passes with exit 0.
- **Task 3.3 (Primary Pages — Home, My View, The Journey, Sita, Rama & Sita):** Build Home, My View, The Journey (with thin furrow line, green/rose/dual nodes, JS-enhanced + URL-fallback filters, "Open all" toggle), Sita, and Rama & Sita.
  - *Verify:* All 12+33+32+63 IDs render; native `<details>` expands/collapses with JS off.
- **Task 3.4 (Secondary Pages — Key Questions, Differ, Leave Out, Sources, How Told, Characters, Stories, Glossary, Map, Author's Note, 404, Pagefind Search):** Build all secondary pages, responsive comparison table/cards, plain-line SVG Family Tree and Map ("not to scale"), Pagefind search modal (`/` shortcut) + `/search/` page.
  - *Verify:* Every route builds statically; Pagefind indexes all pages; 404 handles unknown routes.
- **Task 3.5 (Automated Verification & Visual Polish):** Run Playwright E2E + `@axe-core/playwright` across `320`, `360`, `768`, `1366`, and `1920px`; run Lighthouse mobile audit (target 95+ across all 4 categories); inspect screenshots of every page type on phone and laptop, run one refinement pass, and re-verify.
  - *Verify:* Zero test failures, zero serious axe violations, zero horizontal overflow, Lighthouse mobile ≥95.

## Checkpoint Schedule
- **Gate 1 (Now):** User approves sitemap, wireframes, content model, and Visual Direction (A vs B).
- **Gate 2:** User approves the 3 writing samples before all 100+ structured entries are finalized.
- **Gate 3:** User inspects screenshots, test evidence, and running preview before deployment.
