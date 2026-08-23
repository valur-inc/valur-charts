<style scoped>
    .lab-range {
        display: flex;
        flex-direction: column;
        gap: 8px;
    }

    .lab-range__label {
        font-family: var(--ink-mono, monospace);
        font-size: 11px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--ink-text-muted, #85858d);
    }

    .lab-range input {
        width: 100%;
        accent-color: var(--ink-indigo, #635bfe);
    }
</style>

<template>
    <div class="lab-range">
        <span class="lab-range__label">{{ label }} · {{ display }}</span>
        <input
            :max="max"
            :min="min"
            :step="step"
            type="range"
            :value="modelValue"
            @input="$emit('update:modelValue', Number($event.target.value))"
        >
    </div>
</template>

<script>
    export default {
        name: 'lab-range',
        props: {
            label: {
                type: String,
                required: true,
            },
            modelValue: {
                type: Number,
                required: true,
            },
            min: {
                type: Number,
                required: true,
            },
            max: {
                type: Number,
                required: true,
            },
            step: {
                type: Number,
                default: 1,
            },
            unit: {
                type: String,
                default: '',
            },
            decimals: {
                type: Number,
                default: 0,
            },
        },
        emits: ['update:modelValue'],
        computed: {
            display() {
                return `${this.modelValue.toFixed(this.decimals)}${this.unit}`;
            },
        },
    };
</script>
