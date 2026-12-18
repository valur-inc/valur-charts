import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// Print bundle: one IIFE with Vue inside, for pages printed by headless Chromium.
export default defineConfig({
    plugins: [vue()],
    define: {
        'process.env.NODE_ENV': '"production"',
        __VUE_OPTIONS_API__: true,
        __VUE_PROD_DEVTOOLS__: false,
        __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false,
    },
    build: {
        lib: {
            entry: resolve(import.meta.dirname, 'src/print.js'),
            name: 'ValurChartsPrint',
            formats: ['iife'],
            fileName: () => 'valur-charts.print.js',
            cssFileName: 'valur-charts',
        },
        emptyOutDir: false,
        cssCodeSplit: false,
    },
});
