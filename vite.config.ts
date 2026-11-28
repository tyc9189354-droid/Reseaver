import { defineConfig } from 'vite';
import fs from 'fs';

// https://vitejs.dev/config/
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    rollupOptions: {
      input: 'src/main.ts',
      output: {
        format: 'iife',
        name: 'Reseaver',
        entryFileNames: 'assets/reseaver.js',
      },
    },
  },
  plugins: [
    {
      name: 'sync-root-bundle',
      closeBundle() {
        if (fs.existsSync('dist/assets/reseaver.js')) {
          if (!fs.existsSync('assets')) fs.mkdirSync('assets', { recursive: true });
          fs.copyFileSync('dist/assets/reseaver.js', 'assets/reseaver.js');
        }
      },
    },
  ],
  server: {
    port: 3000,
  },
});
