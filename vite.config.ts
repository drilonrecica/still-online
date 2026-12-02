import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  base: '/still-online/',
  plugins: [react()],
  // xp.css ships one invalid selector (`progress:…:before:not([value])`) that browsers drop.
  // Vite 8 minifies CSS with lightningcss, which would fail the build on it instead.
  css: { lightningcss: { errorRecovery: true } },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
    exclude: ['tests/e2e/**', 'node_modules/**', 'dist/**'],
  },
});
