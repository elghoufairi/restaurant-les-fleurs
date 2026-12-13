import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalizedId = id.replace(/\\/g, '/');

          if (
            normalizedId.includes('/src/hooks/useMediaPreferences.ts') ||
            normalizedId.includes('/src/hooks/useDocumentVisibility.ts')
          ) {
            return 'hero-runtime';
          }
          if (normalizedId.includes('/src/components/three/FloralHeroCanvas.tsx')) {
            return 'desktop-flower';
          }
          if (
            normalizedId.includes('/src/components/three/SectionPetalsCanvas.tsx') ||
            normalizedId.includes('/node_modules/@react-three/drei/')
          ) {
            return 'drei-effects';
          }
          if (
            normalizedId.includes('/src/components/three/HeroFloatingPetals.tsx') ||
            normalizedId.includes('/src/components/three/heroFloralGeometry.ts')
          ) {
            return 'hero-petals';
          }
          if (normalizedId.includes('/node_modules/three/')) {
            return 'three-core';
          }
          if (normalizedId.includes('/node_modules/@react-three/fiber/')) {
            return 'fiber-renderer';
          }
          if (normalizedId.includes('/node_modules/framer-motion/')) {
            return 'motion';
          }
        },
      },
    },
  },
});
