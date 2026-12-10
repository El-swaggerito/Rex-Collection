import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { railFilesPlugin } from './vite.rail-plugin'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), railFilesPlugin()],
})
