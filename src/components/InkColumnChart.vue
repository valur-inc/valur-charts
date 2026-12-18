<style src="./inkChartBase.css"></style>

<style scoped>
    .ink-column__slots {
        position: absolute;
        inset: 0;
        display: flex;
    }

    .ink-column__slot {
        position: relative;
        flex: 1;
        min-width: 0;
        height: 100%;
        transition: opacity 0.12s ease;
    }

    .ink-column__slot--dim {
        opacity: 0.55;
    }

    .ink-column__seg {
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        width: min(var(--ink-bar-w, 76px), 78%);
        background-color: color-mix(in srgb, var(--seg) var(--ink-bar-tint, 100%), var(--ink-surface, #fafafa));
        border-top: 2px solid var(--seg);
        display: flex;
        align-items: center;
        justify-content: center;
        transform-origin: bottom;
        animation: ink-rise 0.55s cubic-bezier(0.2, 0.7, 0.3, 1) backwards;
        animation-delay: calc(var(--lvl, 0) * 70ms);
    }

    .ink-column__seg--cap {
        border-radius: 4px 4px 0 0;
    }

    .ink-column__seg--hatched {
        background-color: color-mix(in srgb, var(--seg) 7%, transparent);
        background-image: repeating-linear-gradient(
            135deg,
            color-mix(in srgb, var(--seg) 55%, transparent) 0,
            color-mix(in srgb, var(--seg) 55%, transparent) 1px,
            transparent 1px,
            transparent 5px
        );
        border-top: 2px solid color-mix(in srgb, var(--seg) 55%, transparent);
    }

    /* Texture fills over the tint: the ink-native way to tell series apart. */
    .ink-column__seg--pattern-lines {
        background-image: repeating-linear-gradient(
            135deg,
            color-mix(in srgb, var(--seg) 55%, transparent) 0,
            color-mix(in srgb, var(--seg) 55%, transparent) 1px,
            transparent 1px,
            transparent 5px
        );
    }

    .ink-column__seg--pattern-lines-flip {
        background-image: repeating-linear-gradient(
            45deg,
            color-mix(in srgb, var(--seg) 55%, transparent) 0,
            color-mix(in srgb, var(--seg) 55%, transparent) 1px,
            transparent 1px,
            transparent 5px
        );
    }

    .ink-column__seg--pattern-horizontal {
        background-image: repeating-linear-gradient(
            0deg,
            color-mix(in srgb, var(--seg) 55%, transparent) 0,
            color-mix(in srgb, var(--seg) 55%, transparent) 1px,
            transparent 1px,
            transparent 5px
        );
    }

    .ink-column__seg--pattern-vertical {
        background-image: repeating-linear-gradient(
            90deg,
            color-mix(in srgb, var(--seg) 55%, transparent) 0,
            color-mix(in srgb, var(--seg) 55%, transparent) 1px,
            transparent 1px,
            transparent 5px
        );
    }

    .ink-column__seg--pattern-grid {
        background-image:
            repeating-linear-gradient(
                0deg,
                color-mix(in srgb, var(--seg) 45%, transparent) 0,
                color-mix(in srgb, var(--seg) 45%, transparent) 1px,
                transparent 1px,
                transparent 6px
            ),
            repeating-linear-gradient(
                90deg,
                color-mix(in srgb, var(--seg) 45%, transparent) 0,
                color-mix(in srgb, var(--seg) 45%, transparent) 1px,
                transparent 1px,
                transparent 6px
            );
    }

    .ink-column__seg--pattern-dots {
        background-image: radial-gradient(
            color-mix(in srgb, var(--seg) 62%, transparent) 1.1px,
            transparent 1.1px
        );
        background-size: 6px 6px;
    }

    .ink-column__seg--pattern-cross {
        background-image:
            repeating-linear-gradient(
                45deg,
                color-mix(in srgb, var(--seg) 45%, transparent) 0,
                color-mix(in srgb, var(--seg) 45%, transparent) 1px,
                transparent 1px,
                transparent 6px
            ),
            repeating-linear-gradient(
                135deg,
                color-mix(in srgb, var(--seg) 45%, transparent) 0,
                color-mix(in srgb, var(--seg) 45%, transparent) 1px,
                transparent 1px,
                transparent 6px
            );
    }

    /* Legend/readout key for patterned series: a tiny swatch of the fill. */
    .ink-column__pattern-key {
        width: 11px;
        height: 11px;
        border-radius: 2px;
        flex: none;
        border: 1px solid var(--seg);
        background-color: color-mix(in srgb, var(--seg) var(--ink-bar-tint, 16%), var(--ink-surface, #fafafa));
    }

    /* Chip keeps the text legible over tints and hatch patterns. */
    .ink-column__seg-label {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1px;
        padding: 3px 8px;
        border-radius: 5px;
        background: color-mix(in srgb, var(--ink-surface, #fafafa) 82%, transparent);
        animation: ink-col-fade 0.4s ease-out backwards;
        animation-delay: calc(var(--lvl, 0) * 70ms + 350ms);
    }

    .ink-column__seg-value {
        font-family: var(--ink-mono, monospace);
        font-variant-numeric: tabular-nums;
        font-size: 12px;
        color: var(--ink-text, #18181b);
        white-space: nowrap;
    }

    .ink-column__seg-name {
        font-family: var(--ink-mono, monospace);
        font-size: 10px;
        letter-spacing: 0.07em;
        text-transform: uppercase;
        color: var(--ink-text-muted, #85858d);
        white-space: nowrap;
    }

    .ink-column__bar-label {
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        font-family: var(--ink-mono, monospace);
        font-variant-numeric: tabular-nums;
        font-size: 13px;
        color: var(--ink-text, #18181b);
        white-space: nowrap;
        animation: ink-col-fade 0.4s ease-out 0.45s backwards;
    }

    @keyframes ink-rise {
        from {
            transform: translateX(-50%) scaleY(0);
        }
    }

    @keyframes ink-col-fade {
        from {
            opacity: 0;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .ink-column__seg,
        .ink-column__seg-label,
        .ink-column__bar-label,
        .ink-column__side-label,
        .ink-column__bracket {
            animation: none;
        }
    }

    .ink-chart--static .ink-column__seg,
    .ink-chart--static .ink-column__seg-label,
    .ink-chart--static .ink-column__bar-label,
    .ink-chart--static .ink-column__side-label,
    .ink-chart--static .ink-column__bracket {
        animation: none;
    }

    .ink-chart--static .ink-column__slot {
        transition: none;
    }

    /* Segment names annotated beside the bar (legend-free scenario columns). */
    .ink-column__side-label {
        position: absolute;
        transform: translateY(50%);
        width: max-content;
        max-width: 108px;
        line-height: 1.4;
        padding: 1px 5px;
        border-radius: 4px;
        background: color-mix(in srgb, var(--ink-surface, #fafafa) 86%, transparent);
        font-family: var(--ink-mono, monospace);
        font-size: 11px;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        text-align: right;
        color: var(--ink-text-muted, #85858d);
        animation: ink-col-fade 0.4s ease-out 0.45s backwards;
    }

    /* Right-side bracket summing the whole bar. */
    .ink-column__bracket {
        position: absolute;
        bottom: 0;
        width: 7px;
        border-right: 1px solid var(--ink-grid-zero, #d4d4d9);
        z-index: 3;
        animation: ink-col-fade 0.4s ease-out 0.5s backwards;
    }

    .ink-column__bracket::before,
    .ink-column__bracket::after {
        content: '';
        position: absolute;
        right: 0;
        width: 7px;
        height: 1px;
        background: var(--ink-grid-zero, #d4d4d9);
    }

    .ink-column__bracket::before {
        top: 0;
    }

    .ink-column__bracket::after {
        bottom: 0;
    }

    .ink-column__bracket-label {
        position: absolute;
        left: 15px;
        top: 50%;
        transform: translateY(-50%);
        display: flex;
        flex-direction: column;
        gap: 2px;
        padding: 2px 6px;
        border-radius: 4px;
        background: color-mix(in srgb, var(--ink-surface, #fafafa) 86%, transparent);
    }

    .ink-column__bracket-caption {
        font-family: var(--ink-mono, monospace);
        font-size: 10px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--ink-text-muted, #85858d);
        white-space: nowrap;
    }

    .ink-column__bracket-value {
        font-family: var(--ink-mono, monospace);
        font-variant-numeric: tabular-nums;
        font-size: 12.5px;
        color: var(--ink-text, #18181b);
        white-space: nowrap;
    }

    .ink-column__axis {
        display: flex;
    }

    .ink-column__xcell {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        padding-top: 16px;
    }

    .ink-column__xlabel {
        max-width: 100%;
        font-family: var(--ink-mono, monospace);
        font-size: 12.5px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--ink-text-muted, #85858d);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    /* Dense categorical axes (many time buckets) get smaller labels. */
    .ink-column__xlabel--compact {
        font-size: 10px;
        letter-spacing: 0.02em;
    }

    /* Big takeaway under a column, like "your gain" in equity calculators. */
    .ink-column__footer-value {
        margin-top: 2px;
        font-size: 16px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        color: var(--ink-text, #18181b);
    }

    .ink-column__footer-caption {
        font-family: var(--ink-mono, monospace);
        font-size: 10.5px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--ink-text-muted, #85858d);
    }
</style>

<template>
    <figure
        :aria-label="title || null"
        class="ink-chart"
        :class="{ 'ink-chart--static': static }"
        :style="{
            '--ink-plot-height': height + 'px',
            '--ink-bar-w': barWidth + 'px',
            '--ink-bar-tint': tint + '%',
        }"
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
                    <span class="ink-chart__readout-x">{{ reading.label }}</span>
                    <span
                        v-for="entry in reading.entries"
                        :key="entry.key"
                        class="ink-chart__readout-item"
                    >
                        <i
                            v-if="entry.hatched"
                            class="ink-chart__hatch-key"
                            :style="{ '--key-color': entry.color }"
                        />
                        <i
                            v-else-if="entry.pattern"
                            class="ink-column__pattern-key"
                            :class="patternClass(entry)"
                            :style="{ '--seg': entry.color }"
                        />
                        <i
                            v-else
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
                        :style="selectable && !static ? { cursor: 'pointer' } : null"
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
                        <div class="ink-column__slots">
                            <div
                                v-for="(cat, index) in cats"
                                :key="cat.key"
                                class="ink-column__slot"
                                :class="{ 'ink-column__slot--dim': isDimmed(index) }"
                            >
                                <div
                                    v-for="seg in cat.segments"
                                    :key="seg.key"
                                    class="ink-column__seg"
                                    :class="[{
                                        'ink-column__seg--cap': seg.cap,
                                        'ink-column__seg--hatched': seg.hatched,
                                    }, patternClass(seg)]"
                                    :style="{
                                        '--seg': seg.color,
                                        '--lvl': seg.level,
                                        bottom: 'calc(' + seg.bottomPct + '% + ' + seg.gapPx + 'px)',
                                        height: seg.heightPct + '%',
                                    }"
                                >
                                    <span
                                        v-if="seg.labelVisible"
                                        class="ink-column__seg-label"
                                    >
                                        <span class="ink-column__seg-value">{{ seg.label }}</span>
                                        <span
                                            v-if="seg.nameVisible"
                                            class="ink-column__seg-name"
                                        >
                                            {{ seg.name }}
                                        </span>
                                    </span>
                                </div>
                                <span
                                    v-if="cat.topLabel"
                                    class="ink-column__bar-label"
                                    :style="{ bottom: 'calc(' + cat.totalPct + '% + ' + (cat.gapTotalPx + 8) + 'px)' }"
                                >
                                    {{ cat.topLabel }}
                                </span>
                                <template v-if="sideLabels">
                                    <span
                                        v-for="seg in cat.segments"
                                        v-show="seg.sideVisible"
                                        :key="'side-' + seg.key"
                                        class="ink-column__side-label"
                                        :style="{
                                            right: sideOffset,
                                            bottom: 'calc(' + seg.centerPct + '% + ' + seg.gapPx + 'px)',
                                        }"
                                    >
                                        {{ seg.name }}
                                    </span>
                                </template>
                                <div
                                    v-if="totals && cat.totalPct"
                                    class="ink-column__bracket"
                                    :style="{
                                        left: bracketOffset,
                                        height: 'calc(' + cat.totalPct + '% + ' + cat.gapTotalPx + 'px)',
                                    }"
                                >
                                    <span class="ink-column__bracket-label">
                                        <span
                                            v-if="totalsCaption"
                                            class="ink-column__bracket-caption"
                                        >
                                            {{ totalsCaption }}
                                        </span>
                                        <span class="ink-column__bracket-value">{{ yFormat(cat.totalValue) }}</span>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div
                        class="ink-chart__axis-x ink-column__axis"
                        :style="hasFooters ? { height: '96px' } : null"
                    >
                        <span
                            v-for="cat in cats"
                            :key="'xlabel-' + cat.key"
                            class="ink-column__xcell"
                        >
                            <span
                                class="ink-column__xlabel"
                                :class="{ 'ink-column__xlabel--compact': categories.length > 8 }"
                            >
                                {{ cat.label }}
                            </span>
                            <template v-if="cat.footer">
                                <span class="ink-column__footer-value">{{ cat.footer.value }}</span>
                                <span class="ink-column__footer-caption">{{ cat.footer.caption }}</span>
                            </template>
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
                    v-if="item.hatched"
                    class="ink-chart__hatch-key"
                    :style="{ '--key-color': item.color }"
                />
                <i
                    v-else-if="item.pattern"
                    class="ink-column__pattern-key"
                    :class="patternClass(item)"
                    :style="{ '--seg': item.color }"
                />
                <i
                    v-else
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
                    <th scope="col">Category</th>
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
                    v-for="(cat, index) in categories"
                    :key="'tr-' + cat.key"
                >
                    <th scope="row">
                        {{ cat.label }}
                    </th>
                    <td
                        v-for="item in series"
                        :key="'td-' + item.key + cat.key"
                    >
                        {{ item.data[index] === undefined ? '' : yFormat(item.data[index]) }}
                    </td>
                </tr>
            </tbody>
        </table>
    </figure>
</template>

<script>
    import { niceTicks } from '../lib/scales.js';

    /**
     * Minimal ink-style column chart: simple bars (one series, optional per-category
     * colors) or stacked segments (several series, bottom-up in series order).
     * Bars are plain HTML divs: a soft tint of the series color with a solid
     * 2px data-edge on top, 2px gaps between stacked segments, and a hatched
     * texture variant for "tax / loss" style segments. Direct labels render
     * inside segments tall enough to hold them; the hover readout and the
     * hidden table carry every value regardless.
     */
    export default {
        name: 'ink-column-chart',
        props: {
            title: {
                type: String,
                default: '',
            },
            /** [{ key, label, color? }] - color applies when there is one series. */
            categories: {
                type: Array,
                required: true,
            },
            /** [{ key, name, color, hatched, data: [number per category] }] */
            series: {
                type: Array,
                required: true,
            },
            yFormat: {
                type: Function,
                default: (value) => value.toLocaleString('en-US'),
            },
            /** Optional compact formatter for axis labels ($5M); yFormat otherwise. */
            axisFormat: {
                type: Function,
                default: null,
            },
            /** Direct value labels on/inside bars. */
            labels: {
                type: Boolean,
                default: true,
            },
            /**
             * Bar width cap in px (bars never exceed 78% of their slot). Widen it
             * when inside labels need the room, e.g. 150 for full dollar chips.
             */
            barWidth: {
                type: Number,
                default: 76,
            },
            /**
             * Annotate segment names beside the bar (left), equity-calculator
             * style. Replaces the legend and the in-chip names; works best with
             * one or two wide-spaced categories.
             */
            sideLabels: {
                type: Boolean,
                default: false,
            },
            /** Right-side bracket per bar summing the stack, labeled via yFormat. */
            totals: {
                type: Boolean,
                default: false,
            },
            /** Small caption above the bracket value, e.g. "Estate". */
            totalsCaption: {
                type: String,
                default: '',
            },
            /** Emphasize the $0 gridline as a solid axis baseline. */
            baseline: {
                type: Boolean,
                default: false,
            },
            height: {
                type: Number,
                default: 320,
            },
            yTickTarget: {
                type: Number,
                default: 6,
            },
            /** Drop the card chrome so a composite card can supply its own. */
            bare: {
                type: Boolean,
                default: false,
            },
            /**
             * Click a bar to select its category: the other bars fade and a
             * `select` event fires with { index, key, label } (null on deselect),
             * so the surrounding view can filter on the selection.
             */
            selectable: {
                type: Boolean,
                default: false,
            },
            /**
             * Print mode: draws fully on mount with no animation, and skips the
             * readout, hover dimming and selection.
             */
            static: {
                type: Boolean,
                default: false,
            },
            /**
             * Percent of the series color in segment fills. The default 16 gives
             * the soft ink-style tint (pair it with per-series `pattern` to
             * tell series apart); 100 gives solid bars. Hatched segments are
             * unaffected.
             */
            tint: {
                type: Number,
                default: 16,
            },
        },
        emits: ['select'],
        data() {
            return {
                readingIndex: null,
                selectedIndex: null,
            };
        },
        computed: {
            singleSeries() {
                return this.series.length === 1;
            },
            stackTotals() {
                return this.categories.map((cat, index) => this.series.reduce(
                    (sum, item) => sum + (item.data[index] || 0),
                    0,
                ));
            },
            yTicksArr() {
                return niceTicks(0, Math.max(...this.stackTotals, 1), this.yTickTarget);
            },
            domainTop() {
                return this.yTicksArr[this.yTicksArr.length - 1];
            },
            gridlines() {
                const format = this.axisFormat || this.yFormat;
                return this.yTicksArr.map((value) => ({
                    value,
                    top: this.round(100 - (value / this.domainTop) * 100),
                    zero: value === 0,
                    label: format(value),
                })).reverse();
            },
            cats() {
                return this.categories.map((cat, index) => {
                    const segments = [];
                    let bottomPct = 0;
                    let level = 0;
                    for (const item of this.series) {
                        const value = item.data[index] || 0;
                        if (value <= 0) {
                            continue;
                        }
                        const heightPct = (value / this.domainTop) * 100;
                        segments.push({
                            key: `${cat.key}-${item.key}`,
                            color: this.segColor(item, cat),
                            hatched: Boolean(item.hatched),
                            pattern: item.pattern || null,
                            bottomPct: this.round(bottomPct),
                            heightPct: this.round(heightPct),
                            centerPct: this.round(bottomPct + heightPct / 2),
                            gapPx: level * 2,
                            level,
                            cap: false,
                            label: this.yFormat(value),
                            name: item.name,
                            labelVisible: this.labels && !this.singleSeries && heightPct >= 8,
                            nameVisible: heightPct >= 16 && !this.sideLabels,
                            sideVisible: heightPct >= 4.5,
                        });
                        bottomPct += heightPct;
                        level += 1;
                    }
                    if (segments.length) {
                        segments[segments.length - 1].cap = true;
                    }
                    return {
                        key: cat.key,
                        label: cat.label,
                        footer: cat.footer || null,
                        segments,
                        totalPct: this.round(bottomPct),
                        totalValue: this.stackTotals[index],
                        gapTotalPx: Math.max(0, level - 1) * 2,
                        topLabel: this.labels && this.singleSeries && segments.length
                            ? this.yFormat(this.stackTotals[index])
                            : null,
                    };
                });
            },
            reading() {
                if (this.readingIndex === null || !this.categories.length) {
                    return null;
                }
                const index = this.readingIndex;
                const cat = this.categories[index];
                const entries = [];
                for (const item of this.series) {
                    const value = item.data[index];
                    if (value === undefined) {
                        continue;
                    }
                    entries.push({
                        key: item.key,
                        color: this.segColor(item, cat),
                        hatched: Boolean(item.hatched),
                        pattern: item.pattern || null,
                        text: this.yFormat(value),
                    });
                }
                return { label: cat.label, entries };
            },
            sideOffset() {
                return `calc(50% + ${this.barWidth / 2 + 14}px)`;
            },
            bracketOffset() {
                return `calc(50% + ${this.barWidth / 2 + 12}px)`;
            },
            hasFooters() {
                return this.categories.some((cat) => cat.footer);
            },
            legendItems() {
                if (this.sideLabels) {
                    return [];
                }
                return this.series
                    .filter((item) => !item.legendHidden)
                    .map((item) => ({
                        key: item.key,
                        name: item.name,
                        color: item.color || 'var(--ink-series-1, #18181b)',
                        hatched: Boolean(item.hatched),
                        pattern: item.pattern || null,
                    }));
            },
            plotListeners() {
                if (this.static) {
                    return {};
                }
                return {
                    click: this.onClick,
                    keydown: this.onKeydown,
                    pointerdown: this.onPointerMove,
                    pointerleave: this.onPointerLeave,
                    pointermove: this.onPointerMove,
                };
            },
        },
        methods: {
            round(value) {
                return Math.round(value * 100) / 100;
            },
            isDimmed(index) {
                if (this.static) {
                    return false;
                }
                if (this.selectedIndex !== null) {
                    return index !== this.selectedIndex;
                }
                return this.readingIndex !== null && this.readingIndex !== index;
            },
            indexAt(clientX) {
                const rect = this.$refs.plot.getBoundingClientRect();
                if (!rect.width) {
                    return null;
                }
                const t = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
                return Math.min(this.categories.length - 1, Math.floor(t * this.categories.length));
            },
            toggleSelection(index) {
                if (index === null) {
                    return;
                }
                this.selectedIndex = this.selectedIndex === index ? null : index;
                const cat = this.selectedIndex === null ? null : this.categories[this.selectedIndex];
                this.$emit('select', cat ? { index: this.selectedIndex, key: cat.key, label: cat.label } : null);
            },
            onClick(event) {
                if (!this.selectable) {
                    return;
                }
                this.toggleSelection(this.indexAt(event.clientX));
            },
            segColor(item, cat) {
                if (this.singleSeries && cat.color) {
                    return cat.color;
                }
                return item.color || 'var(--ink-series-1, #18181b)';
            },
            patternClass(entry) {
                if (!entry.pattern || entry.hatched) {
                    return '';
                }
                return `ink-column__seg--pattern-${entry.pattern}`;
            },
            onPointerMove(event) {
                this.readingIndex = this.indexAt(event.clientX);
            },
            onPointerLeave() {
                this.readingIndex = null;
            },
            onKeydown(event) {
                const last = this.categories.length - 1;
                if (this.selectable && (event.key === 'Enter' || event.key === ' ')) {
                    event.preventDefault();
                    this.toggleSelection(this.readingIndex === null ? last : this.readingIndex);
                    return;
                }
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
