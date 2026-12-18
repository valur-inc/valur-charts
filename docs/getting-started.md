# Getting started

## Installation

valur-charts is a private package consumed straight from git (or a local
checkout). Vue 3.4+ is a peer dependency.

```bash
bun add git+ssh://git@github.com/valur/valur-charts.git
# or, during local development
bun add file:../valur-charts
```

Import the styles once, in your app entry:

```js
import 'valur-charts/style.css';   // required: component styles
import 'valur-charts/tokens.css';  // optional: default light/dark theme tokens
```

`style.css` contains the component styles. `tokens.css` defines the `--ink-*`
custom properties the components read; skip it if your app defines those tokens
itself (see [theming](theming.md)). Components carry light-mode fallbacks, so a
missing token never breaks rendering.

## Using components

Direct imports (preferred, tree-shakeable):

```js
import { InkLineChart, InkColumnChart, InkStat } from 'valur-charts';
```

Or global registration:

```js
import ValurCharts from 'valur-charts';
app.use(ValurCharts); // registers ink-line-chart, ink-column-chart, ink-stat
```

## The configuration model

Everything is plain props: no config files, no format strings.

- Data and behavior go on the chart: `series`, `categories`, `xTicks`, `bands`,
  and option flags. Series are arrays of small objects (see the per-component
  docs).
- Formatters are functions: `yFormat` for values (readouts, labels, table),
  `axisFormat` for compact axis labels, `xFormat` for x values.
- Appearance comes from CSS custom properties, so theming and dark mode are a
  stylesheet concern.

A minimal chart:

```html
<ink-line-chart
    :series="[{ key: 'a', name: 'Revenue', data: points }]"
    :x-ticks="ticks"
    :y-format="fmtUsd"
/>
```

## Accessibility

Every chart renders a visually hidden data table for screen readers. Plots are
keyboard operable: focus the plot, use Left/Right/Home/End to move the reading,
Escape to clear, and Enter/Space to toggle selection on selectable column charts.
All motion (draw-in reveals, bar rise-ins, live pulses) respects
prefers-reduced-motion. Prefer patterns plus color for series identity; identity
then survives color blindness, grayscale printing, and forced-colors modes.

For print, pass `static`: the chart draws fully on mount with no animation, and
the hover layers (readout, crosshair, hover trail, dimming) are left out, so a
static chart is 32px shorter than an interactive one. Pages printed by a
headless browser that has no Vue app use the print bundle instead; see
[PDF rendering](pdf-rendering.md).

## The example catalog

`bun run dev` serves `examples/demo`: a card per chart type with a control rail,
per-series color/pattern pickers, a config viewer that shows the exact props JSON
(with copy), a seeded data randomizer for stress testing, and a light/dark
toggle. The example imports from the `valur-charts` package entry, so anything it
does, your app can do the same way.
