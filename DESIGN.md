# Design System: Bhoomija ("The Furrow")

## Aesthetic Direction
Light, calm, reading-first literary presentation. Beauty comes from generous whitespace, Literata / Source Sans 3 typography, subtle `#E4DFD4` hairlines, and single-weight (`1.5px`) SVG line motifs (`furrow`, `leaf`, `ring`, `crest-jewel`). No paintings, no photographs, no AI imagery, no human or divine figures, no gradients, no glassmorphism, no cards inside cards.

## Color Tokens
- Background (`--color-bg`): `#FBFAF7`
- Surface (`--color-surface`): `#F3F0E9`
- Surface elevated / border (`--color-border`): `#DDD7CB`
- Text (`--color-ink`): `#22201C`
- Muted text (`--color-muted`): `#5C564C`
- Sita's worldview (`--color-sita`): `#2F5D46` (always paired with text label)
- Rama & Sita's love (`--color-love`): `#8E3B52` (always paired with text label)

## Typography (Self-Hosted, Max 4 Sizes, Max 2 Weights)
- Reading / headings: `'Literata', Georgia, serif` (`@fontsource/literata`)
- Navigation / UI labels / badges / tables: `'Source Sans 3', system-ui, sans-serif` (`@fontsource/source-sans-3`)
- Weights: `400` (Regular), `600` (SemiBold)
- Sizes: `--text-sm` (`0.9375rem`), `--text-base` (`1.125rem` / 18px min body), `--text-lg` (`1.40625rem`), `--text-xl` (`clamp(1.85rem, 1.5rem + 1.4vw, 2.5rem)`)

## Motion & Accessibility
- Max transition: `150ms ease-out`, disabled under `@media (prefers-reduced-motion: reduce)`.
- Minimum contrast: ≥ 4.5:1 for all normal text, placeholders, and buttons.
- Tap targets: ≥ 44×44px on mobile bottom bar (`Menu`, `Search`, `Contents`), links, filters, and disclosures.
- Zero horizontal overflow at `320`, `360`, `768`, `1366`, and `1920px`.
