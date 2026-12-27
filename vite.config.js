import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: { manifest: true },
  // Dev only: Vite can't run PHP, so /api goes to a local PHP server (start it with: npm run api)
  server: { proxy: { '/api': 'http://127.0.0.1:8099' } },
  resolve: { alias: { '@': path.resolve(import.meta.dirname, './src') } },
});
