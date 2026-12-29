import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './',  // Important: make assets relative so Electron can load them
  build: {
    outDir: 'dist',
  },
  server: {
    host: 'localhost',
    port: 5173,
  }
})
