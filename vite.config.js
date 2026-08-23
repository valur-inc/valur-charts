import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// Library build. The example app in examples/demo has its own config.
export default defineConfig({
    plugins: [vue()],
    build: {
        lib: {
            entry: resolve(import.meta.dirname, 'src/index.js'),
            name: 'ValurCharts',
            formats: ['es'],
            fileName: 'valur-charts',
            cssFileName: 'valur-charts',
        },
        cssCodeSplit: false,
        rollupOptions: {
            external: ['vue'],
            output: {
                globals: { vue: 'Vue' },
            },
        },
    },
});
