import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './', // Relative base ensures assets load on any domain/subfolder
  build: {
    outDir: 'docs', // Output directly to /docs for 100% native GitHub Pages support
    assetsDir: 'assets',
    sourcemap: false,
    emptyOutDir: true
  }
});
