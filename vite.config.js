import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration with relative base (works on both root domains and GitHub Pages),
// LAN host exposure for mobile testing, and manual chunking for Three.js / R3F.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
  preview: {
    host: true,
    port: 4173,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'three-vendor': ['three', '@react-three/fiber', '@react-three/drei'],
          'motion-vendor': ['framer-motion'],
        },
      },
    },
  },
});
