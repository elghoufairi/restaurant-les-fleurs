import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'three-core': ['three'],
          'fiber-renderer': ['@react-three/fiber'],
          'drei-effects': ['@react-three/drei'],
          motion: ['framer-motion'],
        },
      },
    },
  },
});
