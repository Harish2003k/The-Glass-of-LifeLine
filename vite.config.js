import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Universal relative base path ensures flawless execution on GitHub Pages, Netlify, and Localhost
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false
  }
});
