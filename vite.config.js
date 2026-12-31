import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration with clean manual chunking for Three.js / R3F
// so mobile initial load stays lightweight and Lighthouse stays high.
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'three-vendor': ['three', '@react-three/fiber', '@react-three/drei'],
          'motion-vendor': ['framer-motion']
        }
      }
    }
  }
});
