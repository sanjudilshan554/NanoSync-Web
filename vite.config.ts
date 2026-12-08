import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// BASE_PATH lets the site live under a sub-path, e.g. BASE_PATH=/PodLoader/ for GitHub Pages.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
  build: {
    // the 3D engine (three.js) is one lazily loaded chunk of about 270 kB gzipped
    chunkSizeWarningLimit: 1100,
  },
})
