# Design: Messiah Montessori School

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre: editorial
- Shape of the first page: Split Studio · Photographic showcase
- Theme: brand (vibe: "grounded West African Montessori craft, sunlit forest and ochre")
- Axes: light/roman-serif/warm · posture: committed

## Tokens
`src/app/tokens.css` is the source of truth. Key brand roles (preserving the school's forest green `#2c5e43`, goldenrod `#d89c40`, warm ivory `#fafaf7`, and charcoal slate `#2d3748`):
```css
:root {
  --color-paper: oklch(98.43% 0.0055 106.5);
  --color-paper-2: oklch(95.60% 0.0110 112.0);
  --color-paper-3: oklch(92.60% 0.0160 125.0);
  --color-surface: oklch(99.30% 0.0050 106.5);
  --color-ink: oklch(31.50% 0.0360 250.0);
  --color-ink-2: oklch(44.00% 0.0320 175.0);
  --color-muted: oklch(51.50% 0.0250 158.0);
  --color-rule: oklch(86.50% 0.0180 140.0);
  --color-primary: oklch(43.88% 0.0708 158.0);
  --color-primary-deep: oklch(29.50% 0.0560 158.0);
  --color-primary-ink: oklch(97.50% 0.0070 106.5);
  --color-accent: oklch(73.41% 0.1282 74.7);
  --color-accent-ink: oklch(26.50% 0.0600 158.0);
  --color-accent-text: oklch(47.50% 0.1180 70.0);
  --color-focus: oklch(56.00% 0.1300 74.7);
  --font-display: var(--font-lora), Georgia, serif;
  --font-body: var(--font-figtree), ui-sans-serif, system-ui, sans-serif;
  --radius-card: 16px;
  --radius-inner: 10px;
  --radius-pill: 999px;
}
```

## Controls
- Primary: `--color-accent` fill with `--color-accent-ink` text (or `--color-primary` fill with `--color-primary-ink` on light bands), `--radius-pill`, 48px min-height, single filled primary action per view.
- Secondary: 1px `--color-rule` outline or typographic link with animated underline, `--radius-pill`, 48px min-height.

## Motion
- Character: calm (Arc Optical Club `/team` reference: Web Animations API + bidirectional dual `IntersectionObserver` with `cubic-bezier(0.22, 1, 0.36, 1)`).
- Images (`[data-reveal="image"]`): `scale(1.045)` -> `scale(1)` over 900ms on scroll enter/re-enter inside overflow-clipped frames; hover feedback sits on containers, never raw image zooms.
- Cards/Headings/Text: staggered `translateY` arrival (`28px` / `32px` / `24px`), visible at rest without JS and instant under `prefers-reduced-motion: reduce`.

## Exports
`src/app/tokens.css`, `src/app/base.css`, and `src/app/globals.css` (Tailwind v4 `@theme static`).
