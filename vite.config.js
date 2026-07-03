import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration.
// - The React plugin enables JSX + Fast Refresh.
// - Dev server runs on port 3000; change here if the port is taken.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
});
