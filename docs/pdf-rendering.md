# PDF rendering

Server-rendered reports can use the same charts as the app. The page is plain
HTML from Django; Gotenberg's headless Chromium runs one script that draws the
charts while it prints the page. Nothing on the Django side needs Node or Vue.

## How it works

A release ships three files:

- `valur-charts.print.js`: one script (an IIFE) with Vue and the three
  components inside.
- `valur-charts.css`: the component styles.
- `tokens.css`: the default `--ink-*` theme tokens.

The template writes each chart's configuration as JSON next to an empty element.
When the page loads, the script mounts a chart into every `[data-ink-chart]`
element, in `static` mode (no animation, no hover layers), waits for fonts and
the first paint, then sets `window.inkChartsReady = true`. Gotenberg waits for
that flag before it prints.

## The Django template

```python
# view or report builder
chart = {
    'type': 'line',
    'props': {
        'series': [
            {
                'key': 'crut',
                'name': 'With a trust',
                'color': '#818CF8',
                'smooth': True,
                'area': True,
                'flatFill': True,
                'fillOpacity': 0.5,
                'data': [{'x': 2025, 'y': 3_000_000}, {'x': 2075, 'y': 14_358_000}],
            },
        ],
        'xTicks': [{'value': 2025, 'label': '2025'}, {'value': 2075, 'label': '2075'}],
        'yFormat': 'usdCompact',
        'axisFormat': 'usdMillions',
        'baseline': True,
        'height': 216,
        'bare': True,
    },
}
```

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="valur-charts.css">

{{ chart|json_script:"crut-projection" }}
<div data-ink-chart="crut-projection"></div>

<script src="valur-charts.print.js"></script>
```

`data-ink-chart` holds the id of the `json_script` element. The configuration
is `{ "type": "line" | "column" | "stat", "props": { ... } }`, where `props` are
the component's props as JSON (see [line charts](line-chart.md),
[column charts](column-chart.md)). `static` is always on.

Functions cannot travel in JSON, so `yFormat`, `axisFormat` and `xFormat` take a
formatter name:

| Name | Example |
|---|---|
| `number` | `1234567.8` → `1,234,567.8` |
| `usd` | `1234567.8` → `$1,234,568` (whole dollars) |
| `usdCompact` | `6500000` → `$6.5M`, `2500` → `$2.5K` |
| `percent` | `12` → `12%`, `-3.5` → `-3.5%` (the value is already in percent) |

Leave a prop out to keep the component's default; `xFormat` defaults to the
plain value, which is what a year axis wants.

A template can add its own formatter in a script placed after the bundle. The
charts mount after the document has loaded, so the formatter is there in time.
The example above uses one for axis labels in whole millions (`$0M`, `$5M`):

```html
<script src="valur-charts.print.js"></script>
<script>
    window.inkFormatters.register('usdMillions', (value) => '$' + value / 1000000 + 'M');
</script>
```

`flatFill: true` on a series paints its area in one tone at `fillOpacity` from
the line to the baseline, as Highcharts' area charts do; without it the area
fades out toward the baseline.

## Matching the report's look

Colors and fonts come from `--ink-*` tokens, so a report sets them in its own
CSS, on the chart's element or any ancestor, after `tokens.css`:

```css
@font-face {
    font-family: 'Inter Variable';
    font-weight: 100 900;
    src: url('inter_variable.ttf') format('truetype');
}

[data-ink-chart] {
    --ink-text-muted: #121826;                  /* axis label color */
    --ink-mono: 'Inter Variable', sans-serif;   /* axis label font */
    --ink-grid: #E5E5E5;                        /* horizontal gridlines */
    --ink-period: transparent;                  /* hides the vertical lines at xTicks */
    --ink-baseline: #121826;                    /* the zero axis, with baseline: true */
}
```

Load the font from a file attached to the Gotenberg request, as reports already
do with their `.ttf` files, rather than from a URL. Padding on the
`[data-ink-chart]` element insets the plot inside its box.

## Getting the files at build time

Pin a release and download its files when the app is built, not when a PDF is
rendered. Loading the script from `raw.githubusercontent.com` does not work
(it is served as `text/plain` with `nosniff`, so Chromium refuses to run it),
and loading it from a CDN makes every PDF depend on an outside host.

In a Docker image, `ADD` each file with the checksum from the release's
`SHA256SUMS`, then collect static files:

```dockerfile
# syntax=docker/dockerfile:1.6
ADD --checksum=sha256:<valur-charts.print.js from SHA256SUMS> \
    https://github.com/valur-inc/valur-charts/releases/download/v0.2.0/valur-charts.print.js \
    /app/static/valur-charts/
ADD --checksum=sha256:<valur-charts.css from SHA256SUMS> \
    https://github.com/valur-inc/valur-charts/releases/download/v0.2.0/valur-charts.css \
    /app/static/valur-charts/
ADD --checksum=sha256:<tokens.css from SHA256SUMS> \
    https://github.com/valur-inc/valur-charts/releases/download/v0.2.0/tokens.css \
    /app/static/valur-charts/
RUN python manage.py collectstatic --noinput
```

A deploy that runs from a checkout instead of an image does the same with
`curl` before `collectstatic`:

```bash
cd static/valur-charts
base=https://github.com/valur-inc/valur-charts/releases/download/v0.2.0
for file in valur-charts.print.js valur-charts.css tokens.css SHA256SUMS; do
    curl -fsSLO "$base/$file"
done
sha256sum -c SHA256SUMS
```

To move to a new version, change the tag and the checksums together.

## How the files reach Chromium

Gotenberg's `/forms/chromium/convert/html` route prints an `index.html` sent in
the request. A relative `src` or `href` in that page resolves only to other
files sent in the same request, so attach the three chart files next to
`index.html`, as reports already do with their fonts and images:

```bash
curl -fsS http://gotenberg:3000/forms/chromium/convert/html \
    -F files=@index.html \
    -F files=@static/valur-charts/valur-charts.print.js \
    -F files=@static/valur-charts/valur-charts.css \
    -F files=@static/valur-charts/tokens.css \
    --form-string 'waitForExpression=window.inkChartsReady === true' \
    --form-string printBackground=true \
    --form-string failOnConsoleExceptions=true \
    -o report.pdf
```

From Python, add the same three files to the `files` list of the request, with
their bare file names, read from the collected static directory.

Where Gotenberg can reach the app's static host, the template can instead point
the `<script>` and `<link>` at absolute URLs from `{% static %}`. That costs a
network fetch on every PDF and makes the PDF depend on that host being up.

## Gotenberg form fields

| Field | Value | Why |
|---|---|---|
| `waitForExpression` | `window.inkChartsReady === true` | Print only after every chart is drawn |
| `printBackground` | `true` | Keep the page's own backgrounds; chart roots already set `print-color-adjust: exact` |
| `failOnConsoleExceptions` | `true` | Fail the PDF when a chart fails |

When a chart fails (a missing config element, bad JSON, an unknown `type` or
formatter, an error while mounting), the other charts still mount, the message
naming the chart's id goes to `window.inkChartsErrors` and `console.error`,
`window.inkChartsReady` is still set, and the script throws one error. With
`failOnConsoleExceptions=true` Gotenberg answers 409 and its body names the
chart, for example `crut-projection: Unknown formatter "nope"`. Without that
field you get a PDF with an empty chart.

If the script never loads (a missing attachment or a wrong file name), the flag
is never set: Gotenberg waits until its API timeout (30 seconds by default) and
answers 503.

## Limits

- Slots (`legend-extra`) and events (the column chart's `select`) do not exist
  in the print bundle.
- `percent` takes values in percent units: pass `12` for 12%, not `0.12`.
- A static chart has no readout row, so it is 32px shorter than the same chart
  in the app. Size the box for the static height.
- Axis labels use `--ink-mono`. Gotenberg's image has none of the fonts that
  token names, so without the override above they print in its generic
  monospace, DejaVu Sans Mono.
- Label size and position and the gridline dash pattern have no token. Matching
  the CRUT one-pager's Highcharts chart took page CSS on the library's own
  classes (`.ink-chart__ylabel`, `.ink-chart__xlabel`, `.ink-chart__gridline`),
  which ties the page to those class names.
- Checked with PDF/A-1a on a report whose card has a blurred shadow: Chromium
  draws that whole card, chart included, as one image at about 300 dpi, with or
  without PDF/A. The gradient area fills, lines, labels and gridlines all
  survive in that image, in PyMuPDF and in Apple's PDF engine, but the chart's
  labels are not selectable text there.
