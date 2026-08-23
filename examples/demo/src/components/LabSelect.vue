<style scoped>
    .lab-select {
        display: flex;
        flex-direction: column;
        gap: 8px;
    }

    .lab-select__label {
        font-family: var(--ink-mono, monospace);
        font-size: 11px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--ink-text-muted, #85858d);
    }

    .lab-select select {
        width: 100%;
        padding: 5px 8px;
        border: 1px solid var(--ink-border, #ececf0);
        border-radius: 5px;
        background: var(--ink-surface, #fafafa);
        font-family: var(--ink-mono, monospace);
        font-size: 12px;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: var(--ink-text, #18181b);
        accent-color: var(--ink-indigo, #635bfe);
    }
</style>

<template>
    <div class="lab-select">
        <span class="lab-select__label">{{ label }}</span>
        <select
            :value="modelValue"
            @change="$emit('update:modelValue', $event.target.value)"
        >
            <option
                v-for="option in normalized"
                :key="option.value"
                :value="option.value"
            >
                {{ option.label }}
            </option>
        </select>
    </div>
</template>

<script>
    export default {
        name: 'lab-select',
        props: {
            label: {
                type: String,
                required: true,
            },
            /** Array of strings or of { value, label }. */
            options: {
                type: Array,
                required: true,
            },
            modelValue: {
                type: String,
                required: true,
            },
        },
        emits: ['update:modelValue'],
        computed: {
            normalized() {
                return this.options.map((option) => (
                    typeof option === 'string' ? { value: option, label: option } : option
                ));
            },
        },
    };
</script>
