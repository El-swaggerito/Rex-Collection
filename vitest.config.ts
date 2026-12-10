import { defineConfig } from 'vitest/config';
import { railFilesPlugin } from './vite.rail-plugin';
export default defineConfig({
  plugins: [railFilesPlugin()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts']
  }
});
