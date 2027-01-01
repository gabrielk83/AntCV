import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

// WORKBENCH-001: third independent lib build, same shape as vite.panels.config.ts.
// The Workbench is an opt-in layout, so it stays out of the core bundle budget.
export default defineConfig({
  plugins: [
    react({
      jsxRuntime: 'classic',
    }),
  ],
  build: {
    outDir: resolve(__dirname, 'pwa'),
    emptyOutDir: false,
    cssCodeSplit: false,
    sourcemap: false,
    lib: {
      entry: resolve(__dirname, 'src/main-workbench.tsx'),
      name: 'AntcvWorkbenchBundle',
      formats: ['iife'],
      fileName: () => 'antcv-workbench.js',
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react-dom/client'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          'react-dom/client': 'ReactDOM',
        },
        assetFileNames: (asset) =>
          asset.name && asset.name.endsWith('.css')
            ? 'antcv-workbench.css'
            : 'assets/[name][extname]',
      },
    },
    minify: 'esbuild',
    target: 'es2020',
  },
});
