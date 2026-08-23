<style scoped>
    .lab-radio {
        display: flex;
        flex-direction: column;
        gap: 8px;
    }

    .lab-radio__item {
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

    .lab-radio__item input {
        accent-color: var(--ink-indigo, #635bfe);
        margin: 0;
    }
</style>

<template>
    <div class="lab-radio">
        <label
            v-for="option in normalized"
            :key="option.value"
            class="lab-radio__item"
        >
            <input
                :checked="modelValue === option.value"
                :name="name"
                type="radio"
                :value="option.value"
                @change="$emit('update:modelValue', option.value)"
            >
            {{ option.label }}
        </label>
    </div>
</template>

<script>
    export default {
        name: 'lab-radio',
        props: {
            name: {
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
