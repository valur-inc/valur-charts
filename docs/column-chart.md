# InkColumnChart

Categorical bars: simple or stacked. Bars are plain HTML divs (a tint of the
series color with a solid data edge), so labels, patterns, and selection are all
ordinary DOM.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `categories` | Array | required | `[{ key, label, color?, footer? }]` |
| `series` | Array | required | See series options below |
| `title` | String | `''` | Figcaption above the card |
| `yFormat` | Function | `toLocaleString` | Values in labels, readout, table |
| `axisFormat` | Function | `null` | Compact axis labels; falls back to `yFormat` |
| `labels` | Boolean | `true` | Direct value labels (chips) on/inside bars |
| `barWidth` | Number | `76` | Bar width cap in px (never over 78% of the slot) |
| `tint` | Number | `16` | Percent of series color in fills: 16 soft, 100 solid |
| `sideLabels` | Boolean | `false` | Segment names beside the bars; replaces the legend |
| `totals` | Boolean | `false` | Right-side bracket per bar summing the stack |
| `totalsCaption` | String | `''` | Small caption above the bracket value |
| `baseline` | Boolean | `false` | Emphasize the $0 gridline as a solid axis |
| `selectable` | Boolean | `false` | Click-to-select; see events |
| `height` | Number | `320` | Plot height in px |
| `yTickTarget` | Number | `6` | Rough gridline count |
| `bare` | Boolean | `false` | Drop the card chrome |
| `static` | Boolean | `false` | Print mode: no animation, no readout, dimming or selection |

One series renders simple bars, colored per category via `categories[].color`,
with value labels above each bar. Several series render a stack in series order,
bottom-up, with 2px gaps and a rounded cap. `categories[].footer =
{ value, caption }` renders a big takeaway under a column.

## Series options

```js
{
    key: 'tax',
    name: 'Estate tax',
    data: [200165, 706187, 2229198],   // one number per category
    color: 'var(--ink-series-2)',
    pattern: 'dots',                    // texture over the tint, see below
    hatched: true,                      // transparent outline texture ("tax / loss")
    legendHidden: true,
}
```

## Patterns

Classical statistical-graphics fills, drawn over the tint in the series color:
`lines` (diagonal), `lines-flip`, `horizontal`, `vertical`, `dots` (stipple),
`cross`, `grid` (crosshatch). `hatched: true` is the separate near-transparent
variant. Legend and readout keys mirror the texture, so identity never rides on
hue alone.

## Labels

Value chips render inside segments tall enough to hold them (taller ones add the
series name); smaller segments keep their values in the hover readout and the
hidden table. Dense categorical axes (more than 8 categories) automatically
shrink their labels.

## Events

`selectable: true` makes bars clickable: the selected category stays at full
strength, the rest fade, and the component emits **`select`** with
`{ index, key, label }`, or `null` when cleared, so the surrounding view can
filter on it. Enter/Space toggles the hovered category from the keyboard.
