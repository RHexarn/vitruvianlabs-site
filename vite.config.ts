import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

function githubPagesSpaFallback() {
  return {
    name: 'github-pages-spa-fallback',
    closeBundle() {
      const distDir = resolve(__dirname, 'dist');
      const indexFile = resolve(distDir, 'index.html');
      const notFoundFile = resolve(distDir, '404.html');
      if (existsSync(indexFile)) {
        copyFileSync(indexFile, notFoundFile);
      }
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [react(), githubPagesSpaFallback()],
});
