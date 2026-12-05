import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { restyleBookingPlugin } from './server/viteBookingPlugin.mjs';

export default defineConfig({
  plugins: [react(), restyleBookingPlugin()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
  },
});
