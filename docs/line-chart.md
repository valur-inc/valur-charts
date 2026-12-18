# InkLineChart

Time-series lines and areas. Furniture is HTML; the data lines are one SVG with
`viewBox="0 0 1000 1000"` and `preserveAspectRatio="none"`, so the chart reflows
with its container and never redraws on resize.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `series` | Array | required | See series options below |
| `title` | String | `''` | Renders a figcaption above the card |
| `xTicks` | Array | `[]` | `[{ value, label }]` vertical period markers + x labels |
| `bands` | Array | `[]` | `[{ from, to }]` hatched x-ranges (weekends, projections) |
| `yFormat` | Function | `toLocaleString` | Values in readout, labels, table |
| `axisFormat` | Function | `null` | Compact axis labels (e.g. `$6M`); falls back to `yFormat` |
| `xFormat` | Function | `String` | X value in the readout and table |
| `height` | Number | `360` | Plot height in px |
| `strokeWidth` | Number | `2` | Line width in px |
| `yTickTarget` | Number | `6` | Rough gridline count; ticks land on round numbers |
| `includeZero` | Boolean | `true` | Extend the y domain to 0 |
| `baseline` | Boolean | `false` | Emphasize the zero gridline as a solid axis |
| `hoverTrail` | Boolean | `true` | Lines keep color up to the crosshair, fade after |
| `bare` | Boolean | `false` | Drop the card chrome for composite cards |
| `static` | Boolean | `false` | Print mode: no animation or pulse, no readout, crosshair or hover trail |

## Series options

```js
{
    key: 'aum',                    // required, stable id
    name: 'Assets',                // legend / table label
    data: [{ x, y }],              // x: timestamp or number; series may differ in length
    color: 'var(--ink-indigo)',    // any CSS color, normally a token
    smooth: true,                  // curved line (Catmull-Rom) instead of segments
    area: true,                    // gradient fill fading from the line to the baseline
    fillTo: 'otherKey',            // fill the band between this series and another
    fillOpacity: 0.18,             // gradient peak (0.34 default for bands)
    flatFill: true,                // one tone at fillOpacity instead of the fade
    dashed: true,                  // dashed stroke (projections); exempt from trail
    points: true,                  // always-on markers for sparse series
    endLabel: true,                // pin the latest value as a chip at the endpoint
    live: true,                    // pulsing ring on the endpoint
    legendHidden: true,            // omit from the legend
}
```

## Interaction

The crosshair snaps to the nearest x across all series; the top readout lists
every series with a value at that x (series without a point there drop out). The
plot is keyboard operable (arrows, Home/End, Escape). Areas fade from
`fillOpacity` at the line to nothing; band fills (`fillTo`) fade diagonally
toward the peak-delta corner; `flatFill` keeps either in one tone. Prefer per-line `area` fills when the faded look is
the point; a thin band samples little of any straight gradient.

## Recipes

- **Percent-vs-baseline**: data crossing zero + `baseline` for the solid 0 line.
- **Burndown**: a scope line, `area: true` progress series, a `dashed` projection
  with `legendHidden`, and weekend `bands`.
- **Delta story**: primary series with `fillTo` pointing at the baseline series.
