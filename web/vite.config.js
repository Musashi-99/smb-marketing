import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: process.env.VERCEL ? 'dist' : '../dist', emptyOutDir: true, chunkSizeWarningLimit: 900,
    rollupOptions: { output: { manualChunks: { three: ['three'], motion: ['framer-motion'] } } },
  },
});
