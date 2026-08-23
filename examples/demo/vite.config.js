import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

const root = resolve(import.meta.dirname, '../..');

// The example consumes the library through its public entry via aliases, so
// snippets here are exactly what an app using the built package would write.
export default defineConfig({
    plugins: [vue()],
    resolve: {
        alias: [
            { find: 'valur-charts/tokens.css', replacement: resolve(root, 'src/styles/tokens.css') },
            { find: 'valur-charts', replacement: resolve(root, 'src/index.js') },
        ],
    },
});
