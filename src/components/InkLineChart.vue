<style src="./inkChartBase.css"></style>

<style scoped>
    /* Lines + areas reveal left to right on mount (clip, not dash tricks). */
    .ink-chart__lines,
    .ink-chart__trail-lines {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        display: block;
        overflow: visible;
        animation: ink-reveal 1.1s cubic-bezier(0.25, 0.6, 0.3, 1) backwards;
    }

    .ink-chart__line {
        fill: none;
        stroke-width: var(--ink-stroke-w, 2px);
        stroke-linejoin: round;
        stroke-linecap: round;
    }

    .ink-chart__line--glow {
        filter: var(--ink-glow, none);
    }

    .ink-chart__line--dashed {
        stroke-dasharray: 12 13;
        stroke-linecap: butt;
    }

    .ink-chart__area {
        stroke: none;
    }

    .ink-chart__trail {
        position: absolute;
        inset: 0;
        pointer-events: none;
    }

    /* Always-on markers for sparse series (points: true). */
    .ink-chart__point {
        position: absolute;
        width: 7px;
        height: 7px;
        border-radius: 50%;
        transform: translate(-50%, -50%);
        box-shadow: 0 0 0 2px var(--ink-surface, #fafafa);
        pointer-events: none;
        animation: ink-fade 0.4s ease-out 0.75s backwards;
    }

    /* Latest-value emphasis: endpoint dot, optional pulse and value chip. */
    .ink-chart__end-dot {
        position: absolute;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        transform: translate(-50%, -50%);
        background: currentColor;
        box-shadow: 0 0 0 2px var(--ink-surface, #fafafa);
        pointer-events: none;
        animation: ink-fade 0.4s ease-out 0.75s backwards;
    }

    .ink-chart__end-dot--live::after {
        content: '';
        position: absolute;
        inset: -2px;
        border-radius: 50%;
        border: 1.5px solid currentColor;
        animation: ink-pulse 2.4s cubic-bezier(0.2, 0.6, 0.4, 1) 1.2s infinite;
    }

    .ink-chart__end-label {
        position: absolute;
        transform: translate(calc(-100% - 12px), -50%);
        padding: 2px 7px;
        border-radius: 4px;
        border: 1px solid var(--ink-border, #ececf0);
        background: color-mix(in srgb, var(--ink-surface, #fafafa) 85%, transparent);
        font-family: var(--ink-mono, monospace);
        font-variant-numeric: tabular-nums;
        font-size: 12px;
        color: var(--ink-text, #18181b);
        white-space: nowrap;
        pointer-events: none;
        animation: ink-fade 0.4s ease-out 0.75s backwards;
    }

    @keyframes ink-reveal {
        from {
            clip-path: inset(0 100% 0 0);
        }

        to {
            clip-path: inset(0 -3% 0 0);
        }
    }

    @keyframes ink-fade {
        from {
            opacity: 0;
        }
    }

    @keyframes ink-pulse {
        0% {
            transform: scale(0.5);
            opacity: 0.8;
        }

        70%,
        100% {
            transform: scale(2);
            opacity: 0;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .ink-chart__lines,
        .ink-chart__trail-lines,
        .ink-chart__point,
        .ink-chart__end-dot,
        .ink-chart__end-label {
            animation: none;
        }

        .ink-chart__end-dot--live::after {
            animation: none;
            opacity: 0;
        }
    }

    .ink-chart--static .ink-chart__lines,
    .ink-chart--static .ink-chart__trail-lines,
    .ink-chart--static .ink-chart__point,
    .ink-chart--static .ink-chart__end-dot,
    .ink-chart--static .ink-chart__end-label {
        animation: none;
    }

    .ink-chart--static .ink-chart__end-dot--live::after {
        animation: none;
        opacity: 0;
    }
</style>

<template>
    <figure
        :aria-label="title || null"
        class="ink-chart"
        :class="{ 'ink-chart--static': static }"
        :style="{ '--ink-plot-height': height + 'px', '--ink-stroke-w': strokeWidth + 'px' }"
    >
        <figcaption
            v-if="title"
            class="ink-chart__title"
        >
            {{ title }}
        </figcaption>
        <div
            aria-hidden="true"
            class="ink-chart__card"
            :class="{ 'ink-chart__card--bare': bare }"
        >
            <div
                v-if="!static"
                class="ink-chart__readout"
                :class="{ 'is-visible': reading }"
            >
                <template v-if="reading">
                    <span class="ink-chart__readout-x">{{ reading.xText }}</span>
                    <span
                        v-for="entry in reading.entries"
                        :key="entry.key"
                        class="ink-chart__readout-item"
                    >
                        <i
                            class="ink-chart__dot-key"
                            :style="{ background: entry.color }"
                        />
                        {{ entry.text }}
                    </span>
                </template>
            </div>
            <div class="ink-chart__frame">
                <div class="ink-chart__axis-y">
                    <span
                        v-for="grid in gridlines"
                        :key="'label-' + grid.value"
                        class="ink-chart__ylabel"
                        :style="{ top: grid.top + '%' }"
                    >
                        {{ grid.label }}
                    </span>
                </div>
                <div class="ink-chart__plot-col">
                    <div
                        ref="plot"
                        class="ink-chart__plot"
                        :tabindex="static ? null : 0"
                        v-on="plotListeners"
                    >
                        <div
                            v-for="grid in gridlines"
                            :key="'grid-' + grid.value"
                            class="ink-chart__gridline"
                            :class="{ 'ink-chart__gridline--baseline': grid.zero && baseline }"
                            :style="{ top: grid.top + '%' }"
                        />
                        <div
                            v-for="(band, index) in bandRects"
                            :key="'band-' + index"
                            class="ink-chart__band"
                            :style="{ left: band.left + '%', width: band.width + '%' }"
                        />
                        <div
                            v-for="tick in periodLines"
                            :key="'period-' + tick.value"
                            class="ink-chart__period"
                            :style="{ left: tick.left + '%' }"
                        />
                        <svg
                            class="ink-chart__lines"
                            focusable="false"
                            preserveAspectRatio="none"
                            viewBox="0 0 1000 1000"
                        >
                            <defs>
                                <linearGradient
                                    v-for="drawn in areaSeries"
                                    :id="chartUid + '-' + drawn.key"
                                    :key="'grad-' + drawn.key"
                                    :x1="drawn.band ? 0 : 0"
                                    :x2="drawn.band ? 1 : 0"
                                    :y1="drawn.band ? 1 : 0"
                                    :y2="drawn.band ? 0 : 1"
                                >
                                    <stop
                                        offset="0"
                                        :stop-opacity="drawn.stops[0]"
                                        :style="{ stopColor: drawn.color }"
                                    />
                                    <stop
                                        offset="1"
                                        :stop-opacity="drawn.stops[1]"
                                        :style="{ stopColor: drawn.color }"
                                    />
                                </linearGradient>
                            </defs>
                            <template
                                v-for="drawn in drawnSeries"
                                :key="drawn.key"
                            >
                                <path
                                    v-if="drawn.areaPath"
                                    class="ink-chart__area"
                                    :d="drawn.areaPath"
                                    :fill="'url(#' + chartUid + '-' + drawn.key + ')'"
                                />
                                <path
                                    v-if="drawn.linePath"
                                    class="ink-chart__line"
                                    :class="{
                                        'ink-chart__line--dashed': drawn.dashed,
                                        'ink-chart__line--glow': !drawn.trailed,
                                    }"
                                    :d="drawn.linePath"
                                    :stroke="drawn.trailed ? 'var(--ink-faded, #d4d4d8)' : drawn.color"
                                    :style="{ color: drawn.color }"
                                    vector-effect="non-scaling-stroke"
                                />
                            </template>
                        </svg>
                        <div
                            v-if="trailSeries.length"
                            class="ink-chart__trail"
                            :style="trailClipStyle"
                        >
                            <svg
                                class="ink-chart__trail-lines"
                                focusable="false"
                                preserveAspectRatio="none"
                                viewBox="0 0 1000 1000"
                            >
                                <path
                                    v-for="drawn in trailSeries"
                                    :key="'trail-' + drawn.key"
                                    class="ink-chart__line ink-chart__line--glow"
                                    :d="drawn.linePath"
                                    :stroke="drawn.color"
                                    :style="{ color: drawn.color }"
                                    vector-effect="non-scaling-stroke"
                                />
                            </svg>
                        </div>
                        <div
                            v-for="dot in pointDots"
                            :key="dot.key"
                            class="ink-chart__point"
                            :style="{ left: dot.left + '%', top: dot.top + '%', background: dot.color }"
                        />
                        <template
                            v-for="dot in endDots"
                            :key="dot.key"
                        >
                            <span
                                v-if="dot.text"
                                class="ink-chart__end-label"
                                :style="{ left: dot.left + '%', top: dot.top + '%' }"
                            >
                                {{ dot.text }}
                            </span>
                            <div
                                class="ink-chart__end-dot"
                                :class="{ 'ink-chart__end-dot--live': dot.live }"
                                :style="{ left: dot.left + '%', top: dot.top + '%', color: dot.color }"
                            />
                        </template>
                        <template v-if="reading && !static">
                            <div
                                class="ink-chart__reading"
                                :style="{ left: reading.leftPct + '%' }"
                            />
                            <div
                                v-for="entry in reading.entries"
                                :key="'dot-' + entry.key"
                                class="ink-chart__reading-dot"
                                :style="{ left: reading.leftPct + '%', top: entry.topPct + '%', background: entry.color }"
                            />
                        </template>
                    </div>
                    <div class="ink-chart__axis-x">
                        <span
                            v-for="tick in periodLines"
                            :key="'xlabel-' + tick.value"
                            class="ink-chart__xlabel"
                            :style="{ left: tick.left + '%' }"
                        >
                            {{ tick.label }}
                        </span>
                    </div>
                </div>
            </div>
        </div>
        <div
            v-if="legendItems.length >= 2"
            class="ink-chart__legend"
        >
            <span
                v-for="item in legendItems"
                :key="item.key"
                class="ink-chart__legend-item"
            >
                <i
                    class="ink-chart__dot-key"
                    :style="{ background: item.color }"
                />
                {{ item.name }}
            </span>
            <slot name="legend-extra" />
        </div>
        <table class="ink-chart__sr-table">
            <caption>{{ title }}</caption>
            <thead>
                <tr>
                    <th scope="col">X</th>
                    <th
                        v-for="item in series"
                        :key="'th-' + item.key"
                        scope="col"
                    >
                        {{ item.name }}
                    </th>
                </tr>
            </thead>
            <tbody>
                <tr
                    v-for="x in unionXs"
                    :key="'tr-' + x"
                >
                    <th scope="row">
                        {{ formatX(x) }}
                    </th>
                    <td
                        v-for="item in series"
                        :key="'td-' + item.key + x"
                    >
                        {{ tableCell(item.key, x) }}
                    </td>
                </tr>
            </tbody>
        </table>
    </figure>
</template>

<script>
    import { areaStops, niceTicks, nearestIndex, polyPath, smoothPath } from '../lib/scales.js';

    let uidCounter = 0;

    function nextUid() {
        uidCounter += 1;
        return uidCounter;
    }

    /**
     * Minimal ink-style line/area chart. Chart furniture (gridlines, period
     * markers, axes, legend, readout) is plain HTML positioned in percentages;
     * only the data lines are SVG, drawn in a fixed 0..1000 space and stretched
     * with preserveAspectRatio="none" + non-scaling strokes, so resizing needs
     * no JS. Lines draw themselves in on mount and glow softly in dark mode
     * (both token/media driven, disabled under prefers-reduced-motion).
     */
    export default {
        name: 'ink-line-chart',
        props: {
            title: {
                type: String,
                default: '',
            },
            /**
             * [{ key, name, data: [{ x, y }], color, smooth, area, fillTo,
             *    fillOpacity, flatFill, dashed, points, endLabel, live, legendHidden }]
             * `color` is any CSS color, typically a token like 'var(--ink-indigo)'.
             * `smooth` draws a curved line instead of straight segments.
             * `area` fills to the baseline; `fillTo: '<other key>'` fills the band
             * between this series and another one (the "delta" story). Both fade
             * vertically from `fillOpacity` to almost nothing; `flatFill` keeps
             * the whole fill at `fillOpacity` instead.
             * `points` renders always-on markers (off by default).
             * `endLabel` pins the latest value as a chip at the line's endpoint;
             * `live` adds a pulsing ring there.
             */
            series: {
                type: Array,
                required: true,
            },
            /** [{ value, label }] vertical period markers + x axis labels. */
            xTicks: {
                type: Array,
                default: () => [],
            },
            /** [{ from, to }] hatched x ranges (weekends, projections). */
            bands: {
                type: Array,
                default: () => [],
            },
            yFormat: {
                type: Function,
                default: (value) => value.toLocaleString('en-US'),
            },
            /** Optional compact formatter for axis labels ($6M); yFormat otherwise. */
            axisFormat: {
                type: Function,
                default: null,
            },
            /** Formats the x value shown in the hover readout and the table. */
            xFormat: {
                type: Function,
                default: (value) => String(value),
            },
            height: {
                type: Number,
                default: 360,
            },
            /** Line stroke width in px. */
            strokeWidth: {
                type: Number,
                default: 2,
            },
            yTickTarget: {
                type: Number,
                default: 6,
            },
            includeZero: {
                type: Boolean,
                default: true,
            },
            /** Emphasize the zero gridline as a solid axis baseline. */
            baseline: {
                type: Boolean,
                default: false,
            },
            /**
             * While hovering, solid lines keep their color up to the crosshair and
             * fade after it (dashed series are exempt). On by default.
             */
            hoverTrail: {
                type: Boolean,
                default: true,
            },
            /** Drop the card chrome so a composite card can supply its own. */
            bare: {
                type: Boolean,
                default: false,
            },
            /**
             * Print mode: draws fully on mount with no animation or pulse, and
             * skips the readout, crosshair and hover trail.
             */
            static: {
                type: Boolean,
                default: false,
            },
        },
        data() {
            return {
                readingIndex: null,
                chartUid: `ink-${nextUid()}`,
            };
        },
        computed: {
            xDomain() {
                let min = Infinity;
                let max = -Infinity;
                for (const item of this.series) {
                    for (const point of item.data) {
                        if (point.x < min) min = point.x;
                        if (point.x > max) max = point.x;
                    }
                }
                if (!Number.isFinite(min)) {
                    return [0, 1];
                }
                return max > min ? [min, max] : [min - 1, max + 1];
            },
            yTicksArr() {
                let min = Infinity;
                let max = -Infinity;
                for (const item of this.series) {
                    for (const point of item.data) {
                        if (point.y < min) min = point.y;
                        if (point.y > max) max = point.y;
                    }
                }
                if (this.includeZero) {
                    min = Math.min(min, 0);
                    max = Math.max(max, 0);
                }
                if (!Number.isFinite(min)) {
                    return niceTicks(0, 1, this.yTickTarget);
                }
                return niceTicks(min, max, this.yTickTarget);
            },
            yDomain() {
                return [this.yTicksArr[0], this.yTicksArr[this.yTicksArr.length - 1]];
            },
            unionXs() {
                const seen = new Set();
                for (const item of this.series) {
                    for (const point of item.data) {
                        seen.add(point.x);
                    }
                }
                return [...seen].sort((a, b) => a - b);
            },
            seriesMaps() {
                const maps = {};
                for (const item of this.series) {
                    maps[item.key] = new Map(item.data.map((point) => [point.x, point.y]));
                }
                return maps;
            },
            gridlines() {
                const format = this.axisFormat || this.yFormat;
                return this.yTicksArr.map((value) => ({
                    value,
                    top: this.round(100 - this.norm(value, this.yDomain) * 100),
                    zero: value === 0,
                    label: format(value),
                })).reverse();
            },
            periodLines() {
                return this.xTicks.map((tick) => ({
                    value: tick.value,
                    label: tick.label,
                    left: this.round(this.norm(tick.value, this.xDomain) * 100),
                }));
            },
            bandRects() {
                return this.bands.map((band) => {
                    const left = this.norm(band.from, this.xDomain) * 100;
                    const right = this.norm(band.to, this.xDomain) * 100;
                    return { left: this.round(left), width: this.round(right - left) };
                });
            },
            coordsMap() {
                const map = {};
                for (const item of this.series) {
                    map[item.key] = item.data.map((point) => [
                        this.round(this.norm(point.x, this.xDomain) * 1000),
                        this.round(1000 - this.norm(point.y, this.yDomain) * 1000),
                    ]);
                }
                return map;
            },
            drawnSeries() {
                const [y0, y1] = this.yDomain;
                const baseline = Math.min(Math.max(0, y0), y1);
                const baselineY = this.round(1000 - this.norm(baseline, this.yDomain) * 1000);
                return this.series.map((item) => {
                    const coords = this.coordsMap[item.key];
                    const build = item.smooth ? smoothPath : polyPath;
                    const linePath = coords.length > 1 ? build(coords, true) : null;
                    let areaPath = null;
                    let band = false;
                    const target = item.fillTo ? this.coordsMap[item.fillTo] : null;
                    if (linePath && target && target.length > 1) {
                        areaPath = linePath + build([...target].reverse(), false) + 'Z';
                        band = true;
                    } else if (item.area && linePath) {
                        areaPath = `${linePath}L${coords[coords.length - 1][0]},${baselineY}`
                            + `L${coords[0][0]},${baselineY}Z`;
                    }
                    const fillOpacity = item.fillOpacity === undefined
                        ? (band ? 0.34 : 0.18)
                        : item.fillOpacity;
                    return {
                        key: item.key,
                        color: item.color || 'var(--ink-series-1, #18181b)',
                        dashed: Boolean(item.dashed),
                        trailed: !item.dashed && this.hoverTrail && !this.static,
                        band,
                        stops: areaStops({ band, flat: Boolean(item.flatFill), fillOpacity }),
                        linePath,
                        areaPath,
                    };
                });
            },
            areaSeries() {
                return this.drawnSeries.filter((drawn) => drawn.areaPath);
            },
            trailSeries() {
                return this.drawnSeries.filter((drawn) => drawn.trailed && drawn.linePath);
            },
            trailClipStyle() {
                if (!this.reading) {
                    return {};
                }
                return { clipPath: `inset(0 ${this.round(100 - this.reading.leftPct)}% 0 0)` };
            },
            pointDots() {
                const dots = [];
                for (const item of this.series) {
                    if (!item.points) {
                        continue;
                    }
                    const color = item.color || 'var(--ink-series-1, #18181b)';
                    for (const point of item.data) {
                        dots.push({
                            key: `pt-${item.key}-${point.x}`,
                            color,
                            left: this.round(this.norm(point.x, this.xDomain) * 100),
                            top: this.round(100 - this.norm(point.y, this.yDomain) * 100),
                        });
                    }
                }
                return dots;
            },
            endDots() {
                const dots = [];
                for (const item of this.series) {
                    if ((!item.endLabel && !item.live) || !item.data.length) {
                        continue;
                    }
                    const point = item.data[item.data.length - 1];
                    dots.push({
                        key: `end-${item.key}`,
                        color: item.color || 'var(--ink-series-1, #18181b)',
                        live: Boolean(item.live),
                        text: item.endLabel ? this.yFormat(point.y) : null,
                        left: this.round(this.norm(point.x, this.xDomain) * 100),
                        top: this.round(100 - this.norm(point.y, this.yDomain) * 100),
                    });
                }
                return dots;
            },
            reading() {
                if (this.readingIndex === null || !this.unionXs.length) {
                    return null;
                }
                const x = this.unionXs[Math.min(this.readingIndex, this.unionXs.length - 1)];
                const entries = [];
                for (const item of this.series) {
                    const y = this.seriesMaps[item.key].get(x);
                    if (y === undefined) {
                        continue;
                    }
                    entries.push({
                        key: item.key,
                        name: item.name,
                        color: item.color || 'var(--ink-series-1, #18181b)',
                        text: this.yFormat(y),
                        topPct: this.round(100 - this.norm(y, this.yDomain) * 100),
                    });
                }
                return {
                    xText: this.xFormat(x),
                    leftPct: this.round(this.norm(x, this.xDomain) * 100),
                    entries,
                };
            },
            legendItems() {
                return this.series
                    .filter((item) => !item.legendHidden)
                    .map((item) => ({
                        key: item.key,
                        name: item.name,
                        color: item.color || 'var(--ink-series-1, #18181b)',
                    }));
            },
            plotListeners() {
                if (this.static) {
                    return {};
                }
                return {
                    keydown: this.onKeydown,
                    pointerdown: this.onPointerMove,
                    pointerleave: this.onPointerLeave,
                    pointermove: this.onPointerMove,
                };
            },
        },
        methods: {
            norm(value, [lo, hi]) {
                return (value - lo) / (hi - lo);
            },
            round(value) {
                return Math.round(value * 100) / 100;
            },
            formatX(x) {
                return this.xFormat(x);
            },
            tableCell(key, x) {
                const y = this.seriesMaps[key].get(x);
                return y === undefined ? '' : this.yFormat(y);
            },
            onPointerMove(event) {
                const rect = this.$refs.plot.getBoundingClientRect();
                if (!rect.width) {
                    return;
                }
                const t = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
                const [x0, x1] = this.xDomain;
                this.readingIndex = nearestIndex(this.unionXs, x0 + t * (x1 - x0));
            },
            onPointerLeave() {
                this.readingIndex = null;
            },
            onKeydown(event) {
                const last = this.unionXs.length - 1;
                if (event.key === 'Escape') {
                    this.readingIndex = null;
                    return;
                }
                if (event.key === 'Home' || event.key === 'End') {
                    event.preventDefault();
                    this.readingIndex = event.key === 'Home' ? 0 : last;
                    return;
                }
                const moves = {
                    ArrowLeft: -1,
                    ArrowRight: 1,
                };
                if (moves[event.key] === undefined) {
                    return;
                }
                event.preventDefault();
                const current = this.readingIndex === null ? last : this.readingIndex;
                this.readingIndex = Math.min(last, Math.max(0, current + moves[event.key]));
            },
        },
    };
</script>
