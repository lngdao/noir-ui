import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const packagesDir = path.resolve(rootDir, '../packages');

export default defineConfig({
  plugins: [svelte()],
  build: {
    outDir: path.resolve(rootDir, '../dist'),
    emptyOutDir: true
  },
  resolve: {
    alias: {
      '@noir-ui/tokens': path.join(packagesDir, 'tokens'),
      '@noir-ui/css': path.join(packagesDir, 'css'),
      '@noir-ui/svelte': path.join(packagesDir, 'svelte/src/index.ts')
    }
  },
  optimizeDeps: {
    exclude: ['@noir-ui/tokens', '@noir-ui/css', '@noir-ui/svelte']
  },
  server: {
    fs: {
      allow: [path.resolve(rootDir, '..')]
    }
  }
});
