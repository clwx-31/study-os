import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/study-os/',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react')) return 'react';
          if (id.includes('node_modules/katex')) return 'katex';
          if (id.includes('node_modules/lucide-react')) return 'icons';
          if (id.includes('/src/apps/apcalc/data/practiceBank/helpers')) return 'apcalc-bank-helpers';
          if (
            id.includes('/src/apps/apcalc/data/practiceBank/module1Bank') ||
            id.includes('/src/apps/apcalc/data/practiceBank/module2Bank') ||
            id.includes('/src/apps/apcalc/data/practiceBank/module3Bank')
          ) {
            return 'apcalc-bank-1-3';
          }
          if (
            id.includes('/src/apps/apcalc/data/practiceBank/module4Bank') ||
            id.includes('/src/apps/apcalc/data/practiceBank/module5Bank') ||
            id.includes('/src/apps/apcalc/data/practiceBank/module6Bank')
          ) {
            return 'apcalc-bank-4-6';
          }
          if (id.includes('/src/apps/apcalc/lectures/')) return 'apcalc-lectures';
          if (id.includes('/src/apps/apcalc/unit5/')) return 'apcalc-unit5';
          if (id.includes('/src/apps/physics/')) return 'physics-lab';
          if (id.includes('/src/apps/business/')) return 'business-suite';
          return undefined;
        },
      },
    },
  },
});
