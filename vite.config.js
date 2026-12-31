import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const page = (path) => fileURLToPath(new URL(path, import.meta.url));

// Output goes to /build so the existing Netlify publish directory keeps working.
// The site is two pages: the portfolio at / and the React + TypeScript lab at /lab/.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'build',
    rollupOptions: {
      input: {
        main: page('./index.html'),
        lab: page('./lab/index.html'),
      },
    },
  },
  server: { port: 5173 },
  test: {
    include: ['lab/**/*.test.{ts,tsx}'],
    environment: 'node',
  },
});
