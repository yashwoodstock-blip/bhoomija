# Bhoomija — My View of the Ramayana

A static reading website presenting Yash's personal viewpoint of the Ramayana from `content/source/Bhoomija_Final_Bible.md`, built with Astro 7.5, Tailwind CSS 4, self-hosted `Literata` and `Source Sans 3`, and Pagefind search.

## Project Layout

- `content/source/Bhoomija_Final_Bible.md` — Private source document (never copied to `dist/`)
- `coverage.md` — Full audit map connecting every source ID to its destination page
- `verify-list.md` — Private list of items awaiting textual verification (never copied to `dist/`)
- `src/content.config.ts` & `src/content/data/*.json` — Strict Zod schemas and structured content data
- `src/layouts/`, `src/components/`, `src/pages/` — Static Astro layouts, native-HTML components, and routes
- `scripts/verify-coverage.mjs` — Build-time checker ensuring 100% ID coverage, valid cross-links, and zero leaked private/verification text
- `tests/e2e/site.spec.ts` — Playwright + `@axe-core/playwright` checks across `320`, `360`, `768`, `1366`, and `1920px`

## Editing Content

Edit entries directly in `src/content/data/*.json`:
- Updating any entry (such as resolving an item tracked in `verify-list.md`) automatically updates every page and cross-link that renders it, without editing `.astro` layout files.
- Always keep `coverage.md` aligned with any structural ID changes.

## Commands

```powershell
# Start local development server
npm run dev

# Build static site, generate Pagefind search index, and verify coverage & links
npm run build

# Run Astro typecheck
npm run check

# Preview the production build at http://127.0.0.1:4321
npm run preview

# Build and run the full Playwright + axe suite
npm test
```

## Deploying

`dist/` is a self-contained static directory with no server runtime required:
- **Cloudflare Pages:** Set build command to `npm run build` and output directory to `dist`.
- **GitHub Pages:** Publish the `dist/` directory via GitHub Actions (set `site` and `base` in `astro.config.mjs` if deploying under a repository subpath).
