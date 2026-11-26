import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    strictPort: true,
    open: false
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            const normalized = id.replace(/\\/g, '/');
            if (normalized.includes('/react/') || normalized.includes('/react-dom/') || normalized.includes('/react-router') || normalized.includes('/react-router-dom/')) {
              return 'vendor-react';
            }
            if (normalized.includes('/@supabase/')) {
              return 'vendor-supabase';
            }
            if (normalized.includes('/@tanstack/')) {
              return 'vendor-query';
            }
            if (normalized.includes('/framer-motion/') || normalized.includes('/canvas-confetti/')) {
              return 'vendor-animation';
            }
            if (normalized.includes('/lucide-react/')) {
              return 'vendor-icons';
            }
            if (normalized.includes('/react-markdown/') || normalized.includes('/micromark/') || normalized.includes('/vfile/') || normalized.includes('/unist/') || normalized.includes('/unified/')) {
              return 'vendor-markdown';
            }
            if (normalized.includes('/date-fns/')) {
              return 'vendor-date';
            }
          }
        }
      }
    },
    chunkSizeWarningLimit: 1000
  }
});
