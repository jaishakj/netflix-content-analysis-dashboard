import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves this repo at /netflix-content-analysis-dashboard/
export default defineConfig({
  plugins: [react()],
  base: '/netflix-content-analysis-dashboard/',
})
