<style scoped>
    .lab-config {
        margin-top: 14px;
        border-top: 1px solid var(--ink-border, #ececf0);
        padding-top: 10px;
    }

    .lab-config__bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
    }

    .lab-config__btn {
        border: 0;
        padding: 2px 0;
        background: none;
        cursor: pointer;
        font-family: var(--ink-mono, monospace);
        font-size: 11px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--ink-text-muted, #85858d);
    }

    .lab-config__btn:hover {
        color: var(--ink-text, #18181b);
    }

    .lab-config pre {
        margin: 10px 0 4px;
        padding: 14px 16px;
        border: 1px solid var(--ink-border, #ececf0);
        border-radius: 6px;
        background: color-mix(in srgb, var(--ink-text, #18181b) 3%, transparent);
        font-family: var(--ink-mono, monospace);
        font-size: 11.5px;
        line-height: 1.55;
        color: var(--ink-text, #18181b);
        overflow: auto;
        max-height: 340px;
    }
</style>

<template>
    <div class="lab-config">
        <div class="lab-config__bar">
            <button
                class="lab-config__btn"
                type="button"
                @click="open = !open"
            >
                {{ open ? '- config' : '+ config' }}
            </button>
            <button
                v-if="open"
                class="lab-config__btn"
                type="button"
                @click="copy"
            >
                {{ copied ? 'copied' : 'copy' }}
            </button>
        </div>
        <pre v-if="open">{{ json }}</pre>
    </div>
</template>

<script>
    /**
     * Collapsible view of the exact props object a demo chart is rendered with.
     * Functions show as their name, long point arrays as "[N points]", so the
     * JSON stays readable and the shape is copy-pasteable into app code.
     */
    function serialize(value) {
        if (typeof value === 'function') {
            return `${value.name || 'fn'}()`;
        }
        if (Array.isArray(value)) {
            const isPoints = value.length > 12
                && value.every((item) => item && typeof item === 'object' && 'x' in item && 'y' in item);
            if (isPoints) {
                return `[${value.length} points]`;
            }
            return value.map(serialize);
        }
        if (value && typeof value === 'object') {
            return Object.fromEntries(Object.entries(value).map(([key, val]) => [key, serialize(val)]));
        }
        return value;
    }

    export default {
        name: 'lab-config',
        props: {
            config: {
                type: Object,
                required: true,
            },
        },
        data() {
            return {
                open: false,
                copied: false,
            };
        },
        computed: {
            json() {
                return JSON.stringify(serialize(this.config), null, 2);
            },
        },
        methods: {
            async copy() {
                await navigator.clipboard.writeText(this.json);
                this.copied = true;
                setTimeout(() => {
                    this.copied = false;
                }, 1200);
            },
        },
    };
</script>
