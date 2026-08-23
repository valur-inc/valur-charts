<style scoped>
    .lab-ctl {
        display: flex;
        align-items: center;
        gap: 8px;
        font-family: var(--ink-mono, monospace);
        font-size: 12px;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: var(--ink-text, #18181b);
        cursor: pointer;
        user-select: none;
    }

    .lab-ctl input {
        accent-color: var(--ink-indigo, #635bfe);
        margin: 0;
    }
</style>

<template>
    <label class="lab-ctl">
        <input
            :checked="modelValue"
            type="checkbox"
            @change="$emit('update:modelValue', $event.target.checked)"
        >
        {{ label }}
    </label>
</template>

<script>
    export default {
        name: 'lab-toggle',
        props: {
            label: {
                type: String,
                required: true,
            },
            modelValue: {
                type: Boolean,
                required: true,
            },
        },
        emits: ['update:modelValue'],
    };
</script>
