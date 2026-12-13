# Spec: Bhoomija — My View of the Ramayana

## Objective

Build a complete, static, accessible reading website presenting Yash's view of the Ramayana from [Bhoomija_Final_Bible.md](file:///d:/sitaram/content/source/Bhoomija_Final_Bible.md), translating internal working notes into clear, first-person visitor-facing prose.

**Core Voice Profile (per `brand-voice`):**
- **Author / Goal:** Yash — explain his Ramayana viewpoint clearly to newcomers, devotees, and literature readers.
- **Rhythm:** Short paragraphs (2–4 sentences, one idea each); sentences generally under 20 words; answer first, detail second.
- **Voice:** First person ("In my view", "I hold") for personal choices and interpretations (without opening every sentence that way); plain third person when reporting what Valmiki, Tulsidas, Kamban, or commentators say.
- **Tone & Restraint:** Warm, reverent, calm English. No hype, no filler, no rhetorical questions, no em-dash flourishes, no production jargon (`Claude`, `tier`, `FULL/SHORT/MENTION/JUMP`, `draft`, `the Bible`), and zero `VERIFY` or checking remarks.
- **Telling Rules:** No ages; no Ayodhya year counts; no Sanskrit verses; wine → fruit juice, meat → fruit; reverent closeness only; no gore; abduction only hinted (Ravana never touches Sita); no despair or regret in Sita; nothing after Rama Rajya; Krishna and the Gita unnamed; Lanka chapters refer to her only as "Sita".

## Tech Stack (Verified Versions)

- **Framework:** `astro` `7.5.1` (static output `output: 'static'`, TypeScript `strict`)
- **Styling:** `tailwindcss` `4.3.5` + `@tailwindcss/vite` `4.3.5` + CSS custom properties
- **Typography (self-hosted):** `@fontsource/literata` (`5.3.1`) and `@fontsource/source-sans-3` (`5.3.2`)
- **Search:** `pagefind` `1.6.0` (post-build static index)
- **Testing & A11y:** `@playwright/test` `1.66.0`, `@axe-core/playwright` `4.14.1`, Lighthouse mobile audit

## Commands

```powershell
# Development
npm run dev

# Content & coverage integrity validation + Astro build + Pagefind index
npm run build

# Full test suite (coverage check, HTML/link check, Playwright across 320/360/768/1366/1920px, axe)
npm test
```

## Project Structure

```text
content/source/Bhoomija_Final_Bible.md   # Verbatim private source (never copied to dist/)
coverage.md                              # Complete source-to-page ID audit map
verify-list.md                           # Private verification list (never copied to dist/)
src/
  content.config.ts                      # Strict Zod schemas for Astro content collections
  content/                               # Structured JSON/Markdown data files by domain
    viewpoint/                           # 12 viewpoint points
    worldview/                           # 33 Sita worldview scenes
    love-moments/                        # 32 Rama-Sita love moments (stages A-I)
    journey/                             # 7 parts + 63 journey items
    departures/                          # 45 departures + 22 comparison rows
    exclusions/                          # 25 exclusions grouped by theme
    sources/                             # 17 sources + 12 used / 3 excluded commentaries
    characters/                          # 15 character rows + Sita's names + family tree data
    stories/                             # 8 short stories
    key-questions/                       # 7 dedicated key-question essays
    pages/                               # Home, How This Is Told, Author's Note, Glossary, Map
  components/                            # Native HTML-first Astro UI components + minimal progressive JS
  layouts/                               # Base reading shell, sticky outline, bottom mobile bar
  pages/                                 # File-based static routes
  styles/                                # Tokens & typography (Direction A / B selectable at Gate 1)
scripts/
  verify-coverage.mjs                    # Fails build if any coverage ID or internal rule leaks
tests/
  e2e/                                   # Playwright + axe-core checks at 320, 360, 768, 1366, 1920px
```

## Content Model & Cross-Linking Rules

Every collection validates strictly at build time (`content.config.ts`) and cross-checks foreign keys (`journeyIds`, `worldviewIds`, `loveIds`, `departureIds`, `characterIds`, `sourceIds`, `keyQuestionSlugs`) in `scripts/verify-coverage.mjs`:
- **Badges:** `canon` ("Valmiki"), `later` ("Later tradition"), `design` ("My choice"), `invented` ("Gap filled"), `comment` ("Commentary", always naming commentator & work). Applied only when the source file's tag or source column makes it certain; mixed-source entries carry each applicable badge; untagged entries carry no badge.
- **Visual weight tiers (from Bible tiers, without exposing tier labels):** `full` (full expandable entry), `short` (compact entry), `mention` (single-line note), `jump` (subtle time-passage marker).
- **Zero-leak guard:** Build script fails if any built HTML in `dist/` contains `VERIFY`, `confirmed in text`, `to be checked`, `read in part`, `Claude`, `FULL`, `SHORT`, `MENTION`, `JUMP`, `Bhoomija_Final_Bible`, or `Check copyright increments`.

## Boundaries

- **Always:** Keep `coverage.md` 100% synced; enforce strict Zod schemas; wrap `localStorage` in `try/catch`; ensure every page works with JavaScript disabled; run coverage, link, Playwright, and axe checks after edits.
- **Ask first:** Adding any Ramayana claim, summary, or definition not present in `Bhoomija_Final_Bible.md` (submitted for user approval at Gate 2 / DoD); deploying to Cloudflare Pages or GitHub Pages (only after Gate 3).
- **Never:** Invent epic events, dialogue, feelings, objects, or verse numbers; publish `verify-list.md` or `VERIFY` markers; use paintings, photographs, AI images, or human/divine figures; add em-dash punctuation flourishes; deploy before Gate 3 approval.

## Success Criteria

1. `verify-coverage.mjs` passes with 100% ID coverage and exact counts (`12`, `33`, `32`, `63`, `45`, `22`, `25`, `8`, `15`, `5`, `17`, `12`, `3`).
2. Faithfulness review confirms zero `VERIFY`/checking markers and lists every drafted helper (invocation, glossary definitions, closing note, 1–2 sentence page intros) for user approval.
3. Newcomer clarity test passes: view understood in <1 minute from Home; "Why is there a Chhaya Sita?" reachable in ≤2 taps from Home.
4. Playwright + axe passes at `320`, `360`, `768`, `1366`, and `1920px` with zero horizontal overflow, contrast ≥4.5:1, and zero serious violations.
5. Mobile Lighthouse ≥95 across Performance, Accessibility, Best Practices, and SEO.
6. Phone and laptop screenshots of every page type reviewed and refined once.
