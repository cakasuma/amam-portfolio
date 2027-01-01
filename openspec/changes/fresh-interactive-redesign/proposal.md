# Fresh, Interactive Redesign ("ink & signal")

## Why

The owner asked for "a new interactive fresh look". Two things stood in the
way of the current design looking the way its code says it should:

1. **The colour tokens never reached the utilities.** Tailwind v4 reads its
   colour scale from `@theme` in CSS; the `theme` key in `postcss.config.mjs`
   is ignored. So `bg-card`, `text-foreground`, `border-border`,
   `bg-accent/50`, `from-secondary` and every other token utility compiled to
   nothing in production, and components fell back to inherited colour. The
   deployed stylesheet confirms it: none of those classes are in it.
2. **The warm brown palette** reads as dated next to the work the site now
   describes (AI agents, platform engineering).

## What Changes

- **Palette.** A new "ink & signal" token set: an ink ground with a lime
  signal accent and soft indigo calls to action in dark; the same system on
  warm paper in light, with the lime deepened to olive for contrast. Token
  *names* are unchanged, so every page picks the palette up.
- **Token utilities work.** An `@theme inline` block maps every token to a
  Tailwind colour, so the existing utilities across all pages finally render.
  A `text-signal` utility gives accent text, because `.text-secondary` is
  already used site-wide for the grey `--text-secondary`.
- **Pointer spotlight.** Cards, chips and the home hero light up under a fine
  pointer. One passive `pointermove` listener (`PointerGlow`) writes two custom
  properties; the gradient is CSS. Touch screens never attach it.
- **Home page.** A split hero (name, role, portrait) with a slow accent sweep
  across the name, a terminal-style caret after the role, a rotating ring and
  orbit around the portrait; icon tiles instead of emoji; a skills marquee;
  quote cards; numbered onward-path cards; an ink call-to-action panel.
- **Chrome.** Floating glass header with a wordmark; a floating dock replaces
  the full-width mobile bar; quieter footer; a reading-progress line driven by
  the root scroll timeline.

No copy changes, no new dependency, no new external origin, no route, metadata
or canonical changes.

## Impact

- Affected specs: `theming` (palette source), `web-performance` (pointer-linked
  lighting, scroll-progress line).
- Affected code: `globals.css`, `PageLayout`, `Card`, `Button`, `SmartHeader`,
  `SmartFooter`, `Footer`, `ThemeSwitcher`, `LanguageSwitcher`,
  `ParallaxBackdrop`, the home page, `layout.tsx`, and a new `PointerGlow`.
- Every page changes appearance, because the token utilities now apply.
