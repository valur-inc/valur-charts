<style scoped>
    .ink-stat {
        display: flex;
        flex-direction: column;
        gap: 5px;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
    }

    .ink-stat__name {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-family: var(--ink-mono, monospace);
        font-size: 12px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--ink-text-muted, #85858d);
    }

    .ink-stat__dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        flex: none;
    }

    .ink-stat__row {
        display: flex;
        align-items: baseline;
        gap: 12px;
    }

    .ink-stat__value {
        font-family: var(--ink-sans, sans-serif);
        font-variant-numeric: tabular-nums;
        font-size: 22px;
        font-weight: 600;
        color: var(--ink-text, #18181b);
    }

    .ink-stat__delta {
        font-family: var(--ink-mono, monospace);
        font-variant-numeric: tabular-nums;
        font-size: 13px;
        color: var(--ink-positive, #006300);
    }
</style>

<template>
    <div class="ink-stat">
        <span class="ink-stat__name">
            <i
                class="ink-stat__dot"
                :style="{ background: color }"
            />
            {{ name }}
        </span>
        <span class="ink-stat__row">
            <span class="ink-stat__value">{{ value }}</span>
            <span
                v-if="delta"
                class="ink-stat__delta"
            >
                {{ delta }}
            </span>
        </span>
    </div>
</template>

<script>
    /** Stat header for composite chart cards: series key dot, name, big value, delta. */
    export default {
        name: 'ink-stat',
        props: {
            name: {
                type: String,
                required: true,
            },
            value: {
                type: String,
                required: true,
            },
            color: {
                type: String,
                default: 'var(--ink-series-1, #18181b)',
            },
            delta: {
                type: String,
                default: '',
            },
            /** Print mode, accepted for parity with the charts; the stat has no motion. */
            static: {
                type: Boolean,
                default: false,
            },
        },
    };
</script>
