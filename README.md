# valur-charts

Minimal ink-style charting for Valur's Vue 3 apps. Chart furniture (gridlines,
axes, legends, readouts) is plain HTML positioned in percentages; only the data
marks are SVG, drawn in a fixed coordinate space and stretched by the browser, so
charts reflow to any size with zero resize code and no charting framework.

Colors stay quiet and tokenized. Series tell themselves apart with classical fill
textures (hatching, stipple, crosshatch) as much as with hue, which also keeps
charts legible for color-blind readers and in print.

## Components

- **InkLineChart**: lines, areas with gradient fades, delta bands between series,
  smooth curves, dashed projections, hatched x-ranges (weekends), endpoint value
  chips with an optional live pulse, crosshair hover with an all-series readout,
  trail emphasis, zero-baseline axis.
- **InkColumnChart**: simple bars (per-category colors) and stacked bars with
  per-series colors and fill patterns, direct label chips, side labels, per-bar
  total brackets, column footers, click-to-select with a `select` event for
  filtering, dense time-bucket stacks.
- **InkStat**: stat header block (key dot, name, big value, delta) for composing
  chart cards in apps.
- Scale helpers (`niceTicks`, `smoothPath`, `polyPath`, `nearestIndex`,
  `mulberry32`) are exported for app-side use and tests.
- **Print bundle**: `valur-charts.print.js`, one script with Vue inside that draws
  charts from JSON in pages printed to PDF by headless Chromium (Gotenberg), with
  every chart in `static` mode. See [PDF rendering](docs/pdf-rendering.md).

Every chart ships a hidden data table for screen readers, full keyboard support
(arrows, Home/End, Escape, Enter/Space for selection), and honors
prefers-reduced-motion.

## Install

```bash
# from a checkout next to your app
bun add file:../valur-charts

# or as a git dependency
bun add git+ssh://git@github.com/valur/valur-charts.git
```

The package ships built files from `dist/`; run `bun run build` in this repo
before installing via `file:`.

## Quick start

```js
// main.js
import 'valur-charts/style.css';   // component styles
import 'valur-charts/tokens.css';  // default theme tokens (optional, see theming)
```

```html
<script>
    import { InkLineChart } from 'valur-charts';

    export default {
        components: { InkLineChart },
        data() {
            return {
                series: [{
                    key: 'aum',
                    name: 'Assets under management',
                    color: 'var(--ink-indigo)',
                    smooth: true,
                    area: true,
                    data: [{ x: Date.UTC(2026, 0, 1), y: 1200000 } /* ... */],
                }],
            };
        },
    };
</script>

<template>
    <ink-line-chart
        :series="series"
        :x-ticks="[{ value: Date.UTC(2026, 0, 1), label: '2026' }]"
        :y-format="(v) => '$' + v.toLocaleString('en-US')"
    />
</template>
```

Or register everything globally:

```js
import ValurCharts from 'valur-charts';
app.use(ValurCharts);
```

## Documentation

- [Getting started](docs/getting-started.md)
- [Line & area charts](docs/line-chart.md)
- [Bar & stacked bar charts](docs/column-chart.md)
- [Theming](docs/theming.md)
- [PDF rendering](docs/pdf-rendering.md)

## Example / development

The interactive catalog in `examples/demo` doubles as the development harness: a
playground with dataset switching plus one card per chart type, each with per-series
color/pattern controls, a live config JSON viewer with copy, a data randomizer for
stress testing, and a light/dark toggle.

```bash
bun install
bun run dev      # catalog at http://localhost:5183
bun run build    # library and print builds into dist/
```

## Design principles

- Configuration is plain props: data and behavior per chart, appearance via
  `--ink-*` CSS custom properties, formatters as functions.
- Variants are configurations, not new chart types: a zero-baseline percent line
  is a line; scenario columns are stacked bars with side labels, brackets, and
  footers switched on.
- No dependencies beyond Vue. The 16MB of a charting framework is replaced by
  roughly a thousand lines of component code you can read in one sitting.
