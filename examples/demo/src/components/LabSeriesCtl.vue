<style scoped>
    .lab-series {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 10px;
        border: 1px solid var(--ink-border, #ececf0);
        border-radius: 6px;
    }

    .lab-series__name {
        font-family: var(--ink-mono, monospace);
        font-size: 11px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--ink-text, #18181b);
    }
</style>

<template>
    <div class="lab-series">
        <span class="lab-series__name">{{ name }}</span>
        <lab-select
            v-if="color !== null"
            label="Color"
            :model-value="color"
            :options="colorOptions"
            @update:model-value="$emit('update:color', $event)"
        />
        <lab-select
            v-if="pattern !== null"
            label="Pattern"
            :model-value="pattern"
            :options="patternOptions"
            @update:model-value="$emit('update:pattern', $event)"
        />
        <lab-toggle
            v-if="fill !== null"
            label="Area fill"
            :model-value="fill"
            @update:model-value="$emit('update:fill', $event)"
        />
    </div>
</template>

<script>
    import LabSelect from './LabSelect.vue';
    import LabToggle from './LabToggle.vue';

    /** Per-series controls: color, optional pattern, optional area-fill toggle. */
    export default {
        name: 'lab-series-ctl',
        components: {
            LabSelect,
            LabToggle,
        },
        props: {
            name: {
                type: String,
                required: true,
            },
            colorOptions: {
                type: Array,
                required: true,
            },
            patternOptions: {
                type: Array,
                default: () => [],
            },
            color: {
                type: String,
                default: null,
            },
            pattern: {
                type: String,
                default: null,
            },
            fill: {
                type: Boolean,
                default: null,
            },
        },
        emits: ['update:color', 'update:pattern', 'update:fill'],
    };
</script>
