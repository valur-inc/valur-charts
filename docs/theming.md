# Theming

Components read `--ink-*` CSS custom properties with built-in light-mode
fallbacks; they never hardcode a visual decision. `valur-charts/tokens.css`
provides the default theme, light values on `:root` and dark values declared
twice: under `prefers-color-scheme: dark` (guarded so an explicit
`data-theme="light"` wins) and under `[data-theme="dark"]`, so an app-level
toggle beats the OS setting in both directions.

To theme, either edit a copy of `tokens.css` or define the same properties from
your design system and skip the import.

## Tokens

| Token | Role |
|---|---|
| `--ink-page` | Page background |
| `--ink-surface` | Chart card background (also chips, label backings) |
| `--ink-border` | Card and control hairlines |
| `--ink-text` | Titles, readout values, direct labels |
| `--ink-text-muted` | Axis labels, legends, captions |
| `--ink-grid` | Dotted horizontal gridlines |
| `--ink-grid-zero` | Bracket furniture |
| `--ink-baseline` | Emphasized zero axis (`baseline: true`) |
| `--ink-period` | Solid vertical period markers |
| `--ink-hatch` | Hatched x-band texture |
| `--ink-reading` | Crosshair |
| `--ink-faded` | De-emphasized hover-trail remainder |
| `--ink-series-1` | Default/primary series (ink) |
| `--ink-series-2` | Secondary series (gray) |
| `--ink-indigo`, `--ink-green`, `--ink-amber` | Accent series colors |
| `--ink-positive` | Success/delta text (InkStat) |
| `--ink-glow` | Line glow filter; `none` in light, a soft drop-shadow in dark |
| `--ink-mono`, `--ink-sans` | Chart furniture / text typefaces |

Series `color` accepts any CSS color, so apps can pass their own tokens directly
in series configs without touching this file.

## Dark mode

Dark is its own selected palette, not an inverted light one: accents are
re-stepped for the dark surface and lines pick up a soft glow via `--ink-glow`.
Set `data-theme="dark"` (or `"light"`) on the root element to override the OS
preference.

## Palette guidance

The defaults were validated for color-vision separation and surface contrast
(worst adjacent pairs clear CVD ΔE floors; light-mode amber and green sit just
under 3:1 and rely on direct labels, gaps, and textures as the compensating
encoding). If you swap in new hues, hold them to the same bar, and lean on
patterns: texture is the identity channel that survives everything.
