import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  base: process.env.GITHUB_PAGES === 'true' ? '/xarajatlarim/' : '/',
  plugins: [react()],
  server: { host: '127.0.0.1', proxy: { '/api': 'http://127.0.0.1:3001' } },
  build: { rollupOptions: { input: { home: resolve(root, 'index.html'), expenses: resolve(root, 'expenses.html'), utilities: resolve(root, 'utilities.html'), settings: resolve(root, 'settings.html') } } },
});
