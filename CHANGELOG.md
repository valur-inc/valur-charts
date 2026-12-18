# Changelog

## 0.2.0

Charts can now be printed: a static mode and a print bundle that draws charts in
headless Chromium for PDFs.

- `InkLineChart`, `InkColumnChart`, `InkStat`: `static` prop. Charts draw fully on
  mount with no animation, transition or pulse, and skip the readout, crosshair,
  hover trail, dimming and selection.
- `valur-charts.print.js`: one IIFE with Vue bundled in that mounts every
  `[data-ink-chart]` element from its `json_script` config and sets
  `window.inkChartsReady` after the first paint. Named formatters `usd`,
  `usdCompact`, `percent` and `number`, plus `window.inkFormatters.register`.
- `InkLineChart`: `flatFill` series option paints an area or band in one tone at
  `fillOpacity` instead of fading it. Off by default.
- Chart roots and `InkStat` set `print-color-adjust: exact`.
- `InkColumnChart`: side labels and total brackets no longer fade in under
  prefers-reduced-motion.
- Release workflow: a `v*` tag builds and attaches `valur-charts.print.js`,
  `valur-charts.css`, `tokens.css` and `SHA256SUMS` to a GitHub release.
- Example catalog: a static mode toggle and a flat fill choice in the playground.

## 0.1.0

Initial extraction from the engineering prototype (`engineering/chart-kit`).

- `InkLineChart`: lines, gradient areas, delta bands, smooth curves, dashed
  series, hatched x-bands, endpoint chips with live pulse, crosshair readout,
  hover trail, zero baseline, configurable stroke width.
- `InkColumnChart`: simple and stacked bars, per-series colors and classical fill
  patterns (lines, flipped lines, horizontal, vertical, dots, cross, grid) plus a
  transparent hatch, tint control, label chips, side labels, total brackets,
  column footers, click-to-select with `select` event, dense time-bucket stacks.
- `InkStat` stat header block.
- Theme tokens stylesheet with light/dark, keyboard support, hidden data tables,
  reduced-motion handling, responsive furniture.
- Interactive catalog example with per-series controls, config JSON export, and a
  seeded data randomizer.
